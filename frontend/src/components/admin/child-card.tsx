"use client";
import { Card } from "@/components/ui/card";
import { apiClient } from "@/lib/axios-client";
import { ErrorHandler } from "@/lib/error-handler";
import { AxiosResponse } from "axios";
import { Calendar, Loader2Icon, Mars, User, Users, Venus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface ChildCardProps {
  name: string;
  parentName: string;
  dob: string;
  gender: "Male" | "Female";
  index: number;
  id: string;
}

export function ChildCard({
  name,
  parentName,
  dob,
  gender,
  index,
  id,
}: ChildCardProps) {
  const padded = String(index + 1).padStart(2, "0");
  const router = useRouter();

  return (
    <Card
      className="relative overflow-hidden bg-[#0a0a0a] border border-white/10 rounded-xl p-4 group hover:border-white/25 transition-all duration-300 cursor-pointer"
      onClick={() => router.push(`/admin/get-appointments/${id}`)}
    >
      {/* Ghost number */}
      <span className="absolute top-1 right-3 text-[48px] font-bold text-white/5 select-none leading-none pointer-events-none">
        {padded}
      </span>

      {/* Top dash + index */}
      <div className="flex items-center gap-2 mb-3">
        <span className="block w-4 h-[1.5px] bg-white/40" />
        <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-light">
          {padded}
        </span>
      </div>

      {/* Child Name */}
      <div className="flex items-start gap-2 mb-3">
        <User className="text-white/30 mt-0.5 shrink-0" size={13} />
        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-white/30 mb-0.5">
            Child
          </p>
          <h3 className="text-white font-bold text-lg leading-tight tracking-tight">
            {name}
          </h3>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/8 mb-3" />

      {/* Info rows */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Users size={11} className="text-white/30 shrink-0" />
          <span className="text-[13px] text-white/60 tracking-wide">
            {parentName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar size={11} className="text-white/30 shrink-0" />
          <span className="text-[13px] text-white/60 tracking-wide">{dob}</span>
        </div>

        <div className="flex items-center gap-2">
          {gender === "Female" ? (
            <Venus size={11} className="text-white/30 shrink-0" />
          ) : (
            <Mars size={11} className="text-white/30 shrink-0" />
          )}
          <span className="text-[13px] text-white/60 tracking-wide">
            {gender}
          </span>
        </div>
      </div>

      {/* Bottom accent line on hover */}
      <div className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-white/40 group-hover:w-full transition-all duration-500" />
    </Card>
  );
}

interface pageProps {
  hospitalId: string;
}

export default function ChildList({ hospitalId }: pageProps) {
  const router = useRouter();
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        await apiClient.post("/admin/check-admin");
      } catch (error) {
        ErrorHandler(error);
        router.push("/admin/login");
      }
    };

    const getChildren = async () => {
      try {
        const response: AxiosResponse = await apiClient.get(
          `/admin/get-all-children/${hospitalId}`,
        );
        setChildren(response.data.response.data);
      } catch (error) {
        ErrorHandler(error);
      }
    };

    checkAdmin();
    getChildren();
  }, []);

  const [children, setChildren] = useState<ChildCardProps[]>([]);
  if (children.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2Icon className="animate-spin size-20" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] px-8 py-16 mt-10">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-6 h-[1.5px] bg-white/40" />
          <span className="text-[11px] tracking-[0.25em] uppercase text-white/40">
            Registered Children
          </span>
        </div>
        <h2 className="text-white font-bold text-4xl leading-tight">
          Children monitored
        </h2>
        <p className="text-white/30 text-4xl font-bold">under our care</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {children &&
          children.map((child, index) => (
            <ChildCard key={index} {...child} index={index} />
          ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
        <p className="text-[11px] text-white/25 tracking-widest uppercase">
          Updated quarterly · Data as of 2025
        </p>
        <span className="block w-6 h-[1.5px] bg-white/25" />
      </div>
    </div>
  );
}
