import { Dashboard } from "@/components/dashboard"

export default async function Home() {
  // This will be protected by middleware in production
  return <Dashboard />
}
