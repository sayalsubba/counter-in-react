import React, {  useState } from 'react'
import Css from "./counter.module.css"
export default function couter() {
    const [count, setCount] = useState(0);
    return (
        <div id='main1' className={Css["main"]}>
            <button onClick={() => {
                setCount(count + 1);
            }}>Increment </button>
            <button onClick={() => {
                setCount(count - 1);
            }}>Decrement</button>
            <h1>{count}</h1>
            {count ===8 && <h1>Hello</h1>}
        </div>
    )
}
