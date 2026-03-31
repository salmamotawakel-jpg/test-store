"use client";

import useStore from "@/store";
import { useState, useEffect } from "react";
import Container from "./Container";
import { Heart, X, ShoppingBag, Eye, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { Product } from "@/sanity.types";
import toast from "react-hot-toast";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import PriceFormatter from "./PriceFormatter";
import AddToCartButton from "./AddToCartButton";
import { client } from "@/sanity/lib/client"; // تأكد من وجود هذا المسار أو استخدم المسار الصحيح

// دالة مساعدة لاستخراج النصوص من كائنات Sanity
const extractCategoryText = (category: any): string => {
  if (typeof category === 'string') return category;
  if (category?.title) return category.title;
  if (category?.name) return category.name;
  if (category?._type === 'reference') return `Reference: ${category._ref}`;
  return 'Category';
};

const WishListProducts = () => {
  const [visibleProducts, setVisibleProducts] = useState(4);
  const [loading, setLoading] = useState(false);
  const [updatedProducts, setUpdatedProducts] = useState<Product[]>([]);
  const { favoriteProduct, removeFromFavorite, resetFavorite } = useStore();

  // جلب بيانات المنتجات المحدثة من Sanity عند تغير قائمة المفضلة
  useEffect(() => {
    const fetchUpdatedProducts = async () => {
      if (!favoriteProduct || favoriteProduct.length === 0) {
        setUpdatedProducts([]);
        return;
      }

      setLoading(true);
      try {
        // استخراج معرفات المنتجات
        const ids = favoriteProduct.map(p => p?._id).filter(Boolean);
        if (ids.length === 0) {
          setUpdatedProducts([]);
          return;
        }

        // استعلام Sanity لجلب المنتجات بالمعرفات
        const query = `*[_type == "product" && _id in $ids]{
          ...,
          categories[]->{title, slug},
          images[]{
            asset->{url}
          }
        }`;
        const params = { ids };
        const products = await client.fetch(query, params);
        setUpdatedProducts(products);
      } catch (error) {
        console.error("Error fetching updated products:", error);
        // في حالة الخطأ، استخدم البيانات القديمة
        setUpdatedProducts(favoriteProduct as Product[]);
      } finally {
        setLoading(false);
      }
    };

    fetchUpdatedProducts();
  }, [favoriteProduct]); // تحديث عند تغير favoriteProduct

  const loadMore = () => {
    setVisibleProducts((prev) => Math.min(prev + 4, updatedProducts.length));
  };

  const loadLess = () => {
    setVisibleProducts(4);
  };

  const handleResetWishlist = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to reset your wishlist?"
    );
    if (confirmReset) {
      resetFavorite();
      toast.success("Wishlist reset successfully");
    }
  };

  // عرض حالة التحميل
  if (loading && updatedProducts.length === 0) {
    return (
      <Container className=" pb-50">
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-shop_dark_blue mx-auto mb-4"></div>
            <p className="text-gray-500">Loading wishlist...</p>
          </div>
        </div>
        <div className=" h-20"/>
      </Container>
    );
  }

  // المنتجات التي سيتم عرضها (المحدثة)
  const productsToDisplay = updatedProducts.length ? updatedProducts : (favoriteProduct as Product[]);

  return (
    <Container className=" pb-50">
      <div className="mb-6 md:mb-8">
        {/* الهيدر */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="relative">
              <Heart className="h-7 w-7 md:h-8 md:w-8 text-shop_light_orange" fill="currentColor" />
              <div className="absolute -top-0.5 -right-0.5 h-2 w-2 md:h-3 md:w-3 animate-pulse rounded-full bg-pink-900/40" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-xs md:text-sm text-gray-500">
                {productsToDisplay.length || 0} {productsToDisplay.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
          </div>
          
          {productsToDisplay.length > 0 && (
            <button
              onClick={handleResetWishlist}
              className="flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors active:scale-95"
            >
              <Trash2 size={14} className="md:w-4 md:h-4" />
              <span className="hidden sm:inline">Clear All</span>
            </button>
          )}
        </div>

        {productsToDisplay.length > 0 ? (
          <>
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <div className="sm:hidden bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-3">
                <h2 className="text-sm font-semibold text-gray-700">Wishlist Items</h2>
              </div>

              <div className="divide-y divide-gray-100">
                {productsToDisplay
                  .slice(0, visibleProducts)
                  .map((product: Product) => {
                    const isInStock = (product?.stock as number) > 0;
                    
                    const categories = Array.isArray(product?.categories) 
                      ? product.categories.map(cat => extractCategoryText(cat))
                      : [];
                    
                    return (
                      <div 
                        key={product?._id} 
                        className="p-4 hover:bg-gray-50/50 transition-colors relative"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                          {/* صورة المنتج واسمه */}
                          <div className="flex-1 flex items-start sm:items-center gap-3">
                            <button
                              onClick={() => {
                                removeFromFavorite(product?._id);
                                toast.success("Product removed from wishlist");
                              }}
                              className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 hover:text-red-600 transition-colors active:scale-90"
                              aria-label="Remove from wishlist"
                            >
                              <X size={18} />
                            </button>

                            {/* حاوية الصورة */}
                            <Link
                              href={`/product/${product?.slug?.current}`}
                              className="flex-shrink-0 relative"
                            >
                              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-gray-50 border">
                                {product?.images && product.images[0] && (
                                  <Image
                                    src={urlFor(product.images[0]).width(200).height(200).url()}
                                    alt={product?.name || "Product image"}
                                    height={112} width={112} unoptimized={true}
                                    className={`object-contain transition-transform duration-300 ${
                                      !isInStock ? "opacity-60 grayscale" : "hover:scale-105"
                                    }`}
                                    sizes="(max-width: 640px) 80px, 100px"
                                  />
                                )}
                                {!isInStock && (
                                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg">
                                    <span className="px-2 py-1 rounded-full text-xs font-bold bg-red-600 text-white">
                                      نفذت
                                    </span>
                                  </div>
                                )}
                              </div>
                            </Link>

                            {/* معلومات المنتج */}
                            <div className="flex-1 min-w-0">
                              <Link 
                                href={`/product/${product?.slug?.current}`}
                                className="group"
                              >
                                <h3 className="font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                                  {product?.name || "Unnamed Product"}
                                </h3>
                              </Link>
                              
                              <div className="mt-1 sm:hidden">
                                <div className="flex items-center gap-2 flex-wrap">
                                  {categories.slice(0, 1).map((cat, index) => (
                                    <span 
                                      key={index} 
                                      className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded"
                                    >
                                      {cat}
                                    </span>
                                  ))}
                                  {product?.variant && (
                                    <span className="text-xs text-gray-500">
                                      • {product.variant}
                                    </span>
                                  )}
                                </div>
                              </div>
                              
                              <div className="mt-1 sm:mt-0">
                                <span className="text-base sm:text-lg font-bold text-gray-900">
                                  {product?.price ? (
                                    <PriceFormatter amount={product.price} />
                                  ) : (
                                    "N/A"
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* معلومات إضافية للشاشات المتوسطة فما فوق */}
                          <div className="hidden sm:flex items-center gap-6">
                            <div className="w-32">
                              {categories.length > 0 && (
                                <p className="text-sm text-gray-600 line-clamp-2">
                                  {categories.join(", ")}
                                </p>
                              )}
                            </div>
                            <div className="w-24">
                              <span className="text-sm text-gray-600 capitalize">
                                {product?.variant || "Standard"}
                              </span>
                            </div>
                            <div className="w-28">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                isInStock
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {isInStock ? "In Stock" : "Out of Stock"}
                              </span>
                            </div>
                          </div>

                          {/* حالة المخزون للشاشات الصغيرة */}
                          <div className="sm:hidden">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                              isInStock
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}>
                              {isInStock ? "In Stock" : "Out of Stock"}
                            </span>
                          </div>

                          {/* أزرار الإجراءات */}
                          <div className="flex sm:flex-col items-center gap-2 sm:w-40">
                            <AddToCartButton 
                              product={product} 
                              className="flex-1 sm:w-full text-sm py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-0"
                              disabled={!isInStock}
                            />
                            <Link 
                              href={`/product/${product?.slug?.current}`}
                              className="flex items-center justify-center w-10 h-10 sm:w-full sm:h-10 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 transition-colors"
                              aria-label="View product details"
                            >
                              <Eye size={18} />
                              <span className="hidden sm:inline ml-2 text-sm">View</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* أزرار تحميل المزيد/أقل */}
            <div className="flex flex-col items-center gap-4 mt-6">
              {visibleProducts < productsToDisplay.length && (
                <>
                  <div className="text-sm text-gray-500">
                    Showing {visibleProducts} of {productsToDisplay.length} items
                  </div>
                  <Button 
                    onClick={loadMore}
                    variant="outline"
                    className="gap-2 px-6 border-gray-300 hover:bg-gray-50"
                  >
                    <ChevronDown size={16} />
                    Load More
                  </Button>
                </>
              )}

              {visibleProducts > 4 && visibleProducts >= productsToDisplay.length && (
                <>
                  <div className="text-sm text-gray-500">
                    Showing all {productsToDisplay.length} items
                  </div>
                  <Button 
                    onClick={loadLess}
                    variant="outline"
                    className="gap-2 px-6 border-gray-300 hover:bg-gray-50"
                  >
                    <ChevronUp size={16} />
                    Show Less
                  </Button>
                </>
              )}
            </div>
          </>
        ) : (
          // صفحة فارغة
          <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-6 px-4 text-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-rose-400/20 rounded-full blur-2xl" />
              <div className="relative">
                <Heart
                  className="h-20 w-20 md:h-24 md:w-24 text-shop_dark_blue"
                  strokeWidth={1}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Heart
                    className="h-12 w-12 md:h-16 md:w-16 text-shop_light_pink"
                    fill="currentColor"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2 max-w-sm">
              <h2 className="text-2xl font-bold text-gray-900">Your wishlist is empty</h2>
              <p className="text-gray-500 text-sm md:text-base">
                Save items you love for later. They'll appear here when you add them.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-4 ">
              <Button asChild size="lg" className="gap-2 bg-gradient-to-r from-shop_dark_blue to-shop_light_orange">
                <Link href="/">
                  <ShoppingBag size={18} />
                  Start Shopping
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
       <div className=" h-20"/>
    </Container>
  );
};

export default WishListProducts;
