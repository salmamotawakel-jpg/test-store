"use client";

import { Search, X, Loader2, ShoppingBag, Star } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import PriceFormatter from "@/components/PriceFormatter";
import { searchProducts, SearchResult } from "@/sanity/searchService";
import { useDebounce } from "@/hooks/useDebounce";

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [popularSearches, setPopularSearches] = useState<string[]>([]);

  const debouncedQuery = useDebounce(query, 300);

  // جلب عمليات البحث الأخيرة من localStorage
  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // جلب عمليات البحث الشائعة (يمكن جلبها من API أو استخدام قائمة افتراضية)
  useEffect(() => {
    // يمكنك استبدال هذا بجلب البيانات من Sanity
    const popular = ["iPhone", "Samsung", "Laptop", "Headphones", "Watch"];
    setPopularSearches(popular);
  }, []);

  // حفظ عملية البحث الأخيرة
  const saveRecentSearch = useCallback((searchTerm: string) => {
    if (!searchTerm.trim()) return;
    
    const updated = [
      searchTerm,
      ...recentSearches.filter(s => s !== searchTerm)
    ].slice(0, 5);
    
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  }, [recentSearches]);

  // البحث عند تغيير query
  useEffect(() => {
    const performSearch = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }

      setLoading(true);
      try {
        console.log('Searching for:', debouncedQuery); // للتشخيص
        const searchResults = await searchProducts(debouncedQuery);
        console.log('Search results received:', searchResults); // للتشخيص
        setResults(searchResults);
      } catch (error) {
        console.error("Search failed:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [debouncedQuery]);

  // معالج البحث
  const handleSearch = useCallback((searchTerm: string) => {
    if (!searchTerm.trim()) return;
    
    saveRecentSearch(searchTerm);
    setQuery(searchTerm);
    // لا حاجة لإعادة التوجيه، سيتغير الـ query تلقائياً
  }, [saveRecentSearch]);

  // حذف البحث الأخير
  const removeRecentSearch = (index: number) => {
    const updated = recentSearches.filter((_, i) => i !== index);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  // مسح جميع عمليات البحث الأخيرة
  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("recentSearches");
  };

  // معالج إرسال البحث
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      handleSearch(query);
    }
  };

  return (
    <>
      {/* زر البحث */}
      <button
        onClick={() => setOpen(true)}
        className="
          flex items-center justify-center gap-2
          h-10
          px-4
          rounded-full
          bg-white
          border border-gray-200
          shadow-sm hover:shadow-md
          transition-all duration-200
          hover:scale-105 active:scale-95
        "
      >
        <span className="text-sm font-medium text-gray-700">بحث</span>
        <Search className="w-4 h-4 text-gray-600" />
      </button>

      {/* مودال البحث */}
      {open && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 md:pt-32 px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-in slide-in-from-top-5 duration-200">
            {/* الهيدر */}
            <div className="p-4 border-b">
              <form onSubmit={handleSubmit} className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="ابحث عن منتجات..."
                    className="w-full pr-10 pl-4 py-3 border rounded-xl text-right focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    autoFocus
                    dir="rtl"
                  />
                  {query && (
                    <button 
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  )}
                </div>
                <button 
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </form>
            </div>

            {/* النتائج */}
            <div className="max-h-[60vh] overflow-y-auto">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-3" />
                  <p className="text-gray-500">جاري البحث...</p>
                </div>
              ) : query.trim() ? (
                <>
                  {/* نتائج البحث */}
                  {results.length > 0 ? (
                    <div className="p-2">
                      <div className="px-3 py-2 text-sm font-medium text-gray-700">
                        نتائج البحث ({results.length})
                      </div>
                      {results.map((product) => (
                        <Link
                          key={product._id}
                          href={`/product/${product.slug}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group"
                        >
                          {product.images && product.images[0] && (
                            <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                              <Image
                                src={urlFor(product.images[0]).width(200).height(200).url()}
                                alt={product.name}
                                width={112} height={112} unoptimized={true}
                                className="object-contain group-hover:scale-110 transition-transform duration-300"
                                sizes="(max-width: 768px) 56px, 64px"
                              />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 line-clamp-1 group-hover:text-blue-600">
                              {product.name}
                            </h4>
                            {product.categories && Array.isArray(product.categories) && (
                              <div className="flex gap-1 mt-1">
                                {product.categories.slice(0, 2).map((cat, idx) => (
                                  <span 
                                    key={idx} 
                                    className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                                  >
                                    {cat}
                                  </span>
                                ))}
                              </div>
                            )}
                            <div className="flex items-center justify-between mt-2">
                              <span className="font-bold text-gray-900">
                                <PriceFormatter amount={product.price} />
                              </span>
                              {product.variant && (
                                <span className="text-xs text-gray-500 px-2 py-0.5 bg-gray-100 rounded">
                                  {product.variant}
                                </span>
                              )}
                            </div>
                          </div>
                          <ShoppingBag className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                      <Search className="w-12 h-12 text-gray-300 mb-4" />
                      <h3 className="text-lg font-medium text-gray-700 mb-2">لا توجد نتائج</h3>
                      <p className="text-gray-500 text-sm">
                        لم نعثر على منتجات تطابق "{query}"
                      </p>
                      <div className="mt-6">
                        <p className="text-sm text-gray-600 mb-3">جرب مصطلحات بحث أخرى:</p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {popularSearches.slice(0, 4).map((term) => (
                            <button
                              key={term}
                              onClick={() => handleSearch(term)}
                              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors hover:scale-105"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="p-4">
                  {/* عمليات البحث الأخيرة */}
                  {recentSearches.length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-medium text-gray-700">عمليات البحث الأخيرة</h3>
                        <button
                          onClick={clearRecentSearches}
                          className="text-xs text-red-500 hover:text-red-700 transition-colors"
                        >
                          مسح الكل
                        </button>
                      </div>
                      <div className="space-y-1">
                        {recentSearches.map((search, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg group"
                          >
                            <button
                              onClick={() => handleSearch(search)}
                              className="flex items-center gap-2 flex-1 text-right"
                            >
                              <Search className="w-4 h-4 text-gray-400" />
                              <span className="text-gray-700">{search}</span>
                            </button>
                            <button
                              onClick={() => removeRecentSearch(index)}
                              className="p-1 hover:bg-gray-200 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-4 h-4 text-gray-500" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                 
                  {/* رسالة بدء البحث */}
                  {recentSearches.length === 0 && (
                    <div className="text-center py-8">
                      <Star className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-700 mb-2">ابدأ البحث</h3>
                      <p className="text-gray-500 text-sm">
                        اكتب اسم المنتج أو الفئة للعثور على ما تبحث عنه
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}


