import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'



const Gal = () => {


    useGSAP(()=>{
        gsap.from(".gdiv p",{
            x: -1050,
            duration: 2,
            stagger:1,
            scrollTrigger:{
                trigger: ".gallary",
                start: "top 60%",
                end: "top 0%",
                // markers: true,
                scrub: true
            }
        })
    })

  return (
    <div className="gallary">
        <div className='gdiv'>
            <p>Email Marketing</p>
        </div>
        <div className='gdiv'>
            <p>SEO Marketing</p>
        </div>
        <div className='gdiv'>
            <p>Content Marketing</p>
        </div>
        <div className='gdiv'>
            <p>Social Media Marketing</p>
        </div>
    </div>
  )
}

export default Gal