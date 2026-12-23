/**
 * ═════════════════════════════════════════════════════════════
 * 📄 FILE     : count.ts
 * 📁 PACKAGE  : prac-react-package
 * 👤 AUTHOR   : stz
 * 🕒 CREATED  : 26. 12. 22.
 * ═════════════════════════════════════════════════════════════
 * ═════════════════════════════════════════════════════════════
 * 📝 DESCRIPTION
 *   -
 * ═════════════════════════════════════════════════════════════
 * ═════════════════════════════════════════════════════════════
 * 🔄 CHANGE LOG
 *   - DATE : 2026/12/22 | Author : stz | 최초 생성
 * ═════════════════════════════════════════════════════════════
 */
import { create } from 'zustand';
import { combine, subscribeWithSelector, persist, createJSONStorage, devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export const useCountStore = create(
	devtools(
		persist(
			subscribeWithSelector(
				immer(
					combine({ count: 0 }, set => ({
						actions: {
							increase: () => {
								set(state => {
									state.count += 1;
								});
							},
							decrease: () => {
								set(state => ({
									count: state.count - 1,
								}));
							},
						},
					}))
				)
			),
			{
				name: 'countStore',
				partialize: state => ({ count: state.count }),
				// 이전에 저장된 actions: {}가 현재 액션 함수를 덮어쓰지 않도록 한다.
				merge: (saved, current) => {
					if (saved && typeof saved === 'object' && 'count' in saved && typeof saved.count === 'number') {
						return { ...current, count: saved.count };
					}
					return current;
				},
				//storage: createJSONStorage(() => sessionStorage),
			}
		)
	)
);
/*
useCountStore.subscribe(
	store => store.count,
	(count, prev) => {
		//LISTENER
		console.log('%c:::::::::::::::::::: count', 'color:#0bb; font-weight:700;', count, prev);

		const store = useCountStore.getState();
		//useCountStore.setState((state)=> {});
	}
);
*/

export const useCount = () => {
	const count = useCountStore(state => state.count);
	return count;
};

export const useActions = () => {
	const { increase, decrease } = useCountStore(state => state.actions);
	return { increase, decrease };
};
