import React from 'react';
import Bottle from '../Bottle/Bottle';
import'./Cart.css'
const Cart = ({cart,handelRemoveFromCart}) => {
    return (
        <div className='cart-container'>
            {
                cart.map(Bottle=><div key={Bottle.id}>
                    <img src={Bottle.img} alt="" />
                    <button onClick={()=>handelRemoveFromCart(Bottle.id)}>X</button>
                </div>)
            }
        </div>
    );
};

export default Cart;