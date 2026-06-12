import React from 'react'
import { Link } from 'react-router-dom';
import './footer.scss';

function Footer () {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* بخش معرفی */}
        <div className="footer-section">
          <h3>🎬 سایت فیلم</h3>
          <p>
            بهترین مرجع برای مشاهده فیلم‌ها، سریال‌ها و اطلاعات کاربران.
          </p>
        </div>

        {/* لینک‌ها */}
        <div className="footer-section">
          <h4>لینک‌های سریع</h4>
          <Link to="/">خانه</Link>
          <Link to="/movies">فیلم‌ها</Link>
          <Link to="/login">ورود</Link>
          <Link to="/signup">ثبت‌نام</Link>
        </div>
        {/* اطلاعات */}
        <div className="footer-section">
          <h4>ارتباط با ما</h4>
          <p>📧 ایمیل: <b>support@site.com</b></p>
          <p>📍 ایران</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} همه حقوق محفوظ است
      </div>
    </footer>
  )
}

export default Footer;
