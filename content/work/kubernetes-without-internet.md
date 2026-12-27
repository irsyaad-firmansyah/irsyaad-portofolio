---
title: Installing Kubernetes without internet access
summary: How to install Kubernetes on servers that are cut off from the internet, and why the same path should be used even when the internet is there.
tools: [Kubernetes, Container images, Local registry]
order: 6
draft: false
references:
  - title: Kubernetes documentation, Images
    url: https://kubernetes.io/docs/concepts/containers/images/
---

## The problem

A normal Kubernetes install downloads programs and images from the internet. An image is a packaged app with everything it needs to run, and a registry is the server that stores those images so machines can pull them. On servers that are cut off from the internet on purpose, that download step cannot happen.

## The approach

Prepare every file first. Put the images in a local registry, inside the closed network, and let the servers pull from there.

The same path is worth using even when the internet is available. Then there is only one way to install that has to be looked after and tested, instead of two.

## What I did

As part of a team, I worked on installs like this: adjusting the steps, testing them and finding out why they failed.

## Two things to think through

**What comes first.** A new server needs a few basic programs before it can use the local registry at all. So the basic programs are copied straight to the server, and the images are pulled after that.

**Fail early.** Check that every file is there before touching any server. A message that says "this file is missing" is much easier to deal with than an install that stops halfway.

## Security habits

Check each file's checksum, a short fingerprint of the file, so what gets installed is exactly what was prepared. Servers should not keep passwords they do not need. Sources that are not known should be refused.

## What I learned

A path that is rarely used is the one most likely to be broken. It is better to have one path that is used every time.
