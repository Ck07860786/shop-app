"use client";
import { useState } from "react"
import {useForm} from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "@/app/schemas/auth.schema"
import { registerUser } from "@/app/services/auth.service"
import {z} from 'zod'
import { useRouter } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

type RegisterValues = z.infer <typeof registerSchema>

export default function SignUpForm() {
    const router = useRouter();
    const [serverError, setServerError] = useState("")

    const {register,
        handleSubmit,
        formState:{errors,isSubmitting}
    } =useForm<RegisterValues>({
        resolver:zodResolver(registerSchema)
    });

const onSubmit = async (values:RegisterValues)=>{
    try {
        setServerError('')
        await registerUser({
        name: values.name,
        email: values.email,
        password: values.password,
        });
         router.push("/signin")
    } catch (error:unknown) {
        setServerError(
            error instanceof Error
            ? error.message
            :"SignUp Failed"
        )
    }
}
   
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label className="text-sm font-medium text-slate-700">Name</Label>
        <Input 
          {...register("name")}
          type="text"
          placeholder="Enter your name"
          className="h-10"
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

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
        <Label className="text-sm font-medium text-slate-700">Password</Label>
        <Input
          {...register('password')}
          type="password"
          placeholder="Create a password"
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
            Creating account...
          </>
        ) : (
          "Create Account"
        )}
      </Button>
    </form>
  )
}
