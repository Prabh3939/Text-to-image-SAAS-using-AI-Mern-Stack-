import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import {motion} from "framer-motion";
import { AppContextss } from "../context/AppContextss";

const Result = () => {
  const [image, setImage] = useState(assets.sample_img_1);

  const [isImageLoading, setIsImageLoading] = useState(false);

  const [Loading, setLoading] = useState(false);

  const [input, setInput] = useState("");

  const {generateImage} = useContext(AppContextss);

  const  onSubmitHandler = async(e) => {
    e.preventDefault();
    setLoading(true);

    if(input){
      const image = await generateImage(input);
      if(image){
        setIsImageLoading(true);
        setImage(image);
      }
    }
    setLoading(false);
  }

  return (
    <motion.form 
    initial={{opacity:0.2, y:100}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:1}}
    viewport={{once:true}}
    
    onSubmit={onSubmitHandler}className="flex flex-col min-h-[90vh] justify-center items-center">
      <div>
        <div className="relative">
          <img
            src={image}
            alt="result"
            className="max-w-sm object-cover rounded-xl"
          />
          <span
            className={`absolute bottom-0 left-0 h-1 
           bg-blue-500 ${Loading ?'w-full transition-all duration-[10s]':'w-0'}`} //Here i have use template laterals for setting the loading functionality acc the requirement
          />
        </div>
        <p className={!Loading ? "hidden" : ""}>Loading.....</p>
      </div>
      {/* here i have use the condition for displaying the
      desired block of code where it will display the generate 
      and the input box to the user  */}
      {!isImageLoading && (
        <div
          className="flex w-full max-w-xl bg-neutral-500
      text-white text-sm p-0.5 mt-10 rounded-full"
        >
          <input onChange={e=>setInput(e.target.value )} value={input}
            type="text"
            placeholder="Enter your prompt here"
            className="flex-1 bg-transparent outline-none ml-8
       rounded-xl max-sm:w-20 placeholder-color"
          />
          <button
            type="submit"
            className="bg-zinc-900 px-10
       sm:px-16 py-3 rounded-full"
          >
            Generate
          </button>
        </div>
      )}

      {isImageLoading && (
        <div
          className="flex gap-2 flex-wrap justify-center
         text-white text-sm p-05 mt-10 rounded-full"
        >
          <p
            onClick={() => {
              setIsImageLoading(false);
            }}
            className="bg-transparent border border-zinc-900
            text-black px-8 py-3 rounded-full cursor-pointer"
          >
            Generate Another
          </p>
          <a
            href={image}
            download
            className="bg-zinc-900 px-10
           py-3 rounded-full cursor-pointer"
          >
            Download
          </a>
        </div>
      )}
    </motion.form>
  );
};  

export default Result;
