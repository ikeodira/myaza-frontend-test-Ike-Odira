import React from 'react'
import Image from 'next/image'
import { Space_Grotesk } from 'next/font/google';


const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    weight: ['700'],
});


function FormHeader() {
    return (
        <section className='flex items-center flex-col gap-3'>
            <Image src="/logo.svg" alt="Logo" width={90} height={90} className="mt-20" />
            <h2 className={`font-extrabold text-2xl ${spaceGrotesk.className}`}>Welcome back, Ali Riaz 🙇🏾‍♀️</h2>
            <p className='text-[#DCD9D9]'>Login to access your Uifry account</p>
        </section>
    )
}

export default FormHeader