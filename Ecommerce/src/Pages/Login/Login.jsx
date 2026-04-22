import React, { useEffect, useRef } from 'react'
import s from './Login.module.css'
import { useFormik } from 'formik'
export const Login = () => {
  const input=useRef()
  useEffect(()=>{
    input.current?.focus()
  },[])
  const login=useFormik({
    initialValues:{
    
      email:'',
      password:'',
      ischecked:''
    },
    onSubmit:function(values){
      console.log(values)
    }
  })
  return (
    <>
    <div className={s.container}>
    <h1 className={s.login_title} >Login</h1>
   <form onSubmit={login.handleSubmit} className='w-75 m-auto p-5 '>
  <div className="form-group">
    <label htmlFor="exampleInputEmail1">Email address</label>
    <input type="email" va lue={login.values.email} className="form-control " id="email " aria-describedby="emailHelp"onChange={login.handleChange} name='email' placeholder="Enter email" ref={input}/>
    <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
  </div><br/>
  <div className="form-group">
    <label htmlFor="exampleInputPassword1">Password</label>
    <input type="password" value={login.values.password} className="form-control" id="password" onChange={login.handleChange} name='password' placeholder="Password"/><br/>
  </div>
  <div className="form-check">
    <input type="checkbox" value={login.values.ischecked}className="form-check-input"  onChange={login.handleChange}id="ischecked"/>
    <label className="form-check-label" htmlFor="exampleCheck1 ">Saved Data </label>
  </div><br/>
  <button type="submit" className="btn text-warning bg-dark">Login</button>
</form>
    </div>
    </>
  )
}
