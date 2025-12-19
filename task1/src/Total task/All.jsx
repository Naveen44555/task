import { FaHome } from "react-icons/fa";
import img1 from "../assets/img1.webp";

export default function All(){
    return (
        <div style={{width:"300px",color:"black",backgroundColor:"white",display:"flex",gap:"100px"}}>
            <div><h1 style={{color:"blue",textAlign:"center",border:"2px red solid"}}>𝕏</h1>
           <h3  style={{textAlign:"center",color:"black"}}>    <FaHome style={{ marginRight: "8px" }} />Home</h3>
           <h3  style={{textAlign:"center"}}>#   Explore</h3>
           <h3  style={{textAlign:"center"}}>🔔 Notifications</h3>
           <h3  style={{textAlign:"center"}}>💬 Messages</h3>
           <h3  style={{textAlign:"center"}}>🔖 Bookmarks</h3>
           <h3  style={{textAlign:"center"}}>Lists</h3>
           <h3  style={{textAlign:"center" }}>...Profile</h3>
           <h2 style={{textAlign:"center",backgroundColor:"blue",color:"white",borderRadius:"40px",width:"130px"}}>Tweet</h2>
           </div> 
           <div>
           <Part1 />
           </div>
           <div></div>
        </div>
    )
}

function Part1(){
    return (
        <div>
            <h1>Home</h1>
            <div>
            <img src={img1} alt="" style={{width:"35px",height:"35px",borderRadius:"80px"}}  />
            <input type="text" />
            </div>
        </div>
    )
}
