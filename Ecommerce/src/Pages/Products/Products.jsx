import axios from 'axios'
import React, { Children, useEffect, useState } from 'react'
import { Grid } from 'react-loader-spinner'
import { homeproductcontext } from '../../Context/homecontext'
import { HomePage } from '../HomePage/HomePage'
import { Link } from 'react-router'

export const Products = () => {
  const [products,setproducts]=useState(null)
async function getdata(){
  const res=await axios.get('https://fakestoreapi.com/products')
  setproducts(res.data)
}
useEffect(()=>{

  getdata()
},[])
  return (
    <>
    <div className='container    mt-30 ' >
      <div  className='row  gap-12 mt-8 mb-20   '>
          {products?
            products.map(product=>
              
                     <div key={product.id}  className='col-12 col-md-6  col-lg-3 grid gap-2 position-relative group overflow-hidden'>
                      <img src={product.image} className=' w-50 mt-20'/>
                      <h3>{product.title}</h3>
                      <h6 >{product.description}</h6>
                      <h5>{product.category}</h5>
                     <div className='flex justify-between  '>
                        <h4>Price:{product.price}</h4>
                        <div className='d-flex gap-2'>
                          <i className="fa-solid fa-star" style={{color: "rgb(255, 212, 59)"}}></i>
                          <h6>{product.rating.rate}</h6>
                        </div>
                        </div>
                 
                        <div className='position-absolute top-0 end-0 bg-white border rounded p-2 shadow-sm translate-x-[150%]  group-hover:translate-x-0 transition-[50000ms]'>
                        <i className="fa-solid fa-plus fa-xs " style={{color:"rgb(255, 212, 59)"}}></i></div>
                     </div>
                    
                     
            )
            
          :     
           <div className="d-flex justify-center   h-screen ">
        <Grid
        
visible={true} 
height="80"
width="80"
color="orange"
ariaLabel="grid-loading"
radius="12.5"
wrapperStyle={{}}
wrapperClass="grid-wrapper" 

/>
      </div>}
      </div>
    
      </div>
 
      </>
  )
}

