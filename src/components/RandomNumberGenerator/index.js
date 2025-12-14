import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state = {randomNum: 0}

  generateNum = () => {
    const randomNumber = Math.ceil(Math.random() * 99)
    this.setState({randomNum: randomNumber})
  }

  render() {
    const {randomNum} = this.state
    return (
      <div className="card">
        <h1 className="title">Random Number</h1>
        <p>Generate a random number in the range of 0 to 100</p>
        <button type="button" onClick={this.generateNum}>
          Generate
        </button>
        <p className="randNum">{randomNum}</p>
      </div>
    )
  }
}

export default RandomNumberGenerator
