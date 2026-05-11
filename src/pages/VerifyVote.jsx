import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import "../styles/VerifyVote.css";

function VerifyVote() {
        const [message, setMessage] = useState("");
        const handleVerify = () => {
        setMessage("Vote Verified Successfully");
         setReceiptId("");
};
const [receiptId, setReceiptId] = useState("");
    return (
        <>

            <Navbar />

            <div className="verify-container">

                <div className="verify-card">

                    <h1>Verify Your Vote</h1>

                    <p>
                        Enter your receipt ID to verify your vote.
                    </p>

                   <input
                        type="text"
                        placeholder="Enter Receipt ID"
                        value={receiptId}
                        onChange={(event) => setReceiptId(event.target.value)}
                    />

                    <button onClick={handleVerify}>
                        Verify Vote
                    </button>
                    <p className="verify-message">
                        {message}
                    </p>

                </div>

            </div>

            <Footer />

        </>
    );
}

export default VerifyVote;