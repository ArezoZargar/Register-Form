import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { registerSchema } from "../validations/registerSchema";

export default function RegisterForm() {
  const [registered, setRegistered] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: "onBlur"
  });

  function submitHandler(data) {
    console.log(data);

    setRegistered(true);

    reset();
  }

  return (
    <form
      className="register-form"
      onSubmit={handleSubmit(submitHandler)}
      noValidate
    >
      {registered && (
        <div className="success-box">
          Registration Successful!
        </div>
      )}

      <div className="input-group">
        <label>Full Name</label>

        <input
          type="text"
          placeholder="Arezo Zargar"
          {...register("fullName")}
        />

        <p className="error">
          {errors.fullName?.message}
        </p>
      </div>

      <div className="input-group">
        <label>Email</label>

        <input
          type="email"
          placeholder="arezo@gmail.com"
          {...register("email")}
        />

        <p className="error">
          {errors.email?.message}
        </p>
      </div>

      <div className="input-group">
        <label>Password</label>

        <input
          type="password"
          placeholder="********"
          {...register("password")}
        />

        <p className="error">
          {errors.password?.message}
        </p>
      </div>

      <div className="input-group">
        <label>Confirm Password</label>

        <input
          type="password"
          placeholder="********"
          {...register("confirmPassword")}
        />

        <p className="error">
          {errors.confirmPassword?.message}
        </p>
      </div>

      <div className="checkbox-area">
        <input
          type="checkbox"
          id="terms"
          {...register("terms")}
        />

        <label htmlFor="terms">
          I agree to Terms & Conditions
        </label>
      </div>

      <p className="error">
        {errors.terms?.message}
      </p>

      <button
        type="submit"
        disabled={isSubmitting}
      >
        Create Account
      </button>
    </form>
  );
}