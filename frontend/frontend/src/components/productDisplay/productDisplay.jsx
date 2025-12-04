import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from "../assets/star_icon.png"
import star_dull_icon from "../assets/star_dull_icon.png"
import { ShopContext } from '../context/shopContext'

const ProductDisplay = (props) => {
    const { product } = props;
    const { addToCart } = useContext(ShopContext)
    
    // Check if product exists before rendering
    if (!product) {
        return (
            <div className='productdisplay'>
                <div>Loading product...</div>
            </div>
        )
    }

    // Handle image click to add to cart
    const handleImageClick = () => {
        addToCart(product?.id);
    }

    return (
        <div className='productdisplay'>
            <div className='productdisplay-left'>
                <div className='productdisplay-img-left'>
                    <img src={product?.image} alt='' onClick={handleImageClick} style={{cursor: 'pointer'}} />
                    <img src={product?.image} alt='' onClick={handleImageClick} style={{cursor: 'pointer'}} />
                    <img src={product?.image} alt='' onClick={handleImageClick} style={{cursor: 'pointer'}} />
                    <img src={product?.image} alt='' onClick={handleImageClick} style={{cursor: 'pointer'}} />
                </div>
                <div className='productdisplay-img'>
                    <img 
                        className='productdisplay-main-img' 
                        src={product?.image} 
                        alt='' 
                        onClick={handleImageClick}
                        style={{cursor: 'pointer'}}
                    />
                </div>
            </div>
            <div className='productdisplay-right'>
                <h1>{product?.name || 'Product Name'}</h1>
                <div className='productdisplay-right-star'>
                    <img src={star_icon} alt='' />
                    <img src={star_icon} alt='' />
                    <img src={star_icon} alt='' />
                    <img src={star_icon} alt='' />
                    <img src={star_dull_icon} alt='' />
                    <p>(122)</p>
                </div>
                <div className='productdisplay-right-prices'>
                    <div className='productdisplay-right-prices-old'>${product?.old_price || '0'}</div>
                    <div className='productdisplay-right-prices-new'>${product?.new_price || '0'}</div>
                </div>
                <div className='productdisplay-right-description'>
                    A lightweight, usually knitted, pullover shirt, close-fitting and with a
                    round neckline and short sleeves,
                    worn as an undershirt or outer garment.
                </div>
                <div className='productdisplay-right-size'>
                    <h1>Select Size</h1>
                    <div className='productdisplay-right-sizes'>
                        <div>S</div>
                        <div>M</div>
                        <div>L</div>
                        <div>XL</div>
                        <div>XXl</div>
                    </div>
                </div>
                <button onClick={() => { addToCart(product?.id) }}>ADD TO CART</button>
                <p className='productdisplay-right-category'><span>Category :</span>Women, T-shirt, Crop Top</p>
                <p className='productdisplay-right-category'><span>Tags :</span>Modern, Latest</p>
            </div>
        </div>
    )
}
export default ProductDisplay;