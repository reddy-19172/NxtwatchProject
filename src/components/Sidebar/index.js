import {Link, withRouter} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {GiGamepad} from 'react-icons/gi'
import {MdPlaylistAdd} from 'react-icons/md'

import ThemeContext from '../../context/ThemeContext'
import './index.css'

const Sidebar = props => {
  const {location} = props
  const {pathname} = location

  const getActiveClass = path => (pathname === path ? 'active-link' : '')

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <div
            className={`sidebar-container ${
              isDarkTheme ? 'sidebar-dark' : 'sidebar-light'
            }`}
          >
            <ul className="sidebar-list">
              <li className="sidebar-item">
                <Link
                  to="/"
                  className={`sidebar-link ${getActiveClass('/')} ${
                    isDarkTheme ? 'text-dark' : 'text-light'
                  }`}
                >
                  <AiFillHome
                    size={20}
                    className={`icon ${pathname === '/' ? 'active-icon' : ''}`}
                  />
                  <p className="sidebar-text">Home</p>
                </Link>
              </li>

              <li className="sidebar-item">
                <Link
                  to="/trending"
                  className={`sidebar-link ${getActiveClass('/trending')} ${
                    isDarkTheme ? 'text-dark' : 'text-light'
                  }`}
                >
                  <HiFire
                    size={20}
                    className={`icon ${
                      pathname === '/trending' ? 'active-icon' : ''
                    }`}
                  />
                  <p className="sidebar-text">Trending</p>
                </Link>
              </li>

              <li className="sidebar-item">
                <Link
                  to="/gaming"
                  className={`sidebar-link ${getActiveClass('/gaming')} ${
                    isDarkTheme ? 'text-dark' : 'text-light'
                  }`}
                >
                  <GiGamepad
                    size={20}
                    className={`icon ${
                      pathname === '/gaming' ? 'active-icon' : ''
                    }`}
                  />
                  <p className="sidebar-text">Gaming</p>
                </Link>
              </li>

              <li className="sidebar-item">
                <Link
                  to="/saved-videos"
                  className={`sidebar-link ${getActiveClass('/saved-videos')} ${
                    isDarkTheme ? 'text-dark' : 'text-light'
                  }`}
                >
                  <MdPlaylistAdd
                    size={20}
                    className={`icon ${
                      pathname === '/saved-videos' ? 'active-icon' : ''
                    }`}
                  />
                  <p className="sidebar-text">Saved Videos</p>
                </Link>
              </li>
            </ul>

            <div className="sidebar-footer">
              <p
                className={`contact-heading ${
                  isDarkTheme ? 'text-dark' : 'text-light'
                }`}
              >
                CONTACT US
              </p>

              <div className="social-icons">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                  className="social-icon"
                />
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                  className="social-icon"
                />
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                  className="social-icon"
                />
              </div>

              <p
                className={`contact-desc ${
                  isDarkTheme ? 'text-dark' : 'text-light'
                }`}
              >
                Enjoy! Now to see your channels and recommendations!
              </p>
            </div>
          </div>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default withRouter(Sidebar)
