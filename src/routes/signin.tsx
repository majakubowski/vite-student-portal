import { createFileRoute } from '@tanstack/react-router'
import PageTemplate from "../components/PageTemplate";

export const Route = createFileRoute('/signin')({
    component: SignIn,
})

function SignIn() {
    return (
        <PageTemplate
            title="Sign In"
            description="Access your student portal to manage your applications and view your tasks. If you haven't created an account yet, you'll be prompted to register during your first application."
        />
    )
}
