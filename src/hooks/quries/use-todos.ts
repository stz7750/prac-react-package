/**
 * ═════════════════════════════════════════════════════════════
 * 📄 FILE     : use-todos.ts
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
import { useQuery } from '@tanstack/react-query';
import { fetchTodos } from '@/api/fetch-todos.ts';

export const useTodosData = () => {
	return useQuery({
		queryFn: fetchTodos,
		queryKey: ['todos'],
		retry: 2,
	});
};
