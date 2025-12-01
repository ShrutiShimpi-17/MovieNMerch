import React from "react";

export default function Comp11(props) {
  function myfunction(event) {
    console.log(event.target.innerText);
    props.p1(event.target.innerText);
  }
  return (
    <div>
      <ul>
        <li onClick={myfunction}>Puma</li>
        <li onClick={myfunction}>Campus</li>
        <li onClick={myfunction}>Nike</li>
      </ul>
    </div>
  );
}
