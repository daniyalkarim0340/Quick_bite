import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Layout from "./src/Components/Layout/Layout";
import Resturant from "./src/pages/Resturant";
import NotFound from "./src/Components/UI/notfound";
import Home from "./src/pages/Home";
import Cart from "./src/pages/Cart";
import Login from "./src/pages/Login";
import Signup from "./src/pages/Signup";
import ForgotPassword from "./src/pages/ForgotPassword";
import ResetPassword from "./src/pages/ResetPassword";
import Googleauth from "./src/context/Googleauth";
import Detailpage from "./src/pages/Detailpage";
import Browsemenu from "./src/pages/browsemenu";
import SpecialOffer from "./src/pages/sepicaloffer";
import TrackOrder from "./src/pages/trackOrder";
import ProtectedRoute from "./src/pages/protected";
import OfferDetailPage from "./src/pages/offer.deatils";
import Dashboard from "./src/pages/admin/Dashboard";
import Users from "./src/pages/admin/Users";
import Categories from "./src/pages/admin/Categories";
import Products from "./src/pages/admin/Products";
import Orders from "./src/pages/admin/Orders";
import AdminLayout from "./src/Components/Layout/Adminlayout";
import Offers from "./src/pages/admin/offer";
import ProfileWrapper from "./src/Components/UI/ProfileWrapper";
import AdminProfile from "./src/pages/admin/AdminProfile";
import ReviewAdmin from "./src/pages/admin/review";
import Success from "./src/pages/payment/Success";
import CheckoutPage from "./src/pages/payment/Checkout";
import Getride from "./src/pages/getride";
import Partners from "./src/pages/partners";
import PartnerAdminPage from "./src/pages/admin/partner.admin";
import RiderAdminPage from "./src/pages/admin/rideradminpage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/restaurant",
        element: <Resturant />,
      },
      {
        path: "/special-offer",
        element: <SpecialOffer />,
      },
      {
        path: "/browsemenu",
        element: <Browsemenu />,
      },
      {
        path: "/track-order",
        element: (
          <ProtectedRoute>
            <TrackOrder />
          </ProtectedRoute>
        ),
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/Profile",
        element: (
          <ProtectedRoute>
            <ProfileWrapper />
          </ProtectedRoute>
        ),
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/forgotpassword",
        element: <ForgotPassword />,
      },
      {
        path: "/resetpassword/:token",
        element: <ResetPassword />,
      },
      {
        path: "/product/:id",
        element: <Detailpage />,
      },
      {
        path: "/offer/:id",
        element: (
          <ProtectedRoute>
            <OfferDetailPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/getride",
        element: <Getride />,
      },
      {
        path: "/partners",
        element: <Partners />,
      },
      {
        path: "/getride",
        element: <Getride />,
      },
      {
        path: "/partners",
        element: <Partners />,
      },
    ],
  },
  {
    path: "/auth/success",
    element: <Googleauth />,
  },
  {
    path: "/checkout",
    element: <CheckoutPage />,
  },
  {
    path: "/success",
    element: <Success />,
  },

  //adminRoutes
  {
    path: "/admin/dashboard",
    element: (
      <ProtectedRoute adminOnly={true}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "",
        element: <Dashboard />,
      },
      {
        path: "users",
        element: <Users />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
      {
        path: "offers",
        element: <Offers />,
      },
      {
        path: "reviews",
        element: <ReviewAdmin />,
      },
      {
        path: "partner",
        element: <PartnerAdminPage />,
      },
      {
        path: "rider",
        element: <RiderAdminPage />,
      },
      {
        path: "adminprofile",
        element: <AdminProfile />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
