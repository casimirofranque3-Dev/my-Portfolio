import { IoArrowBack, IoHelpCircleOutline } from "react-icons/io5"
import { FaEnvelope } from "react-icons/fa"
import whatsapp from "./assets/whatsapp.jpg"
import { useNavigate } from "react-router-dom"


export default function Contatos() {

  const navigate = useNavigate()
  
  return(
    <div>

      <div className="topBar">
        <div className="row">
        <IoArrowBack 
          onClick={() =>  navigate(-1)}
          size={24}/>
          <div>contacto</div>
        </div>
      </div>

      <div className="fillMaxSize">
    <div style={{
       color: "gray"
         }}
           className="info">Informações de contacto</div>
         <div className="padding">
         <div className="Mbetween">
        <div className="horizontal">   
            <img
              src={whatsapp}
              style={{
                width: "25px",
                height: "25px",
                borderRadius: "25px"
              }}
                    
              className="whatsapp"
                      />
           <div className="Column">
                <div className="size">
                       WhatsApp
                </div>
                       <div style={{color:"gray"}}
                      >
                        924 128 811
                      </div>
            </div>
        </div>
<button
  onClick={()=> window.open("https://wa.me/924128811", "_blank")}
  style={{
    border: "none",
    fontWeight: "bold",
    borderRadius: "50%",
    background: "none"
  }}
  >Conversar</button>
       </div>
         </div>


      <div style={{
      height: "18px"
      }}></div>
         
         <div className="horizontal">   
            <FaEnvelope size={22}/>
           <div className="Column">
                <div className="size">
                 E-mail
                </div>
                       <div style={{color:"gray"}}
                         >
                        casimirofranque1@gmail.com
                      </div>
            </div>
        </div>

    
      </div>
    
    </div>
  )
}