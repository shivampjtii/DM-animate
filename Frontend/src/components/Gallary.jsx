import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef, useState } from 'react'



const Gallary = () => {

    const [img, setImg] = useState(null);

    const boxRef = useRef();

    const handleMove = (e) => {
        gsap.to(boxRef.current, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
        });
    };


    useGSAP(()=>{
        gsap.from(".gp",{
            x: -1050,
            duration: 1,
            stagger:.3,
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
        <h2 onMouseEnter={() => setImg(boxRef.current)} onMouseMove={handleMove} className='gh2'>
            <p className='gp'>Email Marketing</p>
            <img ref={boxRef} className='gimg' src="em.jpg" alt="" />
        </h2>
        <h2 onMouseMove={handleMove} className='gh2'>
            <p className='gp'>SEO Marketing</p>
            <img ref={boxRef} className='gimg' src="seo.jpg" alt="" />
        </h2>
        <h2 onMouseMove={handleMove} className='gh2'>
            <p className='gp'>Content Marketing</p>
            <img ref={boxRef} className='gimg' src="cm.jpg" alt="" />
        </h2>
        <h2 onMouseMove={handleMove} className='gh2'>
            <p className='gp'>Social Media Marketing</p>
            <img ref={boxRef} className='gimg' src="smm.jpg" alt="" />
        </h2>
    </div>
  )
}

export default Gallary