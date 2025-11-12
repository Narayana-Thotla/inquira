// components/FileSidebar.js
import { useState, useEffect, useRef } from "react";
import {
  ChevronRight,
  ChevronDown,
  File,
  Folder,
  FolderOpen,
  X,
} from "lucide-react"; // Adjust the import path as necessary
import FileTreeItem from "../utils/FileTreeItem.jsx"; // Adjust the import path as necessary
import { mockFileSystem } from "../utils/MockFileSystem.jsx"; // Adjust the import path as necessary
import { BuildFileTree } from "@/utils/BuildFileTree.jsx";
import { getFileIcon } from "@/utils/GetFileIcon.jsx";
import ReactMarkdown from "react-markdown";
import { useSession } from "next-auth/react";
import useUserStore from "@/utils/zustandStore.js";

const Sidebar = ({ rootPath = "/your-project" }) => {
  const [fileTree, setFileTree] = useState([]);
  const [filesArray, setfilesArray] = useState([]);
  const [file, setfile] = useState(null);
  const [selectedFileContent, setSelectedFileContent] = useState("");
  const [selectedFile, setSelectedFile] = useState("");
  const [filesOfNavigation, setfilesOfNavigation] = useState([]);
  const [currentFileInUse, setcurrentFileInUse] = useState("");
  const [closeCurrentFileInUse, setcloseCurrentFileInUse] = useState(true);
  const fileInputRef = useRef(null);

  const [filesOFNaviNewWithPath, setfilesOFNaviNewWithPath] = useState([]);
  const { data: session, status } = useSession();

  const { userCollectionName, setuserCollectionName } = useUserStore();

  console.log("Session in Sidebar:", session, status);

  useEffect(() => {
    // Convert mock data to tree structure
    const convertToTree = (obj, path = "") => {
      return Object.entries(obj).map(([name, item]) => ({
        name,
        path: path ? `${path}/${name}` : name,
        type: item.type,
        children: item.children
          ? convertToTree(item.children, path ? `${path}/${name}` : name)
          : [],
      }));
    };

    // setFileTree(convertToTree(mockFileSystem));
    // const navfiles = ["ChatContent.js"];
    // setfilesOfNavigation(navfiles);
    // console.log("Navigation files:", filesOfNavigation);
  }, []);

  // const handleFolderUpload = async (e) => {
  //   const files = e.target.files;
  //   const formData = new FormData();
  //   console.log("files in folder upload:", files);

  //   for (let file of files) {
  //     // Append the file with its relative path
  //     formData.append("files", file, file.webkitRelativePath);

  //     console.log("file in folder upload:", file);
  //     console.log(
  //       "file in folder upload webkitrelativepath:",
  //       file.webkitRelativePath
  //     );
  //     console.log("file in folder formdata:", formData.get("files"));
  //   }
  //   console.log("file in folder formdata outsidee:", files);

  //   // setfile(files);//------should be set after the api call//-----
  //   const uploadApi = await fetch("http://localhost:4000/upload-file", {
  //     method: "POST",
  //     body: formData,
  //   });

  //   const responseData = await uploadApi.json();
  //   if (responseData.error || !responseData.message) {
  //     throw new Error("Error uploading files");
  //   }
  //   setfile(files); // Set the file state after successful upload
  //   // setfilesArray(files);
  //   console.log("Files uploaded:", files, responseData);

  //   const filesArrayss = Array.from(files).map((file) =>
  //     file.webkitRelativePath.split("/").slice(1).join("/")
  //   );

  //   const fileTreeStructure = BuildFileTree(filesArrayss);
  //   setFileTree(fileTreeStructure);
  //   console.log("files array 11111111111111111111111111111:", filesArrayss);

  //   alert("Folder uploaded!");
  // };

  const handleFolderUpload = async (e) => {
    const files = e.target.files;
    const formData = new FormData();
    const filesWithContent = [];
    const metadataArray = [];
    const collectionName = `${session.user.email.split("@")[0]}-${
      files[0].webkitRelativePath.split("/")[0]
    }`;
    setuserCollectionName(collectionName); // Set user email in Zustand store
    console.log("Collection name in handleFolderUpload:", collectionName);
    for (let file of files) {
      // Step 1: Read file content in the browser (frontend)
      const relativePath = file.webkitRelativePath.replaceAll("\\", "/");
      console.log("Relative path:", relativePath);
      if (/\/node_modules\//.test(relativePath)) continue;

      // Step 2: Store name, path, and content for UI
      filesWithContent.push({
        name: file.name,
        path: file.webkitRelativePath.split("/").slice(1).join("/"),
        // content: content,
        file: file,
      });

      // Step 3: Append to formData to upload to backend
      formData.append("files", file);
      metadataArray.push({
        name: file.name,
        relativePath: relativePath,
        type: file.type,
      });
    }

    // Step 4: Append metadata as JSON string
    formData.append("metadata", JSON.stringify(metadataArray));

    formData.append("collectionName", collectionName); 

    for (let [key, value] of formData.entries()) {
      console.log("keys and value:", key, value);
    }
    // Step 4: Upload files to backend (for embedding)
    const uploadApi = await fetch("http://localhost:4000/upload-file", {
      method: "POST",
      body: formData,
    });

    const responseData = await uploadApi.json();
    if (responseData.error || !responseData.message) {
      throw new Error("Error uploading files");
    }

    // Step 5: Save file content to state (for previewing in UI)
    setfile(filesWithContent); // you can rename this to setFilesPreview or similar

    // Step 6: Build file tree from paths
    const filesArray = filesWithContent.map((f) => f.path);
    const fileTreeStructure = BuildFileTree(filesArray);
    setFileTree(fileTreeStructure);

    // setFileTree(convertToTree(mockFileSystem)); // --------- dummy data for now ------

    // console.log("✅ File tree built:", fileTreeStructure);
    // console.log("📄 Files with content:", filesWithContent);

    alert("Folder uploaded and processed!");
  };

  // console.log("File tree structure:", fileTree);
  // console.log("file data:", file);

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const closeCurrentFileOfNavigation = (currfile) => {
    console.log("Closing file:", currfile, currentFileInUse);
    // if (currentFileInUse === currfile.path) {
    // setcurrentFileInUse("");
    setcloseCurrentFileInUse(true);
    // console.log("Current file in use closed:", closeCurrentFileInUse);
    // }

    setfilesOfNavigation((prev) => prev.filter((file) => file !== currfile));
    setfilesOFNaviNewWithPath((prev) =>
      prev.filter((file) => file !== currfile)
    );
  };

  const filesOfNavigationForContent = async (currfile) => {
    setcurrentFileInUse(currfile.path);
    console.log(
      "Clicked file in filesOfNavigationForContent:",
      selectedFile,
      currfile,
      currentFileInUse
    );
    const filedata = file?.find((f) => f.path === currfile.path);
    console.log("File data found:", filedata);
    const fileContent = await filedata?.file.text();
    console.log("File content fetched:", fileContent);
    setSelectedFileContent(fileContent ? fileContent : "");
    setcloseCurrentFileInUse(false);
    console.log("Clicked file in navigation:", file);
  };

  return !file ? (
    <div className="w-[45%] flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
      {/* <div className="  ">
        <input
          type="file"
          webkitdirectory="true"
          directory="true"
          multiple
          onChange={handleFolderUpload}
        />
      </div> */}
      <div
        className="flex items-center justify-center  w-2/3  "
        onClick={triggerFileInput}
      >
        <label
          htmlFor="dropzone-file"
          className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 d"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg
              className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 16"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
              />
            </svg>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="font-semibold">Click to upload</span> or drag and
              drop
            </p>
            <p className="text-md text-gray-500 dark:text-gray-400">
              Your Project Foler or Files
            </p>
            <p className="text-md text-gray-500 dark:text-gray-400">
              {file ? file.length : "0"} files selected
            </p>
          </div>
          <input
            className="hidden"
            ref={fileInputRef}
            type="file"
            webkitdirectory="true"
            directory="true"
            multiple
            onChange={handleFolderUpload}
          />
        </label>
      </div>
    </div>
  ) : (
    <div className="w-[45%]   h-screen bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 overflow-y-auto scrollbar-thin scrollbar-thumb scrollbar-track overflow-x-auto scrollbar-x">
      <div className="p-3 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200 text-sm">
          EXPLORER
        </h3>
      </div>

      {closeCurrentFileInUse ? (
        <div className="p-2 pb-5">
          <div className="mb-2">
            <div className="flex items-center text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              <ChevronDown size={14} className="mr-1" />
              {rootPath.split("/").pop() || "PROJECT"}
            </div>
          </div>

          <div className="">
            {fileTree.map((item) => {
              // Ensure the item has a name
              {
                // console.log("Rendering item:", file);
              }

              return (
                <FileTreeItem
                  key={item.path}
                  item={item}
                  file={file}
                  selectedFileContent={selectedFileContent}
                  setSelectedFileContent={setSelectedFileContent}
                  filesOfNavigation={filesOfNavigation}
                  setfilesOfNavigation={setfilesOfNavigation}
                  currentFileInUse={currentFileInUse}
                  setcurrentFileInUse={setcurrentFileInUse}
                  closeCurrentFileInUse={closeCurrentFileInUse}
                  setcloseCurrentFileInUse={setcloseCurrentFileInUse}
                  selectedFile={selectedFile}
                  setSelectedFile={setSelectedFile}
                  filesOFNaviNewWithPath={filesOFNaviNewWithPath}
                  setfilesOFNaviNewWithPath={setfilesOFNaviNewWithPath}
                />
              );
            })}
          </div>
        </div>
      ) : (
        <div>
          <div className="w-full h-6 p-1 border-t-2 border-b-1 border-gray-400 flex justify-between items-center  ">
            <div className="px-2 text-[#DAA520]">{currentFileInUse}</div>
            <div
              className="cursor-pointer hover:text-red-500 px-2"
              onClick={() => {
                setcloseCurrentFileInUse(true);
              }}
            >
              <X />
            </div>
          </div>
          <div className="p-2 pb-5">
            {/* <div className="p-2">{selectedFileContent}</div> */}
            <pre className="text-sm py-3 text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
              <ReactMarkdown>{selectedFileContent}</ReactMarkdown>
            </pre>
          </div>
        </div>
      )}

      <div className=" fixed bottom-0 left-0 flex gap-0.5 w-[45%] overflow-x-auto">
        {/* {filesOfNavigation.map((file, index) => ( */}
        {filesOFNaviNewWithPath.map((file, index) => (
          <div
            className={`${
              currentFileInUse === file.path
                ? "border-t-3 border-t-yellow-300 "
                : ""
            } flex gap-1.5 items-center justify-between text-sm text-gray-400 hover:text-white cursor-pointer bg-gray-100 dark:bg-gray-800 border-t border-r p-2  `}
            key={index}
            onClick={() => filesOfNavigationForContent(file)}
          >
            <div>{getFileIcon(file.name)}</div>
            <div>
              {file.name}
              {/* {console.log("Navigation file:", file)} */}
            </div>
            <div
              onClick={() => {
                closeCurrentFileOfNavigation(file);
              }}
              className="cursor-pointer hover:text-red-500"
            >
              <X />
            </div>
          </div>
        ))}
      </div>

      {/* <div>mockFileSystem.js</div> */}
      {/* </div> */}
    </div>
  );
};

export default Sidebar;

// Usage example in your layout or page:
/*
// pages/_app.js or app/layout.js
import FileSidebar from '../components/FileSidebar';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen">
      <FileSidebar rootPath="/my-project" />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
*/

// For real file system integration, you would create an API route:
/*
// pages/api/files.js
import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  const { dir = '.' } = req.query;
  const fullPath = path.join(process.cwd(), dir);
  
  try {
    const items = fs.readdirSync(fullPath, { withFileTypes: true });
    const fileTree = items.map(item => ({
      name: item.name,
      type: item.isDirectory() ? 'folder' : 'file',
      path: path.join(dir, item.name)
    }));
    
    res.status(200).json(fileTree);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read directory' });
  }
}
*/

// Hook for fetching real file data:
/*
const useFileSystem = (rootPath) => {
  const [fileTree, setFileTree] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const fetchFiles = async (dir = '') => {
    try {
      const response = await fetch(`/api/files?dir=${dir}`);
      const files = await response.json();
      return files;
    } catch (error) {
      console.error('Error fetching files:', error);
      return [];
    }
  };
  
  useEffect(() => {
    fetchFiles(rootPath).then(files => {
      setFileTree(files);
      setLoading(false);
    });
  }, [rootPath]);
  
  return { fileTree, loading, fetchFiles };
};
*/
