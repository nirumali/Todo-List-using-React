import { useState } from "react";
export default function Ludo()
{ 
    let [moves, setMoves]=useState({blue:0,yellow:0,green:0,red:0});
    let [arr,setArr]=useState(["no moves"]);
    let Blueincr=()=>{
     
        // arr.push("blue moves");
        // console.log(arr);
        setArr((arr)=>{
            return [...arr,"blue moves"];
        });
        console.log(arr);
        // console.log(moves.blue);
        // setMoves({...moves,blue: moves.blue+1});
        //
    }
     let Yellowincr=()=>{
  
        console.log(moves.yellow);
        setMoves({...moves,yellow: moves.yellow+1});
    }
      let   Greenincr=()=>{
         setMoves({...moves,green: moves.green+1});
    }
      let  Redincr=()=>{     
        setMoves({...moves,red: moves.red+1});
    }
    return <>
    <div>
        <p>blue move:{moves.blue}</p>
        <button style={{ backgroundColor: "blue" } } onClick={Blueincr}>+1</button>

        <p>yellow move:{moves.yellow}</p>
        <button style={{backgroundColor:"yellow"}} onClick={Yellowincr}>+1</button>
        
        <p>green move:{moves.green}</p>
        <button style={{backgroundColor:"green"}} onClick={Greenincr}>+1</button>

         <p>red move:{moves.red}</p>
        <button style={{backgroundColor:"red"}} onClick={Redincr}>+1</button>
    </div>
    </>
}