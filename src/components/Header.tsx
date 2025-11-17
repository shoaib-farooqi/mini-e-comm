import React from 'react'
import styles from '../styles/Header.module.css';
import Container from './Container';
import Link from 'next/link';
import { FiSearch, FiShoppingCart } from 'react-icons/fi';

const Header = () => {
  return (
     <header className={`${styles.header} py-4 px-1 shadow`}>
        <Container className="flex justify-between items-center">
            <div className="flex items-center">
            <span className="text-pink-500 font-bold text-4xl">E-Store<b className='text-black'>.</b></span>
            </div>

             <div className={`${styles.searchBar} flex items-center px-4`}>
                <input
                    type="text"
                    placeholder="Search for products, brands and more"
                    className={styles.searchInput}
                />
                <button className={styles.searchButton}>
                    <FiSearch size={18} />
                </button>
             </div>
             <Navbar />
        </Container>
    </header>
  )
}

const Navbar = () => {
    return (
        <nav className="flex items-center gap-5">
            <ul className="flex items-center gap-3 font-semibold">
                <li className={styles.navLink}>
                    <Link href="/">Home</Link>
                </li>
                <li className={styles.navLink}>
                    <Link href="/store">Store</Link>
                </li>
            </ul>

            {/* Icons Section */}
            <div className='flex items-center gap-4'>
                {/* Cart icon */}
                <Link href="/cart">
                    <div className="relative">
                        <FiShoppingCart color='black' size={24} />
                        <span className={`${styles.cartBadge} absolute -top-4 -right-5 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center`}>
                            3
                        </span>
                    </div>
                </Link>
            </div>
        </nav>
    )
}

export default Header