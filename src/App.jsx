import Counter from "./components/Counter.jsx";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1 className="title">Counter App</h1>
      <Counter start={0} />
      <Counter start={10} />
    </div>
  );
}

export default App;
