import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ReactDOM from "react-dom";

// Polyfill ReactDOM.findDOMNode for React 19 compatibility with react-quill
if (!ReactDOM.findDOMNode) {
  ReactDOM.findDOMNode = (node) => {
    if (!node) return null;
    if (node instanceof HTMLElement) return node;
    return node;
  };
}

import "./index.css";
import { RouterProvider } from "react-router";
import router from "../router.jsx";
import { CartProvider } from "./context/CartContext";
import { AUTHPROVIDER } from "./context/AuthContext.jsx";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./i18n/i18n";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AUTHPROVIDER>
      <CartProvider>
        <RouterProvider router={router}></RouterProvider>
        <Toaster position="top-right" />
      </CartProvider>
    </AUTHPROVIDER>
    <Analytics />
    <SpeedInsights />
  </StrictMode>,
);
