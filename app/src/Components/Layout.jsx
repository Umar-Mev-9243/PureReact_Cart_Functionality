import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <>


            <div className='h-screen w-full max-w-7xl m-auto'>
                
                <Navbar/>

                <div className='grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4'>

                    <Outlet />

                </div>

            </div>

        </>
    )
}

export default Layout