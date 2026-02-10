import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../pages/Home/Home";
import Blog from "../pages/Blog/Blog";
import Aboutus from "../pages/Aboutus/Aboutus";
import NotFound from "../pages/NotFound/NotFound";
import BlogDetails from "../pages/BlogDetails/BlogDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      // make home default page

      { index: true, element: <Home /> },
      { path: "/blog", element: <Blog /> },
      { path: "/aboutus", element: <Aboutus /> },
      // { path: "/blogdetails/:slug", element: <BlogDetails /> },
      { path: "/blog/:slug", element: <BlogDetails /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
