import React, { use, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import'./Bottles.css'
import { addToStoreCart } from '../../utilitis/LocalStorege';
const Bottles = ({bottlesPromise}) => {
    const [cart,setCart]=useState([]);
    const bottles = use(bottlesPromise)
  const handelAddCart=(bottle)=>{
    // console.log('handel added cart',bottle);
    const newCart =[...cart,bottle];
    setCart(newCart)

    // Save the bottle id in the storage
    addToStoreCart(bottle.id);
  }
    return (
        <div>
            <h2>Bottles: {bottles.length}</h2>
            <h2>Added to cart: {cart.length}</h2>
          <div  className='bottles-container'>
              {
                bottles.map(bottle=> <Bottle 
                    key={bottle.id} 
                    bottle={bottle}
                    handelAddCart={handelAddCart}
                    ></Bottle>)
            }
          </div>
        </div>
    );
};

export default Bottles;