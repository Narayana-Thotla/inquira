import { GoogleGenAI } from "@google/genai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { QdrantClient } from "@qdrant/js-client-rest";
import { TaskType } from "@google/generative-ai";

export const searchTextController = async (req, res) => {
  const { inputText ,collectionName} = req.body;
  // const collectionName = `${userEmail.split("@")[0]}`;
  // console.log("inputText:", inputText,collectionName);

  const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "text-embedding-004",
    taskType: TaskType.RETRIEVAL_QUERY,
    apiKey: "AIzaSyDHlIheuFr5U3JW2hZKXcOGvK0575I9DT8",
  });

  const queryEmbedding = await embeddings.embedQuery(inputText); // 🔹 gives you a 768-dim float array

  const client = new QdrantClient({
    url: process.env.QDRANT_URL,
  });
  // console.log("queryEmbedding:", queryEmbedding,client);

  const collectionExist = await client.getCollection(collectionName);
  if (!collectionExist) {
    // Handle fallback: maybe return error or initialize
    return res.status(404).json({ message: "Collection does not exist." });
  }

  const searchResults = await client.search(`${collectionName}`, {  // replace with your collection name
    vector: queryEmbedding,
    limit: 1, // top 5 matches
  });
  console.log("searchResults:", searchResults[0].payload.metadata);
  const contextText = searchResults
    .map((doc) => {
      const content = doc.payload?.content || ""; // optional chaining to be safe
      // const metadataText = doc.payload?.metadata?.source || "No source info"; // optional chaining to be safe
      const metadataText = doc.payload?.metadata?.source || "No source info"; // optional chaining to be safe
      console.log("doc payload content metadatatext:", doc.payload.metadata.source);

      // const relativePath =
      //   metadataText.split(/uploads[\\/]/)[1]?.replace(/\\/g, "/") ||
      //   "No source info";
      // content = `\n\nSource: ${doc.payload?.metadata}`; // appending source info
      // console.log("doc:", content);
      // return content;
      // return `Source Info: ${relativePath}:\n${content}\n\n-------end of source-------`;
      return `Source Info: ${metadataText}:\n${content}\n\n-------end of source-------`;
    })
    .join("\n\n");
  console.log("contextText:::::", contextText);

  const prompt = `
You are an intelligent assistant named inquira that help us with various things like explaining the context/file or code ,so we understand. Answer the question based on the context provided.

Context:
${contextText}

Question:
${inputText}

Answer:
`;

  const ai = new GoogleGenAI({
    apiKey: "AIzaSyDHlIheuFr5U3JW2hZKXcOGvK0575I9DT8",
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
  });
  console.log("response text from gemini::::", response.text);

  // const genAI = new GoogleGenerativeAI(
  //   "AIzaSyDHlIheuFr5U3JW2hZKXcOGvK0575I9DT8"
  // );
  // const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  // const result = await model.generateContent([
  //   { role: "user", parts: [{ text: prompt }] },
  // ]);
  // const response = await result.response.text();
  // console.log("response:", response);

  // console.log("search results:", searchResults);
  res.status(200).json({ message: "Search results", data: response.text });
};
