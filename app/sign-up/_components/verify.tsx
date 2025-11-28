"use client";

import { FormEvent, useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { SignUpCredentials, SignUpToServer, VerifyEmailInServer } from "../_lib/signup-api";
import { signIn } from "next-auth/react";

type Inputs = {
  digits: string[]
};

function SendCodeComponent({ expirationTime, onClick }: { expirationTime: Date, onClick: () => Promise<void> }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date(Date.now()));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const mins = (new Date(expirationTime.getTime() - time.getTime())).getMinutes();
  const secs = (new Date(expirationTime.getTime() - time.getTime())).getSeconds();

  return (
    <p className="block mt-6 mb-12 text-gray-500 text-center">
      You can request to{" "}
      <button
        type="button"
        disabled={expirationTime > time}
        onClick={onClick}
        className="text-indigo-800 hover:text-indigo-600 hover:cursor-pointer disabled:text-indigo-500 disabled:cursor-auto"
      >
        Resend code
      </button>{" "}
      {expirationTime > time ? "in " + mins.toString().padStart(2, '0') + ":" + secs.toString().padStart(2, '0') : ''}
    </p>
  );
}

export default function VerifyEmail({ formData, startTime }: { formData: SignUpCredentials, startTime: Date }) {
  const {
    register,
    handleSubmit,
    formState: { isValid },
    setFocus,
    setValue,
  } = useForm<Inputs>({
    mode: "onChange",
    defaultValues: {
      digits: ["", "", "", ""]
    }
  });

  const [error, setError] = useState<string | null>(null);
  const [lastCodeSent, setLastCodeSent] = useState(startTime);

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const res = await VerifyEmailInServer(formData.email, data.digits.join(''));

    switch (res) {
      case "Invalid Otp":
        setError("Invalid OTP, please retry.");
        break;
      case "Network Error":
        setError("Server Error, please retry.");
        break;
      case "Otp Expired":
        setError("Expired OTP, please retry.");
        break;
      case "No OTP requested with the given email":
        setError("Server Error, please retry.");
        break;
      case "Success":
        signIn("credentials", { ...formData, callbackUrl: "/" });
        break;
    }
    for (let i = 0; i < 4; i++) setValue(`digits.${i}`, "");
  }

  const handleInput = (e: FormEvent<HTMLInputElement>, index: number) => {
    const val = e.currentTarget.value;

    if (/[\d]/.test(val)) {
      if (index < 3) {
        setFocus(`digits.${index + 1}`);
      }
    } else {
      setValue(`digits.${index}`, "");
    }
  };


  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !e.currentTarget.value && index > 0) {
      setFocus(`digits.${index - 1}`);
    }
  };

  const handleResend = async () => {
    setLastCodeSent(new Date(Date.now()));
    await SignUpToServer(formData);
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center min-h-max">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full m-6 sm:w-100">
        <h2 className="text-3xl font-black text-slate-900 text-center">Verify Email</h2>

        <p className="text-gray-500 my-8">We&apos;ve sent a verification code to the email address you provided. To complete the verification process, please enter the code here.</p>
        <div className="flex justify-between">
          <input
            onKeyDown={(e)=> handleKeyDown(e, 0)}
            onInput={(e) => handleInput(e, 0)}
            className="p-3 text-center text-4xl border-2 text-violet-900 bg-violet-50 border-violet-300 placeholder-purple-100 block w-20 rounded-xl"
            placeholder="0" maxLength={1}
            {...register('digits.0', { required: true, pattern: /^[\d]$/ })}
          />

          <input
            onKeyDown={(e)=> handleKeyDown(e, 1)}
            onInput={(e) => handleInput(e, 1)}
            className="p-3 text-center text-4xl border-2 text-violet-900 bg-violet-50 border-violet-300 placeholder-purple-100 block w-20 rounded-xl"
            placeholder="0" maxLength={1}
            {...register('digits.1', { required: true, pattern: /^[\d]$/ })}
          />

          <input
            onKeyDown={(e)=> handleKeyDown(e, 2)}
            onInput={(e) => handleInput(e, 2)}
            className="p-3 text-center text-4xl border-2 text-violet-900 bg-violet-50 border-violet-300 placeholder-purple-100 block w-20 rounded-xl"
            placeholder="0" maxLength={1}
            {...register('digits.2', { required: true, pattern: /^[\d]$/ })}
          />

          <input
            onKeyDown={(e)=> handleKeyDown(e, 3)}
            onInput={(e) => handleInput(e, 3)}
            className="p-3 text-center text-4xl border-2 text-violet-900 bg-violet-50 border-violet-300 placeholder-purple-100 block w-20 rounded-xl"
            placeholder="0" maxLength={1}
            {...register('digits.3', { required: true, pattern: /^[\d]$/ })}
          />

        </div>
        <p className="text-red-700 text-sm text-center mt-1">{error != null && error}</p>

        <SendCodeComponent onClick={handleResend} expirationTime={new Date(lastCodeSent.getTime() + 5 * 60 * 1000)}></SendCodeComponent>

        <input disabled={!isValid} className="rounded-full p-3 mt-6 block w-full bg-indigo-900 text-white font-medium transition-all duration-300 hover:cursor-pointer hover:bg-indigo-700 active:bg-indigo-900 disabled:bg-indigo-400" type="submit" value="Continue" />

      </form>
    </div>
  );
}