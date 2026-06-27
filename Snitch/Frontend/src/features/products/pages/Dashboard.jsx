import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useProduct } from '../hooks/useProduct';
import { useNavigate } from 'react-router';

/* ── Currency symbol map ─────────────────────────────────────────────────── */
const CURRENCY_SYMBOLS = { INR: '₹', USD: '$', EUR: '€', GBP: '£' };

/* ── Product Card ────────────────────────────────────────────────────────── */
const ProductCard = ({ product }) => {
    const [activeImg, setActiveImg] = useState(0);
    const images = product.images || [];
    const symbol = CURRENCY_SYMBOLS[product.price?.currency] ?? product.price?.currency;
    const date = new Date(product.createdAt).toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
    });

    return (
        <div className="bg-[#161616] border border-[#1E1E1E] rounded overflow-hidden group flex flex-col hover:border-[#FFD700]/20 transition-colors duration-300">

            {/* ── Image viewer ── */}
            <div className="relative aspect-[4/3] bg-[#1A1A1A] overflow-hidden">
                {images.length > 0 ? (
                    <>
                        <img
                            src={images[activeImg]?.url}
                            alt={product.title}
                            className="w-full h-full object-cover transition-opacity duration-300"
                        />

                        {/* Dot nav */}
                        {images.length > 1 && (
                            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
                                {images.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImg(i)}
                                        className={`w-1.5 h-1.5 rounded-full transition-all duration-200
                                            ${i === activeImg ? 'bg-[#FFD700] scale-125' : 'bg-white/30 hover:bg-white/60'}`}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Prev / Next arrows */}
                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={() => setActiveImg(i => (i - 1 + images.length) % images.length)}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                >
                                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setActiveImg(i => (i + 1) % images.length)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                >
                                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </>
                        )}

                        {/* Image count badge */}
                        <div className="absolute top-2 right-2 bg-black/60 text-[#999077] text-[9px] uppercase tracking-widest px-2 py-1 rounded">
                            {activeImg + 1} / {images.length}
                        </div>
                    </>
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-10 h-10 text-[#2A2A2A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}
            </div>

            {/* ── Info ── */}
            <div className="p-4 flex flex-col gap-2 flex-1">
                <h3 className="text-[#E5E2E1] font-semibold text-sm uppercase tracking-wider truncate">
                    {product.title}
                </h3>
                <p className="text-[#555] text-xs leading-relaxed line-clamp-2">
                    {product.description}
                </p>

                <div className="mt-auto pt-3 flex items-end justify-between border-t border-[#1E1E1E]">
                    <span className="text-[#FFD700] font-bold text-base tracking-tight">
                        {symbol}{product.price?.amount?.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[#3A3A3A] text-[10px] uppercase tracking-widest">
                        {date}
                    </span>
                </div>
            </div>
        </div>
    );
};

/* ── Empty State ─────────────────────────────────────────────────────────── */
const EmptyState = ({ onAdd }) => (
    <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
        <div className="w-20 h-20 rounded-full border border-[#2A2A2A] flex items-center justify-center">
            <svg className="w-9 h-9 text-[#333]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        </div>
        <div>
            <p className="text-[#999077] text-sm font-medium">No listings yet</p>
            <p className="text-[#444] text-xs mt-1">Start by creating your first product.</p>
        </div>
        <button
            onClick={onAdd}
            className="mt-2 px-6 py-3 bg-[#FFD700] text-black text-xs font-bold uppercase tracking-widest rounded
                hover:bg-[#E9C400] shadow-[0_4px_24px_rgba(255,215,0,0.12)] hover:shadow-[0_6px_32px_rgba(255,215,0,0.22)]
                hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
            Create Listing
        </button>
    </div>
);

/* ── Dashboard ───────────────────────────────────────────────────────────── */
const Dashboard = () => {
    const { handleGetSellerProduct } = useProduct();
    const sellerProducts = useSelector(state => state.product.sellerProducts);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                await handleGetSellerProduct();
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const products = Array.isArray(sellerProducts) ? sellerProducts : [];

    return (
        <div className="min-h-screen bg-[#121212] text-[#E5E2E1] font-sans flex flex-col">

            {/* ── Nav ─────────────────────────────────────────────────────── */}
            <nav className="flex-shrink-0 border-b border-[#1E1E1E] bg-[#121212]/90 backdrop-blur-md sticky top-0 z-10">
                <div className="h-16 px-8 flex items-center justify-between">
                    <span className="text-[#FFD700] text-xl font-bold tracking-widest uppercase select-none">
                        Snitch
                    </span>
                    <div className="flex items-center gap-6">
                        <span className="hidden sm:block text-[#3A3A3A] text-xs uppercase tracking-widest">
                            Seller Dashboard
                        </span>
                        <button
                            onClick={() => navigate('/seller/create-product')}
                            className="flex items-center gap-2 bg-[#FFD700] text-black text-xs font-bold uppercase tracking-widest px-4 py-2 rounded
                                hover:bg-[#E9C400] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0
                                shadow-[0_4px_16px_rgba(255,215,0,0.10)] hover:shadow-[0_6px_24px_rgba(255,215,0,0.20)]"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                            </svg>
                            New Listing
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── Body ────────────────────────────────────────────────────── */}
            <main className="flex-1 px-8 lg:px-14 py-10">

                {/* Header row */}
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">My Listings</h1>
                        {!loading && (
                            <p className="text-[#999077] text-sm mt-1">
                                {products.length} {products.length === 1 ? 'product' : 'products'} published
                            </p>
                        )}
                    </div>
                </div>

                {/* ── Loading skeleton ── */}
                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="bg-[#161616] border border-[#1E1E1E] rounded overflow-hidden animate-pulse">
                                <div className="aspect-[4/3] bg-[#1E1E1E]" />
                                <div className="p-4 space-y-3">
                                    <div className="h-3 bg-[#1E1E1E] rounded w-3/4" />
                                    <div className="h-2 bg-[#1E1E1E] rounded w-full" />
                                    <div className="h-2 bg-[#1E1E1E] rounded w-2/3" />
                                    <div className="pt-3 border-t border-[#1E1E1E] flex justify-between">
                                        <div className="h-4 bg-[#1E1E1E] rounded w-1/3" />
                                        <div className="h-3 bg-[#1E1E1E] rounded w-1/4" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* ── Product grid ── */}
                {!loading && products.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {products.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}

                {/* ── Empty state ── */}
                {!loading && products.length === 0 && (
                    <EmptyState onAdd={() => navigate('/seller/create-product')} />
                )}
            </main>
        </div>
    );
};

export default Dashboard;



