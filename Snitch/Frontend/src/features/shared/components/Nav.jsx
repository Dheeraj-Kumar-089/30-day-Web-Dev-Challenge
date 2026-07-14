import React, { useState, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, Link, useSearchParams, useLocation } from 'react-router'
import { useCart } from '../../cart/hook/useCart'
import axios from 'axios'



const Nav = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [searchParams] = useSearchParams()
    const user = useSelector(state => state.auth.user)
    const { handleGetCart } = useCart()
    const cartItems = useSelector(state => state.cart?.items)
    const totalQuantity = cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
    const [suggestions, setSuggestions] = useState([])
    const [isSearchFocused, setIsSearchFocused] = useState(false)
    const [isSearching, setIsSearching] = useState(false)
    const searchRef = useRef(null)

    useEffect(() => {
        setSearchQuery(searchParams.get('q') || '')
    }, [searchParams])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsSearchFocused(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (!searchQuery.trim()) {
                setSuggestions([])
                return
            }
            
            setIsSearching(true)
            try {
                const response = await axios.get(`http://localhost:3000/api/products/search?q=${encodeURIComponent(searchQuery.trim())}`)
                if (response.data.success) {
                    setSuggestions(response.data.products)
                }
            } catch (error) {
                console.error("Error fetching suggestions", error)
                setSuggestions([])
            } finally {
                setIsSearching(false)
            }
        }

        const timerId = setTimeout(() => {
            fetchSuggestions()
        }, 300) // 300ms debounce

        return () => clearTimeout(timerId)
    }, [searchQuery])

    useEffect(() => {
        if (user && user.role !== 'seller') {
            handleGetCart()
        }
    }, [user])

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`)
        } else {
            navigate('/')
        }
    }

    return (
        <nav className="bg-surface text-primary fixed top-0 w-full z-50 border-b border-outline-variant">
            <div className="flex justify-between items-center h-20 px-4 md:px-margin-desktop max-w-[1440px] mx-auto">
                {/* Logo */}
                <Link to="/"
                    className="font-headline-md text-headline-md font-black tracking-tighter text-primary hover:opacity-80 transition-opacity flex-shrink-0"
                >
                    SNITCH
                </Link>

            {/* Search Box */}
            <div ref={searchRef} className="flex relative w-full max-w-md mx-4 lg:mx-8">
                <form onSubmit={handleSearch} className="w-full relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" />
                    </svg>
                    <input
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        onFocus={() => setIsSearchFocused(true)}
                        placeholder="Search products..."
                        className="w-full bg-gray-50 border border-gray-200 rounded-full pl-10 pr-4 py-2
                            text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-black
                            transition-all duration-200"
                    />
                </form>

                {/* Autocomplete Dropdown */}
                {isSearchFocused && searchQuery.trim().length > 0 && (
                    <div className="absolute top-full mt-2 left-0 w-full bg-surface-container-lowest border border-outline-variant shadow-lg max-h-96 overflow-y-auto z-50">
                        {isSearching ? (
                            <div className="p-4 text-sm text-secondary text-center">Searching...</div>
                        ) : suggestions.length > 0 ? (
                            <ul className="py-2">
                                {suggestions.map((product) => (
                                    <li key={product._id} className="border-b border-outline-variant last:border-0">
                                        <Link
                                            to={`/product/${product._id}`}
                                            onClick={() => {
                                                setIsSearchFocused(false)
                                            }}
                                            className="flex items-center px-4 py-3 hover:bg-surface-container-low transition-colors"
                                        >
                                            <div className="w-12 h-16 bg-surface-container flex-shrink-0 mr-4">
                                                <img src={product.images[0]?.url} alt={product.title} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-grow">
                                                <p className="text-sm font-semibold text-primary line-clamp-1">{product.title}</p>
                                                <p className="text-xs text-secondary mt-1">{product.category}</p>
                                            </div>
                                            <div className="text-sm font-semibold text-primary ml-2 flex-shrink-0">
                                                {product.price.currency === 'INR' ? '₹' : '$'}{product.price.amount}
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                                <li className="border-t border-outline-variant">
                                    <button 
                                        type="button"
                                        onClick={handleSearch}
                                        className="w-full px-4 py-3 text-sm font-semibold text-primary hover:bg-surface-container-low text-center uppercase tracking-widest transition-colors"
                                    >
                                        View All Results
                                    </button>
                                </li>
                            </ul>
                        ) : (
                            <div className="p-4 text-sm text-secondary text-center">No products found</div>
                        )}
                    </div>
                )}
            </div>

            {/* Links / Auth */}
            <div className="flex gap-4 md:gap-8 items-center text-primary">
                {user ? (
                    <>
                        <span className="hidden md:inline font-label-md text-label-md uppercase tracking-wider">{user.fullname}</span>
                        {user.role === 'seller' && (
                            <Link to="/seller/dashboard" className="font-label-md text-label-md uppercase tracking-wider hover:text-secondary transition-colors cursor-pointer">Dashboard</Link>
                        )}
                        <Link
                            to="/cart"
                            className="relative flex items-center hover:text-secondary transition-colors cursor-pointer"
                            aria-label="Shopping cart"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                            {totalQuantity > 0 && (
                                <span
                                    className="absolute -top-2 -right-2 flex items-center justify-center rounded-full bg-primary text-on-primary font-label-sm text-label-sm"
                                    style={{
                                        width: '16px',
                                        height: '16px',
                                        fontSize: '9px',
                                    }}
                                >
                                    {totalQuantity > 99 ? '99+' : totalQuantity}
                                </span>
                            )}
                        </Link>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="font-label-md text-label-md uppercase tracking-wider hover:text-secondary transition-colors cursor-pointer">Sign In</Link>
                        <Link to="/register" className="font-label-md text-label-md uppercase tracking-wider hover:text-secondary transition-colors cursor-pointer">Sign Up</Link>
                    </>
                )}
            </div>
            </div>
        </nav>
    )
}

export default Nav