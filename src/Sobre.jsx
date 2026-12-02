import { IoArrowBack } from "react-icons/io5"
import { useNavigate } from "react-router-dom"
import Me from "./assets/CasimiroFranque.jpg"

export default function Sobre() {
  const navigate = useNavigate()

  
  return(
    <div>

      <div className="topBar">

        <IoArrowBack size={24}
          onClick={() => navigate(-1)}
        />
        <div className="textSize">Sobre mim</div>
      
      </div>
        <div style={{height: "40px"}}></div>
      <div className="row20">
      <div className="columnWidth">
        
        <div>Sou Casimiro Franque, desenvolvedor de software.
        Dedico-me a resolver problemas e transformar ideias em
        soluções práticas atráves da programação.
        </div>
      <br/>
        <div>Trabalho com tecnologias como Python, JavaScript, React, FastAPI e Firebase.
        </div>
        
       <div> A minha jornada começou com o desejo de criar os meus próprios
        sites e aplicações. Foi esse esse sonho que me levou a aprender programação
        e a transformar ideias em projectos reais.
       </div>
        
        <br/>
        
       <div> Hoje, procuro compreender as necessidades de cada projecto antes de começar a desenvolver,
        porque acredito que um bom software não é apenas aquele que funciona, mas aquele que resolve
        um verdadeiramente um problema.
       </div>
        
        <div>
        Acredito que os nossos valores e a qualidade do nosso trabalho falam por nós.
        </div>
        
      </div>

      <img
        src={Me}
        className="imgAbout"
        />

    </div>
    </div>
  )
}