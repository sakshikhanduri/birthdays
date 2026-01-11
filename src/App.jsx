import { useState } from 'react'
import './App.css'
import Birthday from './Birthday'
import List from './List'


function App() {
  const [people, setpeople] = useState(Birthday)

  return (

    <main>
      <section className='container'>
        <h3>Birthdays Today</h3>
        <List people={people} />
        <button
          type='button'
          className='btn btn-block'
          onClick={() => setpeople([])}
        >
          clear all
        </button>
      </section >
    </main>

  )
}

export default App
