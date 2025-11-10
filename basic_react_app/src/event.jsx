function handleFormSubmit(event){
    event.preventDefault();
    console.log("Form Submitted");
}

export default function Form(){
    return(

        <form>
            <input placeholder="Enter your name " />
            <button onClick={handleFormSubmit}>submit</button>
        </form>
    )

}