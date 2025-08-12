"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Film } from "lucide-react"

export default function BookItAuth() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - App Info */}
        <div className="text-center lg:text-left space-y-6">
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <div className="p-3 bg-green-600 rounded-xl">
              <Film className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-green-800">BookIt</h1>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-800">Your Movie Booking Platform</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Discover and book tickets for the latest movies at your favorite theaters. Simple, fast, and reliable
              movie booking experience.
            </p>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto">
          <Card className="shadow-lg border-0 bg-white">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-bold text-gray-800">
                {isLogin ? "Welcome Back" : "Create Account"}
              </CardTitle>
              <CardDescription className="text-gray-600">
                {isLogin ? "Sign in to your BookIt account" : "Join BookIt to start booking movies"}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form className="space-y-4">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      className="h-11 border-gray-200 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="username" className="text-gray-700">
                    Username
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    className="h-11 border-gray-200 focus:border-green-500 focus:ring-green-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-gray-700">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    className="h-11 border-gray-200 focus:border-green-500 focus:ring-green-500"
                    required
                  />
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="dob" className="text-gray-700">
                      Date of Birth
                    </Label>
                    <Input
                      id="dob"
                      type="date"
                      className="h-11 border-gray-200 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-medium mt-6"
                >
                  {isLogin ? "Sign In" : "Create Account"}
                </Button>
              </form>
            </CardContent>

            <CardFooter className="pt-0">
              <div className="w-full text-center text-sm text-gray-600">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <Button
                  variant="link"
                  className="pl-1 text-green-600 hover:text-green-700 font-medium"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? "Sign up" : "Sign in"}
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
