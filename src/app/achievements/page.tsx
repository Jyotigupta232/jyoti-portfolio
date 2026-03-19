import { AchievementsSection } from "@/components/AchievementsSection"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/Button"

export default function AchievementsPage() {
    return (
        <div className="pt-20">
            <div className="container mx-auto px-6 mb-8">
                <Button variant="ghost" asChild className="mb-8">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                </Button>
            </div>
            <AchievementsSection />
        </div>
    )
}
