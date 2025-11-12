import express from "express";
import cors from "cors";
import { queue } from "./lib/bullmq/messagingQueue.js";
import { upload } from "./lib/multer-storage.js";
import { GoogleGenAI } from "@google/genai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { QdrantClient } from "@qdrant/js-client-rest";
import { TaskType } from "@google/generative-ai";
import { searchTextController } from "./serverControllers/SearchTextController.js";
import { uploadFileController } from "./serverControllers/UploadFileController.js";
import { getFileContentController } from "./serverControllers/GetFileContentController.js";

const app = express();
const port = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.post("/upload-file", upload.array("files"), uploadFileController);

app.post("/search-text", searchTextController);

app.get("/get-file-content",getFileContentController );

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
