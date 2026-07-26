import { useState } from "react"
import { useMyContext } from "./Mycontext"

const PopUp = () => {

  const {setpopup} = useMyContext();

  return (
    <div className='h-screen w-full flex items-center justify-center bg-black/0.5'>
        <div className='border relative h-[25vh] w-[40vw] rounded-md flex justify-center bg-gray-900 font-bold font-mono pt-5'>
            <p >Item already exist in the cart</p>
            <button className='absolute right-1 bottom-1 w-fit border bg-green-700 rounded-md p-1 text-sm px-5' onClick={() => setpopup(false)}>OK</button>
        </div>
    </div>
  )
}

export default PopUp