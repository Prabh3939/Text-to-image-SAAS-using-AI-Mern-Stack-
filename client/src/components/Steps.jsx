import React from 'react'
import { stepsData } from '../assets/assets'
import {motion} from 'framer-motion'

const Steps = () => {
  return (
    <motion.div
      initial={{opacity:0, y:50}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.5, delay:0.2}}
      viewport={{once:true}}

     className='flex flex-col items-center justify-center my-32 '>
      <h1 className='text-3xl text-center sm:text-4xl
       font-semibold mb-2'>How it works</h1>

       <p className='mt-2 text-neutral-600 
       text-center sm:text- mb-8'>Transform Words Into Stunning Images</p>

    <div className='space-y-4 w-full max-w-3xl text-sm'>
        {stepsData.map((item, index)=>(
            <div key={index} className='flex items-center gap-4 p-5 px-8 bg-white/20
             shadow-md border cursor-pointer hover:scale-[1.02] rounded-s-2xl
              transition-all duration-400'>
                <img src={item.icon} alt="" />
                <div>
                    <h2 className='text-al font-medium'>{item.title}</h2>
                    <p className='text-gray-500'>{item.description}</p>
                </div>
            </div>
        ))}


    </div> 
    </motion.div>
  )
}

export default Steps
