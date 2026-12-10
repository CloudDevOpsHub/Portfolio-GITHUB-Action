/* ============================================================
   ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT
   ------------------------------------------------------------
   • Your portfolio website (index.html) reads everything from here.
   • GitHub Actions also builds your profile README.md from here.
   • Keep the quotes "" and commas , exactly as they are.
   • Status values allowed: "completed" | "in-progress" | "upcoming"
   ============================================================ */

window.PORTFOLIO = {

  // ---------- 1. ABOUT YOU ----------
  github: "YOUR_GITHUB_USERNAME",          // exactly as in github.com/<username>
  name: "Your Full Name",
  role: "Cloud & DevOps Engineer",
  tagline: "Multi-Cloud (AWS · Azure · GCP) + DevOps + AI",
  location: "Indore, India",
  openToWork: true,                         // true = shows "Open to Work" badge
  lookingFor: "Cloud Engineer / DevOps Engineer roles",
  currentlyLearning: "Terraform, Ansible and Python Boto3 automation",
  photo: "",                                // blank = uses your GitHub profile photo
  about: "I build and automate cloud infrastructure on AWS, Azure and GCP. I work hands-on with Linux, CI/CD pipelines, Docker, Kubernetes and Terraform, and I use AI tools to automate DevOps work. Trained in the Multi-Cloud + DevOps with AI bootcamp at CloudDevOpsHub.",

  // ---------- 2. CONTACT (leave "" to hide a button) ----------
  contact: {
    email: "you@example.com",
    linkedin: "",                           // https://www.linkedin.com/in/...
    instagram: "",
    youtube: "",
    resume: ""                              // e.g. "assets/resume.pdf" after uploading the PDF
  },

  // ---------- 3. BATCH ----------
  batch: {
    program: "Multi-Cloud + DevOps with AI",
    number: "45",
    institute: "CloudDevOpsHub",
    website: "https://clouddevopshub.com"
  },

  // ---------- 4. PROGRESS (update as you go) ----------
  progress: {
    practicalsDone: 32, practicalsTotal: 36,
    mockInterviewsDone: 4, mockInterviewsTotal: 8
  },

  // Icons shown on your GitHub profile (ids from https://skillicons.dev)
  skillIcons: "aws,azure,gcp,linux,bash,python,git,github,githubactions,jenkins,gitlab,docker,kubernetes,terraform,ansible,prometheus,grafana,nginx,mysql,postgres,vscode",

  skills: {
    "Cloud": ["AWS (EC2, IAM, S3, RDS, VPC, ELB, CloudWatch, Lambda)", "Azure", "GCP (Compute Engine, GKE)"],
    "Linux & Scripting": ["Linux Administration", "Bash", "Python", "Boto3"],
    "CI/CD": ["Git", "GitHub", "Jenkins", "GitLab", "GitHub Actions", "Azure DevOps", "Maven"],
    "Containers": ["Docker", "Dockerfile", "Kubernetes", "GKE", "EKS", "Helm"],
    "IaC & Config": ["Terraform", "Ansible"],
    "Monitoring & Security": ["Prometheus", "Grafana", "SonarQube", "Trivy"],
    "AI for DevOps": ["Prompt Engineering", "GitHub Copilot", "Gemini API", "MLOps", "AIOps", "MCP"]
  },

  // ---------- 5. CAREER TRACKS (unlock when the module is "completed") ----------
  careerTracks: [
    { icon: "🐧", role: "Linux Admin", also: "System Admin · L1/L2 Linux Support", afterModule: 2 },
    { icon: "☁️", role: "Cloud Engineer", also: "AWS Cloud Engineer · Cloud Support Associate", afterModule: 3 },
    { icon: "🔄", role: "DevOps Engineer", also: "Build & Release · Kubernetes Engineer", afterModule: 5 },
    { icon: "🚀", role: "Multi-Cloud / MLOps Engineer", also: "Sr. DevOps · AIOps Engineer", afterModule: 9 }
  ],

  // ---------- 6. BOOTCAMP JOURNEY ----------
  modules: [
    { id: 1, name: "Cloud & DevOps + AI Foundation", status: "completed",
      skills: ["DevOps", "Cloud Computing", "Virtualization", "AI", "Copilot"] },
    { id: 2, name: "Linux Administration for DevOps + GCP", status: "completed",
      skills: ["Linux", "systemctl", "SSH", "Permissions", "YUM/APT", "GCP VM"] },
    { id: 3, name: "AWS Top 10 Services + 10+ Practicals", status: "completed",
      skills: ["EC2", "IAM", "EBS", "ELB", "S3", "RDS", "VPC", "CloudWatch", "Lambda"] },
    { id: 4, name: "Core CI/CD: Git, GitHub, Jenkins & GitLab", status: "completed",
      skills: ["Git", "GitHub", "Jenkins Pipelines", "Maven", "GitLab", "Master-Agent"] },
    { id: 5, name: "Docker & Kubernetes + GKE + Monitoring", status: "completed",
      skills: ["Docker", "Kubernetes", "GKE", "Helm", "Prometheus", "Grafana"] },
    { id: 6, name: "Ansible & Terraform + Automation (IaC)", status: "in-progress",
      skills: ["Terraform", "Ansible", "Bash", "Python", "Boto3"] },
    { id: 7, name: "ATS Resume + Students' Choice Topic", status: "upcoming",
      skills: ["ATS Resume", "Chosen topic"] },
    { id: 8, name: "Azure DevOps & Real-time AI", status: "upcoming",
      skills: ["Azure", "Azure DevOps", "Generative AI", "AI Agents"] },
    { id: 9, name: "8 Real-time Live Projects", status: "upcoming",
      skills: ["End-to-end projects", "Architecture"] }
  ],

  // ---------- 7. PROJECTS ----------
  // code = your GitHub repo link, live = deployed URL. Leave "" until ready.
  // Add your own projects by copying one { ... } block.
  projects: [
    { title: "CI/CD Pipeline Automation", level: "Intermediate", status: "upcoming",
      why: "Every code push is built, tested, containerized and deployed automatically. No manual releases.",
      built: ["Jenkins pipeline triggered on every Git push (Jenkinsfile: build → test → package)", "Docker image pushed to Docker Hub", "Auto-deploy to a remote server"],
      stack: ["GitHub", "Jenkins", "Docker", "Docker Hub", "Node.js / Spring Boot"],
      impact: "Built an end-to-end Jenkins CI/CD pipeline that builds, containerizes and deploys an app on every Git push.",
      code: "", live: "" },
    { title: "Microservices Deployment on GKE", level: "Intermediate", status: "upcoming",
      why: "Modern apps run as many small services that must scale and survive node failures.",
      built: ["E-commerce app made of microservices", "3-node GKE cluster", "Deployments, Services and ReplicaSets", "Scaling and high availability tested live"],
      stack: ["GKE", "Kubernetes", "kubectl", "Docker", "gcloud"],
      impact: "Deployed a multi-service e-commerce application on a 3-node GKE cluster with scaling and high availability.",
      code: "", live: "" },
    { title: "Terraform IaC: 40 AWS Resources", level: "Advanced", status: "upcoming",
      why: "Repeatable infrastructure from code instead of console clicks.",
      built: ["~40 AWS resources from code", "VPC, Subnets, EC2, ELB, Auto Scaling, RDS, Elastic IP", "init → plan → apply → destroy workflow"],
      stack: ["Terraform", "HCL", "AWS VPC", "EC2", "ELB", "RDS"],
      impact: "Provisioned a 40-resource AWS environment (VPC, EC2, ELB, Auto Scaling, RDS) using Terraform.",
      code: "", live: "" },
    { title: "DevSecOps Implementation", level: "Advanced", status: "upcoming",
      why: "Code and container images are scanned before they reach production.",
      built: ["Containerized online quiz application", "SonarQube code quality and security analysis", "Trivy image vulnerability scanning"],
      stack: ["Docker", "SonarQube", "Trivy", "CI/CD"],
      impact: "Implemented DevSecOps with SonarQube code analysis and Trivy image scanning for a containerized app.",
      code: "", live: "" },
    { title: "Azure DevOps CI/CD", level: "Intermediate", status: "upcoming",
      why: "Enterprises on Microsoft Azure need engineers who know the full Azure DevOps suite.",
      built: ["Azure Boards and Repos", "Azure Pipelines for build and release", "Azure Test Plans and Artifacts"],
      stack: ["Azure Repos", "Azure Boards", "Azure Pipelines", "Azure Artifacts"],
      impact: "Delivered full CI/CD on Azure DevOps using Repos, Boards, Pipelines, Test Plans and Artifacts.",
      code: "", live: "" },
    { title: "Gemini AI ATS App on Multi-Cloud", level: "Advanced · AI", status: "upcoming",
      why: "Apps are adding AI features, and DevOps engineers run and integrate AI APIs on cloud.",
      built: ["Python ATS resume checker", "Gemini AI API integration", "Running across AWS + GCP"],
      stack: ["Python", "Gemini AI", "AWS", "GCP"],
      impact: "Built and deployed a Python ATS application integrated with Gemini AI across AWS and GCP.",
      code: "", live: "" },
    { title: "MLOps on AWS EKS", level: "Advanced · AI", status: "upcoming",
      why: "A trained model only creates value once it is deployed and operated like any other service.",
      built: ["Train a model on AWS", "Serve predictions with FastAPI", "Containerize and run on EKS"],
      stack: ["Python", "FastAPI", "Docker", "AWS EKS"],
      impact: "Trained and served an ML model with FastAPI on AWS EKS following MLOps practices.",
      code: "", live: "" },
    { title: "AIOps Automations", level: "Advanced · AI", status: "upcoming",
      why: "Production generates too many alerts for humans. AI spots issues faster and triggers action.",
      built: ["AI-based operations decisions", "Azure AI inference for analysis", "Dashboards for AI-driven insights"],
      stack: ["Python", "Azure AI Inference", "Dashboards"],
      impact: "Built an AIOps automation that detects operational issues with AI and triggers actions.",
      code: "", live: "" },
    { title: "Kubernetes MCP Server", level: "Advanced · AI", status: "upcoming",
      why: "AI agents need a safe, standard way to talk to infrastructure. MCP is that bridge.",
      built: ["MCP server deployed on GKE", "AI assistants connected to the cluster", "Manage K8s in natural language"],
      stack: ["GCP", "Kubernetes", "MCP"],
      impact: "Deployed a Kubernetes MCP server on GCP enabling AI agents to interact with the cluster.",
      code: "", live: "" },
    { title: "Capstone: Students' Choice", level: "Your pick", status: "upcoming",
      why: "The batch votes on a topic and builds it end to end.",
      built: ["Topic chosen by batch vote", "End-to-end implementation"],
      stack: ["GitHub Actions / Bedrock / Kafka / n8n"],
      impact: "Implemented a [chosen topic] solution end to end as a cohort capstone.",
      code: "", live: "" }
  ],

  // ---------- 8. CERTIFICATIONS (optional) ----------
  // Example: { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2026", link: "https://..." }
  certifications: []
};
