import { createFileRoute } from '@tanstack/react-router'
import { PageLogin } from '../pages/page-login/page-login.tsx'

export const Route = createFileRoute('/login')({ component: PageLogin })
