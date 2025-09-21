/**
 * 1. to  get something from local storage, you will get it as a string
 * 2. convert this to jsvascript object/array
 * 
*/



const getCartFromLocalStorage =()=>{
    const storeCartString = localStorage.getItem('cart');
    if(storeCartString){
        const storeCart = JSON.parse(storeCartString)
        return storeCart;
    } return []
}

const savedToCartLocalStorage=(cart)=>{
    const cartStringiFied = JSON.stringify(cart);
    localStorage.setItem('cart',cartStringiFied)
}

const addItemToCartLocalStorage =(id)=>{
    const cart = getCartFromLocalStorage();
    const newCart = [...cart,id];

    // save new cart to local storage
savedToCartLocalStorage(newCart)
}

const removeFromLocalStorage = (id)=>{
    const storeCart= getCartFromLocalStorage();
    const remainingCart = storeCart.filter(storedIt=> storedIt !==id);
    savedToCartLocalStorage(remainingCart)
}

export{
    getCartFromLocalStorage as getStoreCart,
    addItemToCartLocalStorage as addToStoreCart,
    removeFromLocalStorage as removeFromCart,
}