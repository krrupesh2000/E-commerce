import { useCart } from "../../context/useCart";
import { useNavigate } from "react-router-dom";
import { getTotalCartAmmount } from "../../utils/getTotalCartAmmount";

export const PriceDetails = () => {
  const { cart } = useCart();
  const navigate = useNavigate();

  const totalCartAmmount = getTotalCartAmmount(cart);
  const deliveryCharge = cart?.length > 0 ? 50 : 0;

  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const displayRazorpay = async () => {
    const ok = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
    if (!ok) {
      alert("Failed to load payment SDK. Please try again later.");
      return;
    }

    try {
      const options = {
        key: "rzp_test_T3Iqx1qMm1Npjn",
        amount: (totalCartAmmount + deliveryCharge) * 100,
        currency: "INR",
        name: "Shop It",
        description: "Test Transaction",
        handler: function (response) {
          // response contains payment details from Razorpay
          console.log("Razorpay response:", response);
          navigate("/");
        },
      };

      if (!window.Razorpay) {
        alert("Payment SDK not available. Please try again later.");
        return;
      }

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error(error);
      alert("Unable to initiate payment. Please try again.");
    }
  };

  return (
    <div className="w-full rounded-4xl bg-white p-6 shadow-2xl ring-1 ring-slate-200">
      <div className="mb-5 rounded-3xl bg-emerald-950 px-5 py-4 text-white shadow-inner">
        <p className="text-xl font-semibold">Price Details</p>
        <p className="mt-1 text-sm text-emerald-200">
          Secure checkout with your selected items.
        </p>
      </div>

      <div className="space-y-4 border-b border-slate-200 pb-4">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <p>
            Price ({cart?.length ?? 0}) {cart?.length === 1 ? "item" : "items"}
          </p>
          <p className="font-semibold text-slate-950">Rs. {totalCartAmmount}</p>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-600">
          <p>Delivery Charge</p>
          <p className="font-medium text-slate-950">
            {deliveryCharge === 0 ? "Free" : `Rs. ${deliveryCharge}`}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-b border-slate-200 pb-4 text-lg font-semibold text-slate-950">
        <p>Total Amount</p>
        <p>Rs. {totalCartAmmount + deliveryCharge}</p>
      </div>

      <button
        onClick={displayRazorpay}
        type="button"
        className={`mt-6 w-full rounded-3xl px-5 py-3 text-sm font-semibold text-white transition ${
          totalCartAmmount === 0
            ? "bg-slate-300 text-slate-600 cursor-not-allowed"
            : "bg-emerald-900 hover:bg-emerald-800"
        }`}
        disabled={totalCartAmmount === 0}
      >
        Checkout
      </button>
    </div>
  );
};
