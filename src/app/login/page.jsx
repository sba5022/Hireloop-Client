"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, Input, Button } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {

  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const form = e.target;

    const email = form.email.value;
    const password = form.password.value;

    try {

      const { data, error } =
        await authClient.signIn.email({
          email,
          password,
        });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      console.log("Login successful:", data);

      router.push("/");

    } catch (err) {

      console.error(err);

      setError(
        "Unable to login. Please check your email and password."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {

    try {

      await authClient.signIn.social({
        provider: "google",
      });

    } catch (err) {

      console.error(err);

      setError("Google login failed.");

    }
  };

  return (

    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <Card className="w-full max-w-md bg-zinc-950 border border-zinc-800 p-6 shadow-2xl">

        {/* Header */}

        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-600 flex items-center justify-center">

            <span className="text-2xl font-bold text-white">
              DL
            </span>

          </div>

          <h1 className="text-3xl font-bold text-white mt-5">
            Welcome Back
          </h1>

          <p className="text-zinc-400 mt-2">
            Login to Digital Life Lessons
          </p>

        </div>


        {/* Login Form */}

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <Input
            name="email"
            type="email"
            label="Email"
            placeholder="Enter your email"
            variant="bordered"
            isRequired
          />

          <Input
            name="password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            variant="bordered"
            isRequired
          />

          <div className="flex justify-end">

            <Link
              href="/forgot-password"
              className="text-sm text-indigo-400 hover:text-indigo-300"
            >
              Forgot password?
            </Link>

          </div>


          {error && (

            <div className="bg-red-950 border border-red-800 rounded-lg p-3">

              <p className="text-red-400 text-sm">
                {error}
              </p>

            </div>

          )}


          <Button
            type="submit"
            color="primary"
            className="w-full"
            isLoading={loading}
          >
            Login
          </Button>

        </form>


        {/* Divider */}

        <div className="flex items-center gap-3 my-6">

          <div className="flex-1 border-t border-zinc-800" />

          <span className="text-zinc-500 text-sm">
            OR
          </span>

          <div className="flex-1 border-t border-zinc-800" />

        </div>


        {/* Google */}

        <Button
          variant="bordered"
          className="w-full text-white"
          startContent={<FcGoogle size={22} />}
          onPress={handleGoogleLogin}
        >
          Continue with Google
        </Button>


        {/* Signup */}

        <p className="text-center text-zinc-400 mt-6 text-sm">

          Don't have an account?{" "}

          <Link
            href="/signup"
            className="text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            Create Account
          </Link>

        </p>

      </Card>

    </div>
  );
}
