
import React from "react";

import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav
      style={{
        display: "flex",              
        justifyContent: "space-between", 
        alignItems: "center",         
        padding: "1rem",              
        paddingRight: "2rem",         
        backgroundColor: "#590808ff", 
        position: "fixed",            
        top: 0,                       
        left: 0,                      
        width: "100%",               
        zIndex: 1000                  
      }}
    >
      
      <h1 style={{ color: "white" }}>CompumundoHiperMegaRed</h1>

      <ul style={{ display: "flex", listStyle: "none", gap: "5rem" }}>

        <li>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Cámaras
          </a>
        </li>
        <li>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Celulares
          </a>
        </li>
        <li>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Tablets
          </a>
        </li>
      </ul>

      <CartWidget />
    </nav>
  );
};

export default NavBar;