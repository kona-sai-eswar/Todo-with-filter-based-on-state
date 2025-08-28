import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// import App from "./App";
import Home from "./Home";
import Dashboard from "./Dashboard";
import Reports from "./Reports";
import FinancialData from "./FinancialData";
import Settings from "./Settings";
import About from './About';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // Main layout with an <Outlet/>
    children: [
      { path: "home", element: <Home /> },
      {
        path: "dashboard",
        element: <Dashboard />,
        children: [
          { path: "reports", element: <Reports /> },
          { path: "financial-data", element: <FinancialData /> }
        ]
      },
      { path: "settings", element: <Settings /> }
    ]
  },

  {
    path:"/about",
    element:<About/>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    {/* <App/> */}
  </StrictMode>,
)
