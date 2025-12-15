import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ShopData from "./shop.jsx"
import data from './data.js'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

        <ShopData data = {data}/>
    </>
  )
}

export default App
