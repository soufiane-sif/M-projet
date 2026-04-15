import { Link } from "react-router-dom"

function Header() {


  return (
    <nav>
                <ul>
                    <li>
                        <Link to="/">HOME</Link>
                    </li>
                    <li>
                        <Link to="/TEAM">TEAM</Link>
                    </li>
                    <li>
                        <Link to="/ABOUT">ABOUT</Link>
                    </li>
                    <li>
                        <Link to="/LANDING">LANDING</Link>
                    </li>
                </ul>
            </nav>
        
  )
}

export default Header