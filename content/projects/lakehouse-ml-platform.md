---
title: Data lakehouse and ML platform
summary: An on-premise platform where teams query data with Trino and train models with Kubeflow.
type: Work on an on-premise data platform
status: In use, still being developed
stack: [Kubernetes, Trino, Apache Iceberg, Apache Polaris, Kubeflow, Keycloak, Istio]
order: 1
draft: false
---

## What it is

A Kubernetes platform that runs on our own servers. It holds a data lakehouse and the tools for training and serving models.

## What I did

- Set up the lakehouse: tables in Apache Iceberg, a catalog in Apache Polaris, queries through Trino, dashboards in Apache Superset.
- Put the services behind single sign-on with Keycloak and Istio.
- Set up two priority queues with Kueue, so important jobs can go first when resources are limited.
- Added autoscaling for Trino workers with KEDA, based on queued queries and reserved memory.
