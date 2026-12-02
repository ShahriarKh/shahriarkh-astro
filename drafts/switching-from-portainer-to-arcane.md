---
slug: switching-from-portainer-to-arcane
title: Switching from Portainer to Arcane
summary: Comparing Portainer & Arcane, and why I decided to switch
---

When we started to deploy our containers on our own infra, I started to dig various tools to choose the best one for its managemenet (this is one of my hobbies 💀). 

We run on Docker Swarm — Kubernetes was too much for us — and unfortunately, the ecosystem around it isn't that big. Tools are either outdated, really simple, or purely vibecoded. A vibecoded app isn't inherently bad, but for something like Swarm management, I prefer stable & mature tools that are battle-tested or at least there is some guy behind it to maintain it.

So, I came up with a short list of options, crossed out many for either immaturity, not having "GitOps", or having multiple moving parts (like Dokploy having its own Postgres + Traefik + …) and came down to two main options: [Portainer](https://www.portainer.io/) and [Arcane](https://getarcane.app/).

At that time (few months ago), Arcane was on v2 and had 5.6k GitHub stars, appearing as a fresh project compared to the famous Portainer being in the industry since 2016. Given that, I decided to go with Portainer and not risk my infra on a less mature platform.