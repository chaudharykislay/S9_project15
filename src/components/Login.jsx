import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login({ login }) {
  const [username, setUsername] = useState("");
 
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    

    
  if(password==="admin123" && username==="admin"){
     navigate("/admin");
    return;
  }
  if(password==="user123" && username==="user"){
    navigate("/user");
    return;
  }
  
  else{
    alert("Invalid credentials");
  }
};

  return (
 
  <div className="login-container">
    <form className="login-box" onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>
    </form>
  </div>
);



}

export default Login;