import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import App from "./App";
import Dashboard from "./page/Dashboard/Dashboard";
import Analytics from "./page/Analytics/Analytics";
import Products from "./page/Products/Products";
import Orders from "./page/Orders/Orders";
import Customers from "./page/Customers/Customers";
import Team from "./page/Team/Team";
import Calendar from "./page/Calendar/Calendar";
import FAQ from "./page/FAQ/FAQ";
import Settings from "./page/Settings/Settings";
import BarChart from "./page/BarChart/BarChart";
import PieChart from "./page/PieChart/PieChart";
import LineChart from "./page/LineChart/LineChart";
import Geography from "./page/Geography/Geography";
import NotFound from "./page/NotFound/NotFound";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Dashboard />} />
      <Route path="analytics" element={<Analytics />} />
      <Route path="products" element={<Products />} />
      <Route path="orders" element={<Orders />} />
      <Route path="customers" element={<Customers />} />
      <Route path="team" element={<Team />} />
      
      <Route path="calendar" element={<Calendar />} />
      <Route path="faq" element={<FAQ />} />
      <Route path="settings" element={<Settings />} />

      <Route path="bar" element={<BarChart />} />
      <Route path="pie" element={<PieChart />} />
      <Route path="line" element={<LineChart />} />
      <Route path="geography" element={<Geography />} />

      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <DataProvider>
      <RouterProvider router={router} />
    </DataProvider>
  </React.StrictMode>
);
