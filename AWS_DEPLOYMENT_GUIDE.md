# AWS Deployment Guide - Complete Portfolio Project

This guide provides comprehensive instructions to deploy your Next.js portfolio on AWS using multiple deployment options.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Deployment Options](#deployment-options)
3. [Option 1: AWS Amplify (Recommended - Easiest)](#option-1-aws-amplify-recommended--easiest)
4. [Option 2: EC2 with Docker](#option-2-ec2-with-docker)
5. [Option 3: ECS with ECR (Container Orchestration)](#option-3-ecs-with-ecr-container-orchestration)
6. [Option 4: Lambda + CloudFront (Serverless)](#option-4-lambda--cloudfront-serverless)
7. [Option 5: S3 + CloudFront (Static Export)](#option-5-s3--cloudfront-static-export)
8. [CI/CD Setup with GitHub Actions](#cicd-setup-with-github-actions)
9. [Monitoring & Logging](#monitoring--logging)
10. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required AWS Services
- AWS Account with appropriate permissions
- AWS CLI configured locally

### Required Software
- Node.js 20.x or higher
- Docker and Docker Desktop
- Git
- AWS CLI v2

### AWS IAM Permissions Needed
```
- EC2 (if using EC2)
- ECR (Elastic Container Registry)
- ECS (if using ECS)
- CloudFront
- S3
- Amplify
- Lambda (if using Lambda)
- IAM (to create roles)
- CloudWatch (for logs)
```

### Setup AWS CLI

```bash
# Configure AWS credentials
aws configure

# Verify configuration
aws sts get-caller-identity
```

---

## Deployment Options

### Quick Comparison

| Option | Ease | Cost | Scalability | Best For |
|--------|------|------|-------------|----------|
| **AWS Amplify** | ⭐⭐⭐⭐⭐ | $ | Excellent | Beginners, CI/CD |
| **EC2 + Docker** | ⭐⭐⭐ | $$ | Manual | Full Control |
| **ECS + ECR** | ⭐⭐⭐⭐ | $$ | Excellent | Production |
| **Lambda** | ⭐⭐ | $ | Excellent | Serverless |
| **S3 + CloudFront** | ⭐⭐⭐⭐⭐ | $ | Excellent | Static Sites |

---

## Option 1: AWS Amplify (Recommended - Easiest)

### Why Amplify?
- ✅ Zero infrastructure management
- ✅ Automatic CI/CD from Git
- ✅ Free tier available
- ✅ Easy domain setup
- ✅ Automatic HTTPS
- ✅ Best for Next.js

### Step 1: Push to GitHub

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit - AWS deployable project"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

### Step 2: Connect to AWS Amplify

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize Amplify
amplify init

# When prompted:
# - Project name: portfolio
# - Environment: prod
# - Default editor: Visual Studio Code
# - App type: javascript
# - Framework: react
```

### Step 3: Deploy via AWS Console

**Option A: Via Console (Easier)**

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Click "Create app"
3. Select "GitHub"
4. Authorize GitHub
5. Select your repository
6. Choose branch (main)
7. Confirm environment variables
8. Click "Save and deploy"

**Option B: Via CLI**

```bash
# Deploy with Amplify
amplify push

# Get hosting URL
amplify status

# Open in browser
amplify open
```

### Step 4: Configure Domain (Optional)

1. In Amplify console, go to "Domain management"
2. Click "Add domain"
3. Connect your custom domain
4. AWS will provide DNS records to update

### Environment Variables in Amplify

In Amplify console:
1. Go to Build settings
2. Edit `amplify.yml`
3. Add environment variables:

```yaml
env:
  variables:
    NEXT_PUBLIC_API_URL: https://yourdomain.com
    NODE_ENV: production
```

---

## Option 2: EC2 with Docker

### Step 1: Launch EC2 Instance

```bash
# Using AWS Console or AWS CLI
aws ec2 run-instances \
    --image-id ami-0c55b159cbfafe1f0 \
    --instance-type t3.small \
    --key-name your-key-pair \
    --security-groups portfolio-security-group \
    --region us-east-1
```

### Step 2: Install Docker on EC2

SSH into your instance:

```bash
# Update system
sudo apt-get update
sudo apt-get upgrade -y

# Install Docker
sudo apt-get install docker.io -y
sudo usermod -aG docker ec2-user

# Install Docker Compose
sudo curl -L https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m) -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Step 3: Deploy Application

```bash
# Clone your repository
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Create .env.local
cp .env.example .env.local
# Edit .env.local with your values

# Run with Docker Compose
sudo docker-compose up -d
```

### Step 4: Setup Nginx Reverse Proxy

Create `nginx.conf`:

```nginx
upstream nextjs_upstream {
    server portfolio:3000;
}

server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://nextjs_upstream;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 5: Setup SSL with Let's Encrypt

```bash
sudo apt-get install certbot python3-certbot-nginx -y
sudo certbot certonly --standalone -d your-domain.com
```

---

## Option 3: ECS with ECR (Container Orchestration)

### Step 1: Create ECR Repository

```bash
# Create repository
aws ecr create-repository \
    --repository-name portfolio \
    --region us-east-1 \
    --image-scanning-configuration scanOnPush=true

# Get login token
aws ecr get-login-password --region us-east-1 | \
    docker login --username AWS --password-stdin \
    YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com
```

### Step 2: Build and Push Image

```bash
# Build image
docker build -t portfolio:latest .

# Tag image
docker tag portfolio:latest \
    YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/portfolio:latest

# Push to ECR
docker push \
    YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/portfolio:latest
```

**Or use the provided script:**

```bash
# Linux/Mac
chmod +x scripts/deploy-ecr.sh
./scripts/deploy-ecr.sh latest

# Windows PowerShell
.\scripts\deploy-ecr.ps1 -ImageTag "latest" -AwsRegion "us-east-1"
```

### Step 3: Create ECS Cluster

```bash
# Create cluster
aws ecs create-cluster --cluster-name portfolio-cluster

# Create task definition (create `task-definition.json`)
aws ecs register-task-definition --cli-input-json file://task-definition.json
```

Example `task-definition.json`:

```json
{
  "family": "portfolio",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "256",
  "memory": "512",
  "containerDefinitions": [
    {
      "name": "portfolio",
      "image": "YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/portfolio:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "hostPort": 3000,
          "protocol": "tcp"
        }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/portfolio",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ],
  "executionRoleArn": "arn:aws:iam::YOUR_ACCOUNT_ID:role/ecsTaskExecutionRole"
}
```

### Step 4: Create ECS Service

```bash
aws ecs create-service \
    --cluster portfolio-cluster \
    --service-name portfolio-service \
    --task-definition portfolio:1 \
    --desired-count 2 \
    --launch-type FARGATE \
    --network-configuration "awsvpcConfiguration={subnets=[subnet-xxx],securityGroups=[sg-xxx],assignPublicIp=ENABLED}" \
    --load-balancers targetGroupArn=arn:aws:elasticloadbalancing:...,containerName=portfolio,containerPort=3000
```

---

## Option 4: Lambda + CloudFront (Serverless)

### Note: Requires Handler

Lambda requires a handler. Create `lambda-handler.js`:

```javascript
const http = require('http');

exports.handler = async (event) => {
    return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Portfolio Lambda' })
    };
};
```

### Step 1: Bundle Next.js for Lambda

This is complex. Use **Serverless Next.js Component** instead:

```bash
npm install -g serverless
npm install serverless-next.js

# Create serverless.yml
```

### Step 2: Deploy with Serverless Framework

```bash
# Configure serverless.yml
serverless deploy
```

---

## Option 5: S3 + CloudFront (Static Export)

### Step 1: Enable Static Export

Edit `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  output: 'export',
  // ... rest of config
};
```

### Step 2: Build Static Files

```bash
npm run build
```

### Step 3: Create S3 Bucket

```bash
aws s3 mb s3://portfolio-yourusername --region us-east-1

# Enable public access
aws s3api put-bucket-policy --bucket portfolio-yourusername --policy '{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::portfolio-yourusername/*"
    }
  ]
}'
```

### Step 4: Upload to S3

```bash
aws s3 sync out/ s3://portfolio-yourusername/ --delete
```

### Step 5: Create CloudFront Distribution

```bash
# Create distribution via console or CLI
aws cloudfront create-distribution --distribution-config file://distribution-config.json
```

---

## CI/CD Setup with GitHub Actions

The project includes a ready-to-use GitHub Actions workflow at `.github/workflows/aws-deploy.yml`

### Step 1: Set GitHub Secrets

1. Go to Settings → Secrets and variables → Actions
2. Add the following secrets:

```
AWS_ACCESS_KEY_ID: Your AWS access key
AWS_SECRET_ACCESS_KEY: Your AWS secret key
AWS_REGION: us-east-1
AMPLIFY_TOKEN: (if using Amplify)
```

### Step 2: Enable Workflow

Push to the `main` branch and the workflow will automatically:

1. ✅ Install dependencies
2. ✅ Run linter
3. ✅ Build application
4. ✅ Deploy to AWS

---

## Monitoring & Logging

### CloudWatch Logs

```bash
# View logs for ECS
aws logs tail /ecs/portfolio --follow

# View Lambda logs
aws logs tail /aws/lambda/portfolio --follow
```

### Application Monitoring

Add AWS X-Ray for tracing:

```bash
npm install aws-xray-sdk-core
```

### Setting Alarms

```bash
aws cloudwatch put-metric-alarm \
    --alarm-name portfolio-error-rate \
    --alarm-description "Alert when error rate is high" \
    --metric-name ErrorCount \
    --namespace AWS/ECS
```

---

## Troubleshooting

### Common Issues & Solutions

#### 1. Docker Build Fails

```bash
# Clean Docker cache
docker builder prune -a

# Rebuild
docker build --no-cache -t portfolio .
```

#### 2. Port Already in Use

```bash
# Find and stop container
docker ps
docker stop container-id

# Or use different port
docker run -p 8000:3000 portfolio
```

#### 3. Environment Variables Not Loading

```bash
# Check environment variables
docker exec -it container-id env

# Rebuild with build args
docker build --build-arg NODE_ENV=production .
```

#### 4. Images Not Pushing to ECR

```bash
# Verify ECR login
aws ecr get-login-password --region us-east-1 | docker login ...

# Check IAM permissions
aws iam get-user
```

#### 5. Amplify Build Fails

1. Check build logs in Amplify console
2. Verify `amplify.yml` syntax
3. Run `npm run build` locally first

---

## Production Checklist

- [ ] Environment variables configured
- [ ] Database configured (if needed)
- [ ] Domain registered and DNS configured
- [ ] SSL certificate installed
- [ ] Monitoring and logging enabled
- [ ] Backups configured
- [ ] CDN/CloudFront enabled
- [ ] Auto-scaling configured
- [ ] CI/CD pipeline working
- [ ] Security groups properly configured
- [ ] IAM roles with least privilege
- [ ] Health checks configured

---

## Cost Optimization

### Reduce AWS Costs

1. **Use AWS Free Tier** (first 12 months)
   - 750 hours EC2 t2.micro
   - 5GB S3 storage
   - 100GB data transfer

2. **Enable Auto-Scaling**
   ```bash
   aws autoscaling create-auto-scaling-group ...
   ```

3. **Use Spot Instances**
   - Save 70% on EC2 costs

4. **Enable S3 Intelligent-Tiering**
   - Automatic cost optimization

5. **Use CloudFront** for CDN
   - Reduce data transfer costs

---

## Support & Resources

- [AWS Amplify Documentation](https://docs.amplify.aws/)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Docker Documentation](https://docs.docker.com/)
- [AWS ECS Guide](https://docs.aws.amazon.com/ecs/)
- [AWS Lambda Guide](https://docs.aws.amazon.com/lambda/)

---

## Next Steps

1. Choose your deployment option
2. Follow the step-by-step guide above
3. Test locally with Docker first: `docker-compose up`
4. Configure CI/CD with GitHub Actions
5. Monitor your application with CloudWatch
6. Scale and optimize as needed

**Happy deploying! 🚀**
