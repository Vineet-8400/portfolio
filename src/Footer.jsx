import React from 'react'
import { CgMail } from "react-icons/cg";
import { CiLinkedin } from "react-icons/ci";
import { IoLogoGithub } from "react-icons/io";
import { useContext } from 'react';
import ModeContext from './ModeContext';


function Footer() {

    const { mode } = useContext(ModeContext)

    return (
        <>
            <div className={`${mode ? 'bg-white text-black' : 'bg-[#121212] text-white'}`}>
                <div className="pt-20">
                    <h2 className='text-center text-3xl font-bold mb-2'>Vineet</h2>
                    <div className='w-max mx-auto flex items-center gap-1'>
                        <CgMail className='text-2xl' />
                        vineetdubey7398@gmai.com
                    </div>
                </div>

                <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-10 py-6'>
                    <p>© 2026 Vineet Dubey. All rights reserved.</p>
                    <ul className='flex items-center gap-5 mt-4 sm:mt-0 justify-center'>
                        <li className='text-3xl'><a href="http://www.linkedin.com/in/vineet-dubey-45b543277"><CiLinkedin /></a></li>
                        <li className='text-3xl'><a href="https://github.com/Vineet-8400"><IoLogoGithub /></a></li>
                    </ul>
                </div>
            </div>

        </>
    )
}

export default Footer