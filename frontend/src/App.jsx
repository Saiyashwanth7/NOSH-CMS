import { Children, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './navbar.css'
import DishCard from './components/DishCard'
import Home from './pages/home'
import Published from './pages/Published'
import {Routes,Route} from "react-router-dom"
import NavBar from './components/NavBar'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <NavBar/>
    
      <main className='main-content'>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/published' element={<Published/>}/>
          </Routes>
      </main>
    </div>
    </>
  )
}

function Text({name,children}) {
  return (
    <>
      <div> 
        Hello {name}!!!
      </div>
      <p>{children}</p>
      
    </>
  )
}

export default App
