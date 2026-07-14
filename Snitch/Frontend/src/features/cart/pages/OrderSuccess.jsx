import React from 'react'
import { useLocation, Link } from 'react-router'

const OrderSuccess = () => {
    const location = useLocation()
    const queryParams = new URLSearchParams(location.search)
    const orderId = queryParams.get("order_id") || "SN-00000"

    return (
        <div className="min-h-screen bg-background text-on-surface font-body-md pt-20 overflow-x-hidden">
            <main className="px-4 md:px-margin-desktop py-16 max-w-[1440px] mx-auto">
                <div className="flex flex-col lg:flex-row gap-gutter items-start">
                    
                    {/* Left Column: Success Message & Summary */}
                    <div className="flex-grow space-y-12">
                        <section className="space-y-6">
                            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                                TRANSACTION COMPLETE
                            </span>
                            <h1 className="font-display-lg text-display-lg tracking-tight uppercase mb-2">
                                YOUR ORDER IS <br/>
                                CONFIRMED.
                            </h1>
                            <div className="space-y-2 mt-6">
                                <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                                    Order Reference
                                </p>
                                <p className="font-headline-md text-headline-md text-primary">
                                    #{orderId}
                                </p>
                            </div>
                        </section>
                        
                        <section className="bg-surface-container-lowest p-8 lg:p-10 border border-outline-variant space-y-8">
                            <h3 className="font-headline-md text-headline-md text-primary uppercase tracking-tighter pb-4 border-b border-outline-variant">
                                Order Summary
                            </h3>
                            
                            <div className="flex gap-6 items-center">
                                <div className="w-24 md:w-32 aspect-[0.73] flex-shrink-0 overflow-hidden bg-surface-container-high border border-outline-variant">
                                    <img 
                                        className="w-full h-full object-cover grayscale-[20%]" 
                                        alt="Order Item" 
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2RecxLWsxoaJynjbfvLhuprDTMGsixBfioU4mbbHAwGqbpMf6F_huInjecTUxna_Zu_L7Gi4m-t0JDR9fsydoDl1zu3a-c0YusFQtRSFCdag1T6MBqd8acu7PunJfNXzTc5uK4eBNrw1lh0lgL_9CbR2AZs24nUxgGwKlUYjOEqEof9FSZrlOpzDmxlNMsvGmGAEPWFT42HixJtHAGEYo2R4TR2b-IV0kxjCslE4okGTbl-Ikc7WyUMQtSnfcurwHAc1qshFN3Ho"
                                    />
                                </div>
                                <div className="flex-grow space-y-1">
                                    <h4 className="font-headline-md text-headline-md text-primary tracking-tight">
                                        Architectural Wool Overcoat
                                    </h4>
                                    <p className="text-secondary font-label-sm text-label-sm uppercase">
                                        Camel / Large
                                    </p>
                                    <p className="font-body-lg text-body-lg text-primary font-bold mt-2">$1,450.00</p>
                                </div>
                            </div>
                            
                            <div className="space-y-4 pt-4 border-t border-outline-variant">
                                <div className="flex justify-between items-baseline">
                                    <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">Subtotal</span>
                                    <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">$1,450.00</span>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">Shipping</span>
                                    <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">Complimentary</span>
                                </div>
                                <div className="flex justify-between items-baseline pt-6 border-t border-outline-variant">
                                    <span className="text-primary font-label-md text-label-md font-bold uppercase tracking-widest">Total</span>
                                    <span className="text-primary font-headline-md text-headline-md">$1,450.00</span>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Delivery Details & Actions */}
                    <aside className="w-full lg:w-[400px] flex-shrink-0 mt-12 lg:mt-0 lg:sticky lg:top-32 space-y-12">
                        <div className="space-y-10">
                            <div className="space-y-4">
                                <h3 className="font-headline-md text-headline-md text-primary uppercase tracking-tighter">
                                    Arrival Estimate
                                </h3>
                                <p className="font-body-md text-body-md text-secondary leading-relaxed">
                                    Your curated selection is being prepared for transit. Expect arrival between <span className="font-bold text-primary">October 24th — 26th</span>.
                                </p>
                            </div>
                            
                            <div className="space-y-4">
                                <h3 className="font-headline-md text-headline-md text-primary uppercase tracking-tighter">
                                    Shipping Address
                                </h3>
                                <p className="font-body-md text-body-md text-secondary leading-relaxed uppercase tracking-widest">
                                    Julianne V. Sterling<br/>
                                    742 Avenue Montaigne, Apt 4B<br/>
                                    Paris, France 75008
                                </p>
                            </div>
                            
                            <div className="flex flex-col gap-4 pt-8">
                                {/* Primary CTA */}
                                <Link 
                                    to="/orders" 
                                    className="w-full bg-primary text-on-primary py-5 text-center font-label-md text-label-md uppercase tracking-widest hover:bg-on-surface-variant transition-colors active:scale-[0.98] duration-150 cursor-pointer block"
                                >
                                    View Order Status
                                </Link>
                                
                                {/* Secondary CTA */}
                                <Link 
                                    to="/" 
                                    className="w-full bg-transparent border border-outline-variant text-primary py-5 text-center font-label-md text-label-md uppercase tracking-widest hover:border-primary transition-colors cursor-pointer block"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                        
                        <div className="pt-12 border-t border-outline-variant">
                            <p className="text-[10px] text-secondary-container text-center uppercase tracking-widest leading-relaxed">
                                A confirmation email has been dispatched. For bespoke alterations or inquiries, please contact our private concierge.
                            </p>
                        </div>
                    </aside>
                    
                </div>
            </main>
        </div>
    )
}

export default OrderSuccess