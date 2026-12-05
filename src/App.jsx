import { useState } from "react";
import "./App.css";

import CurrencyConverter from "./components/currencyConverter/components/CurrencyConverter";
import Cart from "./components/Cart/Component/Cart";
import InfiniteScrollList from "./components/InfiniteScroll/components/InfiniteScrollList";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Cart />
    </>
  );
}

export default App;
