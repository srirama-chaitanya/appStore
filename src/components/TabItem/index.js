// src/components/TabItem/index.js
import './index.css' // Import the CSS for TabItem
import {Component} from 'react'

class TabItem extends Component {
  render() {
    const {tabDetails, onChangeTab, isActive} = this.props // Destructure props
    const {tabId, displayText} = tabDetails // Destructure tabDetails

    // Determine the class name based on isActive prop
    const tabBtnClassName = isActive ? 'tab-button active-tab' : 'tab-button'

    // Handle click event for the tab button
    const onClickTab = () => {
      onChangeTab(tabId) // Call the onChangeTab function passed from parent with tabId
    }

    return (
      <li className="tab-item">
        {' '}
        {/* Use a list item for better semantic structure */}
        <button type="button" className={tabBtnClassName} onClick={onClickTab}>
          {displayText}
        </button>
      </li>
    )
  }
}

export default TabItem
