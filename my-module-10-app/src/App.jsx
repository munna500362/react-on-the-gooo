import { Suspense, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Countries from './Countries/Countries'


const CountriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {

  return (
    <>

    <Suspense fallback = {<h3>Loading...</h3>}>

      <Countries CountriesPromise = {CountriesPromise}></Countries>

    </Suspense>
    </>
  )
}

export default App
