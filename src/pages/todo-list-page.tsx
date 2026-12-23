/**
 * ═════════════════════════════════════════════════════════════
 * 📄 FILE     : todo-list-page.tsx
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
import { useTodosData } from '@/hooks/quries/use-todos.ts';
import TodoEditor from '@/components/todo/TodoEditor.tsx';
import TodoList from '@/components/todo/TodoList.tsx';

const TodoListPage = () => {
	/*const [todos, setTodos] = useState<Todo[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const fetchData = async () => {
		setLoading(true);
		try{
			const data = await fetchTodos();
		}catch (e){
			setError(e as Error);
		} finally {
			setLoading(false);
		}
	}
	useEffect(() => {
		(async () => fetchData())();
	}, [])

	*/

	const { data: todos, error, isLoading } = useTodosData();

	if (error) return <div>Error: {error.message}</div>;
	if (isLoading) return <div>Loading...</div>;

	return (
		<>
			<div className={'flex flex-col gap-5 p-5'}>
				<div className="text-2xl font-bold">TodoList</div>
				<TodoEditor />
				{todos?.map(todo => (
					<TodoList {...todo} key={todo.id} />
				))}
			</div>
		</>
	);
};

export default TodoListPage;
