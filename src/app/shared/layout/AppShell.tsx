import { ReactNode } from 'react'
import TopNav from '../components/TopNav'

export default function AppShell({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Header */}
            <TopNav />
            {/* Layout */}
            <div>{children}</div>
        </div>
    )
}
