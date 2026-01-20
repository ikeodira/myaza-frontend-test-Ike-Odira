import LoginForm from '@/components/LoginForm'
import RightSection from '@/components/RightSection'
import React from 'react'

function Page() {
  return (
    
    <section className='flex gap-4 bg-[#141332] w-full h-screen'>
      <LoginForm />
      <RightSection/>
    </section>
  )

}

export default Page