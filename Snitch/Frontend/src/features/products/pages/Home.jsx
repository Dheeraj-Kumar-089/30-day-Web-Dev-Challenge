import React, { useEffect, useState } from 'react';
import { useProduct } from '../hooks/useProduct';
import { useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router';

/* ── Currency map ──────────────────────────────────────────────────────── */
const SYMBOL = { INR: '₹', USD: '$', EUR: '€', GBP: '£' };

/* ── Product Card ──────────────────────────────────────────────────────── */
const ProductCard = ({ product }) => {
    const images = product.images ?? [];
    const sym = SYMBOL[product.price?.currency] ?? product.price?.currency;
    const navigate = useNavigate();

    return (
        <div onClick={() => navigate(`/product/${product._id}`)} className="group cursor-pointer flex flex-col">
            <div className="w-full aspect-[0.73] bg-surface-container mb-4 overflow-hidden relative">
                {images.length > 0 ? (
                    <img 
                        src={images[0]?.url} 
                        alt={product.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-10 h-10 text-outline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}
                {/* Optional Badge */}
                {images.length > 1 && (
                    <div className="absolute top-4 left-4 bg-surface-container-lowest border border-primary px-2 py-1 font-label-sm text-label-sm uppercase">
                        {images.length} Photos
                    </div>
                )}
            </div>
            <div className="flex justify-between items-start gap-4">
                <h3 className="font-label-md text-label-md text-primary uppercase truncate">{product.title}</h3>
                <span className="font-body-md text-body-md text-secondary whitespace-nowrap">
                    {sym}{product.price?.amount?.toLocaleString('en-IN')}
                </span>
            </div>
        </div>
    );
};

/* ── Skeleton card ─────────────────────────────────────────────────────── */
const SkeletonCard = () => (
    <div className="flex flex-col animate-pulse">
        <div className="w-full aspect-[0.73] bg-surface-container mb-4" />
        <div className="flex justify-between items-start">
            <div className="h-4 bg-surface-container rounded w-2/3" />
            <div className="h-4 bg-surface-container rounded w-1/4" />
        </div>
    </div>
);

/* ── Home ──────────────────────────────────────────────────────────────── */
const Home = () => {
    const { handleGetAllProducts } = useProduct();
    const products = useSelector(state => state.product.products);
    const [loading, setLoading] = useState(true);
    
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get('q') || '';

    useEffect(() => {
        (async () => {
            try { await handleGetAllProducts(); }
            finally { setLoading(false); }
        })();
    }, []);

    const allProducts = Array.isArray(products) ? products : [];
    const filtered = search.trim()
        ? allProducts.filter(p =>
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.description.toLowerCase().includes(search.toLowerCase())
        )
        : allProducts;

    return (
        <div className="min-h-screen bg-surface text-primary font-sans flex flex-col pt-20">
            {/* Hero Section */}
            {!search && (
                <section className="w-full relative h-[70vh] md:h-[80vh] bg-surface-container-lowest flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img 
                            alt="Hero Image" 
                            className="w-full h-full object-cover object-center opacity-90 grayscale" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzBoGjD4tCQqr1qJhyiGj_5xe7XBMaA6u5DNsxxbRfAxBhR3eFqd0kcxtriMqtLKOY1XLyC4tyuOVRaJ4ppZcqnYGw2yCJDDED_Do9wvwOhIDMrx-3LjeCe34bAYmoJ_SG926mguUTfPRMZIrujDB4LyDi90zOqAf6Twawty_MEIiVYx2491k4xUlkNcp24OlxncO00SJxuFNyjYeZY50bqakMGmAmkzwzdENVFSEv5bRHZVhU33YxtlUnc7Eaa8rtvWB368pAmbqe"
                        />
                    </div>
                    <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop flex flex-col items-center">
                        <h1 className="font-display-lg text-display-lg text-on-primary bg-primary bg-opacity-70 px-4 py-2 uppercase tracking-tighter mb-8 border border-on-primary">THE NEW STANDARD</h1>
                        <button 
                            onClick={() => window.scrollTo({ top: window.innerHeight * 0.7, behavior: 'smooth' })}
                            className="bg-primary text-on-primary px-8 py-4 font-label-md text-label-md uppercase tracking-widest hover:bg-inverse-surface transition-colors duration-300 rounded-none border border-primary cursor-pointer"
                        >
                            Shop Now
                        </button>
                    </div>
                </section>
            )}

            {/* New Arrivals Section */}
            <section className="max-w-[1440px] w-full mx-auto px-4 md:px-margin-desktop py-section-gap flex-1">
                <div className="flex justify-between items-end border-b border-border-low-contrast pb-4 mb-12">
                    <h2 className="font-headline-lg text-headline-lg uppercase tracking-tight">
                        {search ? 'Search Results' : 'New Arrivals'}
                    </h2>
                    {search && (
                        <button
                            onClick={() => searchParams.has('q') ? setSearchParams({}) : null}
                            className="font-label-sm text-label-sm uppercase tracking-widest text-secondary hover:text-primary transition-colors underline-offset-4 hover:underline cursor-pointer"
                        >
                            Clear Search
                        </button>
                    )}
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
                        {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                ) : filtered.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
                        {filtered.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <p className="font-headline-md text-headline-md uppercase text-primary mb-2">No products found</p>
                        <p className="font-body-md text-body-md text-secondary">Try adjusting your search criteria.</p>
                        {search && (
                            <button
                                onClick={() => setSearchParams({})}
                                className="mt-8 bg-primary text-on-primary px-8 py-4 font-label-md text-label-md uppercase tracking-widest hover:bg-inverse-surface transition-colors duration-300 rounded-none border border-primary cursor-pointer"
                            >
                                Clear Search
                            </button>
                        )}
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="bg-surface w-full py-12 border-t border-outline-variant mt-auto">
                <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-margin-desktop gap-8 max-w-[1440px] mx-auto">
                    <div className="font-headline-md text-headline-md font-black text-primary">
                        SNITCH
                    </div>
                    <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                        <a className="font-label-sm text-label-sm uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-300 underline-offset-4 hover:underline" href="#">Privacy Policy</a>
                        <a className="font-label-sm text-label-sm uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-300 underline-offset-4 hover:underline" href="#">Terms of Service</a>
                        <a className="font-label-sm text-label-sm uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-300 underline-offset-4 hover:underline" href="#">Shipping & Returns</a>
                    </div>
                    <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                        © 2026 SNITCH.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
