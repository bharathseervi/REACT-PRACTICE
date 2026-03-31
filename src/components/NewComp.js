import React, { Component } from 'react'
import OIP from "./OIP.webp";
import r from "./R.png"

export class NewComp extends Component {
  constructor(props) {
    super(props)

    this.state = {
      message: "Subscribe",
      sub: "Subscribe",
      imageURL: OIP   // ✅ fixed name
    }
  }

  styles = {
    fontStyle: "italic",
    color: "black"
  }

  style1 = {
    fontStyle: "italic",
    color: "red"
  }

  Buttonch = () => {
    this.setState({
      message: "i am bharath",
      sub: "Subscribed",
      imageURL: r   // ✅ change image on click
    })
  }
imageChange=()=>{
    this.setState({
        imageURL :r ,
        message:"Thnsku"
    })
}
  render() {
    return (
      <div className="App">
        <h3 style={this.styles}>{this.state.message}</h3>

        <button onClick={this.Buttonch} style={this.style1}>
          {this.state.sub}
        </button>

        <p></p>

        <img
          style={{ width: "30px", height: "30px" }}   // ✅ fixed
          src={this.state.imageURL}
          alt=""
          onClick={this.imageChange}
        />
      </div>
    )
  }
}

export default NewComp