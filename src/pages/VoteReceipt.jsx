import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "../styles/VoteReceipt.css";

function VoteReceipt() {
    const navigate = useNavigate();
    return (
        <>

            <Navbar />

            <div className="receipt-container">

                <div className="receipt-card">

                    <h1>Vote Submitted Successfully</h1>

                    <p>
                        Thank you for participating in the election.
                    </p>

                    <h2>Receipt ID</h2>

                    <p className="receipt-id">
                        VOTE2026SH1023
                    </p>

                    <p>
                        Please save this receipt ID for vote verification.
                    </p>

                    <button onClick={() => navigate("/verify-vote")}>
                        Verify Vote
                    </button>

                </div>

            </div>

            <Footer />

        </>
    );
}

export default VoteReceipt;