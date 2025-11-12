"use client";
import React from "react";
import { useState ,useEffect} from "react";
import Sidebar from "../components/Sidebar.jsx";
import ChatContent from "@/components/ChatContent.jsx";
import SigninComp from "@/utils/SigninComp";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Home() {
  const [inputTextVal, setinputTextVal] = useState("");
  const [responsefromai, setresponsefromai] = useState("");
  const { data:session,status } = useSession();
  console.log("session in home page:", session, status);


  
  

  const handleFolderUpload = async (e) => {
    const files = e.target.files;
    const formData = new FormData();
    console.log("files in folder upload:", files);

    for (let file of files) {
      // Append the file with its relative path
      formData.append("files", file, file.webkitRelativePath);
      console.log(
        "file in folder upload:",
        file,
        file.webkitRelativePath,
        formData
      );
    }

    const uploadApi = await fetch("http://localhost:4000/upload-file", {
      method: "POST",
      body: formData,
    });

    const responseData = await uploadApi.json();
    console.log("Files uploaded:", files, responseData);

    alert("Folder uploaded!");
  };

  const handleSearchInput = async (e) => {
    e.preventDefault();
    const searchApi = await fetch("http://localhost:4000/search-text", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        inputText: inputTextVal,
      }),
    });

    const responseData = await searchApi.json();
    // console.log("search results:", responseData.data[0].payload.content);
    console.log("search results:", responseData.data);
    setresponsefromai(responseData.data);
  };

  // return (
    // <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)] ">
    //   hi hello inquira
    //   <div className="w-32 bg-gray-600 rounded-lg ">
    //     <input
    //       type="file"
    //       webkitdirectory="true"
    //       directory="true"
    //       multiple
    //       onChange={handleFolderUpload}
    //     />
    //   </div>
    //   <div>{responsefromai ? responsefromai : ""}</div>
    //   <div className="flex gap-3 justify-center items-center">
    //     <input
    //       type="text"
    //       id="company"
    //       className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    //       placeholder="ask inquira"
    //       value={inputTextVal}
    //       onChange={(e) => setinputTextVal(e.target.value)}
    //       required
    //     />
    //     <button
    //       type="submit"
    //       className="text-white bg-blue-300 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
    //       onClick={handleSearchInput}
    //     >
    //       {" "}
    //       &gt;{" "}
    //     </button>
    //   </div>
    // </div>
    //------------------------------------------------------------

    if (status === "loading") return <p>Loading...</p>;
{console.log("session in home page:", session, status);}
return !session ? (
    <SigninComp />
  ) : (
    <div>
      <div className="flex  h-screen bg-gray-900">
        {/* <div className="flex flex-col "> */}
        <Sidebar />
        {/* <div className="  bottom-0  left-0  bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-3">
            <div>mockfilesystem.js</div>
          </div> */}
        {/* </div> */}
        {/* <div className="text-white">hello there</div> */}

        <ChatContent />
      </div>
    </div>
  );
}
