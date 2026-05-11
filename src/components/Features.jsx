import "../styles/Features.css";

function Features() {
    return (
        <div className="features">

            <h2>Our Features</h2>

            <div className="features-container">

                <div className="feature-card">
                    <h3>OTP Verification</h3>
                    <p>Secure login using OTP authentication.</p>
                </div>

                <div className="feature-card">
                    <h3>QR Verification</h3>
                    <p>Additional QR-based identity verification.</p>
                </div>

                <div className="feature-card">
                    <h3>Weighted Voting</h3>
                    <p>Voting power based on shareholder shares.</p>
                </div>

            </div>
        </div>
    );
}

export default Features;