import { useNavigate } from "react-router-dom";
import "../styles/HeroSection.css";
function HeroSection() {
    const navigate = useNavigate();
    return (
        <div className="hero">
            <h1>Secure Online Voting for Shareholders</h1>

            <p>
                Transparent, secure and fast voting system
                for company shareholders.
            </p>

           <button onClick={() => navigate("/register")}>
                Get Started
            </button>
        </div>
    );
}

export default HeroSection;