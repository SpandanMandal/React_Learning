function Button2(){

    const buttonStyle={
    marginRight:"20px",
    backgroundColor: "yellow",
    color: "brown",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
    fontFamily: "Arial, sans-serif",
    fontWeight: "bold",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    transition: "background-color 0.3s ease",
}


    return(
        <button style={buttonStyle}>Inline CSS Button</button>
    )
       
    };

export default Button2;