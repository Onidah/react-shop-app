import React, { useEffect,useState } from 'react'
import Input from '../components/Input'
import Button from "../components/Button"
import { useNavigate } from 'react-router-dom';


function Login({curentUser,onLogin}) {

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("")
  const navigate=useNavigate()


  const handleLogin=(e)=>{
    e.preventDefault();
    const normalizeEmail=email.trim().toLowerCase();
    fetch(`http://localhost:5000/users?email=${normalizeEmail}`)
    .then((response)=>{
      return response.json()
    }).then((users)=>{
      const user=users.find(
        (user)=>user.password=password
      )
      const loggedInUser={
        id:user.id,
        email:user.email,
        password:user.password
      }
      onLogin(loggedInUser)
      navigate("/")
    })

      useEffect(()=>{
        if(curentUser){
          navigate("/products")
        }
      },[curentUser,navigate])

  }
  return (
    <main className='flex flex-1 items-center justify-center ps-4 py-16'>
      <form className="w-full max-w-md rounded-xl border border-slate-200 bg-white-p-6">
        <h1 className='text-2xl font-bold'>Welcome back</h1>
        <p className='mt-2 text-sm'>Log in with your account</p>
        <div className='mt-6 flex flex-col gap-4'>
          <Input
            id="email"
            label="email"
            placeholder="enter your email"
            value={email}
            type="text"
            onChange={(event) => setEmail(event.target.value)}
          />

          <Input
            id="password"
            label="password"
            placeholder="Onida Haxhaj"
            value={password}
            type="password"
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

         <Button type="submit">Log in</Button>
      </form>
    </main>
  )
}

export default Login