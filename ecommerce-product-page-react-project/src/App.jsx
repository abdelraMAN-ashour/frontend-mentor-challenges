import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar/NavBar'
import Product from './components/Product/Product'
import ProductInfo from './components/ProductInfo/ProductInfo'

const defaultCart={
    count:0,
    list:[],
    lastId:0
  }

function App() {
  
  const [cartData,setCartData]= useState(defaultCart)
  
  function deletingItem(id){
    setCartData(oldVal=>{
      const newCart =structuredClone(oldVal);
      newCart.list=newCart.list.filter(item=>{
        if(item.id===id)newCart.count-=item.count;
        return item.id!==id;
      }
      );
      
      return newCart;
    })
  }

  function onCheckOut(){
    setCartData(defaultCart)
  }

  function onAddNewToCart(id,count){
    setCartData(oldVal=>{
      const newCart=structuredClone(oldVal);
      newCart.list=[{productId:id,count,id:newCart.lastId},...newCart.list];
      newCart.count+=count;
      newCart.lastId++;
      return newCart;
    })
  }

  return  <div className="container">
    <NavBar cartData={cartData} onDeleteItem={deletingItem}  onCheckOut={onCheckOut}/>
    <div className="product">
      <Product/>
      <ProductInfo onAddNewToCart={onAddNewToCart}/>
    </div>
  </div>
}

export default App
