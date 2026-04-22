import React, { useEffect, useRef } from 'react'
import {useFormik} from 'formik'
export const Register = () => {

const registration = useFormik({
  initialValues: {
    fname: '',
    lname: '',
    email: '',
    password: '',
    repassword: '',
    phonenumber: ''
  },
  onSubmit: (values) => {
    console.log(values);
  },
  validate:function(values){
    const errors={}
   const nameRegex = /^[A-Z][a-z]{2,15}$/
    const phoneRegex=/^01[0125]-[0-9]{4}-[0-9]{4}$/
    if(!nameRegex.test(values.fname)){
      errors.fname="first name is invalid"
    }
    if(!nameRegex.test(values.lname)){
      errors.lname='last name is invalid'
    }
    if(!values.email.includes('@') || !values.email.includes('.')){
      errors.email='wrong email ,email must have @ and .'
    }
    if (values.password.length<8 || values.password.length>16){
      errors.password='invalid password'
    }
    if (values.password != values.repassword){
      errors.repassword='password and confirm password doesnt match'
    }
    if (!phoneRegex.test(values.phonenumber)){
      errors.phonenumber='phone number must be egyptian number'
    }
    return errors
  }
});
const firstName_ref=useRef()
useEffect(()=>{
  firstName_ref?.current.focus()
},[])
  return (
    <>
    

  <h1 className='text-center mt-4'>Register Now:</h1>
<form className="max-w-md mx-auto mt-20 mb-20 shadow-lg p-8  bg-white rounded" onSubmit={registration.handleSubmit}>
  <div className="grid md:grid-cols-2 md:gap-6">
    <div className="relative z-0 w-full mb-5 group bg-light ">
        <input type="text" name="fname" value={registration.values.fname} onChange={registration.handleChange} id="fname" onBlur={registration.handleBlur} ref={firstName_ref} className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
        <label htmlFor="fname" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">First name</label>
        {registration.errors.fname && registration.touched.fname?
        <div>
          <p className='text-danger'>{registration.errors.fname}</p>
        </div>:" "}
    </div>
    <div className="relative z-0 w-full mb-5 group bg-light ">
        <input type="text" name="lname" value={registration.values.lname} id="lname" onChange={registration.handleChange}onBlur={registration.handleBlur}className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
        <label htmlFor="lname" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Last name</label>
                {registration.errors.lname && registration.touched.lname?
        <div>
          <p className='text-danger'>{registration.errors.lname}</p>
        </div>:" "}
    </div>
  </div>
  <div className="relative z-0 w-full bg-light  mb-5 group">
      <input type="email" name="email" value={registration.values.email}id="email"onChange={registration.handleChange}onBlur={registration.handleBlur}className="block py-2.5 px-0 w-full text-sm text-heading border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
      <label htmlFor="email" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Email address</label>
        {registration.errors.email && registration.touched.email?
        <div>
          <p className='text-danger'>{registration.errors.email}</p>
        </div>:" "}
  </div>
  <div className="relative z-0 w-full mb-5 group bg-light ">
      <input type="password" name="password" value={registration.values.password} id="password" onChange={registration.handleChange} onBlur={registration.handleBlur} className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
      <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Password</label>
        {registration.errors.password && registration.touched.password?
        <div>
          <p className='text-danger'>{registration.errors.password}</p>
        </div>:" "}
  </div>
  <div className="relative z-0 w-full mb-5 group bg-light ">
      <input type="password" name="repassword"value={registration.values.repassword} id="repassword"onChange={registration.handleChange} onBlur={registration.handleBlur} className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
      <label htmlFor="repassword" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Confirm password</label>
              {registration.errors.repassword && registration.touched.repassword?
        <div>
          <p className='text-danger'> {registration.errors.repassword}</p>
        </div>:" "}
  </div>
  <div className="grid md:grid-cols-2 md:gap-6">
    <div className="relative z-0 w-full mb-5 group bg-light ">
        <input type="tel" pattern="01[0125]-[0-9]{4}-[0-9]{4}"value={registration.values.phonenumber} name="phonenumber"onBlur={registration.handleBlur}onChange={registration.handleChange} id="phonenumber" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
        <label htmlFor="phonenumber" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Phone number</label>
          {registration.errors.phonenumber && registration.touched.phonenumber ?
        <div>
          <p className='text-danger'>{registration.errors.phonenumber}</p>
        </div>:" "}
    </div>

  </div>
  <button type="submit" className="text-warning bg-dark rounded  bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Register</button>
</form>
</>
  )
}
