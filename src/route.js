import { BrowserRouter, Routes, Route } from "react-router";
// import App from "./components/App";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Contact from "./components/Contact";
import PageNotFound from "./components/PageNotFound";
import Show1 from "./components/Show1";
import Adduser from "./components/Adduser";
import Showuser from "./components/Showuser";
import App from "./components/App";
import Comp1 from "./components/Comp1";
import Comp2 from "./components/Comp2";
import Comp3 from "./components/Comp3";
import Comp4 from "./components/Comp4";
import Popular from "./components/Popular";
import TopRatedcomp from "./components/TopRatedcomp";
import Upcoming from "./components/Upcoming";
import Compp10 from "./components/Compp10";
import Comp11 from "./components/Comp11";
import Comp12 from "./components/Comp12";
import Search from "./components/Search";
const route = (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        //by default app will load
        <Route path="" element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="contact" element={<Contact x1="100" x2="200" />} />
        <Route path="show" element={<Show1 />} />
        <Route path="Adduser" element={<Adduser />} />
        <Route path="showuser" element={<Showuser />} />
        <Route path="comp1" element={<Comp1 />} />
        <Route path="comp2" element={<Comp2 />} />
        <Route path="comp3" element={<Comp3 />} />
        <Route path="comp4" element={<Comp4 />} />
        <Route path="popular" element={<Popular />} />
        <Route path="toprated" element={<TopRatedcomp />} />
        <Route path="upcoming" element={<Upcoming />} />
        <Route path="comp10" element={<Compp10 />} />
        <Route path="comp11" element={<Comp11 />} />
        <Route path="comp12" element={<Comp12 />} />
        <Route path="search" element={<Search />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default route;
