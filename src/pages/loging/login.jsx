import React from 'react'
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import './login.scss';
function Login() {
  return (
    <>
      <Header />
        <main id="login">
          <form>
            <h2>ورود به حساب کاربری</h2>
            <div>
              <label htmlFor="email">: ایمیل</label>
              <input type="email" id="email" name="email" />
            </div>
            <div>
              <label htmlFor="password">: رمز عبور</label>
              <input type="password" id="password" name="password" />
            </div>
            <button type="submit">ورود</button>
          </form>
        </main>
    </>
  )
}

export default Login;
