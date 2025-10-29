import { setBlog } from '@/redux/blogSlice'
import store from '@/redux/store'
import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import BlogCardList from './BlogCardList'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'

const RecentBlog = () => {

 const dispatch = useDispatch()   
 const {blog} = useSelector(store=>store.blog)
 const navigate = useNavigate()
 useEffect(()=>{
    const getAllPublishedBlogs = async () => {
        try {
          const res = await axios.get(`http://localhost:8000/api/v1/blog/get-published-blogs`, { withCredentials: true }) 
          if(res.data.success) {
              dispatch(setBlog(res.data.blogs))
          }
        } catch (error) {
           console.log(error) 
        }
    }
    getAllPublishedBlogs()
 })

  return (
    <div className='bg-gray-100 dark:bg-gray-100 pb-10'>
      <div className='max-w-6xl mx-auto flex flex-col space-y-4 items-center'>
         <h1 className='text-4xl font-bold pt-10 dark:text-gray-700'>RecentBlog</h1>
         <hr className='w-24 text-center border-2 border-red-500 rounded-full' />
      </div>
      <div className='max-w-7xl mx-auto flex gap-6'>
         <div>
            <div className='mt-10 px-4 md:px-0'>
                {
                    blog?.slice(0,4)?.map((blog, index)=>{
                        return <BlogCardList blog={blog} key={index} />
                    })
                }
            </div>
         </div>
         <div className='bg-white hidden md:block dark:bg-gray-700 w-[350px] p-5 rounded-md mt-10'>
            <h1 className='text-2xl font-semibold'>popular categories</h1>
            <div>
                  <div className='my-5 flex flex-wrap gap-3'>
                        {
                           ["blogging", "digital marketing", "apple", " Photgraphy", "kegiatan", "sembahyang"].map((item, index)=>{
                               return <Badge key={index} onClick={()=>navigate(`/search?q=${item}`)}  className="cursor-pointer">{item}</Badge>
                           })
                        }
                    </div>
                 <h1 className='text-xl font-semibold '>Subscribe to Newsletter</h1>
                    <p className='text-sm text-gray-600 dark:text-gray-400'>Get the latest posts and updates delivered straight to your inbox.</p>
                <div className='mt-3'>
                    <h2 className='text-xl font-semibold mb-3'>suggest blogs</h2>
                    <ul className='space-y-3'>
                        {
                          ["10 tips to master react",
                           "understanding react hooks",
                           "haii world"
                          ].map((title, idx)=>{
                              return <li key={idx} className='text-sm dark:text-gray-100 hover:underline cursor-pointer'>{title}</li>
                          })
                        }
                    </ul>
                </div>
            </div>
         </div>
      </div>
    </div>
  )
}

export default RecentBlog
