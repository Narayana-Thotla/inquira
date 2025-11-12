import * as fs from "fs";
import * as path from "path";
import dotenv from "dotenv";

dotenv.config();

export const getFileContentController = async (req, res) => {

  const filePath = req.query.path;
// console.log("Received file path:", filePath);
  if (!filePath) {
    return res.status(400).json({ error: "File path is required" });
  }

  console.log("Requested file path:", filePath);

//   const fullPath = path.join(process.cwd(), filePath);
  const fullPath = path.join('uploads', filePath);

  console.log("Full path to file:", fullPath);

  try {
    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: "File not found" });
    }

    const content = fs.readFileSync(fullPath, "utf-8");
    return res.status(200).json({ content });
  } catch (error) {
    console.error("Error reading file:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};
