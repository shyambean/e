import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Category() {
  let {cid}=useParams()
  let [data,setData]=useState([])
  let [data1, setData1]=useState([])


  useEffect(()=>{
    fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`).then(a=>a.json()).then(b=>setData(b))
  },[cid])
  return (
    <>
    <section className='py-7'>
      <div className="container mx-auto">
        <h2 className='font-bold text-3xl'>अर्थतन्त्र</h2>
        <div className='grid grid-cols-4 gap-5'>
          {data.slice(0,4).map(a=>(
            <div>
              <img className='h-63 object-cover w-full' src={a.featured_image_src} alt="" />
              <p className='py-3 font-bold'>{a.title.rendered}</p>
              </div>
          ))}
        </div>
      </div>
      </section>
    </>
  )
}

export default Category
