import { BrowserRouter, Routes, Route } from 'react-router'
import { Oversigt } from './pages/Oversigt/Oversigt'
import { Historik } from './pages/Historik/Historik'
import { LigeNu } from './pages/LigeNu/LigeNu'
import { Nav } from './components/Navbar/Nav'



function App() {

  return (
    <>
    
      <BrowserRouter>
          <Nav></Nav>
        <Routes>
          <Route path='/' element={<LigeNu />}></Route>
          <Route path='/oversigt' element={<Oversigt />}></Route>
          <Route path='historik' element={<Historik />}></Route>
          
   
         
         
         

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
