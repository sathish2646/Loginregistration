import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/UserContext'

const Login = () => {

    const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { user, login } = useAuth() 
  const navigate = useNavigate()

  const submitForm = (e) => {
    e.preventDefault()

    const storedUser = JSON.parse(localStorage.getItem('user'))

    if (storedUser && storedUser.email === email && storedUser.password === password) {
      login(storedUser)
      navigate('/dashboard')
    } else {
      alert('Invalid credentials!')
      console.log(storedUser);
      
    }
  }

  return (
    <>
    <section>
    <div className='login'>
      <form action="post">
        <label htmlFor="email">Email</label>
        <input type="email" name='email' value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password</label>
        <input type="password"  name='password' value={password} onChange={(e) => setPassword(e.target.value)}/>
        <button onClick={submitForm} >login</button>
        <p>Don't have an account <Link to="/">Signup</Link></p>
      </form>
    </div>
    </section>
    </>
  )
}

export default Login
