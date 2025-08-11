variable "region" { type = string, default = "ap-south-1" }
variable "project_name" { type = string, default = "WorkforcePro" }
variable "image_uri" { type = string }
variable "desired_count" { type = number, default = 2 }
variable "cpu" { type = number, default = 512 }
variable "memory" { type = number, default = 1024 }
variable "container_port" { type = number, default = 8080 }
variable "vpc_cidr" { type = string, default = "10.0.0.0/16" }
variable "env" { type = map(string), default = { NODE_ENV = "production", PORT = "8080", CORS_ORIGIN = "*" } }
variable "secrets" { type = map(string), default = {} }
