import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Movie from "./Pages/Movie";
import MovieDetails from "./Pages/MovieDetails";
import ProductDetails from "./pages/ProductDetails";
import Contact from "./Pages/Contact";
import AppLayout from "./layouts/DashboardLayout";
import ErrorPage from "./Pages/ErrorPage";
import { GetApiData } from "./services/GetAPIData";
import { GetMovieDetails } from "./services/GetMovieDetails";
import Blogs from "./pages/Blogs";
import Products from "./pages/Products";
import { GetProductData } from "./services/GetProductData";
import { GetProductDetails } from "./services/GetProductDetails";
import PostDetail from "./components/PostDetails";
import PostEdit from "./components/PostEdit";
import Login from "./pages/login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/",
      //element: (<ProtectedRoute> <AppLayout /> </ProtectedRoute>),
      element: (
  <ProtectedRoute>
    <AppLayout />
  </ProtectedRoute>
),
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <Home /> },
        { path: "about", element: <About /> },
        { path: "movie", element: <Movie />, loader: GetApiData },
        {
          path: "movie/:movieID",
          element: <MovieDetails />,
          loader: GetMovieDetails,
        },
        { path: "products", element: <Products />, loader: GetProductData },
        {
          path: "products/:ProductItemID",
          element: <ProductDetails />,
          loader: GetProductDetails,
        },
        { path: "blogs", element: <Blogs /> },
        { path: "blogs/:postID", element: <PostDetail /> },
        { path: "blogs/edit-post/:id", element: <PostEdit /> },
        { path: "contact", element: <Contact /> },
        { path: "login", element: <Login /> },
      ],
    },
    {
      path: "*",
      element: <ErrorPage />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
