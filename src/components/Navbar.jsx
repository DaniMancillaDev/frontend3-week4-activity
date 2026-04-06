import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-content">
                <Link to="/" className="navbar-brand">
                    ✨ RandomUser App
                </Link>
            </div>
        </nav>
    )
}

export default Navbar