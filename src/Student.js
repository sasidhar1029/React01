import { useState } from "react";

function Student() {
    const [count, setCount] = useState(0);
    const [lastName, setLastName] = useState('reddy');
    // const increment = () => {
    //     setCount(count + 1);
    // }
    // const decrement = () => {
    //     setCount(count - 1);
    // }
    const changeName = () => {
        setLastName('Sasidhar Reddy');
    }
    //above two functions will use for reuseability
    return (
        <div>
            <h2>
                {lastName}
            </h2>
            <h1>Count value:{count}</h1>
            <p>This is Student Component</p>
            <button type="button" onClick={() => { setCount(count + 1) }}>+</button>
            <button type="button" onClick={() => { setCount(count - 1) }}>-</button>
            <button type="button" onClick={changeName}>ChangeName</button>
        </div>
    );
}
export default Student;