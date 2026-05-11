import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "../styles/ActiveElections.css";

function ActiveElections() {
    const navigate = useNavigate();
    return (
        <>

            <Navbar />

            <div className="elections-container">

                <h1>Active Elections</h1>

                <div className="elections-cards">

                    <div className="election-card">

                        <h2>Board Director Election 2026</h2>

                        <p>Status: Active</p>

                        <p>Ends in: 2 Days</p>

                      <button onClick={() => navigate("/vote")}>
                            Vote Now
                        </button>

                    </div>

                    <div className="election-card">

                        <h2>Financial Policy Approval</h2>

                        <p>Status: Active</p>

                        <p>Ends in: 5 Days</p>

                        <button>Vote Now</button>

                    </div>

                </div>

            </div>

            <Footer />

        </>
    );
}

export default ActiveElections;