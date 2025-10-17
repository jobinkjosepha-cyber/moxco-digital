import React, { useContext } from 'react'
import { myContext } from '../context';

function MsCart() {
   const{cart}=useContext(myContext);
      console.log("linked items",cart);
  
    return (
      <div style={{padding:"20px",fontFamily:"sans-serif"}}>
        <h2 style={{textAlign:"center",marginBottom:"20px"}}>cart product</h2>
        <div style={{display:"flex",flexDirection:"wrap",justifyContent:"center",gap:"20px"}}>
  
          {
              cart.length >0 ? cart.map(item =>(
                 <div
                 key={item.productname}
                 style={{width:"250px",border:"1px solid #ddd",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,1)", padding:"15px",textAlign:"center",backgroundColor:"#fff"}} 
              >
                  <img src={item.Image} alt={item.productname} style={{width:"100%",height:"200px",objectFit:"cover",borderRadius:"8px"}}></img>
                  <h4 style={{marginTop:"10px"}}>{item.productname}</h4>
                  <p style={{color:"#555",fontSize:"14px"}}>{item.productname}</p>
                  <h4 style={{color:"#e91e63"}}>${item.price}</h4>
                  <p style={{color:"#777",fontSize:"14px"}}>quantity:{item.quantity}</p>
  
                  </div>
                  )):(
                      <p>no cart items to display</p>
                  )
          
      }

      
        </div>
        
<footer style={{height:"510PX",width:"199.5VH",backgroundColor:"white",marginLeft:"-12PX",marginTop:"30PX",display:""}}>

{/* <img src='logo.png' alt='Logo' style={{height:"150px",width:"150px",marginLeft:"100px",marginTop:"0px"}}></img> */}
    
<ul style={{marginLeft:"370px",marginTop:"60px",fontSize:"20px",listStyle:"none"}}>
   <li style={{fontSize:"25px"}}>PRODUCT</li><br></br>
    <li><a href="#">canon</a></li><br></br>
    <li><a href="#">nikon</a></li><br></br>
    <li><a href="#">sony</a></li><br></br>
    <li><a href="#">lumix</a></li><br></br>
    <li><a href="#">panasonic</a></li><br></br>
    <li><a href="#">fujifilm</a></li><br></br>
    <li><a href="#">gopro</a></li><br></br>
</ul>



<ul style={{marginLeft:"630px",marginTop:"-500px",fontSize:"20px",listStyle:"none"}}>
   <li style={{fontSize:"25px"}}>COMPANY</li><br></br>
    <li><a href="#">About Us</a></li><br></br>
    <li><a href="#">Careers</a></li><br></br>
    <li><a href="#">Contact</a></li><br></br>
    <li><a href="#">Privacy Policy</a></li><br></br>
    <li><a href="#">Terms of Service</a></li><br></br>
    <li><a href="#">Help Center</a></li><br></br>
    <li><a href="#">Accessibility</a></li><br></br>
</ul>

<ul style={{marginLeft:"950px",marginTop:"-500px",fontSize:"20px",listStyle:"none"}}>
   <li style={{fontSize:"25px"}}>SERVICE</li><br></br>
    <li><a href="#">anti-counterfeit</a></li><br></br>
    <li><a href="#">cis store</a></li><br></br>
    <li><a href="#">smart eservice</a></li><br></br>
    <li><a href="#">laboue charges</a></li><br></br>
    <li><a href="#">Service network</a></li><br></br>
    <li><a href="#">where to buy</a></li><br></br>
    <li><a href="#">e-shope</a></li><br></br>
</ul>

<ul style={{marginLeft:"1169px",marginTop:"-480px",fontSize:"20px",listStyle:"none"}}>
   <li style={{fontSize:"30px"}}>OTHER SITE</li></ul>

<img src='https://tse2.mm.bing.net/th/id/OIP.HVG4W7lmy7JCOWY4la0itAHaE8?pid=Api&P=0&h=180' height={"150px"} width={"250px"} style={{
    marginLeft:"1150px",marginTop:"20px"
}}></img>

<img src='https://tse4.mm.bing.net/th/id/OIP.cTmqyQ12tbOi1zbYg9iPFQHaE3?pid=Api&P=0&h=180' height={"150px"} width={"250px"} style={{
    marginLeft:"1150px",marginTop:"10px"
}}></img>

    <p style={{marginLeft:"550px",marginTop:"70px",fontSize:"15px"}}>&copy; 2023 Your Company. All rights reserved.</p>
</footer>

      </div>
    )
  }

export default MsCart
