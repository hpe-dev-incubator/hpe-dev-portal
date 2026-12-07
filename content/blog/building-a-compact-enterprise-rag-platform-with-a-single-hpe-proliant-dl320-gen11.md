---
title: "Building a compact enterprise RAG platform with a single HPE ProLiant
  DL320 Gen11 "
date: 2026-12-07T14:53:00.000Z
author: Alok Daipuria
authorimage: /img/alokdaipuria.png
disable: false
---
A compact enterprise RAG platform does not necessarily
require a large GPU cluster. A single HPE ProLiant DL320 Gen11 equipped with
two NVIDIA L40S GPUs can provide a strong foundation for RAG development,
departmental knowledge assistants, proof-of-value programs, and controlled
production workloads.

The architecture combines Kubernetes orchestration, NVIDIA
RAG Blueprint, NVIDIA NIM microservices, Elasticsearch, and S3-compatible
object storage. GPU-intensive generation and retrieval inference are separated
across the two L40S GPUs, while CPU, memory, and NVMe resources host ingestion,
retrieval, storage, and operational services.

**Design objective:**

<p>

<mark>  

<!Provide a self-contained RAG platform with clear workload isolation, predictable
performance, and a scale-out path, while recognizing that a single physical
server is not highly available. >

</mark>

</p>
