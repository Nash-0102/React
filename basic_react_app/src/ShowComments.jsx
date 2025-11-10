import { useState } from "react";
import CommentsForm from "./CommentsForm";

export default function ShowComments() {
    let [comments, setComments] = useState([{
        username: "@any",
        remarks: "Nice one",
        rating: 4
    }]);

    let addNewComment = (comment)=>{
        setComments((currComments)=>[...currComments , comment]);
        console.log("Comment Added")
    }

    return (
        <div>
            <h3>All Comments</h3>
            {comments.map((comment , idx)=>(
                <div className="comment" key={idx}>
                <span>{comment.remarks}</span>
                <br />
                <span>(Remarks : {comment.rating})</span>
                <br />
                <span>{comment.username}</span>
                <hr />
                
            </div>
            

            ))}
            <CommentsForm addNewComment = {addNewComment}/>
            
        </div>
    )
}
