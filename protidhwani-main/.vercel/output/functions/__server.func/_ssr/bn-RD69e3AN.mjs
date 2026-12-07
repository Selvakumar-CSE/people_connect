// node_modules/.nitro/vite/services/ssr/assets/bn-RD69e3AN.js
var TA_DIGITS = [
	"௦",
	"௧",
	"௨",
	"௩",
	"௪",
	"௫",
	"௬",
	"௭",
	"௮",
	"௯"
];
/** Renders a Latin number using Tamil numerals for the Tamil-first UI. */
function toBnNumber(value) {
	return String(value).replace(/\d/g, (d) => TA_DIGITS[Number(d)]);
}
export { toBnNumber as t };
