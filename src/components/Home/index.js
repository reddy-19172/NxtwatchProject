import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'

import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'

import {
  HomeRoute,
  HomeContent,
  BannerContainer,
  BannerContent,
  BannerLogo,
  CloseButton,
  SearchBar,
  SearchInput,
  SearchButton,
  VideosList,
  VideoItem,
  VideoDetails,
  Thumbnail,
  ChannelLogo,
  LoaderContainer,
  FailureContainer,
  NoVideosContainer,
  NoVideosImage,
  VideoTitle,
  ChannelName,
  VideoStats,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.initial,
    searchInput: '',
    showBanner: true,
  }

  componentDidMount() {
    this.getHomeVideos()
  }

  getHomeVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})
    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const response = await fetch(apiUrl, {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    const data = await response.json()

    if (response.ok) {
      const updatedData = data.videos.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        channel: {
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
        },
        viewCount: video.view_count,
        publishedAt: video.published_at,
      }))

      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={50} width={50} />
    </LoaderContainer>
  )

  renderFailureView = isDarkTheme => (
    <FailureContainer>
      <img
        src={
          isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        }
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We are having some trouble</p>
      <button type="button" onClick={this.getHomeVideos}>
        Retry
      </button>
    </FailureContainer>
  )

  renderNoVideosView = () => (
    <NoVideosContainer>
      <NoVideosImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
      />
      <h1>No Search results found</h1>
      <p>Try different key words or remove search filter</p>
      <button type="button" onClick={this.getHomeVideos}>
        Retry
      </button>
    </NoVideosContainer>
  )

  renderVideos = isDarkTheme => {
    const {videosList} = this.state

    if (videosList.length === 0) {
      return this.renderNoVideosView()
    }

    return (
      <VideosList>
        {videosList.map(video => (
          <VideoItem key={video.id}>
            <Link to={`/videos/${video.id}`}>
              <Thumbnail src={video.thumbnailUrl} alt="video thumbnail" />
              <VideoDetails>
                <ChannelLogo
                  src={video.channel.profileImageUrl}
                  alt="channel logo"
                />
                <div>
                  <VideoTitle isDark={isDarkTheme}>{video.title}</VideoTitle>

                  <ChannelName isDark={isDarkTheme}>
                    {video.channel.name}
                  </ChannelName>

                  <VideoStats isDark={isDarkTheme}>
                    {video.viewCount} views • {video.publishedAt}
                  </VideoStats>
                </div>
              </VideoDetails>
            </Link>
          </VideoItem>
        ))}
      </VideosList>
    )
  }

  renderHomeContent = isDarkTheme => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.loading:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderVideos(isDarkTheme)
      case apiStatusConstants.failure:
        return this.renderFailureView(isDarkTheme)
      default:
        return null
    }
  }

  render() {
    const {searchInput, showBanner} = this.state

    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <>
              <Header />
              <HomeRoute bgColor={isDarkTheme ? '#0f0f0f' : '#f9f9f9'}>
                <Sidebar />
                <HomeContent
                  data-testid="home"
                  bgColor={isDarkTheme ? '#181818' : '#f9f9f9'}
                >
                  {showBanner && (
                    <BannerContainer data-testid="banner" isDark={isDarkTheme}>
                      <BannerContent>
                        <BannerLogo
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                          alt="nxt watch logo"
                        />
                        <p
                          style={{
                            color: isDarkTheme ? '#ffffff' : '#000000',
                          }}
                        >
                          Buy Nxt Watch Premium prepaid plans
                        </p>
                        <button type="button">GET IT NOW</button>
                      </BannerContent>

                      <CloseButton
                        type="button"
                        data-testid="close"
                        isDark={isDarkTheme}
                        onClick={() => this.setState({showBanner: false})}
                      >
                        ✕
                      </CloseButton>
                    </BannerContainer>
                  )}

                  <SearchBar>
                    <SearchInput
                      isDark={isDarkTheme}
                      type="search"
                      value={searchInput}
                      onChange={e =>
                        this.setState({searchInput: e.target.value})
                      }
                      placeholder="Search"
                    />
                    <SearchButton
                      type="button"
                      data-testid="searchButton"
                      onClick={this.getHomeVideos}
                    >
                      <BsSearch />
                    </SearchButton>
                  </SearchBar>

                  {this.renderHomeContent(isDarkTheme)}
                </HomeContent>
              </HomeRoute>
            </>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
