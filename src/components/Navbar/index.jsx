import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/useCart";
import { useState } from "react";
import { useLogin } from "../../context/useLogin";

export const Navbar = () => {
  const navigate = useNavigate();
  const { cart, wishlist } = useCart();

  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const { token, loginDispatch } = useLogin();

  const onAccountToggle = () => setIsAccountOpen((current) => !current);

  const onLoginClick = () => {
    if (token?.access_token) {
      localStorage.removeItem("token");
      loginDispatch({
        type: "LOGOUT",
      });
    }

    setIsAccountOpen(false);
    navigate("/auth/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-emerald-950/10 bg-green-900 shadow-lg backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-left text-xl font-bold tracking-normal text-white transition hover:text-emerald-200"
        >
          Shop it
        </button>

        <nav className="ml-auto flex items-center gap-3 relative">
          <button
            onClick={() => navigate("/wishlist")}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            type="button"
            aria-label="Wishlist"
          >
            <span className="material-symbols-outlined text-2xl">favorite</span>
            {wishlist?.length > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[0.65rem] font-semibold text-white">
                {wishlist.length}
              </span>
            )}
          </button>
          <button
            onClick={() => navigate("/cart")}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            type="button"
            aria-label="Cart"
          >
            <span className="material-symbols-outlined text-2xl">
              shopping_cart
            </span>
            {cart?.length > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[0.65rem] font-semibold text-white">
                {cart.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onAccountToggle}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Account"
            aria-expanded={isAccountOpen}
          >
            <span className="material-symbols-outlined text-2xl">
              account_circle
            </span>
          </button>

          {isAccountOpen && (
            <div className="absolute right-0 top-full mt-3 w-44 rounded-3xl border border-emerald-200 bg-white p-3 shadow-2xl">
              <button
                type="button"
                onClick={onLoginClick}
                className="w-full rounded-3xl bg-emerald-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                {token?.access_token ? "Logout" : "Login"}
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};
