import React from 'react'
import faqData from '../data/faqData.json'
import Ans from './Ans'
export default function Answe() {
  return (
    <div>
        <h3>quetion</h3>
{
    faqData.map((currele=>
        <Ans key={currele.id} question={currele.question} answer={currele.answer}/>
    ))
}
    </div>
  )
}
