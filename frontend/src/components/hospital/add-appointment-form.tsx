
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

import {
  Activity,
  Scale,
  Ruler,
  Brain,
  ClipboardList,
  Hash,
  User,
  Building2,
} from "lucide-react";

const NUTRITION_OPTIONS = [
  { value: "normal", label: "Normal" },
  { value: "underweight", label: "Underweight" },
  { value: "overweight", label: "Overweight" },
  { value: "obese", label: "Obese" },
  { value: "severelyUnderweight", label: "Severely Underweight" },
];

const RISK_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "moderate", label: "Moderate" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

const sectionLabel = (text: string) => (
  <div className="flex items-center gap-3 mb-3">
    <span className="block w-4 h-[1px] bg-white/20" />
    <span className="text-[10px] tracking-[0.25em] uppercase text-white/30 font-light">{text}</span>
  </div>
);

const fieldClass =
  "bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-lg focus-visible:ring-0 focus-visible:border-white/30 text-sm";

const labelClass = "text-[10px] tracking-[0.2em] uppercase text-white/40 font-light";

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

function BoolToggle({ name, label }: { name: string; label: string }) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-[11px] text-white/50 tracking-wide">{label}</span>
      <Switch name={name} className="data-[state=checked]:bg-white/40 data-[state=unchecked]:bg-white/10" />
    </div>
  );
}

export default function AddAppointmentForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    console.log(data);
  };

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-6 h-[1.5px] bg-white/40" />
            <span className="text-[11px] tracking-[0.25em] uppercase text-white/40">New Record</span>
          </div>
          <h2 className="text-white font-bold text-3xl leading-tight">Add appointment</h2>
          <p className="text-white/30 text-3xl font-bold">for a child visit</p>
        </div>

        {/* Card */}
        <div className="relative bg-[#0a0a0a] border border-white/10 rounded-xl p-6 overflow-hidden">
          <span className="absolute top-1 right-4 text-[64px] font-bold text-white/5 select-none leading-none pointer-events-none">
            01
          </span>

          <form className="space-y-6">

            {/* ── References ── */}
            {sectionLabel("References")}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className={labelClass}>Visit No.</Label>
                <IconInput icon={Hash} name="visitNumber" type="number" placeholder="01" />
              </div>
              <div className="space-y-1.5">
                <Label className={labelClass}>Child ID</Label>
                <IconInput icon={User} name="childId" placeholder="uuid" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className={labelClass}>Hospital ID</Label>
              <IconInput icon={Building2} name="hospitalId" placeholder="uuid" />
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* ── Vitals ── */}
            {sectionLabel("Vitals")}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className={labelClass}>Weight (kg)</Label>
                <IconInput icon={Scale} name="weight" type="number" placeholder="12" />
              </div>
              <div className="space-y-1.5">
                <Label className={labelClass}>Height (cm)</Label>
                <IconInput icon={Ruler} name="height" type="number" placeholder="85" />
              </div>
              <div className="space-y-1.5">
                <Label className={labelClass}>Head Circ. (cm)</Label>
                <IconInput icon={Brain} name="headCircumference" type="number" placeholder="47" />
              </div>
              <div className="space-y-1.5">
                <Label className={labelClass}>BMI</Label>
                <IconInput icon={Activity} name="bmi" type="number" placeholder="17" />
              </div>
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* ── Nutrition & Risk ── */}
            {sectionLabel("Assessment")}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className={labelClass}>Nutrition Status</Label>
                <Select name="nutritionStatus">
                  <SelectTrigger className={`${fieldClass} w-full`}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0f0f0f] border-white/10 text-white">
                    {NUTRITION_OPTIONS.map((o) => (
                      <SelectItem
                        key={o.value}
                        value={o.value}
                        className="text-white/70 focus:bg-white/10 focus:text-white text-sm"
                      >
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className={labelClass}>Health Risk Level</Label>
                <Select name="healthRiskLevel">
                  <SelectTrigger className={`${fieldClass} w-full`}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0f0f0f] border-white/10 text-white">
                    {RISK_OPTIONS.map((o) => (
                      <SelectItem
                        key={o.value}
                        value={o.value}
                        className="text-white/70 focus:bg-white/10 focus:text-white text-sm"
                      >
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* ── Development Milestones ── */}
            {sectionLabel("Development Milestones")}
            <div className="grid grid-cols-2 gap-x-6">
              <BoolToggle name="canSit" label="Can Sit" />
              <BoolToggle name="canWalk" label="Can Walk" />
              <BoolToggle name="canSpeakWords" label="Can Speak Words" />
              <BoolToggle name="respondToSound" label="Responds to Sound" />
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* ── Health Flags ── */}
            {sectionLabel("Health Flags")}
            <div className="space-y-0.5">
              <BoolToggle name="recentFever" label="Recent Fever" />
              <BoolToggle name="frequentInfections" label="Frequent Infections" />
              <BoolToggle name="hospitalizedRecently" label="Hospitalized Recently" />
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* ── Notes ── */}
            {sectionLabel("Notes")}
            <div className="space-y-1.5">
              <Label className={labelClass}>
                <ClipboardList size={10} className="inline mr-1.5 text-white/25" />
                Clinical Notes
              </Label>
              <Textarea
                name="notes"
                placeholder="Enter any observations or recommendations..."
                rows={3}
                className={`${fieldClass} resize-none`}
              />
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* Submit */}
            <Button
              type="submit"
              className="w-full bg-white text-[#080808] hover:bg-white/90 rounded-lg text-sm font-semibold tracking-wide"
            >
              Save Appointment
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