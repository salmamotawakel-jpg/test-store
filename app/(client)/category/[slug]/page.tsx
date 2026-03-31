import { client } from "@/sanity/lib/client";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { notFound } from "next/navigation";

// نوع محلي للمنتج مع فئات موسعة
type ExpandedProduct = {
  _id: string;
  name?: string;
  slug?: { current: string };
  images?: any[];
  price?: number;
  discount?: number;
  stock?: number;
  status?: string;
  categories?: Array<{ title: string; slug: { current: string } }>;
};

async function getCategoryBySlug(slug: string) {
  const query = `*[_type == "category" && slug.current == $slug][0]{ title, slug }`;
  return await client.fetch(query, { slug });
}

async function getProductsByCategory(slug: string): Promise<ExpandedProduct[]> {
  const query = `
    *[_type == "product" && references(*[_type == "category" && slug.current == $slug][0]._id)] {
      _id,
      name,
      slug,
      images,
      price,
      discount,
      stock,
      status,
      "categories": categories[]->{
        title,
        "slug": slug
      }
    }
  `;
  return await client.fetch(query, { slug });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return notFound();

  const products = await getProductsByCategory(slug);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-shop_dark_blue dark:text-shop_white">
          منتجات {category.title}
        </h1>
        <Link
          href="/"
          className="text-sm text-shop_light_green dark:text-shop_light_orange underline"
        >
          جميع المنتجات
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-12">
          لا توجد منتجات في هذه الفئة.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product as any} />
          ))}
          <div className="h-20"></div>
        </div>
      )}
      <div className="h-20"></div>
    </div>
    
          
  );
}