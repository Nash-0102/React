import { useState } from "react";


function init(){
    return Math.random();
}
export default function Counter(){
    let [count , setCount] = useState(init); //initialization state 
    console.log("Component is renderd ")

    // let inCount = ()=>{
    //     setCount(count +1);
    //     console.log(count);
    // };

    let inCount = ()=>{
        setCount((currCount)=>{
            return currCount +1;
        });
        setCount((currCount)=>{
            return currCount +1;
        });

    }
    return(
        <div>
            <h3>Count : {count}</h3>
            <button onClick={inCount}>Increase Count </button>
        </div>
    )
}