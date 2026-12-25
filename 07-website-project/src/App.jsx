import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      img: 'https://i.pinimg.com/736x/2a/71/fa/2a71fa1cf5abc7c83424c618cabbe74f.jpg',
      color: 'blue',
      intro: '',
      tag: 'Satisfied'
    },
    {
      img: 'https://i.pinimg.com/1200x/61/9f/35/619f350f83e4329dae291d6dc8f6f9a5.jpg',
      color: 'lightseagreen',
      intro: '',
      tag: 'Underserved'
    },
    {
      img: 'https://i.pinimg.com/1200x/b4/a3/06/b4a30693e2de467373d2f2d1ef47e464.jpg',
      color:'blue',
      intro: '',
      tag: 'Underbanked'
    },
    {
      img: 'https://i.pinimg.com/736x/80/72/ae/8072ae50712eba8af10e68c4c4907c74.jpg',
      color: 'cream',
      intro: '',
      tag: 'Average'
    }

  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App