import { IoMdMenu } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import { IoMoon } from "react-icons/io5";
import { IoSunny } from "react-icons/io5";
import ModeContext from './ModeContext';
import { useContext } from 'react';

function Navbar() {

    const {mode, setMode}=useContext(ModeContext);


    //mobile menu

    function openMenu() {
        document.getElementById("side-menu").style.transform = "translateX(-15rem)";
    };

    function closeMenu() {
        document.getElementById("side-menu").style.transform = "translateX(15rem)";
    };




    return (
        <>

            <header className='w-full bg-orange-400 px-10 py-3 flex justify-between z-10 overflow-x-hidden fixed'>

                <h1 className='text-2xl font-medium  hover:text-white cursor-pointer transition duration-300'><a href="#home">Vineet</a></h1>

                <ul className='hidden md:flex lg:gap-20 md:gap-10 pt-0.5'>
                    <li>
                        <a className='hover:text-white font-normal text-[18px] transition duration-300' href="#home">Home</a>
                    </li>
                    <li>
                        <a className='hover:text-white font-normal text-[18px] transition duration-300' href="#about">About</a>
                    </li>
                    <li>
                        <a className='hover:text-white font-normal text-[18px] transition duration-300' href="#skills">Skills</a>
                    </li>
                    <li>
                        <a className='hover:text-white font-normal text-[18px] transition duration-300' href="#contact">Contact</a>
                    </li>
                </ul>

                <div className='flex gap-4'>

                    <div onClick={()=>setMode(!mode)} className='flex justify-center items-center'> { mode ? <IoMoon className='text-2xl cursor-pointer hover:text-white'/> : <IoSunny className='text-2xl cursor-pointer hover:text-white'/> }  </div>

                    <div className='block lg:hidden md:hidden pt-1'>
                        <IoMdMenu onClick={openMenu} className='text-3xl cursor-pointer hover:text-white transition duration-300' />
                    </div>
                </div>



                {/* mobile menu  */}


                <ul style={{ zIndex: "99" }} id='side-menu' className='flex lg:hidden md:hidden sm:block flex-col bg-orange-400 min-h-full fixed py-20 px-20 top-0 -right-60 gap-5 z-10 transition duration-500'>

                    <IoCloseSharp onClick={closeMenu} className='text-3xl cursor-pointer hover:text-white transition duration-500 absolute right-6 top-6'/>

                    <li onClick={closeMenu}>
                        <a className='hover:text-white font-normal text-[18px] transition duration-300' href="#home">Home</a>
                    </li>
                    <li onClick={closeMenu}>
                        <a className='hover:text-white font-normal text-[18px] transition duration-300' href="#about">About</a>
                    </li>
                    <li onClick={closeMenu}>
                        <a className='hover:text-white font-normal text-[18px] transition duration-300' href="#skills">Skills</a>
                    </li>
                    <li onClick={closeMenu}>
                        <a className='hover:text-white font-normal text-[18px] transition duration-300' href="#contact">Contact</a>
                    </li>
                </ul>


            </header>

        </>
    )
}

export default Navbar