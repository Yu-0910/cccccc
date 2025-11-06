import { NpbDashboard } from "@/components/dashboard/npb-dashboard"
import { sampleDashboardData } from "@/data/npb-dashboard-sample"

export default function HomePage() {
  return <NpbDashboard data={sampleDashboardData} />
}

