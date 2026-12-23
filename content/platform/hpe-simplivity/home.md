---
title: HPE SimpliVity PC1000
version: v 6.01.8964
description: An enterprise-grade hyperconverged platform uniting best-in-class
  data services with the world’s bestselling server.
image: /img/platforms/simplivity-logo.svg
width: medium
priority: 18
frontpage: true
date: 2026-12-11T17:01:59+02:00
active: true
quickLinks:
  - label: 'Getting started'
    url: '#platform-content'
  - label: 'HPE OmniStack REST API'
    url: '#hpe-omnistack-rest-api'
  - label: 'Language bindings'
    url: '#language-bindings'
  - label: 'Slack channel'
    url: 'https://hpedev.slack.com/archives/C9151MU8Y'
tags:
  - hpe-simplivity
---

## HPE OmniStack REST API
![](/img/platforms/SimpliVity-380-Gen11-F.avif)

The HPE OmniStack REST API enables tool developers and integrators to manage HPE OmniStack assets efficiently, intuitively, and securely. Anyone can use the REST API to gather information about, analyze, configure, and troubleshoot HPE OmniStack hosts and federations. Moreover, tools developers can use the REST API to automate these tasks.

---

### About the API

[**What's New**](/platform/hpe-simplivity/whats-new/)  

[**Feature and function support by REST API version**](/platform/hpe-simplivity/feature-and-function-support-by-rest-api-version)  

[**Architecture and object model**](/platform/hpe-simplivity/architecture-and-object-model)  

[**Enumerations**](/platform/hpe-simplivity/enumerations)  

[**Interactive REST API reference**](/platform/hpe-simplivity/interactive-rest-api-reference)  

[**About REST API errors and exceptions**](/platform/hpe-simplivity/errors-and-exceptions)  

[**HTTP error code reference**](/platform/hpe-simplivity/http-error-code-reference)  

[**Authorization-related REST API log messages and responses**](/platform/hpe-simplivity/authorization-related-rest-api-log-messages-and-responses)  

---

### Use the API

[**Getting started**](/platform/hpe-simplivity/sample-code)  

[**Getting backups**](/platform/hpe-simplivity/get-backups)  

[**Restoring virtual machines**](/platform/hpe-simplivity/restore-virtual-machines)  

[**Getting the API version**](/platform/hpe-simplivity/versioning)  

[**Optimizing GET requests**](/platform/hpe-simplivity/optimize-get-requests)  

[**Getting performance and capacity metrics**](/platform/hpe-simplivity/metrics)  

[**Using the API with PowerShell**](/platform/hpe-simplivity/powershell)  

[**Using the API with Python**](/platform/hpe-simplivity/python)  

[**Using the API with Java**](/platform/hpe-simplivity/java)  

---

### Authenticating

[**Authenticating against the API**](/platform/hpe-simplivity/authenticating-against-hpe-omnistack-api)  

[**Revoking OAuth 2 tokens**](/platform/hpe-simplivity/revoke-oath-2-token)  

[**Requesting authentication by emergency grant**](/platform/hpe-simplivity/request-authentication-by-emergency-grant)  

---

### Manage certificates using PowerShell

[**Installing the certificate management Powershell cmdlets**](/platform/hpe-simplivity/hpesvtcli-powershell-commands)  

[**Authenticating**](/platform/hpe-simplivity/ps-getoathtoken)  

[**Adding certificates to the trust store**](/platform/hpe-simplivity/adding-certificates)  

[**Getting certificates from the trust store**](/platform/hpe-simplivity/getting-a-certificate)  

[**Getting root certificates**](/platform/hpe-simplivity/getting-a-root-certificate)  

[**Removing certificates from the trust store**](/platform/hpe-simplivity/remove-certificate)  

[**Disabling/enabling TLS certificate validation on HPE OmniStack for vSphere**](/platform/hpe-simplivity/tls-certificate-validation)  

---

## Projects

### [Docker ![](Github)](https://github.com/HewlettPackard/Docker-SimpliVity)

See the HPE SimpliVity REST API-based solution to stand up Docker’s environment automatically on top of the HPE SimpliVity HCI

- [Go from zero to Docker in minutes with HPE hyperconverged](https://community.hpe.com/t5/Shifting-to-Software-Defined/Go-from-zero-to-Docker-in-minutes-with-HPE-hyperconverged/ba-p/6990234#.W2IksxYpDDs)

---

### [HPE SimpliVity plugin for VMware vRealize Automation ![](Github)](https://github.com/HewlettPackard/simplivity-vra-plugin)

Learn more about the HPE SimpliVity plugin for VMware vRealize Automation (VRA) which enables delivery and administration of hybrid cloud applications and services. The plugin is based on the HPE SimpliVity REST API.

- [Simplified Management – Operate HPE SimpliVity data services directly through vRealize Automation](https://community.hpe.com/t5/Shifting-to-Software-Defined/Simplified-Management-Operate-HPE-SimpliVity-data-services/ba-p/7013599#.W2CpIH58thE)

---

### [HPE SimpliVity plugin for Micro Focus Hybrid Cloud Management ![](Github)](http://github.com/HewlettPackard/simplivity-microfocus-hcm-plugin)

Learn more about the HPE SimpliVity plugin for Micro Focus Hybrid Cloud Management.

The plugin is based on the HPE SimpliVity REST API.

- [HPE SimpliVity integration for Micro Focus Hybrid Cloud Management](https://community.hpe.com/t5/Shifting-to-Software-Defined/HPE-SimpliVity-integration-for-Micro-Focus-Hybrid-Cloud/ba-p/7021447)

---

### HPE SimpliVity and the Citrix Cloud

Learn how to host and administer any Citrix service on HPE SimpliVity

- [Read the article](https://community.hpe.com/t5/Shifting-to-Software-Defined/Just-announced-Automation-for-HPE-SimpliVity-and-Citrix-Cloud/ba-p/7022957#.W-L_m5NKiUl)
- [Download the HPE OmniStack for Hyper-V plugin for Citrix Cloud](https://github.com/HewlettPackard/SimpliVity-Citrix-HyperV-Plugin)
- [Download the HPE OmniStack for Vsphere plugin for Citrix Cloud](https://github.com/HewlettPackard/SimpliVity-Citrix-VCenter-Plugin)

## Language bindings

### [PowerShell certificate management cmdlets ![](Github)](https://github.com/HewlettPackard/hpe-simplivity-powershell)

- [Download the cmdlets from the PowerShell Gallery](https://www.powershellgallery.com/packages/HPESvtCmdlets)

### [PowerShell Module ![](Github)](https://github.com/atkinsroy/HPESimpliVity)

- [Visit the project website on GitHub](https://github.com/atkinsroy/HPESimpliVity)

### [Python SDK ![](Github)](https://github.com/HewlettPackard/simplivity-python)

- [Download the library from pypi](https://pypi.org/project/simplivity/)

### [Go SDK ![](Github)](https://github.com/HewlettPackard/simplivity-go)

### [Ansible Library ![](Github)](https://github.com/HewlettPackard/simplivity-ansible)

- [Download the library from GitHub](https://github.com/HewlettPackard/simplivity-ansible/releases/tag/v1.0.0)

## Training

### Workshops-on-Demand

Take advantage of our free, Jupyter-Notebook based Workshops-on-Demand available in the [Hack Shack](/hackshack/). These technical workshops provide you with an in-depth, hands-on learning experience where you can interact with and learn from the experts. Designed to fit your schedule, these workshops are available 24/7 – any time, from anywhere.

<link rel="stylesheet" href="https://www.w3schools.com/w3css/4/w3.css">
<div class="w3-container w3-center w3-margin-bottom">
  <a href="/hackshack/workshops"><button type="button" class="button">Try now!</button></a>
</div>


## Community

### Any questions on HPE SimpliVity PC1000?

Join the [HPE DEV Slack Workspace](https://developer.hpe.com/slack-signup) and start a discussion in the [\#simplivity](https://hpedev.slack.com/archives/C9151MU8Y) channel.

- - -
