import React, { useContext } from 'react'
import ModeContext from './ModeContext';
import './About.css'
import img from './assets/img.jpeg'
import circular_text from './assets/circular_text.png'
import man_icon from './assets/man_icon.png'
import { VscVscode } from "react-icons/vsc";
import { FaGitAlt } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";



function About() {

    const {mode}=useContext(ModeContext);

  return (
    <>
    
        <div id='about' className={`w-full px-[1%] py-10  scroll-mt-10 ${mode ? 'bg-white text-black' : 'bg-[#121212] text-white'}`}>

            <h4 className='text-center text-lg mb-2 autoShow'>Introduction</h4>
            <h2 className='text-center text-5xl autoShow'>About me</h2>

            <div className='flex w-10/12 justify-between mx-auto flex-col lg:flex-row items-center gap-20 my-20'>

                <div className='max-w-max mx-auto relative'>
                    <img src={img} alt="img1" className='w-64 sm:w-80 rounded-3xl max-w-none' />
                    <div className={`absolute ${mode?"bg-white":"bg-gray-500"} w-1/2 aspect-square right-0 bottom-0 rounded-full translate-x-1/4 translate-y-1/3 shadow-[0_4px_55px_rgba(149,0,162,0.15)] flex items-center justify-center`}>
                        <img className="scale-150 autorotate circular_text" src={circular_text} alt="circular text" />
                        <img className='absolute w-1/4' src={man_icon} alt="man-icon" />
                    </div>
                </div>

                <div className='flex-1'>
                    <p className='mb-10 max-w-4xl'>I’m a passionate and detail-oriented developer with strong skills in HTML, CSS, JavaScript, Python, and Java. I have experience working with modern technologies like Spring Boot and MongoDB, along with a solid foundation in Data Structures and Algorithms using Java. I enjoy building efficient, scalable applications and continuously improving my problem-solving skills.</p>

                    <ul className='grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-4xl'>
                        <li className={`group border-1 border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-orange-100 hover:translate-y-1 duration-500 hover:shadow-[4px_4px_0px_orange] ${mode?'bg-white':'bg-gray-700'}`}>
                            <i className='bx  bx-code-alt text-2xl'  ></i> 
                            <h3 className={` ${mode?'text-gray-700':'text-white group-hover:text-orange-400'} font-semibold`}>Languages</h3>
                            <p className={`${mode?'text-gray-600':'text-gray-400' } text-sm`}>JavaScript, Python, Java</p>
                        </li>

                        <li className={`group border-1 border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-orange-100 hover:translate-y-1 duration-500 hover:shadow-[4px_4px_0px_orange] ${mode?'bg-white':'bg-gray-700'}`}>
                            <i className='bx  bx-education text-2xl' ></i> 
                            <h3 className={` ${mode?'text-gray-700':'text-white group-hover:text-orange-400'} font-semibold`}>Education</h3>
                            <p className={`${mode?'text-gray-600':'text-gray-400' } text-sm`}>Master of Computer Application</p>
                        </li>

                        <li className={`group border-1 border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-orange-100 hover:translate-y-1 duration-500 hover:shadow-[4px_4px_0px_orange] ${mode?'bg-white':'bg-gray-700'}`}>
                            <i className='bx  bx-shopping-bag text-2xl'  ></i> 
                            <h3 className={` ${mode?'text-gray-700':'text-white group-hover:text-orange-400'} font-semibold`}>Projects</h3>
                            <p className={`${mode?'text-gray-600':'text-gray-400' } text-sm`}>Built more than 5 projects</p>
                        </li>
                    </ul>

                    <h4 className={`my-6 ${mode?'text-gray-700':"text-white"} `}>Tools I Use</h4>
                    <ul className='flex gap-3 sm:gap-5'>
                        <li className='flex items-center justify-center w-12 sm:w-14 aspect-square  border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500'>
                            <VscVscode className='text-4xl text-blue-400'/>
                        </li>
                        <li className='flex items-center justify-center w-12 sm:w-14 aspect-square  border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500'>
                            <FaGitAlt className='text-4xl text-orange-500'/>
                        </li>
                        <li className='flex items-center justify-center w-12 sm:w-14 aspect-square  border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500'>
                            <IoLogoGithub className='text-4xl'/>

                        </li>
                    </ul>

                </div>

            </div>

        </div>
    
    </>
  )
}

export default About