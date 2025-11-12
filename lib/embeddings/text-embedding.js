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
import { addDoc } from "./addDoc.js";
import { formDoc } from "./formDoc.js";
import { QdrantClient } from "@qdrant/js-client-rest";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";
import { QdrantVectorStore } from "@langchain/qdrant";

dotenv.config();

const client = new QdrantClient({ url: "http://localhost:6333" });
const supportedExtensions = [
  ".txt",
  ".js",
  ".ts",
  ".jsx",
  ".json",
  ".pdf",
  ".docx",
  ".html",
  ".css",
  ".jsx",
  ".tsx",
  ".md",
  ".yaml",
  ".yml",
  ".config",
  ".gitigore",
  ".lock",
];

// 1. Load files from a directory
async function loadDocumentsFromDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);
  // console.log("Files in directory:", files);
  const documents = [];

  for (const file of files) {
    const ext = path.extname(file);
    const fullPath = path.join(dirPath, file);
    console.log(" file fullpath:", fullPath);

    if (!supportedExtensions.includes(ext)) continue;
    if (ext === ".pdf") {
      console.log("PDF file detected:");

      //   const dataBuffer = fs.readFileSync(fullPath);
      //   const pdfData = await pdfParse(dataBuffer);
      //   documents.push(
      //     new Document({ pageContent: pdfData.text, metadata: { source: file } })
      //   );
    } else if (ext === ".docx") {
      const loader = new DocxLoader(fullPath);
      const docs = await loader.load();
      documents.push(...docs);
    } else {
      const loader = new TextLoader(fullPath);
      const docs = await loader.load();
      // console.log("docs:", docs);
      documents.push(...docs);
    }
  }

  return documents;
}

// async function embedAndStore(file, index) {
//   const splitter = new RecursiveCharacterTextSplitter({
//     chunkSize: 1000,
//     chunkOverlap: 200,
//   });

//   const splitDocs = await splitter.splitDocuments([
//     {
//       pageContent: file.fileData,
//       metadata: { source: file.relativePath,fileName:file.fileName},
//     },
//   ]);

//   //const splitDocs = await splitter.createDocuments([content], [{ id: "doc-1" }]); //shortcut for the above 2 lines

//   const embeddings = new GoogleGenerativeAIEmbeddings({
//     model: "text-embedding-004",
//     taskType: "RETRIEVAL_DOCUMENT",
//     title: file.fileName,
//     apiKey: "AIzaSyDHlIheuFr5U3JW2hZKXcOGvK0575I9DT8",
//   });

//   await QdrantVectorStore.fromDocuments(splitDocs, embeddings, {
//     client, // your Qdrant client
//     collectionName: "collection_memoryStorage",
//   });

//   console.log("✅ Embedded and stored in vector DB!");
// }

// 2. Split & embed
export async function processDocuments(data) {
  // const {fileData} = data
  // const fileContent =fileData[1].buffer?.toString("utf-8");

  console.log("filedata buffer relativepath:", data.files[0].relativePath);
  const rootFolderName = data.files[0].relativePath.split("/")[0];
  const collectionName =data.collectionName
console.log("collectionName inside processdocuments text-embedding:", collectionName);
  // const folderPath = "C:\\Users\\T.Lakshmi Narayana\\Desktop\\inquira\\uploads";
  // console.log("folder path:", folderPath);
  // const docs = await loadDocumentsFromDirectory("./uploads");
  // const docs = await loadDocumentsFromDirectory(folderPath);

  //-------------- IMP----------------------------------------------
  // data.files.map(async (file, index) => {
  //   const doneEmbed = await embedAndStore(file, index);
  //   // console.log("done embedding of currfile :", doneEmbed);
  // });
  //------------- -OR--------------------------------------------------

  let collectionExists = false;
  try {
    await client.getCollection(`${collectionName}`); // Check if collection exists
    collectionExists = true;
  } catch (err) {
    if (err.status === 404) {
      collectionExists = false;
    } else {
      throw err; // Unexpected error
    }
  }

  for (const [index, file] of data.files.entries()) {
    if (!collectionExists) {
      await formDoc(file, index, collectionName); // Pass user email to formDoc
    } else {
      await addDoc(file, index, collectionName); // Pass user email to addDoc
    }
    // await embedAndStore(file, index);
  }
  //--------------OR---------------------------------------------------
  // await Promise.all(data.files.map((file, index) => embedAndStore(file, index)));

  //--------------------------------------------------------------------

  // const splitter = new RecursiveCharacterTextSplitter({
  //   chunkSize: 1000,
  //   chunkOverlap: 200,
  // });

  // const splitDocs = await splitter.splitDocuments(docs);
  // console.log("splitDocs:", splitDocs);

  // const embeddings = new GoogleGenerativeAIEmbeddings({
  //   model: "text-embedding-004", // 768 dimensions
  //   taskType: TaskType.RETRIEVAL_DOCUMENT,
  //   title: "Document title",
  //   apiKey: "AIzaSyDHlIheuFr5U3JW2hZKXcOGvK0575I9DT8",
  // });

  // console.log("embeddings:", embeddings);
  // const vectorStore = await FaissStore.fromDocuments(splitDocs, embeddings);
  // const store = await client.createCollection("my_collection_inquira", {
  //   vectors: { size: 768, distance: "Dot" },
  // });
  // console.log("store:", store);

  // --------------- from here not working ----------------

  // const vectorStore = await QdrantVectorStore.fromDocuments(
  //   splitDocs,
  //   embeddings,
  //   {
  //     // url: process.env.QDRANT_URL,
  //     client: client,
  //     collectionName: "my_collection_inquira",
  //   }
  // );

  //   await vectorStore.save("./faiss_index"); // Save embeddings locally
  // console.log("✅ Embeddings generated and saved!", vectorStore);
  console.log("✅ Embeddings generated and saved and working fine!");
}

// processDocuments();

// const retriever = vectorStore.asRetriever(1);

// Retrieve the most similar text
// const retrievedDocuments = await retriever.invoke("What is LangChain?");
// console.log("Retrieved documents:", retrievedDocuments[0].pageContent);
