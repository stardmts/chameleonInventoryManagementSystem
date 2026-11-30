"use client";

import { useRouter } from "next/navigation";

export default function Footer() {
    
  const router = useRouter();

  return (
    <footer className = "flex flex-col bg-[#111111] text-white w-full space-y-2">
      <div className = "h-[5px] bg-[linear-gradient(to_right,_#6DABE3_0%,_#6DABE3_11.11%,_#FF1100_11.11%,_#FF1100_22.22%,_#0E9729_22.22%,_#0E9729_33.33%,_#D6DE00_33.33%,_#D6DE00_44.44%,_#EC7705_44.44%,_#EC7705_55.55%,_#1CABA5_55.55%,_#1CABA5_66.66%,_#E87086_66.66%,_#E87086_77.77%,_#AD82CC_77.77%,_#AD82CC_88.88%,_#58206A_88.88%,_#58206A_100%)]"/>
      <p className = "text-[#808080] text-sm py-2"> © 2009 - {new Date().getFullYear()} Starlight Dance & Musical Theatre School. </p>
    </footer>
  );
}