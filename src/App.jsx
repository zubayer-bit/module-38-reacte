

import { Suspense } from 'react'
import Countries from '../component/countries/Countries'
import './App.css'

//Promise data load from api:
const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())
function App() {
  

  return (
    <>
     
      <h1>React world on the go...</h1>
     <Suspense fallback={<p>Nadir vai...</p>}>
      <Countries countriesPromise={countriesPromise}></Countries>
     </Suspense>
    
    </>
  )
}

export default App
