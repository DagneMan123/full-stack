import React, { useState } from 'react'
import './AddProduct.css'
import upload_area from '../../assets/upload_area.png'

const AddProduct = () => {
  const [image, setImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [productDetails, setProductDetails] = useState({
    name: "",
    image: "",
    category: "women",
    new_price: "",
    old_price: ""
  });

  const imageHandler = (e) => {
    setImage(e.target.files[0]);
  }

  const changeHandle = (e) => {
    setProductDetails({ ...productDetails, [e.target.name]: e.target.value })
  }

  const validateForm = () => {
    if (!productDetails.name.trim()) {
      alert('Product name is required');
      return false;
    }
    if (!productDetails.old_price || isNaN(productDetails.old_price)) {
      alert('Please enter a valid price');
      return false;
    }
    if (!productDetails.new_price || isNaN(productDetails.new_price)) {
      alert('Please enter a valid offer price');
      return false;
    }
    if (!image) {
      alert('Product image is required');
      return false;
    }
    return true;
  }

  const Add_Product = async () => {
    if (!validateForm()) return;

    setLoading(true);
    console.log('Product Details:', productDetails);
    
    let responseData;
    let product = { ...productDetails };
    
    // Convert prices to numbers
    product.old_price = Number(product.old_price);
    product.new_price = Number(product.new_price);
    
    let formData = new FormData();
    formData.append('product', image);
    
    try {
      const uploadResponse = await fetch('http://localhost:4000/upload', {
        method: 'POST',
        body: formData
      });
      
      const contentType = uploadResponse.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const textResponse = await uploadResponse.text();
        console.error('Non-JSON response from upload:', textResponse);
        throw new Error('Image upload failed - server error');
      }

      responseData = await uploadResponse.json();
      
      if (responseData.success) {
        product.image = responseData.image_url;
        console.log('Product with image URL:', product);
        await addProductToDatabase(product);
      } else {
        alert('Failed to upload image: ' + (responseData.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Error uploading image: ' + error.message);
    } finally {
      setLoading(false);
    }
  }
  
  const addProductToDatabase = async (product) => {
    try {
      const productWithId = {
        ...product,
        id: Date.now().toString() 
      };

      console.log('Sending product to database:', productWithId);

      const response = await fetch('http://localhost:4000/addproduct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productWithId)
      });
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const textResponse = await response.text();
        console.error('Non-JSON response from addproduct:', textResponse);
        throw new Error('Server error - check if backend is running');
      }
      
      const result = await response.json();
      
      if (result.success) {
        alert('Product added successfully!');
        // Reset form
        setProductDetails({
          name: "",
          image: "",
          category: "women",
          new_price: "",
          old_price: ""
        });
        setImage(false);
      } else {
        alert('Failed to add product: ' + (result.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Error adding product: ' + error.message);
      
      if (error.message.includes('id') && error.message.includes('required')) {
        alert('Backend error: Product ID is required. Please check your server configuration.');
      }
    }
  }

  return (
    <div className='add-product'>
      <div className='addproduct-itemfield'>
        <p>Product title</p>
        <input 
          value={productDetails.name} 
          onChange={changeHandle} 
          type='text' 
          name='name' 
          placeholder='Type here' 
          disabled={loading}
        />
      </div>
      
      <div className='addproduct-price'>
        <div className='addproduct-itemfield'>
          <p>Price</p>
          <input 
            value={productDetails.old_price} 
            onChange={changeHandle} 
            type='number' 
            name='old_price' 
            placeholder='Type here' 
            disabled={loading}
          />
        </div>
         
        <div className='addproduct-itemfield'>
          <p>Offer Price</p>
          <input 
            value={productDetails.new_price} 
            onChange={changeHandle} 
            type='number' 
            name='new_price' 
            placeholder='Type here' 
            disabled={loading}
          />
        </div>   
      </div>
      
      <div className='addproduct-itemfield'>
        <p>Product Category</p>
        <select 
          value={productDetails.category} 
          onChange={changeHandle} 
          name='category' 
          className='add-product-selector'
          disabled={loading}
        >
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kid">Kids</option>
        </select>
      </div> 
      
      <div className='addproduct-itemfield'>
        <label htmlFor='file-input'>
          <img 
            src={image ? URL.createObjectURL(image) : upload_area} 
            className='addproduct-thumnil-img' 
            alt='Upload preview'
          />
        </label> 
        <input 
          onChange={imageHandler} 
          type='file' 
          name='image' 
          id='file-input' 
          hidden
          disabled={loading}
          accept="image/*"
        />
        <p className='file-input-text'>{image ? image.name : 'Click to upload '}</p>
      </div>
      
      <button 
        onClick={Add_Product} 
        className='addproduct-btn'
        disabled={loading}
      >
        {loading ? 'Adding Product...' : 'ADD'}
      </button>
    </div>
  )
}

export default AddProduct