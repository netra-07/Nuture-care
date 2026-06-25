"use client";
import { apiClient } from "@/lib/axios-client";
import { ErrorHandler } from "@/lib/error-handler";
import { LocalStorage } from "@/lib/local-storage";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "../ui/select";
import { Button } from "../ui/button";
import { ModeToggle } from "../mode-toggler";

const Navbar = () => {
  const router = useRouter();
  const handleLogout = async () => {
    const token = LocalStorage.get("accessToken");

    if (!token) {
      toast("You are not logged in");
      return;
    }

    try {
      await apiClient.post("/admin/logout");
      LocalStorage.delete("accessToken");
      toast("logged out", { position: "top-center" });
      router.push("/");
      // console.log(accessToken);
    } catch (error) {
      ErrorHandler(error);
    }
  };

  return (
    <nav className="absolute top-0 left-0 z-50 w-full border-b border-white/5 ">
      <div className="flex items-center justify-between w-full px-4 sm:px-8 lg:px-20 h-14 sm:h-16 relative">  
        {/* Logo */}
          <div
            className="flex items-center min-w-24 cursor-pointer"
            onClick={() => router.push("/")}
          >
            <Image
              src="/logo.png"
              alt="logo"
              width={0}
              height={0}
              sizes="(max-width: 640px) 50px, (max-width: 1024px) 500px, 104px"
              className="w-24 sm:w-20 lg:w-24 h-auto object-contain"
            />
          </div>
        {/* <div></div> */}

        {/* Nav Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Select>
            <SelectTrigger>Admin</SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem
                  onClick={() => router.push("/admin/login")}
                  className={"cursor-pointer"}
                >
                  login
                </SelectItem>
                <SelectItem
                  onClick={() => router.push("/admin/get-hospitals")}
                  className={"cursor-pointer"}
                >
                  Check Hospitals
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger>Hospital</SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem
                  onClick={() => router.push("/hospital/signup")}
                  className={"cursor-pointer"}
                >
                  signup
                </SelectItem>
                <SelectItem
                  onClick={() => router.push("/hospital/login")}
                  className={"cursor-pointer"}
                >
                  login
                </SelectItem>
                <SelectItem
                  onClick={() => router.push("/hospital/add-parent")}
                  className={"cursor-pointer"}
                >
                  Add Parent
                </SelectItem>
                <SelectItem
                  onClick={() => router.push("/hospital/add-child")}
                  className={"cursor-pointer"}
                >
                  Add child
                </SelectItem>
                <SelectItem
                  onClick={() => router.push("/hospital/add-appointments")}
                  className={"cursor-pointer"}
                >
                  Add Appointment{" "}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger>Parent</SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem
                  onClick={() => router.push("/parent/login")}
                  className={"cursor-pointer"}
                >
                  login
                </SelectItem>
                <SelectItem
                  onClick={() => router.push("/parent/check-appointments")}
                  className={"cursor-pointer"}
                >
                  History
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* Logout */}
        <div>
          <button
            className="
              px-3 sm:px-5 py-1.5
              text-[11px] sm:text-xs font-semibold tracking-widest uppercase
              text-white/70 hover:text-white
              bg-transparent hover:bg-white/10
              border border-white/20 hover:border-white/40
              rounded-lg transition-all duration-200 hover:-translate-y-px
            "
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
