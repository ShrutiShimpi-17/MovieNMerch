import axios from "axios";
import React, { useEffect, useState } from "react";

export default function () {
  let [record, setRecord] = useState([]);
  useEffect(() => {
    console.log("call API");
    let ans = axios.get("http://localhost:3001/users");
    console.log(ans);
    ans
      .then((Response) => {
        console.log(Response);
        console.log(Response.data);
        setRecord(Response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div class="container">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
          </tr>
        </thead>
        <tbody>
          {record.map((value) => (
            <tr>
              <td>{value._id}</td>
              <td>{value.name}</td>
              <td>{value.email}</td>
              <td>{value.password}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
