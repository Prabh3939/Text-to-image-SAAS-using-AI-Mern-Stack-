import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { AppContextss } from "../context/AppContextss";
import { useNavigate } from "react-router-dom";
 

const Header = () => {

  
    const {user, setShowLogin}=useContext(AppContextss)
    const navigate = useNavigate();
const onClickHandler=()=>{

    if(user){
      navigate('/result')
    } else{
      setShowLogin(true)
    } 
  }

  return (
    <motion.div
      className="flex flex-col items-center
     justify-center mt-20 mb-10 gap-4"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="text-stone-500 inline-flex
         text-center gap-2 bg-white px-6 py-1 rounded-full 
         border border-neutral-500"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <p> Best Text Image Generator AI</p>
        <img src={assets.star_icon} alt="" />
      </motion.div>
      <motion.h1
        className="text-4xl max-w-[300px]
        sm:text-6xl sm:max-w-[590px] m-auto mt-10 
        text-center"
      >
        Turn text to
        <span
          className="text-blue-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.4 }}
        >
          {" "}
          image{" "}
        </span>{" "}
        ,in Seconds
      </motion.h1>
      <motion.p
        className="text-center max-w-xl mx-auto mt-5"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        Unleash your creativity with AI. Turn your imagination into visual art
        in seconds – just type, and watch the magic happen.
      </motion.p>

      <motion.button onClick={onClickHandler}
        className="sm:text-lg text-white
        bg-black w-auto mt-8 px-12 py-2.5 flex items-center
        gap-2 rounded-full hover:scale-105 transition-all duration-700"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          default: { duration: 0.6 },
          opacity: { delay: 0.8, duration: 1 },
        }}
      >
        Generate images <img className="h-6" src={assets.star_group} alt="" />
      </motion.button>
      <motion.div initial={{ opacity:0 }}
       animate={{ opacity:1 }}
       transition={{ duration:1, delay:1.5 }}>
        {Array(6)
          .fill("")
          .map((item, index) => (
            <motion.img
            whileHover={{scale:1.05, duration:0.1}}
              className="inline-block mx-1 w-10 sm:w-10
              mt-5 rounded hover:scale-105"
              src={index % 2 === 0 ? assets.sample_img_1 : assets.sample_img_2}
              alt=""
              key={index}
              width={70}
            />
          ))}
        <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay:0.8 }}
        className="mt-2 text-neutral-600 text-center">
          Generated images from Imagify
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

export default Header;
