import { useState } from 'react';
import { Plus } from 'lucide-react';
import { createTodo } from '@/api/fetch-todos';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function TodoEditor() {
	const [content, setContent] = useState('');
	const queryClient = useQueryClient();
	const create = useMutation({
		mutationFn: createTodo,
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
	});

	return (
		<form
			onSubmit={event => {
				event.preventDefault();
				if (!content.trim() || create.isPending) return;
				create.mutate(content.trim(), { onSuccess: () => setContent('') });
			}}
		>
			<div className="flex gap-2">
				<Input
					className="h-11 bg-white px-4"
					aria-label="새 할 일"
					placeholder="새 할 일을 입력하세요"
					value={content}
					readOnly={create.isPending}
					onChange={event => setContent(event.target.value)}
				/>
				<Button type="submit" className="h-11 bg-indigo-600 px-4 hover:bg-indigo-700" disabled={!content.trim() || create.isPending}>
					<Plus /> 추가
				</Button>
			</div>
			{create.error && <p role="alert" className="mt-2 text-sm text-red-600">{create.error.message}</p>}
		</form>
	);
}
