import React, { useContext } from 'react'
import ModeContext from './ModeContext';
import './Home.css'
import img from './assets/img.jpeg'


function Home() {

  const { mode } = useContext(ModeContext);

  return (
    <>
      <div className={`${mode ? 'bg-white text-black' : 'bg-[#121212] text-white'}`}>

        <div id='home' className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col justify-center items-center gap-4">


          <div className="relative size-50 flex justify-center items-center">
            <div className="absolute size-34 sm:size-50 animate-spin blur-[5px] rounded-full bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700"></div>
            <img className="size-32 sm:size-48 rounded-full z-1" src={img} alt="img1" />
          </div>


          <p className='text-2xl slide-text'>Hi! I'm <span className='font-bold text-orange-500'>Vineet Dubey</span>.</p>
          <p className='text-2xl font-bold text-orange-500 slide-text'>Software Developer based in India.</p>
          <p className='slide-text'>I specialize in developing scalable applications using technologies like <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b>, <b>Python</b>, <b>Java</b>, and <b>Spring Boot</b>. I also have hands-on experience with <b>MongoDB</b> and a strong understanding of Data Structures and Algorithms in <b>Java</b>. I focus on writing clean, optimized code and building high-performance solutions.
          </p>
          <a href='#contact' className='px-10 py-2 rounded-full bg-gradient-to-r from-orange-400 to-gray-300 cursor-pointer font-bold hover:text-white duration-[0.5s] slide-text'>Hire Me</a>
        </div>
      </div>
    </>
  )
}

export default Home