---
title: Make Your First X10000 API Call in Minutes with Postman and HPE GreenLake
  Part 1
date: 2026-12-11T14:47:00.000Z
featuredBlog: false
author: Ron Dharma
authorimage: /img/face-portrait.bmp
thumbnailimage: /img/x10000-functions.png
disable: false
---
# Part 1: Authentication and Your First HPE Alletra Storage MP X10000 API Calls

For a managed service provider (MSP),
running enterprise storage for many customers rarely means managing a single system from a single console. It more often means operating multiple HPE Alletra Storage MP X10000 systems across several regions, each serving
different tenants, service levels, and compliance requirements. Logging into a separate management interface for every system and region does not scale. 

[Greenlake REST APIs ](https://developer.greenlake.hpe.com/)address this challenge by  letting MSPs discover, monitor, and manage their X10000 fleet programmatically through a consistent interface. Because the APIs are standard REST, they can be integrated with the automation tools an MSP already uses, such as orchestration platforms, configuration management, CI/CD pipelines, and customer-facing portals. This makes it possible to onboard new tenants, provision file shares and S3 buckets, and report on capacity and performance across every region in a repeatable, automated way, reducing manual administration and operational risk.

HPE GreenLake supports both cloud-based and on-premises deployment models, giving organizations flexibility in how they consume and manage their infrastructure services

* Cloud-based HPE GreenLake: Customers access GreenLake services through HPE's cloud-hosted platform, enabling centralized management, monitoring, and automation of their storage infrastructure through published APIs.
* On-premises HPE GreenLake: Organizations with specific data sovereignty, security, regulatory, or operational requirements can deploy HPE GreenLake capabilities on-premises using the HPE GreenLake Dedicated Cloud platform. This approach provides a cloud operating experience within the customer's data center while maintaining greater control over infrastructure and data location.


Both deployment approaches support the broader goal of delivering a consistent, API-driven management experience. However, API availability, authentication endpoints, and supported operations may differ depending on the GreenLake deployment and services enabled. Customers should verify which APIs are exposed in their environment.
