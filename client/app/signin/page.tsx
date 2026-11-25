import LoginForm from '@/components/shared/auth/LoginForm'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'

export default function SignInPage() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100">
            <ShoppingBag className="h-6 w-6 text-teal-600" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Sign in to your ShopFlow account
          </p>
        </div>

     
        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <LoginForm />
        </div>

        <p className="text-center text-sm text-slate-500">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-medium text-teal-600 hover:text-teal-700">
            Create one
          </Link>
        </p>
      </div>
    </main>
  )
}
