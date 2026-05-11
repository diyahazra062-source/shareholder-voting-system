import { useState } from "react";
import "../styles/ManageElections.css";

function ManageElections() {

    const [electionData, setElectionData] = useState({
        title: "",
        startDate: "",
        endDate: ""
    });

    const handleChange = (event) => {

        setElectionData({
            ...electionData,
            [event.target.name]: event.target.value
        });

    };

    const handleCreateElection = (event) => {

        event.preventDefault();

        if (
            electionData.title === "" ||
            electionData.startDate === "" ||
            electionData.endDate === ""
        ) {
            alert("All fields are required");
            return;
        }

        alert("Election Created Successfully");

        setElectionData({
            title: "",
            startDate: "",
            endDate: ""
        });

    };

    return (

        <div className="manage-election-container">

            <h1>Create & Manage Elections</h1>

            <form
                className="election-form"
                onSubmit={handleCreateElection}
            >

                <input
                    type="text"
                    name="title"
                    value={electionData.title}
                    onChange={handleChange}
                    placeholder="Election Title"
                />

                <input
                    type="date"
                    name="startDate"
                    value={electionData.startDate}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="endDate"
                    value={electionData.endDate}
                    onChange={handleChange}
                />

                <button>
                    Create Election
                </button>

            </form>

            <div className="election-list">

                <div className="election-card">

                    <h2>Board Director Election 2026</h2>

                    <p>Status: Active</p>

                    <div className="election-buttons">

                        <button>Start</button>

                        <button>Stop</button>

                        <button>Delete</button>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default ManageElections;