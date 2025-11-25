import { Link } from "react-router-dom"
import '../navbar.css'


function NavBar() {
    return (
        <>
            <nav className="navbar">
                <div className="navbar-brand">
                    <Link to='/'>NOSH </Link>
                </div>
                <div className="navbar-links">
                    <Link to='/' className='nav-links'> Home</Link>
                    <Link to='/published' className='nav-links'> Published</Link>
                </div>
            </nav>
        </>
    )
}

export default NavBar