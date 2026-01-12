import styled from 'styled-components'

export const VideoRoute = styled.div`
  display: flex;
  width: 100%;
`

export const VideoContainer = styled.div`
  flex: 1;
  min-height: 100vh;
  padding: 16px;
  background-color: ${props => props.bgColor};
`

export const VideoDetailsCard = styled.div`
  width: 100%;
`

export const VideoTitle = styled.p`
  font-size: 18px;
  font-weight: 600;
  margin: 16px 0;
  color: ${props => props.color};

  @media screen and (max-width: 767px) {
    font-size: 16px;
  }

  @media screen and (min-width: 768px) and (max-width: 991px) {
    font-size: 20px;
  }

  @media screen and (min-width: 992px) {
    font-size: 22px;
  }
`

export const ActionsContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 12px;

  @media screen and (max-width: 767px) {
    flex-wrap: wrap;
    gap: 12px;
  }
`

export const ActionButton = styled.button`
  background: transparent;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  color: ${props => (props.active ? '#2563eb' : '#64748b')};
`

export const ChannelSection = styled.div`
  display: flex;
  align-items: center;
  margin-top: 16px;
`

export const ChannelLogo = styled.img`
  width: 50px;
  border-radius: 50%;
  margin-right: 16px;
`

export const Description = styled.p`
  margin-top: 16px;
  font-size: 14px;
  line-height: 1.6;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
`

export const FailureContainer = styled.div`
  text-align: center;
`

export const FailureImage = styled.img`
  width: 280px;
  margin-bottom: 20px;
`
