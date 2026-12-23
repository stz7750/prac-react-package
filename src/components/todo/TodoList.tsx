import { Trash2 } from 'lucide-react';
import { deleteTodo, toggleTodo } from '@/api/fetch-todos';
import { Button } from '@/components/ui/button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Todo } from '@/types';

export default function TodoList(todo: Todo) {
	const queryClient = useQueryClient();
	const refreshTodos = () => queryClient.invalidateQueries({ queryKey: ['todos'] });
	const toggle = useMutation({ mutationFn: toggleTodo, onSuccess: refreshTodos });
	const remove = useMutation({ mutationFn: deleteTodo, onSuccess: refreshTodos });
	const pending = toggle.isPending || remove.isPending;
	const error = toggle.error ?? remove.error;

	return (
		<>
			<div className="flex items-center gap-3 py-3">
				<label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
					<input
						type="checkbox"
						className="size-5 shrink-0 accent-indigo-600"
						checked={todo.isDone}
						disabled={pending}
						onChange={() => toggle.mutate(todo)}
					/>
					<span className={`wrap-anywhere ${todo.isDone ? 'text-slate-400 line-through' : ''}`}>
						{todo.content}
					</span>
				</label>
				<Button
					variant="ghost"
					size="icon"
					className="text-slate-400 hover:text-red-600"
					aria-label={`${todo.content} 삭제`}
					disabled={pending}
					onClick={() => remove.mutate(todo.id)}
				>
					<Trash2 />
				</Button>
			</div>
			{error && <p role="alert" className="text-sm text-red-600">{error.message}</p>}
		</>
	);
}
