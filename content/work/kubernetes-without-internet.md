---
title: Installing Kubernetes without internet access
summary: I worked on installs for servers that are cut off from the internet, and fixed a registry that needed its own image to start.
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

As part of a team, I worked on the install steps. I pointed the images to the local registry, ran test installs and tracked down why they failed.

## What went wrong, and the fixes

**The registry could not start itself.** During a test, the images filled the disk of the server that held the registry. Kubernetes stopped the apps on that server to free up space, the registry included, and removed images that were no longer in use. One of them was the registry's own image. When the registry tried to start again, it had to pull that image from itself.

I copied the missing image over from another server, and the registry started. Then I moved its data to a separate disk, so a full registry no longer affects the other apps on that server.

**A version nobody had prepared.** One add-on asked for its default version, but the registry held a different one, so it could not start. The fix was to pin the version, so the install only asks for what was prepared.

## Two things to think through

**What comes first.** A new server needs a few basic programs before it can use the local registry at all. So the basic programs are copied straight to the server, and the images are pulled after that. The registry's own image belongs in that first group.

**Fail early.** Check that every file is there before touching any server. A message that says "this file is missing" is much easier to deal with than an install that stops halfway.

## Security habits

Check each file's checksum, a short fingerprint of the file, so what gets installed is exactly what was prepared. Servers should not keep passwords they do not need. Sources that are not known should be refused.

## What I learned

A path that is rarely used is the one most likely to be broken. It is better to have one path that is used every time.
