import { useNavigate } from "react-router-dom";
import { Navbar } from "../../components/Navbar";
import { useCart } from "../../context/useCart";
import { HorizontalProductCard } from "../../components/HorizontalProductCard";
import { PriceDetails } from "../../components/PriceDetails";

export const Cart = () => {
  const { cart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#eef7ef]">
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-4xl bg-white p-8 shadow-lg">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950">
            My Cart
          </h2>
          <p className="mt-2 text-slate-600">
            Review your selected items and update quantities before checkout.
          </p>
        </section>

        {cart?.length > 0 ? (
          <div className="grid gap-8 xl:grid-cols-[1.7fr_0.8fr]">
            <div className="space-y-4">
              {cart.map((product) => (
                <HorizontalProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="space-y-4">
              <PriceDetails />
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-8 w-full max-w-2xl rounded-4xl border border-dashed border-emerald-200 bg-white p-10 text-center text-slate-600 shadow-xl">
            <p className="text-2xl font-semibold text-slate-900">
              Your cart is empty.
            </p>
            <p className="mt-3 text-slate-600">
              Add items from the shop to see them here.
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
