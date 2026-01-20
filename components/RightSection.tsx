"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const testimonials = [
    {
        stars: 5,
        quote: "I've been using Uifry for over a year, and it's helped simplify all my payments.",
        name: "Ali Riaz",
        location: "Singapore"
    },
    {
        stars: 5,
        quote: "Uifry has transformed how I manage my finances. The interface is intuitive and the features are exactly what I needed.",
        name: "Sarah Chen",
        location: "Hong Kong"
    },
    {
        stars: 5,
        quote: "Best payment platform I've ever used. Customer support is exceptional and the app is incredibly reliable.",
        name: "Marcus Johnson",
        location: "London"
    }
];

function RightSection() {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);

    const minSwipeDistance = 50;

    const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        setTouchEnd(0);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }
        if (isRightSwipe) {
            setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        }
    };

    const testimonial = testimonials[currentTestimonial];

    return (
        <div className="h-screen relative overflow-hidden w-[50%] flex flex-col justify-start pt-8 pl-6">

            <div
                className="max-w-xl relative z-10"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.stars)].map((_, i) => (
                        <svg key={i} className="w-6 h-6 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                </div>


                <div className="flex flex-col justify-center">
                    <blockquote className="text-white text-2xl font-semibold mb-1 leading-tight transition-opacity duration-300">
                        "{testimonial.quote}"
                    </blockquote>
                </div>


                <div className="mb-6">
                    <p className="text-[#CBC8FF] font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-[#CBC8FF] text-sm">{testimonial.location}</p>
                </div>


                <div className="flex items-center justify-center gap-2">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentTestimonial(index)}
                            className={`h-1 rounded-full transition-all ${index === currentTestimonial
                                ? 'w-4 h-2 bg-white'
                                : 'w-2 h-2 rounded bg-white/30'
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>

            <div className='absolute bottom-0 right-0 z-0 pointer-events-none'>
                <Image
                    src={"/leftimage.svg"}
                    alt="Dashboard Preview"
                    width={500}
                    height={300}
                    className="h-[20%] w-lg object-contain translate-y-10 translate-x-10"
                />
            </div>

        </div>
    );
}

export default RightSection;