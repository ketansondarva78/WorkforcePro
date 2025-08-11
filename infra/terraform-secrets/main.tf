locals { name = "workforcepro" }
resource "aws_secretsmanager_secret" "jwt_access" { name = "${local.name}/JWT_ACCESS_SECRET" }
resource "aws_secretsmanager_secret_version" "jwt_access_v" { secret_id = aws_secretsmanager_secret.jwt_access.id secret_string = var.jwt_access_secret }
resource "aws_secretsmanager_secret" "jwt_refresh" { name = "${local.name}/JWT_REFRESH_SECRET" }
resource "aws_secretsmanager_secret_version" "jwt_refresh_v" { secret_id = aws_secretsmanager_secret.jwt_refresh.id secret_string = var.jwt_refresh_secret }
resource "aws_secretsmanager_secret" "mongodb_uri" { name = "${local.name}/MONGODB_URI" }
resource "aws_secretsmanager_secret_version" "mongodb_uri_v" { secret_id = aws_secretsmanager_secret.mongodb_uri.id secret_string = var.mongodb_uri }
output "secrets_map" { value = { JWT_ACCESS_SECRET = aws_secretsmanager_secret.jwt_access.arn, JWT_REFRESH_SECRET = aws_secretsmanager_secret.jwt_refresh.arn, MONGODB_URI = aws_secretsmanager_secret.mongodb_uri.arn } }
