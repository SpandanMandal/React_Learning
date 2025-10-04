import List from "./List.jsx";

function App() {

  const fruits = [
    { id: 1, name: "apple", calorie: 52 },
    { id: 2, name: "banana", calorie: 89 },
    { id: 3, name: "orange", calorie: 47 },
    { id: 4, name: "pineapple", calorie: 50 },
    { id: 5, name: "coconut", calorie: 354 },
  ];

  const vegetables = [
    { id: 6, name: "potatoes", calorie: 77 },
    { id: 7, name: "brinjal", calorie: 25 },
    { id: 8, name: "carrots", calorie: 41 },
    { id: 9, name: "corn", calorie: 86 },
    { id: 10, name: "broccoli", calorie: 55 },
  ];

  const play = [
    { id:11 , name: "cricket", calorie: 1025 },
    { id: 12, name: "football", calorie: 1056 },
    { id: 13, name: "voleyball", calorie: 753 },
    { id:14 , name: "carrom", calorie: 92 },
    { id: 15, name: "baseball", calorie: 536 },
  ];

  return (
    <>
      <List items={fruits} category="Fruits" />
      <List items={vegetables} category="Vegetables" />
      <List items={play} category="Plays" />
    </>
  )
}

export default App
