import React from 'react'
import { Link } from 'react-router-dom'

export default function Instructions() {
  return (
    <div className='Instructions'>
        <h2>How to Play</h2>
        <p>When playing, you will be asked to come up with a word that meets some certain criteria, such as a minimum length requirement, a required part of speech (i.e. a noun, adjective, etc.), ending or beginning with some specific letter(s), and more.</p>
        <p>From there, if the word is valid, you will receive a score. The longer rarer the word is, the higher your score will be.</p>
        <Link>Ready to play?</Link>

    </div>
  )
}
