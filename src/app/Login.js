"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"
import { addUser, removeUser } from "@/redux/bazarSlice"
import { toast } from "react-toastify"
import { LogOut, Mail, Lock } from "lucide-react"

const Login = () => {
  const router = useRouter()
  const dispatch = useDispatch()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const userInfo = useSelector((state) => state.bazar.userInfo)

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simple email/password validation
      if (!email || !password) {
        toast.error("Please fill in all fields", { position: "top-right" })
        setIsLoading(false)
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast.error("Please enter a valid email", { position: "top-right" })
        setIsLoading(false)
        return
      }

      // Mock login - in real app, you'd call your backend
      dispatch(
        addUser({
          id: Math.random().toString(36).substr(2, 9),
          name: email.split("@")[0],
          email: email,
          image: "https://via.placeholder.com/100",
        })
      )

      toast.success("Logged in successfully!", { position: "top-right" })
      setTimeout(() => {
        router.push("/")
      }, 1500)
    } catch (error) {
      console.error("Login error:", error)
      toast.error("Login failed. Please try again.", { position: "top-right" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = () => {
    dispatch(removeUser())
    toast.success("Signed out successfully", { position: "top-right" })
  }

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">ShareRent</h2>
          {!userInfo ? (
            <>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">Sign In</h3>
              <p className="text-gray-600">Access your rental account</p>
            </>
          ) : (
            <>
              <p className="text-gray-600 mb-4">Welcome, {userInfo.name}!</p>
            </>
          )}
        </div>

        {!userInfo ? (
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="you@example.com"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="••••••••"
                  disabled={isLoading}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 rounded-lg font-semibold transition-colors"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>

            <div className="text-center">
              <p className="text-gray-600">
                Don&apos;t have an account?{" "}
                <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                  Sign Up
                </a>
              </p>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-700">
                <span className="font-semibold">Email:</span> {userInfo.email}
              </p>
            </div>

            <button
              onClick={handleSignOut}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>

            <Link
              href="/"
              className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-colors"
            >
              Back to Home
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Login
        
