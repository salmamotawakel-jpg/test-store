import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Title } from "./ui/text";
import { banner_1 } from "../images";

const HomeBanner = () => {
  return (
    <div className="
      w-full
      bg-gradient-to-r from-shop_white to-white
      dark:from-shop_dark_blue/20 dark:to-shop_dark_blue/10
      p-6 md:p-8
      flex items-center justify-between
      gap-6
      shadow-lg
      border border-shop_light_blue/10
    ">
      {/* النص */}
      <div className="flex-1 text-right space-y-4">
        <Title className="
          text-2xl md:text-3xl font-bold
          text-shop_dark_blue
          dark:text-shop_white
          leading-tight
        ">
          اكتشف منتجاتنا
          <span className="block text-shop_light_pink dark:text-shop_light_orange">
            واعطنا رأيك
          </span>
        </Title>
        
        <p className="
          text-shop_light_blue
          dark:text-shop_light_orange
          text-sm md:text-base
          font-medium
        ">
          تصفح مجموعتنا المميزة واستمتع بأفضل العروض
        </p>
        
        <Link
          href="/"
          className="
            inline-block
            bg-shop_light_pink
            hover:bg-shop_btn_dark_green
            text-shop_white
            font-semibold
            py-3 px-6
            rounded-lg
            transition-colors duration-300
            text-base
            shadow-md hover:shadow-lg
          "
        >
          اشتري الآن
        </Link>
      </div>

      {/* الصورة */}
      <div className="
        relative
        w-38 h-38 md:w-40 md:h-40
        flex-shrink-0
      ">
        <Image
          src={banner_1}
          alt="منتجات مميزة"
          className="
            object-contain
            drop-shadow-lg
          "
          fill
          priority
        />
      </div>
    </div>
  );
};

export default HomeBanner;