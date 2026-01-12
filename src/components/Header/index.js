import {Link, withRouter} from 'react-router-dom'
import {FaMoon} from 'react-icons/fa'
import {FiSun} from 'react-icons/fi'
import ThemeContext from '../../context/ThemeContext'
import LogoutPopup from '../LogoutPopup'
import './index.css'

const Header = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value

      const logoUrl = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      return (
        <nav className="header-container">
          <Link to="/" className="logo-link">
            <img src={logoUrl} alt="website logo" className="header-logo" />
          </Link>

          <div className="header-actions">
            <button
              type="button"
              data-testid="theme"
              className="icon-btn"
              onClick={toggleTheme}
            >
              {isDarkTheme ? <FiSun size={20} /> : <FaMoon size={20} />}
            </button>

            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
              className="profile-img"
            />

            <LogoutPopup />
          </div>
        </nav>
      )
    }}
  </ThemeContext.Consumer>
)

export default withRouter(Header)
