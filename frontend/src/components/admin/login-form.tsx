"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { apiClient } from "@/lib/axios-client";
import { ErrorHandler } from "@/lib/error-handler";
import { LocalStorage } from "@/lib/local-storage";
import { cn } from "@/lib/utils";
import { AxiosResponse } from "axios";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { EyeClosedIcon, EyeIcon, Loader2Icon } from "lucide-react";
import Link from "next/link";

interface pageProps {
  forPage: "admin" | "hospital" | "parent";
}

export function LoginForm({ forPage }: pageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handlelogin = async () => {
    if (forPage === "admin") {
      if (!username || !password) {
        toast("Enter username and pass", { position: "top-center" });
        return;
      }

      setLoading(true);
      try {
        const response: AxiosResponse = await apiClient.post("/admin/login", {
          username: username.trim(),
          password: password.trim(),
        });

        const { accessToken } = response.data.response.data;

        LocalStorage.set("accessToken", accessToken);

        toast("Admin logged in", { position: "top-center" });
        router.push("/");

        // console.log(accessToken);
      } catch (error) {
        ErrorHandler(error);
      } finally {
        setLoading(false);
      }
    } else if (forPage === "parent") {
      if (!email || !password) {
        toast("Enter email and pass", { position: "top-center" });
        return;
      }

      setLoading(true);
      try {
        const response: AxiosResponse = await apiClient.post("/parent/login", {
          email: email.trim(),
          password: password.trim(),
        });

        const { accessToken } = response.data.response.data;

        LocalStorage.set("accessToken", accessToken);

        toast("Parent logged in", { position: "top-center" });
        router.push("/");

        // console.log(accessToken);
      } catch (error) {
        ErrorHandler(error);
      } finally {
        setLoading(false);
      }
    } else {
      if (!email || !password) {
        toast("Enter email and pass", { position: "top-center" });
        return;
      }

      setLoading(true);
      try {
        const response: AxiosResponse = await apiClient.post(
          "/hospital/login",
          {
            email: email.trim(),
            password: password.trim(),
          },
        );

        const { accessToken } = response.data.response.data;

        LocalStorage.set("accessToken", accessToken);

        toast("Logged in from hospital !!", { position: "top-center" });
        router.push("/");

        // console.log(accessToken);
      } catch (error) {
        ErrorHandler(error);
      } finally {
        setLoading(false);
      }
    }
  };
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="username" className="text-white/30">
                {" "}
                {forPage === "admin" ? "Username" : "Email"}{" "}
              </FieldLabel>
              <Input
                id="username"
                type="text"
                placeholder="someone"
                required
                value={forPage === "admin" ? username : email}
                onChange={(e) => {
                  if (forPage === "admin") {
                    setUsername(e.target.value);
                  } else {
                    setEmail(e.target.value);
                  }
                }}
              />
            </Field>
            <Field>
              <div className="flex items-center">
                <FieldLabel htmlFor="password" className="text-white/30">
                  Password
                </FieldLabel>
              </div>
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
            </Field>
            <Field>
              <Button
                onClick={handlelogin}
                variant={"secondary"}
                className="bg-white/70 text-black"
              >
                {loading ? (
                  <Loader2Icon className="animate-spin size-5" />
                ) : (
                  "Login"
                )}
              </Button>
              {forPage === "hospital" && (
                <FieldDescription className="text-center">
                  Don&apos;t have an account?{" "}
                  <Link href={"/hospital/signup"}>Sign up</Link>
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  );
}
