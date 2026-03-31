import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import logo from "../images/logo1.png"; // ← استورد الصورة من مجلد images

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/" className="inline-flex items-center">
      <Image
        src={logo}          // ← استعمل المتغير المستورد
        alt="AjdoR Logo"
        width={120}
        height={40}
        priority
        className={cn("object-contain transition hover:scale-105", className)}
      />
    </Link>
  );
};

export default Logo;