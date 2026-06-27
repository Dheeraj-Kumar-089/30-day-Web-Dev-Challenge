import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router';
import { useProduct } from '../hooks/useProduct';

const MAX_IMAGES = 7;
const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP'];

/* ─── Floating-label field ─────────────────────────────────────────────── */
const FloatingField = ({ id, label, type = 'text', value, onChange, required, className = '' }) => {
    const isTextarea = type === 'textarea';
    const Tag = isTextarea ? 'textarea' : 'input';
    const hasValue = Boolean(value);

    return (
        <div className={`relative ${className}`}>
            <Tag
                id={id}
                name={id}
                type={!isTextarea ? type : undefined}
                value={value}
                onChange={onChange}
                required={required}
                placeholder=" "
                rows={isTextarea ? 5 : undefined}
                className={`w-full bg-transparent border-b border-[#2A2A2A]
                    focus:border-[#FFD700] text-[#E5E2E1] placeholder-transparent
                    focus:outline-none focus:ring-0 px-2 pb-3 peer transition-colors
                    duration-200 text-base resize-none
                    ${isTextarea ? 'pt-7 leading-relaxed' : 'pt-6'}
                `}
            />
            <label
                htmlFor={id}
                className={`absolute left-2 text-[#999077] uppercase tracking-widest
                    text-xs font-medium transition-all duration-200 pointer-events-none
                    peer-focus:text-[#FFD700] peer-focus:top-0 peer-focus:text-xs
                    ${hasValue ? 'top-0 text-xs' : 'top-6 text-sm'}
                `}
            >
                {label}
            </label>
        </div>
    );
};

/* ─── Main Component ───────────────────────────────────────────────────── */
const CreateProduct = () => {
    const navigate = useNavigate();
    const { handleCreateProduct } = useProduct();
    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priceAmount: '',
        priceCurrency: 'INR',
    });

    const [images, setImages] = useState([]);

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    /* Add files — respects MAX_IMAGES cap */
    const addFiles = useCallback((files) => {
        const valid = Array.from(files).filter((f) => f.type.startsWith('image/'));
        setImages((prev) => {
            const slots = MAX_IMAGES - prev.length;
            if (slots <= 0) return prev;
            const toAdd = valid.slice(0, slots);
            const next = [...prev];
            toAdd.forEach((file) => {
                const reader = new FileReader();
                reader.onload = (ev) =>
                    setImages((p) =>
                        p.length < MAX_IMAGES ? [...p, { file, preview: ev.target.result }] : p
                    );
                reader.readAsDataURL(file);
            });
            return next; // state updated inside reader.onload
        });
    }, []);

    const handleFileChange = (e) => {
        addFiles(e.target.files);
        e.target.value = '';
    };

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        addFiles(e.dataTransfer.files);
    };

    const handleRemoveImage = (index) =>
        setImages((prev) => prev.filter((_, i) => i !== index));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('priceAmount', formData.priceAmount);
            data.append('priceCurrency', formData.priceCurrency);
            images.forEach((img) => { if (img?.file) data.append('images', img.file); });
            await handleCreateProduct(data);
            navigate('/');
        } catch (err) {
            console.error('Failed to create product:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    /* ── Render ─────────────────────────────────────────────────────────── */
    return (
        <div className="h-screen bg-[#121212] text-[#E5E2E1] font-sans flex flex-col overflow-hidden">

            {/* ── Nav ─────────────────────────────────────────────────── */}
            <nav className="flex-shrink-0 border-b border-[#1E1E1E] bg-[#121212]/90 backdrop-blur-md">
                <div className="h-16 px-8 flex items-center justify-between">
                    <span className="text-[#FFD700] text-xl font-bold tracking-widest uppercase select-none">
                        Snitch
                    </span>
                    <div className="flex items-center gap-6">
                        <span className="hidden sm:block text-[#3A3A3A] text-xs uppercase tracking-widest">
                            New Listing
                        </span>
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 text-[#999077] hover:text-[#E5E2E1] text-xs font-semibold uppercase tracking-widest transition-colors duration-200 group"
                        >
                            <svg className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                            Back
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── Two-column body ─────────────────────────────────────── */}
            <div className="flex flex-1 overflow-hidden">

                {/* LEFT — form fields ─────────────────────────────────── */}
                <div className="flex-1 overflow-y-auto px-10 lg:px-14 py-12 border-r border-[#1E1E1E]">
                    <div className="max-w-md w-full">

                        {/* Page heading */}
                        <div className="mb-12">
                            <h1 className="text-3xl font-bold text-white tracking-tight mb-2">New Listing</h1>
                            <p className="text-[#999077] text-sm">Fill in the details below to publish your product.</p>
                        </div>

                        <form id="create-product-form" onSubmit={handleSubmit} noValidate className="space-y-10">

                            {/* Title */}
                            <FloatingField
                                id="title"
                                label="Title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />

                            {/* Description */}
                            <FloatingField
                                id="description"
                                label="Description"
                                type="textarea"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />

                            {/* Price row */}
                            <div className="flex gap-6">
                                <FloatingField
                                    id="priceAmount"
                                    label="Price Amount"
                                    type="number"
                                    value={formData.priceAmount}
                                    onChange={handleChange}
                                    required
                                    className="flex-1"
                                />

                                {/* Currency */}
                                <div className="relative w-36">
                                    <select
                                        id="priceCurrency"
                                        name="priceCurrency"
                                        value={formData.priceCurrency}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-[#2A2A2A] focus:border-[#FFD700]
                                            text-[#E5E2E1] focus:outline-none focus:ring-0 px-2 pb-3 pt-6 text-base
                                            appearance-none cursor-pointer transition-colors duration-200"
                                    >
                                        {CURRENCIES.map((c) => (
                                            <option key={c} value={c} className="bg-[#1E1E1E] text-[#E5E2E1]">{c}</option>
                                        ))}
                                    </select>
                                    <label
                                        htmlFor="priceCurrency"
                                        className="absolute left-2 top-0 text-[#999077] text-xs uppercase tracking-widest font-medium pointer-events-none"
                                    >
                                        Currency
                                    </label>
                                    <svg className="absolute right-0 bottom-4 w-3.5 h-3.5 text-[#999077] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`w-full py-4 px-6 font-bold text-black text-xs uppercase tracking-widest
                                        rounded transition-all duration-200
                                        ${isSubmitting
                                            ? 'bg-[#FFD700]/50 cursor-not-allowed'
                                            : 'bg-[#FFD700] hover:bg-[#E9C400] shadow-[0_4px_24px_rgba(255,215,0,0.12)] hover:shadow-[0_6px_32px_rgba(255,215,0,0.22)] hover:-translate-y-0.5 active:translate-y-0'
                                        }`}
                                >
                                    {isSubmitting ? 'Publishing…' : 'Publish Listing'}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>

                {/* RIGHT — image upload ───────────────────────────────── */}
                <div className="w-[400px] xl:w-[460px] flex-shrink-0 flex flex-col px-8 py-12 overflow-y-auto">

                    {/* Section label */}
                    <div className="mb-5">
                        <h2 className="text-xs font-semibold text-white uppercase tracking-widest mb-1">
                            Product Images
                        </h2>
                        <p className="text-[#999077] text-sm">
                            Drag &amp; drop or click — up to {MAX_IMAGES} images.
                        </p>
                    </div>

                    {/* Hidden multi-file input */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    {/* ── Drop zone ── */}
                    <div
                        onDragOver={handleDragOver}
                        onDragEnter={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => images.length < MAX_IMAGES && fileInputRef.current.click()}
                        className={`flex-1 min-h-0 rounded border-2 border-dashed flex flex-col
                            transition-all duration-200 overflow-hidden
                            ${images.length < MAX_IMAGES ? 'cursor-pointer' : 'cursor-default'}
                            ${isDragging
                                ? 'border-[#FFD700]/50 bg-[#FFD700]/[0.04]'
                                : 'border-[#2A2A2A] hover:border-[#FFD700]/20 bg-[#1A1A1A]'
                            }
                        `}
                    >
                        {images.length === 0 ? (

                            /* ── Empty state ── */
                            <div className="flex-1 flex flex-col items-center justify-center gap-5 p-10 select-none">
                                <div className={`w-16 h-16 rounded-full border flex items-center justify-center transition-all duration-200
                                    ${isDragging ? 'border-[#FFD700]/50 bg-[#FFD700]/10 scale-110' : 'border-[#2A2A2A]'}`}
                                >
                                    <svg className={`w-7 h-7 transition-colors duration-200 ${isDragging ? 'text-[#FFD700]' : 'text-[#444]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="text-center space-y-1">
                                    <p className={`text-sm font-medium transition-colors duration-200 ${isDragging ? 'text-[#FFD700]' : 'text-[#999077]'}`}>
                                        {isDragging ? 'Release to upload' : 'Drop images here'}
                                    </p>
                                    <p className="text-xs text-[#444] uppercase tracking-widest">or click to browse</p>
                                </div>
                                <p className="text-[10px] text-[#333] uppercase tracking-widest">
                                    PNG · JPG · WEBP &nbsp;·&nbsp; Max {MAX_IMAGES} photos
                                </p>
                            </div>

                        ) : (

                            /* ── Filled state: thumbnail grid ── */
                            <div className="flex flex-col h-full p-4" onClick={(e) => e.stopPropagation()}>

                                <div className="grid grid-cols-3 gap-2 flex-1 content-start">
                                    {images.map((img, index) => (
                                        <div
                                            key={index}
                                            className="relative aspect-square rounded overflow-hidden group bg-[#2A2A2A]"
                                        >
                                            <img
                                                src={img.preview}
                                                alt={`Product ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Remove button */}
                                            <button
                                                type="button"
                                                onClick={(e) => { e.stopPropagation(); handleRemoveImage(index); }}
                                                aria-label="Remove image"
                                                className="absolute top-1.5 right-1.5 w-5 h-5 bg-black/70 hover:bg-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                            >
                                                <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                            {/* Cover badge */}
                                            {index === 0 && (
                                                <div className="absolute bottom-1.5 left-1.5">
                                                    <span className="bg-[#FFD700] text-black text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm leading-none">
                                                        Cover
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    ))}

                                    {/* "Add more" slot */}
                                    {images.length < MAX_IMAGES && (
                                        <div
                                            onClick={() => fileInputRef.current.click()}
                                            className="aspect-square rounded border border-dashed border-[#2A2A2A] hover:border-[#FFD700]/40 flex flex-col items-center justify-center cursor-pointer group transition-colors gap-1.5 bg-[#1E1E1E]"
                                        >
                                            <svg className="w-5 h-5 text-[#444] group-hover:text-[#FFD700]/50 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                            </svg>
                                            <span className="text-[9px] text-[#444] group-hover:text-[#666] uppercase tracking-widest transition-colors">Add</span>
                                        </div>
                                    )}
                                </div>

                                {/* Footer: count + drag hint */}
                                <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#2A2A2A]">
                                    <span className="text-[10px] text-[#444] uppercase tracking-widest">
                                        {images.length}&thinsp;/&thinsp;{MAX_IMAGES} images
                                    </span>
                                    {images.length < MAX_IMAGES && (
                                        <span className={`text-[10px] uppercase tracking-widest transition-colors ${isDragging ? 'text-[#FFD700]/60' : 'text-[#333]'}`}>
                                            {isDragging ? 'Release to add' : 'Drop more anywhere'}
                                        </span>
                                    )}
                                </div>
                            </div>

                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CreateProduct;