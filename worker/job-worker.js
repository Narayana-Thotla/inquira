import { Worker } from "bullmq";
import * as fs from "fs";
import * as path from "path";
import {processDocuments}  from "../lib/embeddings/text-embedding.js";

const worker = new Worker(
  "myQueue",
  async (job) => {
    // console.log("Processing job:", job.data);

   await processDocuments(job.data);
  },
  { concurrency: 100, connection: { host: "localhost", port: "6379" } }
);

//----------------------------------------------------------------------

// const worker = new Worker(
//   "fileUploader",
//   async (job) => {
//     console.log("Processing job:", job.data);

//   //  await processDocuments();
  
//   },
//   { concurrency: 100, connection: { host: "localhost", port: "6379" } }
// );




worker.on("active", job => console.log(`👷 Job ${job.id} is being processed`));
worker.on("completed", job => console.log(`✅ Job ${job.id} done`));
worker.on("failed", (job, err) => console.log(`❌ Job ${job.id} failed`, err));