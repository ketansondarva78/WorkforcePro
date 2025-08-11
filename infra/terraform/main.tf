data "aws_availability_zones" "az" {}
locals { name = "workforcepro" }
resource "aws_ecr_repository" "app" { name = "${local.name}/api" image_scanning_configuration { scan_on_push = true } }
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"
  name = local.name
  cidr = var.vpc_cidr
  azs  = slice(data.aws_availability_zones.az.names, 0, 2)
  public_subnets  = ["10.0.1.0/24","10.0.2.0/24"]
  private_subnets = ["10.0.11.0/24","10.0.12.0/24"]
  enable_nat_gateway = true
  single_nat_gateway = true
}
resource "aws_cloudwatch_log_group" "lg" { name = "/ecs/${local.name}" retention_in_days = 30 }
resource "aws_ecs_cluster" "c" { name = "${local.name}-cluster" setting { name="containerInsights" value="enabled" } }
resource "aws_security_group" "alb" { name="${local.name}-alb-sg" vpc_id=module.vpc.vpc_id
  ingress { from_port=80 to_port=80 protocol="tcp" cidr_blocks=["0.0.0.0/0"] }
  egress  { from_port=0 to_port=0 protocol="-1" cidr_blocks=["0.0.0.0/0"] } }
resource "aws_security_group" "svc" { name="${local.name}-svc-sg" vpc_id=module.vpc.vpc_id
  ingress { from_port=var.container_port to_port=var.container_port protocol="tcp" security_groups=[aws_security_group.alb.id] }
  egress  { from_port=0 to_port=0 protocol="-1" cidr_blocks=["0.0.0.0/0"] } }
resource "aws_lb" "alb" { name="${local.name}-alb" load_balancer_type="application" subnets=module.vpc.public_subnets security_groups=[aws_security_group.alb.id] }
resource "aws_lb_target_group" "tg" { name="${local.name}-tg" port=var.container_port protocol="HTTP" vpc_id=module.vpc.vpc_id target_type="ip"
  health_check { path="/health" matcher="200" interval=30 timeout=5 healthy_threshold=2 unhealthy_threshold=3 } }
resource "aws_lb_listener" "http" { load_balancer_arn=aws_lb.alb.arn port=80 protocol="HTTP"
  default_action { type="forward" target_group_arn=aws_lb_target_group.tg.arn } }
resource "aws_iam_role" "exec" { name="${local.name}-task-exec"
  assume_role_policy=jsonencode({ Version="2012-10-17",Statement:[{Effect:"Allow",Principal:{Service:"ecs-tasks.amazonaws.com"},Action:"sts:AssumeRole"}]}) }
resource "aws_iam_role_policy_attachment" "exec_pol" { role=aws_iam_role.exec.name policy_arn="arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy" }
resource "aws_iam_role" "task" { name="${local.name}-task-role"
  assume_role_policy=jsonencode({ Version="2012-10-17",Statement:[{Effect:"Allow",Principal:{Service:"ecs-tasks.amazonaws.com"},Action:"sts:AssumeRole"}]}) }
resource "aws_ecs_task_definition" "td" {
  family="${local.name}-task" network_mode="awsvpc" requires_compatibilities=["FARGATE"] cpu=var.cpu memory=var.memory
  execution_role_arn=aws_iam_role.exec.arn task_role_arn=aws_iam_role.task.arn
  container_definitions=jsonencode([{
    name:"api", image:var.image_uri, essential:true,
    portMappings:[{containerPort:var.container_port,hostPort:var.container_port}],
    logConfiguration:{ logDriver:"awslogs", options:{ "awslogs-group":aws_cloudwatch_log_group.lg.name, "awslogs-region":var.region, "awslogs-stream-prefix":"api" } },
    environment:[ for k,v in var.env : { name:k, value:v } ],
    secrets:[ for k,arn in var.secrets : { name:k, valueFrom:arn } ],
    healthCheck:{ command:["CMD-SHELL","curl -f http://localhost:${var.container_port}/health || exit 1"], interval:30, timeout:5, retries:3, startPeriod:10 }
  }])
}
resource "aws_ecs_service" "svc" {
  name="${local.name}-svc" cluster=aws_ecs_cluster.c.id task_definition=aws_ecs_task_definition.td.arn desired_count=var.desired_count launch_type="FARGATE"
  network_configuration { subnets=module.vpc.private_subnets security_groups=[aws_security_group.svc.id] assign_public_ip=false }
  load_balancer { target_group_arn=aws_lb_target_group.tg.arn container_name="api" container_port=var.container_port }
  depends_on=[aws_lb_listener.http]
}
output "alb_dns_name" { value = aws_lb.alb.dns_name }
