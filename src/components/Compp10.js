import React, { useState } from "react";
import Comp11 from "./Comp11";
import Comp12 from "./Comp12";

export default function Compp10() {
  let [data, setData] = useState("");
  function parentcomponentfuction(value) {
    console.log("Parent component called", value);
    setData(value);
  }
  return (
    <div className="container">
      <h1>State Lift Example</h1>
      <div className="row">
        <div className="col-xl-3">
          <Comp11 p1={parentcomponentfuction} />
        </div>
        <div className="col-xl-9">
          <Comp12 p2={data} />
        </div>
      </div>
    </div>
  );
}
