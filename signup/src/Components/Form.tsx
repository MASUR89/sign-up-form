import { useForm } from "react-hook-form";
import "./Form.css";
import ErrorIcon from "../assets/images/error.svg";

type FormData = {
  name: string;
  surname: string;
  email: string;
  password: string;
};

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <div className="main">
      <div className="container">
        {/* LEFT SIDE */}
        <div className="left">
          <div className="lup">Learn to code by watching others</div>
          <div className="ldown">
            See how experienced developers solve problems in real-time.
            Watching scripted tutorials is great, but understanding how
            developers think is invaluable.
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <div className="rup">
            Try it free 7 days <span>then $20/mo. thereafter</span>
          </div>

          <div className="rdown">
            <form className="forma" onSubmit={handleSubmit(onSubmit)}>
              {/* FIRST NAME */}
                <div style={{ position: "relative", width: "100%" }}>
                    <input
                        type="text"
                        placeholder="First name"
                        className={errors.name ? "input-error" : ""}
                        {...register("name", {
                        required: "First name cannot be empty",
                        minLength: {
                            value: 2,
                            message: "Must be at least 2 characters",
                        },
                        })}
                    />

                    {errors.name && (
                        <img
                        src={ErrorIcon}
                        alt="error"
                        style={{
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

              {/* LAST NAME */}
              <div style={{ position: "relative", width: "100%", marginTop: "16px" }}>
                <input
                    type="text"
                    placeholder="Last name"
                    className={errors.surname ? "input-error" : ""}
                    {...register("surname", {
                    required: "Last name cannot be empty",
                    })}
                />
                {errors.surname && (
                    <img
                    src={ErrorIcon}
                    alt="error"
                    style={{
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

              {/* EMAIL */}
            <div style={{ position: "relative", width: "100%", marginTop: "16px" }}>
            <input
                type="email"
                placeholder="Email"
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
                <img
                src={ErrorIcon}
                alt="error"
                style={{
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

            {/* PASSWORD */}
            <div style={{ position: "relative", width: "100%", marginTop: "16px" }}>
            <input
                type="password"
                placeholder="Password"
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
                <img
                src={ErrorIcon}
                alt="error"
                style={{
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
                By clicking the button, you are agreeing to <br className="mobile-br" /> our
                <span className="red">Terms and Services</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form;
