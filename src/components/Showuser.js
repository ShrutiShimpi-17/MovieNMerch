import React, { Component } from "react";
import axios from "axios";

export default class Showuser extends Component {
  constructor() {
    super();
    console.log(this);
    {
      /*let[count,setcount]=userState(0)*/
    }
    this.state = {
      apidata: [],
    };
  }

  componentDidMount() {
    // console.log("Component did mount called");
    let ans = axios.get("http://localhost:3001/users");
    console.log(ans);
    ans.then((response) => {
      console.log(response.data);
      this.setState({ apidata: response.data });
    });
  }

  componentWillUnmount() {
    console.log("ComponentWilUnmount is called");
  }
  render() {
    console.log(this);
    const data = this.state.apidata;
    return (
      <div className="container">
        <h1>Showuser</h1>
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
            {data.map((value) => (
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
}
