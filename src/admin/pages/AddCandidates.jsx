import { useState } from "react";
import "../styles/AddCandidates.css";

function AddCandidates() {

    const [candidateData, setCandidateData] = useState({
        name: "",
        position: "",
        photo: ""
    });

    const handleChange = (event) => {

        setCandidateData({
            ...candidateData,
            [event.target.name]: event.target.value
        });

    };

    const handleSubmit = (event) => {

        event.preventDefault();

        if (
            candidateData.name === "" ||
            candidateData.position === ""
        ) {
            alert("All fields are required");
            return;
        }

        alert("Candidate Added Successfully");

        setCandidateData({
            name: "",
            position: "",
            photo: ""
        });

    };

    return (

        <div className="add-candidate-container">

            <h1>Add Candidates</h1>

            <form
                className="candidate-form"
                onSubmit={handleSubmit}
            >

                <input
                    type="text"
                    name="name"
                    value={candidateData.name}
                    onChange={handleChange}
                    placeholder="Candidate Name"
                />

                <input
                    type="text"
                    name="position"
                    value={candidateData.position}
                    onChange={handleChange}
                    placeholder="Candidate Position"
                />

                <input
                    type="file"
                />

                <button>
                    Add Candidate
                </button>

            </form>

            <div className="candidate-list">

                <div className="candidate-card">

                    <img
                        src="https://via.placeholder.com/120"
                        alt="candidate"
                    />

                    <h2>Rahul Sharma</h2>

                    <p>Board Director</p>

                </div>

            </div>

        </div>

    );
}

export default AddCandidates;