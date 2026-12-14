import { createFileRoute } from '@tanstack/react-router'
import { DonePage } from '../pages/DonePage'

export const Route = createFileRoute('/done')({
  component: DonePage,
})
