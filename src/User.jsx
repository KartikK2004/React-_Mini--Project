import React, { useEffect, useState } from "react";

const User = ({ userName }) => {
    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const getUser = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `https://api.github.com/users/${userName}`
            );

            if (!response.ok) {
                throw new Error("User Not Found");
            }

            const data = await response.json();
            setUser(data);
        } catch (err) {
            setError(err.message);
            setUser({});
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userName) {
            getUser();
        }
    }, [userName]);

    if (loading) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <h2 className="text-danger">{error}</h2>
            </div>
        );
    }

    return (
        <>
            {userName && user.login && (
                <div className="container mt-5">
                    <div className="row justify-content-center">
                        <div className="col-12 col-sm-8 col-md-6 col-lg-4">
                            <div className=" github-card">
                                <img
                                    src={user.avatar_url}
                                    className="github-image"
                                    alt="User"
                                />

                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item">
                                        Username: {user.login}
                                    </li>
                                    <li className="list-group-item">
                                        Name: {user.name}
                                    </li>
                                    <li className="list-group-item">
                                        ⭐ Repositories: {user.public_repos}
                                    </li>

                                    <li className="list-group-item">
                                        👥 Followers: {user.followers}
                                    </li>

                                    <li className="list-group-item">
                                        ➡️ Following: {user.following}
                                    </li>
                                </ul>

                                <div className="card-body">
                                    < p className="text-center text-muted">
                                        {user.bio}
                                    </p>
                                </div>

                                <div className="card-body text-center">
                                    <a
                                        href={user.html_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-primary"
                                    >
                                        View Profile
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}


export default User;