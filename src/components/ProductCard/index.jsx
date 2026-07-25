import { useCart } from "../../context/useCart";
import { findProductInCart } from "../../utils/findProductInCart";
import { findProductInWishlist } from "../../utils/findProductInWishlist";
import { useNavigate } from "react-router-dom";

export const ProductCard = ({ product }) => {
  const image = product.images?.[0] || "/vite.svg";

  const { cart, wishlist, cartDispatch } = useCart();

  const navigate = useNavigate();

  const isProductInCart = findProductInCart(cart, product.id);
  const isProductInWishlist = findProductInWishlist(wishlist, product.id);

  const onCartClick = (product) => {
    !isProductInCart
      ? cartDispatch({
          type: "ADD_TO_CART",
          payload: { product },
        })
      : navigate("/cart");
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="aspect-square overflow-hidden bg-slate-100">
        <img
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          src={image}
          alt={product.title}
          onError={(event) => {
            event.currentTarget.src = "/vite.svg";
          }}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="product-title mt-2 line-clamp-2 text-base font-semibold leading-6 text-slate-950">
          {product.title}
        </h3>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xl font-bold text-emerald-900">
            Rs. {product.price}
          </p>
          <button
            onClick={() =>
              isProductInWishlist
                ? navigate("/wishlist")
                : cartDispatch({
                    type: "ADD_TO_WISHLIST",
                    payload: { product },
                  })
            }
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition text-slate-600 ${
              isProductInWishlist
                ? "border-emerald-900 bg-emerald-900 text-white"
                : "border-slate-200 bg-white hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
            }`}
            type="button"
            aria-label={
              isProductInWishlist
                ? `Go to wishlist`
                : `Add ${product.title} to wishlist`
            }
          >
            <span className="material-symbols-outlined text-xl">favorite</span>
          </button>
        </div>

        <div className="mt-auto pt-6">
          <button
            onClick={() => onCartClick(product)}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-3xl bg-emerald-900 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800"
            type="button"
          >
            <span className="material-symbols-outlined text-xl">
              {isProductInCart ? "shopping_cart_checkout" : "shopping_cart"}
            </span>
            {isProductInCart ? "Go To Cart" : "Add To Cart"}
          </button>
        </div>
      </div>
    </article>
  );
};
