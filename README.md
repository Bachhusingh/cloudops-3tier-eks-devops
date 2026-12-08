# CloudOps 3-Tier Application – AWS EKS Architecture

## 1. Project Overview

This project demonstrates the deployment of a 3-tier web application on Amazon EKS using containerization, Kubernetes, AWS cloud infrastructure, and CI/CD automation.

The application consists of:
- **Frontend:** User interface for managing tasks.
- **Backend:** Python Flask REST API for application logic.
- **Database:** PostgreSQL for persistent data storage.

## 2. Architecture Diagram

```mermaid
flowchart TB
    U[End Users / Internet]
    DNS[Public AWS Load Balancer]

    subgraph AWS[AWS Cloud - ap-south-1]
        subgraph VPC[VPC - 10.0.0.0/16]
            subgraph Public[Public Subnets]
                DNS
            end

            subgraph Private[Private Subnets]
                subgraph EKS[Amazon EKS - cloudops-dev-eks]
                    subgraph NS[Namespace: cloudops]
                        FE[Frontend Pod<br/>Web UI]
                        BE[Backend Pod<br/>Flask REST API]
                        DB[PostgreSQL Pod]
                    end
                end
                PVC[Persistent Volume Claim<br/>5 GiB]
                EBS[Amazon EBS gp3 Volume]
            end
        end

        ECR[Amazon ECR<br/>Backend and Frontend Images]
        IAM[IAM Roles and Policies]
        CSI[EBS CSI Driver]
    end

    U --> DNS
    DNS --> FE
    FE --> BE
    BE --> DB
    DB --> PVC
    PVC --> CSI
    CSI --> EBS
    ECR -. Image Pull .-> FE
    ECR -. Image Pull .-> BE
    IAM -. Permissions .-> EKS
```

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Cloud | AWS |
| Containerization | Docker |
| Container Orchestration | Kubernetes, Amazon EKS |
| Frontend | Application frontend |
| Backend | Python, Flask, REST API |
| Database | PostgreSQL |
| Container Registry | Amazon ECR |
| Storage | Amazon EBS gp3, Persistent Volume Claim |
| Networking | VPC, Public/Private Subnets, LoadBalancer, Kubernetes Services |
| Storage Integration | AWS EBS CSI Driver |
| Infrastructure as Code | Terraform |
| CI/CD | Azure DevOps |
| Source Control | Git, GitHub |
| Operating System | Windows Self-Hosted Agent |

## 4. AWS Infrastructure

**Region:** ap-south-1 (Mumbai)

**VPC Configuration**
- VPC CIDR: `10.0.0.0/16`
- Availability Zones: `ap-south-1a`, `ap-south-1b`
- Public Subnet 1: `10.0.1.0/24`
- Public Subnet 2: `10.0.2.0/24`
- Private Subnet 1: `10.0.11.0/24`
- Private Subnet 2: `10.0.12.0/24`

**Amazon EKS**
- Cluster: `cloudops-dev-eks`
- Node Group: `cloudops-dev-eks-nodes`
- Kubernetes Namespace: `cloudops`

## 5. Application Request Flow

1. Users access the application through the public AWS Load Balancer.
2. The Load Balancer forwards requests to the frontend Kubernetes Service.
3. The frontend communicates with the backend through its internal Kubernetes Service.
4. The Flask backend processes API requests.
5. The backend communicates with PostgreSQL using the internal database Service.
6. PostgreSQL stores application data on persistent EBS storage through a PVC.

## 6. Kubernetes Components

| Component | Purpose |
|---|---|
| Frontend Deployment | Manages frontend replicas |
| Frontend Service | Exposes frontend through LoadBalancer |
| Backend Deployment | Manages Flask API pods |
| Backend Service | Internal ClusterIP communication |
| Database Deployment | Runs PostgreSQL |
| Database Service | Internal database connectivity |
| PersistentVolumeClaim | Requests persistent storage |
| StorageClass | Provisions gp3 storage |
| EBS CSI Driver | Integrates Kubernetes with AWS EBS |
| Namespace | Separates application resources |

## 7. CI/CD Workflow

```mermaid
flowchart LR
    A[Developer] --> B[GitHub Repository]
    B --> C[Azure DevOps Pipeline]
    C --> D[Build Docker Images]
    D --> E[Push Images to Amazon ECR]
    E --> F[Deploy to Amazon EKS]
    F --> G[Frontend]
    F --> H[Backend]
```

The Azure DevOps pipeline uses a Windows self-hosted agent to execute deployment tasks.

## 8. Persistent Storage

PostgreSQL uses Kubernetes PersistentVolumeClaim to retain database data.

- StorageClass: `gp3`
- Capacity: `5Gi`
- Access Mode: `ReadWriteOnce`
- Provisioner: AWS EBS CSI Driver

This allows database data to persist beyond the lifecycle of an individual database pod.

## 9. Monitoring and Troubleshooting

The application can be investigated using Kubernetes commands:

```powershell
kubectl get pods -n cloudops
kubectl get services -n cloudops
kubectl get deployments -n cloudops
kubectl get pvc -n cloudops
kubectl logs deployment/backend -n cloudops
kubectl describe pod <pod-name> -n cloudops
```

Common incidents to practice:
- Frontend unavailable.
- Backend API returning HTTP 500.
- Database connection failure.
- PostgreSQL pod restart.
- Persistent volume mounting issues.
- Kubernetes pod CrashLoopBackOff.
- Load Balancer connectivity issues.
- High CPU and memory utilization.

## 10. Project Objectives

- Deploy a 3-tier application on Amazon EKS.
- Implement containerization using Docker.
- Automate infrastructure provisioning using Terraform.
- Implement CI/CD using Azure DevOps.
- Store and manage container images using Amazon ECR.
- Configure Kubernetes deployments and services.
- Implement persistent database storage using Amazon EBS.
- Practice production incident management and troubleshooting.

---

**Project:** CloudOps 3-Tier Application on AWS EKS  
**Repository:** `Bachhusingh/cloudops-3tier-eks-devops`  
**AWS Region:** `ap-south-1`
