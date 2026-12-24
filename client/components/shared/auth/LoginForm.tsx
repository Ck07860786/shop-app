"use client";
import { useState } from "react"
import {useForm} from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/app/schemas/auth.schema"
import { loginUser } from "@/app/services/auth.service"
import {z} from 'zod'
import { useRouter } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/app/hooks/useAuth";

type LoginValues = z.infer <typeof loginSchema>



export default function LoginForm() {
    const {refreshUser} = useAuth() 
    const router = useRouter();
    const [serverError, setServerError] = useState("")

    const {register,
        handleSubmit,
        formState:{errors,isSubmitting}
    } =useForm<LoginValues>({
        resolver:zodResolver(loginSchema)
    });

const onSubmit = async (values:LoginValues)=>{
    try {
        setServerError('')
        await loginUser(values);
        const loggedInUser = await refreshUser();
        router.replace(loggedInUser.business ? '/dashboard' : '/dashboard/setup');
    } catch (error:unknown) {
        setServerError(
            error instanceof Error
            ? error.message
            :"Login Failed"
        )
    }
}
   
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
     
      <div className="space-y-2">
        <Label className="text-sm font-medium text-slate-700">Email</Label>
        <Input 
          {...register("email")}
          type="email"
          placeholder="you@example.com"
          className="h-10"
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium text-slate-700">Password</Label>
          <Link
            href="/forgot-password"
            className="text-xs text-teal-600 hover:text-teal-700"
          >
            Forgot password?
          </Link>
        </div>
        <Input
          {...register('password')}
          type="password"
          placeholder="Enter your password"
          className="h-10"
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {serverError}
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="!h-10 w-full bg-teal-600 text-white hover:bg-teal-700"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          "Sign In"
        )}
      </Button>
    </form>
  )
}
