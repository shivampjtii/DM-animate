import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'


const Gallary = () => {

    useGSAP(()=>{
        gsap.from(".gp",{
            x: -1050,
            duration: 1,
            stagger:.3,
            scrollTrigger:{
                trigger: ".gallary",
                start: "top 60%",
                end: "top 0%",
                markers: true,
                scrub: true
            }
        })
    })

  return (
    <div className="gallary">
        <h2 className='gh2'>
            <p className='gp'>Email Marketing</p>
            {/* <img className='gimg' src="em.jpg" alt="" /> */}
        </h2>
        <h2 className='gh2'>
            <p className='gp'>SEO Marketing</p>
            {/* <img className='gimg' src="seo.jpg" alt="" /> */}
        </h2>
        <h2 className='gh2'>
            <p className='gp'>Content Marketing</p>
            {/* <img className='gimg' src="cm.jpg" alt="" /> */}
        </h2>
        <h2 className='gh2'>
            <p className='gp'>Social Media Marketing</p>
            {/* <img className='gimg' src="smm.jpg" alt="" /> */}
        </h2>
    </div>
  )
}

export default Gallary