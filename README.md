# 🎵 Jhenkara — Musical Instrument Store (AWS CI/CD & Docker Project)

**Jhenkara** is a responsive web storefront for classical and contemporary musical instruments, built with HTML, CSS, and JavaScript, containerized with Docker, and automatically deployed to AWS EC2 using an end-to-end CI/CD pipeline.

---

## 🏗️ Architecture & CI/CD Workflow

```text
GitHub (Surya1816) 
   │  (git push triggers webhook)
   ▼
AWS CodePipeline (jhenkara-pipeline)
   │
   ├──► 1. Source Stage: Fetches latest code from GitHub (main branch)
   │
   ├──► 2. Build Stage (AWS CodeBuild):
   │       • Fetches Docker Hub credentials securely from AWS SSM Parameter Store
   │       • Builds Nginx-based Docker image from Dockerfile
   │       • Pushes image to Docker Hub (surya18s/jhenkara-app:latest)
   │       • Passes deployment script forward as BuildArtifact
   │
   └──► 3. Deploy Stage (AWS CodePipeline Native EC2 / SSM):
           • Targets Ubuntu EC2 instance via tag (new=sample-app)
           • Executes scripts/deploy.sh via AWS Systems Manager (SSM)
           • Pulls latest Docker image and restarts container on Port 80
```

---

## 🛠️ Tech Stack & AWS Services Used

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (Category filtering & interactive cart counter)
* **Containerization:** Docker (`nginx:alpine` lightweight web server)
* **Source Control:** Git & GitHub (`Surya1816/jhenkara-instrument-shop`)
* **Container Registry:** Docker Hub (`surya18s/jhenkara-app`)
* **CI/CD Orchestration:** AWS CodePipeline
* **Build Automation:** AWS CodeBuild (`buildspec.yml`)
* **Secrets Management:** AWS Systems Manager (SSM) Parameter Store (`SecureString` for Docker Hub PAT)
* **Compute & Hosting:** AWS EC2 (Ubuntu Server, Default VPC, Security Group allowing Ports 22 & 80)
* **Security & Access:** AWS IAM Roles & Least-Privilege Policies (EC2 Instance Profile, CodeBuild Role, CodePipeline Service Role)

---

## 📂 Project Structure

```text
jhenkara-instrument-shop/
├── index.html              # Main storefront UI
├── style.css               # Responsive styling and layout
├── script.js               # Instrument catalog, category filter, and cart logic
├── Dockerfile              # Multi-step Nginx container build definition
├── buildspec.yml           # AWS CodeBuild instructions (SSM login, build, push)
├── scripts/
│   └── deploy.sh           # Deployment script executed on EC2 to refresh container
└── README.md               # Project documentation
```

---

## 🚀 How Automated Deployment Works

1. **Code Change:** Edit `index.html`, `style.css`, or `script.js` locally in VS Code.
2. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Update Jhenkara storefront"
   git push origin main
   ```
3. **Zero-Touch Deployment:** GitHub webhooks trigger **AWS CodePipeline**, which automatically rebuilds the Docker container in **CodeBuild**, pushes the updated image to **Docker Hub**, and deploys it to the live **Ubuntu EC2** server on Port 80.

---

## 👨‍💻 Author

* **GitHub:** [@Surya1816](https://github.com)
* **Docker Hub:** [surya18s](https://docker.com)

## 📸 Project Screenshots

### 1. Live Jhenkara Storefront (Hosted on AWS EC2 via Docker)
![Jhenkara Live Web App](images/jhenkara-live-app.png)

### 2. Automated AWS CodePipeline Execution (Source → Build → Deploy)
![AWS CodePipeline Succeeded](images/codepipeline-success.png)
