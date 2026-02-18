import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/my-applications/')({
    component: MyApplications,
})

function MyApplications() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold">My Applications</h1>
            <p className="mt-4">This page is currently being migrated.</p>
        </div>
    )
}
