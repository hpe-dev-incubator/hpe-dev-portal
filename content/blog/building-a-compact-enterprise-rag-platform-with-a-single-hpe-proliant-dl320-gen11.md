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
