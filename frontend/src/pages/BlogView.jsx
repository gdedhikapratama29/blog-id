import store from '@/redux/store';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Avatar, AvatarFallback } from '@radix-ui/react-avatar';
import { AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Bookmark, Ghost, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { setBlog } from '@/redux/blogSlice';

const BlogView = () => {

   const params = useParams();
   const blogId = params.blogId
   const dispatch = useDispatch()
   const {user} = useSelector(store=>store.auth)
   const {blog} = useSelector(store=>store.blog)
   const selectedBlog = blog.find(blog=>blog._id === blogId)
   
   const [blogLike, setBlogLike] = useState(selectedBlog?.likes?.length || 0)
   
   const [liked, setLiked] = useState(selectedBlog?.likes?.includes(user?._id) || false)
   
   console.log(selectedBlog)

   if (!selectedBlog) {
     return <div className="pt-14 flex justify-center items-center h-64">Loading...</div>;
   }

    const changeTimeFormat = (isoDate) => {
        const date = new Date(isoDate);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        const formattedDate = date.toLocaleDateString('en-GB', options);
        return formattedDate
    }

    const handleShare = (blogId) => {
        const blogUrl = `${window.location.origin}/blogs/${blogId}`;

        if(navigator.share) {
            navigator.share({
                title: 'check out this blog',
                text: 'Check out this blog',
                url: blogUrl
            }).then(()=> console.log('share succesfully')
            ).catch((error) => console.error('Error sharing:', error))
        } else {
            // Fallback back copy to clipboard
            navigator.clipboard.writeText(blogUrl).then(()=>{
                toast.success('Blog Link copied to clipboard')
            })
        }
    }

    const likeOrDislikeHandler = async () => {
       // PERBAIKAN 4: Cek jika user belum login
       if (!user) {
         toast.error('Please login to like this blog');
         return;
       }

       try {
        const action = liked ? 'dislike' : 'like'
          const res = await axios.get(`http://localhost:8000/api/v1/blog/${selectedBlog._id}/${action}`, { withCredentials: true })
        if(res.data.success) {
          const updatedLikes = liked ? blogLike -1 : blogLike + 1
          setBlogLike(updatedLikes)
          setLiked(!liked)
        }
        // PERBAIKAN 5: Gunakan optional chaining untuk user._id
        const updatedBlogData = blog.map(p=>p._id === selectedBlog._id ? {
          ...p,
          likes: liked ? p.likes.filter(id=> id !==  user?._id) : [...p.likes, user?._id]
        } : p)
        toast.success(res.data.message)
        dispatch(setBlog(updatedBlogData))
       } catch (error) {
        toast.error(error.response?.data?.message || 'Something went wrong')
       }
    }

    useEffect(()=>{
      window.scrollTo(0,0)
    })
  return (
    <div className='pt-14'>
      <div className='max-w-6xl mx-auto p-10'>
     <Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/docs/components">Blogs</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>{selectedBlog.title}</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
    {/* blog header */}
    <div className='my-8'>
        <h1 className='text-4xl font-bold tracking-tight mb-4'>{selectedBlog.title}</h1>
        <div className='flex items-center justify-between flex-wrap gap-4'>
            <div className='flex items-center space-x-4'>
                <Avatar>
                    {/* PERBAIKAN 8: Gunakan optional chaining untuk author */}
                    <AvatarImage src={selectedBlog.author?.photoUrl} className="rounded-full w-10" alt="author"/>
                    <AvatarFallback>AB</AvatarFallback>
                </Avatar>
                <div>
                    {/* PERBAIKAN 9: Gunakan optional chaining untuk author name */}
                    <p className='font-medium'>{selectedBlog.author?.firstName} {selectedBlog.author?.lastName}</p>
                </div>
            </div>
            <div className='text-sm text-muted-foreground'>published on {changeTimeFormat(selectedBlog.createdAt)}</div>
        </div>
    </div>
    {/* featured image */}
    <div className='mb-8 rounded-lg overflow-hidden'>
        <img src={selectedBlog.thumbnail} alt="thumbnail" width={1000} height={500} className='w-full object-cover'/>
    </div>
    <p dangerouslySetInnerHTML={{__html: selectedBlog.description}}/>
    <div className='mt-10'>
        {/* <div className='flex flex-wrap gap-2 mb-8'>
            <Badge variant="secondary" className="dark:bg-gray-600">haha</Badge>
            
        </div> */}
        {/* engagement */}
        <div className='flex items-center justify-between border-y dark:border-gray-700 border-gray-300 py-4 mb-8'>
            <div onClick={likeOrDislikeHandler} className='flex items-center space-x-4'>
                <Button variant={Ghost} className="flex items-center gap-1">
                  {
                    liked ? <FaHeart size={24} className='cursor-pointer text-red-600' /> : <FaRegHeart size={24} className='cursor-pointer hover:text-gray-600 text-black' /> 
                  }
                  <span>{blogLike}</span>
                </Button>
            </div>
            <div className='flex items-center space-x-2'>
                <Button variant="ghost" onClick={()=>handleShare(selectedBlog._id)} size="sm">
                    <Share2 className='w-4 h-4'/>
                </Button>
            </div>
        </div>
    </div>
      </div>
    </div>
  )
}

export default BlogView