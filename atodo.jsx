import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Image from './logo.png'
import Imagee from './lgb.png'


function Atodo() {
    const [todo, setTodo] = useState([])
    const [addtask, setAddtask] = useState({
        name: "",
        price: "",
        quantity: "",
        category: "",
        image: ""
    })
    const [editIndex, setEditIndex] = useState(-1)

    // Load data from localStorage
    useEffect(() => {
        const savedProducts = localStorage.getItem("adminProducts")
        if (savedProducts) {
            setTodo(JSON.parse(savedProducts))
        }
    }, [])

    // Save data to localStorage when it changes
    useEffect(() => {
        localStorage.setItem("adminProducts", JSON.stringify(todo))
    }, [todo])

    function handleAddTask() {
        const { name, price, quantity, category, image } = addtask
        if (name && price && quantity && category && image) {
            if (editIndex === -1) {
                setTodo([...todo, addtask])
            } else {
                const updated = [...todo]
                updated[editIndex] = addtask
                setTodo(updated)
                setEditIndex(-1)
            }
            setAddtask({ name: "", price: "", quantity: "", category: "", image: "" })
        }
    }

    function handleDelete(index) {
        const filtered = todo.filter((_, i) => i !== index)
        setTodo(filtered)
    }

    function handleEdit(index) {
        setEditIndex(index)
        setAddtask(todo[index])
    }

    function handleChange(e) {
        setAddtask({ ...addtask, [e.target.name]: e.target.value })
    }

    return (
        <div  style={{backgroundColor:"whitesmoke"}}>
            <nav style={{
                backgroundColor: "black", color: "white", padding: "10px",
                display: "flex", justifyContent: "center", alignItems: "center"
            }}>
                <div style={{ fontSize: "35px", fontWeight: "bold", marginRight: "100px" }}>
                     <img src={Imagee} alt="gh" height={"200px"} width={"250px"}
                                     />MOXCO DIGITAL</div>
                <ul style={{ display: "flex", gap: "25px", listStyle: "none",fontSize:"25px",fontWeight:"bold" , }}>
                    <li><Link to='/mhome' style={{ color: "white", textDecoration: "none" }}>Home</Link></li>
                    <li><Link to='/prdtad' style={{ color: "white", textDecoration: "none" }}>Products</Link></li>
                </ul>
            </nav>

            {/* Add Product Form */}
            <div style={{
                width: "700px", backgroundColor: "lightblue", margin: "50px auto",
                borderRadius: "25px", padding: "30px"
            }}>
                <h2 style={{ textAlign: "center" }}>Admin Product Panel</h2>

                <div style={{
                    display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginTop: "20px"
                }}>
                    <input name="name" value={addtask.name} onChange={handleChange} placeholder="Product Name" />
                    <input name="price" value={addtask.price} onChange={handleChange} placeholder="Price" />
                    <input name="quantity" value={addtask.quantity} onChange={handleChange} placeholder="Quantity" />
                    <input name="category" value={addtask.category} onChange={handleChange} placeholder="Category" />
                    <input name="image" value={addtask.image} onChange={handleChange}
                        placeholder="Image URL" style={{ gridColumn: "span 2" }} />
                </div>

                <button onClick={handleAddTask} style={{
                    marginTop: "20px", display: "block", marginLeft: "auto", marginRight: "auto",
                    backgroundColor: "black", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px"
                }}>
                    {editIndex === -1 ? "Add Product" : "Update Product"}
                </button>
            </div>

            {/* Product Display */}
            <div style={{
                display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "25px", marginTop: "30px"
            }}>
                {
                    todo.map((prod, i) => (
                        <div key={i} style={{
                            width: "250px", border: "2px solid black", boxShadow: "5px 5px 10px gray",
                            borderRadius: "15px", textAlign: "center", padding: "10px"
                        }}>
                            <img src={prod.image} alt={prod.name} style={{
                                width: "100%", height: "150px", borderRadius: "10px", objectFit: "cover"
                            }} />
                            <h3>{prod.name}</h3>
                            <p>₹{prod.price}</p>
                            <p>Qty: {prod.quantity}</p>
                            <p>Category: {prod.category}</p>
                            <button onClick={() => handleEdit(i)} style={{
                                backgroundColor: "#1976d2", color: "white", marginRight: "5px",
                                padding: "5px 10px", borderRadius: "5px", border: "none"
                            }}>EDIT</button>
                            <button onClick={() => handleDelete(i)} style={{
                                backgroundColor: "red", color: "white",
                                padding: "5px 10px", borderRadius: "5px", border: "none"
                            }}>DELETE</button>
                        </div>
                    ))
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
                
                
                    <p style={{marginLeft:"-1100px",marginTop:"290px",fontSize:"15px",position:"absolute"}}>Discover the best products<br></br> at unbeatable prices. 
                        Shop now  <br />and experience the MOXCO difference!</p>
            </div>
        </div>
    )
}

export default Atodo
