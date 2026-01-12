import styled from 'styled-components'

export const SavedRoute = styled.div`
  display: flex;
  width: 100%;
`

export const SavedContainer = styled.div`
  flex: 1;
  min-height: 100vh;
  padding: 16px;
  background-color: ${props => props.bgColor};
`

export const SavedBanner = styled.div`
  margin-bottom: 24px;
`

export const SavedHeading = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: ${props => props.color};
`

export const SavedVideosList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

export const SavedVideoItem = styled.li`
  margin-bottom: 20px;
`

export const SavedLink = styled.div`
  display: flex;
  text-decoration: none;

  @media screen and (max-width: 767px) {
    flex-direction: column;
  }
`

export const SavedThumbnail = styled.img`
  width: 250px;
  border-radius: 8px;
  margin-right: 16px;

  @media screen and (max-width: 767px) {
    width: 100%;
    margin-right: 0;
    margin-bottom: 12px;
  }

  @media screen and (min-width: 768px) and (max-width: 991px) {
    width: 220px;
  }

  @media screen and (min-width: 992px) {
    width: 260px;
  }
`

export const SavedContent = styled.div`
  display: flex;
  flex-direction: column;
`

export const SavedTitle = styled.p`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  color: ${props => props.color};
`

export const SavedChannel = styled.p`
  font-size: 14px;
  margin-bottom: 6px;
  color: ${props => props.color};
`

export const SavedStats = styled.p`
  font-size: 12px;
  color: ${props => props.color};
`

export const NoSavedContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  text-align: center;
`

export const NoSavedImage = styled.img`
  width: 280px;
  margin-bottom: 20px;
`

export const NoSavedHeading = styled.h1`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 8px;
  color: ${props => props.color};
`

export const NoSavedText = styled.p`
  font-size: 14px;
  color: ${props => props.color};
`
