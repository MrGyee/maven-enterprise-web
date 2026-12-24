import { getCategories } from "@/lib/data/categories";
import { getBrands } from "@/lib/data/brands";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { ProductForm } from "@/components/admin/products/product-form";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const [categories, brands] = await Promise.all([getCategories(), getBrands()]);
  return (
    <div>
      <AdminListHeader title="Add Product" description="Create a new product in the catalogue." />
      <div className="mt-6">
        <ProductForm categories={categories} brands={brands} />
      </div>
    </div>
  );
}
