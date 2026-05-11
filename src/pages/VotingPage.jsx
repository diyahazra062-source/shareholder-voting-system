import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "../styles/VotingPage.css";

function VotingPage() {
            const navigate = useNavigate();
    return (
        <>

            <Navbar />

            <div className="voting-container">

                <h1>Board Director Election 2026</h1>

                <div className="candidate-cards">

                    <div className="candidate-card">

                        <img
                            src="https://via.placeholder.com/150"
                            alt="candidate"
                        />

                        <h2>Rahul Sharma</h2>

                        <p>Candidate for Board Director</p>

                      <button onClick={() => navigate("/confirm-vote")}>
                            Vote
                        </button>

                    </div>

                    <div className="candidate-card">

                        <img
                            src="https://via.placeholder.com/150"
                            alt="candidate"
                        />

                        <h2>Ananya Sen</h2>

                        <p>Candidate for Board Director</p>

                        <button onClick={() => navigate("/confirm-vote")}>
                            Vote
                        </button>

                    </div>

                </div>

            </div>

            <Footer />

        </>
    );
}

export default VotingPage;