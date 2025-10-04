import React, { useState } from "react";

function MyComponent() {

    const [car, setCar] = useState({
        year: "2024",
        make: "Ford",
        model: "Mustang"
    })

    function handeleYearChange(e) {
        setCar({...car,year:e.target.value})
    }
    function handeleMakeChange(e) {
         setCar({...car,make:e.target.value})
     }
    function handeleModelChange(e) { 
         setCar({...car,model:e.target.value})
    }

    return (
        <div>
            <p>Your Favorite Car is : {car.year} {car.make} {car.model}</p>
            <input type="number" value={car.year} onChange={handeleYearChange}/><br />
            <input type="text" value={car.make} onChange={handeleMakeChange} /><br />
            <input type="text" value={car.model} onChange={handeleModelChange}/>
        </div>
    );

}

export default MyComponent