function Button() {
    // const handleClick =()=>console.log("Ouch!");

    //If there is an argument passing
    //  const handleClick1 =(name)=>console.log(`Don't touch me ${name}!`);


   
    //For limitting te clicks
    // let count = 0;
    // const handleClick2 = (name) => {

    //     if (count < 3) {
    //         count++;
    //         console.log(`${name} click me ${count} times`)
    //     }
    //     else {
    //         console.log(`Don't click me anymore ${name}`)
    //     }
    // }

    //events
    // const handleClick3 = (e) => {console.log(e);

    // }

    const handleClick4=(e)=>{
        e.target.textContent="Ouch!";
    }

    return (
        // <button onClick={handleClick}>Click Me</button>


        //If there is a parameter
        // <button onClick={() => handleClick1("Spandan")}>Click me</button>

        // <button onClick={() => handleClick2("Spandan")}>Click Me</button>


        // <button onClick={handleClick3}>Click Me</button>
        <button onClick={(e)=>handleClick4(e)}>Click Me</button>
    )
}

export default Button