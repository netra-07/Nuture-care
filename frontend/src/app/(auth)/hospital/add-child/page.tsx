import { LoginForm } from "@/components/admin/login-form"
import AddChildForm from "@/components/hospital/add-child"

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <AddChildForm />
      </div>
    </div>
  )
}