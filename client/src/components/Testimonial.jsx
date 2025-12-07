import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import {motion} from 'framer-motion'

const Testimonial = () => {
  return (
    <motion.div 
    
      initial={{opacity:0, y:50}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.5, delay:0.2}}
      viewport={{once:true}}

    className='flex flex-col 
    items-center justify-center my-20 p-6 md:py-28'>
      <h2 className='text-3xl sm:text-4xl font-semibold mb-2'>Customer testimonials</h2>
      <p className='text-gray-500 mb-12'>What Our Users Are Saying</p>
    


        <div className='flex flex-wrap gap-6'>
            {testimonialsData.map((item, index)=>(
                        <div key={index} className=' bg-white/20 p-12 rounded-s-2xl shadow-md order w-80 m-auto
                          border cursor-pointer hover:scale-[1.02] 
                          transition-all duration-400'>
                            
                            <div className='flex flex-col items-center'>
                                <img src={item.image} alt="" />
                                {/* <img src={item.image} alt="" className='w-16 h-16 rounded-full mb-2 justify-center'/> */}
                                <h2 className='text-xl font-medium mt-3'>{item.name}</h2>
                                <p className='text-gray-500 mb-4'>{item.role}</p>
                                <div className='mb-4'>
                                    {Array(item.stars).fill().map((item, index)=>(
                                        <img key={index} src={assets.rating_star} alt="star" className='w-5 h-5 inline-block'/>
                                    ))}
                                </div>
                                <p className='text-gray-500 mb-4'>{item.text}</p>


                            </div>
                        </div>
                    ))}
        </div>





    </motion.div>

  )
}

export default Testimonial
