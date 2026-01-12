import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import SavedVideosContext from '../../context/SavedVideosContext'
import Header from '../Header'
import Sidebar from '../Sidebar'

import {
  SavedRoute,
  SavedContainer,
  SavedBanner,
  SavedHeading,
  SavedVideosList,
  SavedVideoItem,
  SavedLink,
  SavedThumbnail,
  SavedContent,
  SavedTitle,
  SavedChannel,
  SavedStats,
  NoSavedContainer,
  NoSavedImage,
} from './styledComponents'

const SavedVideos = () => (
  <ThemeContext.Consumer>
    {themeValue => {
      const {isDarkTheme} = themeValue
      const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'
      const headingColor = isDarkTheme ? '#ffffff' : '#1e293b'
      const textColor = isDarkTheme ? '#d7dfe9' : '#475569'

      return (
        <SavedVideosContext.Consumer>
          {savedValue => {
            const {savedVideos} = savedValue
            const isEmpty = savedVideos.length === 0

            return (
              <>
                <Header />
                <SavedRoute>
                  <Sidebar />
                  <SavedContainer data-testid="savedVideos" bgColor={bgColor}>
                    {!isEmpty && (
                      <SavedBanner>
                        <SavedHeading color={headingColor}>
                          Saved Videos
                        </SavedHeading>
                      </SavedBanner>
                    )}

                    {isEmpty ? (
                      <NoSavedContainer>
                        <NoSavedImage
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                          alt="no saved videos"
                        />
                        <h1 style={{color: headingColor}}>
                          No saved videos found
                        </h1>

                        <p style={{color: textColor}}>
                          You can save your videos while watching them
                        </p>
                      </NoSavedContainer>
                    ) : (
                      <SavedVideosList>
                        {savedVideos.map(video => (
                          <SavedVideoItem key={video.id}>
                            <Link to={`/videos/${video.id}`}>
                              <SavedLink>
                                <SavedThumbnail
                                  src={video.thumbnailUrl}
                                  alt="video thumbnail"
                                />
                                <SavedContent>
                                  <SavedTitle color={headingColor}>
                                    {video.title}
                                  </SavedTitle>
                                  <SavedChannel color={textColor}>
                                    {video.channel.name}
                                  </SavedChannel>
                                  <SavedStats color={textColor}>
                                    {video.viewCount} views •{' '}
                                    {video.publishedAt}
                                  </SavedStats>
                                </SavedContent>
                              </SavedLink>
                            </Link>
                          </SavedVideoItem>
                        ))}
                      </SavedVideosList>
                    )}
                  </SavedContainer>
                </SavedRoute>
              </>
            )
          }}
        </SavedVideosContext.Consumer>
      )
    }}
  </ThemeContext.Consumer>
)

export default SavedVideos
