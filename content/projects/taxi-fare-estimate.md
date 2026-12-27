---
title: Taxi fare estimate
summary: An ML pipeline that estimates a New York taxi fare before the trip starts, using public data.
type: ML pipeline exercise on Kubeflow
status: In progress
stack: [Apache Spark, XGBoost, Kubeflow Pipelines, Katib, KServe]
order: 4
draft: false
---

## The question

How much will a trip cost, if we only know the pickup zone, the destination zone and the time?

The real distance and duration are only known after the trip. A model that uses them looks accurate but cannot be used before departure, so I left them out.

## How it works

- Spark prepares the public NYC taxi data.
- Katib searches for good model settings, and the training pipeline runs on Kubeflow.
- The model gives a low, middle and high estimate instead of one number.
- KServe serves the model.
