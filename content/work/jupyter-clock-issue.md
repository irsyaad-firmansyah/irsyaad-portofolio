---
title: The notebook that would not open
summary: A notebook that only showed a connection error, traced to one server whose clock had fallen behind.
tools: [Jupyter, Istio, chrony, Kubernetes]
order: 6
draft: false
references:
  - title: Istio documentation, Security concepts
    url: https://istio.io/latest/docs/concepts/security/
  - title: chrony documentation, chrony.conf (makestep)
    url: https://chrony-project.org/doc/4.9/chrony.conf.html
---

## The symptom

A Jupyter notebook would not open. Jupyter is a tool where people write and run code in the browser, step by step. Instead of the notebook, the page only showed "upstream connect error".

This was on an on-premise data platform. I traced and fixed the problem as part of the team that runs it.

## What I checked

The notebook itself was running normally, so the problem was not in the app.

The clue was a time that did not add up. The server recorded the notebook as started long before it was even scheduled. That made me suspect the server clocks.

I compared the time and the sync status on every server. On one server, the sync history showed that its clock had really fallen far behind.

## The cause

One server's clock had fallen well behind because time sync had been off. After sync was turned back on, the gap was only corrected little by little, so the clock was still far off.

Istio protects connections between services with certificates, and each certificate has a start time and an end time. It uses mutual TLS: both sides show a certificate before they exchange any data. To a server whose clock is behind, a new certificate looks like it is not valid yet, so the connection is refused.

Refusing a certificate that is not valid yet is the correct behavior. The fix is to correct the clock, not to turn the check off.

## The fix

I used chrony, the service that keeps the server clock in sync, to set the clock straight to the correct time instead of waiting for the slow correction. After that, the notebook opened again.

To stop this from happening again, I changed the chrony settings so that a large gap is corrected right away.

## What I learned

A service that is running is not always giving the right result. Check how far off the clock is, not only whether sync is running.

Accurate time is part of security, because certificates and tokens depend on it.
