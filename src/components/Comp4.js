import React, { useContext } from "react";
import contextapi from "../contextAPI";

export default function Comp4(props) {
  let ans = useContext(contextapi);
  return (
    <div>
      {props.p2}
      <hr />
      <contextapi.Consumer>
        {(value) => <div>Data from context consumer is {value}</div>}
      </contextapi.Consumer>
      <hr />
      data from context api is {ans}
    </div>
  );
}
