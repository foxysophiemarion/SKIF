// Подключение функционала "Чертоги Фрилансера"
import { isMobile, FLS } from "@js/common/functions.js";

// Подключение из node_modules
import tippy from 'tippy.js';

// Подключение стилей из src/scss/libs
import "./tippy.scss";
// Подключение стилей из node_modules
//import 'tippy.js/dist/tippy.css';

// Запускаем и добавляем в объект модулей
document.addEventListener('DOMContentLoaded', () => {
	const elements = document.querySelectorAll('[data-fls-tippy-content]');
	if (elements.length) {
		tippy(elements, {
			content: el => el.getAttribute('data-fls-tippy-content'),
			placement: el => {
				const placement = el.getAttribute('data-tippy-placement');
				return ['top', 'bottom', 'left', 'right'].includes(placement) ? placement : 'top';
			}
		});
	}
});