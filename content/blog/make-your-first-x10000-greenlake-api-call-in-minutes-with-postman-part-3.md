---
title: Make your first X10000 GreenLake API Call in minutes with Postman Part 3
date: 2026-12-28T09:19:00.000Z
author: Ron Dharma
authorimage: /img/rondbust.jpg
thumbnailimage: /img/x10000-functions.png
disable: false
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

## Part 3: Managing HPE Alletra Storage MP X10000 File Storage with Postman and HPE GreenLake REST APIs

This third article builds on the authentication and API discovery workflow introduced in [Part 1](https://developer.hpe.com/blog/make-your-first-x10000-api-call-in-minutes-with-postman-and-hpe-greenlake-part-1/) and the object storage management examples in [Part 2](https://deploy-preview-3453--hpe-dev-portal.netlify.app/blog/make-your-x10000-api-call-in-minutes-part-2/).

This time, we'll focus on automating file storage management, including creating and managing NFS file shares through the HPE GreenLake File Storage REST API.
The goal is to keep the same practical approach: use Postman to explore, execute, and validate REST API operations without writing automation code.

## Part 3: Creating and Managing X10000 File Shares Using REST APIs

### Introduction

In the first two articles of this blog series, we explored how GreenLake REST APIs simplify the management of HPE Alletra Storage MP X10000.

* [Part 1](https://developer.hpe.com/blog/make-your-first-x10000-api-call-in-minutes-with-postman-and-hpe-greenlake-part-1/): Authentication and Your First API Calls demonstrated how to configure Postman, authenticate with HPE GreenLake, and execute REST API requests.
* [Part 2](https://deploy-preview-3453--hpe-dev-portal.netlify.app/blog/make-your-x10000-api-call-in-minutes-part-2/): Object Storage Management focused on creating S3 buckets, configuring access policies, creating IAM users, and monitoring asynchronous operations.

In this third of three blog post series , we'll explore the GreenLake File Storage REST API to manage NFS file shares on X10000. As of this writing, X10000 supports NFSv4.1 for file storage access. For additional information about supported protocols and file storage capabilities, refer to [HPE support website](https://support.hpe.com/km/document/sd00003450en_us/page/GUID-1C7C1664-808D-4F3C-B681-70A31D583589.html).

File storage provisioning is an important part of deploying enterprise applications, particularly for environments requiring shared access to data across multiple client servers. 

Automating these operations allows administrators and Managed Service Providers (MSPs) to provision file storage consistently across their X10000 systems.

Using Postman, we'll demonstrate how to:

1. Import the File Storage REST API into the existing Postman collection.
2. Discover existing file shares and their configurations.
3. Create NFS file shares with client access restrictions.
4. Monitor asynchronous operations to verify successful provisioning.
5. Retrieve and modify file share configurations using REST APIs.
6. Delete file shares when they are no longer required.

These examples provide a practical foundation for automating X10000 file storage provisioning and management.

### Deploying the File Storage REST API in Postman

I'll reuse the Postman environment and authentication configuration established in [Part 1](https://developer.hpe.com/blog/make-your-first-x10000-api-call-in-minutes-with-postman-and-hpe-greenlake-part-1/).

#### Step 1: Download the File Storage REST API Specification

1. Navigate to the HPE GreenLake [File Storage REST API documentation](https://developer.greenlake.hpe.com/docs/greenlake/services/file-storage/public/openapi/file-storage-public-v1alpha1/file-storage-api).
2. Download the OpenAPI specification in JSON format.
3. Save the JSON file locally.
   The specification defines the available File Storage REST API operations, including their endpoints, request parameters, and response structures.

#### Step 2: Import the API into Postman

1. Open Postman.
2. Select Import in the Collections workspace.
3. Select the downloaded File Storage API JSON file.
4. Complete the import to generate a collection containing the available REST API operations.

#### Step 3: Move the File Storage API Folder

In the COLLECTIONS panel:

1. Locate the newly imported File Storage API collection.
2. Expand the collection to display its folders.
3. Left-click and drag the File Storage folder into the existing GreenLake API for Data Services collection configured in Part 1.
4. Verify that the imported requests inherit the OAuth 2.0 authentication settings from the parent collection.

**Note:** The published v1alpha1 File Storage API specification lists service endpoints under us1.data.cloud.hpe.com, eu1.data.cloud.hpe.com, and jp1.data.cloud.hpe.com. Ensure the imported requests use the appropriate endpoint for your environment rather than assuming the Object Storage API base URL applies. \[developer....ke.hpe.com]

![move file storage up](/img/move-and-drop-file-storage-under-current-collections.png "Figure 1. Import the file storage REST API json to the current Collections")

### CASE 1: Discover Existing File Shares

Before creating new file shares, let's explore the existing file storage resources configured on X10000. The File Storage REST API provides a GET operation to retrieve the available file shares.

**Method: `GET`**

**Request** **`URL: {{baseUrl}}/file-storage/v1alpha1/devtype7-storage-systems/:systemId/file-shares`**

In Postman find this API by browsing from file-storage folder -> v1alpha1 -> devtype7-storage-systems -> {systemId} -> file-shares. Highlight it by left clicking in order to configure the following parameters:

| **Parameter** | **Example value**                                                  | **Description**                                          |
| ------------- | ------------------------------------------------------------------ | -------------------------------------------------------- |
| `systemId`    | Your `X10000 Serial Number`                                        | Identifies the storage system                            |
| `select`      | `id,path,state,ipRestricted,protocol,endPoint,SystemId,fileSystem` | List of fields for display                               |
| `sort`        | `path asc`                                                         | sort the response based on field path in ascending order |

Click `Send` to execute the request.

The response includes information about existing file shares, such as:

* File share ID
* Share path
* Access protocol
* Share state
* Associated filesystem
* Client access configuration

The API supports filtering, sorting, and pagination to help administrators locate specific file shares. \[developer....ke.hpe.com]

![Discovering File Shares](/img/display-the-file-shares-that-are-discovered.png "Figure 2. X10000 File share discovery")

Figure X: Discovering existing X10000 file shares using the GET REST API.
