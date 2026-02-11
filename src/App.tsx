import './App.css'
import { Outlet } from "react-router-dom";
import { useAuth } from './features/auth/authHook';
import { useEffect } from 'react';

export default function App() {
  const { hydrate } = useAuth();
  useEffect(() => hydrate(), []);
  return (
    <Outlet />
  )
}
