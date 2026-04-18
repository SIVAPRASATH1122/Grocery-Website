import React from "react";
import Home from "./components/Home/Home";
import Fruits from "./components/Fruits/Fruits";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dairy from "./components/Dairy/Dairy";
import SeaFood from "./components/SeaFood/SeaFood";
import AllProducts from "./components/AllProducts/AllProducts";
import Layout from "./components/Layout/Layout";

// Router setup
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Home />
      },

      {
    path: "/fruits",
    element: <Fruits />
  },
  {
    path: "/dairy", 
    element: <Dairy />
  },
  {
    path: "/seafood", 
    element: <SeaFood />
  },
  {
    path: "/allproducts", 
    element: <AllProducts />
  }

    ]
  },
  
]);

// App component
const App = () => {
  return <RouterProvider router={router} />;
};

export default App;