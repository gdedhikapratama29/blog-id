import RecentBlog from '@/components/RecentBlog'
import Hero from '../components/Hero'
import { Button } from '../components/ui/button'
import React from 'react'

const Home = () => {
  return (
    <div className='pt-35'>
      <Hero />
      <RecentBlog />
    </div>
  )
}

export default Home
