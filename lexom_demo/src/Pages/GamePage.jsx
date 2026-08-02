import React, {useState} from 'react'
import Question from '../Components/Question'
import Timer from '../Components/Timer'
import Timer2 from '../Components/Timer2';
import Score from '../Components/Score';

export default function GamePage() {

    
    const [time, setTime] = useState(8);
    const [score, setScore] = useState(0);
    const [answer, setAnswer] = useState(null);
    

    console.log(time)
    //to-do: improve state management
  return (
    <div className='game-screen'>
    {/* <Timer time = {time} setTime = {setTime} answer = {answer}/> */}
    <Timer2 time = {time} setTime = {setTime} answer = {answer}/>
    <Question time = {time} setScore = {setScore} setAnswer= {setAnswer} answer = {answer}/>
    <Score score = {score}/>
    {(time <=0 || answer) && <div id='next-question'
     onClick={ ()=> window.location.reload()}
     >Next Question</div>}
    </div>
  )
}
