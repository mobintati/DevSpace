import React from 'react'
import { Search } from 'lucide-react';
import { Moon } from 'lucide-react';
import { Bell } from 'lucide-react';
import { CircleUserRound } from 'lucide-react';

function header() {
    return (
        <div className='pt-3 pl-5 flex justify-between'>
            <div>
            <div className="relative w-120">
                <Search     color="white" className="absolute left-3 top-1/2 -translate-y-1/2" width={17} />

                <input
                    className="w-full rounded-lg bg-[#0B1120] py-2 pl-10 pr-3 text-white outline-none"
                    type="text" placeholder="Search anything..."/>
            </div>
            </div>


            <div className='flex pr-3'>
                <div className='flex space-x-4'>
                     <Moon color='white' />
                         <Bell  color='white'    />
                           <CircleUserRound  color='white' />
                     
                </div>
            </div>

        </div>
    )
}

export default header
