import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from './ui/button'
import Logo from '../../public/Logo.jpg'

const Hero = () => {
  return (
    <div className='px-4 md:px-0 dark:bg-gray-900 w-full'>
        <div className='max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between py-12 md:py-20 min-h-[80vh]'>
            {/* text section */}
            <div className='w-full lg:w-1/2 text-center lg:text-left mb-10 lg:mb-0 order-2 lg:order-1'>
                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 dark:text-white leading-tight'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </h1>
                <p className='text-base sm:text-lg md:text-xl opacity-80 mb-8 dark:text-gray-300 leading-relaxed'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis cumque fuga dolorem quaerat earum libero eligendi maiores, alias consequuntur sunt laudantium est repellendus hic, animi quae obcaecati at! Aperiam, a!
                </p>
                <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>
                    <Link to={'/blogs'}>
                        <Button className="text-base sm:text-lg w-full sm:w-auto px-6 py-3">
                            views blog
                        </Button>
                    </Link>
                    <Link to={'/profil'}>
                        <Button 
                            variant="outline" 
                            className="border-gray-900 dark:border-white text-base sm:text-lg w-full sm:w-auto px-6 py-3 dark:text-white"
                        >
                            learn more
                        </Button>
                    </Link>
                </div>
            </div>
            
            {/* image section */}
            <div className='w-full lg:w-1/2 flex items-center justify-center order-1 lg:order-2 mb-8 lg:mb-0'>
                <img 
                    src={Logo} 
                    alt='logo' 
                    className='w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] dark:invert transition-all duration-300'
                />
            </div>
        </div>
    </div>
  )
}

export default Hero