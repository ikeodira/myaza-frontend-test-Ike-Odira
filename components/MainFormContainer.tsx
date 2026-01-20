"use client";

import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';

function MainFormContainer() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        defaultValues: {
            email: '',
            password: ''
        }
    });

    const onSubmit = async (data: any) => {
        router.push("/dashboard");
        console.log('Form Data:', data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 px-10 mt-6">

            <div className="space-y-2">
                <Label htmlFor="email" className="text-white text-sm">
                    Email Address
                </Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="e.g Aliriaz@Uifry.com"
                    className="h-12 bg-transparent border-gray-600 text-white placeholder:text-gray-500 focus:border-[#6C5CE7] focus:ring-[#6C5CE7]"
                    {...register('email', {
                        required: 'Email is required',
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                        }
                    })}
                />
                {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="password" className="text-white text-sm">
                    Password
                </Label>
                <div className="relative">
                    <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••••••••"
                        className="h-12 bg-transparent border-gray-600 text-white placeholder:text-gray-500 focus:border-[#6C5CE7] focus:ring-[#6C5CE7] pr-16"
                        {...register('password', {
                            required: 'Password is required',
                            minLength: {
                                value: 6,
                                message: 'Password must be at least 6 characters'
                            }
                        })}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm hover:text-white transition-colors"
                    >
                        Show
                    </button>
                </div>
                {errors.password && (
                    <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
                )}
            </div>

            <div className="text-right">
                <a
                    href="#"
                    className="text-sm hover:text-[#6C5CE7] transition-colors text-[#CBC8FF]"
                >
                    I Forgot My Password!
                </a>
            </div>

            <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-[#C5BAFF] text-[#2D2D5F] font-semibold hover:bg-[#B8ACFF] transition-colors cursor-pointer"
            >
                {isSubmitting ? 'Logging in...' : 'Login'}
            </Button>

            <div className="text-center">
                <a
                    href="#"
                    className="text-white text-sm hover:text-[#6C5CE7] transition-colors"
                >
                    Not Ali Riaz? <span className='underline text-[#CBC8FF]'>Login To Continue</span>
                </a>
            </div>
        </form>
    )
}

export default MainFormContainer