
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"

import Home from "./Home.jsx"
import Contatos from "./Contatos.jsx"
import Sobre from "./Sobre.jsx"
function Layout() {
  
  return(
  
      <Routes>
      
      <Route path="/" element={ <Home/> }/>
      <Route path="contato" element={ <Contatos/> }/>
      <Route path="sobre" element={<Sobre/> } />
    {/* <Route path="img1" element={<Img1/> } />
     <Route path="img2" element={<Img2/> } />
     <Route path="img3" element={<Img3/> } />
     <Route path="definicoes" element={<Definicoes/>} />
     <Route path="detalhes" element={<Detalhes/> } />
          */}
      </Routes>
      
    )
  
}
export default function App() {
  return(
    <BrowserRouter>
    <Layout/>
    </BrowserRouter>
    );
}