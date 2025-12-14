import BgIcon from '../assets/images/bground.svg';
import RegisterImg from '../assets/images/register.png';

const Success = () => {
  return (
    <div
      className="w-screen h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${BgIcon})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <img src={RegisterImg} alt="Register" className="w-1/2 max-w-sm" />
    </div>
  )
}

export default Success