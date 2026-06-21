import { Suspense } from 'react'
import BoardClient from './boardClient'

export default function BoardPage() {
  return (
    <Suspense>
      <BoardClient />
    </Suspense>
  )
}