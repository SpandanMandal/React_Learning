function List() {
    const fruits = [
        { id: 1, name: "apple", calorie: 52 },
        { id: 2, name: "banana", calorie: 89 },
        { id: 3, name: "orange", calorie: 47 },
        { id: 4, name: "pineapple", calorie: 50 },
        { id: 5, name: "coconut", calorie: 354 },
    ];
    fruits.push({ id: 6, name: "grape", calorie: 69 });
    
    
    //for sorting the list
    // fruits.sort((a,b)=>a.name.localeCompare(b.name));

    
    //for sorting the list in reverse order
    //fruits.sort((a, b) => b.name.localeCompare(a.name));
    
    
    
    //for sorting by calorie
    // fruits.sort((a, b) => a.calorie-b.calorie );
   
   
    //reverse numeric order
    // fruits.sort((a, b) => b.calorie-a.calorie );

    
    // for mapping the list
    // const listItems = fruits.map((fruit) => (
    //     <li key={fruit.id}>
    //         {fruit.name}:&nbsp;<b>{fruit.calorie}</b>
    //     </li>
    // ));


    // for mapping the list after filtering based on low calorie
    // const lowcalfruit = fruits.filter(fruit => fruit.calorie < 60);

    // const listItems1 = lowcalfruit.map(lowcalfruit =>
    //     <li key={lowcalfruit.id}>
    //         {lowcalfruit.name}:&nbsp;<b>{lowcalfruit.calorie}</b>
    //     </li>
    // );


    //based on high calorie
    const highcalfruit = fruits.filter(fruit => fruit.calorie > 60);

    const listItems2 = highcalfruit.map(highcalfruit =>
        <li key={highcalfruit.id}>
            {highcalfruit.name}:&nbsp;<b>{highcalfruit.calorie}</b>
        </li>
    );


    return (
    // <ol>{listItems}</ol>
    // ,
    //  <ol>{listItems1}</ol>
    // ,
        <ol>{listItems2}</ol>
    );
}
export default List;
