// loadFilesAndEmbed.js
import * as fs from "fs";
import * as path from "path";
import dotenv from "dotenv";
// import { OpenAIEmbeddings } from "@langchain/openai";
// import { FaissStore } from "@langchain/community/vectorstores/faiss";//
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

// import pdfParse from "pdf-parse";
import { Document } from "@langchain/core/documents";
import { TextLoader } from "langchain/document_loaders/fs/text";
import { DocxLoader } from "@langchain/community/document_loaders/fs/docx";
import { QdrantClient } from "@qdrant/js-client-rest";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";
import { QdrantVectorStore } from "@langchain/qdrant";


const client = new QdrantClient({ url: "http://localhost:6333" });
export async function addDoc(file, index, collectionName) {
  console.log('collectionName in addDoc:', collectionName);
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });

  const splitDocs = await splitter.splitDocuments([
    {
      pageContent: file.fileData,
      metadata: { source: file.relativePath,fileName:file.fileName},
    },
  ]);

  //const splitDocs = await splitter.createDocuments([content], [{ id: "doc-1" }]); //shortcut for the above 2 lines

  const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "text-embedding-004",
    taskType: "RETRIEVAL_DOCUMENT",
    title: file.fileName,
    apiKey: "AIzaSyDHlIheuFr5U3JW2hZKXcOGvK0575I9DT8",
  });

  await QdrantVectorStore.addDocuments(splitDocs, embeddings, {
    client, // your Qdrant client
    collectionName: `${collectionName}`, // Use user email and root folder name as collection name
  });

  console.log("✅ Embedded and stored in vector DB!");
}