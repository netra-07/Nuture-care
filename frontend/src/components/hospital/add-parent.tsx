"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/lib/axios-client";
import { ErrorHandler } from "@/lib/error-handler";
import { User, Mail, Phone, Lock, EyeIcon, EyeClosedIcon, Loader2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function AddParentForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter()

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await apiClient.post("/hospital/add-parent", {
        name,
        phone,
        email,
        password,
      });

      toast("Parent added ", { position: "top-center" });
      router.push("/hospital/add-child")
    } catch (error) {
      ErrorHandler(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-6 h-[1.5px] bg-white/40" />
            <span className="text-[11px] tracking-[0.25em] uppercase text-white/40">
              New Record
            </span>
          </div>
          <h2 className="text-white font-bold text-3xl leading-tight">
            Add a parent
          </h2>
          <p className="text-white/30 text-3xl font-bold">to the registry</p>
        </div>

        {/* Card */}
        <div className="relative bg-[#0a0a0a] border border-white/10 rounded-xl p-6 overflow-hidden">
          {/* Ghost label */}
          <span className="absolute top-1 right-4 text-[64px] font-bold text-white/5 select-none leading-none pointer-events-none">
            01
          </span>

          <div className="space-y-5">
            {/* Name */}
            <div className="space-y-1.5">
              <Label className="text-[10px] tracking-[0.2em] uppercase text-white/40 font-light">
                Full Name
              </Label>
              <div className="relative">
                <User
                  size={12}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25"
                />
                <Input
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  className="pl-8 bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-lg focus-visible:ring-0 focus-visible:border-white/30 text-sm"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label className="text-[10px] tracking-[0.2em] uppercase text-white/40 font-light">
                Email
              </Label>
              <div className="relative">
                <Mail
                  size={12}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25"
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="pl-8 bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-lg focus-visible:ring-0 focus-visible:border-white/30 text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label className="text-[10px] tracking-[0.2em] uppercase text-white/40 font-light">
                Phone
              </Label>
              <div className="relative">
                <Phone
                  size={12}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25"
                />
                <Input
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="pl-8 bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-lg focus-visible:ring-0 focus-visible:border-white/30 text-sm"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label className="text-[10px] tracking-[0.2em] uppercase text-white/40 font-light">
                Password
              </Label>
              <div className="relative">
                <Lock
                  size={12}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25"
                />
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
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-white/8" />

            {/* Submit */}
            <Button
              onClick={handleSubmit}
              className="w-full bg-white text-[#080808] hover:bg-white/90 rounded-lg text-sm font-semibold tracking-wide"
            >
              {loading ? <Loader2Icon className="animate-spin size-5"/> : "Add Parent"}
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <p className="text-[11px] text-white/25 tracking-widest uppercase">
            Data encrypted · Stored securely
          </p>
          <span className="block w-6 h-[1.5px] bg-white/25" />
        </div>
      </div>
    </div>
  );
}
