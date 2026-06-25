
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User, Calendar, Users, Building2 } from "lucide-react";

const fieldClass =
  "bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-lg focus-visible:ring-0 focus-visible:border-white/30 text-sm";

const labelClass = "text-[10px] tracking-[0.2em] uppercase text-white/40 font-light";

const sectionLabel = (text: string) => (
  <div className="flex items-center gap-3 mb-3">
    <span className="block w-4 h-px bg-white/20" />
    <span className="text-[10px] tracking-[0.25em] uppercase text-white/30 font-light">{text}</span>
  </div>
);

function IconInput({
  icon: Icon,
  name,
  type = "text",
  placeholder,
}: {
  icon: any;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <Icon size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
      <Input
        name={name}
        type={type}
        placeholder={placeholder}
        className={`pl-8 ${fieldClass}`}
      />
    </div>
  );
}

export default function AddChildForm() {
 
  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-6 h-[1.5px] bg-white/40" />
            <span className="text-[11px] tracking-[0.25em] uppercase text-white/40">New Record</span>
          </div>
          <h2 className="text-white font-bold text-3xl leading-tight">Add a child</h2>
          <p className="text-white/30 text-3xl font-bold">to the registry</p>
        </div>

        {/* Card */}
        <div className="relative bg-[#0a0a0a] border border-white/10 rounded-xl p-6 overflow-hidden">
          <span className="absolute top-1 right-4 text-[64px] font-bold text-white/5 select-none leading-none pointer-events-none">
            01
          </span>

          <form className="space-y-6">

            {/* ── Child Info ── */}
            {sectionLabel("Child Info")}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className={labelClass}>Full Name</Label>
                <IconInput icon={User} name="name" placeholder="Jane Doe" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className={labelClass}>Date of Birth</Label>
                  <IconInput icon={Calendar} name="dob" type="date" />
                </div>
                <div className="space-y-1.5">
                  <Label className={labelClass}>Gender</Label>
                  <Select name="gender">
                    <SelectTrigger className={`${fieldClass} w-full`}>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0f0f0f] border-white/10 text-white">
                      {["Male", "Female"].map((g) => (
                        <SelectItem
                          key={g}
                          value={g.toLowerCase()}
                          className="text-white/70 focus:bg-white/10 focus:text-white text-sm"
                        >
                          {g}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* ── References ── */}
            {sectionLabel("References")}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className={labelClass}>Parent ID</Label>
                <IconInput icon={Users} name="parentId" placeholder="uuid" />
              </div>
              <div className="space-y-1.5">
                <Label className={labelClass}>Hospital ID</Label>
                <IconInput icon={Building2} name="hospitalId" placeholder="uuid" />
              </div>
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* Submit */}
            <Button
              type="submit"
              className="w-full bg-white text-[#080808] hover:bg-white/90 rounded-lg text-sm font-semibold tracking-wide"
            >
              Add Child
            </Button>

          </form>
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