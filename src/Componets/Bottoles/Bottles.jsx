import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import'./Bottles.css'
import { addToStoreCart, getStoreCart, removeFromCart } from '../../utilitis/LocalStorege';
import Cart from '../Cart/Cart';
const Bottles = ({bottlesPromise}) => {
    const [cart,setCart]=useState([]);
    const bottles = use(bottlesPromise)



useEffect(() => {
  const storeCartIds = getStoreCart();
  // console.log(storeCartIds,bottles);
  const storedCart = [];
  for(const id of storeCartIds){
    console.log(id);
    const cartBottle = bottles.find(bottle=>bottle.id===id);
    if(cartBottle){
      storedCart.push(cartBottle);  
    }
  }

  setCart(storedCart)
}, [bottles]);


  const handelAddCart=(bottle)=>{
    const newCart =[...cart,bottle];
    setCart(newCart)

    // Save the bottle id in the storage
    addToStoreCart(bottle.id);
  }

  const handelRemoveFromCart=(id)=>{
    console.log('remove item from the cart', id);
    const remainingCart = cart.filter(bottle=>bottle.id !== id);
  setCart(remainingCart)
  removeFromCart(id)
  }
    return (
        <div>
            <h2>Bottles: {bottles.length}</h2>
            <h2>Added to cart: {cart.length}</h2>
             <Cart cart={cart}
             handelRemoveFromCart={handelRemoveFromCart}
             ></Cart>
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