import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/my-appointments/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/my-appointments/"!</div>
}
