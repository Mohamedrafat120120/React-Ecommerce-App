import React, { useEffect, useRef } from 'react'
import s from './Login.module.css'
export const Login = () => {
  const input=useRef()
  useEffect(()=>{
    input.current?.focus()
  },[])
  return (
    <>
    <div className={s.container}>
    <h1 className={s.login_title} >Login</h1>
   <form className='w-75 m-auto p-5 '>
  <div class="form-group">
    <label for="exampleInputEmail1">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1 w-25" aria-describedby="emailHelp" placeholder="Enter email" ref={input}/>
    <small id="emailHelp" class="form-text text-muted">We'll never share your email with anyone else.</small>
  </div><br/>
  <div class="form-group">
    <label for="exampleInputPassword1">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1" placeholder="Password"/><br/>
  </div>
  <div class="form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1"/>
    <label class="form-check-label" for="exampleCheck1 ">Saved Data </label>
  </div><br/>
  <button type="submit" class="btn text-warning bg-dark">Login</button>
</form>
    </div>
    </>
  )
}
