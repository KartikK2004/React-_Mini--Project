import { useState } from "react"
import User from "./User";


export const UserSearch = () => {

    const [userName, setUserName] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        let user = event.target[0].value;
        setUserName(user);
        console.log(userName);
    }
    return (
        <>
            <form className="container mt-5" onSubmit={(event) => handleSubmit(event)}>
                <div className="form-group my-3">
                    <label htmlFor="exampleInputEmail1">Username</label>
                    <input type="text" className=" form-control" id="username" aria-describedby="emailHelp" placeholder="Enter email" />

                </div>

                <button type="submit" className="btn btn-primary">Search</button>
            </form>

            <User userName={userName} />
        </>
    )
}
