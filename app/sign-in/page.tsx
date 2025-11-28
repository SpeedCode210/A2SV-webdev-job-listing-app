"use client";

import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { redirect, useSearchParams } from "next/navigation";

type Inputs = {
  email: string,
  password: string
};

export default function SignIn() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>()

  const session = useSession();
  const searchParams = useSearchParams();

  if (session.status == "authenticated") redirect(searchParams.get("callbackUrl") || "/");

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    await signIn("credentials", { ...data, callbackUrl: searchParams.get("callbackUrl") || "/" });
  };

  if (isSubmitting) {
    return <div className="w-screen h-screen flex flex-col items-center justify-center min-h-max">
      <div className="w-8 h-8 border-4 mb-4 border-indigo-700 border-t-transparent rounded-full animate-spin"></div>
      <span>Logging in...</span>
    </div>
  }

  return (
    <div className="w-screen h-screen flex items-center justify-center min-h-max">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full m-6 sm:w-100">
        <h2 className="text-3xl font-black text-slate-900 text-center">Welcome Back,</h2>
        <div className="flex justify-between mt-6 mb-6">
          <div className="border-b w-30 border-gray-300"></div>
          <div className="border-b w-30 border-gray-300"></div>
        </div>
        <label className="font-medium text-slate-600 block mb-2" htmlFor="email">Email Address</label>
        <input className="p-3 border border-gray-200 placeholder-gray-400 block w-full rounded-md" placeholder="Enter email address" autoComplete="email" {...register('email', { required: "Please enter a valid email address.", pattern: { value: /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/, message: "Please enter a valid email address." } })} />
        <p className="text-red-700 text-sm">{errors.email && errors.email.message}</p>
        <label htmlFor="password" className="font-medium text-slate-600 block mb-2 mt-4">Password</label>
        <input className="p-3 border border-gray-200 placeholder-gray-400 block w-full rounded-md" placeholder="Enter password" autoComplete="new-password" type="password" {...register('password', { required: "Password must be at least 6 characters long.", minLength: { value: 6, message: "Password must be at least 6 characters long." } })} />
        <p className="text-red-700 text-sm">{errors.password && errors.password.message}</p>
        <input className="rounded-full p-3 mt-6 block w-full bg-indigo-900 text-white font-medium transition-all duration-300 hover:cursor-pointer hover:bg-indigo-700 active:bg-indigo-900" type="submit" value="Login" />
        <p className="text-red-700 text-sm text-center mt-2">{searchParams.get("error") && "Invalid credentials, please check your email and password."}</p>
        <p className="block mt-6 text-gray-500">Don&apos;t have an account ? <Link className="text-indigo-800 hover:text-indigo-700" href="/sign-up">Sign Up</Link></p>
      </form>
    </div>
  );
}
