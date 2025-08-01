import React from 'react'
import CubeScene from '../threejs/CubeScene'

function AboutUs() {
  return (
    <div className='h-[1017px] flex items-center justify-center'>
        <div className='flex  items-center justify-center gap-10 h-full w-[1203px] text-white'>
            <div className='w-1/2 flex justify-center'>  
            <CubeScene/>
            </div>
             <div className='w-1/2 items-center flex-col justify-center'>
             <h2 className='w-[516px] justify-start text-gray-500 text-5xl font-medium'>
                Real developers
             </h2>
               <h3 className='w-180 h-10 text-center  text-white text-3xl font-normal  blur-sm hover:blur-none transition-all duration-300'>
                No Bullsh*it
             </h3>
             <div className="w-[583px] justify-start text-gray-500 text-xl font-normal font-['Inter'] leading-loose">At DuoCom, we combine clean design with smart technology to create websites that are not just visually striking, but also fast, responsive, and tailored to your goals. <br/><br/>Whether you're starting fresh or updating an outdated site, we help turn your vision into a powerful online presence.<br/>We're a small, <br/><br/>Focused team of a designer and a developer, working closely with clients to build modern, user-friendly websites that stand out and deliver results. </div>
             </div>
        </div>
    </div>
  )
}

export default AboutUs