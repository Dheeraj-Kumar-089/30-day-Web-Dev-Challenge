import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router';
import ContinueWithGoogle from '../components/ContinueWithGoogle';
const Register = () => {

    const navigate = useNavigate();

    const { handleRegister } = useAuth();
    const [formData, setFormData] = useState({
        fullname: '',
        email: '',
        contactNo: '',
        password: '',
        isSeller: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await handleRegister({
            email:formData.email,
            contact:formData.contactNo,
            password:formData.password,
            fullname:formData.fullname,
            isSeller:formData.isSeller
        })
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-[#121212] text-[#e5e2e1] font-sans flex">

            {/* Left Side - Image/Branding (Hidden on Mobile, Visible on Desktop) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-black items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 z-0 opacity-40 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop')" }}
                ></div>
                {/* Gradient overlay for smooth blending */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent"></div>
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#121212]/50 to-transparent"></div>

                <div className="relative z-20 text-center px-12 flex flex-col items-center">
                    <h1 className="text-6xl font-extrabold text-white tracking-widest mb-6 uppercase drop-shadow-lg">
                        Snitch
                    </h1>
                    <div className="w-16 h-1 bg-[#ffd700] mb-6"></div>
                    <p className="text-xl text-[#d0c6ab] font-light tracking-wide max-w-md mx-auto leading-relaxed">
                        Elevate your wardrobe. Join the ultimate destination for premium clothing and modern fashion.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 relative z-20">
                <div className="w-full max-w-md bg-[#1E1E1E] lg:bg-transparent lg:border-none lg:shadow-none border border-[#2A2A2A] rounded-2xl p-10 md:p-12 lg:p-0 shadow-2xl transition-all duration-300">

                    <div className="mb-12 lg:text-left text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-3">Create Account</h2>
                        <p className="text-[#999077] text-sm lg:text-base">Sign up to start shopping or selling with Snitch.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-8 lg:space-y-10">
                            {/* Full Name */}
                            <div className="relative">
                                <input
                                    type="text"
                                    id="fullname"
                                    name="fullname"
                                    value={formData.fullname}
                                    onChange={handleChange}
                                    placeholder="Full Name"
                                    required
                                    className="w-full bg-transparent border-b border-[#2A2A2A] focus:border-[#ffd700] text-white placeholder-transparent focus:outline-none focus:ring-0 pb-3 peer transition-colors text-lg"
                                />
                                <label
                                    htmlFor="fullname"
                                    className="absolute left-0 -top-4 text-[#999077] text-xs uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-[#999077] peer-placeholder-shown:top-1 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#ffd700]"
                                >
                                    Full Name
                                </label>
                            </div>

                            {/* Email */}
                            <div className="relative">
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email"
                                    required
                                    className="w-full bg-transparent border-b border-[#2A2A2A] focus:border-[#ffd700] text-white placeholder-transparent focus:outline-none focus:ring-0 pb-3 peer transition-colors text-lg"
                                />
                                <label
                                    htmlFor="email"
                                    className="absolute left-0 -top-4 text-[#999077] text-xs uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-[#999077] peer-placeholder-shown:top-1 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#ffd700]"
                                >
                                    Email Address
                                </label>
                            </div>

                            {/* Contact No */}
                            <div className="relative">
                                <input
                                    type="tel"
                                    id="contactNo"
                                    name="contactNo"
                                    value={formData.contactNo}
                                    onChange={handleChange}
                                    placeholder="Contact No"
                                    required
                                    className="w-full bg-transparent border-b border-[#2A2A2A] focus:border-[#ffd700] text-white placeholder-transparent focus:outline-none focus:ring-0 pb-3 peer transition-colors text-lg"
                                />
                                <label
                                    htmlFor="contactNo"
                                    className="absolute left-0 -top-4 text-[#999077] text-xs uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-[#999077] peer-placeholder-shown:top-1 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#ffd700]"
                                >
                                    Contact Number
                                </label>
                            </div>

                            {/* Password */}
                            <div className="relative">
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    required
                                    className="w-full bg-transparent border-b border-[#2A2A2A] focus:border-[#ffd700] text-white placeholder-transparent focus:outline-none focus:ring-0 pb-3 peer transition-colors text-lg"
                                />
                                <label
                                    htmlFor="password"
                                    className="absolute left-0 -top-4 text-[#999077] text-xs uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-[#999077] peer-placeholder-shown:top-1 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#ffd700]"
                                >
                                    Password
                                </label>
                            </div>
                        </div>

                        {/* isSeller Flag */}
                        <div
                            className="flex items-center mt-8 group cursor-pointer w-max"
                            onClick={() => setFormData({ ...formData, isSeller: !formData.isSeller })}
                        >
                            <div className={`w-5 h-5 flex items-center justify-center rounded border transition-all duration-300 ${formData.isSeller ? 'bg-[#ffd700] border-[#ffd700] shadow-[0_0_10px_rgba(255,215,0,0.4)]' : 'bg-[#1E1E1E] border-[#2A2A2A] group-hover:border-[#ffd700]'}`}>
                                {formData.isSeller && (
                                    <svg className="w-3.5 h-3.5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                )}
                            </div>
                            <span
                                className="ml-3 text-sm font-medium text-[#e5e2e1] group-hover:text-white select-none transition-colors"
                            >
                                Register as a Seller
                            </span>
                            {/* Hidden actual checkbox for accessibility if needed */}
                            <input
                                type="checkbox"
                                name="isSeller"
                                checked={formData.isSeller}
                                onChange={handleChange}
                                className="hidden"
                            />
                        </div>

                        <div className="mt-8 mb-4 flex items-center justify-center space-x-4">
                            <span className="h-px bg-[#2A2A2A] w-full"></span>
                            <span className="text-[#999077] text-xs font-medium uppercase tracking-wider">or</span>
                            <span className="h-px bg-[#2A2A2A] w-full"></span>
                        </div>

                        {/* Google Auth Button */}
                        <ContinueWithGoogle />

                        {/* Submit Button */}
                        <button 
                            type="submit" 
                            className="w-full bg-[#ffd700] hover:bg-[#e9c400] text-black font-bold text-lg py-4 px-6 rounded-lg shadow-[0_4px_14px_0_rgba(255,215,0,0.2)] hover:shadow-[0_6px_20px_rgba(255,215,0,0.3)] hover:-translate-y-0.5 transition-all duration-200 tracking-wider uppercase"
                        >
                            Sign Up
                        </button>
                        
                        <p className="text-center lg:text-left text-sm text-[#999077] mt-8">
                            Already have an account? <Link to="/login" className="text-[#ffd700] font-semibold hover:underline hover:text-white transition-colors ml-1">Log in here</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;