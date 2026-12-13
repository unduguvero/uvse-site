import { redirect } from "next/navigation";

export default async function EnquiryAliasPage({ searchParams }: { searchParams: Promise<{ community?: string }> }) {
  const { community } = await searchParams;
  const selectedCommunity = ["undugu-kawangware", "undugu-imara", "not-sure"].includes(community ?? "") ? community : undefined;
  redirect(selectedCommunity ? `/contact?community=${encodeURIComponent(selectedCommunity)}` : "/contact");
}
