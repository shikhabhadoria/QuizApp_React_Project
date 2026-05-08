import { useState } from "react";
import './Quiz.css'
import QuestionList from "./QuestionList";

function QuizApp() {
    const questions = [
        {
            question:"What is React?",
            options:["A library for building user interfaces", "A framework for building mobile apps", "A programming language"],
            answer: "A library for building user interfaces"
        },

        {
            question:"What is JSX?",
            options:["A syntax extension for JavaScript", "A type of database", "A CSS framework"],
            answer: "A syntax extension for JavaScript"
        }

    ]


    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [currentAnswer, setCurrentAnswer] = useState(null);
    const [score, setScore] = useState(0);


    const handleClick = (option) => {
        setCurrentAnswer(option);
        if(option === questions[currentQuestionIndex].answer){
            setScore(score + 1);
        }
    }

    const handleNextQuestion = () => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setCurrentAnswer(null);
    }


    return (
        <div>
            {currentQuestionIndex < questions.length ?
            <div>
                <QuestionList question={questions[currentQuestionIndex].question}
                options={questions[currentQuestionIndex].options} handleClick={handleClick} currentAnswer={currentAnswer}/>

                <button disabled={currentAnswer === null} className={currentAnswer === null ? 'button-disabled' : 'button'}  onClick={handleNextQuestion}>
                    Next Question
                </button>
            </div> : <div><h2>Quiz completed!</h2><p>Your score is: {score}</p></div> }
            
    </div>
    )
}

export default QuizApp;