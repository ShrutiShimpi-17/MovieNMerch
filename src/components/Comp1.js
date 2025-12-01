import React, { useRef, useState } from "react";
import Comp2 from "./Comp2";
import contextapi from "../contextAPI";

export default function Comp1() {
  let x1 = useRef();
  let [Country, setCountry] = useState("");
  function myfunction() {
    console.log(x1.current.value);
    setCountry(x1.current.value);
  }
  return (
    <div className="container">
      <h1>Props Drilling</h1>
      <input ref={x1} type="text" placeholder="Enter Country Name" />
    
      <button onClick={myfunction}>Search</button>
          <hr />
          <contextapi.Provider value={Country}>
              <Comp2 p1={Country}/>
          </contextapi.Provider>
    </div>
  );
}
