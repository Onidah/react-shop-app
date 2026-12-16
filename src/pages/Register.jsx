import React, { useEffect, useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";

function Register({curentUser}) {
  const navigate=useNavigate()
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPasswprd] = useState("");


  useEffect(()=>{
    if(curentUser){
      navigate("/products")
    }
  },[curentUser,navigate])

const createAccount=(e)=>{
  e.preventDefault();
  fetch(`http://localhost:5000/users?email=${email}`)
  .then((response)=>{
    if(!response.ok){
      throw new Error("server issue")
    }
    return response.json()
  })
  .then((users)=>{
    const newUser={
      name:name,
      email:email,
      pasword:password
    }
    return fetch("http://localhost:5000/users",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(newUser)
    }).then((response)=>{
      return response.json()
    }).then(()=>{
      navigate("/login")
    }).catch((error)=>{
      console.log(error)
    })
  })
}


  return (
    <main className="flex flex-1 items-center justify-center px-4 py-6">
      <form className="w-full max-w-md rounded-xl border border-slate-200 bg-white-p-6" onSubmit={createAccount}>
        <h1 className="text-2xl font-bold text-slate-900">Create an account</h1>
        <p>Register with a name,email and password</p>

        <div className="mt-6 flex flex-col gap-4">
          <Input
            id="name"
            label="Full Name"
            placeholder="Onida Haxhaj"
            value={name}
            type="text"
            onChange={(event) => setName(event.target.value)}
          />

          <Input
            id="email"
            label="Email"
            placeholder="onidahaxhaj@gmail.com"
            value={email}
            type="text"
            onChange={(event) => setEmail(event.target.value)}
          />

          <Input
            id="pasword"
            label="Password"
            placeholder="********"
            value={password}
            type="password"
            onChange={(event) => setPassword(event.target.value)}
          />

          <Input
            id="confirmPassword"
            label="Confirm Password"
            placeholder="*********"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPasswprd(event.target.value)}
          />
          <Button type="submit">Create</Button>
        </div>

      </form>
    </main>
  );
}

export default Register;
