import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/my-enquiries')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/my-enquiries"!</div>
}
