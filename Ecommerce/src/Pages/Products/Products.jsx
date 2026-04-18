import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Grid } from 'react-loader-spinner'

export const Products = () => {
  const [products,setproducts]=useState(null)
async function getdata(){
  const res=await axios.get('https://dummyjson.com/products/category/groceries')
  setproducts(res.data.products)
}
useEffect(()=>{

  getdata()
},[])
  return (
    <>
    <div className='container grid grid-cols-4  gap-8 mt-8' >
          {products?
            products.map(product=>
              <div className='  '>
                     <div key={product.id} className='grid gap-6 mt-8'>
                      <img src={product.thumbnail}/>
                      <h1>{product.title}</h1>
                      <h3>{product.description}</h3>
                      <h4>Category:{product.category}</h4>
                      <h5>Price:{product.price}</h5>
                     </div>
                     </div>
            )
          :     
           <div className="flex justify-center  h-screen">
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

      </>
  )
}

