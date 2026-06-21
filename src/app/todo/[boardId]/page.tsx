import { Suspense } from 'react'
import BoardDetailClient from './boardDetailClient'

export default async function BoardDetailPage({ params }: { params: Promise<{ boardId: string }> }) {
    const { boardId } = await params
    return (
        <Suspense>
            <BoardDetailClient boardId={Number(boardId)} />
        </Suspense>
    )
}