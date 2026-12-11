---
title: Make your first X10000 Greenlake API Call in minutes with Postman Part 1
date: 2026-12-11T14:47:00.000Z
featuredBlog: false
author: Ron Dharma
authorimage: /img/face-portrait.bmp
thumbnailimage: /img/x10000-functions.png
disable: false
tags:
  - hpe-greenlake-api
  - hpe-alletra-x10000
---
<style>
/* Base article font */
body {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 18px;
    line-height: 1.6;
    color: #333333;
}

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

/* Format table headers */
th,
thead tr:first-child td {
  -webkit-box-shadow: none;
  -moz-box-shadow: none;
  box-shadow: none;
  border:1px solid grey;
  text-align: center !important;
  padding: 10px !important;
  font-weight: bold !important;
}

/* All list item */
li {
   font-size: 18px !important;
   line-height: 1.4;
   max-width: none;
}

/* Make numbered list font of 18 pt */
ol li{
 font-size:18px !important;
}

/* Make bulleted list font of 18 pt */
ul li{
 font-size:18px !important;
}

/* Make hyperlinks match surrounding text */
a {
    font-size: inherit;
    line-height: inherit;
}

figure {
    display: block;
    text-align: center;
    margin: 18px auto;
}

figure img {
    max-width: 100%;
    height: auto;
}

figcaption {
    display: block;
    font-size: 18px;
    font-style: italic;
    text-align: left;
    margin-top: 1px;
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

In this blog series, we'll walk you through getting started with **Greenlake REST APIs** using [Postman](https://www.postman.com)©; a popular API development and testing tool that makes it easy to explore, test, and interact with APIs without writing code.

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
   Greenlake by HPE APIs are accessible through regional endpoints. Select the appropriate region based on where your HPE Alletra Storage MP X10000 systems are deployed and managed. HPE continues to expand its Greenlake cloud infrastructure, with additional regions becoming available over time.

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
* Regional endpoint: Confirm that you are using the correct HPE Greenlake region.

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
* Appropriate administrator permissions associated with your username and password as shown in **Figure 1**. which consist of:

  * Data Ops Manager Administrator
  * Data Services Administrator

![Required ACL](/img/greenlake-role-assignments.png "Figure 1. The required permissions to perform all of REST API request")

**Figure 1:** The required permissions to perform all of REST API request

<figure>
  <img src="/img/greenlake-role-assignments.png" alt="GreenLake role assignments">
  <figcaption>Figure 1: GreenLake API authentication using Postman.</figcaption>
</figure>



* An HPE Alletra Storage MP X10000 system registered and accessible through GreenLake.
* Latest version for the Postman (12.40.1 or later)

### Step 1. Create Your GreenLake API Client

HPE GreenLake uses an API client to generate the access tokens required for API authentication.

1. Sign in to Greenlake  using the username and password of administrator account.
2. Open the Global navigation menu (top left of the Greenlake main menu as shown in **Figure 2**.
3. Navigate to IAM & administration > API access as shown in **Figure 2**.
4. Click on Create personal API client button as shown in **Figure 2**.

![Accessing Greenlake API](/img/slecting-api-access.png "Figure 2. Accessing Greenlake API from the Greenlake main menu (top left)")

**Figure 2:** Accessing Greenlake API from the Greenlake main menu (top left) 

5. Enter a name, such as X10000-Postman as shown in **Figure 3**.
6. Select Greenlake platform and most services, where applicable as shown in **Figure 3**.

![Create personal API client](/img/create-personal-api-client.png "Figure 3. Create personal API client")

**Figure 3:** Create Personal API Client

7. Click Create personal API client as shown in **Figure 4**.

![Setup name of API client](/img/creation-of-personal-api-client.png "Figure 4. Setup the name and the service to create personal API client")

**Figure 4:** Setup the name and the service to create personal API client
Save the following information from the menu "Personal API client created" in **Figure 5**.

| **Credential** | **Description**                       |
| -------------- | ------------------------------------- |
| Issuer URL     | Authentication server end-point       |
| Client ID      | Identifies your API client            |
| Client Secret  | Secret used to generate access tokens |

**IMPORTANT:** Store your client secret securely because Greenlake does not retain it for later retrieval. If the Client secret is lost, you can only regenerate it afterward.

![ClientID and Secret](/img/generate-access-token-using-clientid-and-secret.png "Figure 5. Obtaining the cientID and client Secret")

**Figure 5:** Obtaining the cientID and client Secret

For detailed instructions, see [Creating a Personal API Client Authentication at HPE developer Greenlake section](https://developer.greenlake.hpe.com/docs/greenlake/guides/public/authentication/authentication#creating-a-personal-api-client).

Now that we have our API credentials, let's configure Postman to explore Greenlake Storage Fleet REST API for X10000.

### Step 2. Configure the Oauth 2.0 authentication with automatic refresh

Postman 12.40.1 and later introduces an important enhancement that simplifies authentication when exploring HPE GreenLake REST APIs. HPE GreenLake uses the OAuth 2.0 Client Credentials flow, with access tokens valid up to 120 minutes. When an access token expires, Postman can automatically request a new token using the configured client credentials, eliminating the need for manual reauthentication.

1. **Create a Postman Environment for Greenlake APIs In Postman** 

   Navigate to Environments and create a new environment named DSCC API to explore HPE GreenLake Data Services Cloud Console (DSCC) APIs, as shown in **Figure 6**.  Postman environments provide a centralized location for storing and managing variables used in API requests, including authentication parameters such as:

   * **Access Token Issuer URL:** The endpoint used to obtain an OAuth 2.0 access token.
   * **Client ID:** The unique identifier assigned to your API client.
   * **Client Secret:** The confidential credential used to authenticate your API client.
2. **Configure Authentication Variables in Postman**

   After creating the three authentication variables in the DSCC API environment, populate their values using the information obtained when creating your **HPE GreenLake Personal API Client** as shown in **Figure 6**.

   | **Variables**          | **Contents**  |
   | ---------------------- | ------------- |
   | GlobalAPI-oauth2-token | Issuer URL    |
   | GlobalAPI-clientId     | Client ID     |
   | GlobalAPI-secret       | Client Secret |

   **IMPORTANT:** Postman allows sensitive variables, such as the Client Secret, to be hidden from view. To protect a variable, select it using your mouse and click the **Secure** button. This obfuscates the variable's value, helping prevent accidental exposure of sensitive credentials.

![Collections and environments](/img/create-collections-and-environments-in-postman.png "Figure 6. Creating Collections and Environments for X10000")

**Figure 6:** Creating Collections and Environments for X10000

3. **Create the COLLECTIONS for GreenLake API data services exploration** 

   In Postman, navigate to the Collections menu in the upper-left corner and create a new collection named (**A HPE Greenlake API for data services**) in the COLLECTIONS field (top left) as shown in **Figure 7**. Select the collection to display the **Authorization** tab in the middle pane, populate the fields required for OAuth 2.0 access token facility using the grant type of Client Credentials using the following parameters in the Authorization menu as shown in **Figure 7**. This configuration allows Postman to authenticate with Greenlake data services API using the OAuth 2.0 Client Credentials flow, enabling API requests without requiring users to manually generate access tokens.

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

![Collections and authorization](/img/postman-prepare-for-access-token.png "Figure 7. Creation of the OAuth2 access token using Client Credentials")

**Figure 7:** Populate parameters required to automatically generate OAUTH2 acces token

4. **Generate new access token and enable auto-refresh token** 

   After entering the required authentication parameters, click Get New Access Token at the bottom of the Authorization tab, as shown in **Figure 8**. Postman will authenticate with Greenlake cloud management platform and retrieve an Access Token containing a JSON Web Token (JWT). The token will be displayed in the Token field and automatically included in the HTTP Authorization header of subsequent REST API requests using the Bearer prefix. Enable Auto-refresh Token to allow Postman to automatically request a new access token when the current token expires, eliminating the need for manual token renewal.

![Access Token generation](/img/postman-generate-access-token-with-enable-refresh.png "Figure 8. Generate access token and enable automatic refresh token")

**Figure 8:** Generate access token and enable automatic refresh token

### Step 3. Download and Import the Greenlake Data Services REST API Definitions

In this section, we will use the GreenLake Storage Fleet REST API to perform a few simple API requests and discover whether HPE Alletra Storage MP X10000 systems are registered in our designated HPE Greenlake workspace. Rather than manually creating individual API requests, we will import the Storage Fleet OpenAPI specification into Postman and use the collection and authentication settings configured in the previous sections. The subsequent table provides information and URL to download for the available set of Greenlake data services API for X10000. 

| **Name**               | **URL to download API definition**                                                                                                                                              | **Capabilities**                                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Storage Fleet API**  | [Greenlake REST APIs for Storage Fleet](https://developer.greenlake.hpe.com/docs/greenlake/services/storage-fleet/public/openapi/storage-fleet-latest/v1/storage-fleet-api)     | Discovering storage systems, retrieving system information, managing system settings , monitoring capacity and performance |
| **Object Storage API** | [Greenlake REST APIs for Object Storage](https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public/openapi/object-storage-latest/v1/object-storage-api) | Creating & managing buckets, storage user/groups, access policies, and managing bucket settings                            |
| **Fleet Storage API**  | [Greenlake REST APIs for File Storage](https://developer.greenlake.hpe.com/docs/greenlake/services/file-storage/public/openapi/file-storage-public-v1alpha1/file-storage-api)   | Creating, listing, updating file shares, file properties and managing filesystems                                          |

For this blog posting, we are going to exercise a couple of simple API requests by using Greenlake REST API for Storage Fleet to **discover the existence of X10000 in the designated workspace**.

1. Navigate to the [API reference for the Storage Fleet](https://developer.greenlake.hpe.com/docs/greenlake/services/storage-fleet/public) website.
2. Locate the [OpenAPI specification download](https://developer.greenlake.hpe.com/docs/greenlake/services/storage-fleet/public/openapi/storage-fleet-latest/v1/storage-fleet-api) section, which provides API definitions in both JSON and YAML formats.
3. Download [the JSON specification](https://developer.greenlake.hpe.com/_bundle/docs/greenlake/services/storage-fleet/public/openapi/storage-fleet-latest/@v1/storage-fleet-api.json?download) and save it to a folder on your workstation.
4. Open Postman and click the import button, as shown in **Figure 9.** 

!\[start importing](/img/clicking-import-of-the-rest-api-definition.png "Figure 9. Click on the import REST API definition"

**Figure 9:** Click on the import button

5. Select Files and browse to the downloaded JSON specification, as illustrated in in **Figure 10** and **Figure 11**.

![import file](/img/select-options-to-import-definition-file.png "Figure 10. Select option to load files for the API definition")

**Figure 10:** Select option to load files for the API definition

![select json file](/img/selecting-file-for-importing-json.png "Figure 11. Select the API definition json file for Greenlake Storage Fleet API")

**Figure 11:** Select the API definition json file for Greenlake Storage Fleet API

6. Follow the import prompts to generate a Postman collection containing the Storage Fleet REST API requests, as shown in **Figure 12**. 

![import json ](/img/import-the-json-definition-file-for-storage-fleet.png "Figure 12. Enable the import of Greenlake Storage Fleet API")

**Figure 12:** Enable the import of Greenlake Storage Fleet API

7. Once the import is complete, the newly generated HPE GreenLake for Storage Fleet REST APIs collection will appear in the COLLECTIONS pane, as illustrated in **Figure 13**.

In the previous section, we created a collection named **A HPE Greenlake API for Data Services** and configured OAuth 2.0 authentication using the client credentials grant. To reuse these authentication setting, the following steps are required.

1. Expand the newly imported **HPE Greenlake for Storage Fleet REST API collection**.
2. Locate the folder named **storage-fleet**, which contains the imported API requests.
3. Left-click and drag the **storage-fleet folder** into the previously prepared **A HPE GreenLake API for Data Services collection**, as shown in **Figure 13**.
4. Allow approximately five seconds for Postman to complete the transfer.
5. Verify that the **storage-fleet folder** now appears under the prepared collection.

![transfer from folder](/img/transfer-folder-under-the-prepared-collection.png "Figure 13. Migrate the imported folder of Storage REST API bundle to the prepared collection")

**Figure 13:** Migrate the imported folder of Storage REST API bundle to the prepared collection

By moving the storage-fleet folder into our previously configured collection, we can take advantage of Postman's collection-level authentication. When individual API requests are configured to Inherit auth from parent, Postman uses the OAuth 2.0 access token configured at the parent collection level. This eliminates the need to configure authentication separately for every Greenlake Storage Fleet API request.  

**IMPORTANT:** The access token must be valid and associated with an API client that has the required permissions for the designated GreenLake workspace. Postman will include the token in the HTTP Authorization header for requests that inherit the collection's authentication settings. When the current access token expired, it will automatically be replaced with the new valid access token through OAuth2 re-authentication.

### Step 4. Execute your first API requests against X10000

Now that we have imported the HPE GreenLake Storage Fleet REST APIs into Postman and configured authentication, we are ready to execute our first API requests. 

An HPE GreenLake workspace can contain multiple storage platforms. In this section, we will demonstrate how to discover HPE Alletra Storage MP X10000 systems within our designated workspace using two simple REST API requests:

1. Identify the available storage types: Retrieve the supported storage types and determine which device type corresponds to X10000 (deviceType7).
2. Discover X10000 storage systems: Filter the storage inventory to display only X10000 systems and retrieve their configuration information.

#### 4.1 Identify the Storage Type for X10000

1. In Postman's COLLECTIONS pane, expand the imported storage-fleet folder and locate the following REST API request: 
   `GET /storage-fleet/v1/storage-types`
2. Using left mouse, click on this request to display this API in the main pane.
3. Notice that the imported API request uses the `{{baseUrl}}` variable, which represents the regional HPE GreenLake API endpoint. In our example, this variable is configured as:
   `https://us-west.api.greenlake.hpe.com`
4. Because the request inherits OAuth 2.0 authentication from the parent collection, Postman automatically includes the configured access token in the request's Authorization header.
5. Click Send to execute the API request, as illustrated **in Figure 14**.
6. A successful request returns the HTTP status:
   **200 OK**
7. In the response Body, Postman displays a JSON document containing the available storage types. In our example, the response identifies storage types 1, 2, 4, and 7. The HPE Alletra Storage MP X10000 corresponds to:
   `deviceType7`

![display deviceType](/img/api-call-to-display-list-of-storage-type.png "Figure 14. Discover the all available storage types in by Greenlake Storage Fleet REST API")

**Figure 14.** Discover the all available storage types in by Greenlake Storage Fleet REST API

#### 4.2  Discover X10000 Systems in Your Workspace

Now that we have identified the device type associated with X10000, we can query the Storage Fleet inventory to discover registered X10000 systems.

1. In the same COLLECTIONS pane, locate and select the following REST API request: `GET/storage-fleet/v1/storage-systems`.
2. The request opens in Postman's main pane. Select the Params tab to display the available query parameters.
3. Locate the `filter` query parameter and enable it by selecting its checkbox, as illustrated in **Figure 15**.
4. Enter the following filtering expression in the Value field: `productFamily eq deviceType7`. This filter instructs the Storage Fleet API to return only storage systems whose product family matches the X10000 device type.
5. Click Send to execute the filtered API request.
6. A successful request returns:
   `200 OK`
7. Examine the JSON response in the `Body` section. The response contains information about the discovered X10000 systems, including:

   * `Serial number`: The unique hardware serial number of the storage system.
   * `ID`: The unique identifier assigned to the storage system.
   * `Name`: The registered name of the X10000 system.
   * Additional information: Other available storage system attributes and configuration details.

   In our example, the response returned one HPE Alletra Storage MP X10000 system, confirming that an X10000 is registered and discoverable within our designated GreenLake workspace.

![display the X10000](/img/discovery-of-x1000-in-my-workspace.png "Figure 15. Discover the X10000 inside my workspace using Greenlake Storage Fleet REST API")

**Figure 15.** Discover the X10000 inside my workspace using Greenlake Storage Fleet REST API

## What have we accomplished?

With just two REST API requests, we have successfully:

1. Retrieved the storage types available through Greenlake Storage Fleet REST API.
2. Identified `deviceType7` as the product family associated with X10000.
3. Applied the `productFamily eq deviceType7` filter to discover X10000 systems.
4. Retrieved the identity and configuration information of our registered X10000 system.

This demonstrates how Greenlake Storage Fleet REST APIs simplify storage discovery and inventory management without requiring administrators to navigate through multiple management interfaces.

For organizations managing multiple X10000 systems across their infrastructure, the same API requests can be incorporated into automation scripts, monitoring tools, or custom management applications.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

## What's next?

We've now established the foundation for interacting with HPE Alletra Storage MP X10000 through HPE GreenLake REST APIs using Postman. With authentication configured and the Greenlake Storage Fleet REST API definitions imported, customers can begin exploring storage automation without building an application from scratch.

This article is the starting point for a series of hands-on technical blogs.

* **Part 2:** Automating X10000 Object Storage
* **Part 3:** Automating X10000 File Storage

Each article will provide practical Postman examples and step-by-step instructions that customers can reproduce in their own environments.

## Resources:

[HPE GreenLake Developer Portal](https://developer.greenlake.hpe.com/)
