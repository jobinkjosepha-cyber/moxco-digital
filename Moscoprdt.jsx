import React, { useState } from 'react'
import { useContext } from 'react';
import { myContext } from '../context';
import { Link, useNavigate } from 'react-router-dom';
import { producttss } from './moxcoimg';
import Image from './logo.png'
import Imagee from './lgb.png'

function Moscoprdt() {
  
  const { productes, like, cart, setlike, setCart } = useContext(myContext)
  console.log("hj", productes);
  const [searchquery, setSearchquery] = useState('')
  const [filteredData, setFilterdData] = useState(producttss)
const nav=useNavigate()


  function handleLike(prod) {
    if (like.includes(prod)) {
      setlike(like.filter(item => item !== prod))
    }
    else {
      setlike([...like, prod])
    }

  }
  console.log("liked", like);

  function handleAddtocart(prod) {
    if (cart.includes(prod)) {
      setCart(like.filter(item => item !== prod))
    }
    else {
      setCart([...cart, prod])
    }

  }
  console.log("carted", cart);


  function handleSearch(e) {
    const query = e.target.value
    setSearchquery(query)


    const filtered = productes.filter(productes =>
      (productes.productname && productes.productname.toLowerCase().includes(query ? query.toLowerCase() : "")) ||
      productes.price?.toString().includes(query) ||
      (productes.category && productes.category.toLowerCase().includes(query ? query.toLowerCase() : ""))
    // const filtered = product.filter(product => product.productname.toLowerCase().includes(query.toLowerCase()) ||
    //         product.price.toString().includes(query) || product.category.toLowerCase().includes(query.toLowerCase()))
    //    setFilterdData(filtered) 
    )
   setFilterdData(filtered)
  }
  console.log("filter", filteredData)
 
const category=[...new Set(productes.map(productes=> productes.category))]
console.log("cat",category);

function handleselcet(e){
  const query=e.target.value
  nav(`/mgory/${query}`)
}
  return (
    <div  style={{backgroundColor:"whitesmoke"}}>

      <div>
      <div class="main">
        <nav style={{backgroundColor:"black", color:"white",alignItems:"center", justifyContent:"center",
             padding:"10px", fontSize:"20px", fontWeight:"bold", display:"flex",gap:"50px"}}>

            <div style={{fontSize:"30px",fontWeight:"bold" ,color:"white"}}> <img src={Imagee} alt="gh" height={"150px"} width={"250px"}
                             />MOXCO DIGITAL</div>
            
            <input style={{ border: "1px sold gray" }} type="text" placeholder='search' value={searchquery} onChange={handleSearch} />&nbsp;&nbsp;

            
      <select style={{padding:"4px 5px",border:"2px 3px"}} onChange={handleselcet} name="" id="">
        <option>select category </option>
        {
          category.map(cate=>
            <option value={cate}>{cate}</option>
          )
        }
      </select>

       <button><Link to='/wishlist'      style={{textDecoration:"none",color:"white"}}
>like</Link> </button>
      <button><Link to='/displaycart'      style={{textDecoration:"none",color:"white"}}
>cart</Link>  </button>

  <ul style={{listStyleType:"none", display:"flex", gap:"30px"}}>
                <li><Link to='/mhome'      style={{textDecoration:"none",color:"white"}}
>Home</Link></li>
                
            </ul>

        </nav>
        </div>
      </div>
     


      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginLeft: '50px',marginTop:"20px" }}>

        {
          filteredData.map((producttss) =>
            <div style={{ border: '1px solid black', borderRadius: '5px', padding: '10px', marginLeft: '10px', textAlign: 'center' }}>
              {producttss.productname}<br></br>
              <img src={producttss.Image} alt='ello us' style={{ width: '300px', height: '300px' }} /><br></br>
              {producttss.price}<br></br>
              {producttss.quantity} <br />


              <button onClick={() => handleLike(producttss)} style={{ width: '100px', height: '30px', backgroundColor: 'lightblue' }} >
                {
                  like.includes(producttss) ? 'unlike' : 'like'
                }
              </button>
              <button onClick={() => handleAddtocart(producttss)} style={{ margin: '4px', height: '30px', width: '150px', backgroundColor: 'red' }}>
                {
                  cart.includes(producttss) ? 'Added' : 'Add to cart'
                }
              </button>

            </div>
          )
        }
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
  )
}

export default Moscoprdt
