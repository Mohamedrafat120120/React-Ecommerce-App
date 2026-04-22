import React, { useContext, useEffect, useState } from 'react'
import first from '../../assets/images/concept-holidays-celebration-young-man-looking-surprised-as-take-out-gift-from-shopping-bag-s.jpg'
import seconed from '../../assets/images/Gemini_Generated_Image_3z99zn3z99zn3z99.png'
import third from '../../assets/images/concept-holidays-celebration-young-man-looking-surprised-as-take-out-gift-from-shopping-bag-s.jpg'
import fourth from '../../assets/images/Gemini_Generated_Image_v5v5w0v5v5w0v5v5.png'
import fifth from '../../assets/images/Gemini_Generated_Image_b5km53b5km53b5km.png'
import six from '../../assets/images/Gemini_Generated_Image_6kny6i6kny6i6kny.png'

import { homeproductcontext } from '../../Context/homecontext'
import { Grid } from 'react-loader-spinner'
import axios from 'axios'
import { Link } from 'react-router'


export const HomePage = () => {
  const [products,setproducts]=useState(null);
const [searchInput,setSearchInput]= useState("");
const [filteredProducts, setFilteredProducts] = useState([]);
  async function getdata(){
  const res=await axios.get('https://fakestoreapi.com/products')
  setproducts(res.data)
}
useEffect(()=>{

  getdata()
},[])

 function getSearch(e) {
  setSearchInput(e.target.value)
}

const search = () => {
  const result = products.filter(product =>
    product.category.toLowerCase().includes(searchInput.toLowerCase())
  );

  setFilteredProducts(result);


};



  return (
    <>
    
    
    <div className='mt-30 d-flex flex-row justify-content-center items-center container gap-4'  >
      
      <input type='text'name='homeSearch' id='homeSerach'  className='shadow-lg w-50 rounded-2xl bg-dark text-light text-4xl p-4     ' placeholder='Search with category' onChange={getSearch}/>
      <button type='submit' className=' rounded   bg-dark text-white  p-2 w-20 h-50 '  onClick={search}>Search</button>
    </div>
    <div id="carouselExample" className="carousel slide container mt-5 mb-10   "  data-bs-ride="carousel" data-bs-interval="2000">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner  ">
    <div className="carousel-item active ">
      <img src={first} className="d-block h-50"  alt="..."/>
    </div>
    <div className="carousel-item  ">
      <img src={seconed} className="d-block " alt="..."/>
    </div>
    <div className="carousel-item ">
      <img src={third} className="d-block   " alt="..."/>
    </div>
    <div className="carousel-item ">
      <img src={fourth} className="d-block   " alt="..."/>
    </div>
    <div className="carousel-item ">
      <img src={fifth} className="d-block   " alt="..."/>
    </div>
    <div className="carousel-item ">
      <img src={six} className="d-block   " alt="..."/>
    </div>
 

  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>

   <div className='container   ml-50 ' >
        <div  className='row  gap-12  mb-20   '>
       {
  searchInput.length > 0
    ? (filteredProducts.length > 0 ? filteredProducts : products)?.map(product => (
        <div key={product.id} className='col-12 col-md-6 col-lg-3 group overflow-hidden'>
          <img src={product.image} className='w-50 mt-20' />
          <h3>{product.title}</h3>
          <h6>{product.description}</h6>
           <div className='flex justify-between'>
            <h4>Price: {product.price}</h4>
            <div className='d-flex gap-2'>
              <i className="fa-solid fa-star" style={{ color: "rgb(255, 212, 59)" }}></i>
              <h6>{product.rating.rate}</h6>
            </div>
          </div>
           <div className='position-absolute top-0 end-0 bg-white border rounded p-2 shadow-sm translate-x-[150%]  group-hover:translate-x-0 transition-[50000ms]'>
                        <i className="fa-solid fa-plus fa-xs " style={{color:"rgb(255, 212, 59)"}}></i>
              </div>
        </div>
      ))
    : products?.map(product => (
        <div key={product.id} className='col-12 col-md-6 col-lg-3 grid gap-2 position-relative group overflow-hidden '>
          <img src={product.image} className='w-50 mt-20' />
          <h3>{product.title}</h3>
          <h6>{product.description}</h6>
          <h5>{product.category}</h5>
          <div className='flex justify-between'>
            <h4>Price: {product.price}</h4>
            <div className='d-flex gap-2'>
              <i className="fa-solid fa-star" style={{ color: "rgb(255, 212, 59)" }}></i>
              <h6>{product.rating.rate}</h6>
            </div>
          </div>
            <div className='position-absolute top-0 end-0 bg-white border rounded p-2 shadow-sm translate-x-[150%]  group-hover:translate-x-0 transition-[50000ms]'>
                        <i className="fa-solid fa-plus fa-xs " style={{color:"rgb(255, 212, 59)"}}></i>
              </div>
        </div>
      )).slice(1,7)
}
        </div>
        </div>
      
   

  

</>
  )
}
 