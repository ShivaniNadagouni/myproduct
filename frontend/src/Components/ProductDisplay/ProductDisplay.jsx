import React, { useContext } from 'react'
import './ProductDisplay.css'
import { Context } from '../../Context/Context'
import ProductItem from '../ProductItem/ProductItem'

const ProductDisplay = ({category}) => {
    const {item_list}=useContext(Context)
  return (
    <div className='product-display' id='product-display'>
      <h2>Top Products Near You</h2> 
      <div className='product-display-list'>
        {item_list.map((item,index)=>{
          if(category==="All" || category===item.category){
            return <ProductItem key={index}  pid={item.pid} pname={item.pname} description={item.description} price={item.price} image={item.image} category={item.category} status={item.status} />
          }
        })}
      </div>
    </div>
  )
}

export default ProductDisplay 