import React, { useState } from 'react'
import Logo from '../../public/Logo.jpg'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Label } from '../components/ui/label'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Link, useNavigate } from 'react-router-dom'
import { Input } from '../components/ui/input'
import axios from 'axios'
import { toast } from 'sonner' // Import toast dari sonner
import { useDispatch, useSelector } from 'react-redux'
import store from '../redux/store'
import { setLoading } from '../redux/authSlice'

const Signup = () => {

  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate() 
  const dispatch = useDispatch()
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    const {name, value} = e.target
    setUser((prev)=>({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(user)

    try {
      dispatch(setLoading(true))
      const res = await axios.post(`http://localhost:8000/api/v1/user/register`, user, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      })
      if(res.data.success) {
        navigate('/login') // Diperbaiki: gunakan navigate yang sudah didefinisikan
        toast.success(res.data.message) // Diperbaiki: toast bukan sonner
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response.data.message) // Diperbaiki: toast bukan sonner
    } finally {
      dispatch(setLoading(false))
    }
  }

  return (
    <div className='flex h-screen md:pt-14 md:h-[920px]'>
       <div className='hidden md:block'>
        <img src={Logo} className='h-[865px]' />
       </div>
       <div className='flex justify-center items-center flex-1 px-4 md:px-0'>
         <Card className="w-full max-w-md p-6 shadow-lg rounded-2xl dark:bg-gray-800 dark:border-gray-600">
              <CardHeader>
                  <CardTitle>
                     <h1 className='text-center text-xl font-semibold'>create an account</h1>
                  </CardTitle>
                  <p className='mt-2 text-sm font-serif text-center dark:text-gray-300'>enter your details below </p>
              </CardHeader>
              <CardContent>
                    <form className='space-y-4' onSubmit={handleSubmit}>
                        <div className='flex gap-3'>
                            <div>
                               <Label>First Name</Label>
                               <Input type='text' placeholder='first name' name='firstName' className='dark:border-gray-600 dark:bg-gray-900' 
                               value = {user.firstName}
                               onChange = {handleChange}
                               />
                              
                            </div>
                             <div>
                               <Label>Last Name</Label>
                               <Input type='text' placeholder='last name' name='lastName' className='dark:border-gray-600 dark:bg-gray-900'
                                value = {user.lastName}
                               onChange = {handleChange}
                                />
                              
                            </div>
                        </div>
                        <div  className=''>
                            <Label>Email</Label>
                            <Input type='email' placeholder='email' name='email' className='dark:border-gray-600 dark:bg-gray-900' 
                              value = {user.email}
                            onChange = {handleChange}
                            />
                          
                        </div>
                        <div className='relative'>
                           <Label>password</Label>
                            <Input type={showPassword ? "text" : "password"} placeholder='create a password' name='password' className='dark:border-gray-600 dark:bg-gray-900' 
                            value = {user.password}
                            onChange = {handleChange}   
                            />
                            
                            <button onClick={()=> setShowPassword(!showPassword)} type='button' className='absolute right-3 top-6'>
                               {showPassword ?  <EyeOff size={20}/> : <Eye size={20}/> }
                            </button>
                        </div>
                        <Button type='submit' className='w-full cursor-pointer' >
                          sign up
                        </Button>
                        <p className='text-center text-gray-600 dark:text-gray-300'>already have an account? <Link to={'/login'} className='underline cursor-pointer hover:text-gray-600'>sign in</Link></p>
                    </form>
              </CardContent>
         </Card>
       </div>
    </div>
  )
}

export default Signup