import "../styles/MonitorVoting.css";

function MonitorVoting() {

    return (

        <div className="monitor-container">

            <h1>Monitor Voting & Results</h1>

            <div className="stats-cards">

                <div className="stats-card">

                    <h2>Total Votes</h2>

                    <p>1250</p>

                </div>

                <div className="stats-card">

                    <h2>Voting Percentage</h2>

                    <p>78%</p>

                </div>

                <div className="stats-card">

                    <h2>Leading Candidate</h2>

                    <p>Rahul Sharma</p>

                </div>

            </div>

            <div className="results-section">

                <h2>Election Results</h2>

                <p>Rahul Sharma - 720 Votes</p>

                <p>Ananya Sen - 530 Votes</p>

                <button>
                    Generate Final Result
                </button>

            </div>

        </div>

    );
}

export default MonitorVoting;