import React from 'react'
import Card from './Components/Card'

const App = () => {
  return (  
    <div className='parent'>
      <Card user='Aman' age={18} img="https://images.unsplash.com/photo-1795265376004-3ce74de34174?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card user='Ansh' age={21} img="https://images.unsplash.com/photo-1774248805129-4bc9469d33bf?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
    </div>
  )
}

export default App
