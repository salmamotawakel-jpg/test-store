
import { SignInButton } from '@clerk/nextjs';
import React from 'react'

const SignIn = () => {
  return <SignInButton mode="modal">
    <button className="h-5 w-5  text-sm font-semibold  hover:text-darkColor text-lightColor hover:cursor-pointer  hoverEffect">
    Login
    </button>
  </SignInButton>;
};

export default SignIn