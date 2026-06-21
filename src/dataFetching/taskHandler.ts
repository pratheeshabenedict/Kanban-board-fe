'use server'

import { dataProvider } from './dataProvider'
import { authFetch } from '@/utils/authFetch'
import { API_URL } from './api.config'

type ITask = {
    id?: number
    title: string
    description?: string | null
    position: number
    columnId: number
}

export async function getTasks(columnId: number) {
    return dataProvider.getList<ITask>('task', { columnId })
}

export async function createTask(title: string, columnId: number, position: number, description?: string) {
    return dataProvider.create<Partial<ITask>>('task', { title, columnId, position, description })
}

export async function moveTask(taskId: number, columnId: number) {
    return authFetch(`${API_URL}/task/${taskId}/move`, {
        method: 'PATCH',
        body: JSON.stringify({ columnId })
    }).then((res) => res.json())
}

export async function reorderTask(taskId: number, position: number) {
    return authFetch(`${API_URL}/task/${taskId}/reorder`, {
        method: 'PATCH',
        body: JSON.stringify({ position })
    }).then((res) => res.json())
}

export async function deleteTask(id: number) {
    return dataProvider.delete('task', id.toString())
}