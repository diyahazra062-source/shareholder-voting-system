import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "../styles/VoteConfirmation.css";

function VoteConfirmation() {
    const navigate = useNavigate();
    return (
        <>

            <Navbar />

            <div className="confirmation-container">

                <div className="confirmation-card">

                    <h1>Confirm Your Vote</h1>

                    <p>
                        You are about to vote for:
                    </p>

                    <h2>Rahul Sharma</h2>

                    <p>
                        Board Director Election 2026
                    </p>

                   <button onClick={() => navigate("/receipt")}>
                        Confirm Vote
                    </button>

                </div>

            </div>

            <Footer />

        </>
    );
}

export default VoteConfirmation;