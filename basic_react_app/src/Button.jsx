function printHello(){
    console.log("Hello !");
}

function end(){
    console.log("End !");
}

export default function Button(){
    return(
        <div>
            <button onClick={printHello}>Click Me</button>
            <br />
            <p onMouseOver={end}>End me</p>
        </div>
    )
}