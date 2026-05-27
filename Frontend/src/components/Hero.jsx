import { useGSAP } from '@gsap/react'
import {motion} from "motion/react"
import gsap from 'gsap'
import React from 'react'

const Hero = () => {

    useGSAP(()=>{
        gsap.from(".sa",{
            // x: -100,
            x: -1000,
            opacity: 0,
            duration:1,
            stagger: .3
        })

        gsap.to(".box", {
            y:-400,
            duration: 1.8,
            stagger: {
                each: 0.2,
                repeat: -1,
                yoyo: true
            },
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        })
    })

  return (
    <main>
        <div className="left">
            <h2 className="first sa">CREATIVE</h2>
            <h1 className="second sa">DIGITAL</h1>
            <h2
            // animate={{
            //     y:-120
            // }}
            // transition={{
            //     delay: 1
            // }}
            className="third sa">MARKETING</h2>
        </div>
        <div className="right">
            <div className="box"></div>
            <div className="box"></div>
            <div className="box"></div>
            <div className="box"></div>
        </div>


    </main>
  )
}

export default Hero