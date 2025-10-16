import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import { useState } from 'react'
import './App.css'
import Home from './assets/componentes/Home';
import Detalles from './assets/componentes/Detalles';
import Original from './assets/componentes/Original';
import Favoritos from './assets/componentes/Favoritos';
import Informativa from './assets/componentes/Informativa';



function App() {
 
  return (
    <>

    <Router>
     
        <nav className="c-menu">
          <Link to="/">Home  </Link>
          <Link to="/informativa">Informativa  </Link>
          <Link to="/Original">Original </Link>
          <Link to="/Favoritos">Favoritos  </Link>
           <Link to="/Detalles">Detalles  </Link>
        </nav>



      <Routes>
          <Route path="/" element={<Home /> } />
          <Route path="/Informativa" element={<Informativa /> } />
          <Route path="/Original" element={<Original /> }/>
          <Route path="/Favoritos" element={<Favoritos /> } />
          <Route path="/Detalles" element={<Detalles /> } />
          
      </Routes>
    </Router>
    
    </>
    

  )
}

export default App
