import React from 'react'
import Header from "@/components/layout/Header";
import { ArrowUp } from 'lucide-react';
import NemodarDash from '@/features/NemodarDash';

function page() {
  const dashcard = [
  {
    id:1,
    title: "Total Projects",
    value: "12",
    description: "2 new",
  },
  {
     id:2,
    title: "Github Repositories",
    value: "28",
    description: "5 this week",
  },
  {
     id:3,
    title: "Followers",
    value: "1.2k",
    description: "12 this week",
  },
 
];

  return (
    <div className='bg-[#070B14] h-full '>
      <div>
        <Header />
      </div>
      <div className='pt-5 pl-5 flex justify-between'>
        <div className='pt-2'>
          <h1 className='text-[#f1f5f9] text-2xl'>Good morning</h1>
          <p className='text-[#94a3b8] text-sm pt-3'>Hers whats happening whith your developer journey today.</p>
        </div>
        <div  
                   
        >
          <img src="/better.png" width={300} alt="" />           
         
        </div>


      </div>
      <div className='flex justify-around pt-10 '>
        {dashcard.map((i)=>(
          <div className='  bg-[#0B1120] w-60  h-40 p-5 space-y-5  rounded-xl  ' key={i.id}>
          <h1 className='text-white text-md pl-1'>{i.title}</h1>
          <h2 className='text-xl text-white pl-1'>{i.value}</h2>
          <p className='text-[#19d3c5] text-sm flex '> <ArrowUp width={27} className='pb-1.5' />  {i.description}</p>
          </div>

        )       
  
       )}
      </div>
      <div className='w-[70%] m-auto pt-10 pb-10'>
        <NemodarDash/>
      </div>



    </div>
  )
}

export default page
