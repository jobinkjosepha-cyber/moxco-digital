import { myContext } from "../context"
import { useContext } from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

// function Registerr() {
//   const { user, setUser } = useContext(myContext)
//   const { admin, setAdmin } = useContext(myContext)
//   const [email, setEmail] = useState("")
//   const [pass, setPass] = useState("")
//   const [role, setRole] = useState("user") // default role

//   const navigate = useNavigate()

//   const handleRegister = () => {
//     const newEntry = { email, pass }

//     if (role === "user") {
//       setUser([...user, newEntry])
//       alert("User registered successfully")
//       navigate('/loguser')
//     } else if (role === "admin") {
//       setAdmin([...admin, newEntry])
//       alert("Admin registered successfully")
//       navigate('/logadmin')
//     } else {
//       alert("Select a valid role")
//     }
//   }

//   return (
//     <div>
//       <div>
//         <div><h2 style={{ marginLeft: "24%", marginTop: "3%" }}>Register</h2></div>
//         <table>
//           <tr>
//             <label htmlFor=''>Email:</label>
//           </tr>
//           <tr>
//             <td></td>
//             <td><input type='text' value={email} onChange={e => setEmail(e.target.value)} /></td>
//           </tr>
//           <tr>
//             <label htmlFor=''>Password:</label>
//           </tr>
//           <tr>
//             <td></td>
//             <td><input type='password' value={pass} onChange={e => setPass(e.target.value)} /></td>
//           </tr>
//           <tr>
//             <label htmlFor=''>Role:</label>
//           </tr>
//           <tr>
//             <td></td>
//             <td>
//               <select value={role} onChange={e => setRole(e.target.value)}>
//                 <option value="user">User</option>
//                 <option value="admin">Admin</option>
//               </select>
//             </td>
//           </tr>
//           <tr>
//             <td>
//               <input type="button" value="Register" onClick={handleRegister} />
//             </td>
//           </tr>
//         </table>
//       </div>
//     </div>
//   )
// }

// export default Registerr



function Registerr() {
  const { user, setUser } = useContext(myContext);
  const { admin, setAdmin } = useContext(myContext);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [role, setRole] = useState("user"); // default role
  const navigate = useNavigate();

  const handleRegister = () => {
    const newEntry = { email, pass };

    if (role === "user") {
      setUser([...user, newEntry]);
      alert("User registered successfully");
      navigate("/loguser");
    } else if (role === "admin") {
      setAdmin([...admin, newEntry]);
      alert("Admin registered successfully");
      navigate("/logadmin");
    } else {
      alert("Select a valid role");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #7e7391ff, #9fa6adff)",
        fontFamily: "'Poppins', sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "rgba(238, 225, 225, 0.36)",
          borderRadius: "20px",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          width: "400px",
          padding: "45px 35px",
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
          }}
        >
          Create Account ✨
        </h2>
        <p style={{ marginBottom: "30px", color: "#eae4e4ff" }}>
          Register as a User or Admin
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
            }}
            onFocus={(e) =>
              (e.target.style.boxShadow = "0 0 8px rgba(67,206,162,0.6)")
            }
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          />
        </div>

        <div style={{ textAlign: "left", marginBottom: "20px" }}>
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
              (e.target.style.boxShadow = "0 0 8px rgba(67,206,162,0.6)")
            }
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          />
        </div>

        <div style={{ textAlign: "left", marginBottom: "30px" }}>
          <label>Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "8px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255,255,255,0.9)",
              fontSize: "15px",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onFocus={(e) =>
              (e.target.style.boxShadow = "0 0 8px rgba(24,90,157,0.5)")
            }
            onBlur={(e) => (e.target.style.boxShadow = "none")}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <input
          type="button"
          value="Register"
          onClick={handleRegister}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(90deg, #3840caff, #185a9d)",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            fontSize: "16px",
            letterSpacing: "0.5px",
            transition: "all 0.4s ease",
          }}
          onMouseOver={(e) =>
            (e.target.style.boxShadow = "0 0 12px rgba(67,206,162,0.7)")
          }
          onMouseOut={(e) => (e.target.style.boxShadow = "none")}
        />

        <p style={{ marginTop: "25px", fontSize: "13px", color: "#ddd" }}>
          Already have an account?{" "}
          <span style={{ color: "#0a0909ff", textDecoration: "underline" }}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Registerr;
