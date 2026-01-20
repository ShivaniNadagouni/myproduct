import React from 'react'
import './Explore.css';
import { product_list } from '../../assets/assets';
const Explore = ({category,setCategory}) => {
  return (
    <div className='explore' id='explore'>
        <h2>Categories</h2>
        {/* <p className='text'>Explore a wide range of fresh fruits, vegetables, dairy products, snacks, and daily essentials—all carefully selected to meet your everyday needs.</p> */}
        <div className='explore-list'>
            {product_list.map((item,index)=>{
                return(
                    <div onClick={()=>setCategory(prev=>prev===item.product_name?"All":item.product_name)} key={index} className='explore-list-item'>
                        <img className={category===item.product_name?"active":""} src={item.product_image} alt="" />
                        <p>{item.product_name}</p>
                    </div>
                )
            })}
        </div>
        <hr/>
    </div>
  )
}

export default Explore