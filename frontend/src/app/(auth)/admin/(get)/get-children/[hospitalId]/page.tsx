import ChildList from "@/components/admin/child-card";

interface pageprops {
  params: Promise<{ hospitalId: string }>;
}

const Page = async ({ params }: pageprops) => {
  const { hospitalId } = await params;
  return (
    <div>
      <ChildList hospitalId={hospitalId} />
    </div>
  );
};

export default Page;
