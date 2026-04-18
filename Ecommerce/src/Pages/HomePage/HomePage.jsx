import React from 'react'
import first from '../../assets/images/produce_technology.webp'
import seconed from '../../assets/images/AdobeStock_210933375-1200x801.jpeg'
import third from '../../assets/images/0_Unrecognizable-woman-marvels-at-grocery-bread-selection.avif'



export const HomePage = () => {
  return (
    <>
    
      <input type='search'name='homeSearch' id='homeSerach'  className='shadow-lg  w-25  h-15 rounded-2xl bg-black text-light text-4xl p-4 grid justify-left items-center mt-4 container' placeholder='Search'/>
    
    
    
    <div id="carouselExample" className="carousel slide container mt-10 mb-10   "  data-bs-ride="carousel" data-bs-interval="2000">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner  ">
    <div className="carousel-item active ">
      <img src={first} classNameName="d-block " alt="..."/>
    </div>
    <div className="carousel-item  ">
      <img src={seconed} className="d-block " alt="..."/>
    </div>
    <div className="carousel-item ">
      <img src={third} className="d-block   " alt="..."/>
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
</div></>
  )
}
 