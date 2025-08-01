// src/components/AppItem/index.js
import './index.css' // Import the CSS for AppItem
import {Component} from 'react'

class AppItem extends Component {
  render() {
    const {appDetails} = this.props // Destructure appDetails from props
    const {appName, imageUrl} = appDetails // Destructure appName and imageUrl

    return (
      <li className="app-item">
        {' '}
        {/* Use a list item for better semantic structure */}
        <img src={imageUrl} alt={appName} className="app-image" />
        <p className="app-name">{appName}</p>
      </li>
    )
  }
}

export default AppItem
