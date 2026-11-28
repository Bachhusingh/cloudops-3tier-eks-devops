
variable "vpc_cidr" {
  description = "CIDR block for the VPC"
  type        = string
 
}

variable "project_name" {
  description = "Project name used in resource tags"
  type        = string
 
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  
}


variable "availability_zones" {
  description = "AWS Availability Zones"
  type        = list(string)
}

variable "public_subnet_cidrs" {
  description = "CIDR blocks for public subnets"
  type        = list(string)
}

variable "private_subnet_cidrs" {
  description = "CIDR blocks for private subnets"
  type        = list(string)
}
