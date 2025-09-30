import React from "react";
import WelcomeMessage from "./WelcomeMessage";

const Home = () => {
  return (
    <div>
      <h2>Home Page</h2>
      <WelcomeMessage />
      <p>Welcome to our React app with routing and conditional rendering.</p>
      <img 
      src="https://letsenhance.io/static/73136da51c245e80edc6ccfe44888a99/396e9/MainBefore.jpg"
        alt="Home" 
        style={{ width: "100%", borderRadius: "10px", marginTop: "20px" }} 
      />
      <button 
        onClick={() => alert("You clicked me!")}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#4caf50",
          color: "white",
          cursor: "pointer"
        }}
      >
        Click Me
      </button>
    </div>
  );
};

export default Home;
