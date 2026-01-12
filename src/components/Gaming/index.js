import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Gaming extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok) {
      this.setState({
        videosList: data.videos,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = isDarkTheme => (
    <div className="failure-container">
      <img
        src={
          isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        }
        alt="failure view"
        className="failure-img"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We are having some trouble</p>
      <button type="button" onClick={this.getGamingVideos}>
        Retry
      </button>
    </div>
  )

  renderGamingVideos = () => {
    const {videosList} = this.state

    return (
      <ul className="gaming-videos">
        {videosList.map(video => (
          <Link
            to={`/videos/${video.id}`}
            key={video.id}
            className="gaming-link"
          >
            <li className="gaming-item">
              <img
                src={video.thumbnail_url}
                alt="video thumbnail"
                className="gaming-thumbnail"
              />
              <p className="gaming-title">{video.title}</p>
              <p className="gaming-views">
                {video.view_count} Watching Worldwide
              </p>
            </li>
          </Link>
        ))}
      </ul>
    )
  }

  renderGamingContent = isDarkTheme => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.loading:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderGamingVideos()
      case apiStatusConstants.failure:
        return this.renderFailureView(isDarkTheme)
      default:
        return null
    }
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'
          const headingColor = isDarkTheme ? '#ffffff' : '#1e293b'

          return (
            <>
              <Header />
              <div className="gaming-route">
                <Sidebar />
                <div
                  data-testid="gaming"
                  className="gaming-container"
                  style={{backgroundColor: bgColor}}
                >
                  <h1 className="gaming-heading" style={{color: headingColor}}>
                    Gaming
                  </h1>
                  {this.renderGamingContent(isDarkTheme)}
                </div>
              </div>
            </>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Gaming
