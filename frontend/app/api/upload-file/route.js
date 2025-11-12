// import { NextRequest, NextResponse } from "next/server";
// import multer from "multer";
// import fs from "fs";
// import path from "path";
// import { Queue } from "bullmq";

// const queue = new Queue("myQueue", {
//   connection: { host: "localhost", port: 6379 },
// });

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     const uploadPath = path.join(
//       process.cwd(),
//       "uploads",
//       path.dirname(file.originalname)
//     );
//     fs.mkdirSync(uploadPath, { recursive: true });
//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//     cb(null, path.basename(file.originalname));
//   },
// });

// const upload = multer({ storage });

// export async function POST(req) {
  // const { email } = await req.json();
  // const formData = await req.json();
  // console.log("email of user in checkapilimit:", email, params);

  // upload.array("files")
  // (req, NextResponse, (err) => {
  //   if (err) {
  //     console.error(err);
      // return NextResponse.json({
      //   message: "upload error",
      //   status: 500,
      // });
    // // }
    // return NextResponse.json({
    //   message: "upload success",
    //   status: 200,
    // });
    // console.log("Files uploaded successfully");

    // return NextResponse.json({
    //   data: email,
    //   status: 200,
    // });
    
  // });

  // try {
  //   console.log("email of user :", email);
    // const queueData = await queue.add("file-uploaded", {
    //   color: "blue",
    //   delay: 30000,
    // });

    // console.log("queue data added to queue :", queueData);

    // return NextResponse.json({
    //   data: email,
    //   status: 200,
    // });
  // } catch (error) {
  //   console.log("error in checkApiLimit:", error.message);
  // }
// }


//-----------------------------------------------------------------------------
import { NextResponse } from 'next/server';
import { IncomingForm } from 'formidable';
import fs from 'fs';
import path from 'path';
import { Readable } from 'stream';

// Disable default body parsing
export const config = {
  api: {
    bodyParser: false,
  },
};

// Helper: turn ReadableStream to Node.js stream
async function streamFromRequest(request) {
  const reader = request.body.getReader();
  const stream = new Readable({
    async read() {
      const { done, value } = await reader.read();
      if (done) {
        this.push(null);
      } else {
        this.push(value);
      }
    },
  });
  return stream;
}

// Helper: parse the form
function parseForm(reqStream) {
  const form = new IncomingForm({
    multiples: true,
    uploadDir: path.join(process.cwd(), 'uploads'),
    keepExtensions: true,
    filename: (name, ext, part) => part.originalFilename, // preserve filename
  });

  return new Promise((resolve, reject) => {
    form.parse(reqStream, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });
}

export async function POST(req) {
  try {
    const reqStream = await streamFromRequest(req);
    const { fields, files } = await parseForm(reqStream);

    return NextResponse.json({
      message: 'Upload successful',
      files: Object.keys(files),
      fields,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: 'Upload failed', error: err.message },
      { status: 500 }
    );
  }
}
