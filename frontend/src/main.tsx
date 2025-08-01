import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Route, Routes} from "react-router";
import App from './App.tsx'
import './index.css'
import {AuthProvider} from "@context/Auth/AuthProvider.tsx";

const root = document.getElementById('root')

createRoot(root!).render(
  <StrictMode>
      <BrowserRouter>
          <AuthProvider>
              <Routes>
                  <Route path="/*" element={<App />}/>
              </Routes>
          </AuthProvider>
      </BrowserRouter>
  </StrictMode>,
)
