import { Outlet, Route, Routes } from 'react-router';
import './App.css';
import IndexPage from '@/pages/index-page.tsx';
import SignIn from '@/pages/sign-in.tsx';
import SignUp from '@/pages/sign-up.tsx';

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
				<Route element={<AuthLayout />}>
					<Route path="/sign-in" element={<SignIn />} />
					<Route path={'/sign-up'} element={<SignUp />} />
				</Route>
			</Routes>
		</>
	);
}

export default App;
