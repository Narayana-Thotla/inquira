import { React, useState } from "react";
import { getFileIcon } from "./GetFileIcon.jsx";
import {
  ChevronRight,
  ChevronDown,
  File,
  Folder,
  FolderOpen,
} from "lucide-react";

const FileTreeItem = ({
  item,
  level = 0,
  file,
  selectedFileContent,
  setSelectedFileContent,
  filesOfNavigation,
  setfilesOfNavigation,
  currentFileInUse,
  setcurrentFileInUse,
  closeCurrentFileInUse,
  setcloseCurrentFileInUse,
  selectedFile,
  setSelectedFile,
  filesOFNaviNewWithPath,
  setfilesOFNaviNewWithPath,
}) => {
  //   console.log("Rendering FileTreeItem:", item, expandedFolders, selectedFile);
  // console.log("inside FileTreeItem val of file!:", file);

  const [expandedFolders, setExpandedFolders] = useState(new Set());

  const isExpanded = expandedFolders.has(item.path);
  const isSelected = selectedFile === item.path;
  const paddingLeft = level * 20 + 8;

  const toggleFolder = (path) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedFolders(newExpanded);
  };

  const selectFile = async (path) => {
    setSelectedFile(path);
    // Here you would typically emit an event or call a callback
    console.log("Selected file path inside filetree comp:", path, selectedFile);
    // console.log("Selected file content:", file);

    //----------------------------------------------------

    const filedata = file?.find((f) => f.path === path);
    console.log("File data found:", filedata);
    const fileContent = await filedata?.file.text();
    // console.log("File content fetched:", fileContent);
    setSelectedFileContent(fileContent ? fileContent : "");

    setcloseCurrentFileInUse(false);

    // console.log(
    //   "Selected file content and path:",
    //   fileContent || "No content found"
    // );

    // if (!filesOfNavigation.includes(filedata?.file.name)) {
    if (!filesOFNaviNewWithPath.includes(filedata)) {
      // console.log("File not in navigation, adding:", filedata?.file.name);

      setfilesOfNavigation([...filesOfNavigation, filedata?.file.name]);
      console.log("filesofnavinewwithpath inside filetreeitem:", filedata);
      setfilesOFNaviNewWithPath([...filesOFNaviNewWithPath, filedata]);
      // setfilesOfNavigation([...filesOfNavigation,{name: filedata?.file.name,path:filedata?.file.path}]);
      setcurrentFileInUse(filedata?.path);
    } else {
      setcurrentFileInUse(filedata?.file.name);
    }

    //------------------------------------------------------
    // const fileContentApi = await fetch(
    //   `http://localhost:4000/get-file-content?path=${selectedFile}`
    // );
    // const responseData = await fileContentApi.json();
    // console.log("File content response:", responseData);
    // if (responseData.error || !responseData.content) {
    //   responseData.content = "File not found or error reading file.";
    // }
    // console.log("Selected file:", selectedFile);
  };

  return (
    <div>
      <div
        className={`flex items-center py-1 px-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 text-sm ${
          isSelected ? "bg-blue-100 dark:bg-blue-900" : ""
        }`}
        style={{ paddingLeft: `${paddingLeft}px` }}
        onClick={() => {
          if (item.type === "folder") {
            toggleFolder(item.path);
          } else {
            selectFile(item.path);
            console.log("Clicked file:", item.path);
          }
        }}
      >
        {item.type === "folder" ? (
          <>
            <span className="mr-1">
              {isExpanded ? (
                <ChevronDown size={16} className="text-gray-600" />
              ) : (
                <ChevronRight size={16} className="text-gray-600" />
              )}
            </span>
            <span className="mr-2">
              {isExpanded ? (
                <FolderOpen size={16} className="text-blue-500" />
              ) : (
                <Folder size={16} className="text-blue-500" />
              )}
            </span>
            <span className="text-gray-800 dark:text-gray-200">
              {item.name}
            </span>
          </>
        ) : (
          <>
            <span className="mr-1 w-4"></span>
            <span className="mr-2 text-sm">{getFileIcon(item.name)}</span>
            <span className="text-gray-700 dark:text-gray-300">
              {item.name}
            </span>
          </>
        )}
      </div>

      {item.type === "folder" && isExpanded && item.children && (
        <div>
          {item.children.map((child) => (
            <FileTreeItem
              key={child.path}
              item={child}
              level={level + 1}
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
          ))}
        </div>
      )}
    </div>
  );
};

export default FileTreeItem;
