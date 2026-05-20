# Jenkins CI/CD Setup Guide

## 1. Prerequisites
- Jenkins server (can run on EC2 or locally)
- Docker installed on Jenkins server
- Git plugin installed

## 2. Install Required Jenkins Plugins
Go to: Manage Jenkins → Plugins → Available Plugins

Install these plugins:
- Pipeline (workflow-aggregator)
- Git
- GitHub Integration
- Docker Pipeline
- SSH Agent
- Credentials Binding
- HTML Publisher
- Blue Ocean (optional, better UI)
- Slack Notification (optional)

## 3. Add Credentials in Jenkins
Go to: Manage Jenkins → Credentials → System → Global Credentials → Add Credential

Add the following credentials:

| Credential ID          | Type                     | Description                    |
|------------------------|--------------------------|--------------------------------|
| dockerhub-credentials  | Username/Password        | Docker Hub account             |
| aws-access-key         | Secret text              | AWS Access Key ID              |
| aws-secret-key         | Secret text              | AWS Secret Access Key          |
| ec2-host               | Secret text              | EC2 Public IP address          |
| ec2-ssh-key            | SSH Username/Private Key | EC2 SSH private key            |
| mongodb-uri            | Secret text              | MongoDB Atlas connection string |
| jwt-secret             | Secret text              | JWT secret key                 |

## 4. Create Pipeline Job
1. Click "New Item"
2. Enter name: "mercedes-f1-pipeline"
3. Select "Pipeline"
4. Click OK

## 5. Configure Pipeline
Under Pipeline section:
- Definition: Pipeline script from SCM
- SCM: Git
- Repository URL: https://github.com/youruser/mercedes-f1.git
- Credentials: Add GitHub credentials if private repo
- Branch: */main
- Script Path: jenkins/Jenkinsfile

## 6. Configure GitHub Webhook
In your GitHub repository:
1. Go to Settings → Webhooks → Add webhook
2. Payload URL: http://YOUR_JENKINS_URL/github-webhook/
3. Content type: application/json
4. Events: Just the push event
5. Click "Add webhook"

## 7. First Run
Click "Build Now" to trigger the first build.
Monitor progress in Blue Ocean or classic view.

## 8. Useful Jenkins CLI Commands
```bash
# Download Jenkins CLI
wget http://localhost:8080/jnlpJars/jenkins-cli.jar

# List jobs
java -jar jenkins-cli.jar -s http://localhost:8080 list-jobs

# Trigger build
java -jar jenkins-cli.jar -s http://localhost:8080 build mercedes-f1-pipeline

# Get build log
java -jar jenkins-cli.jar -s http://localhost:8080 console mercedes-f1-pipeline
```
