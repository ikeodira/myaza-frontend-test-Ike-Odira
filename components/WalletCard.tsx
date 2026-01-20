"use client";

import React, { useState } from 'react';
import CreditCard from './CreditCard';

const cards = [
    { balance: "5,750,20", cardNumber: "5282 3456 7890 1289", expiry: "09/25" },
    { balance: "2,450,00", cardNumber: "4532 1234 5678 9012", expiry: "12/26" },
    { balance: "8,920,50", cardNumber: "3456 7890 1234 5678", expiry: "03/27" },
];

export default function WalletCard() {
    const [currentIndex, setCurrentIndex] = useState(0);

    return (
        <div className="bg-[#1D1D41] p-6 rounded-3xl border border-[#1D1D41] flex flex-col">
            <h3 className="text-xl font-bold text-white mb-1">My Card</h3>
            <div className="mb-6">
                <p className="text-[#8F8F9D] text-xs">Card Balance</p>
                <span className="text-white text-xl font-bold">$15,595.015</span>
            </div>

            <div className="mb-4 overflow-hidden">
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {cards.map((card, index) => (
                        <div key={index} className="w-full shrink-0">
                            <CreditCard
                                balance={card.balance}
                                cardNumber={card.cardNumber}
                                expiry={card.expiry}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-1.5 mb-6">
                {cards.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`transition-all duration-300 rounded-full ${currentIndex === index
                                ? "w-6 h-1.5 bg-[#DEDDFF]"
                                : "w-1.5 h-1.5 bg-[#2D2B45] hover:bg-[#4B4868]"
                            }`}
                        aria-label={`Go to card ${index + 1}`}
                    />
                ))}
            </div>

            <div className="flex gap-3 mt-auto">
                <button className="flex-1 bg-[#DEDDFF] text-[#0D0B21] font-bold py-3 rounded-xl text-xs hover:bg-white transition-colors">
                    Manage Cards
                </button>
                <button className="flex-1 border border-[#8F8F9D] text-white font-medium py-3 rounded-xl text-xs hover:bg-white/5 transition-colors">
                    Transfer
                </button>
            </div>
        </div>
    );
}