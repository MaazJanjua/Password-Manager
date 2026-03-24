import React from 'react'

const Navbar = () => {
    return (
        <>

            <nav className='bg-slate-400 flex justify-between px-5 py-2cflex  items-center'>
                <div className='logo font-bold text-[1.8vw] text-gray-600 flex justify-center items-center'>


                    <span className='text-green-800'>&lt;</span>
                    Pass<span className='text-green-800'>OP</span>
                    <span className='text-green-800'>/&gt;</span>

                </div>
                <ul className='flex gap-4  text-black justify-between items-center text-[1.2vw] font-bold uppercase '>
                    <li><a href="#" className='hover:text-[1.4vw] hover:text-blue-600'>Home</a></li>
                    <li><a href="#" className='hover:text-[1.4vw] hover:text-blue-600'>Contact</a></li>
                    <li><a href="#" className='hover:text-[1.4vw] hover:text-blue-600'>insta</a></li>
                    <li><a href="#" className='hover:text-[1.4vw] hover:text-blue-600'>chat</a></li>
                </ul>
                <div className='flex flex-col justify-center items-center '><img src="assets/5.png" alt="github-logo " className='h-[4vh] w-auto' /></div>
            </nav >
        </>
    )
}

export default Navbar