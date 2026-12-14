import { createFileRoute } from '@tanstack/react-router'
import { NextPage } from '../pages/NextPage'

export const Route = createFileRoute('/next')({
  component: NextPage,
})
