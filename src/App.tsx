import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const fn = (params: string) => {
    console.log("hello", params);
  }
  return (
    <>
     <div onClick={() => fn("world")}>{"点击我"}</div>
    </>
  )
}

export default App
