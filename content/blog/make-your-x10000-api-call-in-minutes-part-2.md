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

In [Make your first X10000 GreenLake API Call in minutes with Postman Part 1 | HPE Developer Portal ](https://developer.hpe.com/blog/make-your-first-x10000-api-call-in-minutes-with-postman-and-hpe-greenlake-part-1/), I demonstrated how to configure Postman, authenticate with HPE GreenLake using OAuth 2.0, import REST API specifications, and execute API requests to discover HPE Alletra Storage MP X10000 systems.

Building on that foundation, this second article focuses on the HPE GreenLake Object Storage REST API, which enables programmatic management of X10000 object storage resources.

I'll demonstrate how to:

* Create S3 buckets with data protection features.
* Configure access policies to control access to object storage resources.
* Create IAM users for accessing X10000 S3 buckets.
* Retrieve performance metrics for monitoring X10000 object storage.

By using the Postman environment configured in Part 1 of this blog series, I can explore and validate these operations without writing code, providing a practical foundation for future automation.

Before proceeding, complete the Postman configuration described in Part 1.

I'll reuse the existing GreenLake API for Data Services collection, authentication settings, and environment variables to explore the Object Storage REST API.

This avoids repeating the authentication setup and allows us to focus on practical X10000 object storage operations.

### Deploying Object service REST API

To explore the HPE Alletra Storage MP X10000 Object Service REST API using Postman, I'll import its OpenAPI specification into the existing collection configured in [Make your first X10000 GreenLake API Call in minutes with Postman Part 1 | HPE Developer Portal ](https://developer.hpe.com/blog/make-your-first-x10000-api-call-in-minutes-with-postman-and-hpe-greenlake-part-1/)

Follow these steps:

1. **Download the API specification**: Navigate to the [API spec for object storage API](https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public/openapi/object-storage-latest/v1/object-storage-api) and download the OpenAPI specification in JSON format.
2. **Import the API into Postman**: Open Postman, select Import, and load the downloaded JSON file. Postman will generate a collection containing the available Object Service REST API operations.
3. **Move the Object Service API folder**: In the COLLECTIONS panel, locate the newly imported collection. Expand it, then left-click and drag the Object Service folder into the existing GreenLake API for Data Services collection configured in Part 1 as shown in **Figure 1**.

Once imported, the Object Service API requests can reuse the existing OAuth 2.0 authentication configuration and environment variables, provided their authorization settings are configured to inherit from the parent collection.

With the Object Service REST API configured, I'm ready to explore bucket creation, access policies, IAM user management, and performance monitoring.

![Import object store API for X10000](/img/import-and-migrate-object-store-collection.png "Figure 1. Setup of the postman collection for X10000 object store API")

**Figure 1.** Setup of the Postman collection for X10000 object storage API

Required Permissions for object service is documented in developer.greenlake.hpe.com: <https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public#required-permissions>

### Configuring Additional REST API Requests for Asynchronous Operations (POST/PUT/PATCH/DELETE)

Some HPE GreenLake REST API operations, such as POST, PUT, PATCH, and DELETE, will execute asynchronously. Instead of waiting for the operation to complete, the API returns a Task ID, which can be used to track the operation's progress and determine whether it completed successfully.

To monitor these operations, I'll configure two additional REST API requests in Postman:

1. **`GET /api/v1/tasks`**: Retrieve a list of tasks and filter the results using a specific Task ID.
2. **`GET /api/v1/tasks/:id`**: Retrieve the execution status and details of a specific task.

**NOTE:** These REST API requests are currently added manually as a workaround. I'll update this blog post once the corresponding OpenAPI JSON specification becomes available, allowing these requests to be imported into Postman as easily as the Object Service REST API.

#### Step 1: Configure Additional Environment Variables

In Postman, open the DSCC API environment associated with the GreenLake API for Data Services collection.

Add the following variables:

| **Variables**  | **Value**                            | **Description**                                                   |
| -------------- | ------------------------------------ | ----------------------------------------------------------------- |
| `oldUrl`       | `https://us1.data.greenlake.hpe.com` | Base URL for the task management REST API                         |
| `taskId`       | Leave empty initially                | Stores the Task ID returned by an asynchronous REST API operation |

**IMPORTANT:** Verify that the `oldUrl` endpoint is reachable from your Postman desktop using the connectivity validation techniques described in Part 1 of this blog series.

![key and values](/img/key-values-required-for-object-store.png "Figure 2. The key and values required to support GET tasks")

**Figure 2.** Key and values required to support GET tasks REST API.

#### Step 2: Create the Common API Folder

The `taskId` variable will be populated with the Task ID returned by subsequent REST API operations.

In the Postman **COLLECTIONS** panel:

1. Expand the **A HPE GreenLake API for Data Services** collection.
2. Create a new folder named **common**.
3. Configure the folder to inherit the OAuth 2.0 authorization settings from the parent.
4. Under the **common folder**, create another folder named **`{Id}`**.

These folders will organize the task management API requests while reusing the existing GreenLake authentication configuration.

#### Step 3: Configure the Generic Task Query

Under the common folder, create a new HTTP request with the following configuration:

* **Request name:** `Get Tasks`
* **Method:** `GET`
* **Request URL:** `{{oldUrl}}/api/v1/tasks`

In the Params tab, add the following query parameters:

| **Key**  | **Value**                   | **Description***                       |
| -------- | --------------------------- | -------------------------------------- |
| `offset` | `0`                         | Starting position for retrieving tasks |
| `limit`  | `100`                       | Maximum number of tasks to retrieve    |
| `filter` | `rootTask.id eq {{taskId}}` | Filter tasks using the Task ID         |

The offset and limit values are examples and can be adjusted as needed.

This request allows you to retrieve task information and filter the results to identify operations associated with a particular Task ID.

![Get task general](/img/general-get-tasks.png "Figure 3. The general task request")

**Figure 3.** General Task Request

#### Step 4: Configure the Task Query by ID

Under the {Id} folder, create another HTTP request.

* **Request name:** `Get Task by ID`
* **Method:** `GET`
* **Request URL:** `{{oldUrl}}/api/v1/tasks/:id`

In the Params tab, configure the following path variable:

| **Key** | **Value**    | **Description**                                         |
| ------- | ------------ | ------------------------------------------------------- |
| `id`    | `{{taskId}}` | Task ID returned by the asynchronous REST API Operation |

Postman will substitute the {{taskId}} environment variable when executing the request.

This API request retrieves information about the specified task, allowing you to determine its execution status.

![Get task Id specific](/img/get-task-with-id.png "Figure 4. The specific task request")

**Figure 4.** Specific Task Request

### Step 5: Monitor Asynchronous REST API Operations

Once these requests are configured, you can monitor asynchronous operations using the following workflow:

1. **Execute the REST API operation:** Submit a `POST, PUT, PATCH, or DELETE` request that supports asynchronous execution.
2. **Capture the Task ID:** Retrieve the Task ID from the API response.
3. **Update the environment variable:** Copy the returned Task ID into the taskId variable in the DSCC API environment.
4. **Query the task status:** Execute the Get Task by ID request.
5. **Verify completion:** Examine the task status and any returned error information to determine whether the operation completed successfully.
6. **Repeat if necessary:** If the task is still running, repeat the GET request until the task reaches a final state.

**IMPORTANT:** A successful HTTP response to an asynchronous request does not necessarily mean the requested operation has completed. Always verify the final task status before proceeding with dependent operations.

With these additional REST API requests configured, Postman can be used to submit asynchronous X10000 management operations and monitor their execution.

## Now I are ready to use GreenLake object storage API

### CASE1: Create a Bucket and Configure the Required Policy

To create a new bucket on the HPE Alletra Storage MP X10000, use the following POST REST API request: 

```json
POST {{baseUrl}}/object-storage/v1/devtype7-storage-systems/:systemId/buckets
```

Where: 

* `{{baseUrl}}`: The GreenLake regional API end-point, set to `https://us-west.api.greenlake.hpe.com` for this exercise.
* `:systemId`: The serial number for the X10000 storage system.

The request body uses JSON to define the bucket's configuration, including compression, capacity quotas, object locking, versioning, and event notifications.

Figure 10 illustrates the JSON request body used to create a bucket with the required settings. The following table summarizes the key configuration parameters and their purposes.

| **Key**                   | **Value**                                | **Description**                                                                                          |
| ------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `bucketTags`              | `key/value pairs`                        | Assigns metadata tags to the bucket for identification and organization                                  |
| `Compression`             | `Enabled/Disabled`                       | Enables or disables data compression for the bucket                                                      |
| `spaceQuota`              | `quotaLimitWarningBytes/quotaLimitBytes` | Defines the capacity warning threshold and hard quota limit in bytes.                                    |
| `name`                    | `Bucket name`                            | Specifies the name of the new bucket, following the supported bucket naming rules.                       |
| `notification service`    | `Kafka event registration`               | Configures event notifications through a Kafka endpoint to support X10000 data intelligence integration. |
| `objectLockConfiguration` | `Object lock setting`                    | Configures Object Lock, including the default retention mode and retention period.                       |
| `versioning`              | `Enabled/Disabled`                       | Controls object versioning, which is also required when using Object Lock.                               |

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
  "name": "rrd-bucket-1",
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

By including these parameters in the JSON request body for `POST`, administrators can create a bucket and apply its required configuration in a single API request, rather than configuring each feature individually after bucket creation.

**Note:** The table describes the intended configuration options. Use the exact JSON property names, accepted values, and supported combinations from the X10000 API schema when constructing the request.

![Create API ](/img/post-body-for-create-bucket-api.png "Figure 5. Body for the POST API to generate a bucket")

**Figure 5.** Body for the POST API to generate a bucket

![Select X10K for bucket creation](/img/using-post-create-bucket-on-x10000.png "Figure 6. Select the array where a bucket will be generated")

**Figure 6.** Select the array where a bucket will be generated.

#### Step 1: Verify Bucket Creation

The bucket creation operation uses the POST method. When the request is accepted for asynchronous processing, the API returns `HTTP 202 Accepted`.

The response body includes a taskUrl referencing the Task ID, with an initial status of SUBMITTED.

![Select X10K for bucket creation](/img/response-from-create-bucket.png "Figure 7. Response from create bucket API")

**Figure 7.** Response from create bucket API

To verify whether bucket creation completed successfully:

1. Retrieve the Task ID from the POST response.
2. Update the `{{taskId}}` variable in the Postman DSCC API environment.
3. Execute the GET Task by ID REST API request configured earlier.
4. Examine the task status to confirm that bucket creation completed successfully.

![X10K tasks for bucket creation](/img/asynch-result-from-create-bucket-task-id.png "Figure 8. Display the task result")

**Figure 8.** Display the final completion from tasks of create bucket REST API.

#### Step 2: Retrieve the Newly Created Bucket ID

After confirming successful bucket creation, retrieve the Bucket ID, which is required for subsequent REST API operations.

In Postman, execute the following request:

**Method:** `GET`

**Request URL:** `{{baseUrl}}/object-storage/v1/devtype7-storage-systems/:systemId/buckets`

1. In the Params tab, configure the following query parameters:

| **Key** | **Value**                | **Description**                                      |
| ------- | ------------------------ | ---------------------------------------------------- |
| select  | `id,name`                | Returns the bucket ID and name                       |
| filter  | `name eq "rrd-bucket-1"` | Filters the results to the bucket named rrd-bucket-1 |

2. Ensure that `:systemId` is populated with the appropriate X10000 system ID.
3. Click \`Send\` to execute the request.
4. The response body will contain the matching bucket information, including its \`Bucket ID\`.

Save this Bucket ID for subsequent REST API operations, such as managing bucket configurations and access policies.

![Obtain the bucket ID ](/img/find-bucket-id-from-name-of-bucket.png "Figure 9. Obtain the bucket ID based on the name of the bucket")

**Figure 9.** Obtain the bucket Id from the a bucket name.

### CASE 2: Create access policy for X10000 buckets

HPE Alletra Storage MP X10000 supports access policies that control which S3 resources users can access and what operations they can perform.

In this example, I'll create a read-only access policy named read-from-bucket-a that allows users to list available S3 buckets while restricting bucket and object read operations to a specific bucket named bucket-a.

1. **S3 service-level permissions:** Allow users to list available S3 buckets using s3:ListAllMyBuckets.
2. **Bucket-level permissions:** Allow users to perform specified read and list operations on bucket-a and its objects.

The access policy defines permissions at two levels:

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

#### Important X10000 Access Policy Syntax Requirements

When creating access policies for X10000, pay attention to the following differences from standard AWS IAM policy JSON syntax.

1. JSON Property Names Must Be Lowercase

      For example:

   * Correct: `name, statement, effect, action, resource`
   * Incorrect: `Name, Statement, Effect, Action, Resource`

   This differs from standard AWS IAM policies, which typically use capitalized property names.
2. Effect Values Must Be Uppercase

     For example:

   * `"effect": "ALLOW"`
   * Use `ALLOW` or `DENY` rather than `Allow` or `Deny`.
3. Bucket Resource Specification Includes Its Objects

    For example:

   * `"resource": [
     "arn:aws:s3:::bucket-a/"
     ]`

    In the X10000 policy behavior described here, this resource specification represents access to:

```
     arn:aws:s3:::bucket-a/
     arn:aws:s3:::bucket-a/*
```

This simplifies policy configuration by avoiding the need to explicitly list separate bucket and object resource patterns.

**Important:** This resource interpretation is specific to the X10000 policy behavior described here. Standard AWS IAM policies distinguish bucket-level and object-level resource ARNs. Validate this X10000 behavior against the installed software version and supported API schema.

![Body json for access policy](/img/create-access-policy-body-json.png "Figure 10. Create body json for access policy")

**Figure 10.** Body json used for access policy creation

#### Understanding the Resulting Permissions

With this policy assigned, the user receives the following permissions:

* **List S3 buckets:** The s3:ListAllMyBuckets permission allows the user to request a list of buckets. This is broader than access to `bucket-a` alone.
* **Read bucket information:** Retrieve supported bucket metadata, including location, tagging, versioning, and Object Lock configuration.
* **List objects:** Browse objects and object versions within bucket-a.
* **Read objects:** Retrieve objects, object versions, and supported object metadata from bucket-a.
* **No write or delete permissions:** The policy does not explicitly grant permissions to upload, modify, or delete objects.

Note: This example is intended to restrict bucket and object read operations to bucket-a. If the requirement is to prevent users from discovering other bucket names, consider removing s3:ListAllMyBuckets and validating the resulting behavior.

The policy also includes s3:ListMultipartUploadParts, which is a multipart-upload inspection permission rather than a general object-read permission.

![Body json for access policy](/img/response-for-access-policy-creation-202-accepted.png "Figure 11. The ID for X10000")

**Figure 11.** The system Id for X10000 for access policy creation

Once created, this access policy can be associated with the appropriate IAM user or group to control access to X10000 S3 resources. The response indicated that this access policy creation was accepted, please use the GET tasks for given {{TaskId}}.

### CASE 3: Create IAM S3 user for X10000 S3 access

One of the initial steps in managing the object storage lifecycle for HPE Alletra Storage MP X10000 is creating S3 user credentials that allow applications and users to access their assigned S3 buckets.

HPE GreenLake Object Storage Service provides this capability through its REST API, enabling administrators to create and manage S3 IAM users programmatically.

Using the POST REST API operation, administrators can automate the creation of multiple S3 users and configure their access to designated buckets through the appropriate access policies.

This capability is particularly useful for Managed Service Providers (MSPs) managing multiple tenants, applications, or customers, where each requires separate S3 credentials and controlled access to specific storage resources.

![Body json for access policy](/img/create-user-for-x10k-object-store.png "Figure X. Create body json for access policy")

**Figure 12.** Creating S3 IAM user and obtaining the secret Key

After creating an S3 IAM user, the REST API returns its associated secretKey in the JSON response body. This enables automated provisioning workflows to capture the credential and securely transfer it to a secrets management platform for use by authorized applications.

#### CASE 4: Retrieve performance metrics for X10000

Creating and managing S3 buckets is only part of operating an object storage environment. Administrators also need visibility into how applications interact with their buckets, how frequently objects are accessed, and how much data is transferred.

GreenLake REST APIs provide access to historical bucket performance metrics, enabling administrators to retrieve this information programmatically without navigating through the graphical management interface.

In this final example, I'll use Postman to retrieve historical performance information for 
an S3 bucket on HPE Alletra Storage MP X10000.

As shown in the figure Y, the Object Storage API includes a GET performance-history request that retrieves historical performance metrics for a selected S3 bucket.

Follow these steps:
1. In Postman, expand the object-storage collection and navigate to v1 → devtype7-storage-systems → {systemId} → buckets → {bucketId} → performance-history.
2. Select the GET request to retrieve bucket performance history.
3. Under Path Variables, specify the following values:
   * `systemId`: Use the previously configured `{{X10KId}}` environment variable.
   * `bucketId`: Use the previously configured `{{BucketId}}` environment variable.
4. Under Params, configure the performance history query:
   * `range:` Specify the start and end times for the historical data.
   
     Using the epoch time converter, determine the range of the window of time that you will need to analyze. This example use time windows between:
     * Friday, December 18, 2026 at 9:42:00 PM
     * Friday, December 18, 2026 at 10:42:00 PM

   * `time-interval-min:` Enter 60 to retrieve performance measurements at hourly intervals.
5. Click Send to execute the API request.

A successful request returns HTTP 200 OK, with performance information presented in JSON format.

![Body json for access policy](/img/bucket-performance-history.png "Figure X. Create body json for access policy")

**Figure 13.** Historical performance metrics for S3 API

The JSON response includes three categories of historical performance metrics:
1. **`S3 Requests (s3Requests)`**: Provides information about S3 operations, including `PUT, GET, LIST, DELETE, HEAD, and multipart uploads`. These metrics help administrators understand how applications access and interact with stored objects.
2. **`Service Time (serviceTime)`**: Provides service-time measurements for S3 operations, helping administrators examine request processing behavior and investigate changes in workload performance.
3. **`Bandwidth (bandwidth)`**: Reports read and write bandwidth, providing visibility into data transfer activity during the selected period.

Each metric includes timestamps that allow administrators to examine how storage activity changes over time.

By accessing these metrics programmatically, administrators can integrate object storage performance information into external monitoring systems, build custom dashboards, and automate performance reporting across multiple X10000 systems.

## Conclusion

Throughout this second of three-part blog series, I've demonstrated how Postman simplifies working with HPE GreenLake REST APIs without requiring extensive programming experience.

In **Part 1**, I established authentication using OAuth 2.0 client credentials, configured Postman environments, and imported API specifications to prepare our API collection.

In **Part 2**, I extended those capabilities to explore HPE Alletra Storage MP X10000 Object Storage APIs, demonstrating how to:

* Create and configure S3 buckets with storage protection settings.
* Manage bucket access policies to control access to stored objects.
* Create and manage S3 IAM users for application access.
* Retrieve historical bucket performance metrics to monitor storage activity and investigate performance trends.

These examples demonstrate how HPE GreenLake APIs provide a consistent, programmatic 
interface for managing object storage resources.

For managed service providers operating multiple X10000 systems, these capabilities can help automate repetitive administrative tasks, improve operational consistency, and integrate storage management into existing automation and monitoring workflows.
And I've only scratched the surface of what HPE GreenLake REST APIs can do.

In future articles, I'll explore additional APIs for monitoring storage capacity, managing storage resources, and extending automation across HPE infrastructure services.
