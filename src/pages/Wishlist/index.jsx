import { useNavigate } from "react-router-dom";
import { Navbar } from "../../components/Navbar";
import { useCart } from "../../context/useCart";

export const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist, cartDispatch } = useCart();

  const moveToCart = (product) => {
    cartDispatch({
      type: "MOVE_TO_CART_FROM_WISHLIST",
      payload: { id: product.id },
    });
    navigate("/cart");
  };

  const removeFromWishlist = (product) => {
    cartDispatch({ type: "REMOVE_FROM_WISHLIST", payload: { id: product.id } });
  };

  return (
    <div className="min-h-screen bg-[#eef7ef]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-4xl bg-white p-8 shadow-lg">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950">
            My Wishlist
          </h2>
          <p className="mt-2 text-slate-600">
            Save the products you love and move them to cart anytime.
          </p>
        </section>

        {wishlist?.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {wishlist.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="aspect-4/3 overflow-hidden rounded-t-4xl bg-slate-100">
                  <img
                    src={product.image || product.images?.[0] || "/vite.svg"}
                    alt={product.title || product.name}
                    className="h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.src = "/vite.svg";
                    }}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950">
                      {product.title || product.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {product.category?.name || "Product"}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xl font-bold text-emerald-900">
                      Rs. {product.price}
                    </p>
                    <button
                      type="button"
                      onClick={() => moveToCart(product)}
                      className="rounded-3xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
                    >
                      Move to Cart
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product)}
                    className="rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-4xl border border-dashed border-emerald-200 bg-white p-10 text-center text-slate-600 shadow-xl">
            <p className="text-2xl font-semibold text-slate-900">
              Your wishlist is empty.
            </p>
            <p className="mt-3 text-slate-600">
              Browse products and add items you love.
            </p>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="mt-8 rounded-3xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
