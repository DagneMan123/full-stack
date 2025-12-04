import React from 'react'
import './DescriptionBox.css'
export const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className='descriptionbox-navigator'>
      <div className='descriptionbox-nav-box'>Description</div>
      <div className='descriptionbox-nav-box fade'>Reviews (122)</div>
    </div>
    <div className='descriptionbox-description'>
    <p>
        An e-commerce website is an online platform that allows businesses to sell products
         or services to customers over the internet.<br />
         E-commerce continues to evolve with technologies like AI-powered recommendations, 
         augmented reality product previews, and voice shopping capabilities. 
    </p>
    <p>
        E-commerce (electronic commerce) refers to the digital marketplace where the exchange of goods and 
        services occurs through electronic systems, primarily the internet.
         <br />It represents the digital transformation of traditional commerce into a virtual environment.
    </p>
    </div>
    </div>
  )
}
 export default DescriptionBox