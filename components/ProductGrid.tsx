
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { client } from "@/sanity/lib/client";
import { Loader2 } from "lucide-react";
import Container from "./Container";
import { Product } from "@/sanity.types";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  // استعلام لجلب 18 منتج فقط
  const query = `*[_type == "product"] | order(_createdAt desc)[0...18]{
    ...,
    "category": categories[0]->title
  }`;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await client.fetch(query);
        setProducts(await response);
      } catch (error) {
        console.log("Product fetching Error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <Container className="my-12 md:my-20 pb-50">
      {/* العنوان */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-shop_dark_blue dark:text-shop_white">
          المنتجات المميزة
        </h2>
        <p className="text-sm text-shop_light_blue dark:text-shop_light_orange mt-1">
          18 منتجاً من أفضل اختياراتنا
        </p>
      </div>

      {/* حالة التحميل */}
      {loading ? (
        <div className="flex items-center justify-center py-20 min-h-[300px]">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 text-shop_light_green animate-spin" />
            <p className="text-shop_light_blue dark:text-shop_light_orange">
              جاري تحميل المنتجات...
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* شبكة المنتجات */}
          <div className="
            grid grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-6
            gap-4
          ">
            {products.map((product) => (
              <motion.div
                key={product?._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          {/* ملاحظة عدد المنتجات */}
          <div className="mt-8 text-center">
            <p className="
              inline-block
              px-4 py-2
              rounded-full
              bg-shop_white/50
              dark:bg-shop_dark_blue/30
              text-sm text-shop_light_blue
              dark:text-shop_light_orange
              border border-shop_light_blue/20
            ">
              عرض {products.length} منتج
            </p>
          </div>
        </>
      )}
       <div className=" h-20"/>
    </Container>
  );
};

export default ProductGrid;