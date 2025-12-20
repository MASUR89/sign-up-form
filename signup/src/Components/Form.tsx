import { useForm } from "react-hook-form";
import { useState } from "react";
import "./Form.css";
import ErrorIcon from "../assets/images/error.svg";
import BgIcon from "../assets/images/bground.svg";
import Success from "./Success";
import {motion} from 'framer-motion';

type FormData = {
  name: string;
  surname: string;
  email: string;
  password: string;
};

const Form = () => {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    setIsSuccess(true); 
  };

  if (isSuccess) {
    return <Success />; 
  }

  return (
    <div className="main"
    style={{
        backgroundImage: `url(${BgIcon})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",    
        backgroundPosition: "center",
    }}
    >
      <div className="container">
        {/* L */}
        <motion.div  className="left"
          initial={{
            scale: 0,
            rotate: 0,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            rotate: -360,
            opacity: 1,
          }}
          transition={{
            delay: 1,
            duration: 1.2,
            ease: "easeOut",
          }}
        >
          <div className="lup">Learn to code by watching others</div>
          <div className="ldown">
            See how experienced developers solve problems in real-time.
            Watching scripted tutorials is great, but understanding how
            developers think is invaluable.
          </div>
        </motion.div>

        {/* R */}
        <motion.div className="right"
          initial={{
            scale: 0,
            rotate: 0,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            rotate: 360,
            opacity: 1,
          }}
          transition={{
            delay: .6,
            duration: 1.2,
            ease: "easeOut",
          }}
        >
          <div className="rup">
            Try it free 7 days <span>then $20/mo. thereafter</span>
          </div>

          <div className="rdown">
            <form className="forma" onSubmit={handleSubmit(onSubmit)}>

                <div style={{ position: "relative", width: "100%" }}>
                    <input type="text" placeholder="First name"
                        className={errors.name ? "input-error" : ""}
                        {...register("name", {
                        required: "First name cannot be empty",
                        })}
                    />

                    {errors.name && (
                        <img src={ErrorIcon} alt="error" style={{
                            position: "absolute",
                            right: "16px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: "20px",
                            height: "20px",
                            pointerEvents: "none",
                        }}
                        />
                    )}
                </div>
                {errors.name && (<p className="error-text">{errors.name.message}</p>)}

              <div style={{ position: "relative", width: "100%", marginTop: "16px" }}>
                <input type="text" placeholder="Last name"
                    className={errors.surname ? "input-error" : ""}
                    {...register("surname", {
                    required: "Last name cannot be empty",
                    })}
                />
                {errors.surname && (
                    <img src={ErrorIcon} alt="error" style={{
                        position: "absolute",
                        right: "16px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: "20px",
                        height: "20px",
                        pointerEvents: "none",
                    }}
                    />
                )}
            </div>
            {errors.surname && <p className="error-text">{errors.surname.message}</p>}

            <div style={{ position: "relative", width: "100%", marginTop: "16px" }}>
            <input type="email" placeholder="Email"
                className={errors.email ? "input-error" : ""}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Looks like this is not an email",
                  },
                })}
            />
            {errors.email && (
                <img src={ErrorIcon} alt="error" style={{
                    position: "absolute",
                    right: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "20px",
                    height: "20px",
                    pointerEvents: "none",
                }}
                />
            )}
            </div>
            {errors.email && <p className="error-text">{errors.email.message}</p>}

            <div style={{ position: "relative", width: "100%", marginTop: "16px" }}>
            <input type="password" placeholder="Password"
                className={errors.password ? "input-error" : ""}
                {...register("password", {
                required: "Password cannot be empty",
                minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                },
                })}
            />
            {errors.password && (
                <img src={ErrorIcon} alt="error" style={{
                    position: "absolute",
                    right: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "20px",
                    height: "20px",
                    pointerEvents: "none",
                }}
                />
            )}
            </div>
            {errors.password && <p className="error-text">{errors.password.message}</p>}

              <button type="submit">CLAIM YOUR FREE TRIAL</button>

              <div className="text">
                By clicking the button, you are agreeing to <br className="mobile-br" /> our{" "}
                <span className="red">Terms and Services</span>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Form;