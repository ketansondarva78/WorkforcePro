variable "project_name" {type=string, default="WorkforcePro"}
variable "region" {type=string, default="ap-south-1"}
variable "jwt_access_secret" {type=string, sensitive=true}
variable "jwt_refresh_secret" {type=string, sensitive=true}
variable "mongodb_uri" {type=string, sensitive=true}
