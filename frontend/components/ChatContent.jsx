"use client";
import React from "react";
import { useState, useRef, useEffect } from "react";
import ChatUserRes from "@/utils/ChatUserRes";
import ChatModelRes from "@/utils/ChatModelRes";
import Loader from "@/utils/LoadingAnimation";
import { ChevronRight } from "lucide-react";
import { useSession } from "next-auth/react";
import useUserStore from "@/utils/zustandStore.js";

const ChatContent = () => {
  const [inputTextVal, setinputTextVal] = useState("");
  const [responsefromai, setresponsefromai] = useState("");
  const [loading, setloading] = useState(false);

  const [chatMessage, setchatMessage] = useState([
    // { role: "", content: "", time: "" },
  ]);
  const messagesEndRef = useRef(null);
  const { data: session, status } = useSession();
  const { userCollectionName, setuserCollectionName } = useUserStore();

  // console.log("useremail collection name zustand store:", userCollectionName);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessage]);

  //   const handleFolderUpload = async (e) => {
  //     const files = e.target.files;
  //     const formData = new FormData();
  //     console.log("files in folder upload:", files);

  //     for (let file of files) {
  //       // Append the file with its relative path
  //       formData.append("files", file, file.webkitRelativePath);
  //       console.log(
  //         "file in folder upload:",
  //         file,
  //         file.webkitRelativePath,
  //         formData
  //       );
  //     }

  //     const uploadApi = await fetch("http://localhost:4000/upload-file", {
  //       method: "POST",
  //       body: formData,
  //     });

  //     const responseData = await uploadApi.json();
  //     console.log("Files uploaded:", files, responseData);

  //     alert("Folder uploaded!");
  //   };

  const handleSearchInput = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      if (!userCollectionName) {
        alert("Please upload a folder first!");
        setloading(false);
        return;
      }
      setchatMessage((prev) => [
        ...prev,
        {
          role: "user",
          content: inputTextVal,
          time: new Date().toLocaleTimeString(),
        },
      ]);

      const searchApi = await fetch("http://localhost:4000/search-text", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          inputText: inputTextVal,
          // userEmail: session?.user?.email || "",
          collectionName: userCollectionName, // Use the collection name from Zustand store
        }),
      });

      const responseData = await searchApi.json();
      // console.log("search results:", responseData.data[0].payload.content);
      console.log("search results:", responseData.data);

      if (!responseData) {
        throw new error("some error while generating response");
      }

      setchatMessage((prev) => [
        ...prev,
        {
          role: "model",
          content: responseData.data,
          time: new Date().toLocaleTimeString(),
        },
      ]);
      setinputTextVal("");
      setloading(false);
      // setresponsefromai(responseData.data);
    } catch (error) {
      console.error("error in handlesearch Input:", error);
    }
  };

  return (
    <div className=" overflow-auto scrollbar-thin scrollbar-thumb scrollbar-track   min-h-screen w-[55%] flex flex-col  items-center pb-20 sm:pb-20 gap-5 sm:p-10 font-[family-name:var(--font-geist-sans)] ">
      {/* <div>{responsefromai ? responsefromai : ""}</div> */}
      {/* {console.log("chatmessages:", chatMessage)} */}
      {chatMessage.map((item, index) => {
        return item.role == "user" ? (
          <div key={index} className="flex w-full  justify-end">
            <ChatUserRes item={item} />
          </div>
        ) : (
          <div key={index} className="flex w-full  justify-start">
            <ChatModelRes item={item} />
          </div>
        );
      })}
      <div ref={messagesEndRef} />

      {/* input to send data body to backend */}
      <div className="  flex gap-3 fixed bottom-4  justify-center items-center">
        <input
          type="text"
          id="company"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-96 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="ask inquira"
          value={inputTextVal}
          onChange={(e) => setinputTextVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault(); // prevent newline
              handleSearchInput(e); // call your form submission handler
            }
          }}
          required
          disabled={!userCollectionName}
        />
        <button
          type="submit"
          className="text-white bg-blue-300 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 flex justify-center items-center w-[52px] h-[49px]"
          onClick={handleSearchInput}
        >
          {/* {loading ? <Loader /> : " > "} */}
          {loading ? <Loader /> : <ChevronRight />}
        </button>
      </div>
    </div>
  );
};

export default ChatContent;
