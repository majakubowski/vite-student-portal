import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/my-tasks')({
    component: MyTasks,
})

function MyTasks() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold">My Tasks</h1>
            <p className="mt-4">This page is currently being migrated.</p>
        </div>
    )
}
