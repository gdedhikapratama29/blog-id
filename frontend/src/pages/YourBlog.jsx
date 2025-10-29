import { Card } from '@/components/ui/card'
import React, { useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setBlog } from '@/redux/blogSlice'
import store from '@/redux/store'
import { BsThreeDotsVertical } from "react-icons/bs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Edit, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

const YourBlog = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const  {blog} = useSelector(store=>store.blog)
  
  const getOwnBlogs = async (req, res) => {
    try {
      const res = await axios.get(`http://localhost:8000/api/v1/blog/get-own-blogs`, {withCredentials: true}) 
      if(res.data.success) {
        dispatch(setBlog(res.data.blogs))
      }
    } catch (error) {
      console.log(error)
    }
  }

  const deleteBlog = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8000/api/v1/blog/delete/${id}`, {withCredentials: true})
      if(res.data.success) {
        const updatedBlogData = blog.filter((blogItem)=>blogItem?._id !== id)
        dispatch(setBlog(updatedBlogData))
        toast.success(res.data.message)  
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Something went wrong")
    }
  }

  useEffect(() => {
    getOwnBlogs()
  }, [])

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const formattedDate = date.toLocaleDateString("en-GB")
    return formattedDate
  }

  return (
    <div className='pb-10 pt-20 md:ml-[320px] min-h-screen px-3'>
      <div className='max-w-6xl mx-auto mt-8'>
        <Card className="w-full p-4 md:p-6 space-y-2 dark:bg-gray-800 bg-white">
          {/* Desktop Table */}
          <div className="hidden md:block">
            <Table>
              <TableCaption>A list of your recent blogs.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40%]">Title</TableHead>
                  <TableHead className="w-[20%]">Category</TableHead>
                  <TableHead className="w-[20%]">Date</TableHead>
                  <TableHead className="w-[20%] text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {blog.map((item, index) => (
                  <TableRow key={index} className="dark:hover:bg-gray-700">
                    <TableCell className="flex gap-4 items-center">
                      <img src={item.thumbnail} className='w-20 h-12 rounded-md object-cover' alt=''/>
                      <h1 onClick={()=>navigate(`/blogs/${item._id}`)} className='hover:underline cursor-pointer line-clamp-2'>{item.title}</h1>
                    </TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>{formatDate(item.createdAt)}</TableCell>
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                          <BsThreeDotsVertical />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="dark:bg-gray-800">
                          <DropdownMenuItem onClick={()=>navigate(`/dashboard/write-blog/${item._id}`)} className="cursor-pointer dark:hover:bg-gray-700">
                            <Edit className="w-4 h-4 mr-2" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-500 cursor-pointer dark:hover:bg-gray-700" onClick={()=>deleteBlog(item._id)}>
                            <Trash2 className='w-4 h-4 mr-2'/> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="block md:hidden space-y-4">
            <h2 className="text-xl font-bold mb-4 dark:text-white">Your Blogs</h2>
            {blog.map((item, index) => (
              <Card key={index} className="p-4 dark:bg-gray-700 bg-white shadow-sm">
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <img 
                        src={item.thumbnail} 
                        className='w-16 h-12 rounded-md object-cover flex-shrink-0' 
                        alt={`${item.title} thumbnail`}
                      />
                      <div className="flex-1">
                        <h3 
                          onClick={()=>navigate(`/blogs/${item._id}`)} 
                          className='font-medium hover:underline cursor-pointer line-clamp-2 dark:text-white'
                        >
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(item.createdAt)}
                      </span>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600">
                          <BsThreeDotsVertical className="text-gray-600 dark:text-gray-300" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="dark:bg-gray-800" align="end">
                          <DropdownMenuItem 
                            onClick={()=>navigate(`/dashboard/write-blog/${item._id}`)} 
                            className="cursor-pointer dark:hover:bg-gray-700"
                          >
                            <Edit className="w-4 h-4 mr-2" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-500 cursor-pointer dark:hover:bg-gray-700" 
                            onClick={()=>deleteBlog(item._id)}
                          >
                            <Trash2 className='w-4 h-4 mr-2'/> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {blog.length === 0 && (
            <div className="text-center py-8 dark:text-gray-400">
              <p>No blogs found. Create your first blog!</p>
            </div>
          )}
        </Card> 
      </div>
    </div>
  )
}

export default YourBlog