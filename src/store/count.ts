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

type CountStore = {
	count: number;
	increase: () => void;
	decrease: () => void;
};

export const useCountStore = create<CountStore>(set => ({
	count: 0,
	increase: () => {
		console.log('%c:::::::::::::::::::: hello', 'color:#0bb; font-weight:700;', 'hello');
		set(store => ({
			count: store.count + 1,
		}));
	},
	decrease: () => {
		set(store => ({
			count: store.count - 1,
		}));
	},
}));
