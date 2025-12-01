import React, { useState } from "react";

export default function Contact(props) {
  let [count, setCount] = useState(0);
  function myfunction() {
    // props.x1 = 1000;
    // props.x1 = 2000;
    setCount(count + 1);
  }
  return (
    <div>
      <p>{props.x1}</p>
      <p>{props.x2}</p>
      <p>{count}</p>
      {/* <p>{setCount}</p> */}
      <button onClick={myfunction}>Contact</button>
    </div>
  );
}
