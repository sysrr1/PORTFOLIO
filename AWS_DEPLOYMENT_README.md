# 🚀 Portfolio - AWS Deployable Project

> A production-ready Next.js portfolio fully configured for AWS deployment with multiple deployment options.

## 📋 What's Included

This project is pre-configured for AWS deployment with:

✅ **Dockerfile** - Optimized multi-stage Docker build  
✅ **Docker Compose** - Local testing environment  
✅ **AWS Amplify Config** - Easy one-click deployment  
✅ **ECS/ECR Ready** - Container orchestration support  
✅ **GitHub Actions CI/CD** - Automatic deployments  
✅ **Environment Templates** - `.env.example` for configuration  
✅ **Deployment Scripts** - Bash and PowerShell deployment scripts  
✅ **CloudFront Config** - CDN distribution ready  
✅ **Comprehensive Guides** - Step-by-step deployment documentation  

---

## 🎯 Quick Start

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Local Testing (Docker)

```bash
# Build Docker image
npm run docker:build

# Run with Docker Compose
npm run docker:compose

# Open http://localhost:3000
```

---

## 🌍 Deployment Options

Choose your preferred AWS deployment method:

| Option | Time | Difficulty | Cost |
|--------|------|-----------|------|
| **[Amplify](#amplify)** | 5 min | ⭐ Easy | Free* |
| **[EC2 + Docker](#ec2)** | 20 min | ⭐⭐⭐ Medium | $5-10/mo |
| **[ECS + ECR](#ecs)** | 30 min | ⭐⭐⭐ Medium | $3-10/mo |
| **[S3 + CloudFront](#s3)** | 15 min | ⭐⭐ Easy | $1-5/mo |
| **[Lambda](#lambda)** | 30 min | ⭐⭐⭐⭐ Hard | $0.50/mo |

*Free tier eligible for 12 months

---

## 📖 Deployment Guides

### 🟢 Amplify (Recommended)

**Best for:** Beginners, fast deployment, built-in CI/CD

```bash
# 1. Install Amplify CLI
npm install -g @aws-amplify/cli

# 2. Initialize
amplify init

# 3. Deploy
amplify push
```

👉 **[Full Amplify Guide](AWS_DEPLOYMENT_GUIDE.md#option-1-aws-amplify-recommended--easiest)**

---

### 🐳 EC2 with Docker

**Best for:** Full control, traditional hosting

```bash
# 1. Launch EC2 instance (Ubuntu 22.04, t3.small)
# 2. SSH into instance
# 3. Install Docker & Node.js
# 4. Clone repository
# 5. Run: docker-compose up
```

👉 **[Full EC2 Guide](AWS_DEPLOYMENT_GUIDE.md#option-2-ec2-with-docker)**

---

### 🔲 ECS + ECR

**Best for:** Production, auto-scaling, high availability

```bash
# 1. Push image to ECR
./scripts/deploy-ecr.sh latest

# 2. Create ECS cluster
aws ecs create-cluster --cluster-name portfolio-cluster

# 3. Create service
aws ecs create-service ...
```

👉 **[Full ECS Guide](AWS_DEPLOYMENT_GUIDE.md#option-3-ecs-with-ecr-container-orchestration)**

---

### 💾 S3 + CloudFront

**Best for:** Static portfolio, lowest cost

```bash
# 1. Enable static export in next.config.ts
output: 'export'

# 2. Build
npm run build

# 3. Upload to S3
aws s3 sync out/ s3://bucket-name/
```

👉 **[Full S3 Guide](AWS_DEPLOYMENT_GUIDE.md#option-5-s3--cloudfront-static-export)**

---

### ⚡ Lambda

**Best for:** Serverless, pay-per-use

👉 **[Full Lambda Guide](AWS_DEPLOYMENT_GUIDE.md#option-4-lambda--cloudfront-serverless)**

---

## 🔐 Setup AWS Access

### Prerequisites
- AWS Account
- AWS CLI installed
- IAM user with appropriate permissions

### Configure AWS CLI

```bash
# Install AWS CLI v2
# Visit: https://aws.amazon.com/cli/

# Configure credentials
aws configure

# Verify setup
aws sts get-caller-identity
```

### Create IAM User

1. Go to [IAM Console](https://console.aws.amazon.com/iam)
2. Create user with:
   - Programmatic access (access key + secret)
   - Permissions: `AdministratorAccess` (or specific services)
3. Copy credentials to `.env.local`

---

## 📝 Environment Variables

```bash
# Copy template
cp .env.example .env.local

# Edit with your values
NEXT_PUBLIC_API_URL=https://yourdomain.com
NODE_ENV=production
AWS_REGION=us-east-1
NEXT_PUBLIC_UNOPTIMIZED_IMAGES=false
```

---

## 🔄 CI/CD with GitHub Actions

Automatic deployment on push to `main` branch.

### Setup

1. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/username/portfolio.git
   git push -u origin main
   ```

2. **Add GitHub Secrets**
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `AWS_REGION`

3. **Enable workflow**
   - Push code → Automatic deployment starts
   - View logs in GitHub Actions tab

### Workflow Includes

✅ Install dependencies  
✅ Run linter  
✅ Build application  
✅ Deploy to AWS  
✅ Send notifications  

---

## 📦 Available npm Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Docker
npm run docker:build     # Build Docker image
npm run docker:run       # Run Docker container
npm run docker:compose   # Run with Docker Compose
npm run docker:stop      # Stop Docker Compose

# AWS Amplify
npm run aws:amplify:init      # Initialize Amplify
npm run aws:amplify:deploy    # Deploy with Amplify
npm run aws:amplify:open      # Open Amplify console

# Deployment
npm run aws:test              # Test production build
npm run deploy:local          # Full local deployment test
```

---

## 🧪 Test Before Deploying

Always test locally first:

```bash
# Test production build
npm run build
npm run start

# Test with Docker
docker-compose up

# Visit http://localhost:3000
```

---

## 📊 Project Structure

```
portfolio/
├── src/
│   ├── app/                 # Next.js pages
│   ├── components/          # React components
│   ├── data/               # Static data & config
│   └── lib/                # Utilities & helpers
├── public/                 # Static assets
├── scripts/                # Deployment scripts
│   ├── deploy-ecr.sh      # Linux/Mac ECR deployment
│   └── deploy-ecr.ps1     # Windows PowerShell deployment
├── .github/
│   └── workflows/
│       └── aws-deploy.yml # GitHub Actions CI/CD
├── Dockerfile             # Docker image definition
├── docker-compose.yml     # Local Docker environment
├── amplify.yml           # Amplify configuration
├── next.config.ts        # Next.js configuration (AWS-optimized)
├── task-definition.json  # ECS task definition
└── AWS_DEPLOYMENT_GUIDE.md  # Comprehensive guide
```

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Environment variables configured
- [ ] `.env.local` not committed to Git
- [ ] Local testing passed (`docker-compose up`)
- [ ] All tests pass (`npm run lint`)
- [ ] AWS credentials configured
- [ ] IAM permissions verified
- [ ] Security groups configured (if using EC2)
- [ ] Domain registered (optional)
- [ ] SSL certificate ready (if needed)
- [ ] CloudWatch monitoring enabled
- [ ] Backups configured
- [ ] Auto-scaling enabled (for production)

---

## 💰 Cost Optimization

### Free Tier (12 months)
- EC2: 750 hours/month (t2.micro)
- S3: 5GB storage
- Data Transfer: 100GB
- CloudFront: 50GB

### Cost Reduction Tips
1. Use S3 + CloudFront (lowest cost)
2. Enable auto-scaling
3. Use Spot instances for EC2
4. Monitor with CloudWatch
5. Set up budget alerts

---

## 📊 Monitoring & Logging

### CloudWatch

```bash
# View logs
aws logs tail /ecs/portfolio --follow
aws logs tail /aws/amplify/build --follow

# Create alarms
aws cloudwatch put-metric-alarm ...
```

### Application Health

- Set up health checks
- Enable auto-recovery
- Configure auto-scaling policies
- Setup CloudWatch alerts

---

## 🆘 Troubleshooting

### Common Issues

**Docker build fails**
```bash
docker builder prune -a
docker build --no-cache -t portfolio .
```

**Port 3000 already in use**
```bash
lsof -i :3000
kill -9 PID
```

**AWS credentials not working**
```bash
aws sts get-caller-identity
aws configure
```

**Amplify build fails**
- Check build logs in Amplify console
- Verify `amplify.yml` syntax
- Run `npm run build` locally first

👉 **[Full Troubleshooting Guide](AWS_DEPLOYMENT_GUIDE.md#troubleshooting)**

---

## 📚 Documentation

- **[AWS_DEPLOYMENT_GUIDE.md](AWS_DEPLOYMENT_GUIDE.md)** - Comprehensive deployment guide
- **[AWS_DEPLOYMENT_QUICKSTART.md](AWS_DEPLOYMENT_QUICKSTART.md)** - Quick start guide
- **[Docker Documentation](https://docs.docker.com/)**
- **[Next.js Deployment](https://nextjs.org/docs/deployment)**
- **[AWS Services Documentation](https://docs.aws.amazon.com/)**

---

## 🤝 Support

### Getting Help

1. Check the **[Troubleshooting Guide](AWS_DEPLOYMENT_GUIDE.md#troubleshooting)**
2. Review **[AWS Documentation](https://docs.aws.amazon.com/)**
3. Check **[GitHub Issues](https://github.com)**
4. Ask in AWS Forums or Stack Overflow

### Useful Resources

- [AWS Free Tier](https://aws.amazon.com/free/)
- [Amplify Documentation](https://docs.amplify.aws/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Docker Documentation](https://docs.docker.com/)

---

## ✅ Next Steps

1. **Choose Deployment Option**
   - Beginners: → **Amplify**
   - More Control: → **EC2 with Docker**
   - Enterprise: → **ECS with ECR**
   - Cheapest: → **S3 + CloudFront**

2. **Configure AWS**
   ```bash
   aws configure
   ```

3. **Test Locally**
   ```bash
   docker-compose up
   ```

4. **Deploy**
   - Follow your chosen option's guide

5. **Configure Domain** (Optional)
   - Update DNS records
   - Enable HTTPS

6. **Setup CI/CD** (Optional)
   - Push to GitHub
   - Add deployment secrets
   - Automatic deployments start

7. **Monitor** 
   - Setup CloudWatch
   - Configure alarms
   - Enable logging

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🎉 Success!

Your portfolio is now AWS-ready! Choose your deployment option above and get started.

**Questions?** Read the comprehensive guides or check AWS documentation.

**Happy deploying! 🚀**

---

*Last updated: 2026*  
*Next.js 15.4.6 | Node.js 20.x | AWS Ready*
