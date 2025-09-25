import React from 'react'
import Xeader from '../components/Xeader'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'

const Mainlayout = () => {
    return (
        <section className='bg-black/95 text-white'>
            <Xeader />
            <main>
                <Outlet />
            </main>
            <Footer />
        </section>
    )
}

export default Mainlayout