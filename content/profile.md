# Profile

- Name: Irsyaad Firmansyah
- Headline: Developer at Labs247 | Kubernetes, Data Platform & MLOps | Informatics Student at UTDI
- Location: Yogyakarta, Indonesia
- LinkedIn: https://www.linkedin.com/in/irsyaad-firmansyah-492020205/
- Languages: Indonesian (native), English
- Email, GitHub, CV: see the owner's answers. Leave out anything not given.

## Opening line

I set up and maintain on-premise Kubernetes clusters for data and machine learning.

## About

I am a developer at Labs247 (PT Labs Digital & Elektronik Teknologi) in Yogyakarta, where I work on on-premise Kubernetes clusters used for data and machine learning. Most of my work is with Kubernetes, Istio, Keycloak, Kubeflow and Trino. Before this, I was a DevOps apprentice at Dua Empat Tujuh (SOLUSI247), working with Docker, CI/CD and Kubernetes. I am also studying Informatics at Universitas Teknologi Digital Indonesia (UTDI) in the class for working students. I am interested in platform engineering and MLOps roles.

## Work

### Developer, Labs247 (PT Labs Digital & Elektronik Teknologi)

Jun 2024 to present, Yogyakarta, hybrid

Summary: On-premise Kubernetes clusters for data and machine learning.

- Built single sign-on for services on Kubernetes with Keycloak (OIDC), oauth2-proxy and Istio, and connected Active Directory to Keycloak over LDAPS. (layer: Access)
- Set up a highly available on-premise Kubernetes cluster on RHEL 9 with 3 control-plane nodes (Keepalived and HAProxy), and migrated its network layer from Calico to Cilium. (layer: Cluster)
- Built a data lakehouse with Apache Iceberg, Apache Polaris, Trino, S3-compatible storage and Apache Superset. (layer: Data and ML)
- Built ML pipelines on Kubeflow, using Katib for hyperparameter tuning and KServe for model serving. (layer: Data and ML)
- Configured Kueue with 2 priority queues for Spark and training jobs, and added KEDA autoscaling for Trino workers based on Prometheus metrics. (layer: Scheduling and operations)
- Added security to the clusters with Kyverno policies, CIS Benchmark checks, Vault KMS secret encryption, network policies and TLS between services. (layer: Scheduling and operations)
- Set up logging, monitoring and backup with OpenSearch, VictoriaLogs, Prometheus, Perses dashboards and Velero. (layer: Scheduling and operations)
- Automated service deployment with shell scripts, and packaged the installation of Kubernetes and its add-ons as RPM packages. (layer: Cluster)

The "(layer: ...)" notes map each point to the diagram. Do not show them.

### DevOps Engineer (Apprenticeship), Dua Empat Tujuh (SOLUSI247)

Apr 2023 to Dec 2023, Yogyakarta, hybrid

Summary: Docker, CI/CD and Kubernetes.

- Set up and monitored Kubernetes clusters for application deployment.
- Wrote YAML scripts for CI/CD pipelines and automated application build and deployment.
- Containerized applications with Docker and updated the technical documentation.

## Education

Bachelor's degree in Informatics (in progress), Universitas Teknologi Digital Indonesia (UTDI), Yogyakarta, 2025 to 2029 (expected)

## Skills

- Containers and orchestration: Kubernetes, Docker, Helm, Kueue, KEDA, Velero
- Security and networking: Keycloak (OIDC/SSO), Istio, Cilium, oauth2-proxy, Kyverno, Vault, Network Policy
- Data: Apache Iceberg, Trino, Apache Spark, Apache Superset, SQL
- MLOps: Kubeflow Pipelines, Katib, KServe
- Monitoring and logging: Prometheus, Perses, OpenSearch, VictoriaLogs
- Automation and OS: Shell scripting, CI/CD (GitLab), RPM packaging, Python, Linux (RHEL 9)
