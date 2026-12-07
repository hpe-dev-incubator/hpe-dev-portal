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

For a managed service provider (MSP), running enterprise storage for many customers rarely means managing a single system from a single console. It more often means operating multiple HPE Alletra Storage MP X10000 systems across several regions, each serving different tenants, service levels, and compliance requirements. Logging into a separate management interface for every system and region does not scale. 

**[Greenlake REST APIs](https://developer.greenlake.hpe.com/)** address this challenge by  letting MSPs discover, monitor, and manage their X10000 fleet programmatically through a consistent interface. Because the Application Programming Interfaces (APIs) are based on Representational State Transfer (RESTful) guideline, they can be integrated with the automation tools an MSP already uses, such as orchestration platforms, configuration management, CI/CD pipelines, and customer-facing portals. This makes it possible to onboard new tenants, provision file shares and S3 buckets, and report on capacity and performance across every region in a repeatable, automated way, reducing manual administration and operational risk.

HPE GreenLake supports both cloud-based and on-premises deployment models, giving organizations flexibility in how they consume and manage their infrastructure services

* **[Cloud-based Greenlake by HPE](https://common.cloud.hpe.com):** Customers access GreenLake services through HPE's cloud-hosted platform, enabling centralized management, monitoring, and automation of their storage infrastructure through published APIs.
* **[On-premises GreenLake by HPE:](https://support.hpe.com/km/document/sd00008749en_us)** Organizations with specific data sovereignty, security, regulatory, or operational requirements can deploy Greenlake capabilities on-premises using the HPE GreenLake Dedicated Cloud platform. This approach provides a cloud operating experience within the customer's data center while maintaining greater control over infrastructure and data location.

Both deployment approaches support the broader goal of delivering a consistent, API-driven management experience. However, API availability, authentication endpoints, and supported operations may differ depending on Greenlake deployment and services enabled. Customers should verify which APIs are exposed in their environment.

For customers using HPE Alletra Storage MP X10000, the Greenlake Developer Portal provides API documentation covering **three key storage management areas**:

1. **[Storage Fleet API:](https://developer.greenlake.hpe.com/docs/greenlake/services/storage-fleet/public)** Discover X10000 systems, retrieve system information, monitor capacity and performance, and manage supported configurations.
2. **[File Storage API:](https://developer.greenlake.hpe.com/docs/greenlake/services/file-storage/public)** Manage file shares, filesystems, and client access configurations.
3. **[Object Storage API:](https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public)** Manage S3-compatible object storage buckets, users, groups, and access policies.

In this blog series, we'll walk you through getting started with **HPE GreenLake APIs** using **[Postman](https://www.postman.com/)**, a popular tool that makes it easy to explore, test, and interact with APIs without writing code. Proceed by downloading the free version of Postman and deploy it within your desktop that can connect to the list of the API end-points:

1. Access Token generation URL: <https://global.api.greenlake.hpe.com>,
2. API end points depending on the region of Greenlake where X10000s are deployed:\
   **[https://<regions>.api.greenlake.hpe.com/](https://us-west.api.greenlake.hpe.com)**
   where regions are: us-west, eu-west, eu-central, ap-northeast and more.

In this blog series, we'll walk you through getting started with **HPE GreenLake APIs** using **[Postman](https://www.postman.com)**, a popular API development and testing tool that makes it easy to explore, test, and interact with APIs without writing code.

### Step 1: Download and Install Postman

Begin by downloading the free version of Postman from the <https://www.postman.com/downloads/>. Install Postman on your desktop or workstation, ensuring it has network connectivity to the Greenlake API endpoints.

### Step 2: Identify the HPE GreenLake API Endpoints

HPE GreenLake provides API endpoints for authentication and regional service access.

1. #### Global Authentication Endpoint

   The global endpoint is used to obtain an access token for authenticating subsequent API requests.
   Base URL: https://global.api.greenlake.hpe.com
2. #### Regional API Endpoints

   HPE GreenLake APIs are accessible through regional endpoints. Select the appropriate region based on where your HPE Alletra Storage MP X10000 systems are deployed and managed.

| **Region**   | **API Base URL**                            |
| ------------ | ------------------------------------------- |
| US West      | https://us-west.api.greenlake.hpe.com/      |
| EU West      | https://eu-west.api.greenlake.hpe.com/      |
| EU Central   | https://eu-central.api.greenlake.hpe.com/   |
| AP Northeast | https://ap-northeast.api.greenlake.hpe.com/ |

Additional regional endpoints may be available depending on your HPE GreenLake deployment.
**Important:** Ensure your workstation can establish outbound HTTPS connections over port 443 to both the global authentication endpoint and the appropriate regional API endpoint. Examples of tools to validate the connections:

```bash
curl.exe -vk GET https://example.com
Invoke-RestMethod -Uri "https://example.com"
```

We'll walk through four steps:

1. Create an HPE GreenLake API client.
2. Authenticate using Postman.
3. Download and import the REST API definitions in JSON format.
4. Execute your first API requests against HPE Alletra Storage MP X10000.

This is the first article in a series. Future articles will explore X10000 system management, file storage, and object storage automation in greater detail.

### 1. Prerequisites

Before getting started, you'll need:

* An active HPE GreenLake account.
* Access to an HPE GreenLake workspace with the required storage services.
* Appropriate API permissions.
* An HPE Alletra Storage MP X10000 system registered and accessible through GreenLake.
* Postman.

The APIs are documented in the HPE GreenLake Developer Portal.

### 2. Create Your HPE GreenLake API Client

HPE GreenLake uses an API client to generate the access tokens required for API authentication.

1. Sign in to HPE GreenLake.
2. Open the Global navigation menu.
3. Navigate to Identity & access management > API access.
4. Select Create personal API client.
5. Enter a name, such as X10000-Postman.
6. Select GreenLake platform and most services, where applicable.
7. Click Create personal API client.

Save the following information:

Credential	Description

Issuer URL	Authentication server address

Client ID	Identifies your API client

Client Secret	Secret used to generate access tokens

Important: Store your client secret securely. GreenLake does not retain it for later retrieval.

For detailed instructions, see Creating a Personal API Client.

### 3. Authenticate Using Postman

Now that we have our API credentials, let's configure Postman.

#### Step 1: Generate an access token

For the first test, we'll generate a token directly from GreenLake.

Navigate to Identity & access management > API access.

1. Select your API client.
2. Click Actions > Generate access token.
3. Enter your client secret.
4. Click Generate access token.
5. Copy the token.

#### Step 2: Configure Postman

1. Open Postman.
2. Create a new collection named HPE GreenLake X10000.
3. Open the collection's Authorization tab.
4. Select Bearer Token as the authorization type.
5. Paste the generated access token into the Token field.
6. Save the collection.

For better credential handling, create a Postman environment variable named access_token and use:

{{access_token}}

Your API requests can now inherit authentication from the collection.

Note: GreenLake cloud tokens are valid for 15 minutes, while tokens for other HPE service managers are documented as valid for 120 minutes. You may need to generate a new token during testing.

For automated token generation, GreenLake also provides an Actions > Generate code sample option. This supplies the authentication request details for your API client. \[developer....ke.hpe.com]

### 4. Download and Import the REST API Definitions

Instead of manually creating every API request, Postman can import API definitions in OpenAPI JSON format.

The HPE GreenLake Developer Portal provides documentation for three services relevant to X10000.

#### A. Storage Fleet API

HPE GreenLake Storage Fleet API

This API provides capabilities for:

* Discovering storage systems.
* Retrieving system information.
* Managing supported system settings.
* Monitoring storage capacity and performance.

#### B. File Storage API

HPE GreenLake File Storage API

This API provides capabilities for:

* Creating file shares.
* Listing existing file shares.
* Updating file share properties.
* Managing filesystems.

#### C. Object Storage API

HPE GreenLake Object Storage API

This API provides capabilities for:

* Creating and managing buckets.
* Managing object storage users and groups.
* Configuring access policies.
* Managing bucket settings.

## Importing API definitions into Postman

For each service:

Open its documentation page in the GreenLake Developer Portal.

* Navigate to the API reference section.
* Locate the OpenAPI specification download or export option, if provided.
* Download the JSON specification.
* Open Postman and select Import.
* Select the downloaded JSON file.
* Follow the import prompts to generate the API collection.
* Configure the collection to use your GreenLake Bearer token.

Repeat these steps for Storage Fleet, File Storage, and Object Storage.

Note: The documentation links above are confirmed, but the availability and exact location of downloadable OpenAPI JSON files have not been verified. If the portal doesn't offer a download, you can create the requests manually using the documented endpoints.

5. Configure Your Postman Environment

Before executing requests, configure environment variables.

Create a Postman environment named GreenLake-X10000.

Variable	Example

base_url	https://us-west.api.greenlake.hpe.com

access_token	Your generated token

system_id	Your X10000 system identifier

HPE GreenLake provides regional API endpoints for US West, EU West, EU Central, and AP Northeast.

Select the region associated with your GreenLake environment.

6. Run Your First API Requests

Let's verify that Postman can communicate with GreenLake.

Test 1: Discover X10000 systems

Create a new GET request in Postman:

GET {{base_url}}/storage-fleet/v1alpha1/devtype7-storage-systems

Set Authorization to Inherit auth from parent.

Click Send.

A successful response should return information about the X10000 systems accessible to your account.

Identify the system ID and save it as the system_id environment variable.

Test 2: List X10000 file shares

Create another GET request:

GET {{base_url}}/file-storage/v1alpha1/devtype7-storage-systems/{{system_id}}/file-shares

Click Send.

The response should contain the file shares accessible through the specified X10000 system.

Test 3: List X10000 object storage buckets

Create a third GET request:

GET {{base_url}}/object-storage/v1/devtype7-storage-systems/{{system_id}}/buckets

Click Send.

The response should contain information about the buckets available on the selected X10000 system.

These examples use read-only operations, making them a useful starting point before testing configuration changes. \[developer....ke.hpe.com], \[developer....ke.hpe.com], \[developer....ke.hpe.com]

7. Authentication vs. Authorization

Successfully obtaining an access token does not necessarily mean every API operation will be permitted.

HPE GreenLake evaluates API permissions based on the roles assigned to the user who owns the API client.

For example:

API operation	Required permission

List storage systems	storage-fleet.storage-system.read

List file shares	file-storage.file-share.read

Create file shares	file-storage.file-share.create

List buckets	object-storage.bucket.read

Create buckets	object-storage.bucket.create

If an API request returns an authorization error, verify the user's assigned permissions.

Also check workspace IP access rules, which can block requests even when the access token is valid. \[developer....ke.hpe.com], \[developer....ke.hpe.com], \[developer....ke.hpe.com], \[developer....ke.hpe.com]

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

What's Next?

We've now established the foundation for interacting with HPE Alletra Storage MP X10000 through HPE GreenLake REST APIs using Postman.

With authentication configured and the API definitions imported, customers can begin exploring storage automation without building an application from scratch.

This article is the starting point for a series of hands-on technical blogs.

Part 2: Automating X10000 Storage Management

We'll explore the Storage Fleet API to:

•	Discover X10000 systems.

•	Retrieve system configuration.

•	Monitor capacity and performance.

•	Manage supported system settings.

Part 3: Automating X10000 File Storage

We'll demonstrate how to:

•	Create NFS file shares.

•	Configure client access.

•	Modify file share settings.

•	Monitor file storage resources.

Part 4: Automating X10000 Object Storage

We'll explore how to:

•	Create and manage S3 buckets.

•	Configure bucket versioning and object locking.

•	Manage object storage users and groups.

•	Configure access policies.

Each article will provide practical Postman examples and step-by-step instructions that customers can reproduce in their own environments.

Resources

•	HPE GreenLake Developer Portal

•	API Authentication Guide

•	Storage Fleet API

•	File Storage API

•	Object Storage API

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

Editorial approach: This shorter version focuses on getting customers connected and running three read-only requests in Postman. It reserves detailed configuration, provisioning, and automation examples for the next three blogs, giving the series a clear progression without overwhelming first-time API users.

```

```
