import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/my-applications')({
    component: MyApplicationsLayout,
})

function MyApplicationsLayout() {
    return <Outlet />
}
