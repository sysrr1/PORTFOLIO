# AWS Deployment Quick Start

## 🚀 Choose Your Deployment Method

### ⭐ **Option 1: AWS Amplify (Recommended - 5 minutes)**

The easiest way to deploy your portfolio to AWS with automatic CI/CD.

```bash
# 1. Install Amplify CLI
npm install -g @aws-amplify/cli

# 2. Initialize Amplify
amplify init
# Follow prompts (default values are fine)

# 3. Deploy
amplify push

# 4. Open in browser
amplify open
```

**Pros:**
- ✅ Zero infrastructure management
- ✅ Automatic HTTPS
- ✅ Free tier available
- ✅ Built-in CI/CD from GitHub

---

### 🐳 **Option 2: Docker + ECR (15 minutes)**

Build and push Docker image to AWS ECR (Elastic Container Registry).

```bash
# Windows PowerShell
.\scripts\deploy-ecr.ps1 -ImageTag "latest" -AwsRegion "us-east-1"

# Linux/Mac
chmod +x scripts/deploy-ecr.sh
./scripts/deploy-ecr.sh latest
```

**Manual Steps:**
```bash
# Get AWS Account ID
aws sts get-caller-identity --query Account --output text

# Login to ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin \
  YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

# Build and push
docker build -t portfolio .
docker tag portfolio:latest \
  YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/portfolio:latest
docker push \
  YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/portfolio:latest
```

**Next:** Deploy to EC2, ECS, or EKS using the image

---

### 🖥️ **Option 3: EC2 Instance (20 minutes)**

Deploy to a single EC2 instance with Docker.

```bash
# 1. Create EC2 instance
#    - AMI: Ubuntu 22.04 LTS
#    - Type: t3.small (eligible for free tier)
#    - Storage: 20GB
#    - Security: Allow ports 22, 80, 443

# 2. SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# 3. Install Docker
sudo apt-get update
sudo apt-get install docker.io -y
sudo usermod -aG docker ubuntu

# 4. Clone and deploy
git clone https://github.com/yourusername/portfolio.git
cd portfolio
docker build -t portfolio .
docker run -d -p 80:3000 --name portfolio portfolio

# 5. Install Nginx
sudo apt-get install nginx -y
# Configure Nginx to proxy to port 3000

# 6. Setup SSL
sudo apt-get install certbot python3-certbot-nginx -y
sudo certbot certonly --standalone -d your-domain.com
```

---

### 🔧 **Option 4: Amplify via Console (No CLI)**

Easiest way without command line.

1. Visit [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Click **Create App** → **GitHub**
3. Authorize GitHub & select your repository
4. Click **Save and Deploy**
5. Wait 2-3 minutes for deployment

---

## 📋 Prerequisites

### Required:
- [ ] AWS Account
- [ ] AWS CLI configured (`aws configure`)
- [ ] Git push to GitHub
- [ ] Node.js 20+ installed locally

### Verify Setup:
```bash
# Check AWS
aws sts get-caller-identity

# Check Node
node --version  # v20.x or higher

# Check Git
git --version
```

---

## 🔐 Setup AWS Credentials

```bash
# Configure AWS CLI
aws configure

# Enter:
# AWS Access Key ID: YOUR_KEY
# AWS Secret Access Key: YOUR_SECRET
# Default region: us-east-1
# Default format: json

# Verify
aws sts get-caller-identity
```

**Get IAM credentials:**
1. Go to [IAM Console](https://console.aws.amazon.com/iam)
2. Click Users → Create user
3. Enable console + programmatic access
4. Attach policy: `AdministratorAccess`
5. Copy Access Key ID & Secret

---

## 📝 Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://yourdomain.com
NODE_ENV=production
AWS_REGION=us-east-1
NEXT_PUBLIC_UNOPTIMIZED_IMAGES=false
```

---

## 🧪 Test Locally First

```bash
# Test with Docker
docker-compose up

# Visit http://localhost:3000
# Press Ctrl+C to stop

# Or test production build
npm run build
npm run start
```

---

## 🚀 Deployment Commands

### Amplify
```bash
amplify push          # Deploy
amplify open          # Open in browser
amplify delete        # Remove
```

### Docker
```bash
docker-compose up              # Local testing
docker build -t portfolio .    # Build image
docker run -p 3000:3000 portfolio  # Run locally
```

### AWS CLI
```bash
aws amplify create-app               # Create app
aws ecs create-service               # Create ECS service
aws s3 sync out/ s3://bucket-name/   # Sync S3 (static)
```

---

## 📊 Cost Estimates (Per Month)

| Option | EC2 | Data Transfer | Total |
|--------|-----|---|-----|
| **Amplify** | Free* | Free* | Free* |
| **EC2** | $5-10 | $0.09/GB | $5-15 |
| **ECS** | $2-5 | $0.09/GB | $3-10 |
| **S3+CloudFront** | $0 | $0.085/GB | $0-5 |

*Free tier eligible (first 12 months)

---

## ✅ Verify Deployment

After deployment:

```bash
# Test endpoint
curl https://yourdomain.com

# Check status
aws amplify describe-app        # For Amplify
aws ec2 describe-instances      # For EC2
aws ecs describe-services       # For ECS

# View logs
aws logs tail /ecs/portfolio --follow     # ECS logs
aws logs tail /aws/amplify/build --follow # Amplify logs
```

---

## 🆘 Troubleshooting

### Port already in use
```bash
# Find and kill process
lsof -i :3000
kill -9 PID
```

### Docker login failed
```bash
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin \
  YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com
```

### Build takes too long
- EC2: Use larger instance (t3.medium)
- Amplify: Check build logs in console
- Docker: Clear cache: `docker builder prune -a`

### Domain not working
1. Wait 5 minutes for DNS propagation
2. Check Route53 records
3. Check CloudFront distribution status

---

## 📚 Full Documentation

See [AWS_DEPLOYMENT_GUIDE.md](AWS_DEPLOYMENT_GUIDE.md) for:
- Detailed step-by-step guides
- Multiple deployment options
- CI/CD setup with GitHub Actions
- Monitoring and logging
- Cost optimization tips
- Production checklist

---

## 🎯 Next Steps

1. **Choose Option** → Pick your preferred deployment method above
2. **Setup Credentials** → Run `aws configure`
3. **Test Locally** → Run `docker-compose up`
4. **Deploy** → Follow the instructions for your chosen option
5. **Configure Domain** → Add custom domain
6. **Enable CI/CD** → Setup GitHub Actions for auto-deployment
7. **Monitor** → Setup CloudWatch alerts

---

## 💡 Pro Tips

- **Always test locally first** with `docker-compose up`
- **Use GitHub Actions** for automatic deployment on push
- **Enable CloudFront** to reduce costs and improve speed
- **Setup monitoring** before going live
- **Use S3 for assets** to save bandwidth costs
- **Enable auto-scaling** for production

---

**Questions?** Check the full guide or AWS documentation!

Happy deploying! 🚀
