import styled from 'styled-components'

export const LoginContainer = styled.div`
  min-height: 100vh;
  background-color: #f9f9f9;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const LoginForm = styled.form`
  background-color: #ffffff;
  width: 350px;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;

  @media screen and (max-width: 576px) {
    width: 90%;
    padding: 30px;
  }

  @media screen and (min-width: 577px) and (max-width: 768px) {
    width: 400px;
  }
`

export const LoginLogo = styled.img`
  width: 150px;
  align-self: center;
  margin-bottom: 30px;

  @media screen and (max-width: 576px) {
    width: 120px;
  }
`

export const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 6px;
`

export const Input = styled.input`
  height: 40px;
  border: 1px solid #d7dfe9;
  border-radius: 4px;
  padding-left: 10px;
  margin-bottom: 20px;
  font-size: 14px;
  outline: none;
`

export const ShowPasswordContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
`

export const ShowPasswordLabel = styled.label`
  margin-left: 8px;
  font-size: 14px;
  color: #1e293b;
`

export const LoginButton = styled.button`
  height: 40px;
  background-color: #3b82f6;
  color: #ffffff; 
  font-size: 14px;
  font-weight: 600;
  border-radius: 8px;
  border: none;
  cursor: pointer;
`

export const ErrorMsg = styled.p`
  color: #ff0b37;
  font-size: 14px;
  margin-top: 10px;
`
