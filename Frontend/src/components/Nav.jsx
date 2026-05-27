import "./style.scss"
import gsap from "gsap";
import { useGSAP } from "@gsap/react"
import {motion} from "motion/react"

const Nav = () => {

    useGSAP(()=>{

        gsap.from(".nav", {
            y: -55,
            stagger: .2
        })

        gsap.from(".navimg", {
            y: -55
        })

        gsap.from(".navp",{
            y: -55,
            stagger: .2,
        })
    })

  return (
    <div className="nav ">
        <div className="left">
            <motion.img className="navimg" drag 
            dragConstraints={{
                top:0,
                left:0,
                bottom:0,
                right:0
            }}
            src="img.png" alt="" />
        </div>
        <div className="right">
            <motion.p className="navp" drag dragConstraints={{
                top:0,
                left:0,
                bottom:0,
                right:0
            }}>Home</motion.p>
            <motion.p className="navp" drag dragConstraints={{
                top:0,
                left:0,
                bottom:0,
                right:0
            }}>About us</motion.p>
            <motion.p className="navp" drag dragConstraints={{
                top:0,
                left:0,
                bottom:0,
                right:0
            }}>Services</motion.p>
            <motion.p className="navp" drag dragConstraints={{
                top:0,
                left:0,
                bottom:0,
                right:0
            }}>Contact</motion.p>
        </div>
    </div>
  )
}

export default Nav