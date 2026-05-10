# 🏗️ AWS Deployment Architecture

## Architecture Diagrams

### Amplify Architecture (Recommended)
```
┌─────────────────────────────────────────────────────────────┐
│                     GitHub Repository                        │
│                    (Push Code Here)                          │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ↓
┌─────────────────────────────────────────────────────────────┐
│              AWS Amplify Console                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Automatic Build & Deploy                            │   │
│  │ - Install dependencies                              │   │
│  │ - Run tests                                          │   │
│  │ - Build application                                 │   │
│  │ - Deploy to CDN                                      │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ↓
        ┌──────────────────┴──────────────────┐
        ↓                                      ↓
    ┌─────────┐                         ┌──────────────┐
    │  AWS    │                         │   Custom     │
    │ Amplify │                         │   Domain     │
    │  CDN    │                         │   (Route53)  │
    └────┬────┘                         └──────┬───────┘
         │                                      │
         └──────────────────┬───────────────────┘
                            ↓
                    ┌────────────────┐
                    │ Your Website   │
                    │ (Live & Fast)  │
                    └────────────────┘
```

### EC2 + Docker Architecture
```
┌──────────────────────────────────────────────────┐
│           Your Local Machine                      │
│  ┌────────────────────────────────────────────┐ │
│  │ Docker Build                               │ │
│  │ docker build -t portfolio .                │ │
│  └────────────────────────────────────────────┘ │
└──────────────────────┬───────────────────────────┘
                       │
                       ↓
    ┌──────────────────────────────────────────┐
    │        AWS EC2 Instance                   │
    │     (Ubuntu 22.04, t3.small)             │
    │  ┌──────────────────────────────────┐   │
    │  │  Docker Container                │   │
    │  │  ┌──────────────────────────────┐│   │
    │  │  │  Next.js Application         ││   │
    │  │  │  Listening on :3000          ││   │
    │  │  └──────────────────────────────┘│   │
    │  └──────────────────────────────────┘   │
    │           ↑                               │
    │  ┌──────────────────────────────────┐   │
    │  │  Nginx (Reverse Proxy)           │   │
    │  │  Port 80/443 → :3000             │   │
    │  └──────────────────────────────────┘   │
    └──────────────────┬──────────────────────┘
                       │
                       ↓
            ┌──────────────────────┐
            │   Your Domain        │
            │  (yourdomain.com)    │
            └──────────────────────┘
```

### ECS + ECR Architecture
```
                  ┌─────────────┐
                  │   GitHub    │
                  │ Repository  │
                  └──────┬──────┘
                         │
                         ↓
           ┌─────────────────────────┐
           │  GitHub Actions CI/CD   │
           │  - Build & Test         │
           │  - Build Docker Image   │
           └──────────┬──────────────┘
                      │
                      ↓
    ┌─────────────────────────────────────┐
    │   AWS Elastic Container Registry    │
    │              (ECR)                  │
    │                                     │
    │   portfolio:latest ────────────┐   │
    │   portfolio:v1.0               │   │
    │   portfolio:staging            │   │
    └─────────────────────────────────┘
                      │
                      ↓
    ┌─────────────────────────────────────┐
    │      AWS ECS Cluster                │
    │                                     │
    │  ┌────────┐  ┌────────┐            │
    │  │ Task 1 │  │ Task 2 │            │
    │  │        │  │        │            │
    │  │ Port   │  │ Port   │            │
    │  │ 3000   │  │ 3000   │            │
    │  └────────┘  └────────┘            │
    │       ↑           ↑                │
    │       └─────┬─────┘                │
    │        Load Balancer              │
    └──────────────┬──────────────────────┘
                   │
                   ↓
        ┌──────────────────────┐
        │   CloudFront CDN     │
        └──────────┬───────────┘
                   │
                   ↓
        ┌──────────────────────┐
        │  yourdomain.com      │
        │  (Globally Available)│
        └──────────────────────┘
```

### S3 + CloudFront Architecture
```
┌──────────────────────────────────────────┐
│    Build Static HTML/CSS/JS/Images       │
│    npm run build (with output: export)   │
└──────────────────────┬───────────────────┘
                       │
                       ↓
    ┌──────────────────────────────────┐
    │  AWS S3 Bucket                   │
    │  (portfolio-bucket)              │
    │                                  │
    │  - index.html                    │
    │  - _next/static/...              │
    │  - public/assets/                │
    │  - all static files              │
    └──────────────────┬───────────────┘
                       │
                       ↓
    ┌──────────────────────────────────┐
    │   AWS CloudFront Distribution    │
    │   (Global CDN)                   │
    │                                  │
    │  - Cache optimization            │
    │  - Global edge locations         │
    │  - HTTPS/SSL                     │
    │  - Compression                   │
    └──────────────────┬───────────────┘
                       │
                       ↓
        ┌──────────────────────────┐
        │ Users Worldwide          │
        │ Fast & Cached Delivery   │
        └──────────────────────────┘
```

---

## Deployment Decision Tree

```
                    START HERE
                        │
                        ↓
              Which AWS service?
              
        ┌─────────────────┬──────────────────┬──────────────┐
        │                 │                  │              │
        ↓                 ↓                  ↓              ↓
    Beginner?      Want Containers?    Static Only?    Serverless?
        │                 │                  │              │
        ↓                 ↓                  ↓              ↓
    AMPLIFY           EC2+Docker          S3 + CF        Lambda
                           │
         ┌─────────────────┴─────────────────┐
         ↓                                   ↓
    Single Server               Need Auto-Scaling?
         │                              │
    Stick with EC2                  Go ECS+ECR
```

---

## Deployment Steps Flow

```
1. PREPARATION
   │
   ├─ Create AWS Account
   ├─ Install AWS CLI
   ├─ Configure credentials
   └─ Create IAM user

                    ↓

2. CONFIGURATION
   │
   ├─ Copy .env.example → .env.local
   ├─ Update environment variables
   └─ Review configuration files

                    ↓

3. LOCAL TESTING
   │
   ├─ npm install
   ├─ npm run build
   ├─ docker-compose up
   └─ Test at localhost:3000

                    ↓

4. CHOOSE & DEPLOY (Pick One)
   │
   ├─ AMPLIFY: amplify init → amplify push
   ├─ EC2: SSH → Docker → Run
   ├─ ECS: Push to ECR → Create service
   ├─ S3: Upload to bucket → Create CloudFront
   └─ LAMBDA: Bundle → Deploy → Configure

                    ↓

5. VERIFY DEPLOYMENT
   │
   ├─ Visit your domain
   ├─ Test all pages
   ├─ Check health endpoint
   └─ Verify SSL/HTTPS

                    ↓

6. OPTIMIZATION & MONITORING
   │
   ├─ Setup CloudWatch
   ├─ Configure auto-scaling
   ├─ Enable CI/CD pipeline
   └─ Setup alerts
```

---

## File Structure Overview

```
portfolio/
│
├── 📦 DEPLOYMENT CONFIGS
│   ├── Dockerfile                    [Docker image]
│   ├── .dockerignore                 [Docker optimization]
│   ├── docker-compose.yml            [Local testing]
│   ├── amplify.yml                   [Amplify config]
│   ├── task-definition.json          [ECS config]
│   └── distribution-config.json      [CloudFront config]
│
├── 📚 DOCUMENTATION
│   ├── AWS_DEPLOYMENT_GUIDE.md       [Complete guide (long)]
│   ├── AWS_DEPLOYMENT_QUICKSTART.md  [Quick start (short)]
│   ├── AWS_DEPLOYMENT_README.md      [Main README]
│   ├── AWS_DEPLOYMENT_CHECKLIST.md   [Checklist & summary]
│   └── AWS_DEPLOYMENT_SETUP_COMPLETE.md [This setup complete]
│
├── 🚀 SCRIPTS
│   ├── deploy-ecr.sh                 [Linux/Mac deployment]
│   └── deploy-ecr.ps1                [Windows PowerShell]
│
├── 🔧 CONFIGURATION
│   ├── next.config.ts                [AWS optimized]
│   ├── .env.example                  [Environment template]
│   └── package.json                  [Updated with scripts]
│
├── 📡 API
│   └── src/app/api/health/route.ts   [Health endpoint]
│
├── 💻 SOURCE CODE
│   ├── src/                          [Application code]
│   ├── public/                       [Static assets]
│   ├── .github/                      [GitHub config]
│   └── node_modules/                 [Dependencies]
│
└── 📋 PROJECT FILES
    ├── README.md                     [Original README]
    ├── package.json                  [Updated]
    ├── tsconfig.json                 [TypeScript config]
    └── tailwind.config.js            [Tailwind config]
```

---

## Quick Command Reference

### AWS Setup
```bash
aws configure                          # Setup credentials
aws sts get-caller-identity           # Verify setup
aws iam get-user                       # Check user
```

### Development
```bash
npm install                           # Install dependencies
npm run dev                           # Start dev server
npm run build                         # Build production
npm run lint                          # Run linter
```

### Docker
```bash
docker build -t portfolio .           # Build image
docker-compose up                     # Local development
docker ps                             # List containers
docker logs container-id              # View logs
docker stop container-id              # Stop container
```

### Deployment
```bash
# Amplify
amplify init && amplify push

# ECR (Linux/Mac)
./scripts/deploy-ecr.sh latest

# ECR (Windows)
.\scripts\deploy-ecr.ps1 -ImageTag "latest"

# S3
aws s3 sync out/ s3://bucket-name/

# CloudFront
aws cloudfront create-distribution --distribution-config file://distribution-config.json
```

### Monitoring
```bash
aws logs tail /ecs/portfolio --follow          # ECS logs
aws logs tail /aws/amplify/build --follow      # Amplify logs
curl http://localhost:3000/api/health          # Health check
aws cloudwatch describe-alarms                 # View alarms
```

---

## Architecture Selection Guide

### Choose AMPLIFY if:
✅ You're new to AWS  
✅ You want the fastest deployment (5 min)  
✅ You don't want to manage servers  
✅ You want automatic CI/CD  
✅ You want free HTTPS & CDN  

### Choose EC2 if:
✅ You want full control  
✅ You're comfortable with servers  
✅ You want to run background jobs  
✅ You have specific requirements  
✅ You have some Linux experience  

### Choose ECS if:
✅ You need auto-scaling  
✅ You have high traffic  
✅ You want containerization benefits  
✅ You're building enterprise apps  
✅ You need multiple replicas  

### Choose S3 if:
✅ Your site is fully static  
✅ You want lowest cost  
✅ You want global distribution  
✅ You have no backend API  
✅ You just need a simple portfolio  

### Choose Lambda if:
✅ You want serverless  
✅ Traffic is very unpredictable  
✅ You only pay for what you use  
✅ You're okay with cold starts  
✅ You don't need background jobs  

---

## Success Indicators

### ✅ Deployment Successful When:

1. **Application Accessible**
   - Visit your domain in browser
   - Page loads without errors
   - All links work

2. **Performance Good**
   - Page load time < 3 seconds
   - Images optimized
   - CSS/JS cached

3. **Health Check Working**
   - `curl https://yourdomain.com/api/health`
   - Returns valid JSON
   - Status code: 200

4. **Monitoring Active**
   - CloudWatch logs appearing
   - Metrics being tracked
   - Alarms configured

5. **Security Confirmed**
   - HTTPS/SSL active
   - Security headers present
   - No console errors

---

## Troubleshooting Quick Links

| Issue | Solution |
|-------|----------|
| AWS credentials fail | Run `aws configure` |
| Docker build fails | `docker builder prune -a` |
| Port in use | `lsof -i :3000` and `kill -9 PID` |
| ECR push fails | Verify IAM permissions |
| Amplify build fails | Check build logs in console |
| Health check fails | Check `/api/health` endpoint |
| Domain not working | Wait 5 min for DNS propagation |
| HTTPS not working | Check certificate status |

---

**Your portfolio is ready for AWS deployment! 🚀**

Choose your architecture above and follow the deployment guide.

Good luck! 🎉
