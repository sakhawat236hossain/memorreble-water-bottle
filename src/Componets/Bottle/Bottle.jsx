import React from 'react';
import'./Bottle.css'
const Bottle = ({bottle,handelAddCart}) => {
    const {img,name,price,stock}=bottle
    // console.log(bottle);

    return (
        <div className='cart bottle'>
            <img src={img} alt="" />
            <h3>{name}</h3>
            <p>${price}</p>
            <p>{stock} Remaining</p>

            <button onClick={()=>handelAddCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottle;