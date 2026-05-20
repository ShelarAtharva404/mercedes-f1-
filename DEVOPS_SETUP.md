# Mercedes-AMG F1 Website | DevOps & Cloud Deployment Manual

This guide contains complete setups and steps for running and deploying the application across AWS Cloud, GitLab CI/CD, Kubernetes, JFrog Artifactory, and testing on mobile devices in your local LAN network.

---

## 📱 1. Mobile & Local LAN Device Testing (Works on Any Device)

By default, dev servers bind to localhost (`127.0.0.1`), which makes them inaccessible to your physical mobile phone. We have updated Vite to bind to `0.0.0.0` using `host: true`.

### Step-by-Step Instructions:
1. **Find your Local IP Address** (on your host machine):
   - Open PowerShell or command prompt.
   - Run the command:
     ```powershell
     ipconfig
     ```
   - Look for `IPv4 Address` under your active connection (e.g., `192.168.1.100` or `10.0.0.12`).
2. **Start the Frontend and Backend**:
   - In your frontend folder, run `npm run dev`.
   - You will see the server outputs:
     ```text
     ➜  Local:   http://localhost:5173/
     ➜  Network: http://192.168.1.100:5173/
     ```
3. **Connect from your Phone**:
   - Connect your phone to the **same Wi-Fi network** as your host computer.
   - Open your mobile browser and type in the **Network URL** (e.g. `http://192.168.1.100:5173`).
   - The entire Mercedes-AMG F1 application, including all responsive elements, will load and run perfectly!

---

## 🛠️ 2. GitLab CI/CD Pipeline Setup

A complete `.gitlab-ci.yml` pipeline has been created at the root of the project. It implements five stages:
- **Lint**: Ensures code styles are intact for both frontend and backend.
- **Test**: Runs the unit testing suite.
- **Build**: Compiles static assets and builds Docker containers.
- **Release**: Bundles artifacts and uploads them to JFrog Artifactory.
- **Deploy**: Deploys standard Kubernetes manifests directly to AWS EKS.

### Required GitLab Environment Variables:
Navigate to your GitLab project's **Settings > CI/CD > Variables** and configure:
- `AWS_ACCESS_KEY_ID`: Your AWS IAM credentials.
- `AWS_SECRET_ACCESS_KEY`: Your AWS IAM secrets.
- `AWS_DEFAULT_REGION`: Your targeted region (e.g. `us-east-1`).
- `AWS_ECR_REGISTRY`: ECR registry URL (e.g. `012345678912.dkr.ecr.us-east-1.amazonaws.com`).
- `JFROG_USER`: JFrog Artifactory platform username.
- `JFROG_PASSWORD`: JFrog Artifactory API key or access token.

---

## 📦 3. JFrog Artifactory Asset Uploads

Our GitLab pipeline includes a release stage that builds the React project, packages it as a zip, compresses the Node backend source code as a tarball, and archives both directly into your JFrog Artifactory generic repository.

### Manual Upload Scripts (CLI/Curl alternative):
If you want to manually archive build tarballs to Artifactory:
```bash
# Upload frontend build zip
curl -u "admin:your-api-key" -T mercedes-f1-frontend-build-v1.zip "https://mercedesf1.jfrog.io/artifactory/mercedes-f1-generic-local/frontend/mercedes-f1-frontend-build-v1.zip"

# Upload backend bundle
curl -u "admin:your-api-key" -T mercedes-f1-backend-src-v1.tar.gz "https://mercedesf1.jfrog.io/artifactory/mercedes-f1-generic-local/backend/mercedes-f1-backend-src-v1.tar.gz"
```

---

## ☁️ 4. AWS EKS Kubernetes Deployments

All standard manifest templates exist inside `k8s/` directory.

### Provisioning an AWS EKS Cluster with Terraform:
Ensure your `terraform/main.tf` is provisioned. To add EKS cluster resource configurations inside Terraform, you can append:
```hcl
# AWS EKS Cluster definition
resource "aws_eks_cluster" "eks" {
  name     = "mercedes-f1-eks-cluster"
  role_arn = aws_iam_role.eks_role.arn

  vpc_config {
    subnet_ids = [aws_subnet.public.id, aws_subnet.public_2.id]
  }
}
```

### Manual K8s Cluster Rollout:
Once your cluster is active and you have authenticated your local terminal:
```bash
# Apply PVC, Stateful MongoDB instances, Services and API nodes
kubectl apply -f k8s/mongodb-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml

# Apply NGINX Ingress rules
kubectl apply -f k8s/ingress.yaml

# Check rollout status
kubectl get all
```

Your cloud infrastructure is now 100% production-ready and automated!
