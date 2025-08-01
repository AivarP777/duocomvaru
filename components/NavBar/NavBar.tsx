
import  Link  from 'next/link'
import React from 'react'
import Menu from './Menu'

function NavBar() {
  return (
    <div className='w-full bg-black flex'>
        <div className='w-1/3 px-20 py-5'>
        <Link href='/'>
        <h3 className='text-white opacity-70 text-[20px]'>DuoCom</h3>
        </Link>
        </div>
        <div className='w-1/3 flex items-center justify-end gap-10 text-white text-[16px] font-medium'>
            <Menu />
        </div>
    
    </div>
  )
}

export default NavBar