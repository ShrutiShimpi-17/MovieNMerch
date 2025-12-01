import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import { Outlet } from "react-router";
import { Provider } from "react-redux";
import mystore from "../redux/mystore";

function App() {
  return (
    <>
      <Provider store={mystore}>
        <Header />
        <Outlet /> {/*login,reg,pagenotfound,contact all will render*/}
        <Footer />
      </Provider>
    </>
  );
}
export default App;
