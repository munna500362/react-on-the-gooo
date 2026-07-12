import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Suspense } from 'react'
import Countries from './Countries/Countries'

const Countriespromise = fetch("https://openapi.programming-hero.com/api/all")
.then(res => res.json())

function App() {

  return (
    <>
      <div>
          <div>
              <h1>React Rest ...! </h1>
          </div>

      </div>

      <Suspense fallback = {<p>React on the go...</p>}>
        <Countries Countriespromise = {Countriespromise}></Countries>
      </Suspense>
      
     </>
  )
}

export default App
