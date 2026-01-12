import styled from 'styled-components'

export const HomeRoute = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${props => props.bgColor};
`

export const HomeContent = styled.div`
  flex-grow: 1;
  padding: 20px;
  background-color: ${props => props.bgColor};
`

export const BannerContainer = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 20px;
  margin-bottom: 20px;
  background-color: ${props => (props.isDark ? '#181818' : '#ffffff')};
`

export const BannerContent = styled.div`
  display: flex;
  flex-direction: column;
`

export const BannerLogo = styled.img`
  width: 150px;
  margin-bottom: 10px;
`

export const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
`

export const SearchBar = styled.div`
  display: flex;
  width: 100%;
  max-width: 400px;   
  margin-bottom: 20px;
`

export const SearchInput = styled.input`
  flex-grow: 1;
  padding: 8px;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#ffffff')};
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
  border: 1px solid #616e7c;
  outline: none;
`

export const SearchButton = styled.button`
  padding: 8px 12px;
  cursor: pointer;
`

export const VideosList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  list-style-type: none;
  padding: 0;
`

export const VideoItem = styled.li`
  width: 300px;
  margin: 10px;
`

export const Thumbnail = styled.img`
  width: 100%;
`

export const VideoDetails = styled.div`
  display: flex;
  margin-top: 10px;
`

export const ChannelLogo = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  margin-right: 10px;
`

/* 🔥 TEXT COLOR FIXES */

export const VideoTitle = styled.p`
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 6px 0;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
`

export const ChannelName = styled.p`
  font-size: 12px;
  margin: 0 0 4px 0;
  color: ${props => (props.isDark ? '#94a3b8' : '#475569')};
`

export const VideoStats = styled.p`
  font-size: 12px;
  margin: 0;
  color: ${props => (props.isDark ? '#94a3b8' : '#475569')};
`

export const LoaderContainer = styled.div`
  min-height: 60vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const FailureContainer = styled.div`
  min-height: 60vh;
  text-align: center;
`

export const NoVideosContainer = styled.div`
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
`

export const NoVideosImage = styled.img`
  width: 300px;
  max-width: 80%;
  margin-bottom: 20px;
`
