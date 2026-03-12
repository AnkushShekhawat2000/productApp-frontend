import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register/register";
import { PrivateLayout } from "./components/PrivateLayout";
import ProductListPage from "./components/product/ProductListPage";
import AddProductPage from "./components/product/AddProductPage";
import EditProductPage from "./components/product/EditProductPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<PrivateLayout />}>
               <Route
                 path="/products"
                 element={
                     <ProductListPage/> 
                 }
               />
               <Route path="/addProduct"
                 element={<AddProductPage/>}
               />

               <Route path="/products/:id"
                 element={<EditProductPage/>}
               />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;