"use client";

import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { SignUpCredentials, SignUpToServer } from "./_lib/signup-api";
import { useContext, useState } from "react";
import VerifyEmail from "./_components/verify";

type Inputs = {
  email: string,
  password: string,
  confirmPassword: string,
  name: string
};

export default function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger
  } = useForm<Inputs>()

  const [failed, setFailed] = useState<string[]>([]);
  const [formData, setFormData] = useState<null | SignUpCredentials>(null);
  const [startTime, setStartTime] = useState<Date>(new Date());

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const params : SignUpCredentials = {...data, role : "user"};
    const signedIn = await SignUpToServer(params);
    if(signedIn){
      setFormData(params);
      // eslint-disable-next-line react-hooks/purity
      setStartTime(new Date(Date.now()));
    }else{  
      setFailed([...failed, data.email]);
      trigger();
    }
  };

  if(formData){
    return (<VerifyEmail formData={formData} startTime={startTime}></VerifyEmail>);
  }

  return (
    <div className="w-screen h-screen flex items-center justify-center min-h-max">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full m-6 sm:w-100">
        <h2 className="text-3xl font-black text-slate-900 text-center">Sign Up Today!</h2>
        {/* <Link href="/" className="font-bold  text-indigo-800 p-3 border border-purple-200 placeholder-gray-400 block w-full rounded-md text-center mt-3 hover:bg-indigo-700 hover:text-white transition-all duration-300">
          <svg className="inline mr-2" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.1712 8.36788H17.5V8.33329H9.99999V11.6666H14.7096C14.0225 13.607 12.1762 15 9.99999 15C7.23874 15 4.99999 12.7612 4.99999 9.99996C4.99999 7.23871 7.23874 4.99996 9.99999 4.99996C11.2746 4.99996 12.4342 5.48079 13.3171 6.26621L15.6742 3.90913C14.1858 2.52204 12.195 1.66663 9.99999 1.66663C5.39791 1.66663 1.66666 5.39788 1.66666 9.99996C1.66666 14.602 5.39791 18.3333 9.99999 18.3333C14.6021 18.3333 18.3333 14.602 18.3333 9.99996C18.3333 9.44121 18.2758 8.89579 18.1712 8.36788Z" fill="#FFC107" />
            <path d="M2.62749 6.12121L5.3654 8.12913C6.10624 6.29496 7.9004 4.99996 9.99999 4.99996C11.2746 4.99996 12.4342 5.48079 13.3171 6.26621L15.6742 3.90913C14.1858 2.52204 12.195 1.66663 9.99999 1.66663C6.79915 1.66663 4.02332 3.47371 2.62749 6.12121Z" fill="#FF3D00" />
            <path d="M10 18.3333C12.1525 18.3333 14.1083 17.5095 15.5871 16.17L13.0079 13.9875C12.1432 14.6451 11.0865 15.0008 10 15C7.83251 15 5.99209 13.6179 5.29876 11.6891L2.58126 13.7829C3.96043 16.4816 6.76126 18.3333 10 18.3333Z" fill="#4CAF50" />
            <path d="M18.1713 8.36796H17.5V8.33337H10V11.6667H14.7096C14.3809 12.5902 13.7889 13.3972 13.0067 13.988L13.0079 13.9871L15.5871 16.1696C15.4046 16.3355 18.3333 14.1667 18.3333 10C18.3333 9.44129 18.2758 8.89587 18.1713 8.36796Z" fill="#1976D2" />
          </svg>
          <span>Sign Up With Google</span>
        </Link> */}
        <div className="flex items-center w-full my-6">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-4 text-gray-400"></span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        <label className="font-medium text-slate-600 block mb-2" htmlFor="name">Full Name</label>
        <input className="p-3 border border-gray-200 placeholder-gray-400 block w-full rounded-md" placeholder="Enter your full name" {...register('name', { required: "Please enter your name." })} />
        <p className="text-red-700 text-sm">{errors.name && errors.name.message}</p>

        <label className="font-medium text-slate-600 block mb-2 mt-4" htmlFor="email">Email Address</label>
        <input className="p-3 border border-gray-200 placeholder-gray-400 block w-full rounded-md" placeholder="Enter email address" {...register('email', { required: "Please enter a valid email address.", pattern: { value: /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/, message: "Please enter a valid email address." }, validate: (data)=>{ if(failed.includes(data)) return "This email is already used by another user"; return true;} })} />
        <p className="text-red-700 text-sm">{errors.email && errors.email.message}</p>

        <label htmlFor="password" className="font-medium text-slate-600 block mb-2 mt-4">Password</label>
        <input className="p-3 border border-gray-200 placeholder-gray-400 block w-full rounded-md" placeholder="Enter password" autoComplete="new-password" type="password" {...register('password', { required: "Password must be at least 6 characters long.", minLength: { value: 6, message: "Password must be at least 6 characters long." } })} />
        <p className="text-red-700 text-sm">{errors.password && errors.password.message}</p>

        <label htmlFor="password" className="font-medium text-slate-600 block mb-2 mt-4">Confirm Password</label>
        <input className="p-3 border border-gray-200 placeholder-gray-400 block w-full rounded-md" placeholder="Enter password" autoComplete="new-password" type="password" {...register('confirmPassword', { validate: { checkMatch: (confirmPassword, { password }) => { return (confirmPassword == password) || "Passwords must match."; } } })} />
        <p className="text-red-700 text-sm">{errors.confirmPassword && errors.confirmPassword.message}</p>


        <input className="rounded-full p-3 mt-6 block w-full bg-indigo-900 text-white font-medium transition-all duration-300 hover:cursor-pointer hover:bg-indigo-700 active:bg-indigo-900" type="submit" value="Continue" />

        <p className="block mt-6 text-gray-500">Already have an account ? <Link className="text-indigo-800 hover:text-indigo-700" href="/sign-in">Login</Link></p>
        <p className="block mt-6 text-gray-500 text-sm">
          By clicking &apos;Continue&apos;, you acknowledge that you have read and accepted our Terms of Service and Privacy Policy.
        </p>
      </form>
    </div>
  );
}