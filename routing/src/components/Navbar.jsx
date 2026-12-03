
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav>
            <h2>My Website</h2>

            <div>
                <Link to="/page1">
                    <button>Page 1</button>
                </Link>
                <Link to="/page2">
                    <button>Page 2</button>
                </Link>
                <Link to="/page3">
                    <button>Page 3</button>
                </Link>
            </div>
        </nav>
    )
}

export default Navbar
