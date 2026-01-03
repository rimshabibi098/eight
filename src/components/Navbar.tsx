import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
        <Link href="/">Home</Link>
        <Link href="/about">About my project</Link>
        <Link href="/contact">Contact yourself</Link>
    </div>
  )
}

export default Navbar