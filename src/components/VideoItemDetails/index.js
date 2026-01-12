import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import ReactPlayer from 'react-player'

import ThemeContext from '../../context/ThemeContext'
import SavedVideosContext from '../../context/SavedVideosContext'
import Header from '../Header'
import Sidebar from '../Sidebar'

import {
  VideoRoute,
  VideoContainer,
  VideoDetailsCard,
  VideoTitle,
  ActionsContainer,
  ActionButton,
  ChannelSection,
  ChannelLogo,
  Description,
  LoaderContainer,
  FailureContainer,
  FailureImage,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class VideoItemDetails extends Component {
  state = {
    videoDetails: {},
    apiStatus: apiStatusConstants.initial,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(`https://apis.ccbp.in/videos/${id}`, {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    const data = await response.json()

    if (response.ok) {
      const video = data.video_details

      const updatedVideo = {
        id: video.id,
        title: video.title,
        videoUrl: video.video_url,
        thumbnailUrl: video.thumbnail_url,
        viewCount: video.view_count,
        publishedAt: video.published_at,
        description: video.description,
        channel: {
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
          subscriberCount: video.channel.subscriber_count,
        },
      }

      this.setState({
        videoDetails: updatedVideo,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickLike = () => {
    this.setState({
      isLiked: true,
      isDisliked: false,
    })
  }

  onClickDislike = () => {
    this.setState({
      isLiked: false,
      isDisliked: true,
    })
  }

  renderLoader = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={50} width={50} />
    </LoaderContainer>
  )

  renderFailureView = isDarkTheme => (
    <FailureContainer>
      <FailureImage
        src={
          isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        }
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We are having some trouble to complete your request.</p>
      <button type="button" onClick={this.getVideoDetails}>
        Retry
      </button>
    </FailureContainer>
  )

  renderSuccessView = (isDarkTheme, savedContext) => {
    const {videoDetails, isLiked, isDisliked} = this.state
    const {addVideo, removeVideo, savedVideos} = savedContext

    const isSaved = savedVideos.some(each => each.id === videoDetails.id)

    const onClickSave = () => {
      if (isSaved) {
        removeVideo(videoDetails.id)
      } else {
        addVideo(videoDetails)
      }
    }

    const titleColor = isDarkTheme ? '#ffffff' : '#1e293b'

    const {title, videoUrl, viewCount, publishedAt, description, channel} =
      videoDetails

    return (
      <VideoDetailsCard>
        <ReactPlayer url={videoUrl} width="100%" height="400px" controls />

        <VideoTitle color={titleColor}>{title}</VideoTitle>

        <p>{viewCount}</p>
        <p>{publishedAt}</p>

        <ActionsContainer>
          <ActionButton
            type="button"
            active={isLiked}
            onClick={this.onClickLike}
          >
            Like
          </ActionButton>

          <ActionButton
            type="button"
            active={isDisliked}
            onClick={this.onClickDislike}
          >
            Dislike
          </ActionButton>

          <ActionButton type="button" active={isSaved} onClick={onClickSave}>
            {isSaved ? 'Saved' : 'Save'}
          </ActionButton>
        </ActionsContainer>

        <hr />

        <ChannelSection>
          <ChannelLogo src={channel.profileImageUrl} alt="channel logo" />
          <div>
            <p>{channel.name}</p>
            <p>{channel.subscriberCount}</p>
          </div>
        </ChannelSection>

        <Description>{description}</Description>
      </VideoDetailsCard>
    )
  }

  render() {
    const {apiStatus} = this.state

    return (
      <ThemeContext.Consumer>
        {themeValue => {
          const {isDarkTheme} = themeValue
          const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'

          return (
            <SavedVideosContext.Consumer>
              {savedContext => (
                <>
                  <Header />
                  <VideoRoute>
                    <Sidebar />
                    <VideoContainer
                      data-testid="videoItemDetails"
                      bgColor={bgColor}
                    >
                      {apiStatus === apiStatusConstants.loading &&
                        this.renderLoader()}
                      {apiStatus === apiStatusConstants.failure &&
                        this.renderFailureView(isDarkTheme)}
                      {apiStatus === apiStatusConstants.success &&
                        this.renderSuccessView(isDarkTheme, savedContext)}
                    </VideoContainer>
                  </VideoRoute>
                </>
              )}
            </SavedVideosContext.Consumer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default VideoItemDetails
