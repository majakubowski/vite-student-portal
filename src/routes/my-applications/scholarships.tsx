import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/my-applications/scholarships')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/my-applications/scholarships"!</div>;
}
