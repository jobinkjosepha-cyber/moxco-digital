import { myContext } from "../context"
import { Link, useNavigate } from "react-router-dom"
import { useContext } from "react"
import { useState } from "react"

// function UserLogin() {
//   const { user } = useContext(myContext)
//    const [email, setEmail] = useState("")
//    const [pass, setPass] = useState("")
 
//    const nav = useNavigate()
 
//    const handlelogin = () => {
//      const loggedUser = user.find(item => item.email === email && item.pass === pass)
 
//      if (loggedUser) {
//        alert("login successfull")
//        nav('/Disc')
//      }
   
 
//      else {
//        alert("login failed! try again")
//      }
//    }
//    return (
//      <div>
//        <div>
//          <div><h2 style={{ marginLeft: "24%", marginTop: "3%" }}>Login</h2></div>
//          <table>
//            <tr>
//              <label htmlFor=''>Email:</label>
//            </tr>
//            <tr>
//              <td></td>
//              <td><input type='text' value={email} onChange={e => setEmail(e.target.value)}></input></td>
//            </tr>
//            <tr>
//              <label htmlFor=''>Password:</label>
 
//            </tr>
//            <tr>
//              <td></td>
//              <td><input type='password' value={pass} onChange={e => setPass(e.target.value)}></input></td>
 
//            </tr>
//            <tr>
//              <td>
//                <input type="button" name="" id="" value="submit" onClick={handlelogin} />
//              </td>
//            </tr>
//          </table>
//        </div>
 
//      </div>
//    )
//  }
 
 
 

// export default UserLogin


function UserLogin() {
  const { user } = useContext(myContext);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const nav = useNavigate();

  const handlelogin = () => {
    const loggedUser = user.find(
      (item) => item.email === email && item.pass === pass
    );

    if (loggedUser) {
      alert("Login successful");
      nav("/mhome");
    } else {
      alert("Login failed! Try again");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #a7a5a9ff 0%, #57719dff 100%)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "40px 30px",
          background: "rgba(230, 217, 217, 0.56)",
          borderRadius: "20px",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          textAlign: "center",
          color: "white",
          animation: "fadeIn 1s ease-in-out",
        }}
      >
        <h2 style={{ marginBottom: "25px", fontSize: "28px" ,color:"black"}}>Login</h2>

        <div style={{ textAlign: "left", marginBottom: "15px" }}>
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "8px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255, 255, 255, 0.8)",
            }}
          />
        </div>

        <div style={{ textAlign: "left", marginBottom: "20px" }}>
          <label>Password:</label>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "8px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255, 255, 255, 0.8)",
            }}
          />
        </div>

        <input
          type="button"
          value="Submit"
          onClick={handlelogin}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            background: "#2575fc",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.background = "#6a11cb")}
          onMouseOut={(e) => (e.target.style.background = "#2575fc")}
        />

<Link to='/reji' style={{color:"white",textDecoration:"none",marginTop:"20px",display:"inline-block"}}>New User? Register Here
         <input
          type="button"
          value="REGISTER"
          onClick={handlelogin}
          style={{
            marginTop:"10px",
            width: "70%",
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            background: "#2b487aff",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.background = "#6a11cb")}
          onMouseOut={(e) => (e.target.style.background = "#2575fc")}
        /></Link>
      </div>
    </div>
  );
}

export default UserLogin;

