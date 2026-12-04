import { useState } from "react";
import "./App.css";
import InfiniteScrollList from "./components/InfiniteScrollList";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <InfiniteScrollList />
    </>
  );
}

export default App;
