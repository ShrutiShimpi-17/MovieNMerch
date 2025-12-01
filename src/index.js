import React from "react";
import ReactDom from "react-dom/client";
import App from "./components/App";
import "./style.css";
// import { Route } from "react-router";
import route from "./route";

const result = ReactDom.createRoot(document.getElementById("root"));
//result.render("hello world");

// const name = "Shruti";
// const age = 22;
// function greet() {
//   return "Good Morning";
// }
// result.render(
//   <ul>
//     <li>Name : {name}</li>
//     <li>Age : {age}</li>
//     <li>Greet : {greet()}</li>
//   </ul>
// );

result.render(route);
