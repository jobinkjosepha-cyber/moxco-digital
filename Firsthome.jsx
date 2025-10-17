import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Carousel } from 'react-bootstrap'
import {  Link } from 'react-router-dom';
import Image from './logo.png'
import Imagee from './lgb.png'





const fooditems = [{
    Image: 'https://wallpaperaccess.com/full/1724579.jpg',
    title: "Anuual discount sale up to 50% off",
    description: "Capture every moment with stunning clarity and lifelike detail."
},

{
    Image: 'https://cdn.wallpapersafari.com/20/87/u3MKjO.jpg',
    title: "CANON",
    description: "Capture every moment with stunning clarity and lifelike detail."
},


{
    Image: 'https://wallpaperaccess.com/full/1970341.jpg',
    title: "NIKON",
    description: "Capture every moment with stunning clarity and lifelike detail."
},



{
    Image: 'https://wallpaperbat.com/img/555791-sony-announces-a7rii-ff-42mp-mirrorless-camera.jpg',
    title: "SONY",
    description: "Capture every moment with stunning clarity and lifelike detail."
},



{
    Image: 'https://wallpaperaccess.com/full/2741309.jpg',
    title: "FUJIFILM",
    description: "Capture every moment with stunning clarity and lifelike detail."
},



]

function Firsthome() {

    
  return (
    
    <div style={{background:"lightgrey"}}>
      <div class="main" >
        <nav style={{backgroundColor:"black", color:"white",alignItems:"center", justifyContent:"center",
             padding:"10px", fontSize:"20px", fontWeight:"bold", display:"flex",gap:"740px",height:"100px",}}>
            <div style={{fontSize:"30px",fontWeight:"bold"}}> 
                <img src={Imagee} alt="gh" height={"200px"} width={"250px"}
                 />MOXCO</div>
            
            <ul style={{listStyleType:"none", display:"flex", gap:"30px"}}>
                <li><Link      style={{textDecoration:"none",color:"white"}}
>Home</Link></li>
                <li><Link      style={{textDecoration:"none",color:"white"}}
>About</Link></li>
                <li><Link to='/loguser'     style={{textDecoration:"none",color:"white"}}
>Login/Sign</Link></li>
            </ul>
        </nav>
        </div>


          <div className='container-fluid'>
            <Carousel>

                {fooditems.map((item, index) => (
                    <Carousel.Item key={index}>
                        <img className='d-block' src={item.Image} alt={item.title} style={{ height: '500px', objectFit: 'cover', width: '100%', marginTop:"0px"}}></img>
                        <Carousel.Caption className='text-white' style={{ marginTop: "100px" }}>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                ))}

            </Carousel>
            <div>
                <h2 className='text-center mt-4'> MOXCO DIGITAL</h2>
                <p className='text-center'>Discover the best products at unbeatable prices. Shop now and experience the MOXCO difference!</p>
                <button style={{justifyContent:"center",borderRadius:"15PX",marginLeft:"670PX",backgroundColor:"LIGHTBLUE",color:"WHITE"
                    ,width:"150PX",height:"40PX",fontSize:"20PX",fontWeight:"bold"
                }}><Link to='/loguser'>GET START</Link></button>
                <img src="https://png.pngtree.com/background/20230517/original/pngtree-several-cameras-on-a-dark-background-picture-image_2638369.jpg" alt=""  height="500px" width={"100%"} style={{height:"500px",height:"100%"}} />
            </div>

                       <div className='Container-fluid mt-5 d-flex flex-wrap  left-0' style={{"gap":"35px", justifyContent:"center"}}>

                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse2.mm.bing.net/th/id/OIP.NiaUKWlovQoOUb0GX05zGwHaEK?pid=Api&P=0&h=180'
                         style={{ width: '100%', height: '200px', objectFit: 'cover',justifyContent:"center" }} />
                         <Card.Title>CANON</Card.Title>
                        <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>

                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse4.mm.bing.net/th/id/OIP.gqo64-z1RQfyLn7xzt-BXwHaE7?pid=Api&P=0&h=180' 
                        style={{ width: '100%', height: '200px', objectFit: 'cover' ,justifyContent:"center"}} />
                        <Card.Title>FUJIFILM</Card.Title>
                        <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>


                                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse4.mm.bing.net/th/id/OIP.IwG89FnrPrW86E3Scqq_KwHaEK?pid=Api&P=0&h=180' style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <Card.Title>SONY</Card.Title>
                        <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>



                                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse4.mm.bing.net/th/id/OIP.CsG0OssmvgKrteKSPCLflQHaEK?pid=Api&P=0&h=180' style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <Card.Title>PANASONIC</Card.Title>
                       <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>



                

                                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse3.mm.bing.net/th/id/OIP.JyVKzmbK2T3vRgTLgZnTeAHaEK?pid=Api&P=0&h=180' style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <Card.Title>NIKON</Card.Title>
                        <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>




                                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse1.mm.bing.net/th/id/OIP.fMwZPGeZu7y_OoUmYekNDAHaFi?pid=Api&P=0&h=180' style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <Card.Title>LUMIX</Card.Title>
                       <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>




                                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse1.mm.bing.net/th/id/OIP.FHsqL0ZI3Gvrn580romwSQHaFN?pid=Api&P=0&h=180' style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <Card.Title>GOPRO</Card.Title>
                        <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>




                                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse4.mm.bing.net/th/id/OIP.nJ_WWEop1xciKwDGYGcrywHaD4?pid=Api&P=0&h=180' style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <Card.Title>DRONE</Card.Title>
                        <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>




                                <Card style={{ width: '22rem',border:"2px solid black" }}>
                    <Card.Body>
                        <Card.Img variant='top' src='https://tse1.mm.bing.net/th/id/OIP.KhmS3_NbA1jhg1u1allSSAHaD4?pid=Api&P=0&h=180' style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <Card.Title>INSTA 360</Card.Title>
                        <Card.Text>
                            Capture every moment with stunning clarity and lifelike detail.
                            built to deliver professional-grade performance.
                        </Card.Text>
                    </Card.Body>
                </Card>



            </div>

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
    </div>
  )
}

export default Firsthome
