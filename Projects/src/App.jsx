import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CatFact from "./CatFact";
import GithubSearch from './GithubSearch';
import ProductList from './ProductList';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <CatFact/> */}
      {/* <GithubSearch/> */}
      <ProductList/>
    </>
  )
}

export default App
