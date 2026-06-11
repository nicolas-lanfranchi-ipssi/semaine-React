import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import Layout from './Layout'
import PageAccueil from './Pages/PageAccueil'
import PageRechercheLivre from './Pages/RechercheLivre';
import BookShow from "./Pages/BookShow";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <p>404</p>,
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <PageAccueil />,
      },
      {
        path: "/rechercher-un-livre",
        element: <PageRechercheLivre />,
      },
      {
        path: "/livre/:id",
        element: <BookShow />
      }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router} />
  </StrictMode>,
)
