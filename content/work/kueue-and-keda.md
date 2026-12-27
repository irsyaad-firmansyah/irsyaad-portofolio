---
title: Sharing compute with Kueue and KEDA
summary: I set up two priority queues for batch jobs and autoscaling for query workers, so important work has a fixed share and free capacity still gets used.
tools: [Kueue, KEDA, Prometheus, Trino, Spark, Kubernetes]
order: 4
draft: false
references:
  - title: Kueue documentation, Cluster Queue
    url: https://kueue.sigs.k8s.io/docs/concepts/cluster_queue/
  - title: KEDA documentation, Scaling Deployments
    url: https://keda.sh/docs/latest/concepts/scaling-deployments/
---

## The starting point

On a shared platform, server resources are limited and many people use them at once. Without rules, one big job can take most of the CPU and memory, and important jobs have to wait. For queries, a fixed number of workers can be too few when it is busy and sit idle when it is quiet. Clear rules help the data team, the ML team and the platform admins. This is also about availability, one of the goals of security: a service that runs out of resources can slow down or stop responding.

## The choice

This work was on an on-premise data platform, and using Kueue and KEDA was a team decision. They solve two different problems:

- **Kueue** decides which batch job may start, such as a Spark data job or a model training job. Jobs wait in a queue until there is room.
- **KEDA** adds or removes workers based on load. Here it scales the workers of Trino, the engine that runs SQL queries on the data. It reads its numbers from Prometheus, which collects metrics.

## What I did

As part of the team, I designed and configured the rules for two priority queues in Kueue, and I set up autoscaling for the Trino workers.

## What went wrong, and the fixes

**Who may borrow from whom.** This was the main problem. In Kueue, each queue has its own share of resources, and a queue can borrow another queue's share while it is unused. At first, the high-priority queue borrowed from the low-priority one. As a result, low-priority jobs still waited even when the borrowed resources looked idle. The reason is that Kueue counts the resources a job has reserved, not the CPU it actually uses.

The fix was to reverse the direction. The high-priority queue now has a fixed share. The low-priority queue may borrow what is empty, and that share is taken back when an important job arrives. The trade-off is that the borrowing job is stopped and goes back to the queue.

As a general rule, access to a high-priority queue should be limited. If everyone can use it, priority means nothing.

**A job that kept restarting.** A training job created child jobs, and its queue label was copied to them. Kueue treated the child jobs as not yet admitted and stopped them, and then another system started them again. The fix was to handle admission once, on the parent job only.

**Choosing the right signal for KEDA.** The triggers are queued queries and reserved memory, not CPU, because queries can pile up while CPU is still low. I matched the memory threshold to what a worker can hold: too high and it never fires, too low and workers get added too often. When workers are removed, each one finishes its work first, so running queries do not fail.

## The result

Important jobs have a fixed share, empty resources can still be used by other jobs, and the number of Trino workers follows the load.

The lesson I keep: before writing rules for sharing, learn what the tool actually counts. Reserved resources and used resources are two different things.
