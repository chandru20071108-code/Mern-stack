
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav>
            <h2>My Website</h2>

            <div className="nav-links">
                <Link to="/home">Home</Link>
                <Link to="/courses">Courses</Link>
                <Link to="/about">About</Link>
            </div>
        </nav>
    )
}

export default Navbar
