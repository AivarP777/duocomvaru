
import  Link  from 'next/link'
import React from 'react'
import Menu from './Menu'
import Image from 'next/image'

function NavBar() {
  return (
    <div className='w-full bg-black flex'>
        <div className='w-1/4 px-20  py-5'>
        <Link href='/' className=''>
        <Image src="/svg/logo.svg" alt="tere" width={142} height={36}  />
        </Link>
        </div>
        <div className='w-2/5 flex items-center justify-end gap-10 text-white text-[16px] font-medium'>
            <Menu />
        </div>
    
    </div>
  )
}

export default NavBar