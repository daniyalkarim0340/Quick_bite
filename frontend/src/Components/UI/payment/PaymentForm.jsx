import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { api } from "../../../api/apiinstance";
import Button from "../Button";
import { joinOrder, getSocket } from "../../../socket";

const CURRENCY_SYMBOLS = {
  PKR: "Rs",
  USD: "$",
  EUR: "€",
  GBP: "£",
  AED: "AED",
};

const PaymentForm = ({
  totalAmount,
  paymentAmount,
  paymentCurrency = "PKR",
  clientSecret,
  orderId,
  trackingId,
}) => {
  const { t } = useTranslation();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [cardholderName, setCardholderName] = useState("");
  const [email, setEmail] = useState("");
  const [elementsReady, setElementsReady] = useState({
    cardNumber: false,
    expiry: false,
    cvc: false,
  });
  const allElementsReady =
    elementsReady.cardNumber && elementsReady.expiry && elementsReady.cvc;
  const [mountTimedOut, setMountTimedOut] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    joinOrder(orderId);
    const socket = getSocket();
    const onPaid = ({ action, order }) => {
      if (action === "paid" && order?._id === orderId) {
        const qs = new URLSearchParams({ redirect_status: "succeeded" });
        if (trackingId) qs.set("trackingId", trackingId);
        navigate(`/success?${qs}`);
      }
    };
    socket.on("order:event", onPaid);
    return () => socket.off("order:event", onPaid);
  }, [orderId, trackingId, navigate]);

  useEffect(() => {
    if (allElementsReady) return;
    const timer = setTimeout(() => {
      setMountTimedOut(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, [allElementsReady]);

  const showMountWarning = !allElementsReady && mountTimedOut;

  const stripeElementStyle = {
    style: {
      base: {
        fontSize: "16px",
        lineHeight: "24px",
        color: "#1f2937",
        "::placeholder": { color: "#6B7280" },
      },
      invalid: {
        color: "#dc2626",
      },
    },
  };

  const handleStripeElementChange = (event) => {
    if (event.error?.message) {
      setErrorMsg(event.error.message);
    } else {
      setErrorMsg(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements || !clientSecret) {
      setErrorMsg(t("payment.serviceLoading"));
      return;
    }
    if (
      !elementsReady.cardNumber ||
      !elementsReady.expiry ||
      !elementsReady.cvc
    ) {
      setErrorMsg(t("payment.cardInputsLoading"));
      return;
    }
    if (!cardholderName.trim() || !email.trim()) {
      setErrorMsg(t("payment.enterNameEmail"));
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErrorMsg(t("payment.validEmail"));
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const cardNumberElement = elements.getElement(CardNumberElement);
    if (!cardNumberElement) {
      setErrorMsg(t("payment.cardNotReady"));
      setIsLoading(false);
      return;
    }

    try {
      const { paymentIntent, error } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardNumberElement,
            billing_details: {
              name: cardholderName.trim(),
              email: email.trim(),
            },
          },
        },
        { handleActions: true }
      );

      if (error) {
        if (error.code === "resource_missing") {
          setErrorMsg(t("payment.sessionMismatch"));
          return;
        }
        if (
          error.type === "card_error" ||
          error.type === "validation_error"
        ) {
          setErrorMsg(error.message);
        } else {
          setErrorMsg(
            error.message ||
              t("payment.failed")
          );
        }
        return;
      }

      if (paymentIntent?.status === "succeeded") {
        setSuccessMsg(t("payment.success"));
        try {
          await api.post(`/orders/${orderId}/mark-paid`);
          console.log("Order marked as paid successfully");
        } catch (err) {
          console.error("Failed to mark order as paid:", err);
        }
        navigate(`/success?redirect_status=succeeded${trackingId ? `&trackingId=${trackingId}` : ""}`);
        return;
      }

      if (paymentIntent?.status === "processing") {
        setSuccessMsg(t("payment.processing"));
        return;
      }

      if (paymentIntent?.status === "requires_payment_method") {
        setErrorMsg(t("payment.useAnotherCard"));
      } else {
        setErrorMsg(t("payment.couldNotComplete"));
      }
    } catch {
      setErrorMsg(t("payment.requestFailed"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Billing details */}
      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">
            {t("payment.cardholderName")}
          </label>
          <input
            type="text"
            value={cardholderName}
            onChange={(e) => setCardholderName(e.target.value)}
            placeholder={t("payment.namePlaceholder")}
            className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#E63946]"
            autoComplete="cc-name"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">
            {t("payment.email")}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("payment.emailPlaceholder")}
            className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#E63946]"
            autoComplete="email"
          />
        </div>
      </div>

      {/* Card inputs */}
      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">
            {t("payment.cardNumber")}
          </label>
          <div className="min-h-[46px] rounded-xl border border-gray-200 bg-white px-3 py-3">
            <CardNumberElement
              options={{
                ...stripeElementStyle,
                placeholder: "1234 1234 1234 1234",
              }}
              onChange={handleStripeElementChange}
              onReady={() =>
                setElementsReady((prev) => ({ ...prev, cardNumber: true }))
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">
              {t("payment.expiryDate")}
            </label>
            <div className="min-h-[46px] rounded-xl border border-gray-200 bg-white px-3 py-3">
              <CardExpiryElement
                options={{
                  ...stripeElementStyle,
                  placeholder: "MM / YY",
                }}
                onChange={handleStripeElementChange}
                onReady={() =>
                  setElementsReady((prev) => ({ ...prev, expiry: true }))
                }
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">
              {t("payment.cvc")}
            </label>
            <div className="min-h-[46px] rounded-xl border border-gray-200 bg-white px-3 py-3">
              <CardCvcElement
                options={{
                  ...stripeElementStyle,
                  placeholder: "CVC",
                }}
                onChange={handleStripeElementChange}
                onReady={() =>
                  setElementsReady((prev) => ({ ...prev, cvc: true }))
                }
              />
            </div>
          </div>
        </div>
      </div>

      {showMountWarning && (
        <div className="rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs text-amber-700">
          {t("payment.cardFieldsNotLoaded")}
        </div>
      )}

      <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs text-blue-700">
        {t("payment.testCardInfo")}
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-red-500 text-xs font-bold">!</span>
          </div>
          <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
        </div>
      )}

      {successMsg && (
        <div className="flex items-start gap-2.5 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
          <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-green-600 text-xs font-bold">✓</span>
          </div>
          <p className="text-sm text-green-700 font-medium">{successMsg}</p>
        </div>
      )}

      <Button
        type="submit"
        loading={isLoading}
        disabled={!stripe || !clientSecret}
        className={`w-full py-3.5 rounded-xl text-sm font-semibold text-white transition active:scale-[0.98] ${
          isLoading || !stripe || !clientSecret
            ? "bg-[#E63946]/60"
            : "bg-[#E63946] hover:bg-[#D62839]"
        }`}
      >
        {isLoading
          ? t("payment.processingBtn")
          : paymentAmount !== null && paymentAmount !== undefined
            ? `${t("payment.pay")} ${CURRENCY_SYMBOLS[paymentCurrency] || paymentCurrency} ${Number(paymentAmount).toFixed(2)}`
            : totalAmount !== null && totalAmount !== undefined
              ? `${t("payment.pay")} ${Number(totalAmount).toFixed(2)}`
              : t("payment.pay")}
      </Button>

      <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400">
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
            clipRule="evenodd"
          />
        </svg>
        {t("payment.sslProtected")}
      </div>
    </form>
  );
};

export default PaymentForm;
