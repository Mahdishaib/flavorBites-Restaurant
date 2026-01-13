import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaShoppingCart } from 'react-icons/fa';

const Navbar = ({ user, handleLogout, cartCount }) => {
    const [nav, setNav] = useState(false);
    const navigate = useNavigate();

    const links = [
        { id: 1, link: 'Home', path: '/' },
        { id: 2, link: 'Menu', path: '/menu' },
        { id: 3, link: 'About', path: '/about' },
        { id: 4, link: 'Services', path: '/services' },
        { id: 5, link: 'Contact', path: '/contact' },
    ];

    const onLinkClick = (linkName) => {
        setNav(false);
        if (linkName === 'Logout') {
            handleLogout();
            navigate('/');
        }
    };

    return (
        <div className="flex justify-between items-center w-full h-20 px-4 text-white bg-black fixed z-50">
            <h1 className="text-5xl font-signature ml-2">FlavorBites</h1>

            <ul className="hidden md:flex items-center">
                {links.map(({ id, link, path }) => (
                    <li key={id} className="px-4 cursor-pointer capitalize font-medium text-gray-500 hover:scale-105 duration-200">
                        <Link to={path}>{link}</Link>
                    </li>
                ))}

                {/* --- UPDATE THIS SECTION --- */}
                {/* Wrap the Icon in a Link to /cart */}
                <Link to="/cart">
                    <div className="relative mr-4 ml-2 cursor-pointer text-gray-500 hover:text-white">
                        <FaShoppingCart size={25} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </div>
                </Link>
                {/* --------------------------- */}

                {user ? (
                    <div className="flex items-center ml-2">
                        <span className="mr-4 text-primary font-bold">Hi, {user}</span>
                        <button onClick={() => onLinkClick('Logout')} className="bg-red-600 px-4 py-2 rounded text-white hover:bg-red-700">
                            Logout
                        </button>
                    </div>
                ) : (
                    <li className="px-4 cursor-pointer capitalize font-medium text-gray-500 hover:scale-105 duration-200">
                        <Link to="/login">Login</Link>
                    </li>
                )}
            </ul>

            <div onClick={() => setNav(!nav)} className="cursor-pointer pr-4 z-10 text-gray-500 md:hidden">
                {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
            </div>

            {nav && (
                <ul className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-black text-gray-500">
                    {links.map(({ id, link, path }) => (
                        <li key={id} className="px-4 cursor-pointer capitalize py-6 text-4xl">
                            <Link onClick={() => setNav(!nav)} to={path}>{link}</Link>
                        </li>
                    ))}
                    {/* Add Cart Link for Mobile too */}
                    <li className="px-4 cursor-pointer capitalize py-6 text-4xl">
                        <Link onClick={() => setNav(!nav)} to="/cart">Cart ({cartCount})</Link>
                    </li>
                    <li className="px-4 cursor-pointer capitalize py-6 text-4xl">
                        {user ? <span onClick={() => onLinkClick('Logout')}>Logout</span> : <Link onClick={() => setNav(!nav)} to="/login">Login</Link>}
                    </li>
                </ul>
            )}
        </div>
    );
};
export default Navbar;