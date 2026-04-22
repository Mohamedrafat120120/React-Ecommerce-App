import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Grid } from 'react-loader-spinner'

export const Categories = () => {

  const [products,setproducts]=useState(null)
async function getdata(){
  const res=await axios.get('https://fakestoreapi.com/products')
  setproducts(res.data)
}
useEffect(()=>{

  getdata()
},[])
  return (
    <>    <div className='container grid grid-cols-4  gap-8 mt-30 mb-30' >
          {products?
            products.map(product=>
              <div key={product.id} >
                     <div className='grid gap-6 mt-8'>
                      <h3>{product.category}</h3>
                     </div>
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
    
      </div></>
  )
}
