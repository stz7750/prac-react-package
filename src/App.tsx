import './App.css';

function App() {
	return (
		<>
			{/* .1 타이포그래피 */}
			<div className="text-xs text-red-500">text-xs</div>
			<div className={'text-sm text-[#ff2f]'}>text-sm</div>
			<div className={'text-lg text-[rgb(200,10,100)]'}>text-lg</div>
			<div className={'text-xl font-bold'}>text-xl</div>
			<div className={'text-2xl font-extrabold'}>text-2xl</div>
			<div className="text-[13px] font-black">text-13px</div>

			{/*바탕 색상*/}
			<div className="w-20 bg-blue-500">box</div>
			<div className="w-[20px] bg-red-500">box</div>

			{/*사이즈*/}
			<div className="h-20 w-full bg-blue-500">box</div>

			{/*여백*/}
			<div className="m-5 h-50 w-50 bg-red-400 px-5 py-5">
				<div className="h-full w-full bg-blue-400"></div>
			</div>

			{/*보더*/}
			<div className="border-2">board</div>
			<div className="m-5 border-x">board</div>
			<div className="m-5 border-y">board</div>
			<div className="m-5 rounded-lg border-r border-l border-red-500">board</div>

			{/*flex Container*/}
			<div className="flex items-start justify-center">
				<div className="h-10 w-10 border">1</div>
				<div className="h-20 w-10 border">2</div>
				<div className="h-30 w-10 border">3</div>
				<div className="h-40 w-10 border">4</div>
			</div>
			<div className="flex flex-row">
				<div className="h-10 w-10 border">1</div>
				<div className="h-20 w-10 border">2</div>
				<div className="h-30 w-10 flex-1 border">3</div>
				<div className="h-40 w-10 border">4</div>
			</div>
		</>
	);
}

export default App;
