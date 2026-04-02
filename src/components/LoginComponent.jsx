"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { loginAction } from "@/action/auth.action";
import { useRouter } from "next/navigation";

const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

const LoginComponents = () => {
    const [submitError, setSubmitError] = useState("");
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data) => {
        setSubmitError("");
        const res = await loginAction(data);
        if (res?.ok === false) {
            setSubmitError(res.message || "Invalid email or password");
            return res;
        }
        alert("Login successful");
        router.push("/products");
        return res;
    };

    return (
        <div>
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                        Welcome back
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Please enter your details to sign in
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
                    {submitError && (
                        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                            {submitError}
                        </p>
                    )}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Email Address
                            </label>
                            <input
                                {...register("email")}
                                type="email"
                                placeholder="you@example.com"
                                className={`mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 caret-indigo-600 shadow-sm outline-none transition-all ${errors.email
                                    ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                                    : "border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                    }`}
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <input
                                {...register("password")}
                                type="password"
                                placeholder="Enter your password"
                                className={`mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 caret-indigo-600 shadow-sm outline-none transition-all ${errors.password
                                    ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                                    : "border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                    }`}
                            />
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-400"
                    >
                        {isSubmitting ? "Logging in..." : "Log In"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginComponents;
