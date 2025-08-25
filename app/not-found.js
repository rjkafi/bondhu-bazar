import React from 'react'
import NotFoundImage from '../public/404 page not-found.png'
import Image from 'next/image'

export default function NotFound() {
  return (
    <main>
      <div className="container mx-auto flex justify-center items-center">
        <Image 
          src={NotFoundImage} 
          alt="not found image" 
          className="w-full max-w-md h-auto py-4"
          priority
        />
      </div>
    </main>
  )
}
