import { useCart } from "../../context/useCart";

export const HorizontalProductCard = ({ product }) => {
  const { cartDispatch } = useCart();

  const increment = () =>
    cartDispatch({ type: "INCREMENT_QTY", payload: { id: product.id } });
  const decrement = () => {
    if ((product.quantity || 1) > 1) {
      cartDispatch({ type: "DECREMENT_QTY", payload: { id: product.id } });
    }
  };

  const remove = () => {
    if (window.confirm("Remove this item from cart?")) {
      cartDispatch({ type: "REMOVE_FROM_CART", payload: { id: product.id } });
    }
  };

  const moveToWishlist = () => {
    if (window.confirm("Move this item to wishlist?")) {
      cartDispatch({ type: "MOVE_TO_WISHLIST", payload: { id: product.id } });
    }
  };

  const image = product.image || product.images?.[0] || "/vite.svg";
  const title = product.title || product.name || "Product";

  return (
    <div className="flex flex-col gap-4 overflow-hidden rounded-4xl border border-slate-200 bg-white p-4 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl lg:flex-row lg:items-center">
      <div className="relative h-56 overflow-hidden rounded-[1.75rem] bg-slate-100 lg:h-40 lg:w-40">
        <img
          className="h-full w-full object-cover"
          src={image}
          alt={title}
          onError={(event) => {
            event.currentTarget.src = "/vite.svg";
          }}
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 px-0 lg:px-4">
        <div>
          <div className="text-lg font-semibold text-slate-950">{title}</div>
          <div className="mt-3 space-y-3 text-slate-600">
            {product.description && (
              <p className="line-clamp-3 text-sm leading-6">
                {product.description}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xl font-bold text-emerald-900">
                Rs. {product.price}
              </p>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-900">
                Qty {product.quantity || 1}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-[1.75rem] bg-emerald-50 p-4 text-slate-700 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm uppercase tracking-wide text-emerald-900">
            Quantity
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-2 py-1 shadow-sm">
            <button
              onClick={decrement}
              className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-900 transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:opacity-50"
              aria-disabled={(product.quantity || 1) <= 1}
              disabled={(product.quantity || 1) <= 1}
              type="button"
            >
              -
            </button>
            <span className="min-w-8 text-center text-sm font-semibold">
              {product.quantity || 1}
            </span>
            <button
              onClick={increment}
              className="h-10 w-10 rounded-full bg-emerald-900 text-white transition hover:bg-emerald-800"
              type="button"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={remove}
            className="w-full rounded-3xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 sm:w-auto"
          >
            Remove
          </button>
          <button
            type="button"
            onClick={moveToWishlist}
            className="w-full rounded-3xl bg-emerald-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 sm:w-auto"
          >
            Move to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};
