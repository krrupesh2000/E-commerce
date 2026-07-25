export const getProductsByCategory = (products, category) => {
  if (!Array.isArray(products)) {
    return [];
  }

  const selectedCategory = String(category || "all")
    .trim()
    .toLowerCase();
  if (!selectedCategory || selectedCategory === "all") {
    return products;
  }

  return products.filter((product) => {
    const name = String(product?.category?.name || "")
      .trim()
      .toLowerCase();
    const slug = String(product?.category?.slug || "")
      .trim()
      .toLowerCase();
    const id = String(product?.category?.id || "")
      .trim()
      .toLowerCase();
    return [name, slug, id].includes(selectedCategory);
  });
};
