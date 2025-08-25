import Image from "next/image";
import Link from "next/link";
import { FaRegUser } from "react-icons/fa";
import { RiShoppingBagLine } from "react-icons/ri";
import LogoImage from "../../public/Logo.png";

const Navbar = () => {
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
                            className="menu menu-sm dropdown-content bg-base-100  z-1 mt-3 w-52 p-2 shadow">
                            <li><a >Offer Zone</a></li>
                            <li><a>Best Sell</a></li>
                            <li><a>Mustard Oil</a></li>
                            <li><a>Ghee</a></li>
                            <li><a>Dates</a></li>
                            <li><a>Honey</a></li>
                            <li><a>Masala</a></li>
                            <li><a>Nuts & Seeds</a></li>
                        </ul>
                    </div>
                    <a href="">
                        <Image src={LogoImage}
                            width="100"
                            alt="Logo Image" />

                    </a>
                </div>
                <div className="navbar-center flex-1 px-2">
                    <label className="input w-30 min-h-4 sm:w-40 md:w-62 lg:w-78 transition-all">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input
                            type="search"
                            required
                            placeholder="Search"
                            className="w-full text-sm"
                        />
                    </label>
                </div>
                <div className="navbar-end flex space-x-2.5">
                    <Link href={'/profile'} ><p className="text-lg md:text-xl"><FaRegUser /></p></Link>
                    <Link href={'/cart'}><p className="text-lg md:text-xl"><RiShoppingBagLine /></p></Link>
                </div>
            </div>
            <div className="navbar hidden md:flex bg-base-300   shadow-md">
                <ul className="menu menu-horizontal mt-4 px-1">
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
        </>
    );
};

export default Navbar;