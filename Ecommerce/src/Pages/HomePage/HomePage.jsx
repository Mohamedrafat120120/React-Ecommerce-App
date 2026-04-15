import React from 'react'
import first from '../../assets/images/produce_technology.webp'
import seconed from '../../assets/images/AdobeStock_210933375-1200x801.jpeg'
import third from '../../assets/images/0_Unrecognizable-woman-marvels-at-grocery-bread-selection.avif'
export const HomePage = () => {
  return (
    <>
    
      <input type='search'name='homeSearch' id='homeSerach'  className='shadow-lg  w-25  h-15 rounded-2xl bg-black text-light text-4xl p-4 grid justify-left items-center mt-4 container' placeholder='Search'/>
    
    
    
    <div id="carouselExample" class="carousel slide container mt-20 mb-20 "  data-bs-ride="carousel" data-bs-interval="2000">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner ">
    <div class="carousel-item active ">
      <img src={first} class="d-block rounded-ls" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={seconed} class="d-block " alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={third} class="d-block " alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div></>
  )
}
 