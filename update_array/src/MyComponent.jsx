import React, { useState } from "react";

function MyComponent() {

    const [foods,setFoods] = useState (["apple","banana","mango"])

    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value="";
        setFoods([...foods,newFood]);
    }

    function handleRemoveFood(index){
        setFoods(foods.filter(( _ ,i) => i!==index))
    }
    return (

        <div>
            <p>List of Food</p>
            <ul>
                {foods.map((food,i)=><li key={i} onClick={()=>handleRemoveFood(i)}>{food}</li>)}
            </ul>
            <input type="text" id="foodInput" placeholder="Enter Food Name" />
            <button onClick={handleAddFood}>Add Food</button>
        </div>

    );
}

export default MyComponent