"use client";
import React, { useEffect, useState } from 'react'
import Link from "next/link";

type Navlink = {
    label: string;
    href: string;
    dropdown?: { label: string; href: string }[];
};

const navLinks: Navlink[] = [
    { label: "Home", href: "/" },
    {
        label: "Projects",
        href: "/Ul-Components/Projects/Project",
        dropdown: [
            { label: "My Projects ", href: "/Ul-Components/Projects/Project" },
            { label: "Projects Details ", href: "/app/Ul-Components/Projects/ProjectDetails/2" },
        ],
    },
    {
        label: "Blog",
        href: "/app/Ul-Components/Blogs/blog",
        dropdown: [
            { label: "Blog ", href: "/app/Ul-Components/Blogs/blog" },
            { label: "Blog Details ", href: "/app/Ul-Components/Blogs/blogDetails/2" },
        ],
    },
    {
        label: "Pages",
        href: "/app/Ul-Components/Pages/About",
        dropdown: [
            { label: "About ", href: "/app/Ul-Components/Pages/About" },
            { label: "Login ", href: "/app/Ul-Components/Pages/Login" },
            { label: "Signup ", href: "/app/Ul-Components/Pages/Signup" },
            { label: "Contact ", href: "/app/Ul-Components/Pages/Contact" },
            { label: "Page 404 ", href: "/app/Ul-Components/Pages/Page404" },
        ],
    },
    { label: "Contact ", href: "/app/Ul-Components/Pages/Contact" },
]

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({});
    const [isFixed, setIsFixed] = useState(false);
    const [darkMode, setDarkMode] = useState(true);

    const toggleTheme = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        if (newMode) {
            document.documentElement.classList.remove("light");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.add("light");
            localStorage.setItem("theme", "light");
        }
    };

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "light") {
            setDarkMode(false);
            document.documentElement.classList.add("light");
        } else {
            document.documentElement.classList.remove("light");
        }
    }, []);

    useEffect(() => {
        const handleScroll = () => setIsFixed(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleDropdown = (label: string) => {
        setOpenDropdowns((prev) => (prev[label] ? {} : { [label]: true }));
    }

    // Single Theme Toggle Component that works everywhere
    const ThemeToggle = ({ isMobileMenu = false }: { isMobileMenu?: boolean }) => (
        <div
            onClick={toggleTheme}
            className={`mode flex items-center justify-center cursor-pointer rounded-full relative overflow-hidden transition-all duration-300 ${isMobileMenu ? 'w-9 h-9' : 'w-10 h-10'}`}
            style={{
                backgroundColor: isMobileMenu 
                    ? (darkMode ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.1)')
                    : (darkMode ? 'var(--text-light)' : 'var(--prim-color)')
            }}
        >
            <i
                className={`bi bi-brightness-high-fill absolute transition-all duration-700 ease-in-out ${darkMode ?
                    "scale-100 opacity-100" : "scale-0 opacity-0"
                    } ${isMobileMenu ? 'text-yellow-400 text-lg' : 'text-yellow-500 text-xl'}`}
            ></i>
            <i
                className={`bi bi-moon-stars-fill absolute transition-all duration-700 ease-in-out ${darkMode ?
                    "scale-0 opacity-0" : "scale-100 opacity-100"
                    } ${isMobileMenu ? 'text-gray-800 text-lg' : 'text-white text-xl'}`}
            ></i>
        </div>
    );

    return (
        <>
            <div className={`w-full transition-all duration-500 ${isFixed
                ? "fixed top-0 left-0 z-50 bg-[var(--bg-color)] backdrop-blur-lg"
                : ""
                }`}
            >
                {/* Main Header - ALWAYS SHOW TOGGLE */}
                <div className="flex items-center justify-between px-[8%] lg:px-[16%] py-5">
                    <Link
                        href='/'
                        className='text-3xl font-bold font-merienda text-[var(--prim-color)]'
                    >
                        Blue<span className='text-[var(--white)]'>Orbit</span>
                    </Link>
                    <nav className='hidden lg:flex space-x-6 menu-link relative'>
                        {navLinks.map((link) =>
                            link.dropdown ? (
                                <div key={link.label} className='relative group z-50'>
                                    <Link
                                        href={link.href}
                                        className='flex menu-links items-center gap-1'
                                    >
                                        {link.label} <i className='ri-arrow-down-s-line'></i>
                                    </Link>
                                    <div className='absolute left-0 top-10 opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 bg-[var(--bg-color)] z-50 shadow-xl border border-gray-50/10 rounded-lg min-w-[170px]'>
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                className='block px-6 py-2 rounded-md hover:text-[var(--prim-color)] transition-all'
                                            >
                                                <i className='bi bi-gear text-xs'></i>{item.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <Link key={link.label} href={link.href}>
                                    {link.label}
                                </Link>
                            )
                        )}
                    </nav>
                    <div className='flex items-center gap-4'>
                        {/* ALWAYS SHOW TOGGLE IN HEADER */}
                        <ThemeToggle />
                        
                        <Link href='/' className='hidden lg:block'>
                            <button className='btn nav-btn text-white font-medium px-4 py-2 rounded-md hover:opacity-90 transition'>
                                Log-in
                            </button>
                        </Link>
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden text-[var(--white)] text-2xl"
                        >
                            {mobileMenuOpen ? (
                                <span className="text-white font-bold">x</span>
                            ) : (
                                <i className="ri-menu-3-line"></i>
                            )}
                        </button>
                    </div>
                </div>
                
                {/* Mobile Menu */}
                <div 
                    className={`lg:hidden bg-white fixed top-0 left-0 w-full h-full z-40 overflow-y-auto transition-all duration-300 ease-in-out transform ${mobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
                    style={{
                        backgroundColor: darkMode ? 'rgba(15, 23, 42, 0.98)' : 'rgba(255, 255, 255, 0.98)',
                    }}
                >
                    {/* Mobile Menu Header */}
                    <div 
                        className="sticky top-0 px-[8%] py-5 flex items-center justify-between z-50 border-b transition-all duration-300"
                        style={{
                            backgroundColor: darkMode ? 'rgba(15, 23, 42, 0.98)' : 'rgba(255, 255, 255, 0.98)',
                            borderColor: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                        }}
                    >
                        <Link
                            href='/'
                            className='text-3xl font-bold font-merienda text-[var(--prim-color)]'
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Blue<span style={{ color: darkMode ? '#fff' : '#1f2937' }}>Orbit</span>
                        </Link>
                        <div className="flex items-center gap-4">
                            {/* ALWAYS SHOW TOGGLE IN MOBILE MENU */}
                            <ThemeToggle isMobileMenu={true} />
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-2xl transition-colors"
                                style={{ color: darkMode ? '#fff' : '#1f2937' }}
                            >
                                <span className="font-bold">×</span>
                            </button>
                        </div>
                    </div>
                    
                    {/* Mobile Menu Content */}
                    <div className="px-[8%] py-8 space-y-6">
                        {navLinks.map((link) => (
                            <div 
                                key={link.label} 
                                className="border-b last:border-b-0 pb-4 last:pb-0 transition-all duration-300"
                                style={{ borderColor: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' }}
                            >
                                {link.dropdown ? (
                                    <div>
                                        <button
                                            onClick={() => toggleDropdown(link.label)}
                                            className="flex items-center justify-between w-full py-3 text-lg font-medium transition-colors"
                                            style={{ color: darkMode ? '#fff' : '#1f2937' }}
                                        >
                                            <span>{link.label}</span>
                                            <i className={`ri-arrow-down-s-line transition-transform duration-300 ${openDropdowns[link.label] ? "rotate-180" : ""}`}></i>
                                        </button>
                                        <div className={`overflow-hidden transition-all duration-300 ${openDropdowns[link.label] ? "max-h-60 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                                            <div 
                                                className="pl-4 space-y-4"
                                                style={{ borderColor: darkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)' }}
                                            >
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.label}
                                                        href={item.href}
                                                        onClick={() => setMobileMenuOpen(false)}
                                                        className="flex items-center gap-3 py-2 text-base transition-colors"
                                                        style={{ color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
                                                    >
                                                        <i className="bi bi-arrow-right-short text-lg"></i>
                                                        <span>{item.label}</span>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block py-3 text-lg font-medium transition-colors"
                                        style={{ color: darkMode ? '#fff' : '#1f2937' }}
                                    >
                                        {link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                        
                        {/* Login Button in Mobile Menu */}
                        <div className="pt-8 space-y-6">
                            <Link 
                                href='/' 
                                className="block"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <button 
                                    className='w-full font-medium px-6 py-3 rounded-lg hover:opacity-90 transition text-center'
                                    style={{
                                        backgroundColor: 'var(--prim-color)',
                                        color: '#fff'
                                    }}
                                >
                                    Log-in
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                
                {/* Overlay when mobile menu is open */}
                {mobileMenuOpen && (
                    <div 
                        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
                        onClick={() => setMobileMenuOpen(false)}
                    ></div>
                )}
            </div>
        </>
    )
}