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
