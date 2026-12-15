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

Automating X10000 Object Service

We'll demonstrate how to:
* Create IAM user for X10000 S3 buckets
* Configure Access Policy
* Get performance charts for X10000

Following the 1st part of this blog series (link) you have discovered the effortless way to explore, and exercise GreenLake REST API for X10000. This quick validation opens up opportunity for developing automation for use cases that involve X10000 prior to development of the plugin or the code. 



Required Permissions for object service is documented in developer.greenlake.hpe.com: https://developer.greenlake.hpe.com/docs/greenlake/services/object-storage/public#required-permissions
