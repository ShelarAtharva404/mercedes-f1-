# 🏎️ Mercedes-AMG F1 Team Website

A full-stack production-ready web application for the Mercedes-AMG Petronas F1 Team, featuring an online store, race information, team management, and a complete CI/CD pipeline.

---

## 📋 Table of Contents
1. [Tech Stack](#tech-stack)
2. [Features](#features)
3. [Project Structure](#project-structure)
4. [Quick Start (Local)](#quick-start-local)
5. [Docker Setup](#docker-setup)
6. [Database Seeding](#database-seeding)
7. [API Reference](#api-reference)
8. [Jenkins CI/CD](#jenkins-cicd)
9. [Terraform AWS Setup](#terraform-aws-setup)
10. [Deployment Guide](#deployment-guide)
11. [Environment Variables](#environment-variables)

---

## 🛠 Tech Stack

| Layer       | Technology                                      |
|-------------|------------------------------------------------|
| Frontend    | React 18 + Vite + React Router + TanStack Query |
| Backend     | Node.js + Express.js + JWT Auth                |
| Database    | MongoDB Atlas (Mongoose ODM)                   |
| Styling     | Custom CSS (Mercedes F1 theme: Black/Silver/Teal)|
| Docker      | Multi-stage builds, Docker Compose             |
| CI/CD       | Jenkins Pipeline (Jenkinsfile)                 |
| IaC         | Terraform (AWS EC2, VPC, S3, ECR)             |
| Web Server  | Nginx (frontend), Node.js (backend)            |

---

## ✨ Features

### 🌐 Public Pages
- **Home** – Hero section, team stats, featured drivers, latest news, store CTA
- **Drivers** – Current & past drivers with stats (wins, podiums, championships)
- **Cars** – Full car specifications and technical data
- **Scoreboard** – Driver and Constructor standings table
- **Race Calendar** – Upcoming/completed races with expandable results
- **News** – Articles with category filter and search
- **Team History** – Animated timeline of achievements
- **Store** – Product listing with category filter, search, add to cart

### 🔐 Authentication
- Register / Login / Logout with JWT
- Password hashing with bcryptjs
- Protected routes (user + admin)
- Profile management

### 🛒 E-Commerce
- Product detail with size/colour selector
- Cart with quantity management
- Checkout with dummy payment system
- Order history per user

### 🛠️ Admin Panel
- Dashboard with live stats
- Full CRUD for: Users, Drivers, Cars, Products, News, Race Calendar, Orders
- Order status management (processing → confirmed → shipped → delivered)
- Modal form editor

---

## 📁 Project Structure

```
mercedes-f1/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js     # Register, login, profile
│   │   │   ├── cartController.js     # Cart CRUD
│   │   │   ├── orderController.js    # Order create/manage
│   │   │   └── factory.js            # Generic CRUD factory
│   │   ├── middleware/
│   │   │   ├── auth.js               # JWT protect + authorize
│   │   │   └── errorHandler.js       # Global error handler
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Driver.js
│   │   │   ├── Car.js
│   │   │   ├── Product.js
│   │   │   ├── Cart.js
│   │   │   ├── Order.js
│   │   │   ├── RaceCalendar.js
│   │   │   ├── Scoreboard.js
│   │   │   ├── News.js
│   │   │   └── History.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── users.js
│   │   │   ├── drivers.js
│   │   │   ├── cars.js
│   │   │   ├── products.js
│   │   │   ├── cart.js
│   │   │   ├── orders.js
│   │   │   ├── raceCalendar.js
│   │   │   ├── scoreboard.js
│   │   │   ├── news.js
│   │   │   └── history.js
│   │   ├── utils/
│   │   │   ├── logger.js             # Winston logger
│   │   │   └── seed.js               # DB seed script
│   │   └── server.js                 # Express app entry
│   ├── tests/
│   │   └── api.test.js
│   ├── .env.example
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── jest.config.json
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   │   └── AdminCrudPage.jsx  # Reusable CRUD modal table
│   │   │   ├── common/
│   │   │   │   ├── AdminRoute.jsx
│   │   │   │   ├── LoadingPage.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   └── layout/
│   │   │       ├── Layout.jsx         # Main layout + Navbar + Footer
│   │   │       └── AdminLayout.jsx    # Admin sidebar layout
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── pages/
│   │   │   ├── Admin/
│   │   │   │   ├── AdminCalendar.jsx
│   │   │   │   ├── AdminCars.jsx
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── AdminDrivers.jsx
│   │   │   │   ├── AdminNews.jsx
│   │   │   │   ├── AdminOrders.jsx
│   │   │   │   ├── AdminProducts.jsx
│   │   │   │   └── AdminUsers.jsx
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── Calendar/Calendar.jsx
│   │   │   ├── Cars/
│   │   │   │   ├── CarDetail.jsx
│   │   │   │   └── Cars.jsx
│   │   │   ├── Dashboard/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   └── OrderHistory.jsx
│   │   │   ├── Drivers/
│   │   │   │   ├── DriverDetail.jsx
│   │   │   │   └── Drivers.jsx
│   │   │   ├── History/History.jsx
│   │   │   ├── Home/Home.jsx
│   │   │   ├── News/
│   │   │   │   ├── News.jsx
│   │   │   │   └── NewsDetail.jsx
│   │   │   ├── Scoreboard/Scoreboard.jsx
│   │   │   └── Store/
│   │   │       ├── Cart.jsx
│   │   │       ├── Checkout.jsx
│   │   │       ├── ProductDetail.jsx
│   │   │       └── Store.jsx
│   │   ├── services/
│   │   │   └── api.js                # Axios + all API functions
│   │   ├── App.jsx
│   │   ├── index.css                 # Global styles + CSS variables
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
│
├── terraform/
│   ├── main.tf                       # VPC, EC2, S3, ECR, Security Groups
│   ├── variables.tf
│   ├── outputs.tf
│   ├── terraform.tfvars.example
│   ├── userdata.sh                   # EC2 bootstrap (Docker install)
│   └── .gitignore
│
├── jenkins/
│   ├── Jenkinsfile                   # Full 9-stage CI/CD pipeline
│   └── JENKINS_SETUP.md
│
├── docker-compose.yml                # Production compose
├── docker-compose.dev.yml            # Development overrides
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Git

### 1. Clone & Configure

```bash
git clone https://github.com/youruser/mercedes-f1.git
cd mercedes-f1
```

### 2. Configure Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB Atlas URI and JWT secret
nano .env
npm install
```

### 3. Configure Frontend

```bash
cd ../frontend
npm install
```

### 4. Seed Database

```bash
cd ../backend
node src/utils/seed.js
```

### 5. Start Development Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**Frontend:** http://localhost:5173  
**Backend API:** http://localhost:5000  
**Health check:** http://localhost:5000/health

### Default Login Credentials (after seeding)
| Role  | Email                   | Password     |
|-------|-------------------------|--------------|
| Admin | admin@mercedesf1.com    | Admin@123456 |
| User  | fan@example.com         | Fan@123456   |

---

## 🐳 Docker Setup

### Production (full stack)

```bash
# Copy and configure environment
cp backend/.env.example .env

# Build and start all services
docker compose up -d --build

# Check logs
docker compose logs -f

# Stop
docker compose down
```

### Development (with hot reload)

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up
```

---

## 🗄️ Database Seeding

```bash
cd backend
node src/utils/seed.js
```

Seeding creates:
- 2 users (1 admin, 1 regular)
- 2 drivers (George Russell, Lewis Hamilton)
- 2 cars (W14, W15)
- 8 products (clothing, accessories, collectibles)
- 3 news articles
- 4 history entries (2014–2021)
- 6 race calendar entries (2024 season)
- 2024 championship standings

---

## 📡 API Reference

Base URL: `http://localhost:5000/api`

### Auth
| Method | Endpoint                    | Access  |
|--------|-----------------------------|---------|
| POST   | /auth/register              | Public  |
| POST   | /auth/login                 | Public  |
| GET    | /auth/me                    | Private |
| PUT    | /auth/profile               | Private |
| PUT    | /auth/change-password       | Private |

### Resources (standard CRUD pattern)
Each resource (`/drivers`, `/cars`, `/products`, `/news`, `/history`, `/race-calendar`, `/scoreboard`) follows:

| Method | Endpoint        | Access       |
|--------|-----------------|--------------|
| GET    | /:resource      | Public       |
| GET    | /:resource/:id  | Public       |
| POST   | /:resource      | Admin only   |
| PUT    | /:resource/:id  | Admin only   |
| DELETE | /:resource/:id  | Admin only   |

### Cart (requires auth)
| Method | Endpoint      | Description        |
|--------|---------------|--------------------|
| GET    | /cart         | Get user's cart    |
| POST   | /cart         | Add item           |
| PUT    | /cart/:itemId | Update quantity    |
| DELETE | /cart/:itemId | Remove item        |
| DELETE | /cart         | Clear cart         |

### Orders (requires auth)
| Method | Endpoint              | Access  |
|--------|-----------------------|---------|
| POST   | /orders               | Private |
| GET    | /orders/my-orders     | Private |
| GET    | /orders/:id           | Private |
| GET    | /orders               | Admin   |
| PUT    | /orders/:id/status    | Admin   |

### Query Parameters (all GET lists)
```
?page=1&limit=20&sort=-createdAt&search=keyword&field=value
```

---

## 🔁 Jenkins CI/CD

### Pipeline Stages
```
1. Checkout         → Clone repository, extract commit info
2. Install Deps     → npm ci (backend + frontend in parallel)
3. Run Tests        → Jest tests + coverage report + lint
4. Build Frontend   → vite build → dist/
5. Build Docker     → Build backend + frontend images
6. Push Images      → Push to Docker Hub with build tag
7. Terraform        → Init → Plan → Apply (main branch only)
8. Deploy to EC2    → SCP compose file + SSH deploy script
9. Smoke Test       → curl /health endpoint
```

### Required Jenkins Credentials
```
dockerhub-credentials  → Docker Hub username/password
aws-access-key         → AWS Access Key ID (secret text)
aws-secret-key         → AWS Secret Access Key (secret text)
ec2-host               → EC2 public IP (secret text)
ec2-ssh-key            → SSH private key file
mongodb-uri            → MongoDB connection string
jwt-secret             → JWT secret key
```

See `jenkins/JENKINS_SETUP.md` for full setup instructions.

---

## 🏗️ Terraform AWS Setup

### Prerequisites
- Terraform 1.5+ installed
- AWS CLI configured (`aws configure`)
- SSH key pair generated

### Generate SSH Key
```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/mercedes-f1
```

### Configure Variables
```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
nano terraform.tfvars   # Fill in your values
```

### Deploy Infrastructure
```bash
cd terraform

# Initialize providers
terraform init

# Preview changes
terraform plan

# Apply (creates EC2, VPC, Security Groups, S3, ECR)
terraform apply

# After apply, note the outputs:
# ec2_public_ip  → Your server IP
# ssh_command    → SSH connection command
```

### Terraform Resources Created
| Resource             | Description                               |
|----------------------|-------------------------------------------|
| aws_vpc              | Isolated virtual network                  |
| aws_subnet           | Public subnet in availability zone A      |
| aws_internet_gateway | Internet access for VPC                   |
| aws_security_group   | Firewall: ports 22, 80, 443, 5000        |
| aws_key_pair         | SSH key for EC2 access                    |
| aws_instance         | EC2 t3.small running Ubuntu 22.04        |
| aws_eip              | Static public IP for EC2                  |
| aws_s3_bucket        | Optional static frontend hosting          |
| aws_ecr_repository   | Docker image registry (backend+frontend)  |

### Destroy (clean up AWS resources)
```bash
terraform destroy
```

---

## ☁️ Deployment Guide (AWS EC2)

### Manual Deployment (without Jenkins)

```bash
# 1. SSH into EC2
ssh -i ~/.ssh/mercedes-f1 ubuntu@YOUR_EC2_IP

# 2. Clone the repo
git clone https://github.com/youruser/mercedes-f1.git /app
cd /app

# 3. Create production .env
cat > .env <<EOF
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/mercedes_f1
JWT_SECRET=your-very-secure-secret-min-32-chars
NODE_ENV=production
FRONTEND_URL=http://YOUR_EC2_IP
JWT_EXPIRE=30d
EOF

# 4. Start with Docker Compose
docker compose up -d --build

# 5. Seed the database
docker compose exec backend node src/utils/seed.js

# 6. Check logs
docker compose logs -f
```

### MongoDB Atlas Setup
1. Create free account at https://cloud.mongodb.com
2. Create a free M0 cluster
3. Add database user with read/write permissions
4. Whitelist EC2 IP (or 0.0.0.0/0 for development)
5. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/mercedes_f1`

---

## ⚙️ Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=super-secret-32-char-minimum-key
JWT_EXPIRE=30d
FRONTEND_URL=http://localhost:5173
ADMIN_EMAIL=admin@mercedesf1.com
ADMIN_PASSWORD=Admin@123456
```

### Frontend (.env)
```env
VITE_API_URL=/api
```

---

## 🧪 Running Tests

```bash
# Backend tests
cd backend
npm test

# With coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

---

## 🔒 Security Features
- JWT authentication with expiry
- bcryptjs password hashing (12 rounds)
- Rate limiting (100 req/15min)
- Helmet.js security headers
- CORS configured to frontend origin only
- Input validation with express-validator
- Role-based access control (user/admin)
- Non-root Docker user
- Encrypted EBS volumes

---

## 📦 Production Checklist
- [ ] Change `JWT_SECRET` to a random 64-character string
- [ ] Restrict `ssh_allowed_cidr` to your IP only
- [ ] Enable MongoDB Atlas IP allowlist
- [ ] Set up HTTPS with Let's Encrypt (Certbot)
- [ ] Configure domain name and DNS
- [ ] Set up automated database backups
- [ ] Configure CloudWatch monitoring
- [ ] Set Jenkins to run on HTTPS
