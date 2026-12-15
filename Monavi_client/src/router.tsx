import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ContactsPage from "./pages/ContactsPage";
import CosmetologyPage from "./pages/CosmetologyPage";
import HairPage from "./pages/HairPage";
import MainPage from "./pages/MainPage";
import NotFoundPage from "./pages/NotFoundPage";
import ServicesPage from "./pages/ServicesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/main" replace /> },
      { path: "main", element: <MainPage /> },
      { path: "contacts", element: <ContactsPage /> },
      { path: "cosmetology", element: <CosmetologyPage /> },
      { path: "services/hair", element: <HairPage /> },
      { path: "*", element: <NotFoundPage /> },
      { path: "services", element: <ServicesPage /> },
    ],
  },
]);
