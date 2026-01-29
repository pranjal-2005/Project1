import React from "react";


function landing({onNavigate}) {
    return (
        <div style={{ padding: "50px", }}>
            <h1>Welcome to Our Application</h1>
            <nav style={{display:"flex", gap:"15px",marginBottom:"20px" }}>
            <button onClick={() => onNavigate("home")}>Home</button>
            <button onClick={() => onNavigate("about")}>About</button>
            <button onClick={() => onNavigate("contact")}>Contact</button>
            <button onClick={() => onNavigate("login")}>Login</button>
            <button onClick={() => onNavigate("register")}>Register</button>
            </nav>

            <p>This is the landing page of the website.</p>

            </div>

           
        
    )
}

export default landing;