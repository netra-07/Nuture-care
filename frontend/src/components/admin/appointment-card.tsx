"use client";
import { Card } from "@/components/ui/card";
import { apiClient } from "@/lib/axios-client";
import { ErrorHandler } from "@/lib/error-handler";
import {
  Activity,
  Scale,
  Ruler,
  Brain,
  ClipboardList,
  CheckCircle2,
  XCircle,
  Calendar,
  Loader2Icon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type NutritionStatus =
  | "normal"
  | "underweight"
  | "overweight"
  | "obese"
  | "severelyUnderweight";
type HealthRiskLevel = "low" | "moderate" | "high" | "critical";

interface AppointmentCardProps {
  index: number;
  visitNumber: number;
  weight: number;
  height: number;
  headCircumference: number;
  bmi: number;
  nutritionStatus: NutritionStatus;
  canSit: boolean;
  canWalk: boolean;
  canSpeakWords: boolean;
  respondToSound: boolean;
  recentFever: boolean;
  frequentInfections: boolean;
  hospitalizedRecently: boolean;
  healthRiskLevel: HealthRiskLevel;
  notes: string;
  createdAt?: Date | string;
}

const nutritionColors: Record<NutritionStatus, string> = {
  normal: "bg-white/10 text-white/70",
  underweight: "bg-yellow-900/40 text-yellow-400/80",
  overweight: "bg-orange-900/40 text-orange-400/80",
  obese: "bg-red-900/40 text-red-400/80",
  severelyUnderweight: "bg-red-950/60 text-red-300/80",
};

const riskColors: Record<HealthRiskLevel, string> = {
  low: "bg-white/10 text-white/60",
  moderate: "bg-yellow-900/40 text-yellow-400/80",
  high: "bg-orange-900/40 text-orange-400/80",
  critical: "bg-red-900/50 text-red-400",
};

const riskDot: Record<HealthRiskLevel, string> = {
  low: "bg-white/40",
  moderate: "bg-yellow-400",
  high: "bg-orange-400",
  critical: "bg-red-400",
};

function BoolRow({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1.5">
        <Icon size={10} className="text-white/25 shrink-0" />
        <span className="text-[12px] tracking-[0.12em] uppercase text-white/40">
          {label}
        </span>
      </div>
      {value ? (
        <CheckCircle2 size={12} className="text-white/50" />
      ) : (
        <XCircle size={12} className="text-white/15" />
      )}
    </div>
  );
}

export function AppointmentCard({
  index,
  visitNumber,
  weight,
  height,
  headCircumference,
  bmi,
  nutritionStatus,
  canSit,
  canWalk,
  canSpeakWords,
  respondToSound,
  recentFever,
  frequentInfections,
  hospitalizedRecently,
  healthRiskLevel,
  notes,
  createdAt,
}: AppointmentCardProps) {
  const padded = String(index + 1).padStart(2, "0");
  const date = createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <Card className="relative overflow-hidden bg-[#0a0a0a] border border-white/10 rounded-xl p-4 group hover:border-white/25 transition-all duration-300">
      {/* Ghost number */}
      <span className="absolute top-1 right-3 text-[48px] font-bold text-white/5 select-none leading-none pointer-events-none">
        {padded}
      </span>

      {/* Top row: dash + visit number + risk badge */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="block w-4 h-[1.5px] bg-white/40" />
          <span className="text-[15px] tracking-[0.2em] text-white/40 uppercase font-light">
            Visit {String(visitNumber).padStart(2, "0")}
          </span>
        </div>
        <div
          className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] tracking-widest uppercase font-medium ${riskColors[healthRiskLevel]}`}
        >
          <span
            className={`w-3 h-3 rounded-full ${riskDot[healthRiskLevel]}`}
          />
          {healthRiskLevel}
        </div>
      </div>

      {/* Vitals row */}
      <div className="flex items-start gap-2 mb-3">
        <Activity className="text-white/30 mt-0.5 shrink-0" size={13} />
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/90 mb-1">
            Vitals
          </p>
          <div className="flex flex-wrap gap-x-3 gap-y-0.5">
            <span className="text-[13px] text-white/60 flex items-center gap-1">
              <Scale size={9} className="text-white/25" /> {weight} kg
            </span>
            <span className="text-[13px] text-white/60 flex items-center gap-1">
              <Ruler size={9} className="text-white/25" /> {height} cm
            </span>
            <span className="text-[13px] text-white/60 flex items-center gap-1">
              <Brain size={9} className="text-white/25" /> HC{" "}
              {headCircumference} cm
            </span>
            <span className="text-[13px] text-white/60">BMI {bmi}</span>
          </div>
        </div>
      </div>

      {/* Nutrition badge */}
      <div className="mb-3">
        <span
          className={`inline-block px-2 py-0.5 rounded-full text-[10px] tracking-widest uppercase font-medium ${nutritionColors[nutritionStatus]}`}
        >
          {nutritionStatus.replace(/([A-Z])/g, " $1").trim()}
        </span>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/8 mb-3" />

      {/* Development milestones */}
      <div className="mb-3">
        <p className="text-[11px] tracking-[0.2em] uppercase text-white/90 mb-1.5">
          Development
        </p>
        <div className="grid grid-cols-2 gap-y-1.5 gap-x-2">
          <BoolRow icon={Activity} label="Sit" value={canSit} />
          <BoolRow icon={Activity} label="Walk" value={canWalk} />
          <BoolRow icon={Activity} label="Speak" value={canSpeakWords} />
          <BoolRow icon={Activity} label="Sound" value={respondToSound} />
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/8 mb-3" />

      {/* Health flags */}
      <div className="mb-3">
        <p className="text-[11px] tracking-[0.2em] uppercase text-white/90 mb-1.5">
          Health Flags
        </p>
        <div className="grid grid-cols-1 gap-y-1.5">
          <BoolRow icon={Activity} label="Recent Fever" value={recentFever} />
          <BoolRow
            icon={Activity}
            label="Frequent Infections"
            value={frequentInfections}
          />
          <BoolRow
            icon={Activity}
            label="Hospitalized Recently"
            value={hospitalizedRecently}
          />
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <>
          <div className="w-full h-px bg-white/8 mb-3" />
          <div className="flex items-start gap-2">
            <ClipboardList
              size={11}
              className="text-white/25 mt-0.5 shrink-0"
            />
            <p className="text-[13px] text-white/90 leading-relaxed line-clamp-2">
              {notes}
            </p>
          </div>
        </>
      )}

      {/* Date footer */}
      {date && (
        <div className="flex items-center gap-1.5 mt-3">
          <Calendar size={10} className="text-white/20" />
          <span className="text-[10px] text-white/20 tracking-wide">
            {date}
          </span>
        </div>
      )}

      {/* Bottom accent line on hover */}
      <div className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-white/40 group-hover:w-full transition-all duration-500" />
    </Card>
  );
}

// ── Usage example ──────────────────────────────────────────────

interface pageProps {
  childId: string;
  forCase: "admin" | "parent";
}

export default function AppointmentList({ childId, forCase }: pageProps) {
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

    const getAppointments = async () => {
      try {
        const response = await apiClient.get(
          `/admin/get-appointments/${childId}`,
        );
        console.log(response.data.response.data);

        setAppointments(response.data.response.data);
      } catch (error) {
        ErrorHandler(error);
      }
    };
    const getAppointmentsParent = async () => {
      try {
        const response = await apiClient.get(`/parent/get-appointments`);
        console.log(response.data.response.data);

        setAppointments(response.data.response.data);
      } catch (error) {
        ErrorHandler(error);
      }
    };

    if(forCase === "admin"){
        checkAdmin();
    }

    if (forCase === "parent") {
      getAppointmentsParent();
    } else if (forCase === "admin") {
      getAppointments();
    }
  }, []);

  const [appointments, setAppointments] = useState<AppointmentCardProps[]>([]);

  if (appointments.length === 0) {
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
            Visit Records
          </span>
        </div>
        <h2 className="text-white font-bold text-4xl leading-tight">
          Appointment history
        </h2>
        <p className="text-white/30 text-4xl font-bold">tracked every visit</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {appointments &&
          appointments.map((appt, index) => (
            <AppointmentCard key={index} {...appt} index={index} />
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
