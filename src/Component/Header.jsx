import React, { useEffect, useState } from 'react'
import { AiOutlineGlobal } from "react-icons/ai";
import { FaFacebook } from "react-icons/fa";
import { Link } from 'react-router-dom';


function Header() {
    let[data, setData]=useState([])
    useEffect(()=>{
        fetch(`https://bankingkhabar.com/wp-json/wp/v2/categories`).then(a=>a.json()).then(b=>setData(b))
    },[])

  return (
    <>
     <section className='bg-black text-white py-4 text-sm'>
     <div className='container mx-auto flex justify-between'>
        <p>वि सं २०८३ बैशाख २० आइतवार</p>
        <ul className='flex gap-3 items-center'>
            <li className='flex items-center'><AiOutlineGlobal />English</li>
            <li><FaFacebook /></li>
        </ul>
     </div>
     </section> 
     <header className='py-6'>
        <div className="container mx-auto flex gap-6 justify-between">
            <img className='w-[300px]' src="https://bankingkhabar.com/wp-content/uploads/2022/11/banking-logo.jpg" alt="" />
            <img className='w-3xl' src="https://bankingkhabar.com/wp-content/uploads/2026/03/subisu.jpeg" alt="" />
        </div>
     </header>
     <nav className='bg-black text-white py-2'>
        <div className="container mx-auto">
        <ul className='flex gap-4 justify-between w-full'>
            <li><Link to={`/`}>मुख्य पेज</Link></li>
            {data.map(a=>(<li><Link to={`/cat/${a.id}`}>{a.name}</Link></li>))}
            
        </ul>
        </div>

     </nav>
    </>
  )
}

export default Header
