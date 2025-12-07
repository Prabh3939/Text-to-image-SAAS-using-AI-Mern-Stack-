import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-4 py-3 mt-20'>

        <img src={assets.logo} alt='logo' width={150}/>

        <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>CopyRight @REALOWNER | All right Reserved</p>

        <div className='flex gap-2.5'>
            <img src={assets.facebook_icon} alt='facebook' className='h-6 mx-2'/>
            <img src={assets.twitter_icon} alt='twitter' className='h-6 mx-2'/>
            <img src={assets.instagram_icon} alt='instagram' className='h-6 mx-2'/>

        </div>


      
    </div>
  )
}

export default Footer
