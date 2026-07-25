import { Navbar } from "../../components/Navbar";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "../../components/ProductCard";
import { getAllProducts } from "../../api/getAllProducts";
import { getAllCategories } from "../../api/getAllCategories";
import { getProductsByCategory } from "../../utils/getProductsByCategory";

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const [data, categories] = await Promise.all([
          getAllProducts(),
          getAllCategories(),
        ]);

        const visibleCategories = Array.isArray(categories)
          ? categories
              .map((category) => ({
                ...category,
                name: String(category.name || "").trim(),
              }))
              .filter((category) => category.name)
              .filter(
                (category) =>
                  !category.name.toLowerCase().includes("usado") &&
                  category.name.toLowerCase() !== "all",
              )
              .filter(
                (category, index, self) =>
                  self.findIndex(
                    (item) =>
                      item.name.trim().toLowerCase() ===
                      category.name.trim().toLowerCase(),
                  ) === index,
              )
              .sort((a, b) => a.name.localeCompare(b.name))
          : [];

        setCategories([
          { id: "all", name: "All", description: "All products" },
          ...visibleCategories,
        ]);
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load products", error);
        setErrorMessage(
          "We could not load the products right now. Please try again shortly.",
        );
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const onCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const filterByCategories = useMemo(
    () => getProductsByCategory(products, selectedCategory),
    [products, selectedCategory],
  );

  return (
    <div className="min-h-screen bg-[#ecf7ef]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="mb-8 rounded-4xl bg-white p-8 shadow-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950">
                Products
              </h2>
            </div>
            {!isLoading && filterByCategories.length > 0 && (
              <p className="text-sm font-medium text-emerald-900">
                {filterByCategories.length} items available
              </p>
            )}
          </div>
        </section>

        <div className="flex flex-wrap justify-center gap-3 pb-6">
          {categories?.length > 0 &&
            categories.map((category) => {
              const normalized = category.name.trim().toLowerCase();
              const isActive =
                selectedCategory.trim().toLowerCase() === normalized;

              return (
                <button
                  type="button"
                  key={category.id}
                  onClick={() => onCategoryClick(category.name)}
                  className={`rounded-full border px-5 py-3 text-sm font-semibold transition duration-300 ${
                    isActive
                      ? "border-emerald-900 bg-emerald-900 text-white shadow-lg"
                      : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                className="h-96 animate-pulse rounded-3xl bg-white shadow-sm"
                key={index}
              />
            ))}
          </div>
        )}

        {!isLoading && errorMessage && (
          <div className="rounded-[1.75rem] border border-rose-200 bg-rose-50 p-8 text-center text-rose-700 shadow-lg">
            {errorMessage}
          </div>
        )}

        {!isLoading && !errorMessage && filterByCategories.length === 0 && (
          <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600 shadow-lg">
            No products found.
          </div>
        )}

        {!isLoading && !errorMessage && filterByCategories.length > 0 && (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filterByCategories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
};
