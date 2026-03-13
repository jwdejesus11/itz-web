"use client";

import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* 
        IMPORTANT: The user specified exact usage of the provided logo.
        This component assumes the logo is placed at /public/logo.png
      */}
      <Image
        src="/logo.png"
        alt="ITZ International Logo"
        width={240}
        height={70}
        className="object-contain"
        priority
      />
    </div>
  );
}
