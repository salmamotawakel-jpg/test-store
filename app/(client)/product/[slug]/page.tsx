import AddToCartButton from "@/components/AddToCartButton";
import Container from "@/components/Container";
import FavoriteButton from "@/components/FavoriteButton";
import ImageView from "@/components/ImageView";
import PriceView from "@/components/PriceView";
import ProductCharacteristics from "@/components/ProductCharacteristics";
import { getProductBySlug } from "@/sanity/queries";
import { CornerDownLeft, StarIcon, Truck, Share2, HelpCircle, GitCompare } from "lucide-react";
import { notFound } from "next/navigation";
import React from "react";

const SingleProductPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return notFound();
  }
  
  return (
    <Container className="py-4 md:py-10 pb-32">
      {/* تصميم للشاشات الصغيرة */}
      <div className="block md:hidden">
        {/* صورة المنتج - تأكد أن ImageView متجاوب */}
        {product?.images && (
          <div className="mb-4">
            <ImageView images={product?.images} isStock={product?.stock} />
          </div>
        )}
        
        {/* معلومات المنتج الأساسية */}
        <div className="mb-6">
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-gray-900">{product?.name}</h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, index) => (
                  <StarIcon
                    key={index}
                    size={14}
                    className="text-yellow-400"
                    fill="#fbbf24"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">(120 تقييم)</span>
              <span className={`ml-auto px-2 py-1 text-xs font-medium rounded-full ${product?.stock === 0 ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
                {(product?.stock as number) > 0 ? "متوفر" : "غير متوفر"}
              </span>
            </div>
          </div>
        </div>
        
        {/* السعر */}
        <div className="mb-6 p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <PriceView
              price={product?.price}
              discount={product?.discount}
              className="text-2xl font-bold text-gray-900"
            />
            <FavoriteButton showProduct={true} product={product} />
          </div>
          <AddToCartButton 
            product={product} 
            className="w-full py-3 text-base font-medium"
          />
        </div>
        
        {/* الخصائص الأساسية */}
        <div className="mb-6">
          <ProductCharacteristics product={product} />
        </div>
        
        {/* الوصف */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-900">الوصف</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {product?.description}
          </p>
        </div>
        
        {/* أزرار سريعة */}
        <div className="mb-6">
          <div className="grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <GitCompare size={18} />
              <span className="text-sm">مقارنة</span>
            </button>
            <button className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Share2 size={18} />
              <span className="text-sm">شارك</span>
            </button>
            <button className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <HelpCircle size={18} />
              <span className="text-sm">سؤال</span>
            </button>
            <button className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Truck size={18} />
              <span className="text-sm">توصيل</span>
            </button>
          </div>
        </div>
        
        {/* معلومات التوصيل والعودة */}
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
            <Truck size={24} className="text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-1">توصيل مجاني</h4>
              <p className="text-sm text-blue-700">
                أدخل الرمز البريدي للتحقق من إمكانية التوصيل
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl">
            <CornerDownLeft size={24} className="text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-green-900 mb-1">إرجاع مجاني</h4>
              <p className="text-sm text-green-700">
                إرجاع مجاني خلال 3 ايام
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="h-10"></div>
      
      {/* تصميم للشاشات المتوسطة والكبيرة */}
      <div className="hidden md:flex flex-col md:flex-row gap-10">
        {product?.images && (
          <div className="w-full md:w-1/2">
            <ImageView images={product?.images} isStock={product?.stock} />
          </div>
        )}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{product?.name}</h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, index) => (
                  <StarIcon
                    key={index}
                    size={16}
                    className="text-yellow-400"
                    fill="#fbbf24"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">(120 تقييم)</span>
            </div>
            <p className="text-gray-600 text-sm md:text-base">
              {product?.description}
            </p>
          </div>
          
          <div className="space-y-3 border-t border-b border-gray-200 py-6">
            <PriceView
              price={product?.price}
              discount={product?.discount}
              className="text-xl md:text-2xl font-bold"
            />
            <span className={`px-4 py-2 text-sm font-medium rounded-full inline-block ${product?.stock === 0 ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
              {(product?.stock as number) > 0 ? "متوفر في المخزون" : "غير متوفر"}
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <AddToCartButton product={product} />
            <FavoriteButton showProduct={true} product={product} />
          </div>
          
          <ProductCharacteristics product={product} />
          
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-6">
            <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-gray-50">
              <GitCompare size={18} />
              <span>مقارنة الألوان</span>
            </button>
            <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-gray-50">
              <HelpCircle size={18} />
              <span>اطرح سؤالاً</span>
            </button>
            <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-gray-50">
              <Truck size={18} />
              <span>التوصيل والإرجاع</span>
            </button>
            <button className="flex  items-center gap-2 text-sm text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-gray-50">
              <Share2 size={18} />
              <span>مشاركة</span>
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="border border-blue-200 bg-blue-50 rounded-xl p-4 flex items-start gap-3">
              <Truck size={28} className="text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-blue-900 mb-1">توصيل مجاني</h4>
                <p className="text-sm text-blue-700">
                  أدخل الرمز البريدي للتحقق من إمكانية التوصيل
                </p>
              </div>
            </div>
            
            <div className="border  border-green-200 bg-green-50 rounded-xl p-4 flex items-start gap-3">
              <CornerDownLeft size={28} className="text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-green-900 mb-1">إرجاع مجاني</h4>
                <p className="text-sm text-green-700 ">
                  إرجاع مجاني خلال 3 يوم
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="h-20"></div>
    </Container>
  );
};

export default SingleProductPage;
