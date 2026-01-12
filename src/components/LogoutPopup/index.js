import Popup from 'reactjs-popup'
import Cookies from 'js-cookie'
import {withRouter} from 'react-router-dom'
import 'reactjs-popup/dist/index.css'
import './index.css'

const LogoutPopup = props => {
  const {history} = props

  const onClickConfirm = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <Popup
      modal
      trigger={
        <button type="button" className="logout-button">
          Logout
        </button>
      }
      className="popup-content"
    >
      {close => (
        <div className="logout-popup-container">
          <p className="logout-text">Are you sure, you want to logout</p>

          <div className="logout-buttons-container">
            <button
              type="button"
              className="cancel-button"
              onClick={() => close()}
            >
              Cancel
            </button>

            <button
              type="button"
              className="confirm-button"
              onClick={onClickConfirm}
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </Popup>
  )
}

export default withRouter(LogoutPopup)
