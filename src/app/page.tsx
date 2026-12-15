import { PortfolioV3Client } from "@/components/PortfolioV3Client";
import { getGitHubTelemetry } from "@/lib/github";

export const revalidate = 3600;

export default async function HomePage() {
  const github = await getGitHubTelemetry();
  return <PortfolioV3Client github={github} />;
}
