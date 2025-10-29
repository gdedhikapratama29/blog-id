import { Avatar, AvatarImage } from '@radix-ui/react-avatar'
import React from 'react'
import { FaUserCircle } from 'react-icons/fa'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Button } from './ui/button'

const ResponsiveMenu = ({ openNav, setOpenNav, logoutHandler }) => {
    const {user} = useSelector(store=>store.auth)
  return (
    <div className={`${openNav ? "left-0" : "-left-[100%]"} fixed bottom-0 top-0 z-20 flex h-screen w-[70%] flex-col justify-between bg-white dark:bg-gray-800 px-8 pb-6 pt-16 text-black dark:text-gray-100 md:hidden rounded-r-xl shadow-md transition-all`}>
        <div>
            <div className='flex items-center justify-start gap-3'>
                {
                    user ? <Avatar className='w-14 h-14'>
                        <AvatarImage src={user.photoUrl} size={50} className='rounded-full'/>
                    </Avatar> : <FaUserCircle size={50}/>
                }
                <div>
                    <h1>hello, {user?.firstName || "User"}</h1>
                    <h1 className='text-sm text-slate-500'>premium user</h1>
                </div>
            </div>
            <nav className='mt-12'>
                <ul className='flex flex-col gap-7 text-2xl font-semibold'>
                     <Link onClick={()=>setOpenNav(false)} to={'/'}>
                    <li>Home</li>
                    </Link>
                    <Link onClick={()=>setOpenNav(false)} to={'/profil'}>
                        <li>Profil</li>
                    </Link>
                    <Link onClick={()=>setOpenNav(false)} to={'/blogs'}>
                        <li>Blogs</li>
                    </Link>
                    <Link onClick={()=>setOpenNav(false)} to={'/contact'}>
                        <li>Contact</li>
                    </Link>
                    {
                        user? <Button onClick={()=>{logoutHandler(), setOpenNav(false)}}>Logout</Button> : <Link to={'/signup'} onClick={()=>setOpenNav(false)}><Button>signup</Button></Link>
                    }
                </ul>
            </nav>
        </div>
         <div className='pb-20'>
                <h1>
                    Made with ❤️ by {user?.firstName || "User"}
                </h1>
          </div>
    </div>
  )
}

export default ResponsiveMenu
