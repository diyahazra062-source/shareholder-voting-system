import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/OtpVerification.css";

function OtpVerification() {

    const [timer, setTimer] = useState(30);

    const navigate = useNavigate();

    useEffect(() => {

        const countdown = setInterval(() => {

            setTimer((prev) => prev - 1);

        }, 1000);

        if (timer === 0) {
            clearInterval(countdown);
        }

        return () => clearInterval(countdown);

    }, [timer]);

    const handleVerify = () => {

        alert("OTP Verified Successfully");

        navigate("/dashboard");

    };

    return (
        <>

            <Navbar />

            <div className="otp-container">

                <div className="otp-box">

                    <h1>OTP Verification</h1>

                    <p>
                        Enter the 6-digit OTP sent to your registered email.
                    </p>

                    <div className="otp-inputs">

                        <input type="text" maxLength="1" />
                        <input type="text" maxLength="1" />
                        <input type="text" maxLength="1" />
                        <input type="text" maxLength="1" />
                        <input type="text" maxLength="1" />
                        <input type="text" maxLength="1" />

                    </div>

                    <button onClick={handleVerify}>
                        Verify OTP
                    </button>

                    <p className="resend-text">
                        Resend OTP in {timer}s
                    </p>

                </div>

            </div>

            <Footer />

        </>
    );
}

export default OtpVerification;