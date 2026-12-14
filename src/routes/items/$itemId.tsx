import { createFileRoute } from '@tanstack/react-router'
import { ItemDetailPage } from '../../pages/ItemDetailPage'

export const Route = createFileRoute('/items/$itemId')({
  component: ItemDetailPage,
})
