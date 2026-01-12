import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import ThemeContext from './context/ThemeContext'
import SavedVideosContext from './context/SavedVideosContext'

class App extends Component {
  state = {
    isDarkTheme: false,
    savedVideos: [],
  }

  toggleTheme = () => {
    this.setState(prevState => ({
      isDarkTheme: !prevState.isDarkTheme,
    }))
  }

  addVideo = video => {
    this.setState(prevState => {
      const isAlreadySaved = prevState.savedVideos.some(
        eachVideo => eachVideo.id === video.id,
      )

      if (isAlreadySaved) {
        return null
      }

      return {
        savedVideos: [...prevState.savedVideos, video],
      }
    })
  }

  removeVideo = id => {
    this.setState(prevState => ({
      savedVideos: prevState.savedVideos.filter(video => video.id !== id),
    }))
  }

  isVideoSaved = id => {
    const {savedVideos} = this.state
    return savedVideos.some(video => video.id === id)
  }

  render() {
    const {isDarkTheme, savedVideos} = this.state

    return (
      <ThemeContext.Provider
        value={{
          isDarkTheme,
          toggleTheme: this.toggleTheme,
        }}
      >
        <SavedVideosContext.Provider
          value={{
            savedVideos,
            addVideo: this.addVideo,
            removeVideo: this.removeVideo,
            isVideoSaved: this.isVideoSaved,
          }}
        >
          <Switch>
            <Route exact path="/login" component={Login} />

            <ProtectedRoute exact path="/" component={Home} />
            <ProtectedRoute exact path="/trending" component={Trending} />
            <ProtectedRoute exact path="/gaming" component={Gaming} />
            <ProtectedRoute
              exact
              path="/saved-videos"
              component={SavedVideos}
            />
            <ProtectedRoute
              exact
              path="/videos/:id"
              component={VideoItemDetails}
            />

            <Route exact path="/not-found" component={NotFound} />
            <Redirect to="/not-found" />
          </Switch>
        </SavedVideosContext.Provider>
      </ThemeContext.Provider>
    )
  }
}

export default App
