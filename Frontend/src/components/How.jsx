import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'

gsap.registerPlugin(ScrollTrigger);

const How = () => {
    useGSAP(()=>{
        gsap.to(".dot",{
            y: -25,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        })

        gsap.from(".bx", {
            y: 300,
            duration: 5,
            scrollTrigger: {
                trigger: ".box",
                start: "top 50%",
                end: "top 0%",
                scrub: true,
                // markers: true
            }
        })
    })
  return (
    <div className="how">
        <h2>How We Market<span className='dot'>.</span></h2>
        <div className="details">
            <div className="b1 bx">

            </div>
            <div className="b2 bx">

            </div>
            <div className="b3 bx">

            </div>
        </div>

    </div>
  )
}

export default How