---
title: Single sign-on on a shared gateway
summary: I connected new services to Keycloak, moved logins from an older login service, and fixed login rules on a shared gateway.
tools: [Keycloak, oauth2-proxy, Istio, Kubernetes]
order: 2
draft: false
references:
  - title: Istio documentation, RequestAuthentication
    url: https://istio.io/latest/docs/reference/config/security/request_authentication/
  - title: OWASP REST Security Cheat Sheet, JWT section
    url: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
---

## The starting point

Without single sign-on (SSO), every service has its own login, so data and ML teams juggle many accounts and platform admins manage access in each service one by one. Scattered accounts are also a risk in general: people tend to reuse passwords, and when someone leaves, an account can be forgotten. With SSO, new logins can be stopped from one place. The other side is that this one system needs extra care, because a problem there affects many services at once.

## How the pieces fit

This work was on an on-premise data platform where several services share one gateway. The gateway is the front door: every request from a browser passes through it first. Three tools split the job:

- **Keycloak** keeps the user identities and hands out tokens. A token is a signed note that says who you are.
- **oauth2-proxy** handles the browser login for Kubeflow, a set of tools for building and running machine learning workflows.
- **Istio** checks the token at the gateway, before the request reaches the app.

Because several services share the gateway, oauth2-proxy works as a login checker that the gateway asks (external authorization), not as a proxy placed in front of one app.

It helps to keep two ideas apart. Authentication checks who you are. Authorization decides what you may open. SSO mostly handles the first, so each service still has to set its own access rights.

## What I did

I integrated Keycloak single sign-on with several new services and moved logins from an older login service to Keycloak, as part of the team that runs the platform. I also worked on the login setup at the gateway and tracked down why requests failed. One of those failures came from server clocks that did not match. After the changes, I tested the login end to end.

## Moving the logins

To move away from the older login service, I first created the client and the user accounts in Keycloak. A client is the entry that lets an app use Keycloak for login, and oauth2-proxy needs its ID and secret.

After that I changed the login address in oauth2-proxy, the RequestAuthentication and AuthorizationPolicy rules in Istio, and the routes at the gateway. If the address had changed first, logins would have failed.

The accounts were already in Keycloak, so people only had to log in again.

## What went wrong, and the fixes

**The Kubeflow login caught other services.** The login rule for Kubeflow also applied to other services on the gateway. Their requests were sent to the wrong login or rejected. The fix was to limit the rule to the Kubeflow address. A rule that is too broad breaks other services, and one that is too narrow can leave a gap, so the scope has to be exact.

**Valid tokens were rejected.** The tokens from Keycloak were genuine, but the gateway refused them because it did not know their issuer yet. Before a token is trusted, its signature, issuer, expiry time and intended service should all be checked. So the check stayed on, and Keycloak was registered as a trusted issuer.

**Two smaller ones.** Sometimes a session was still open but its token had expired, so the token is now renewed before it runs out. Short-lived tokens are a good thing: if one leaks, it stops working soon. And when server clocks were a few minutes apart, valid tokens looked invalid, because a token carries the time it was issued and the time it expires. Keeping the clocks in sync is part of keeping logins working.

## The result

Several services can now share one gateway without their login rules getting in each other's way. A check at the gateway does not replace checks inside each app and in the network.
