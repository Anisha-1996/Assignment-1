import React from 'react'
import { useState } from 'react'

import "../styles/Task1.css"

function Task1() {
    const [count, setCount] = useState(0);

    return (
        <div className="container">
            <h1>Counter: {count}</h1>

            <div className="buttons">
                <button onClick={() => setCount(count + 1)}>Increment</button>
                <button onClick={() => setCount(count - 1)}>Decrement</button>
                <button className="reset" onClick={() => setCount(0)}>Reset</button>
            </div>
        </div>
    );
}

export default Task1