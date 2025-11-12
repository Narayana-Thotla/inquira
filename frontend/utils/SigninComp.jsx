import React from "react";
import { signIn } from "next-auth/react";

const SigninComp = ({}) => {
  const handleGoogleSignIn = async () => {
    try {

        // Sign in with Google using NextAuth
        await signIn("github");
    //   const result = await signInWithPopup(auth, googleProvider);
    //   setUser(result.user);
    //   setShowPopup(false); // Close popup after login
      // console.log("Sign in with Google successful");
      //console.log("Google successfull photourl:", result.user.photoURL);
    //   logEvent(analytics, "login", { method: "Google" });
    } catch (error) {
      console.error("Google Sign-In Error:", error);
    }
  };

  return (
    <div>
      <div className="Overlay fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[1000]">
        <div className="Popup bg-[#1e1e1e] p-8 rounded-xl text-center w-[90%] max-w-[400px] shadow-md">
          <div className="text-white text-2xl font-bold mb-4">Disclaimer</div>
          <div className="text-gray-400 text-xs mb-5">
            This product belongs to , and the models used might produce
            inaccurate information.
          </div>

          <button
            className="bg-[#4285f4] text-white flex items-center justify-center hover:bg-[#357ae8] w-full px-4 py-3 border-none rounded-lg text-base cursor-pointer mb-2 transition-colors duration-200"
            onClick={handleGoogleSignIn}
          >
            <svg
              className="w-4 h-4 mr-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 18 19"
            >
              <path
                fillRule="evenodd"
                d="M8.842 18.083a8.8 8.8 0 0 1-8.65-8.948 8.841 8.841 0 0 1 8.8-8.652h.153a8.464 8.464 0 0 1 5.7 2.257l-2.193 2.038A5.27 5.27 0 0 0 9.09 3.4a5.882 5.882 0 0 0-.2 11.76h.124a5.091 5.091 0 0 0 5.248-4.057L14.3 11H9V8h8.34c.066.543.095 1.09.088 1.636-.086 5.053-3.463 8.449-8.4 8.449l-.186-.002Z"
                clipRule="evenodd"
              />
            </svg>
            Sign in with Google
          </button>

          <div className="flex items-center mb-3">
            <hr className="border-gray-500 flex-grow" />
            <p className="mx-4 text-gray-500 text-sm">or</p>
            <hr className="border-gray-500 flex-grow" />
          </div>

          <button
            className="bg-[#444] text-white hover:bg-[#666] w-full px-4 py-3 border-none rounded-lg text-base cursor-pointer mb-2 transition-colors duration-200"
            // onClick={handleGuestLogin}
          >
            Sign in as Guest for now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SigninComp;
