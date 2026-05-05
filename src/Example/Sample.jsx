import React from 'react'
import App from './App'

const Mango = () => {
    return (
        <div>
            Mangoes are sweet
        </div>
    )
}
const Apple = () => {
    return (
        <div>
            Apples are also sweet
        </div>
    )
}
function Sample() {
    return (
        <div>
            <Mango />
            <Apple />
            <App />
        </div>
    )
}

export default Sample