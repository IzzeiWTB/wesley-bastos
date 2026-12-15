import { PortfolioClient } from "@/components/PortfolioClient";
import { getGitHubTelemetry } from "@/lib/github";

export const revalidate = 3600;

export default async function HomePage() {
  const github = await getGitHubTelemetry();
  return <PortfolioClient github={github} />;
}
