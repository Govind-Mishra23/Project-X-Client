import React from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";
const Navbar = () => {
  // extracting the openSignIn key from the object returned by useClerk(). object destructuring is used to extract the openSignIn function from the useClerk hook.
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const { setShowRecruiterLogin } = useContext(AppContext);

  return (
    <nav className="bg-white h-20 shadow-md px-6 pr-10 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-4">
        <img
          src={assets.logo}
          alt="Logo"
          className="max-h-40 max-w-[300px] object-contain contrast-1000 brightness-50"
        />
      </div>
      {user ? (
        <div className="flex items-center gap-4">
          <Link to={"/applications"}>Applied jobs</Link>
          <span>|</span>
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox:
                  "w-10 h-10 rounded-full border border-gray-300 bg-white shadow-md hover:shadow-lg transition-shadow duration-200",
                userButtonAvatar:
                  "w-full h-full rounded-full object-cover transition-transform duration-200 hover:scale-105",
              },
            }}
          />

          <p>{`Hi, ${user.firstName}`}</p>
        </div>
      ) : (
        <div className="hidden md:flex items-center gap-5">
          <button onClick={(e) => setShowRecruiterLogin(true)} className="bg-gray-100 text-blue-700 text-[1.1rem] font-semibold px-2 py-1 rounded-md shadow-[inset_0_1px_0_0_#f4f4f4,0_1px_0_0_#efefef,0_2px_0_0_#ececec,0_4px_0_0_#e0e0e0,0_5px_0_0_#dedede,0_6px_0_0_#dcdcdc,0_7px_0_0_#cacaca,0_7px_8px_0_#cecece] transition-[transform,box-shadow] duration-150 ease-in cursor-pointer active:translate-y-[3.6px] active:shadow-[inset_0_0.5px_0_0_#f4f4f4,0_0.5px_0_0_#efefef,0_1px_0_0_#ececec,0_2px_0_0_#e0e0e0,0_2px_0_0_#dedede,0_3.2px_0_0_#dcdcdc,0_3.6px_0_0_#cacaca,0_3.6px_6px_0_#cecece]">
            Recruiter Login
          </button>
          <button
            onClick={(e) => openSignIn()}
            className="bg-gray-100 text-gray-800 text-[1.1rem] font-semibold px-2 py-1 rounded-md shadow-[inset_0_1px_0_0_#f4f4f4,0_1px_0_0_#efefef,0_2px_0_0_#ececec,0_4px_0_0_#e0e0e0,0_5px_0_0_#dedede,0_6px_0_0_#dcdcdc,0_7px_0_0_#cacaca,0_7px_8px_0_#cecece] transition-[transform,box-shadow] duration-150 ease-in cursor-pointer active:translate-y-[3.6px] active:shadow-[inset_0_0.5px_0_0_#f4f4f4,0_0.5px_0_0_#efefef,0_1px_0_0_#ececec,0_2px_0_0_#e0e0e0,0_2px_0_0_#dedede,0_3.2px_0_0_#dcdcdc,0_3.6px_0_0_#cacaca,0_3.6px_6px_0_#cecece]"
          >
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
