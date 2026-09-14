import React from 'react'
import Header from "@/components/layout/Header";

function page() {
  return (
    <div className='bg-[#070B14] h-full '>
      <div>
        <Header />
      </div>
      <div className='pt-5 pl-5 flex justify-between'>
        <div className='pt-2'>
          <h1 className='text-[#f1f5f9] text-2xl'>Good morning</h1>
          <p className='text-[#94a3b8] text-sm pt-2'>Hers whats happening whith your developer journey today.</p>
        </div>
        <div>
          <img src="/better.png" width={300}  alt="" />

        </div>


      </div>

    </div>
  )
}

export default page
