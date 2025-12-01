import React from "react";
import axios from "axios";
class Adduser extends React.Component {
  constructor() {
    super();
    this.x1 = React.createRef();
    this.x2 = React.createRef();
    this.x3 = React.createRef();
  }

  myfunction() {
    console.log(this.x1.current.value);
    console.log(this.x2.current.value);
    console.log(this.x3.current.value);
    let data = {
      name: this.x1.current.value,
      email: this.x2.current.value,
      password: this.x3.current.value,
    };
    axios.post("http://localhost:3001/add-user", data);
  }
  render() {
    return (
      <div className="container">
        <h1>Add User Components</h1>
        <input type="text" ref={this.x1} />
        <input type="email" ref={this.x2} />
        <input type="Number" ref={this.x3} />
        <button
          onClick={() => {
            this.myfunction();
          }}
        >
          Login
        </button>
      </div>
    );
  }
}

export default Adduser;
