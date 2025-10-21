
import React from "react";

const CartWidget = () => {
  return (
    <div
      style={{
        color: "white",           
        display: "flex",          
        alignItems: "center",     
        marginRight: "1rem"       
      }}
    >
      <span style={{ fontSize: "1.5rem" }}>🛒</span>

      <span
        style={{
          marginLeft: "5px",          
          fontWeight: "bold",         
          backgroundColor: "white",   
          color: "#590808ff",         
          borderRadius: "50%",        
          padding: "2px 6px",         
          fontSize: "0.9rem"          
        }}
      >
        25 
      </span>
    </div>
  );
};

export default CartWidget;