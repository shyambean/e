import React, { useEffect, useState } from 'react'

function Home() {
    let[data, setData]=useState([])
    let[data1, setData1]=useState([])
        useEffect(()=>{
            fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts`).then(a=>a.json()).then(b=>setData(b))
            fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=83`).then(a=>a.json()).then(b=>setData1(b))
        },[])
  return (
    <>
    <section>
      <div className="container mx-auto text-center">
            {data.slice(0,4).map(a=>(
                    <article key={a.id}>
                        <h2 className='text-4xl font-bold py-8'>{a.title.rendered}</h2>
                        <img className='inline w-full' src={a.featured_image_src} alt="" />
                    </article>
                ))}
            
      </div>
      </section>
      <section className='py-7'>
        <div className="container mx-auto">
          <h2 className='font-bold text-3xl'>अर्थतन्त्र</h2>
          <div className="grid grid-cols-4 gap-5">
            {data.slice(0,4).map(a=>(
              <div>
                  <img className='h-[250px] object-cover w-full' src={a.featured_image_src} alt="" />
                  <p className='py-2 font-bold'>{a.title.rendered}</p>
            </div>
            ))}
        </div>
        </div>
      </section>
    </>
  )}
  


export default Home
