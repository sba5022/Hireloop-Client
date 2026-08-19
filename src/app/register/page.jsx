"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, Input, Button } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import { authClient, signUp } from "@/lib/auth-client";
import { Description, Label, Radio, RadioGroup } from "@heroui/react";
export default function SignupPage() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    // Password validation
    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter.");
      setLoading(false);
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await signUp.email({
        name,
        email,
        password,
        role
      });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      console.log("Signup successful:", data);

      router.push("/login");

    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
      });
    } catch (err) {
      console.error(err);
      setError("Google signup failed.");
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
            Create Account
          </h1>

          <p className="text-zinc-400 mt-2">
            Join Digital Life Lessons
          </p>

        </div>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="space-y-5">

          <Input
            name="name"
            label="Name"
            placeholder="Enter your name"
            variant="bordered"
            isRequired
          />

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

          <div className="text-xs text-zinc-500 space-y-1">
            <p>Password must contain:</p>
            <p>• At least one uppercase letter</p>
            <p>• At least one lowercase letter</p>
            <p>• At least 6 characters</p>
          </div>
 <div className="flex flex-col gap-4">

            <RadioGroup  defaultValue="Seeker" name="plan-orientation"
            onChange={(value) => setRole(value)}
            orientation="horizontal">
              <Radio value="job">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  Job
                </Radio.Content>
                <Description>For side projects</Description>
              </Radio>
              <Radio selected value="Seeker">
                <Radio.Content>
                  <Radio.Control >
                    <Radio.Indicator />
                  </Radio.Control>
                  Seeker
                </Radio.Content>
                <Description>Advanced reporting</Description>
              </Radio>

            </RadioGroup>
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
            Create Account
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
          onPress={handleGoogleSignup}
        >
          Continue with Google
        </Button>

        {/* Login */}
        <p className="text-center text-zinc-400 mt-6 text-sm">

          Already have an account?{" "}

          <Link
            href="/login"
            className="text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            Login
          </Link>

        </p>

      </Card>

    </div>
  );
}