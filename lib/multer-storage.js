import multer from 'multer'
import fs from "fs";
import path from "path";

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//       const uploadPath = path.join(
//         process.cwd(),
//         "uploads",
//         path.dirname(file.originalname)
//       );
//       fs.mkdirSync(uploadPath, { recursive: true });
//       cb(null, uploadPath);
//     },
//     filename: function (req, file, cb) {
//       cb(null, path.basename(file.originalname));
//     },
//   });

//  export const upload = multer({ storage });
  

//----------------------------------------------------

const storage = multer.memoryStorage(); // In-memory buffer storage

export const upload = multer({ storage });