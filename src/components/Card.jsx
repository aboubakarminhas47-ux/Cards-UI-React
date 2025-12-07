import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
    console.log(props);
    
  return (
      
     <div className='cards w-[300px] h-[390px] flex flex-col justify-between rounded-4xl bg-white text-black  '>
        <div className="top flex justify-between p-3 ">
          <img className='w-[70px]  border rounded-full border-gray-300' 
          src={props.brandLogo} alt="" />
          <h3 className='flex gap-1 p-3 leading-4 text-xl '>Save<Bookmark size={21} /></h3>
     </div>
        <div className="center p-5">
         <div className='flex gap-5'>
              <h3 className='text-xl font-medium'>{props.company}</h3>
              <h4 className='text-[1vw] font-semibold text-gray-500 pt-1'>{props.datePosted}</h4>
        </div>
            <h1 className='text-[1.8vw] mt-2 font-medium'>{props.post}</h1>
        <div className='flex gap-5 mt-2'>
              <h3 className='bg-gray-300 rounded-xl text-[1.1vw] font-medium px-3 py-2'>{props.tag1}</h3>
              <h3 className='bg-gray-300 rounded-xl text-[1.1vw] font-medium px-3 py-2'>{props.tag2}</h3>
         </div>
          </div>
            <div className="bottom flex items-center justify-between p-5">
              <div>
                <h3 className='text-[1.5vw] font-medium'>{props.pay}</h3>
                <h4 className='text-[1.2vw] font-semibold text-gray-400 '>{props.location}</h4>
              </div>
              <div>
                <button className='bg-black text-white text-[1.2vw]  px-[1vw] py-[0.7vw] rounded-xl'>Apply now</button>
              </div>
            </div>
       </div>
      
  )
}

export default Card