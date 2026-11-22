import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='sm:flex max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:items-center    sm:justify-around'>
            <div className='sm:pl-5'>
                <div className="px-4 flex space-x-0.5    py-6">
                    <img width={25} src="/devspace.png" />
                    <h1 className="text-xl text-white font-bold">
                        DevSpace
                    </h1>
                </div>
                <p className='text-gray-400 w-50 text-sm pl-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam.</p>
            </div>
            <div className='sm:pr-10 pt-5'>
                <h1 className='text-lg text-white'>Follow us</h1>
                <div className='flex space-x-5 pt-3'>
                    < FaGithub className='text-gray-400 text-2xl' />
                    <FaTwitter className='text-gray-400 text-2xl' />
                    <FaLinkedin className='text-gray-400 text-2xl' />
                    <FaInstagramSquare className='text-gray-400 text-2xl' />

                </div>
            </div>

        </div>
    )
}

export default Footer
