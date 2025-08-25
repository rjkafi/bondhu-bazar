import Link from 'next/link'
import React from 'react'
import { FaRegUser } from 'react-icons/fa'
import { RiShoppingBagLine } from 'react-icons/ri'

export default function Dashboardlayout({ children }) {
    return (
        <>
            <div className="navbar  border-b shadow-md px-4">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className=" lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 p-0" fill="none" viewBox="0 0 26 26" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a>Offer Zone</a></li>
                            <li><a>Best Sell</a></li>
                            <li><a>Mustard Oil</a></li>
                            <li><a>Ghee</a></li>
                            <li><a>Dates</a></li>
                            <li><a>Honey</a></li>
                            <li><a>Masala</a></li>
                            <li><a>Nuts & Seeds</a></li>
                        </ul>
                    </div>
                    <a className="text-lg md:text-xl ml-1.5 flex flex-col md:flex-row items-start md:items-center leading-tight md:leading-normal gap-0">
                        Bondhu <span>Bazar</span>
                    </a>
                </div>
                <div className="navbar-end flex space-x-2.5">
                    <Link href={'/profile'} ><p className="text-lg md:text-xl"><FaRegUser /></p></Link>
                    <Link href={'/cart'}  ><p className="text-lg md:text-xl"><RiShoppingBagLine /></p></Link>
                </div>
            </div>
            <div className="container mx-auto">
                {children}
            </div>
        </>
    )
}
