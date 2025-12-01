import axios from "axios";
import React from "react";
import { useEffect, useState } from "react";

export default function Popular() {
  let [api, setAPI] = useState([]);
  useEffect(() => {
    console.log("call API data");
    let ans = axios.get(
      `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.REACT_APP_KEY}&language=en-US&page=1`
    );
    ans.then((Response) => {
      console.log(Response.data.results);
      setAPI(Response.data.results);
    });
    console.log(ans);
  }, []);
  return (
    <div className="container">
      <h1>Popular Movies</h1>
      <div className="row">
        {api.map((value) => (
          <div className="col-xl-3">
            <img
              src={"https://image.tmdb.org/t/p/w500" + value.poster_path}
              class="img-fluid"
            />
                <p>{value.original_title}</p>
                <p>
                    <Link to="/single">view movie</Link>
                </p>
          </div>
        ))}
      </div>
    </div>
  );
}
