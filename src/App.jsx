
import { Suspense } from 'react'
import './App.css'
import Bottles from './Componets/Bottoles/Bottles'

// const bottlesPromise =fetch('./bottles.json').then(res=>res.json())
// const bottlesPromise2 = fetch("https://raw.githubusercontent.com/sakhawat236hossain/bottles-data/refs/heads/main/bottles.json")
// .then(res=>res.json())
const bottlesPromise =fetch('./bottles.json').then(res=>res.json())
function App() {

// const bottles= [
//  {id:1,name:'pink nike Bottle', price:250,color:'pink'},
//  {id:2,name:'pink nike Bottle', price:250,color:'pink'},
//  {id:3,name:'pink nike Bottle', price:250,color:'pink'},
//  {id:4,name:'pink nike Bottle', price:250,color:'pink'},
//  {id:5,name:'pink nike Bottle', price:250,color:'pink'},
// ]
  return (
    <>
     
      <h1>Buy Awesome water Bottle</h1>
    <Suspense fallback={<h3>Bottles are lodding....</h3>}>
      <Bottles bottlesPromise={bottlesPromise}>

      </Bottles>
    </Suspense>
      
    </>
  )
}

export default App
