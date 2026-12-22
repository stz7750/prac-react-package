/**
 * ═════════════════════════════════════════════════════════════
 * 📄 FILE     : count.ts
 * 📁 PACKAGE  : prac-react-package-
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
import { combine } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export const useCountStore = create(
	immer(
		combine({ count: 0 }, (set, get) => ({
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
);

export const useCount = () => {
	const count = useCountStore(state => state.count);
	return count;
};

export const useActions = () => {
	const { increase, decrease } = useCountStore(state => state.actions);
	return { increase, decrease };
};
