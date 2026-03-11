import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { Toaster } from "sonner";
import Loading from "./components/Loading";
import ConfirmDialog from "./components/ConfirmDialog"
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster richColors position="top-right" />
    <Loading />
    <ConfirmDialog />
    <RouterProvider router={router} />
  </StrictMode>,
)
