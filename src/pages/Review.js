import React from "react";
import { useLocation } from "react-router-dom";
import "./Review.css";

function Review() {

const location = useLocation();

const {
answers=[],
questions=[]
}=location.state || {};

return(

<div className="review-page">

<h1>Review Answers</h1>

{
questions.map((q,index)=>(

<div className="question-card" key={index}>

<h3>
Q{index+1}. {q.question}
</h3>

<p>

<b>Your Answer:</b>

{answers[index] || "Not Answered"}

</p>

<p>

<b>Correct Answer:</b>

{q.answer}

</p>

<p
style={{
color:
answers[index]===q.answer
?
"green"
:
"red"
}}
>

{
answers[index]===q.answer
?
"Correct"
:
"Wrong"
}

</p>

</div>

))
}

</div>

)

}

export default Review;