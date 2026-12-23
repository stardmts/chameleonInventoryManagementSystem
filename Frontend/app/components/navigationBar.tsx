"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function NavBar() {

  const router = useRouter();

  const [open, setOpen] = useState(false);

  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    fetch("/api/Auth/me", { credentials: "include" })
      .then((res) => setSignedIn(res.ok))
      .catch(() => setSignedIn(false));
  }, []);

  const handleSignOut = async() => {
    await fetch("api/Auth/SignOut", {
      method: "POST",
      credentials: "include"
    });

    setSignedIn(false)
    router.push('/');
  }

  return (
    !signedIn ? (<nav className = "flex flex-col lg:w-full bg-[#111111]">
      <div className = "flex flex-row px-5 lg:px-10 py-2 items-center justify-between">
        <div className = "flex flex-row space-x-2 lg:space-x-5">
          <a href = "/" target="_blank" rel="noopener noreferrer">
            <img src = "/logos/CHAMELEON_LOGO.svg" className = "h-10 lg:h-25" />
          </a>
        </div>
        <div className = "hidden lg:block flex flex-row text-sm lg:text-xl text-white space-x-5">
          <a href = '/' className = "hover:underline font-['Calibri'] font-bold">HOME</a>
          <a href = '/hireShop' className = "hover:underline font-['Calibri'] font-bold">COSTUMES</a>
          <a href = '/' className = "hover:underline font-['Calibri'] font-bold">CONTACT</a>
          <a href = '/signIn' className = "hover:underline font-['Calibri'] font-bold">SIGN IN</a>
        </div>
        <div className = "flex flex-row block lg:hidden">
            <button onClick = {() => setOpen(!open)} className = "text-white"> 
              {!open && (
                <svg
                  className="h-7 w-7"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                /> 
                </svg> 
                )
              }
            </button>
              {open && (
              <div className = "absolute right-3 flex flex-row space-x-2 bg-[#323232] p-4 rounded-xl w-auto border-2 border-white z-100">
                <button onClick = {() => setOpen(!open)} className = "absolute left-1 top-1 text-white z-25"> 
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
                <div className = "flex flex-col">
                  <a href = '/' className = "text-white p-1 font-['Calibri'] font-bold">HOME</a>
                  <a href = '/hireShop' className = "text-white p-1 border-t-2 border-[#484848] font-['Calibri'] font-bold">COSTUMES</a>
                  <a href = '/' className = "text-white p-1 border-t-2 border-[#484848] font-['Calibri'] font-bold">CONTACT</a>
                  <a href = '/signIn' className = "text-white p-1 border-t-2 border-[#484848] font-['Calibri'] font-bold">SIGN IN</a>
                </div>
              </div>
            )}
          </div>
      </div>
      <div className = "h-[2px] lg:h-[5px] bg-[linear-gradient(to_right,_#6DABE3_0%,_#6DABE3_11.11%,_#FF1100_11.11%,_#FF1100_22.22%,_#0E9729_22.22%,_#0E9729_33.33%,_#D6DE00_33.33%,_#D6DE00_44.44%,_#EC7705_44.44%,_#EC7705_55.55%,_#1CABA5_55.55%,_#1CABA5_66.66%,_#E87086_66.66%,_#E87086_77.77%,_#AD82CC_77.77%,_#AD82CC_88.88%,_#58206A_88.88%,_#58206A_100%)]"/>
    </nav>) : (<nav className = "flex flex-col lg:w-full bg-[#111111]">
      <div className = "flex flex-row px-5 lg:px-10 py-2 items-center justify-between">
        <div className = "flex flex-row space-x-2 lg:space-x-5">
          <a href = "/" target="_blank" rel="noopener noreferrer">
            <img src = "/logos/CHAMELEON_LOGO.svg" className = "h-10 lg:h-25" />
          </a>
        </div>
        <div className = "hidden lg:flex flex-col space-y-2">
          <a href = '/cart' className = "text-white text-xl font-['Calibri'] font-bold">🛒 CART</a>
          <div className = "hidden lg:flex flex-row text-xl text-white space-x-5">
            <a href = '/' className = "hover:underline font-['Calibri'] font-bold">HOME</a>
            <a href = '/hireShop' className = "hover:underline font-['Calibri'] font-bold">COSTUMES</a>
            <a href = '/' className = "hover:underline font-['Calibri'] font-bold">CONTACT</a>
            <button onClick = {() => {handleSignOut()}} className = "hover:underline font-['Calibri'] font-bold">SIGN OUT</button>
          </div>
        </div>
        <div className = "flex flex-row block lg:hidden">
            <button onClick = {() => setOpen(!open)} className = "text-white"> 
              {!open && (
                <svg
                  className="h-7 w-7"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                /> 
                </svg> 
                )
              }
            </button>
              {open && (
              <div className = "absolute right-3 flex flex-row space-x-2 bg-[#323232] p-4 rounded-xl w-auto border-2 border-white z-100">
                <button onClick = {() => setOpen(!open)} className = "absolute left-1 top-1 text-white z-25"> 
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
                <div className = "flex flex-col">
                  <a href = '/' className = "text-white p-1 font-['Calibri'] font-bold">HOME</a>
                  <a href = '/hireShop' className = "text-white p-1 border-t-2 border-[#484848] font-['Calibri'] font-bold">COSTUMES</a>
                  <a href = '/' className = "text-white p-1 border-t-2 border-[#484848] font-['Calibri'] font-bold">CONTACT</a>
                  <a href = '/cart' className = "text-white p-1 border-t-2 border-[#484848] font-['Calibri'] font-bold"> 🛒 CART</a>
                  <button onClick = {() => {handleSignOut()}} className = "text-white p-1 border-t-2 border-[#484848] font-['Calibri'] font-bold">SIGN OUT</button>
                </div>
              </div>
            )}
          </div>
      </div>
      <div className = "h-[2px] lg:h-[5px] bg-[linear-gradient(to_right,_#6DABE3_0%,_#6DABE3_11.11%,_#FF1100_11.11%,_#FF1100_22.22%,_#0E9729_22.22%,_#0E9729_33.33%,_#D6DE00_33.33%,_#D6DE00_44.44%,_#EC7705_44.44%,_#EC7705_55.55%,_#1CABA5_55.55%,_#1CABA5_66.66%,_#E87086_66.66%,_#E87086_77.77%,_#AD82CC_77.77%,_#AD82CC_88.88%,_#58206A_88.88%,_#58206A_100%)]"/>
    </nav>)
  );
}