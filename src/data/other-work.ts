// Baris "Other work" di halaman utama, dipendekkan dari content/profile.md.
// `project` adalah slug halaman proyek yang ditautkan.
export const otherWork: { topic: string; text: string; project?: string }[] = [
  {
    topic: 'Highly available Kubernetes on RHEL 9',
    text: 'A cluster with 3 control-plane nodes, kept available with Keepalived and HAProxy.',
  },
  {
    topic: 'Data lakehouse',
    text: 'Tables in Apache Iceberg, a catalog in Apache Polaris, queries through Trino, dashboards in Apache Superset, on S3-compatible storage.',
    project: 'lakehouse-ml-platform',
  },
  {
    topic: 'ML pipelines on Kubeflow',
    text: 'Pipelines on Kubeflow, with Katib for hyperparameter tuning and KServe for model serving.',
    project: 'taxi-fare-estimate',
  },
  {
    topic: 'Cluster security',
    text: 'Kyverno policies, CIS Benchmark checks, Vault KMS secret encryption, network policies and TLS between services.',
  },
  {
    topic: 'Monitoring, logging and backup',
    text: 'OpenSearch, VictoriaLogs, Prometheus, Perses dashboards and Velero.',
  },
  {
    topic: 'Installation automation',
    text: 'Shell scripts for service deployment, and RPM packages for installing Kubernetes and its add-ons.',
  },
];
