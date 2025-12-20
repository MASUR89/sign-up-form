import BgIcon from '../assets/images/bground.svg';
import RegisterImg from '../assets/images/register.png';
import { motion } from "motion/react";

const Success = () => {
  return (
    <div className="w-screen h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${BgIcon})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <motion.img
        src={RegisterImg}
        alt="Register"
        className="w-1/2 max-w-sm"
        initial={{
          scale: 0.3,
          opacity: 0,
          rotate: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
          rotateY: 720,
        }}
        transition={{
          duration: 2,
          ease: "easeOut",
        }}
        style={{
          transformStyle: "preserve-3d",
        }}
      />
    </div>
  )
}

export default Success