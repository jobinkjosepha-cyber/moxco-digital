import React, { useContext } from 'react'
import { myContext } from '../context';
import { useParams } from 'react-router-dom';
import Image from './logo.png'


function MsCatagory() {
   const { productes } = useContext(myContext)
    const { cat } = useParams()

    const producttss = productes.filter(pr => pr.category === cat)
    console.log("prd", productes, cat);

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {

                producttss.map(prd =>
                    <div style={{ border: '1px solid black', padding: '10px',borderRadius:"5px",boxShadow:"2px 2px 10px grey"}} >
                        <h2>{productes.productname}</h2>
                        <img src={prd.Image} alt='{prd}' style={{ width: "200px", height: "300px" }}></img>
                        <h3> price $:{prd.price}</h3>
                    </div>
                )
            }
  
     <footer style={{height:"510PX",width:"199.5VH",backgroundColor:"white",marginLeft:"-12PX",marginTop:"30PX",display:""}}>
     
      <img src={Image} alt='Logo' style={{height:"350px",width:"250px",marginLeft:"20px",marginTop:"5px"}}></img>
     
     <ul style={{marginLeft:"370px",marginTop:"-320px",fontSize:"20px",listStyle:"none"}}>
        <li style={{fontSize:"25px"}}>PRODUCT</li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>canon</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>nikon</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>sony</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>lumix</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>panasonic</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>fujifilm</a></li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>gopro</a></li><br></br>
     </ul>
     
     
     
     <ul style={{marginLeft:"630px",marginTop:"-500px",fontSize:"20px",listStyle:"none"}}>
        <li style={{fontSize:"25px"}}>COMPANY</li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>About Us</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>Careers</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>Contact</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>Privacy Policy</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>Terms of Service</a></li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>Help Center</a></li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>Accessibility</a></li><br></br>
     </ul>
     
     <ul style={{marginLeft:"950px",marginTop:"-500px",fontSize:"20px",listStyle:"none",textDecoration:"none"}}>
        <li style={{fontSize:"25px"}}>SERVICE</li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>anti-counterfeit</a></li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>cis store</a></li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>smart eservice</a></li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>laboue charges</a></li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>Service network</a></li><br></br>
         <li><a href="#" style={{textDecoration:"none",color:"black",fontSize:"17px"}}>where to buy</a></li><br></br>
         <li><a href="#"style={{textDecoration:"none",color:"black",fontSize:"17px"}}>e-shope</a></li><br></br>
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
     
     
         <p style={{marginLeft:"50px",marginTop:"-270px",fontSize:"15px"}}>Discover the best products<br></br> at unbeatable prices. 
             Shop now  <br />and experience the MOXCO difference!</p>
     
        </div>
    )
}

export default MsCatagory
