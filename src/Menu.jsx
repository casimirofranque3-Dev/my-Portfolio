import { useNavigate } from "react-router-dom"



export default function Menu() {

  const navigate = useNavigate()
  return(
    <div className="menu">

      
      <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "50px",
      }}>
    
    <div>HOME</div>

      <div onClick={() => navigate("/sobre")}>SOBRE</div>
          
              <div onClick={()=> navigate("/contato")}>CONTATO</div>
    </div>
    </div>
  )
}