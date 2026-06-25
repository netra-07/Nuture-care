"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/lib/axios-client";
import { ErrorHandler } from "@/lib/error-handler";
import { LocalStorage } from "@/lib/local-storage";
import { EyeClosedIcon, EyeIcon, Loader2Icon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function SignUp() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [lno, setlno] = useState("");
  const [password, setPassword] = useState("");
  const [loading,setLoading] = useState(false)
  const router = useRouter();

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await apiClient.post("/hospital/signup", {
        name,
        city,
        state,
        phone,
        email,
        password,
        licenseNumber: lno,
      });

      const loginResponse = await apiClient.post("/hospital/login", {
        email,
        password,
      });
      const { accessToken } = loginResponse.data.response.data;

      LocalStorage.set("accessToken", accessToken);
      router.push("/");
      toast("Sign up successfull", { position: "top-center" });
    } catch (error) {
      ErrorHandler(error);
    }finally{
      setLoading(false)
    }
  };
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className=" flex items-center justify-center px-4 border-white ring-foreground/10 bg-card text-card-foreground gap-4 overflow-hidden rounded-xl text-sm ring-1 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl group/card flex-col">
      <div className=" rounded-2xl shadow-md p-8 w-full max-w-md">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-white/50">
            Create your account
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill in the details below to register
          </p>
        </div>

        <div className="space-y-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-white/30">
              Full Name
            </Label>
            <Input
              className={"text-white"}
              id="name"
              name="name"
              type="text"
              placeholder="Someone"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* City + State */}
          <div className="flex gap-3">
            <div className="flex-1 space-y-1.5">
              <Label htmlFor="city" className="text-white/30">
                City
              </Label>
              <Input
                id="city"
                name="city"
                type="text"
                placeholder="Rajkot"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="flex-1 space-y-1.5">
              <Label htmlFor="state">State</Label>
              <Input
                className={"text-white"}
                id="state"
                name="state"
                type="text"
                placeholder="Gujarat"
                value={state}
                onChange={(e) => setState(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              className={"text-white"}
              id="phone"
              name="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              className={"text-white"}
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Licence No */}
          <div className="space-y-1.5">
            <Label htmlFor="licenceNo"> Licence No.</Label>
            <Input
              className={"text-white"}
              id="licenceNo"
              name="licenceNo"
              type="text"
              placeholder="LIC-XXXXXXXX"
              value={lno}
              onChange={(e) => setlno(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-white/30">
              Password
            </Label>
            <div className="relative ">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  placeholder="*******"
                  onChange={(e) => setPassword(e.target.value)}
                  className="select-none"
                />
                {showPassword ? (
                  <EyeIcon
                    className="absolute right-3 top-2 size-5 cursor-pointer"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <EyeClosedIcon
                    className="absolute right-3 top-2 size-5 cursor-pointer"
                    onClick={() => setShowPassword(true)}
                  />
                )}
              </div>
          </div>

          {/* Submit */}
          <Button
            onClick={handleSubmit}
            className="w-full bg-gray-900 hover:bg-gray-700 text-white rounded-lg"
          >
            {loading ? <Loader2Icon className="animate-spin size-5"/> : "Create Account"}
          </Button>
        </div>

        {/* Login link */}
        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <Link
            href="/hospital/login"
            className=" font-medium underline text-white"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
