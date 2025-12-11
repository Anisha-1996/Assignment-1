import React, { useState } from "react";


import "../styles/Task3.css"

function Task3() {
    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState(0);

    const toggleLike = () => {
        setLiked(!liked);
        setLikes(liked ? likes + 1 : likes + 1);
    };

    return (
        <div className="task3-container">
            <h1>Like Button</h1>

            <button
                onClick={toggleLike}
                className={liked ? "liked" : "unliked"}
            >
                {liked ? " Liked" : " Like"}
            </button>

            <p>Likes: {likes}</p>
        </div>
    );
}

export default Task3;