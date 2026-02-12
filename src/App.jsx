import { useState } from "react";

function App(){
    const [likes, setLikes]= useState(0); //argumento inicial.
    return (
        <>
            <button onClick={()=> setLikes(likes+1, console.log(likes))}>
                likes ({likes})
            </button>
        </>
    );
}

export default App;
