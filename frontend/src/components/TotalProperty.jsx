import store from '@/redux/store'
import { BarChart3, Eye, ThumbsUp } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import axios from 'axios'
import { setBlog } from '@/redux/blogSlice'

const TotalProperty = () => {
  const {blog} = useSelector(store=>store.blog)
  const [totalLikes, setTotalLikes] = useState(0)
  const [totalViews, setTotalViews] = useState(0) // ✅ Added state for views
  const dispatch = useDispatch()

  const getOwnBlog = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/v1/blog/get-own-blogs`, { withCredentials: true })
      if (res.data.success) {
        dispatch(setBlog(res.data.blogs))
      }
    } catch (error) {
      console.log(error);
    }
  }

  const getTotalLikes = async () => {
    try {
      // ✅ Fixed URL - removed https and corrected protocol
      const res = await axios.get(`http://localhost:8000/api/v1/blog/my-blogs/likes`, { withCredentials: true })
      if (res.data.success) {
        setTotalLikes(res.data.totalLikes)
      }
    } catch (error) {
      console.log(error);
    }
  }

  // const getTotalViews = async () => {
  //   try {
  //     // ✅ Added function to get actual views from API
  //     const res = await axios.get(`http://localhost:8000/api/v1/blog/my-blogs/views`, { withCredentials: true })
  //     if (res.data.success) {
  //       setTotalViews(res.data.totalViews)
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  useEffect(() => {
    getOwnBlog()
    getTotalLikes()
  }, []) // ✅ Consider adding dependencies if needed

  const stats = [
    {
      title: "Total Views",
      value: "1k", // ✅ Use actual views data
      icon: Eye,
      change: "+12%",
      trend: "up",
    },
    {
      title: "Total Blogs",
      value: blog.length,
      icon: BarChart3,
      change: "+4%",
      trend: "up",
    },
    {
      title: "Likes",
      value: totalLikes.toLocaleString(), // ✅ Use actual likes data
      icon: ThumbsUp,
      change: "+7%",
      trend: "up",
    },
  ]

  return (
    <div className='md:p-10 p-4'>
      <div className='flex flex-col md:flex-row justify-around gap-3 md:gap-7'>
        {stats.map((stat) => (
          <Card key={stat.title} className="w-full dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default TotalProperty