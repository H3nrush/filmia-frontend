import React from 'react'
import { Link } from 'react-router-dom';
import './header.scss';
function Header () {
  return (
    <header id="header">
        <nav>
            <ul>
                <li><Link to="/">خانه</Link></li>
                <li><Link to="/movies">فیلم </Link></li>
                <li><Link to="/series">سریال </Link></li>
                <li><Link to="/genres">ژانر </Link></li>
            </ul>
            <div>
                <Link to="/login">ورود</Link>
                <p>|</p>
                <Link to="/signup">ثبت نام</Link>
            </div>
        </nav>
    </header>
  )
}

export default Header;
