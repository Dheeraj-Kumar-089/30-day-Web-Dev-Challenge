import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router';
import ContinueWithGoogle from '../components/ContinueWithGoogle';

const Login = () => {
    const navigate = useNavigate();
    const { handleLogin } = useAuth();
    
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await handleLogin({
                email: formData.email,
                password: formData.password
            });
            navigate('/');
        } catch (error) {
            console.error("Login failed:", error);
        }
    };

    return (
        <div className="min-h-screen bg-[#121212] text-[#e5e2e1] font-sans flex">
            
            {/* Left Side - Image/Branding (Hidden on Mobile, Visible on Desktop) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-black items-center justify-center overflow-hidden">
                <div 
                    className="absolute inset-0 z-0 opacity-40 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop')" }}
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
                        Welcome back. Access your personalized shopping experience.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 relative z-20">
                <div className="w-full max-w-md bg-[#1E1E1E] lg:bg-transparent lg:border-none lg:shadow-none border border-[#2A2A2A] rounded-2xl p-10 md:p-12 lg:p-0 shadow-2xl transition-all duration-300">
                    
                    <div className="mb-12 lg:text-left text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-3">Welcome Back</h2>
                        <p className="text-[#999077] text-sm lg:text-base">Enter your details to log in to your account.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-8 lg:space-y-10">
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

                        <div className="flex justify-end mt-4">
                            <a href="#" className="text-sm text-[#999077] hover:text-[#ffd700] transition-colors">Forgot password?</a>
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
                            Log In
                        </button>
                        
                        <p className="text-center lg:text-left text-sm text-[#999077] mt-8">
                            Don't have an account? <Link to="/register" className="text-[#ffd700] font-semibold hover:underline hover:text-white transition-colors ml-1">Create one here</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;