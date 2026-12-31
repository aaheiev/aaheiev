export interface ExperienceEntry {
  period: string;
  title: string;
  company: string;
  url?: string;
  note?: string;
  place: string;
  tech: string;
  bullets: string[];
}

export const experience: ExperienceEntry[] = [
  {
    period: 'Apr. 2026 – Present',
    title: 'Principal Systems Engineer / Lead DevOps',
    company: 'EuroCTP',
    url: 'https://euroctp.eu/en',
    place: 'Amsterdam, The Netherlands',
    tech: 'AWS, Azure EntraID, Low Latency Networking, On-Prem, Sentinel, IaM, PAM, Teleport, Kubernetes, EKS, Terraform, GitOps, ArgoCD, GitHub Actions, Helm, Ansible, DataDog, DevSecOps, Disaster Recovery',
    bullets: [
      'Owned cloud and on-prem platform engineering across multiple application environments / AWS regions',
      'On-prem multi-datacenter provisioning for low-latency trading applications stack',
      'Identity and access management',
      'Design and automation of failover and hybrid DR',
      'Application and infrastructure security workflows',
    ],
  },
  {
    period: 'July 2023 – Mar. 2026',
    title: 'Principal Systems Engineer',
    company: 'Backbase',
    url: 'https://www.backbase.com/grandcentral',
    place: 'Amsterdam, The Netherlands',
    tech: 'Azure, AKS, APIm, GitOps, GitHub Actions, Kubernetes, Terraform, Bicep, HELM, ArgoCD, Istio, Knative, Camel-K Integration Platform, Azure APIm, mTLS, PKI, Service Operator, Python, Disaster Recovery',
    bullets: [
      'Design, build and automate infrastructure and processes for multi-tenant banking API integration platform (Azure, Terraform and GitHub Actions)',
      'Hired and led a high-performing engineering team of 6 engineers',
      'PKI and mTLS for multi-tenant',
      'Driving SOC 2 Type I/II compliance',
      'DR automation',
    ],
  },
  {
    period: 'July 2021 – June 2023',
    title: 'Senior DevOps Engineer',
    company: 'BUX',
    url: 'https://getbux.com',
    place: 'Amsterdam, The Netherlands',
    tech: 'Google Cloud, FluxCD, Kubernetes, GKE, Terraform, HELM, GitHub Actions, Docker, CI/CD, Kafka, RabbitMQ, Istio, Elasticsearch',
    bullets: [
      'Modernized Google Cloud infrastructure and CI/CD by migrating legacy IaC to modular Terraform / GitHub Actions automation with approval capability',
      'Consolidated Jenkins/TeamCity CI/CD into GitHub Actions and GitOps',
    ],
  },
  {
    period: 'Jan. 2021 – June 2021',
    title: 'Senior IT Engineer',
    company: 'ABN AMRO',
    url: 'https://www.abnamro.nl',
    note: '(Via Infosys)',
    place: 'Amsterdam, The Netherlands',
    tech: 'Azure, Ansible, Murex, Oracle, Azure DevOps, PowerShell, NetApp Volumes',
    bullets: [
      'Automated Configuration as Code workflows in Ansible and Azure DevOps while migrating the Murex stack from on-premises data centers to Azure',
    ],
  },
  {
    period: 'Feb. 2020 – Dec. 2020',
    title: 'Site Reliability Engineer',
    company: 'XLinQ',
    url: 'https://www.xlinq.io/',
    note: '(ING) via Levy Professionals',
    place: 'Amsterdam, The Netherlands',
    tech: 'Azure, AKS, Docker, CI/CD, Kubernetes, Container Security, Automation, SIEM, IaC, PowerShell, Pipelines, Azure DevOps, Aqua Security, Monitoring, Application Security',
    bullets: [
      'Built Azure cloud and containerized microservice automation',
      'Security monitoring and SIEM detection rules in Azure Sentinel to strengthen application security and operational visibility',
    ],
  },
  {
    period: 'June 2018 – Jan. 2020',
    title: 'Senior DevOps Engineer',
    company: 'PitneyBowes',
    url: 'https://www.pitneybowes.com',
    place: 'TX, USA, remote contract',
    tech: 'CI/CD, Docker, Kubernetes, Jenkins, Kafka, Azure, AKS, AWS, PowerShell, TeamCity, Container Security, Automation, Airflow, H2O, IaC',
    bullets: [
      'Containerized a .NET event-processing stack, automated Kafka-to-Kinesis data synchronization, and migrated CI/CD and dev workloads from Azure to AWS',
    ],
  },
  {
    period: 'May 2010 – May 2018',
    title: 'Contractor / Freelancer DevOps',
    company: 'Various projects',
    place: 'Contractor / Freelancer',
    tech: 'VMware, Private Cloud, Ansible, Linux, AWS, Docker, Oracle, DBA, Automation, WEB, DNS domains, TLS / SSL',
    bullets: [
      'Architected PCI-DSS-compliant private/public cloud infrastructure from concept to production and optimized distributed database and network infrastructure for high-throughput IoT platforms',
    ],
  },
];
