import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/UserContext'

const Register = () => {

    const navigate = useNavigate()
     const { login } = useAuth()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('option1')
   

    const submitForm = (e) => {
        e.preventDefault()
        if(name === '' || email === '' || password === '') alert("all Fields Required !!!")        
        else{
               const newUser = { name, email, password, isLoggedIn : true, role }
                   login(newUser)
        }
    
    }
    

  return (
    <>
    <section>
    <div className='login'>
      <form>
        <label htmlFor="username">Username</label>
        <input type="text" name='username' value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="Email">Email</label>
        <input type="Email" name='email' value={email} onChange={(e) => setEmail(e.target.value)}  />
        <label htmlFor="password">Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}   />
        <label htmlFor="role">Role</label>
        <select name="role" id="role" value={role} onChange={(e) => setRole(e.target.value)}>
          <option disabled value='option1'>select Role</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
        </select>
        <button onClick={submitForm}>Register</button>
        <p>you already have a account <Link to="/login">Login</Link></p>
      </form>
      
    </div>
    </section>
    </>
  )
}

export default Register
