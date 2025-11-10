import { set } from "mongoose";
import { useState } from "react"

export default function LudoBoard(){
    let [moves , setMoves] = useState({blue:0 , green:0 });
    let [arr , setArr] = useState(["no moves "]);
    let updateBlue = ()=>{
        setMoves((prevMoves)=>{
            return {...prevMoves , blue: prevMoves.blue + 1};
        });
        
        setArr((prevArr)=>{
            return [...prevArr , "blue moves "]
        });
        console.log(arr);


    };
    let updateGreen = ()=>{
        setMoves((prevMoves)=>{
            return {...prevMoves , green: prevMoves.green + 1};
        });
    };

    return(
        <div>
            <p>Game Begins</p>
            <p>{arr}</p>
            <div className="board">
                <p>Blue Moves={moves.blue}</p>
                <button style={{backgroundColor :"blue"}} onClick={updateBlue}>+1</button>
                <p>Green Moves={moves.green}</p>
                <button style={{backgroundColor :"green"}} onClick={updateGreen}>+1</button>
                
            </div>
        </div>
    )
}