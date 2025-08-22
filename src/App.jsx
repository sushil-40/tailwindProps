import "./App.css";
import Card from "./Card";
function App() {
  let myObj = {
    name: "sushil",
    age: 25,
  };
  let newArr = [1, 2, 3, 4];
  return (
    <>
      <h1 className="bg-green-400 text-black p-4 rounded-xl">Tailwind Test</h1>

      <Card
        userName="chai or code"
        someObject={myObj}
        someArray={newArr}
        btnText="Click me"
      />
      <Card userName="Sushil" />
    </>
  );
}

export default App;
