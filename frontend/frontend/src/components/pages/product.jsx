import React, { useContext } from 'react'
import { ShopContext } from '../context/shopContext'
import { useParams } from 'react-router-dom';
import Breadcrums from '../Breadcrums/Breadcrums';
import ProductDisplay from '../productDisplay/productDisplay';
import DescriptionBox from '../descriptionBox/descriptionBox';
import RelatedProduct from '../RelatedProduct/RelatedProduct';

const Product = () => {
  const {all_product} = useContext(ShopContext);
  const {productId} = useParams();
  const product = all_product.find((e)=> e.id === Number(productId));
  
  return (
    <div>
      <Breadcrums product={product}/>
      <ProductDisplay product={product} />
      < DescriptionBox />
      <RelatedProduct />
    </div>
  )
}

export default Product;