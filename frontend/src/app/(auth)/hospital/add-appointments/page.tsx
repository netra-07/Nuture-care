import AddAppointmentForm from "@/components/hospital/add-appointment-form"

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <AddAppointmentForm />
      </div>
    </div>
  )
}
