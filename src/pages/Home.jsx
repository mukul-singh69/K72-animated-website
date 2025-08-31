import React from 'react'
import Video from '../components/home/VideoComponent'
import HomeHeroTxt from '../components/home/HomeHeroTxt'
import HomeBottomTxt from '../components/home/HomeBottomTxt'
import VideoComponent from '../components/home/VideoComponent'

const Home = () => {
  return (
    <div className='text-white'>
      <div className='h-screen w-screen fixed '>
        <VideoComponent/>
      </div>
      <div className='w-screen h-screen relative flex flex-col justify-between overflow-x-hidden '>
        <HomeHeroTxt/>
        <HomeBottomTxt/>
      </div>
      
    </div>
  )
}

export default Home