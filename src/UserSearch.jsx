import { useState } from "react"
import User from "./User";
import Repositories from "./Repositories";



export const UserSearch = () => {

    const [userName, setUserName] = useState("");
    const [darkMode, setDarkMode] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        const user = event.target[0].value;
        setUserName(user);
    };
    return (
        <>

            <div className="container mt-3">
                <div className="d-flex justify-content-between align-items-center">
                    <h1 className="text-center mb-4">
                        🐙 GitHub User Finder
                    </h1>

                    <button
                        className={`btn ${darkMode ? "btn-light" : "btn-dark"}`}
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        {darkMode ? "☀️ Light" : "🌙 Dark"}
                    </button>
                </div>

                <form className="container mt-5" onSubmit={(event) => handleSubmit(event)}>
                    <div className="form-group my-3">
                        <label htmlFor="exampleInputEmail1">Username</label>
                        <input type="text" className=" form-control" id="username" aria-describedby="emailHelp" placeholder="Enter GitHub Username" />

                    </div>

                    <button type="submit" className="btn btn-primary">
                        🔍 Search
                    </button>

                </form>

                <User userName={userName} />

                <Repositories userName={userName} />

                <div className="text-center mt-4">
                    <small>
                        Built with React + GitHub API
                    </small>
                </div>
            </div>
        </>
    )
}
