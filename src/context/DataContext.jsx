import React, { createContext, useContext, useState, useEffect } from "react";
import { Snackbar, Alert } from "@mui/material";
import { allOrders, customers as initialCustomers, products as initialProducts } from "../data/globalData";

const DataContext = createContext(null);

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("nextrade_orders");
    return saved ? JSON.parse(saved) : allOrders;
  });

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem("nextrade_customers");
    return saved ? JSON.parse(saved) : initialCustomers;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("nextrade_products");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  useEffect(() => {
    localStorage.setItem("nextrade_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("nextrade_customers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem("nextrade_products", JSON.stringify(products));
  }, [products]);

  const [snackbar, setSnackbar] = useState(
    /** @type {{ open: boolean, message: string, severity: import("@mui/material").AlertColor, key: number }} */
    ({ open: false, message: "", severity: "success", key: 0 })
  );

  /**
   * @param {string} message 
   * @param {import("@mui/material").AlertColor} [severity]
   */
  const showToast = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity, key: Date.now() });
  };
  const handleCloseSnackbar = () => setSnackbar((prev) => ({ ...prev, open: false }));

  const addOrder = (newOrderData) => {
    try {
      if (!newOrderData.product || !newOrderData.customer || !newOrderData.amount) return;

      const orderToAdd = {
        id: `ORD-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`,
        customer: newOrderData.customer,
        email: newOrderData.customer.trim().split(" ")[0].toLowerCase() + "@example.com",
        product: newOrderData.product,
        amount: parseFloat(newOrderData.amount) || 0,
        status: newOrderData.status || "Processing",
        date: new Date().toISOString().slice(0, 10),
        items: 1,
      };

      setOrders((prev) => [orderToAdd, ...prev]);

      setCustomers((prev) => {
        const existingIdx = prev.findIndex(
          (c) => c.name?.toLowerCase().trim() === newOrderData.customer?.toLowerCase().trim()
        );

        if (existingIdx >= 0) {
          const updatedCustomers = [...prev];
          updatedCustomers[existingIdx] = {
            ...updatedCustomers[existingIdx],
            totalSpent: updatedCustomers[existingIdx].totalSpent + orderToAdd.amount,
            orders: updatedCustomers[existingIdx].orders + 1,
          };
          if (updatedCustomers[existingIdx].totalSpent > 3000) {
            updatedCustomers[existingIdx].status = "VIP";
          }
          return updatedCustomers;
        } else {
          const newCustomerObj = {
            id: `C${prev.length + 100}`,
            name: newOrderData.customer,
            email: orderToAdd.email,
            city: "New User City",
            phone: "+00 000 000 0000",
            orders: 1,
            totalSpent: orderToAdd.amount,
            status: "New",
            joinDate: new Date().toISOString().slice(0, 10),
          };
          return [newCustomerObj, ...prev];
        }
      });

      setProducts((prev) => {
        const existingProductIdx = prev.findIndex(
          (p) => p.name?.toLowerCase().trim() === newOrderData.product?.toLowerCase().trim()
        );
        if (existingProductIdx >= 0) {
          const updatedProducts = [...prev];
          updatedProducts[existingProductIdx] = {
            ...updatedProducts[existingProductIdx],
            sold: updatedProducts[existingProductIdx].sold + 1,
            stock: Math.max(0, updatedProducts[existingProductIdx].stock - 1),
          };
          return updatedProducts;
        }
        return prev;
      });

      showToast(`Order created successfully for ${newOrderData.customer}!`);
    } catch (e) {
      console.error(e);
      showToast("Error adding order: " + e.message, "error");
    }
  };

  const addProduct = (newProductData) => {
    if (!newProductData.name || !newProductData.price) return;
    
    setProducts((prev) => {
      const newProduct = {
        id: `PRD-${prev.length + 100}`,
        sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
        name: newProductData.name,
        category: newProductData.category || "General",
        price: parseFloat(newProductData.price) || 0,
        stock: parseInt(newProductData.stock) || 0,
        sold: 0,
        rating: 5.0,
        target: parseInt(newProductData.stock) || 100,
        revenue: 0,
        status: parseInt(newProductData.stock) > 0 ? "In Stock" : "Low Stock",
      };
      return [newProduct, ...prev];
    });
    
    showToast(`Product "${newProductData.name}" added successfully!`);
  };

  const deleteOrder = (id) => {
    const orderToDelete = orders.find((o) => o.id === id);
    if (!orderToDelete) return;

    setOrders((prev) => prev.filter((o) => o.id !== id));

    setCustomers((prev) => {
      return prev.map((c) => {
        if (c.name?.toLowerCase().trim() === orderToDelete.customer?.toLowerCase().trim()) {
          const newSpent = Math.max(0, c.totalSpent - orderToDelete.amount);
          return {
            ...c,
            totalSpent: newSpent,
            orders: Math.max(0, c.orders - 1),
            status: newSpent < 3000 && c.status === "VIP" ? "Regular" : c.status
          };
        }
        return c;
      });
    });

    setProducts((prev) => {
      return prev.map((p) => {
        if (p.name?.toLowerCase().trim() === orderToDelete.product?.toLowerCase().trim()) {
          return {
            ...p,
            sold: Math.max(0, p.sold - 1),
            stock: p.stock + 1,
            status: p.stock + 1 > 0 ? "In Stock" : "Low Stock"
          };
        }
        return p;
      });
    });

    showToast("Order deleted successfully.", "error");
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast("Product deleted successfully.", "error");
  };

  const deleteCustomer = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    showToast("Customer deleted successfully.", "error");
  };

  const resetDatabase = () => {
    setOrders(allOrders);
    setCustomers(initialCustomers);
    setProducts(initialProducts);
    showToast("Database has been reset to defaults.", "info");
  };

  return (
    <DataContext.Provider value={{ 
      orders, customers, products, 
      addOrder, addProduct, deleteOrder, deleteProduct, deleteCustomer, resetDatabase 
    }}>
      {children}
      <Snackbar 
        key={snackbar.key}
        open={snackbar.open} 
        autoHideDuration={4000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%', fontFamily: "Inter", fontWeight: 600 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </DataContext.Provider>
  );
};
