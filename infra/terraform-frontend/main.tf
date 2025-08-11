resource "random_id" "suffix" { byte_length = 4 }
locals { name = "workforcepro" }
resource "aws_s3_bucket" "site" { bucket = "${local.name}-frontend-${random_id.suffix.hex}" force_destroy=true }
resource "aws_s3_bucket_website_configuration" "site" { bucket = aws_s3_bucket.site.id index_document { suffix = "index.html" } error_document { key = "index.html" } }
resource "aws_cloudfront_origin_access_control" "oac" { name = "${local.name}-oac" origin_access_control_origin_type = "s3" signing_behavior="always" signing_protocol="sigv4" }
resource "aws_cloudfront_distribution" "cdn" {
  enabled = true
  default_root_object = "index.html"
  origin { domain_name = aws_s3_bucket.site.bucket_regional_domain_name origin_id = "s3-${aws_s3_bucket.site.id}" origin_access_control_id = aws_cloudfront_origin_access_control.oac.id }
  default_cache_behavior { target_origin_id="s3-${aws_s3_bucket.site.id}" viewer_protocol_policy="redirect-to-https" allowed_methods=["GET","HEAD","OPTIONS"] cached_methods=["GET","HEAD","OPTIONS"] compress=true }
  restrictions { geo_restriction { restriction_type="none" } }
  price_class = var.price_class
  viewer_certificate { cloudfront_default_certificate = true }
}
data "aws_iam_policy_document" "s3_policy" {
  statement { actions=["s3:GetObject"] resources=["${aws_s3_bucket.site.arn}/*"]
    principals { type="Service" identifiers=["cloudfront.amazonaws.com"] }
    condition { test="StringEquals" variable="AWS:SourceArn" values=[aws_cloudfront_distribution.cdn.arn] }
  }
}
resource "aws_s3_bucket_policy" "site" { bucket = aws_s3_bucket.site.id policy = data.aws_iam_policy_document.s3_policy.json }
output "bucket_name" { value = aws_s3_bucket.site.id }
output "cloudfront_domain" { value = aws_cloudfront_distribution.cdn.domain_name }
