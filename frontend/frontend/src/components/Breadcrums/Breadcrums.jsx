import React from 'react'
import './Breadcrums.css'
import arrow_icon from '../assets/breadcrum_arrow.png'

export const Breadcrums = (props) => {
    const { product } = props;
    
    return (
        <div className='breadcrums'>
            HOME <img src={arrow_icon} alt='' /> 
            SHOP <img src={arrow_icon} alt='' /> 
            {product?.category || 'Category'} <img src={arrow_icon} alt='' /> 
            {product?.name || 'Product Name'}
        </div>
    )
}

export default Breadcrums