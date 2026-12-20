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
4. Complete the import to generate a collection containing the available REST API operations in a hierarchical folder.

#### Step 3: Move the File Storage API Folder

In the COLLECTIONS panel:

1. Locate the newly imported File Storage API collection.
2. Expand the collection to display its folders.
3. Left-click and drag the File Storage folder into the existing GreenLake API for Data Services collection configured in Part 1.
4. Verify that the imported requests inherit the OAuth 2.0 authentication settings from the parent collection.

**Note:** The published v1alpha1 File Storage API specification lists service endpoints under us1.data.cloud.hpe.com, eu1.data.cloud.hpe.com, and jp1.data.cloud.hpe.com. Ensure the imported requests use the appropriate endpoint for your environment rather than assuming the Object Storage API base URL applies, please refer to [Storage API definition](https://developer.greenlake.hpe.com/docs/greenlake/services/file-storage/public/openapi/file-storage-public-v1alpha1/file-storage-api/file-shares).

![move file storage up](/img/move-and-drop-file-storage-under-current-collections.png "Figure 1. Import the file storage REST API json to the current Collections")

**Figure 1.** Import the file storage REST API json to **A HPE REST API for data services Collection**.

### CASE 1: Create an NFS File Share

One of the most common file storage administration tasks is provisioning an NFS file share for applications or servers.

The File Storage REST API provides a POST operation for creating file shares.

**Method: `POST`**

**Request URL: `{{baseUrl}}/file-storage/v1alpha1/devtype7-storage-systems/:systemId/file-shares`**

#### Configuring the Request Body

```json
{
  "accessClients": [
    {
      "clients": "*"
    }
  ],
  "filesystemName": "dfs-share-rrd",
  "hardLimitInBytes": 322122547200,
  "softLimitInBytes": 214748364800
}
```

| **Parameter**      | **Value**       | **Description**                |
| ------------------ | --------------- | ------------------------------ |
| `accessClients`    | `*`             | Allows access from all clients |
| `filesystemName`   | `dfs-share-rrd` | Filesystem name                |
| `hardLimitInBytes` | `300 GiB`       | Maximum storage capacity       |
| `softLimitInBytes` | `200 GiB`       | Soft capacity limit            |

**Note:** 

* The wildcard * allows unrestricted client access. For production environments, consider restricting access to specific IP addresses or hostnames.
* The published API schema requires filesystemName and supports an accessClients array for specifying a number of clients that can access the share.
* The client access configuration accepts IP addresses, hostnames, and supported wildcard patterns.

For this example, we'll create a new file-share with name: `dfs-share-rrd`

#### In Postman:

1. Select the `Body` tab.
2. Select `raw`.
3. Choose `JSON` as the content type.
4. Populate the request body using the properties defined in the imported API specification.
5. Specify the filesystem name and authorized NFS clients.
6. Click **Send** as shown in Figure 2.

#### Verifying File Share Creation

File share creation is an asynchronous operation, which requires a special REST API that is introduced in the Part 2 of this series of blog postings. 

**method**  'GET`

**URL:** `{{oldUrl}}/api/v1/tasks/:id`

To verify completion:

1. Execute the POST request.
2. Retrieve the task URI from the response's Location header.
3. Use the task monitoring REST API configured in Part 2, where applicable.
4. Verify that the operation completed successfully.
5. Execute the GET File Shares request to confirm that the new share exists.

![Create NFS](/img/post-body-to-create-a-file-share.png "Creating an NFS file share using POST REST API")

Figure 2: Creating an NFS file share using the POST REST API.

![Status check for NFS creation](/img/get-task-api-for-post-create-nfs-share-status.png "Task to validate completion of NFS creation")

Figure 3: Monitoring the asynchronous file share creation task.

### CASE 2: Discover The created File Share

To perform further operation on the newly created File Share, you will need to figure out the fileshare Id associated with the new File Share. The REST API required to retrieve this information is: 

**Method: `GET`**

**Request** `URL: {{baseUrl}}/file-storage/v1alpha1/devtype7-storage-systems/:systemId/file-shares`

In Postman find this API by browsing from file-storage folder -> v1alpha1 -> devtype7-storage-systems -> {systemId} -> file-shares. Highlight it by left clicking in order to configure the following parameters:

| **Parameter** | **Example value**                                                  | **Description**                                          |
| ------------- | ------------------------------------------------------------------ | -------------------------------------------------------- |
| `systemId`    | Your `X10000 Serial Number`                                        | Identifies the storage system                            |
| `select`      | `id,path,state,ipRestricted,protocol,endPoint,SystemId,fileSystem` | List of fields for display                               |
| `filter`      | `filesystem.name eq dfs-rrd-share`                                 | sort the response based on field path in ascending order |

Click `Send` to execute the request.

The response includes information about existing file shares, such as:

* File share ID or NFS-ID
* Share path
* Access protocol
* Share state
* Associated filesystem
* Client access configuration

The API supports filtering, sorting, and pagination to help administrators locate specific file shares. \[developer....ke.hpe.com]

![Discovering File Shares](/img/get-to-discover-file-id-of-newly-created-fileshare.png "Figure 4. X10000 File share discovery")

Figure 4: Discovering existing X10000 file shares using the GET REST API.

The Id for the newly created file system is shown at the third line from as highlighted in Figure 4. This File share ID would be referenced for CASE no 3 below.

### CASE 3: Delete an Existing File Share

When a file share is no longer required, administrators can remove its share configuration using the DELETE operation. This operation can only be performed when there is no contents under the deleted file-share. This DELETE API is available under file-storage -> v1alpha1 -> devtype7-storage-systems -> {systemId} -> file-shares -> {filesShareId}

**Method:** `DELETE`

**Request URL:** `{{baseUrl}}/file-storage/v1alpha1/devtype7-storage-systems/:systemId/file-shares/:fileShareId`

Before executing this operation:

1. Confirm that the correct file share has been selected.
2. Verify that no applications or clients depend on the share.
3. Execute the DELETE request.
4. Monitor the operation if it is asynchronous.
5. Execute GET File Shares to confirm that the share has been removed.

![Discovering File Shares](/img/post-delete-of-the-existing-filesystemid.png " X10000 File share discovery")

Figure 5: Deleting an X10000 file share using the DELETE REST API.

## Case 4: Obtain the capacity history from a known file system

To retrieve historical capacity metrics for a file share, you must first identify its associated File System ID. A file share provides network access to files and directories, while the underlying file system manages how the data is stored and organized.

The GET File Share REST API operation returns information about the file share, including its associated File System ID.

#### Follow these steps to retrieve historical capacity metrics:

1. **Identify the File System ID:** Use the same GET File Share REST API operation demonstrated earlier to retrieve the File System ID associated with the created file share.
2. **Retrieve capacity metrics:** Use the File System ID, along with the required System ID, to query the REST API for historical capacity metrics.
3. **Review capacity history:** Examine the returned metrics to understand how the file system's consumed capacity has changed over time, as shown in Figure X.

#### File Share vs File System

| **Aspect**   | **File System**                                              | **File Share**                                                        |
| ------------ | ------------------------------------------------------------ | --------------------------------------------------------------------- |
| Definition   | A structure for storing and organizing files and directories | A resource that makes files and directories accessible over a network |
| Purpose      | Manages how data is stored, organized, and accessed          | Enables clients to access shared data                                 |
| Protocols    | Uses an underlying file system implementation                | Typically exposed through NFS or SMB                                  |
| Examples     | XFS, ext4, ZFS                                               | NFS export, SMB share                                                 |
| Access       | Local or remote, depending on implementation                 | Primarily network-based                                               |
| Relationship | Can contain multiple directories                             | Can expose a file system or a directory within it                     |

![](/img/get-file-system-id-using-the-name-for-the-filesystems-metric.png)

Figure 6. Using GET file-share to obtain the filesystem iD

![](/img/get-capacity-history-from-a-filesystem.png)

Figure 7.  Using the GET file system capacity metrix history using the filesystem Id associated with a file-share

## Conclusion

In Part 3 of this blog series, we explored how to use HPE GreenLake REST APIs with Postman to manage file shares and retrieve historical file system capacity metrics for HPE Alletra Storage MP X10000.

Through practical examples, we demonstrated how to create and discover file shares, identify their associated file systems, and retrieve historical capacity information. These operations illustrate how REST APIs simplify storage management and provide programmatic access to valuable operational data.

By building on the authentication and API configuration established in earlier articles, you can extend these examples to automate storage provisioning, monitor capacity utilization, and integrate storage management into your existing workflows.
