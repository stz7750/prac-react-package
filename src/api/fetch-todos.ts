import { BASE_URL } from '@/lib/constants.ts';
import type { Todo } from '@/types.ts';

/**
 * ═════════════════════════════════════════════════════════════
 * 📄 FILE     : fetch-todos.ts
 * 📁 PACKAGE  : prac-react-package-
 * 👤 AUTHOR   : stz
 * 🕒 CREATED  : 26. 12. 23.
 * ═════════════════════════════════════════════════════════════
 * ═════════════════════════════════════════════════════════════
 * 📝 DESCRIPTION
 *   -
 * ═════════════════════════════════════════════════════════════
 * ═════════════════════════════════════════════════════════════
 * 🔄 CHANGE LOG
 *   - DATE : 2026/12/23 | Author : stz | 최초 생성
 * ═════════════════════════════════════════════════════════════
 */
export async function fetchTodos() {
	const res = await fetch(`${BASE_URL}/todos`);
	if (!res.ok) throw new Error(`${res.statusText}`);
	const data: Todo[] = await res.json();
	return data;
}

async function writeTodo(path: string, method: string, body?: Partial<Todo>) {
	const res = await fetch(`${BASE_URL}/todos${path}`, {
		method,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
	if (!res.ok) throw new Error(`저장에 실패했어요. (${res.status})`);
}

export const createTodo = (content: string) => writeTodo('', 'POST', { content, isDone: false });
export const toggleTodo = (todo: Todo) => writeTodo(`/${todo.id}`, 'PATCH', { isDone: !todo.isDone });
export const deleteTodo = (id: string) => writeTodo(`/${id}`, 'DELETE');
