import { RouterProvider, createBrowserRouter } from "react-router";

import './App.css';
import Layout from './Layout';
import Home from "./Home";
import NotFound from './NotFound';
import Blog from './Blog';
import Article from './Article';
import About from './About';
import Privacy from './Privacy';

export default function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
         {
          path: "home/:slug",
          element: <Privacy />
        },
        {
          path: "blog",
          element: <Blog />
        },
        {
          path: "blog/:slug",
          element: <Article />
        },
        {
          path: "about",
          element: <About />
        },
        {
          path: "*",
          element: <NotFound />
        }
      ]
    }
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}