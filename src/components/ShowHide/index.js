import './index.css'
import {Component} from 'react'

class ShowHide extends Component {
  state = {isFirstnameShowed: false, isLastnameShowed: false}

  onFirstname = () => {
    this.setState(prevState => ({
      isFirstnameShowed: !prevState.isFirstnameShowed,
    }))
  }

  onLastname = () => {
    this.setState(prevState => ({
      isLastnameShowed: !prevState.isLastnameShowed,
    }))
  }

  render() {
    const {isFirstnameShowed, isLastnameShowed} = this.state

    return (
      <div className="bg-container">
        <h1 className="heading">Show/Hide</h1>
        <div className="fullname-container">
          <div className="container">
            <button type="button" className="button" onClick={this.onFirstname}>
              {' '}
              Show/Hide Firstname
            </button>
            {isFirstnameShowed && (
              <div className="name-container">
                <p className="name">Joe</p>
              </div>
            )}
          </div>
          <div className="container">
            <button type="button" className="button" onClick={this.onLastname}>
              {' '}
              Show/Hide Lastname
            </button>
            {isLastnameShowed && (
              <div className="name-container">
                <p className="name">Jonas</p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default ShowHide
