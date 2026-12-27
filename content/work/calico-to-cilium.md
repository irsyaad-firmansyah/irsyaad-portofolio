---
title: Moving cluster networking from Calico to Cilium
summary: After the team moved cluster networking from Calico to Cilium, I adjusted the setup and found out why some rules behaved differently.
tools: [Cilium, Hubble, Calico, Istio, Kubernetes]
order: 4
draft: false
references:
  - title: Cilium documentation, Layer 3 policies
    url: https://docs.cilium.io/en/stable/security/policy/layer3/
  - title: Cilium documentation, Integration with Istio
    url: https://docs.cilium.io/en/stable/network/servicemesh/istio/
---

## The starting point

In Kubernetes, apps talk to each other through a network layer that a plugin provides. Calico and Cilium both do this job. They connect the apps, and they enforce network rules that say who may connect to whom. Every app depends on this layer, so replacing it is risky: one small mistake can cut off services that worked the day before.

## The choice

This work was on an on-premise data platform. Moving it from Calico to Cilium was a team decision. This story is about what happened after the move, not about which tool is better.

## What I did

After the move, I made two changes, as part of the team that runs the platform. I added a rule that lets the dashboard reach the API server through Cilium's "kube-apiserver" identity, and I set Cilium to share the network plugin settings with Istio. I used Hubble to find the rejected connection, then tested the dashboard end to end to confirm the fix.

## What went wrong, and the fixes

Both problems came from default settings in Cilium that our setup had to account for.

**A rule that looked right but blocked traffic.** A network rule allowed a dashboard to reach the Kubernetes API server, the part of the cluster that receives every management request. The rule looked correct, but the connection was blocked.

To find out why, I used Hubble, the monitoring tool that comes with Cilium. It shows rejected connections and where they were going. Leftover Calico files were a suspect at first, but after checking, they were not the cause.

The real reason was that the rule named the API server by its IP address. By default, Cilium does not match IP-based rules against things inside the cluster, such as pods and nodes. The fix was to write the rule with Cilium's built-in "kube-apiserver" identity instead of an IP address.

A good network rule opens only the connections that are needed (least privilege). When an allow rule does not match, blocking the traffic is safer than letting it through. The connection failed, but it failed in the safe direction.

**Two plugins on the same servers.** Cilium and Istio both install a network component on every server. By default, Cilium takes over the network plugin settings on each server and moves the configuration of other plugins aside. Because of that, the Istio part kept disappearing and being installed again. The fix was to set Cilium to share instead of taking over.

If the Istio part is missing, app traffic can skip the checks that Istio is supposed to apply.

## The result

The dashboard's access to the API server no longer depends on an IP address, and rejected connections can be seen directly in Hubble.

After changing the network layer, every rule needs to be tested again, both the ones that should pass and the ones that should be blocked. The rule files can stay the same while their behavior changes.
