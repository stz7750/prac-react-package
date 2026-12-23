import { Outlet, Route, Routes } from 'react-router';
import './App.css';
import IndexPage from '@/pages/index-page.tsx';
import SignIn from '@/pages/sign-in.tsx';
import SignUp from '@/pages/sign-up.tsx';
import CounterPage from '@/pages/counter-page.tsx';
import TodoListPage from '@/pages/todo-list-page.tsx';

const AuthLayout = () => {
	return (
		<>
			<header>Auth!!</header>
			<Outlet />
		</>
	);
};

function App() {
	return (
		<>
			<Routes>
				<Route path={'/'} element={<IndexPage />} />
				<Route path="/todos" element={<TodoListPage />} />
				<Route element={<AuthLayout />}>
					<Route path="/sign-in" element={<SignIn />} />
					<Route path={'/sign-up'} element={<SignUp />} />
					<Route path="/counter" element={<CounterPage />} />
				</Route>
			</Routes>
		</>
	);
}

export default App;
