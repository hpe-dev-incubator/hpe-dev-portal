---
title: Make your first X10000 GreenLake API Call in minutes with Postman Part 2
date: 2026-12-18T11:53:00.000Z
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

## Part 2: REST API calls for HPE Alletra Storage MP X10000 Object Service

In [Make your first X10000 GreenLake API Call in minutes with Postman Part 1 | HPE Developer Portal ](https://developer.hpe.com/blog/make-your-first-x10000-api-call-in-minutes-with-postman-and-hpe-greenlake-part-1/) we demonstrated how to configure Postman, authenticate with HPE GreenLake using OAuth 2.0, import REST API specifications, and execute API requests to discover HPE Alletra Storage MP X10000 systems.

Building on that foundation, this second article focuses on the HPE GreenLake Object Storage REST API, which enables programmatic management of X10000 object storage resources.

We'll demonstrate how to:

* Create S3 buckets with data protection features.
* Configure access policies to control access to object storage resources.
* Create IAM users for accessing X10000 S3 buckets.
* Retrieve performance metrics for monitoring X10000 object storage.

By using the Postman environment configured in Part 1, we can explore and validate these operations without writing code, providing a practical foundation for future automation.

## Updated Reference for the Deployment Section

Before proceeding, complete the Postman configuration described in Part 1.

We'll reuse the existing GreenLake API for Data Services collection, authentication settings, and environment variables to explore the Object Storage REST API.

This avoids repeating the authentication setup and allows us to focus on practical X10000 object storage operations.

### Deploying Object service REST API

To explore the HPE Alletra Storage MP X10000 Object Service REST API using Postman, we'll import its OpenAPI specification into the existing collection configured in [Make your first X10000 GreenLake API Call in minutes with Postman Part 1 | HPE Developer Portal ](https://developer.hpe.com/blog/make-your-first-x10000-api-call-in-minutes-with-postman-and-hpe-greenlake-part-1/)

Follow these steps:

1. **Download the API specification**: Navigate to the [API spec for object storage API]( https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public) and download the OpenAPI specification in JSON format.

2. **Import the API into Postman**: Open Postman, select Import, and load the downloaded JSON file. Postman will generate a collection containing the available Object Service REST API operations.

3. **Move the Object Service API folder**: In the COLLECTIONS panel, locate the newly imported collection. Expand it, then left-click and drag the Object Service folder into the existing GreenLake API for Data Services collection configured in Part 1.

Once imported, the Object Service API requests can reuse the existing OAuth 2.0 authentication configuration and environment variables, provided their authorization settings are configured to inherit from the parent collection.

With the Object Service REST API configured, we're ready to explore bucket creation, access policies, IAM user management, and performance monitoring.

![Import object store API for X10000](/img/import-and-migrate-object-store-collection.png "Figure X. Setup of the postman collection for X10000 object store API")

Required Permissions for object service is documented in developer.greenlake.hpe.com: <https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public#required-permissions>

### Configuring Additional REST API Requests for Asynchronous Operations (POST/PUT/PATCH/DELETE)
Some HPE GreenLake REST API operations, such as POST, PUT, PATCH, and DELETE, will execute asynchronously. Instead of waiting for the operation to complete, the API returns a Task ID, which can be used to track the operation's progress and determine whether it completed successfully.

To monitor these operations, we'll configure two additional REST API requests in Postman:

1. **GET /api/v1/tasks**: Retrieve a list of tasks and filter the results using a specific Task ID.
2. **GET /api/v1/tasks/:id**: Retrieve the execution status and details of a specific task.

**NOTE:** These REST API requests are currently added manually as a workaround. I'll update this blog post once the corresponding OpenAPI JSON specification becomes available, allowing these requests to be imported into Postman as easily as the Object Service REST API.

### Step 1: Configure Additional Environment Variables
In Postman, open the DSCC API environment associated with the HPE GreenLake API for Data Services collection.

Add the following variables:

| **Variables** | **Value** | **Description** |
| --- | --- | --- |
| oldUrl | https://us1.data.greenlake.hpe.com | Base URL for the task management REST API |
| taskId | Leave empty initially | Stores the Task ID returned by an asynchronous REST API operation|

**IMPORTANT:** Verify that the oldUrl endpoint is reachable from your Postman desktop using the connectivity validation techniques described in Part 1 of this blog series.

![key and values](/img/key-values-required-for-object-store.png "Figure X. The key and values required to support GET tasks")

### Step 2: Create the Common API Folder
The taskId variable will be populated with the Task ID returned by subsequent REST API operations.
In the Postman **COLLECTIONS** panel:
1. Expand the HPE GreenLake API for Data Services collection.
2. Create a new folder named common.
3. Configure the folder to inherit the OAuth 2.0 authorization settings from the parent 4/ collection.
Under the common folder, create another folder named `{Id}`.

These folders will organize the task management API requests while reusing the existing GreenLake authentication configuration.

### Step 3: Configure the Generic Task Query

Under the common folder, create a new HTTP request with the following configuration:

**Request name:** `Get Tasks`

**Method:** `GET`

**Request URL:** 
```HTTP 
   {{oldUrl}}/api/v1/tasks
```
In the Params tab, add the following query parameters:

| **Key** | **Value** | **Description*** |
| --- | --- | --- |
| `offset` | `0` | Starting position for retrieving tasks |
| `limit` | `100` | Maximum number of tasks to retrieve |
| `filter` | `rootTask.id eq {{taskId}}` | Filter tasks using the Task ID |

The offset and limit values are examples and can be adjusted as needed.

This request allows you to retrieve task information and filter the results to identify operations associated with a particular Task ID.

### Step 4: Configure the Task Query by ID
Under the {Id} folder, create another HTTP request.

**Request name:** `Get Task by ID`

**Method:** `GET`

**Request URL:** ```HTTP {{oldUrl}}/api/v1/tasks/:id```

4. Add a folder called `common` at the this collection to share the access token for GreenLake API.
5. Add a folder called {Id} under the folder `common`.
6. At the base of the `common` folder, create the task request API for generic query for tasks called `GET {{oldUrl}}/api/v1/tasks`.  
7. Add the following keys: offset, limit and filter where values of numbers for offset and limit, and filter example: rootTask.id eq `{{TaskId}}`.

![Get task general](/img/general-get-tasks.png "Figure Y. The general task request")

8. At the base of the `{Id}`folder, create the task request API for specific query for task given a `{{TaskId}}` called `GET {{oldUrl}}/api/v1/tasks/:id`.
9. Add the key id and add values using `{{TaskId}}` from the DSCC API environment variables.

![Get task Id specific](/img/get-task-with-id.png "Figure Z. The specific task request")

## Now we are ready to use GreenLake object storage API

### Create a Bucket and Configure the Required Policy

To create a new bucket on the HPE Alletra Storage MP X10000, use the following POST REST API request: 

```json 
POST {{baseUrl}}/object-storage/v1/devtype7-storage-systems/:systemId/buckets
```
Where: 
* `{{baseUrl}}`: The GreenLake regional API end-point, set to `https://us-west.api.greenlake.hpe.com` for this exercise.
* `:systemId`: The serial number for the X10000 storage system.

The request body uses JSON to define the bucket's configuration, including compression, capacity quotas, object locking, versioning, and event notifications.

Figure X illustrates the JSON request body used to create a bucket with the required settings. The following table summarizes the key configuration parameters and their purposes.

| **Key**                   | **Value**                                  | **Description**                                        |
| ----------------------- | ---------------------------------------- | ----------------------------------------------------- |
| bucketTags             | key/value pairs                               | Assigns metadata tags to the bucket for identification and organization |
| Compression             | Enabled/Disabled                         | Enables or disables data compression for the bucket                   |
| spaceQuota              | quotaLimitWarningBytes/quotaLimitBytes   | Defines the capacity warning threshold and hard quota limit in bytes.               |
| name                    | Bucket name      | Specifies the name of the new bucket, following the supported bucket naming rules.        |
| notification service    | Kafka event registration                 | Configures event notifications through a Kafka endpoint to support X10000 data intelligence integration.      |
| objectLockConfiguration | Object lock setting | Configures Object Lock, including the default retention mode and retention period.      |
| versioning              | Versioning setting                    | Controls object versioning, which is also required when using Object Lock.                            |

```json
{
  "bucketTags": [
    {
      "key": "owner",
      "value": "rrd"
    }
  ],
  "compression": "ENABLED",
  "spaceQuota": {
    "quotaLimitWarningBytes": 107374182400,
    "quotaLimitBytes": 214748364800
  },
  "name": "rrd-bucket-5",
  "notificationService": "DISABLED",
  "notificationServiceConfiguration": {},
  "objectLockConfiguration": {
    "objectLockEnabled": "ENABLED",
    "rule": {
      "defaultRetention": {
        "days": 1,
        "mode": "GOVERNANCE"
      }
    }
  },
  "versioning": "ENABLED"
}
```

By including these parameters in the JSON request body for POST {{, administrators can create a bucket and apply its required configuration in a single API request, rather than configuring each feature individually after bucket creation.

Note: The table describes the intended configuration options. Use the exact JSON property names, accepted values, and supported combinations from the X10000 API schema when constructing the request.

The REST API perform the creation of the bucket is using POST which will return 0x202 Accepted. In the body of Response, taskUrl returned taskId with status: SUBMITTED. To figure out whether this API completes successfully, use the GET task REST API and supply the Id as shown in the Figure X.

To figure out the bucket Id, issue the `GET {{baseUrl}}/object-storage/v1/devtype7-storage-systems/:systemId/buckets`. In the params of this REST API request, check the key `select`  with value of `id,name`. Additionally use the key filter with value of `name eq "test-1"`. The response body will be able to show bucketId that will be used for more REST API as shown in Figure X

### Create access policy for X10000 buckets

To use special access policy where you want to limit the access to only a single bucket, you will use the json structure as shown below. The access policy use 2 different level of permissions at the root of the S3 array and at the bucket with access.

```json
  {
  "name":"read-from-bucket-a",
  "version": "2012-10-17",
  "statement": [
    {
      "sid": "ListAllBuckets",
      "effect": "ALLOW",
      "action": [
        "s3:ListAllMyBuckets"
      ],
      "resource": "*"
    },
    {
      "sid": "S3BucketAndObjectReadAccess",
      "effect": "ALLOW",
      "action": [
        "s3:GetBucketLocation",
        "s3:GetBucketTagging",
        "s3:GetObjectTagging",
        "s3:GetObject",
        "s3:ListBucket",
        "s3:ListMultipartUploadParts",
        "s3:GetBucketVersioning",
        "s3:GetObjectVersion",
        "s3:GetObjectVersionTagging",
        "s3:ListBucketVersions",
        "s3:GetBucketObjectLockConfiguration",
        "s3:GetObjectRetention"
      ],
      "resource": [
        "arn:aws:s3:::bucket-a/"
      ]
    }
  ]
}
```

Some of the syntax requirements for X10K in comparison to AWS S3 access list json:

* All keys used for the json body be all lower case  e.g. name vs Name vs NAME
* The effects params must be UPPER CASE e.g. ALLOW
* The resource spec for a bucket implicitly implies the content of the bucket e.g. arn:aws:s3:::bucket-a/  meant  

  * arn:aws:s3:::bucket-a/
  * arn:aws:s3:::bucket-a/*

### Create S3 user for X10000 S3 access

Use the POST 
Today, one the first phase of the lifecycle of the object storage in X10000 is the creation of S3 client user credential. GreenLake object storage service provide this capability.
