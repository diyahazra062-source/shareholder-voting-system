import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
    return (
        <div className="navbar">

            <h2>Secure Ballot</h2>

            <div>

                <Link to="/">Home</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
                <Link to="/active-elections">Elections</Link>
                <Link to="/admin-login">Admin Login</Link>

            </div>

        </div>
    );
}

export default Navbar;