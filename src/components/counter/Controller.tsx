import { Button } from '@/components/ui/button.tsx';
import { useActions } from '@/store/count.ts';

/**
 * ═════════════════════════════════════════════════════════════
 * 📄 FILE     : Controller.ts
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
const Controller = () => {
	const { increase, decrease } = useActions();

	return (
		<>
			<div>
				<Button onClick={decrease}>-</Button>
				<Button onClick={increase}>+</Button>
			</div>
		</>
	);
};

export default Controller;
