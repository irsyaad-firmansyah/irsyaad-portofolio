---
title: Running is not the same as working
summary: Automated tests that check whether platform services actually work for users, not only whether they are running.
tools: [Ansible, Kubernetes]
order: 3
draft: false
references:
  - title: Kubernetes documentation, Pod Lifecycle
    url: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/
  - title: Ansible documentation, Testing Strategies
    url: https://docs.ansible.com/projects/ansible/latest/reference_appendices/test_strategies.html
---

## The starting point

Kubernetes can show every app as "Running" while users still cannot log in or run a query. In Kubernetes, "Running" only means that at least one container has started or is starting, not that the service does its job. Checking everything by hand is slow, and it is easy to miss a step.

## The choice

This work was on an on-premise data platform. The approach was automated tests written with Ansible, a tool that runs a list of tasks on servers in order. The tests come in four kinds:

- **Health**: is the service up?
- **Config**: are its settings correct?
- **Access**: can the right people get in, and is everyone else refused?
- **Function**: can the service really be used? For example, create a test user, run a query, train a small model, open a notebook, then clean everything up.

## What I did

I decided what to test and what counts as a pass or a fail. I ran the tests on the cluster and fixed the tests that were wrong.

## What went wrong, and the fixes

**Services that were not installed.** A test for a service that was not installed was marked as failed, and the run waited until it timed out. The fix was to check first whether the service exists. If it does not, the test is marked "skip", with the reason.

**Tests can be wrong too.** Some of the first failures came from wrong assumptions in the tests, not from the platform. So every failure is checked first, before anything on the platform is changed.

## Security habits

Test what should be refused as well, such as a wrong password or a fake token.

A testing tool has wide access, so it should run with as few rights as possible: not as root, with files it cannot change, and with access keys it can only read.

## The result

The tests found a service that was installed but could not start any of its apps. The cluster's security rules rejected them because one setting was missing. After the setting was added, the same tests passed.
