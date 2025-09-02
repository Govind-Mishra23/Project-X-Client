import React, { useState, useContext,useEffect } from "react";
import { AppContext } from "../context/AppContext";

const RecruiterLogin = () => {
  const [state, setState] = useState("Login");
  const [crossButton, setCrossButton] = useState(true);
  const [name, setName] = useState(""); // ← Added name state
  const [email, setEmail] = useState("");
  const { setShowRecruiterLogin } = useContext(AppContext);

  const onSubmitHandler = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted with state:", state, "and name:", name);
    // Reset the form or perform any other actions as needed
    setCrossButton(false);
    setShowRecruiterLogin(false);
  };
  useEffect(() => {
    if (crossButton) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup on unmount (just in case)
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [crossButton]);

  return (
    crossButton && (
      <div className="fixed inset-0 z-50 backdrop-blur-sm bg-black/30 flex items-center justify-center">
        <div className="relative w-[330px] p-8 bg-[#dde1e7] rounded-xl shadow-[inset_-3px_-3px_7px_#fff7,2px_2px_5px_rgba(94,104,121,0.18)]">
          {/* Close Button */}
          <button
            onClick={() => {
              setCrossButton(false);
              setShowRecruiterLogin(false);
            }}
            type="button"
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/70 hover:bg-blue-100 text-gray-500 hover:text-blue-600 shadow transition"
            aria-label="Close login modal"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M6 18L18 6"
              />
            </svg>
          </button>

          <div className="text-[2rem] font-semibold mb-8 text-center text-gray-600">
            {state}
          </div>

          <form onSubmit={onSubmitHandler}>
            {/* Name Field – Show only in Signup */}
            {state === "Signup" && (
              <div className="relative flex items-center h-12 mb-6">
                <span className="absolute left-2 flex items-center h-full">
                  <svg
                    fill="#595959"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
                  </svg>
                </span>
                <input
                  type="text"
                  required
                  className="pl-10 pr-3 py-2 w-full h-full rounded-full border-none outline-none text-base bg-[#dde1e7] text-gray-700 shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#ffffff73] focus:shadow-[inset_1px_1px_2px_#BABECC,inset_-1px_-1px_2px_#ffffff73]  "
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                />
                
              </div>
            )}

            {/* Email/Phone Field */}
            <div className="relative flex items-center h-12 mb-6">
              <span className="absolute left-2 flex items-center h-full">
                <svg
                  viewBox="0 0 512 512"
                  height="20"
                  width="32"
                  fill="#595959"
                >
                  <g>
                    <path d="M256 0c-74.439 0-135 60.561-135 135s60.561 135 135 135 135-60.561 135-135S330.439 0 256 0zM423.966 358.195C387.006 320.667 338.009 300 286 300h-60c-52.008 0-101.006 20.667-137.966 58.195C51.255 395.539 31 444.833 31 497c0 8.284 6.716 15 15 15h420c8.284 0 15-6.716 15-15 0-52.167-20.255-101.461-57.034-138.805z"></path>
                  </g>
                </svg>
              </span>
              <input
                required
                type="text"
                id="email"
                autoComplete="username"
                placeholder="Email or Phone"
                className="pl-10 pr-3 py-2 w-full h-full rounded-full border-none outline-none text-base bg-[#dde1e7] text-gray-700 shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#ffffff73] focus:shadow-[inset_1px_1px_2px_#BABECC,inset_-1px_-1px_2px_#ffffff73]"
              />
            </div>

            {/* Password Field */}
            <div className="relative flex items-center h-12 mb-2">
              <span className="absolute left-2 flex items-center h-full">
                <svg
                  viewBox="0 0 512 512"
                  height="20"
                  width="32"
                  fill="#595959"
                >
                  <g>
                    <path d="M336 192h-16v-64C320 57.406 262.594 0 192 0S64 57.406 64 128v64H48c-26.453 0-48 21.523-48 48v224c0 26.477 21.547 48 48 48h288c26.453 0 48-21.523 48-48V240c0-26.477-21.547-48-48-48zm-229.332-64c0-47.063 38.27-85.332 85.332-85.332s85.332 38.27 85.332 85.332v64H106.668z"></path>
                  </g>
                </svg>
              </span>
              <input
                required
                type="password"
                id="password"
                autoComplete="current-password"
                placeholder="Password"
                className="pl-10 pr-3 py-2 w-full h-full rounded-full border-none outline-none text-base bg-[#dde1e7] text-gray-700 shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#ffffff73] focus:shadow-[inset_1px_1px_2px_#BABECC,inset_-1px_-1px_2px_#ffffff73]"
              />
            </div>

            {state === "Login" && (
              <div className="text-left mt-2 mb-4 ml-1">
                <a href="#" className="text-sm text-blue-500 hover:underline">
                  Forgot Password?
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full h-12 mt-2 text-lg font-semibold bg-[#dde1e7] text-gray-700 rounded-full shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#ffffff73] hover:text-blue-600 focus:text-blue-600 transition"
            >
              {state === "Login" ? "Login" : "Create Account"}
            </button>

            <div className="mt-4 text-center text-gray-600 text-base">
              {state === "Login"
                ? "Don't have an account? "
                : "Already have an account? "}
              <button
                href="#"
                onClick={() => setState(state === "Login" ? "Signup" : "Login")}
                className="text-blue-500 hover:underline"
              >
                {state === "Login" ? "Signup Now" : "Login"}
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  );
};
export default RecruiterLogin;
