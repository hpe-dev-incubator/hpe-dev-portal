---
title: "Building a compact enterprise RAG platform with a single HPE ProLiant
  DL320 Gen11 "
date: 2026-12-07T14:53:00.000Z
author: Alok Daipuria
authorimage: /img/alokdaipuria.png
disable: false
tags:
  - HPE ProLiant
  - AI
  - RAG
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

<mark>Provide a self-contained RAG platform with clear workload isolation, predictable
performance, and a scale-out path, while recognizing that a single physical
server is not highly available. </mark>

</p>

# High-level solution architecture

![Figure 1: High-level RAG component deployment ](/img/alok-rag1.png "Figure 1: High-level RAG component deployment ")

The NVIDIA RAG Blueprint supports document ingestion, embeddings, dense and sparse retrieval,
reranking, response generation, metadata filtering, and optional multimodal processing. In this compact design, Elasticsearch provides vector and hybrid search, while SeaweedFS supplies S3-compatible object storage for source documents and extracted artifacts.

# Infrastructure-aligned component deployment

![Figure 2: Infrastructure components](/img/alokrag2.png "Figure 2: Infrastructure components")

# RAG workflow

## Document ingestion

* Enterprise documents are uploaded or synchronized to object storage.
* The ingestor extracts text and metadata, then divides content into searchable chunks.
* The embedding NIM on GPU 2 converts chunks into vector representations.
* Elasticsearch stores vectors, text, metadata, and source references for hybrid retrieval.

## Question answering

* The user submits a question through the secured RAG UI or API.
* The embedding service generates a vector representation of the query.
* Elasticsearch performs dense and sparse hybrid search and returns the top candidate chunks.
* The reranker on GPU 2 re-scores candidates and selects the best context.
* The RAG server constructs a grounded prompt and invokes the LLM NIM on GPU 1.
* The application returns a synthesized response with source citations.

**Retrieval pattern:**

<p>

<mark>Retrieve 20–50 candidates, rerank them, and pass the best 5–10 chunks to the LLM. Final values should be tuned through evaluation against representative business questions.</mark>

</p>

# Concise sizing summary

![Figure 3: Sizing summary](/img/alokrag3.png "Figure 3: Sizing summary")

**Important:** 
`Two L40S GPUs provide 96 GB of aggregate GPU memory, but not one contiguous 96 GB
memory pool. A model must explicitly support multi-GPU execution to span both
devices.`

# Deployment prerequisites

## Hardware and Platform

* DL320 GPU configuration validated for two L40S GPUs, including power supplies, risers, cables, cooling, and supported firmware.
* Ubuntu Server 22.04 LTS installed and patched.
* Adequate enterprise NVMe capacity for model cache, indices, objects, images, logs, and temporary data.
* Static IP addressing, DNS, NTP, and 10/25 GbE connectivity.
* Redundant power and off-server backup destination.

## NVIDIA and Kubernetes

* Supported NVIDIA data-center driver and container runtime integration.
* K3s, kubectl, and Helm installed and healthy.
* NVIDIA GPU Operator or validated device-plugin configuration.
* Both GPUs visible as allocatable Kubernetes resources.
* Persistent StorageClass, ingress controller, TLS certificates, and registry credentials configured.
* NGC/model access and model-specific license acceptance completed.

## Data and Application Services

* Elasticsearch cluster reports green health before RAG ingestion begins.
* SeaweedFS or external S3 endpoint passes object create, read, and delete tests.
* Persistent model cache is mounted outside ephemeral container storage.
* LLM, embedding, and reranker endpoints pass health and sample inference tests.
* RAG UI, RAG server, and ingestor can resolve and reach all internal service endpoints.

# Production considerations

The two-GPU design provides strong service isolation, but the platform remains a single physical failure domain. A server outage, local storage failure, GPU failure, or maintenance event can interrupt the complete service. Protect the deployment with off-server backups, Elasticsearch snapshots, replicated source documents, Git-managed Helm values, HPE iLO monitoring, and documented rebuild procedures.

For business-critical production, The next scale-out step should add at least one Kubernetes compute node and resilient external or replicated storage. The logical RAG workflow can remain unchanged while compute, storage, and inference services are distributed across additional infrastructure.

**Recommended baseline:** 

<p>

<mark>1 × HPE ProLiant DL320 Gen11, 24–32 CPU cores, 512 GB RAM, 2 × NVIDIA L40S, 4 TB enterprise NVMe, K3s, a compact LLM NIM, NVIDIA embedding and reranker NIMs, Elasticsearch, and SeaweedFS provides a balanced compact enterprise RAG platform.</mark>

</p>


# Conclusion

A single HPE ProLiant DL320 Gen11 with two NVIDIA L40S GPUs can host a capable Kubernetes-based NVIDIA RAG Blueprint environment when workloads are placed deliberately. GPU 1 handles LLM generation, GPU 2 handles embeddings and reranking, and the server CPU, memory, and NVMe resources support Kubernetes, ingestion, Elasticsearch, object storage, and monitoring.

The architecture supports proof-of-value projects, departmental knowledge assistants, and controlled production workloads. Its greatest advantage is a clean growth path: when concurrency, model complexity, corpus size, multimodal workloads, or availability requirements increase, additional nodes and resilient storage can be introduced without redesigning the core RAG workflow.

Please keep coming back to the [HPE Developer Community blog](https://developer.hpe.com/blog/) to learn more about AI and get more insights on how you can use it in your everyday operations.

# References

·       [NVIDIA RAG Blueprint Documentation](https://docs.nvidia.com/rag/latest/)

·      
[NVIDIA
RAG Blueprint Overview](https://build.nvidia.com/nvidia/build-a-rag-pipeline)

·      
[NVIDIA RAG Blueprint GitHub](https://github.com/NVIDIA-AI-Blueprints/rag)

·       [HPE ProLiant DL320 Gen11](https://www.hpe.com/us/en/products/compute/proliant/dl320-gen11.html)
