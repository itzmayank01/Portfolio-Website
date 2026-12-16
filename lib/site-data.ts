export const profile = {
  name: 'Mayank Thakur',
  role: 'DevOps & Cloud Engineer',
  currentRole: 'DevOps Engineer Intern',
  currentCompany: 'Xebia',
  currentMode: 'Remote',
  tagline: 'Building reliable, secure and automated cloud infrastructure.',
  location: 'Dehradun, India',
  email: 'mayankthakur9181@gmail.com',
  linkedin: 'https://linkedin.com/in/mayankthakur1',
  github: 'https://github.com/itzmayank01',
  credly: 'https://www.credly.com/users/mayank-thakur.68a2ad09',
  photo: '/mayank.png',
  headshot: '/mayank.png',
  summary:
    'I design and automate end-to-end delivery pipelines — from containerized builds and infrastructure-as-code to security scanning and production observability. AWS Certified Solutions Architect focused on shipping fast without breaking things.',
}

// Config for the contact/social CTA bar and AWS certifications section.
// Email + LinkedIn URL live on `profile` above; referenced from components, never hardcoded.
export const social = {
  linkedinFollowers: '20K+',
  linkedinFollowersLabel: 'engineers following',
  resumePath: '/resume/Mayank-Thakur-Resume.pdf',
  jacketImage: '/images/IMG_6451.png',
}

export const stats = [
  { value: '85%', label: 'Fewer security vulnerabilities' },
  { value: '50%', label: 'Faster CI/CD pipelines' },
  { value: '99.9%', label: 'Production uptime' },
  { value: '4x', label: 'Cloud certifications' },
]

export type SkillGroup = {
  title: string
  icon: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Cloud & Platforms',
    icon: 'Cloud',
    items: ['AWS', 'GCP', 'Linux', 'Route 53', 'CloudFront'],
  },
  {
    title: 'Containers & Orchestration',
    icon: 'Boxes',
    items: ['Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'Amazon ECS/EKS'],
  },
  {
    title: 'Infrastructure as Code',
    icon: 'Server',
    items: ['Terraform', 'Ansible', 'CloudFormation'],
  },
  {
    title: 'CI/CD Automation',
    icon: 'GitBranch',
    items: ['Jenkins', 'GitHub Actions', 'CodePipeline', 'CodeDeploy'],
  },
  {
    title: 'Security & Monitoring',
    icon: 'Shield',
    items: ['Trivy', 'Snyk', 'SonarQube', 'Prometheus', 'Grafana', 'CloudWatch'],
  },
  {
    title: 'Languages & Scripting',
    icon: 'Terminal',
    items: ['Python', 'Bash', 'C++', 'Java', 'Shell'],
  },
]

// Coding stack shown in the marquee
export const techStack = [
  'AWS',
  'Kubernetes',
  'Docker',
  'Terraform',
  'Jenkins',
  'GitHub Actions',
  'ArgoCD',
  'Helm',
  'Ansible',
  'Prometheus',
  'Grafana',
  'Trivy',
  'SonarQube',
  'Python',
  'Bash',
  'Linux',
  'GCP',
]

export type Experience = {
  company: string
  role: string
  period: string
  points: string[]
}

export const experience: Experience[] = [
  {
    company: 'Xebia',
    role: 'Remote DevOps Engineer Intern',
    period: 'May 2026 — Present',
    points: [
      'Implemented security vulnerability detection for Docker images and open-source dependencies using Trivy and Snyk, preventing over 5 critical security incidents.',
      'Engineered CI/CD pipelines using Docker, AWS, Jenkins, Terraform, and GitHub, reducing deployment failures by 30%.',
      'Collaborated with 8+ developers to implement DevSecOps best practices, reducing security vulnerabilities by 85%.',
      'Built a SonarQube POC with quality gates and PR decoration in GitHub Actions CI/CD for Python microservices.',
    ],
  },
  {
    company: 'F13 Technologies',
    role: 'AWS Cloud Intern',
    period: 'Mar 2026 — May 2026',
    points: [
      'Provisioned and managed 10+ AWS resources (EC2, S3, IAM, VPC) with Terraform, cutting manual provisioning time by 60%.',
      'Built CI/CD pipelines with Jenkins and GitHub Actions, reducing deployment time from 30 to under 10 minutes.',
      'Configured CloudWatch dashboards and alarms for 15+ resources, reducing incident detection time by 50%.',
    ],
  },
  {
    company: 'OctaNet Services Pvt Ltd',
    role: 'Python Developer Intern',
    period: 'Jul 2024 — Aug 2024',
    points: [
      'Built data validation scripts in Python, decreasing data entry errors by 40%.',
      'Integrated 5+ REST APIs and processed JSON datasets of 10,000+ records for BI dashboards.',
    ],
  },
]

export type Project = {
  title: string
  category: string
  status: string
  description: string
  // Omitted when there is no product screenshot yet — the card falls back to a
  // GitHub-marked panel instead of a placeholder image.
  image?: string
  // Optional set of screenshots to auto-cycle through on the card. When present,
  // takes precedence over the single `image`.
  images?: string[]
  // Caption shown per entry in `images`, same length/order. Crossfades in sync
  // with the screenshot it describes.
  imageCaptions?: string[]
  device: 'laptop' | 'tablet'
  browserUrl?: string
  tech: string[]
  link: string
  // Live deployment URL. When set, the card's "Live" link points here;
  // otherwise it falls back to `link` (the source repo).
  liveUrl?: string
}

export const projects: Project[] = [
  {
    title: 'WhichCloud — Cloud Architecture Synthesis',
    category: 'Cloud Platform',
    status: 'Live',
    description:
      'A constraint-driven, LLM-augmented framework that turns a plain-English app description into 2–3 cost-optimal cloud architectures — with real Infracost pricing, a generated architecture diagram, and deployable Terraform.',
    image: '/projects/whichcloud.png',
    images: [
      '/projects/whichcloud-landing.png',
      '/projects/whichcloud-pricing.png',
      '/projects/whichcloud-terraform.png',
      '/projects/whichcloud-architecture.png',
    ],
    imageCaptions: [
      'Describe your app in plain English',
      'Live pricing across AWS, Azure & GCP',
      'Terraform generated automatically',
      'Architecture diagrams, auto-drawn',
    ],
    device: 'laptop',
    browserUrl: 'whichcloud.vercel.app',
    tech: ['FastAPI', 'Next.js', 'Terraform', 'Infracost', 'PostgreSQL', 'Redis'],
    link: 'https://github.com/itzmayank01/WhichCloud',
    liveUrl: 'https://whichcloud.vercel.app/',
  },
  {
    title: 'Cloud-Native 3-Tier App on AWS EKS',
    category: 'Kubernetes · DevSecOps',
    status: 'Open Source',
    description:
      'End-to-end CI/CD on Amazon EKS with GitHub Actions — automated build, security scanning and production deploy on every merge. Cut pipeline time by 50% with self-hosted runners.',
    image: '/projects/eks-3tier.png',
    device: 'laptop',
    browserUrl: 'github.com/itzmayank01',
    tech: ['AWS EKS', 'GitHub Actions', 'Trivy', 'SonarQube', 'ALB', 'Route 53'],
    link: 'https://github.com/itzmayank01/3-tier-user-platform-devops',
  },
  {
    title: 'Campus Connect — Academic Platform',
    category: 'Cloud Platform',
    status: 'Live',
    description:
      'A cloud-based academic platform serving 500+ users at 99.9% uptime. Provisioned with Terraform and monitored with Prometheus & Grafana for reproducible, observable deployments.',
    image: '/projects/campus-connect.jpg',
    device: 'laptop',
    browserUrl: 'campus-connect-three-liart.vercel.app',
    tech: ['Terraform', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'PostgreSQL'],
    link: 'https://github.com/itzmayank01',
    liveUrl: 'https://campus-connect-three-liart.vercel.app/',
  },
  {
    title: 'AWS Infrastructure Automation',
    category: 'Infrastructure as Code',
    status: 'Case Study',
    description:
      'Reusable Terraform modules provisioning EC2, S3, IAM and VPC across environments, with CloudWatch observability baked in — reducing manual provisioning effort by 60%.',
    image: '/projects/aws-architecture.png',
    device: 'laptop',
    browserUrl: 'github.com/aws-samples/generative-ai-applications-foundational-architecture',
    tech: ['Terraform', 'AWS', 'CloudWatch', 'Jenkins', 'IAM'],
    link: 'https://github.com/aws-samples/generative-ai-applications-foundational-architecture',
  },
]

export const certifications = [
  {
    title: 'AWS Certified Solutions Architect — Associate',
    issuer: 'Amazon Web Services',
    image: '/aws-badges/solutions-architect-associate.png',
  },
  {
    title: 'Google Cloud Certified — Associate Cloud Engineer',
    issuer: 'Google Cloud',
    image: '/badges/gcp-associate-cloud-engineer.png',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    image: '/aws-badges/cloud-practitioner.png',
  },
  {
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    image: '/aws-badges/ai-practitioner.png',
  },
]

export const education = {
  school: 'University of Petroleum and Energy Studies (UPES), Dehradun',
  degree: 'B.Tech in Computer Science',
  period: 'Aug 2023 — May 2027',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#work' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Activity', href: '#activity' },
  { label: 'Contact', href: '#contact' },
]
