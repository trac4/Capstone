import React, {useState, useEffect} from 'react'
import axios from 'axios'

import { scorer } from '../utils/scorer'; //scoring algorithm

export default function Question({time,setScore,setAnswer, answer}) {

const [messageForUser, setMessageForUser] = useState("");
const [entered, setEntered] = useState('')

// useEffect is needed so that the time message is shown to the user without error
useEffect(() => {
    if (time <= 0) {
      setMessageForUser("Time's up!");
      setScore(prev => prev + 0);
    }
  }, [time]); 
  
//Basic anti-cheats to prevent copy/pasting + similar tactics
  function illegalMoveDetected(e) {
    console.log(e)
    e.preventDefault();
    switch(e.type) {
      case 'paste':
        setMessageForUser("Pasting is not allowed");
        break;
      case 'drop':
        setMessageForUser("Dragging and dropping is not allowed");
    }
  }

  //function to handle invalid key presses
  function checkInavlid(e) {
    setMessageForUser(""); //clears any error message caused from prior key presses
    const { key, ctrlKey: ctrl, altKey: alt, shiftKey: shift } = e;
    const specialKeys = [shift];
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const otherKeys = [ "Backspace", "Enter", "ArrowUp", "ArrowLeft", "ArrowRight", "ArrowDown", "Meta", 'Control', 'Alt', 'Shift', 'AudioVolumeDown', 'AudioVolumeUp', 'Delete', 'Home', 'PageUp', 'PageDown', 'MediaPlayPause', 'CapsLock', 'NumLock' ];

    if (key === " ") {
      e.preventDefault();
      setMessageForUser("No spaces allowed");
    } else if (
      (!otherKeys.includes(key) && !alphabet.includes(key.toLowerCase()) && specialKeys.includes(true)) ||
      (!otherKeys.includes(key) && !alphabet.includes(key.toLowerCase()))
       
    ) {
      e.preventDefault(); 
      setMessageForUser('Invalid input, text must be letters only');
    }
  }

  //what to do with a submit
  async function handleSubmit(e, word) {
    e.preventDefault();
    setMessageForUser('') //clears message caused by any posssible invalid actions
    const options = {
      method: "GET",
      url: `https://wordsapiv1.p.rapidapi.com/words/${word}`,
      headers: {
        "x-rapidapi-key": "b05486b67cmsh77e7581ac208fbep1b1854jsn96e57773bcb0",
        "x-rapidapi-host": "wordsapiv1.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    };

    //only ping the api if something was typed into the input box upon submission
    if (word === "") setMessageForUser("Please type something into the input box");
    
    else {
      try {
        const response = await axios.request(options);
        let freq = response.data.frequency || 3; //3 is the default value in case API does not list a frequency
        console.log(freq)
        console.log(response)
        console.log(response.data);
        console.log(response.data.results.map(r => r.definition));
        console.log(response.data.results.map(r => r.partOfSpeech));

        //only once requirements can a score be given
        setMessageForUser('Good');
        setAnswer(word);
        setScore(prev=> prev + scorer(word.toLowerCase(), freq));
      } catch (error) {
        if (error.message ==='Request failed with status code 404') error.message ='Invalid word submitted, please try again'
        setMessageForUser(error.message);
      }
      finally {
        setEntered('')
      }
    }
  }

  return (
    <>

    
    <form className='query' action="" onSubmit={(e) => handleSubmit(e,entered)}>
        <label htmlFor="user-input"><h2>Type into the input a word that is at least 6 letters in length.</h2></label>
        <div className="submission">
            <input
        type="text"
        name="entry"
        id="user-input"
        value={entered}
        onPaste={(e) => illegalMoveDetected(e)}
        onDrop={(e) => illegalMoveDetected(e)}
        onKeyDown={(e) => checkInavlid(e)}
        onChange={e => setEntered(e.target.value)}
        disabled = {time <= 0 || answer}
      />
            <button disabled = {time <= 0 || answer}>➡</button>
        </div> 
        <p id='error-invalid-submission' style={{ color: (messageForUser === 'Good')? 'green': 'crimson' }}>{messageForUser}</p>
    </form>
    
    </>
  );

}



