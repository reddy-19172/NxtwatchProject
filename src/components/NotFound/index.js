import {useContext} from 'react'
import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'

import './index.css'

const NotFound = () => {
  const {isDarkTheme} = useContext(ThemeContext)

  const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'
  const headingColor = isDarkTheme ? '#ffffff' : '#1e293b'
  const textColor = isDarkTheme ? '#d7dfe9' : '#475569'

  const notFoundImg = isDarkTheme
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'

  return (
    <>
      <Header />
      <div className="notfound-route">
        <Sidebar />
        <div className="not-found-container" style={{backgroundColor: bgColor}}>
          <img src={notFoundImg} alt="not found" className="not-found-img" />
          <h1 className="not-found-heading" style={{color: headingColor}}>
            Page Not Found
          </h1>
          <p className="not-found-text" style={{color: textColor}}>
            We are sorry, the page you requested could not be found.
          </p>
        </div>
      </div>
    </>
  )
}

export default NotFound
