import { createBrowserRouter, Navigate } from "react-router-dom";
import { api } from "../api/client";
import DashboardLayout from "../Layouts/DashboardLayout";
import Main from "../Layouts/Main";
import Login from "../Pages/Authentication/Login";
import Register from "../Pages/Authentication/Register";
import Cart from "../Pages/Books/Cart/Cart";
import ProductDetails from "../Pages/Books/ProductDetails";
import AllBuyers from "../Pages/Dashboard/Admin/AllBuyers/AllBuyers";
import AllSellers from "../Pages/Dashboard/Admin/AllSellers/AllSellers";
import ReportAdmin from "../Pages/Dashboard/Admin/ReportAdmin/ReportAdmin";
import DashboardIndex from "../Pages/Dashboard/DashboardIndex";
import MyOrders from "../Pages/Dashboard/Buyer/MyOrders/MyOrders";
import Payment from "../Pages/Dashboard/Buyer/Payment/Payment";
import AddProduct from "../Pages/Dashboard/Seller/AddProduct/AddProduct";
import MyBuyers from "../Pages/Dashboard/Seller/MyBuyers/MyBuyers";
import MyProducts from "../Pages/Dashboard/Seller/MyProducts/MyProducts";
import Faq from "../Pages/Faq/Faq";
import ContactUs from "../Pages/HomePage/ContactUs/ContactUs";
import Home from "../Pages/HomePage/Home/Home";
import Listings from "../Pages/Listings/Listings";
import NotFound from "../Pages/NotFound/NotFound";
import AdminRoute from "./AdminRoute";
import PrivateRoute from "./PrivateRoute";
import SellerRoute from "./SellerRoute";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Main></Main>,
        errorElement: <NotFound></NotFound>,
        children: [
            { index: true, element: <Home></Home> },
            { path: "/listings", element: <Listings></Listings> },
            // Old links to a category keep working.
            { path: "/categories/:name", element: <Navigate to="/listings" replace></Navigate> },
            {
                path: "/product/:productId",
                element: <ProductDetails></ProductDetails>,
                loader: async ({ params }) => (await api(`/products/${params.productId}`)).data
            },
            { path: "/cart", element: <Cart></Cart> },
            { path: "/faq", element: <Faq></Faq> },
            { path: "/contactUs", element: <ContactUs></ContactUs> },
        ],
    },
    { path: "/login", element: <Login></Login> },
    { path: "/register", element: <Register></Register> },
    {
        path: '/dashboard',
        element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
        errorElement: <NotFound></NotFound>,
        children: [
            { index: true, element: <DashboardIndex></DashboardIndex> },
            { path: "addproduct", element: <SellerRoute><AddProduct></AddProduct></SellerRoute> },
            { path: "myproduct", element: <SellerRoute><MyProducts></MyProducts></SellerRoute> },
            { path: "mybuyer", element: <SellerRoute><MyBuyers></MyBuyers></SellerRoute> },
            { path: "all-seller", element: <AdminRoute><AllSellers></AllSellers></AdminRoute> },
            { path: "all-buyer", element: <AdminRoute><AllBuyers></AllBuyers></AdminRoute> },
            { path: "reported-items", element: <AdminRoute><ReportAdmin></ReportAdmin></AdminRoute> },
            { path: "my-orders", element: <PrivateRoute><MyOrders></MyOrders></PrivateRoute> },
            { path: "payment/:id", element: <PrivateRoute><Payment></Payment></PrivateRoute> },
        ]
    },
    { path: "*", element: <NotFound></NotFound> },
]);
