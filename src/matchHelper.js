import matchSelector from "@11ty/posthtml-match-selector";

// Keeps the selector leniency of `posthtml-match-helper` v2 to avoid a breaking change in v3.
const OPTIONS = {
	throwOnInvalid: false,
	emptyMatchesAll: true,
	allowUnescapedNames: true,
};

export default function matchHelper(selector) {
	return matchSelector(selector, OPTIONS);
}
