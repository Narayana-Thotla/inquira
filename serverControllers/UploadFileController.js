import { queue } from "./../lib/bullmq/messagingQueue.js";

// export const uploadFileController = async (req, res) => {
//   const queueData = await queue.add("myQueue", {
//     files: req.files.map((file) => ({
//       file:file,
//       path: file.path,
//       // relativepath:file.,
//       originalname: file.originalname,
//       mimetype: file.mimetype,
//     })),
//     // userId: req.body.userId,
//     // fileName: req.body.fileName,
//     // fileType: req.body.fileType,
//   });
//   console.log("queue data added to queue :", req.files);
//   console.log("queue data added to queue :", queueData.name,queueData.data );
//   res.status(200).json({ message: "Files uploaded successfully" });
// };

//---------------------------------------------------------------------------------

// export const uploadFileController = async (req, res) => {
//   try {
//     const files = req.files;
//     const metadata = JSON.parse(req.body.metadata || "[]");

//     // Merge file and metadata
//     const combinedFiles = files.map((file, index) => ({
//       fileName: metadata[index]?.name || file.originalname,
//       relativePath: metadata[index]?.relativePath || null,
//       mimetype: metadata[index]?.type || file.mimetype,
//       fileData: file, // if using multer.memoryStorage()
//     }));

//     // ✅ Add job to queue
//     const queueData = await queue.add("myQueue", {
//       files: combinedFiles,
//     });
//     // console.log("📦 Files added to queue:", combinedFiles);

//     //-------------------------------------------------------------------
// //-------------- for uploading every single file in queue rather than entire array  ------------
//   //   const queueJobs = await Promise.all(
//   //   files.map( async (file, index) => {
//   //     const fileMeta = {
//   //       fileName: metadata[index]?.name || file.originalname,
//   //       relativePath: metadata[index]?.relativePath || null,
//   //       mimetype: metadata[index]?.type || file.mimetype,
//   //       fileData: file, // multer.memoryStorage() includes buffer here
//   //     };

//   //     return await queue.add("myQueue", {
//   //       file: fileMeta,
//   //     });
//   //   })
//   // );

//   console.log("queuejobs:",combinedFiles)

//   res.status(200).json({
//     message: "Files uploaded and queued successfully",
//     // jobsQueued: queueJobs.length,
//   });
// } catch (err) {
//   console.error("❌ Upload or queue error:", err);
//   res.status(500).json({ error: "Upload failed" });
// }
// }


//--------------------------------------------------------------------

export const uploadFileController = async (req, res) => {
  try {
    const files = req.files;
    const metadata = JSON.parse(req.body.metadata || "[]");
    const collectionName = req.body.collectionName || ""
console.log("collectionName in uploadFileController:", collectionName,req.body);
    // console.log('buffer data:',files[0].buffer.toString('utf-8'),userEmail)
    // Merge file and metadata
    const combinedFiles = files.map((file, index) => ({
      fileName: metadata[index]?.name || file.originalname,
      relativePath: metadata[index]?.relativePath || null,
      mimetype: metadata[index]?.type || file.mimetype,
      fileData: file.buffer.toString("utf-8")  // if using multer.memoryStorage()
    }));

    // ✅ Add job to queue
    const queueData = await queue.add("myQueue", {
      files: combinedFiles,
      collectionName: collectionName, 
    });
    // console.log("📦 Files added to queue:", combinedFiles);

    //-------------------------------------------------------------------
//-------------- for uploading every single file in queue rather than entire array  ------------
  //   const queueJobs = await Promise.all(
  //   files.map( async (file, index) => {
  //     const fileMeta = {
  //       fileName: metadata[index]?.name || file.originalname,
  //       relativePath: metadata[index]?.relativePath || null,
  //       mimetype: metadata[index]?.type || file.mimetype,
  //       fileData: file, // multer.memoryStorage() includes buffer here
  //     };

  //     return await queue.add("myQueue", {
  //       file: fileMeta,
  //     });
  //   })
  // );

  // console.log("queuejobs:",combinedFiles)

  res.status(200).json({
    message: "Files uploaded and queued successfully",
    // jobsQueued: queueJobs.length,
  });
} catch (err) {
  console.error("❌ Upload or queue error:", err);
  res.status(500).json({ error: "Upload failed" });
}
}