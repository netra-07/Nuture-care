import AppointmentList from "@/components/admin/appointment-card";

interface pageprops {
  params: Promise<{ childId: string }>;
}

const Page = async ({ params }: pageprops) => {
  const { childId } = await params;
  return (
    <div>
      <AppointmentList childId={childId} forCase="admin"/>
    </div>
  );
};

export default Page;
