import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Categorynews from "../pages/Categorynews";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import NewsDetails from "../pages/NewsDetails";
import PrivateRoute from "../provider/PrivateRoute";
import Loading from "../pages/Loading";

const router=createBrowserRouter(
    [
        {
            path:"/",
            element:<HomeLayout></HomeLayout>,
            children:[
                {
                    path:"",
                    element:<Home></Home>
                },
                {
                    path:"/category/:id",
                    element:<Categorynews></Categorynews>,
                    loader: ()=>fetch("/news.json"),
                    hydrateFallbackElement:<Loading></Loading>
                }
            ]
        },
        {
            path:"/auth",
            element:<AuthLayout></AuthLayout>,
            children:[
                {
                    path:"/auth/login",
                    element:<Login></Login>
                },
                {
                    path:"/auth/register",
                    element:<Register></Register>
                },
            ]
        },
        {
            path:"/news-details/:id",
            element:
            <PrivateRoute>
                <NewsDetails></NewsDetails>
            </PrivateRoute>,
            loader:()=>fetch("/news.json"),
            hydrateFallbackElement:<Loading></Loading>
        },
        {
            path:"/*",
            element:<h1>Error</h1>
        }
    ]
);

export default router;