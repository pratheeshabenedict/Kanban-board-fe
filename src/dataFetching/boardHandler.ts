'use server'

import { dataProvider } from './dataProvider'
import { cookies } from 'next/headers'

type IBoard = {
    id?: number
    name: string
    description?: string | null
    userId: number
}

export async function getBoards() {
    const nextCookies = await cookies()
    const userId = nextCookies.get('userId')?.value
    return dataProvider.getList<IBoard>('board', { userId: userId ? Number(userId) : undefined })
}

export async function getBoard(id: number) {
    return dataProvider.get<IBoard>('board', id.toString())
}

export async function createBoard(name: string, description?: string) {
    const nextCookies = await cookies()
    const userId = nextCookies.get('userId')?.value
    return dataProvider.create<Partial<IBoard>>('board', { name, description, userId: userId ? Number(userId) : undefined })
}

export async function deleteBoard(id: number) {
    return dataProvider.delete('board', id.toString())
}