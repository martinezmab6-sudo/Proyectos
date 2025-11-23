import React, {useState} from 'react'
import LogIn from './LogIn'
import LogOut from './LogOut'


const Session = () => {

    const [isLogIn, setIsLogIn] = useState(false)

  return (
    <div>
      {isLogIn ? <LogOut/> : <LogIn/>}
      <button
        onClick={()=>setIsLogIn(!isLogIn)}
      >{isLogIn ? `Cerra sesion` : `Iniciar sesion`}</button>
    </div>
  )
}

export default Session
