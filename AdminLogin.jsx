import { myContext } from "../context"
import { useContext } from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

// function AdminLogin() {
//   const { admin } = useContext(myContext)
//    const [email, setEmail] = useState("")
//    const [pass, setPass] = useState("")
 
//    const nav = useNavigate()
 
//    const handlelogin = () => {
//      const loggedadmin = admin.find(item => item.email === email && item.pass === pass)
 
//      if (loggedadmin) {
//        alert("login successfull")
//        nav('/todoo')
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
 

 

// export default AdminLogin


function AdminLogin() {
  const { admin } = useContext(myContext);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const handlelogin = () => {
    const loggedadmin = admin.find(
      (item) => item.email === email && item.pass === pass
    );

    if (loggedadmin) {
      alert("Login successful");
      nav("/prdtad");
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
        background: "linear-gradient(135deg, #6e6b69ff, #948d8dff)",
        fontFamily: "'Poppins', sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "45px 35px",
          background: "rgba(255, 255, 255, 0.51)",
          borderRadius: "20px",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          color: "white",
          textAlign: "center",
          animation: "fadeIn 1s ease-in-out",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            fontWeight: "700",
            marginBottom: "25px",
            letterSpacing: "1px",
            color: "#040404ff"
          }}
        >
          Admin Login 🔐
        </h2>
        <p style={{ marginBottom: "30px", color: "#040404ff" }}>
          Welcome back, please sign in
        </p>

        <div style={{ textAlign: "left", marginBottom: "20px" }}>
          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "8px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255,255,255,0.9)",
              fontSize: "15px",
              transition: "all 0.3s ease",
              color: "#040404ff"
            }}
            onFocus={(e) =>
              (e.target.style.boxShadow = "0 0 8px rgba(255,153,102,0.6)")
            }
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          />
        </div>

        <div style={{ textAlign: "left", marginBottom: "30px" }}>
          <label>Password</label>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "8px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255,255,255,0.9)",
              fontSize: "15px",
              transition: "all 0.3s ease",
            }}
            onFocus={(e) =>
              (e.target.style.boxShadow = "0 0 8px rgba(255,153,102,0.6)")
            }
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          />
        </div>

        <input
          type="button"
          value="Submit"
          onClick={handlelogin}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(90deg, #4790dfff, #4754e6ff)",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            fontSize: "16px",
            letterSpacing: "0.5px",
            transition: "all 0.4s ease",
          }}
          onMouseOver={(e) =>
            (e.target.style.boxShadow = "0 0 12px rgba(255,94,98,0.7)")
          }
          onMouseOut={(e) => (e.target.style.boxShadow = "none")}
        />

        <p style={{ marginTop: "25px", fontSize: "13px", color: "#090909ff" }}>
          Not an admin?{" "}
          <span style={{ color: "#110f0fff", textDecoration: "underline" }}>
            Login as user
          </span>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;

