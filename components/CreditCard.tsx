import React from 'react';

interface CreditCardProps {
    balance: string;
    cardNumber: string;
    expiry: string;
    className?: string;
}

export default function CreditCard({ balance, cardNumber, expiry, className = "" }: CreditCardProps) {
    return (
        <svg viewBox="0 0 320 190" className={`w-full h-auto drop-shadow-xl ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="cardGradient" x1="0" y1="0" x2="320" y2="190" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
                <filter id="noise" x="0" y="0" width="100%" height="100%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
                    <feColorMatrix type="saturate" values="0" />
                    <feComponentTransfer>
                        <feFuncA type="linear" slope="0.1" />
                    </feComponentTransfer>
                    <feComposite operator="in" in2="SourceGraphic" result="monoNoise" />
                    <feBlend in="SourceGraphic" in2="monoNoise" mode="screen" />
                </filter>
            </defs>

            {/* Card Background */}
            <rect width="320" height="190" rx="20" fill="url(#cardGradient)" />

            {/* Decorative Curves */}
            <path d="M0 100 Q 80 80 160 120 T 320 100 V 190 H 0 Z" fill="white" fillOpacity="0.05" />
            <path d="M0 60 Q 100 120 200 80 T 320 120 V 0 H 0 Z" fill="white" fillOpacity="0.05" />

            {/* Content */}
            <text x="25" y="45" fill="white" fillOpacity="0.8" fontSize="10" fontFamily="sans-serif">Current Balance</text>
            <text x="25" y="75" fill="white" fontSize="24" fontWeight="bold" fontFamily="sans-serif">${balance}</text>

            <text x="25" y="150" fill="white" fillOpacity="0.9" fontSize="12" letterSpacing="1.5" fontFamily="monospace">{cardNumber}</text>

            <text x="260" y="150" fill="white" fontSize="10" fontFamily="sans-serif" textAnchor="end">{expiry}</text>

            {/* Mastercard Logo */}
            <g transform="translate(240, 30)">
                <circle cx="15" cy="15" r="15" fill="#EB001B" fillOpacity="0.9" />
                <circle cx="33" cy="15" r="15" fill="#F79E1B" fillOpacity="0.9" />
                <path d="M24 6 A 15 15 0 0 1 24 24 A 15 15 0 0 1 24 6" fill="#FF5F00" />
                <text x="24" y="40" fontSize="5" fill="white" textAnchor="middle" fontFamily="sans-serif">mastercard</text>
            </g>
        </svg>
    );
}
