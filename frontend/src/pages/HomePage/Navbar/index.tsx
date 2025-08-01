import "./Navbar.css"
import {useState} from "react";
import useAuth from "@hooks/useAuth.ts";
import { LuUpload } from "react-icons/lu";


function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <nav className="navigation-bar">
                {/* Left side when tablet size*/}
                <div className="hidden flex-1 gap-2.5 max-[820px]:flex">
                    <label className="hamburger-menu">
                        <input type="checkbox" checked={isMenuOpen} onChange={() => setIsMenuOpen(prev => !prev)}/>
                    </label>

                    <a href="/upload" className="relative">
                        <LuUpload size={20} />
                    </a>
                </div>

                {/* Left side*/}
                <div className="left-side">
                    {/* Company logo */}
                    <div>
                        <h1 className="flex mr-5">
                            <Logo/>
                        </h1>
                    </div>


                    {/*Option buttons */}
                    <a href="/upload" className="option-button upload">
                        <img
                            src="https://s.imgur.com/desktop-assets/desktop-assets/icon-new-post.da483e9d9559c3b4e912.svg"
                            alt="New post"
                        />
                        <span>New post</span>
                    </a>

                    {/*<a href="#" className="option-button meme">*/}
                    {/*    <img*/}
                    {/*        src="https://s.imgur.com/desktop-assets/desktop-assets/icon-new-meme.2aa65f808a1476b35608.svg"*/}
                    {/*        alt="Meke a meme"*/}
                    {/*    />*/}
                    {/*    <span>Make a meme</span>*/}
                    {/*</a>*/}

                    {/*<a href="#" className="option-button arcade">*/}
                    {/*    <img*/}
                    {/*        src="https://s.imgur.com/desktop-assets/desktop-assets/icon-open-arcade.e4e1016a6ef16660d0ff.svg"*/}
                    {/*        alt="Open arcade"*/}
                    {/*    />*/}
                    {/*    <span>Open arcade</span>*/}
                    {/*    <div*/}
                    {/*        className="arcade-timer">11h*/}
                    {/*    </div>*/}
                    {/*</a>*/}
                </div>

                {/* Center */}
                <div className="center-side">
                    <form>
                        <input
                            placeholder="Find Posts, Tags, or Users!"
                        />
                    </form>
                </div>

                {/* Right side */}
                <div className="right-side">
                    <ProfileDropdown/>
                </div>
            </nav>

            {/* Menu bar */}
            <div className={`menu-bar ${isMenuOpen ? "auto" : "hidden"}`}>
                <div className="menu-bar-content">
                    <ul className="menu-list">
                        <li className="menu-item">
                            <a href="#" className="menu-link">Upload</a>
                        </li>
                        <li className="menu-item">
                            <a href="#" className="menu-link">Help</a>
                        </li>
                        <li className="menu-item">
                            <a href="#" className="menu-link">Advertise</a>
                        </li>
                        <li className="menu-item">
                            <a href="#" className="menu-link">Privacy</a>
                        </li>
                        <li className="menu-item">
                            <a href="#" className="menu-link">Terms of Service</a>
                        </li>
                        <li className="menu-item">
                            <a href="#" className="menu-link">CCPA</a>
                        </li>
                        <li className="menu-item">
                            <a href="#" className="menu-link">EU DSA</a>
                        </li>
                        <li className="menu-item">
                            <a href="#" className="menu-link">Trending</a>
                        </li>
                        <li className="menu-item">
                            <a href="#" className="menu-link">Imgur Arcade</a>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Navbar


import {Menu, MenuButton, MenuItem, MenuItems} from '@headlessui/react';
import {BASE_URL} from "@api/axios.ts";
import Logo from "@components/Logo.tsx";
import { RiAtLine } from "react-icons/ri";

function ProfileDropdown() {
    const {auth, logout} = useAuth()

    return (
        <Menu as="div" className="relative">
            <MenuButton
                className="relative flex items-center gap-2.5 outline-none group cursor-pointer"
                // className="relative flex items-center justify-center h-8 w-8 rounded-full bg-gray-800 text-sm text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800"
            >
                <div className="flex items-center"><RiAtLine />{auth.user?.username}</div>
                <div
                    className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-800 text-sm text-white">
                    {auth.user?.avatar?.url ? (
                        <img
                            className="h-8 w-8 rounded-full bg-black"
                            src={`${BASE_URL}${auth.user.avatar.url}`}
                            alt="avatar"
                        />
                    ) : (
                        <span className="uppercase font-semibold">
                                    {auth.user?.username?.charAt(0) || '?'}
                                </span>
                    )}
                </div>
            </MenuButton>

            <MenuItems
                className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-none transition-all duration-100 ease-out">
                {/*<MenuItem>*/}
                {/*    {({ active }) => (*/}
                {/*        <a*/}
                {/*            href="#"*/}
                {/*            className={`block px-4 py-2 text-sm text-gray-700 ${active ? 'bg-gray-100' : ''}`}*/}
                {/*        >*/}
                {/*            Your Profile*/}
                {/*        </a>*/}
                {/*    )}*/}
                {/*</MenuItem>*/}
                {/*<MenuItem>*/}
                {/*    {({ active }) => (*/}
                {/*        <a*/}
                {/*            href="#"*/}
                {/*            className={`block px-4 py-2 text-sm text-gray-700 ${active ? 'bg-gray-100' : ''}`}*/}
                {/*        >*/}
                {/*            Settings*/}
                {/*        </a>*/}
                {/*    )}*/}
                {/*</MenuItem>*/}
                <MenuItem>
                    {({active}) => (
                        <button
                            onClick={() => logout()}
                            className={`w-full text-left px-4 py-2 text-sm text-red-500 ${active ? 'bg-gray-100' : ''}`}
                        >
                            Log out
                        </button>
                    )}
                </MenuItem>
            </MenuItems>
        </Menu>

    );
}