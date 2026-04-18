import { lazy, Suspense } from "react";
//routes
import { BrowserRouter, Route, Routes } from "react-router-dom";
//components
import { Navbar } from "./Components/NavBar/Navbar";
import { Footer } from "./Components/Footer/Footer";
import "./App.css";
import { Grid } from "react-loader-spinner";
//pages
import  {Login} from './Pages/Login/Login'
import  {HomePage} from './Pages/HomePage/HomePage'
import  {CartPage} from './Pages/CartPage/CartPage'
import  {ProductDetails} from './Pages/ProductDetails/ProductDetails'
import  {Products} from './Pages/Products/Products'
import  {Categories} from './Pages/Categories/Categories'
import  {BrandsPage} from './Pages/BrandsPage/BrandsPage'
import { Register } from "./Pages/Registration/Register";
function App() {
  return (
    <>
     
      <BrowserRouter>
        <Navbar></Navbar>

          <Routes>
            <Route path="/register" element={<Register />}  />
            <Route path="/login" element={<Login />}  />
            <Route path="/" element={<HomePage/>} index />
            <Route path="/products" element={<Products />} />
            <Route path="/productdetails/:id" element={<ProductDetails />} />
            <Route path="/cartpage" element={<CartPage />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/brands" element={<BrandsPage />} />
          </Routes>
        <Footer></Footer>
      </BrowserRouter>
    </>
  );
}
export default App;
