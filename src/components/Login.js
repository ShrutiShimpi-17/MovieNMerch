import React, { useRef } from "react";
import axios from "axios";
import { data } from "react-router";

export default function Login() {
  let x1 = useRef();
  let x2 = useRef();
  let x3 = useRef();

  function myfunction() {
    console.log(x1);
    console.log(x2);
    console.log(x3);
    console.log(x1.current.value);
    console.log(x2.current.value);
    console.log(x3.current.value);

    let data = {
      name: x1.current.value,
      email: x2.current.value,
      password: x3.current.value,
    };

    let ans = axios.post("http://localhost:3001/add-user", data);
    console.log(ans);
    ans
      .then((response) => {
        console.log(error);
      })
      .catch((error) => {
        console.log(error);
      });
  }
  return (
    <div>
      <input ref={x1} type="text" placeholder="Enter Name" />
      <input ref={x2} type="text" placeholder="Email-id" />
      <input ref={x3} type="text" placeholder="Password" />

      <button onClick={myfunction} class="btn btn-primary">
        Submit
      </button>
    </div>
  );
}
