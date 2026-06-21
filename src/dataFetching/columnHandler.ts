'use server'

import { dataProvider } from './dataProvider'

type IColumn = {
    id?: number
    name: string
    position: number
    boardId: number
}

export async function getColumns(boardId: number) {
    return dataProvider.getList<IColumn>('column', { boardId })
}

export async function createColumn(name: string, boardId: number, position: number) {
    return dataProvider.create<Partial<IColumn>>('column', { name, boardId, position })
}

export async function deleteColumn(id: number) {
    return dataProvider.delete('column', id.toString())
}