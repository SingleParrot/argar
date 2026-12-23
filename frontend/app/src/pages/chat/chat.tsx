import { useState } from "react";

function Chat () {
    const [counter,setCount] = useState(0);

    const showTitle = () => {
        setCount(prev => prev + 1);
    };   
    
    return (
        <>
        <div>
            <button onClick={showTitle}>Start Chat</button>
            <h1>Chat with Argar — {counter}</h1>
        </div>
        </>
    );
};

export default Chat;