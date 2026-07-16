import React, { useEffect, useState } from "react";

const Repositories = ({ userName }) => {
    const [repos, setRepos] = useState([]);

    const getRepos = async () => {
        try {
            const response = await fetch(
                `https://api.github.com/users/${userName}/repos`
            );

            const data = await response.json();
            setRepos(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (userName) {
            getRepos();
        }
    }, [userName]);

    return (
        <div className="container mt-4">
            <h3>Repositories</h3>

            {repos.map((repo) => (
                <div key={repo.id} className="card mb-2">
                    <div className="card-body">
                        <h5>{repo.name}</h5>
                        <p>⭐ Stars: {repo.stargazers_count}</p>
                        <p>💻 Language: {repo.language || "Not Specified"}</p>

                        <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-primary"
                        >
                            View Repo
                        </a>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Repositories;