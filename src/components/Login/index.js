import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import {
  LoginContainer,
  LoginForm,
  LoginLogo,
  Label,
  Input,
  ShowPasswordContainer,
  ShowPasswordLabel,
  LoginButton,
  ErrorMsg,
} from './styledComponents'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    showError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onToggleShowPassword = () => {
    this.setState(prevState => ({
      showPassword: !prevState.showPassword,
    }))
  }

  onSubmitSuccess = jwtTkoken => {
    Cookies.set('jwt_token', jwtTkoken, {
      expires: 30,
      path: '/',
    })
    const {history} = this.props
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      showError: true,
      errorMsg,
    })
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state

    const userDetails = {username, password}

    const response = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      body: JSON.stringify(userDetails),
    })

    const data = await response.json()

    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const {username, password, showPassword, showError, errorMsg} = this.state

    return (
      <LoginContainer>
        <LoginForm onSubmit={this.submitForm}>
          <LoginLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
          />

          <Label htmlFor="username">USERNAME</Label>
          <Input
            id="username"
            type="text"
            value={username}
            onChange={this.onChangeUsername}
          />

          <Label htmlFor="password">PASSWORD</Label>
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={this.onChangePassword}
          />

          <ShowPasswordContainer>
            <input
              id="showPassword"
              type="checkbox"
              checked={showPassword}
              onChange={this.onToggleShowPassword}
            />
            <ShowPasswordLabel htmlFor="showPassword">
              Show Password
            </ShowPasswordLabel>
          </ShowPasswordContainer>

          <LoginButton type="submit">Login</LoginButton>

          {showError && <ErrorMsg>*{errorMsg}</ErrorMsg>}
        </LoginForm>
      </LoginContainer>
    )
  }
}

export default Login
