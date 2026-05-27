import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const Why = () => {

    useGSAP(()=>{
        // gsap.to(".dot",{
        //     y: -25,
        //     duration: 1,
        //     repeat: -1,
        //     yoyo: true,
        //     ease: "sine.inOut"
        // })

        gsap.to(".our",{
            transform: "translateX(-128%)",
            duration: 10,
            scrollTrigger:{
                trigger:".why",
                start: "top 0%",
                end: "top -100%",
                scrub: true,
                // markers: true,
                pin: true
            }
        })
    })

  return (
    <div className="why">
        <h2 className='our'>OUR SERVICES<span className='dot'>.</span></h2>
    </div>
  )
}

export default Why