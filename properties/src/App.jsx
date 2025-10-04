import Student from "./Student.jsx";

function App() {
  return (
    <>
      <Student name="John" age={20} isstudent={true} />
      <Student name="Jane" age={22} isstudent={false} />
      <Student name="Alice" age={56} isstudent={true} />
      <Student name="Bob" age={21} isstudent={false} />
      <Student/>
    </>
  );
}

export default App;
