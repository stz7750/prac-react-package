import { useCountStore } from '@/store/count.ts';
import { Button } from '@/components/ui/button.tsx';

const CounterPage = () => {
	const store = useCountStore();
	const { count, increase, decrease } = store;
	return (
		<>
			<div>CounterPage</div>
			<h1 className={'text-2xl font-bold'}>{count}</h1>
			<Button onClick={decrease}>-</Button>
			<Button onClick={increase}>+</Button>
		</>
	);
};

export default CounterPage;
