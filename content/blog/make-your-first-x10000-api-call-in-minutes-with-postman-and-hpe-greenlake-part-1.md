---
title: Make Your First DSCC X10000 API Call in Minutes with Postman Part 1
date: 2026-12-11T14:47:00.000Z
featuredBlog: false
author: Ron Dharma
authorimage: /img/face-portrait.bmp
thumbnailimage: /img/x10000-functions.png
disable: false
---
<style>
table {
    display: block;
    width: max-content !important;
    max-width: 100%;
    overflow: auto;
     -webkit-box-shadow: none;
    -moz-box-shadow: none;
    box-shadow: none;
    border:1px solid grey;
}

td {
   -webkit-box-shadow: none;
    -moz-box-shadow: none;
    box-shadow: none;
    border:1px solid grey;
    text-align: left !important;
     font-weight: normal !important;
    padding: 10px !important;
}

thead tr:first-child td {
  -webkit-box-shadow: none;
  -moz-box-shadow: none;
  box-shadow: none;
  border:1px solid grey;
  text-align: center !important;
  padding: 20px !important;
  font-weight: bold !important;
}

li {
   font-size: 27px;
   line-height: 33px;
   max-width: none;
}

ol li{
 font-size:25px;
}

ul li{
 font-size:27px;
}

</style>

## Part 1: Authentication and Your First HPE Alletra Storage MP X10000 API Calls

For a managed service provider (MSP), running enterprise storage for many customers rarely means managing a single system from a single console. It more often means operating multiple HPE Alletra Storage MP X10000 systems across several regions, each serving different tenants, service levels, and compliance requirements. Logging into a separate management interface for every system and region does not scale. 

**[Greenlake REST APIs](https://developer.greenlake.hpe.com/)** address this challenge by enabling Managed Service Providers (MSPs) to discover, monitor, and manage their HPE Alletra Storage MP X10000 fleets programmatically through a consistent interface. Built on Representational State Transfer (REST) principles, these APIs integrate with existing automation tools, including orchestration platforms, configuration management systems, continuous integration and continuous delivery (CI/CD) pipelines, and customer-facing portals. This enables MSPs to automate routine operations such as onboarding new tenants, provisioning file shares and S3 buckets, and monitoring capacity and performance across multiple regions. By standardizing these workflows, MSPs can reduce manual administration, improve operational consistency, and minimize operational risk.

Greenlake management platform offers both cloud-based and on-premises deployment options. In this blog post, we'll focus on accessing and using cloud-based HPE GreenLake APIs for HPE Alletra Storage MP X10000. Stay tuned for future posts covering API integration with on-premises HPE GreenLake deployments.

* **[Cloud-based Greenlake by HPE](https://common.cloud.hpe.com):** Customers access GreenLake services through HPE's cloud-hosted platform, enabling centralized management, monitoring, and automation of their storage infrastructure through published APIs.
* **[On-premises GreenLake by HPE:](https://support.hpe.com/km/document/sd00008749en_us)** Organizations with specific data sovereignty, security, regulatory, or operational requirements can deploy Greenlake capabilities on-premises using the HPE GreenLake Dedicated Cloud platform. This approach provides a cloud operating experience within the customer's data center while maintaining greater control over infrastructure and data location.

Both deployment approaches support the broader goal of delivering a consistent, API-driven management experience. However, API availability, authentication endpoints, and supported operations may differ depending on Greenlake deployment and services enabled. Customers should verify which APIs are exposed in their environment.

For customers using X10000, the Greenlake Developer Portal provides API documentation covering **three key storage management areas**:

1. **[Storage Fleet API](https://developer.greenlake.hpe.com/docs/greenlake/services/storage-fleet/public):** Discover X10000 systems, retrieve system information, monitor capacity and performance, and manage supported configurations.
2. **[File Storage API](https://developer.greenlake.hpe.com/docs/greenlake/services/file-storage/public):** Manage file shares, filesystems, and client access configurations.
3. **[Object Storage API](https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public):** Manage S3-compatible object storage buckets, users, groups, and access policies.

In this blog series, we'll walk you through getting started with **GreenLake REST APIs** using **[Postman](https://www.postman.com)**©; , a popular API development and testing tool that makes it easy to explore, test, and interact with APIs without writing code.

### Step 1: Download and Install Postman

Begin by downloading the free version of Postman from the <https://www.postman.com/downloads/>. Install Postman on your desktop or workstation, ensuring it has network connectivity to the Greenlake REST API endpoints.

### Step 2: Identify the HPE GreenLake API Endpoints

Cloud based Greenlake for HPE provides API endpoints for authentication and regional service access.

1. **Global Authentication Endpoint**
   The global endpoint is used to obtain or to refresh an access token for authenticating subsequent API requests.

   | **Region** | **Base URL:**                        |
   | ---------- | ------------------------------------ |
   | Global     | https://global.api.greenlake.hpe.com |
2. **Regional API Endpoints**
   Greenlake by HPE APIs are accessible through regional endpoints. Select the appropriate region based on where your HPE Alletra Storage MP X10000 systems are deployed and managed. HPE continues to expand its GreenLake cloud infrastructure, with additional regions becoming available over time.

   | **Region**   | **API Base URL**                            |
   | ------------ | ------------------------------------------- |
   | US West      | https://us-west.api.greenlake.hpe.com/      |
   | EU West      | https://eu-west.api.greenlake.hpe.com/      |
   | EU Central   | https://eu-central.api.greenlake.hpe.com/   |
   | AP Northeast | https://ap-northeast.api.greenlake.hpe.com/ |

### Step 3: Validate Connectivity to the GreenLake API Endpoints

Before configuring Postman, verify that your desktop or workstation can communicate with the Greenlake API endpoints over HTTPS (TCP port 443).

You can use several tools to validate connectivity.

#### Option 1: Using curl (Windows 11, Linux, or macOS)

Test the Global Authentication Endpoint:

`curl -Iv https://global.api.greenlake.hpe.com`

Test the Regional API Endpoint (US West):

`curl -Iv https://us-west.api.greenlake.hpe.com/`

**NOTE:** Replace us-west with the region where your X10000 systems are managed.

#### Expected results:

* Successful DNS resolution of the API hostname.
* Successful TCP connection on port 443.
* Successful TLS/SSL handshake.
* An HTTP response from the server.

**NOTE:** An HTTP status of 401 Unauthorized, 403 Forbidden, or 404 Not Found responses may be expected when accessing an API without authentication or a valid resource path. Nevertheless, these responses can still confirm that the API server is reachable.

#### Option 2: Using PowerShell (Windows)

Open PowerShell and execute:

`Test-NetConnection global.api.greenlake.hpe.com -Port 443`

For the regional endpoint:

`Test-NetConnection us-west.api.greenlake.hpe.com -Port 443`

#### Expected result:

`ComputerName     : us-west.api.greenlake.hpe.com
RemotePort       : 443
TcpTestSucceeded : True`

A value of True confirms that the workstation can establish a TCP connection to the endpoint on port 443.

#### Option 3: Using Postman

You can also validate HTTPS connectivity directly from Postman.

1. Launch Postman.
2. Create a new HTTP request.
3. Select the GET method.
4. Enter the regional API base URL: `https://us-west.api.greenlake.hpe.com/`
5. Click Send.
6. Examine the HTTP response.

#### Expected results:

* An HTTP response indicates that Postman successfully communicated with the server.
* An authentication error may be normal because an access token has not yet been configured.
* A connection timeout, DNS error, or TLS certificate error indicates a connectivity or security configuration
* issue that should be investigated.

#### Troubleshooting Connectivity Issues

If connectivity tests fail, verify the following:

* DNS resolution: Confirm that the workstation can resolve the API hostname.
* Firewall access: Ensure outbound TCP port 443 is permitted.
* Proxy configuration: If your organization uses an HTTP proxy, configure Postman accordingly.
* TLS certificates: Verify that the workstation trusts the certificates presented by the API endpoints.
* Regional endpoint: Confirm that you are using the correct HPE GreenLake region.

#### Security recommendation

Do not disable SSL certificate verification to work around certificate errors. Instead, resolve the certificate trust issue.

## What's Next?

Once connectivity to the global authentication and regional API endpoints is verified, the next step is to configure Postman to authenticate with Greenlake by HPE cloud management platform.

We'll walk through four steps:

1. Create an HPE Greenlake API client-credentials.
2. Authenticate using Postman.
3. Download and import the REST API definitions in JSON format.
4. Execute your first API requests against X10000.

This is the first article in a series. Future articles will explore X10000 system management, file storage, and object storage automation in greater detail.

### Prerequisites

Before getting started, you'll need:

* An active Greenlake cloud user account.
* Access to an Greenlake workspace with the required storage services.
* Appropriate administrator permissions associated with your username and password as shown in Figure 1. which consist of:

  * Data Ops Manager Administrator
  * Data Services Administrator
* An HPE Alletra Storage MP X10000 system registered and accessible through GreenLake.
* Latest version for the Postman (12.40.1 or later)

![Required ACL](/img/greenlake-role-assignments.png "Figure 1. The required permissions to perform all of REST API request")

### Step 1. Create Your GreenLake API Client

HPE GreenLake uses an API client to generate the access tokens required for API authentication.

1. Sign in to Greenlake  using the username and password of administrator account.
2. Open the Global navigation menu (top left of the Greenlake main menu as shown in Figure2. 
3. Navigate to IAM & administration > API access as shown in Figure 2.
4. Click on Create personal API client button as shown in Figure 2.
5. Enter a name, such as X10000-Postman as shown in Figure 3.
6. Select GreenLake platform and most services, where applicable as shown in Figure 3.
7. Click Create personal API client as shown in Figure 4.

![Accessing Greenlake API](/img/slecting-api-access.png "Figure 2. Accessing Greenlake API from the Greenlake main menu (top left)")

![Create personal API client](/img/create-personal-api-client.png "Figure 3. Create personal API client")

![Setup name of API client](/img/creation-of-personal-api-client.png "Figure 4. Setup the name and the service to create personal API client")

![ClientID and Secert](/img/generate-access-token-using-clientid-and-secret.png "Figure 5. Obtaining the cientID and client Secret")

Save the following information from the menu "Personal API client created" in Figure 5.

| **Credential** | **Description**                       |
| -------------- | ------------------------------------- |
| Issuer URL     | Authentication server end-point       |
| Client ID      | Identifies your API client            |
| Client Secret  | Secret used to generate access tokens |

**IMPORTANT:** Store your client secret securely because GreenLake does not retain it for later retrieval. If the Client secret is lost, you can only regenerate it afterward

For detailed instructions, see [Creating a Personal API Client Authentication at HPE developer Greenlake section](https://developer.greenlake.hpe.com/docs/greenlake/guides/public/authentication/authentication#creating-a-personal-api-client).

Now that we have our API credentials, let's configure my favorite tool to explore Greenlake API for X10000 using Postman.

### Step 2. Configure the Oauth 2.0 authentication with automatic refresh

Postman 12.40.1 and later introduces an important enhancement that simplifies authentication when exploring HPE GreenLake REST APIs. HPE GreenLake uses the OAuth 2.0 Client Credentials flow, with access tokens valid up to 120 minutes. When an access token expires, Postman can automatically request a new token using the configured client credentials, eliminating the need for manual reauthentication.

1. **Create a Postman Environment for Greenlake APIs In Postman**
   Navigate to Environments and create a new environment named DSCC API to explore HPE GreenLake Data Services Cloud Console (DSCC) APIs, as shown in Figure 6.  Postman environments provide a centralized location for storing and managing variables used in API requests, including authentication parameters such as:

   * **Access Token Issuer URL:** The endpoint used to obtain an OAuth 2.0 access token.
   * **Client ID:** The unique identifier assigned to your API client.
   * **Client Secret:** The confidential credential used to authenticate your API client.
2. **Configure Authentication Variables in Postman**
   After creating the three authentication variables in the DSCC API environment, populate their values using the information obtained when creating your **HPE GreenLake Personal API Client.**

   | **Variables**          | **Contents**  |
   | ---------------------- | ------------- |
   | GlobalAPI-oauth2-token | Issuer URL    |
   | GlobalAPI-clientId     | Client ID     |
   | GlobalAPI-secret       | Client Secret |

   **IMPORTANT:** Postman allows sensitive variables, such as the Client Secret, to be hidden from view. To protect a variable, select it using your mouse and click the **Secure** button. This obfuscates the variable's value, helping prevent accidental exposure of sensitive credentials.
3. **Create the COLLECTIONS for GreenLake API data services exploration** 
   In Postman, navigate to the Collections menu in the upper-left corner and create a new collection named (**A Greenlake API for data services**) in the COLLECTIONS field (top left) as shown in Figure 7. Select the collection to display the Authorization tab in the middle menu, populate the fields required for OAuth 2.0 access token facility using the grant type of Client Credentials using the following parameters in the Authorization menu as shown in Figure 7. This configuration allows Postman to authenticate with GreenLake data services API using the OAuth 2.0 Client Credentials flow, enabling API requests without requiring users to manually generate access tokens.

   | **Variables**             | **Contents**                            |
   | ------------------------- | --------------------------------------- |
   | Auth Type                 | select: OAuth2.0                        |
   | Add authorization data to | select: Request Headers                 |
   | Header Prefix             | type: Bearer                            |
   | Token Name                | type: AccessToken                       |
   | Grant Type                | select: Client Credentials              |
   | Access Token URL          | variable: {{GlobalAPI-oauth2-token}}    |
   | Client ID                 | variable: {{GlobalAPI-clientId}}        |
   | Client Secret             | variable: {{GlobalAPI-secret}}          |
   | Client Authentication     | select: Send client credentials in body |
4. **Generate new access token and enable auto-refresh token** 
   After entering the required authentication parameters, click Get New Access Token at the bottom of the Authorization tab, as shown in Figure 8. Postman will authenticate with HPE GreenLake and retrieve an Access Token containing a JSON Web Token (JWT). The token will be displayed in the Token field and automatically included in the HTTP Authorization header of subsequent REST API requests using the Bearer prefix. Enable Auto-refresh Token to allow Postman to automatically request a new access token when the current token expires, eliminating the need for manual token renewal.

![Collections and environments](/img/create-collections-and-environments-in-postman.png "Figure 6. Creating Collections and Environments for X10000")

![Collections and authorization](/img/postman-prepare-for-access-token.png "Figure 7. Creation of the OAuth2 access token using Client Credentials")

![Access Token generation](/img/postman-generate-access-token-with-enable-refresh.png "Figure 8. Generate access token and enable automatic refresh token")

### Step 3. Download and Import the Greenlake Data Services REST API Definitions

In this section, we will use the HPE GreenLake Storage Fleet REST API to perform a few simple API requests and discover whether HPE Alletra Storage MP X10000 systems are registered in our designated HPE GreenLake workspace. Rather than manually creating individual API requests, we will import the Storage Fleet OpenAPI specification into Postman and use the collection and authentication settings configured in the previous sections.

| **Name**           | **URL to download API definition**                                                                                                                                              | **Capabilities**                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Storage Fleet API  | [Greenlake REST APIs for Storage Fleet](https://developer.greenlake.hpe.com/docs/greenlake/services/storage-fleet/public/openapi/storage-fleet-latest/v1/storage-fleet-api)     | Discovering storage systems, retrieving system information, managing system settings , monitoring capacity and performance |
| Object Storage API | [Greenlake REST APIs for Object Storage](https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public/openapi/object-storage-latest/v1/object-storage-api) | Creating & managing buckets, storage user/groups, access policies, and managing bucket settings                            |
| Fleet Storage API  | [Greenlake REST APIs for File Storage](https://developer.greenlake.hpe.com/docs/greenlake/services/file-storage/public/openapi/file-storage-public-v1alpha1/file-storage-api)   | Creating, listing, updating file shares, file properties and managing filesystems                                          |



For this blog posting, we are going to exercise a couple of simple API requests by using Greenlake REST API for Storage Fleet to discover the existence of X10000 in the designated workspace

* Navigate to the [API reference for the Storage Fleet](https://developer.greenlake.hpe.com/docs/greenlake/services/storage-fleet/public) website.
* Locate the [OpenAPI specification download](https://developer.greenlake.hpe.com/docs/greenlake/services/storage-fleet/public/openapi/storage-fleet-latest/v1/storage-fleet-api) section, which provides API definitions in both JSON and YAML formats.
* Download [the JSON specification](https://developer.greenlake.hpe.com/_bundle/docs/greenlake/services/storage-fleet/public/openapi/storage-fleet-latest/@v1/storage-fleet-api.json?download) and save it to a folder on your workstation.
* Open Postman and click the import button, as shown in **Figure 9.** 
* Select Files and browse to the downloaded JSON specification, as illustrated in in **Figure 10** and **Figure 11**.
* Follow the import prompts to generate a Postman collection containing the Storage Fleet REST API requests, as shown in **Figure 12**. 
* Once the import is complete, the newly generated HPE GreenLake for Storage Fleet REST APIs collection will appear in the COLLECTIONS pane, as illustrated in **Figure 13**.

In the previous section, we created a collection named **A HPE Greenlake API for Data Services** and configured OAuth 2.0 authentication using the client credentials grant. To reuse these authentication settings:

* Expand the newly imported HPE Greenlake for Storage Fleet REST API collection.
* Locate the folder named storage-fleet, which contains the imported API requests.
* Left-click and drag the storage-fleet folder into the previously prepared A HPE GreenLake API for Data Services collection, as shown in Figure 13.
* Allow approximately five seconds for Postman to complete the transfer.
* Verify that the storage-fleet folder now appears under the prepared collection.



Transfer the folder that contains the bundle of the Storage Fleet API named storage-fleet to the prepared collection such shown in Figure 13. Using the mouse migrate the folder storage-fleet by left clicking on the folder and drag this folder to the "A HPE Greenlake API for data services COLLECTION" that we have prepared in the above.

* The transfer can take about up to 5 seconds and it will complete with storage-fleet folder under our prepared COLLECTION.
* Once the folder is available under the prepared COLLECTION, access tokens from the client-credentials for the my workspace will be automatically inserted to the header of each REST API requests from the Storage Fleet API.





Repeat these steps for Storage Fleet, File Storage, and Object Storage.

![Importing REST API](/img/clicking-import-of-the-rest-api-definition.png "Figure 9. Click on the import button")

![import file](/img/select-options-to-import-definition-file.png "Figure 10. Select option to load files for the API definition")

![select json file](/img/selecting-file-for-importing-json.png "Figure 11. Select the API definition json file for Greenlake Storage Fleet API")

![import json ](/img/import-the-json-definition-file-for-storage-fleet.png "Figure 12. Enable the import of Greenlake Storage Fleet API")



![](/img/transfer-folder-under-the-prepared-collection.png "Figure 13. Migrate the imported folder of Storage REST API bundle to the prepared collection")



![found x10000](/img/discovery-of-x1000-in-my-workspace.png "Figure 14. Discover the X10000 inside my workspace using Greenlake storage fleet REST API")

**NOTE:** The documentation links above are confirmed, but the availability and exact location of downloadable OpenAPI JSON files have not been verified. If the portal doesn't offer a download, you can create the requests manually using the documented endpoints.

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
