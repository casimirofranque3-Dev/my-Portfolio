import { useState } from "react"
import "./global.css"
import { useNavigate } from "react-router-dom"

import { HiMenu } from "react-icons/hi"
import Menu from "./Menu.jsx"
import { FaEnvelope } from "react-icons/fa"
import hotel from "./assets/hotel.jpg"
import hf from "./assets/imgPc.png"


export default function Home() {

  const navigate = useNavigate()

const [ modal, setModal] = useState(false)

  const projects = [
    {
      name: "HF Eletrônico - Plataforma de Comércio Eletrônico",
      description: "Desenvolvimento de uma plataforma web para uma loja de eletrônicos, com catálogos de produtos, gestão de encomendas e painel administrativos.",
      foto: hf,
      tecnologia: "React, Python(FastAPI) e Firebase",
      url: "https://hfeletronico.pages.dev"
    },
    {
    name: "Reserva de Hotéis - Angola",
    description: "Desenvolvimento da interface de uma aplicação móvel Android para pesquisa e reserva de hotéis em Angola. O projecto apresenta uma proposta visual que permite explorar opções de alojamento e consultar informações sobre estabelecimento hoteleiros em território nacional.",
      foto: hotel,
      tecnologia: "Jectpack compose(Kotlin)",
      url: "https://github.com/casimirofranque3-Dev/Hotel-Angola/tree/main"
    }
  ]
  
  return (
    <div>

      <div className="topBar">
        <div className="spaceBetween">
       <div
         style={{
           fontWeight: "bold",
           fontSize: "22px",
           color: "#DE7125"
          }}>Casimiro Franque</div>
          
        <HiMenu
          onClick={()=> setModal(!modal)}
          size={24}/>
        </div>
        </div>
<div className="divider"></div>
      
<div className="fillMaxSize">
  

      {modal && (
                 <div className="modalAtivo">
      
                   <div className="modalSessao">

                     <Menu/>
                
                   </div>
                 </div>
               )}

  
      

      
    <div style={{
      height: "30px"
    }}></div>

  
  <div className="columnCenter">
<div style={{
  fontSize: "30px",
  color: "gray",
  fontWeight: "bold"
}}>Olá, sou Casimiro Franque - Desenvolvedor de Software</div>
  </div>

  <div style={{height: "15px"}}></div>
  
   <div style={{color: "gray"}}>
    Desenvolvo websites, aplicações móveis e APIs,
     com atendimento remoto em todo território angolano.
    
   </div> 
    <div style={{ height: "50px"}}></div>
 
  <div 
    style={{
      color: "gray",
      fontWeight: "bold"
    }}>Meus projectos em destaque:</div>

  <div style={{ height: "30px"}}></div>

  <div>
    
    <div className="grid">
      
    {projects.map((project, index) => (

  
  
  <div 
    key={index}
    onClick={()=> window.open(project.url, "_blank")}
    style={{
  border: "1px solid #ccc",
  borderRadius: "8px"
  }}
    className="columnNormal">
    
   <img
     src={project.foto}
     className="imgProject"
     />
  
 <div style={{
      padding: "20px"
 }}>
   <div style={{height: "12px"}}></div>
  
    <div className="textSize">{project.name}</div>

   <div style={{height: "10px"}}></div>

   
   <div style={{
      color: "gray"
   }}>
     {project.description}
   </div>
 
    <div style={{height: "20px"}}></div>
      <div>Desenvolvido com:</div>
    <div className="ech-font">
      {project.tecnologia}
      
    </div>
   <div style={{height: "9px"}}></div>
   <button style={{
      borderRadius: "10px",
      background: "gray",
      border: "none",
      height: "40px",
      fontWeight: "bold"
   }}>Ver demostração</button>
    </div>
    
</div>

  ))}
      
  </div>
  
  </div>

  
<div style={{height: "50px"}}></div>

  
  <div className="columnSpacedBy">
    <div style={{fontWeight: "bold"}}>Serviços</div>
      <div>
        Desenvolvedor Full-Stack
      </div>
        <div>
          Desenvolvimento de API
        </div>
          <div>Desenvolvimento Web</div>
            <div>Aplicativos móveis</div>
      
    <div style={{ height: "30px"}}></div>
     <div style={{fontWeight: "bold"}}>Contato</div>
    
  <div className="row">
         <FaEnvelope/>
         <div>casimirofranque1@gmail.com</div>
       </div>

      <div className="row">
         <div>C</div>
         <div> +244 924128811</div>
       </div>


    <div className="divider"></div>

    <div className="centerSize">
      <div style={{color: "gray"}}> © 2026 Casimiro Franque </div>
    </div>
    
  </div>



</div>
    </div>
  )
}