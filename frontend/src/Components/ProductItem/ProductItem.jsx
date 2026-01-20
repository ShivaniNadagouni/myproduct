import React, { useContext} from 'react'
import './ProductItem.css'
import { assets } from '../../assets/assets'
import { Context } from '../../Context/Context';
const ProductItem = ({pid,pname,image,price,description,status}) => {
    const{cartItems,addToCart,removeFromCart}=useContext(Context);
  return (
    <div className='product-item'>
        <div className='product-item-image'>
            <img className='img' src={image} alt="" />
            {!cartItems[pid] ?<img className='add' onClick={()=>addToCart(pid)} src={assets.add_icon_white} alt="" /> 
                            :<div className='item-counter'>
                                <img onClick={()=>removeFromCart(pid)} src={assets.remove_icon_red} alt="" />
                                <p>{cartItems[pid]}</p>
                                <img onClick={()=>addToCart(pid)} src={assets.add_icon_green} alt="" />
                            </div>
            }
        </div>
        <div className='product-item-info'>
            <div className='product-item-rating'>
                <p>{pname}</p>
                <img src={assets.rating_starts} alt="" />
            </div>
            <p className="product-item-desc">{description}</p>
            <p className="product-item-price">${price}</p>
        </div>
    </div>
  )
}

export default ProductItem