import { useEffect as e, useId as t, useRef as n, useState as r } from "react";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/accordion/Accordion.jsx
function s({ accordionData: e }) {
	let [t, n] = r(null);
	function s(e) {
		n(t === e ? null : e);
	}
	return /* @__PURE__ */ a(i, { children: e.map((e) => /* @__PURE__ */ o("div", {
		className: "mb-3",
		children: [/* @__PURE__ */ o("div", {
			onClick: () => s(e.id),
			className: `${t === e.id ? "bg-primary-soft text-primary-hover border-l-4 border-l-primary shadow-md" : "bg-surface text-heading hover:bg-page shadow-sm"} relative z-10 w-full flex justify-between items-center border border-border rounded-2xl px-5 py-3 font-semibold cursor-pointer transition-all duration-300`,
			children: [/* @__PURE__ */ a("span", { children: e.title }), /* @__PURE__ */ a("span", {
				className: "text-primary",
				children: t === e.id ? "−" : "+"
			})]
		}), t === e.id && /* @__PURE__ */ a("div", {
			className: "-mt-4 border border-border bg-page rounded-b-2xl px-5 pb-5 pt-9 text-body shadow-sm",
			children: e.content
		})]
	}, e.id)) });
}
//#endregion
//#region src/components/bento-card/BentoCard.jsx
var c = ({ title: e, subtitle: t, children: n, className: r = "", onClick: i }) => /* @__PURE__ */ o("div", {
	onClick: i,
	className: `relative overflow-hidden rounded-card border border-border border-l-4 border-l-primary bg-surface p-6 transition-all duration-300 hover:border-border-strong hover:border-l-primary hover:shadow-xl shadow-md ${i ? "cursor-pointer group" : ""} ${r}`,
	children: [(e || t) && /* @__PURE__ */ o("div", {
		className: "mb-4",
		children: [e && /* @__PURE__ */ a("h3", {
			className: "text-lg font-bold text-heading tracking-tight",
			children: e
		}), t && /* @__PURE__ */ a("p", {
			className: "text-sm text-muted mt-0.5",
			children: t
		})]
	}), /* @__PURE__ */ a("div", {
		className: "text-body",
		children: n
	})]
});
//#endregion
//#region src/components/button/Button.jsx
function l({ children: e, variant: t = "primary", size: n = "md", shape: r = "pill", type: i = "button", disabled: s = !1, loading: c = !1, fullWidth: l = !1, leftIcon: u = null, rightIcon: d = null, onClick: f, className: p = "", ...m }) {
	let h = {
		sm: "px-4 py-2 text-xs gap-1.5",
		md: "px-6 py-3 text-sm gap-2",
		lg: "px-8 py-3.5 text-base gap-2.5"
	}, g = {
		pill: "rounded-[var(--radius-pill)]",
		rounded: "rounded-[var(--radius-md)]"
	}, _ = {
		primary: [
			"bg-[var(--color-primary)] text-[var(--color-on-primary)] border border-transparent",
			"shadow-[var(--shadow-accent)]",
			"hover:bg-[var(--color-primary-hover)]"
		].join(" "),
		secondary: ["bg-[var(--color-primary-soft)] text-[var(--color-primary)] border border-[var(--color-primary-border)]", "hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] hover:border-[var(--color-primary)]"].join(" "),
		ghost: ["bg-transparent text-[var(--color-heading)] border border-[var(--color-border)]", "hover:border-[var(--color-primary-border)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]"].join(" ")
	}, v = s || c;
	return /* @__PURE__ */ o("button", {
		type: i,
		disabled: v,
		onClick: f,
		className: [
			"inline-flex items-center justify-center font-[var(--font-body)] font-semibold tracking-normal select-none",
			"transition-all duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
			"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]",
			v ? "cursor-not-allowed opacity-[var(--opacity-disabled)]" : "cursor-pointer",
			l ? "w-full" : "",
			g[r] || g.pill,
			h[n] || h.md,
			_[t] || _.primary,
			p
		].filter(Boolean).join(" "),
		...m,
		children: [
			c && /* @__PURE__ */ a("span", {
				"aria-hidden": "true",
				className: "size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
			}),
			!c && u && /* @__PURE__ */ a("span", {
				className: "shrink-0 inline-flex",
				children: u
			}),
			/* @__PURE__ */ a("span", { children: e }),
			!c && d && /* @__PURE__ */ a("span", {
				className: "shrink-0 inline-flex",
				children: d
			})
		]
	});
}
//#endregion
//#region src/components/file-explorer/Explorer.jsx
function u({ explorerData: e }) {
	let [t, n] = r(!1), i = e?.isFolder;
	return /* @__PURE__ */ o("div", {
		className: "explorer-container",
		children: [/* @__PURE__ */ o("div", {
			className: "explorer-item",
			onClick: () => i && n(!t),
			children: [
				/* @__PURE__ */ a("span", {
					className: "item-icon",
					children: i ? "📁" : "📄"
				}),
				/* @__PURE__ */ a("span", {
					className: "item-name",
					children: e?.name
				}),
				i && /* @__PURE__ */ a("span", {
					className: `expand-arrow ${t ? "open" : ""}`,
					children: "▶"
				})
			]
		}), t && e?.items && /* @__PURE__ */ a("div", {
			className: "explorer-children",
			children: e.items.map((e) => /* @__PURE__ */ a(u, { explorerData: e }, e.id))
		})]
	});
}
//#endregion
//#region src/components/form-field/FormField.jsx
function d({ id: e, name: n, type: r = "text", label: i = "", hideLabel: s = !1, placeholder: c = "", value: l, defaultValue: u, onChange: d, onBlur: f, options: p = [], rows: m = 5, required: h = !1, disabled: g = !1, error: _ = "", helperText: v = "", className: y = "", inputClassName: b = "", ...x }) {
	let S = t(), C = e || `${n || "field"}-${S}`, w = `${C}-error`, T = `${C}-helper`, E = [_ ? w : null, v ? T : null].filter(Boolean).join(" ") || void 0, D = [
		"w-full rounded-[var(--radius-md)] border bg-[var(--color-page)] px-4 py-3.5",
		"font-[var(--font-body)] text-sm text-[var(--color-heading)] placeholder:text-[var(--color-muted)]",
		"transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
		"focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20",
		_ ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]",
		g ? "cursor-not-allowed opacity-[var(--opacity-disabled)]" : "",
		b
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ o("div", {
		className: ["flex flex-col gap-1.5", y].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ o("label", {
				htmlFor: C,
				className: s ? "sr-only" : "font-[var(--font-body)] text-xs font-medium text-[var(--color-heading)]",
				children: [i, h && /* @__PURE__ */ a("span", {
					className: "ml-1 text-[var(--color-primary)]",
					children: "*"
				})]
			}),
			r === "textarea" ? /* @__PURE__ */ a("textarea", {
				id: C,
				name: n,
				rows: m,
				placeholder: c,
				value: l,
				defaultValue: u,
				onChange: d,
				onBlur: f,
				required: h,
				disabled: g,
				"aria-label": i ? void 0 : c || n,
				"aria-invalid": !!_ || void 0,
				"aria-describedby": E,
				className: `${D} resize-y`,
				...x
			}) : r === "select" ? /* @__PURE__ */ o("select", {
				id: C,
				name: n,
				value: l,
				defaultValue: u,
				onChange: d,
				onBlur: f,
				required: h,
				disabled: g,
				"aria-label": i ? void 0 : c || n,
				"aria-invalid": !!_ || void 0,
				"aria-describedby": E,
				className: D,
				...x,
				children: [c && /* @__PURE__ */ a("option", {
					value: "",
					disabled: !0,
					children: c
				}), p.map((e) => {
					let t = typeof e == "string" ? {
						label: e,
						value: e
					} : e;
					return /* @__PURE__ */ a("option", {
						value: t.value,
						children: t.label
					}, t.value);
				})]
			}) : /* @__PURE__ */ a("input", {
				id: C,
				name: n,
				type: r,
				placeholder: c,
				value: l,
				defaultValue: u,
				onChange: d,
				onBlur: f,
				required: h,
				disabled: g,
				"aria-label": i ? void 0 : c || n,
				"aria-invalid": !!_ || void 0,
				"aria-describedby": E,
				className: D,
				...x
			}),
			_ && /* @__PURE__ */ a("p", {
				id: w,
				role: "alert",
				className: "text-xs font-medium text-red-500",
				children: _
			}),
			!_ && v && /* @__PURE__ */ a("p", {
				id: T,
				className: "text-xs text-[var(--color-muted)]",
				children: v
			})
		]
	});
}
//#endregion
//#region src/components/form/Form.jsx
var f = [
	{
		name: "name",
		type: "text",
		placeholder: "Your Name",
		required: !0,
		colSpan: 1
	},
	{
		name: "email",
		type: "email",
		placeholder: "Your Email",
		required: !0,
		colSpan: 1
	},
	{
		name: "subject",
		type: "text",
		placeholder: "Subject",
		required: !0,
		colSpan: 2
	},
	{
		name: "message",
		type: "textarea",
		placeholder: "Your Message",
		rows: 6,
		required: !0,
		colSpan: 2
	}
];
function p({ title: e = "", subtitle: t = "", fields: n = f, initialValues: i = {}, showLabels: s = !1, submitLabel: c = "Send Message", submitVariant: u = "primary", submitAlign: p = "center", secondaryAction: m = null, isSubmitting: h = !1, successMessage: g = "", resetOnSuccess: _ = !0, validate: v, onSubmit: y, className: b = "" }) {
	let x = () => n.reduce((e, t) => (e[t.name] = i[t.name] ?? t.defaultValue ?? "", e), {}), [S, C] = r(x), [w, T] = r({}), [E, D] = r(""), O = (e) => {
		let t = {};
		for (let r of n) {
			let n = e[r.name], i = typeof n == "string" ? n.trim() : n;
			if (r.required && !i) {
				t[r.name] = r.requiredMessage || `${r.label || r.placeholder || r.name} is required.`;
				continue;
			}
			r.type === "email" && i && (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i) || (t[r.name] = "Please enter a valid email address."));
		}
		return typeof v == "function" && Object.assign(t, v(e) || {}), t;
	}, k = (e) => (t) => {
		let n = t.target.value;
		C((t) => ({
			...t,
			[e]: n
		})), w[e] && T((t) => {
			let n = { ...t };
			return delete n[e], n;
		}), E && D("");
	}, A = async (e) => {
		e.preventDefault();
		let t = O(S);
		if (Object.keys(t).length > 0) {
			T(t);
			return;
		}
		T({}), y && await y(S), g && D(g), _ && C(x());
	}, j = {
		left: "justify-start",
		center: "justify-center",
		right: "justify-end",
		full: "justify-stretch"
	};
	return /* @__PURE__ */ o("form", {
		noValidate: !0,
		onSubmit: A,
		className: [
			"rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-md)] sm:p-8 lg:p-10",
			"transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
			b
		].filter(Boolean).join(" "),
		children: [
			(e || t) && /* @__PURE__ */ o("div", {
				className: "mb-6 space-y-1.5",
				children: [e && /* @__PURE__ */ a("h3", {
					className: "font-[var(--font-heading)] text-xl font-bold text-[var(--color-heading)]",
					children: e
				}), t && /* @__PURE__ */ a("p", {
					className: "text-sm text-[var(--color-muted)]",
					children: t
				})]
			}),
			/* @__PURE__ */ a("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5",
				children: n.map((e) => {
					let { colSpan: t = 2, requiredMessage: n, defaultValue: r, ...i } = e;
					return /* @__PURE__ */ a(d, {
						...i,
						hideLabel: !s && !!e.label,
						value: S[e.name] ?? "",
						onChange: k(e.name),
						error: w[e.name],
						className: t === 1 ? "sm:col-span-1" : "sm:col-span-2"
					}, e.name);
				})
			}),
			E && /* @__PURE__ */ a("p", {
				role: "status",
				className: "mt-4 rounded-[var(--radius-md)] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)] px-4 py-2.5 text-center text-xs font-medium text-[var(--color-primary)]",
				children: E
			}),
			/* @__PURE__ */ o("div", {
				className: ["mt-6 flex flex-wrap items-center gap-3", j[p] || j.center].join(" "),
				children: [m && /* @__PURE__ */ a(l, {
					type: "button",
					variant: m.variant || "ghost",
					onClick: m.onClick,
					children: m.label
				}), /* @__PURE__ */ a(l, {
					type: "submit",
					variant: u,
					loading: h,
					fullWidth: p === "full",
					children: c
				})]
			})
		]
	});
}
//#endregion
//#region src/components/footer/Footer.jsx
var m = [
	{
		label: "Home",
		href: "#home"
	},
	{
		label: "About",
		href: "#about"
	},
	{
		label: "Skills",
		href: "#skills"
	},
	{
		label: "Experience",
		href: "#experience"
	},
	{
		label: "Projects",
		href: "#projects"
	},
	{
		label: "Contact",
		href: "#contact"
	}
], h = [
	{
		label: "UI / UX & Design Systems",
		href: "#skills"
	},
	{
		label: "Frontend Architecture",
		href: "#experience"
	},
	{
		label: "Angular & React Engineering",
		href: "#projects"
	},
	{
		label: "Micro-Frontends",
		href: "#projects"
	},
	{
		label: "Accessibility & Performance",
		href: "#about"
	}
];
function g({ brandName: e = "Pradnya", brandMark: t = "P", brandHref: n = "#home", description: r = "Senior frontend engineer crafting accessible, high-performance web applications and modular design systems. Always happy to discuss thoughtful engineering and new opportunities.", socialLinks: i = [], navigateTitle: s = "Navigate", navigateLinks: c = m, servicesTitle: l = "What I Do", servicesLinks: u = h, contactTitle: d = "Say Hello", addressLines: f = ["Pune, Maharashtra", "India"], phone: p = "", email: g = "hello@example.com", copyrightHolder: _ = "Pradnya", creditText: v = "Built with React & Design Tokens", creditHref: y = "", showScrollTop: b = !0, onScrollTop: x, onNavigate: S, className: C = "" }) {
	let w = c.map((e) => Array.isArray(e) ? {
		label: e[0],
		href: e[1]
	} : e), T = u.map((e) => typeof e == "string" ? {
		label: e,
		href: void 0
	} : Array.isArray(e) ? {
		label: e[0],
		href: e[1]
	} : e), E = (e, t, n) => {
		S && t && S(t, {
			label: n,
			event: e
		});
	}, D = () => {
		if (x) {
			x();
			return;
		}
		typeof window < "u" && window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, O = (/* @__PURE__ */ new Date()).getFullYear();
	return /* @__PURE__ */ o("footer", {
		className: [
			"relative border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-body)]",
			"transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
			C
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ o("div", {
			className: "mx-auto max-w-7xl px-6 pt-14 pb-10 sm:px-8 lg:px-12",
			children: [/* @__PURE__ */ o("div", {
				className: "grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8",
				children: [
					/* @__PURE__ */ o("div", {
						className: "space-y-4 lg:col-span-4",
						children: [
							/* @__PURE__ */ o("a", {
								href: n,
								onClick: (t) => E(t, n, e),
								className: "inline-flex items-center gap-3 font-[var(--font-heading)] text-2xl font-bold tracking-[var(--tracking-tight)] text-[var(--color-heading)]",
								children: [t && /* @__PURE__ */ a("span", {
									className: "flex size-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary)] text-sm font-bold text-[var(--color-on-primary)]",
									children: t
								}), /* @__PURE__ */ o("span", { children: [e, /* @__PURE__ */ a("span", {
									className: "text-[var(--color-primary)]",
									children: "."
								})] })]
							}),
							r && /* @__PURE__ */ a("p", {
								className: "max-w-sm text-sm leading-[var(--leading-normal)] text-[var(--color-body)]",
								children: r
							}),
							i.length > 0 && /* @__PURE__ */ a("div", {
								className: "flex flex-wrap items-center gap-2.5 pt-1",
								children: i.map((e) => /* @__PURE__ */ a("a", {
									href: e.href,
									target: e.external ? "_blank" : void 0,
									rel: e.external ? "noopener noreferrer" : void 0,
									"aria-label": e.label,
									onClick: (t) => E(t, e.href, e.label),
									className: "inline-flex size-9 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)]/60 text-sm text-[var(--color-heading)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]",
									children: e.icon || e.label?.[0]
								}, e.label || e.href))
							})
						]
					}),
					/* @__PURE__ */ o("div", {
						className: "space-y-4 lg:col-span-2",
						children: [/* @__PURE__ */ a("h3", {
							className: "font-[var(--font-heading)] text-base font-semibold text-[var(--color-heading)]",
							children: s
						}), /* @__PURE__ */ a("ul", {
							className: "space-y-2.5 text-sm",
							children: w.map(({ label: e, href: t }) => /* @__PURE__ */ a("li", { children: /* @__PURE__ */ a("a", {
								href: t,
								onClick: (n) => E(n, t, e),
								className: "text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary)]",
								children: e
							}) }, `${e}-${t}`))
						})]
					}),
					/* @__PURE__ */ o("div", {
						className: "space-y-4 lg:col-span-3",
						children: [/* @__PURE__ */ a("h3", {
							className: "font-[var(--font-heading)] text-base font-semibold text-[var(--color-heading)]",
							children: l
						}), /* @__PURE__ */ a("ul", {
							className: "space-y-2.5 text-sm",
							children: T.map(({ label: e, href: t }) => /* @__PURE__ */ a("li", { children: t ? /* @__PURE__ */ a("a", {
								href: t,
								onClick: (n) => E(n, t, e),
								className: "text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary)]",
								children: e
							}) : /* @__PURE__ */ a("span", {
								className: "text-[var(--color-body)]",
								children: e
							}) }, e))
						})]
					}),
					/* @__PURE__ */ o("div", {
						className: "space-y-4 lg:col-span-3",
						children: [
							/* @__PURE__ */ a("h3", {
								className: "font-[var(--font-heading)] text-base font-semibold text-[var(--color-heading)]",
								children: d
							}),
							f.length > 0 && /* @__PURE__ */ a("address", {
								className: "not-italic space-y-1 text-sm leading-[var(--leading-snug)] text-[var(--color-body)]",
								children: f.map((e) => /* @__PURE__ */ a("p", { children: e }, e))
							}),
							/* @__PURE__ */ o("div", {
								className: "space-y-1.5 text-sm",
								children: [p && /* @__PURE__ */ o("p", { children: [/* @__PURE__ */ a("span", {
									className: "font-semibold text-[var(--color-heading)]",
									children: "Phone: "
								}), /* @__PURE__ */ a("a", {
									href: `tel:${p.replace(/[^+\d]/g, "")}`,
									className: "text-[var(--color-body)] transition-colors hover:text-[var(--color-primary)]",
									children: p
								})] }), g && /* @__PURE__ */ o("p", { children: [/* @__PURE__ */ a("span", {
									className: "font-semibold text-[var(--color-heading)]",
									children: "Email: "
								}), /* @__PURE__ */ a("a", {
									href: `mailto:${g}`,
									className: "text-[var(--color-body)] transition-colors hover:text-[var(--color-primary)]",
									children: g
								})] })]
							})
						]
					})
				]
			}), /* @__PURE__ */ o("div", {
				className: "mt-12 border-t border-[var(--color-border)] pt-7 text-center text-xs leading-[var(--leading-normal)] text-[var(--color-muted)] sm:text-sm",
				children: [/* @__PURE__ */ o("p", { children: [
					"© ",
					O,
					" Copyright",
					" ",
					/* @__PURE__ */ a("strong", {
						className: "font-semibold text-[var(--color-primary)]",
						children: _
					}),
					" ",
					"All Rights Reserved"
				] }), v && /* @__PURE__ */ a("p", {
					className: "mt-1 text-xs text-[var(--color-muted)]",
					children: y ? /* @__PURE__ */ a("a", {
						href: y,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "font-medium text-[var(--color-primary)] hover:underline",
						children: v
					}) : v
				})]
			})]
		}), b && /* @__PURE__ */ a("button", {
			type: "button",
			onClick: D,
			"aria-label": "Scroll back to top",
			className: "fixed right-5 bottom-5 z-[var(--z-sticky)] inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-[var(--shadow-accent)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-primary-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]",
			children: /* @__PURE__ */ a("svg", {
				"aria-hidden": "true",
				viewBox: "0 0 24 24",
				fill: "none",
				className: "size-4",
				children: /* @__PURE__ */ a("path", {
					d: "m18 15-6-6-6 6",
					stroke: "currentColor",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			})
		})]
	});
}
//#endregion
//#region src/components/header/Header.jsx
var _ = [
	{
		label: "Home",
		href: "#home"
	},
	{
		label: "About",
		href: "#about"
	},
	{
		label: "Skills",
		href: "#skills"
	},
	{
		label: "Experience",
		href: "#experience"
	},
	{
		label: "Projects",
		href: "#projects"
	},
	{
		label: "Contact",
		href: "#contact"
	}
];
function v({ brandName: e = "Pradnya", brandMark: t = "P", brandHref: n = "#home", brandAriaLabel: i, links: s = _, activeHref: c = "#home", ctaLabel: l = "", ctaHref: u = "#contact", sticky: d = !0, onNavigate: f, rightSlot: p = null, className: m = "" }) {
	let [h, g] = r(!1), v = s.map((e) => Array.isArray(e) ? {
		label: e[0],
		href: e[1]
	} : e), y = i || `${e}, home`, b = (e, t, n) => {
		g(!1), f && f(t, {
			label: n,
			event: e
		});
	};
	return /* @__PURE__ */ o("header", {
		className: [
			d ? "sticky top-0" : "relative",
			"z-50 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 text-[var(--color-heading)] shadow-sm backdrop-blur-xl",
			"transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
			m
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ o("div", {
			className: "mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-6 sm:px-8 lg:px-12",
			children: [
				/* @__PURE__ */ o("a", {
					href: n,
					"aria-label": y,
					onClick: (t) => b(t, n, e),
					className: "group inline-flex shrink-0 items-center gap-3 font-[var(--font-heading)] text-lg font-semibold tracking-[var(--tracking-tight)]",
					children: [t && /* @__PURE__ */ a("span", {
						className: "flex size-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-sm font-bold text-[var(--color-on-primary)] shadow-[var(--shadow-accent)] transition-colors duration-[var(--duration-fast)] group-hover:bg-[var(--color-primary-hover)]",
						children: t
					}), /* @__PURE__ */ o("span", { children: [e, /* @__PURE__ */ a("span", {
						className: "text-[var(--color-primary)]",
						children: "."
					})] })]
				}),
				/* @__PURE__ */ o("div", {
					className: "hidden items-center gap-8 md:flex",
					children: [
						/* @__PURE__ */ a("nav", {
							"aria-label": "Main navigation",
							className: "flex items-center gap-7 lg:gap-8",
							children: v.map(({ label: e, href: t }) => {
								let n = c === t;
								return /* @__PURE__ */ a("a", {
									href: t,
									"aria-current": n ? "page" : void 0,
									onClick: (n) => b(n, t, e),
									className: ["font-[var(--font-body)] text-sm font-medium transition-colors duration-[var(--duration-fast)]", n ? "rounded-[var(--radius-card)] bg-[var(--color-primary)] px-4 py-2.5 text-[var(--color-on-primary)] hover:bg-[var(--color-primary-hover)]" : "text-[var(--color-body)] hover:text-[var(--color-primary)]"].join(" "),
									children: e
								}, `${e}-${t}`);
							})
						}),
						l && /* @__PURE__ */ a("a", {
							href: u,
							onClick: (e) => b(e, u, l),
							className: "inline-flex items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]",
							children: l
						}),
						p && /* @__PURE__ */ a("div", {
							className: "flex items-center gap-2",
							children: p
						})
					]
				}),
				/* @__PURE__ */ o("div", {
					className: "flex items-center gap-2 md:hidden",
					children: [p, /* @__PURE__ */ a("button", {
						type: "button",
						className: "inline-flex size-10 items-center justify-center rounded-[var(--radius-card)] border border-[var(--color-border)] text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-primary-border)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]",
						"aria-label": h ? "Close navigation menu" : "Open navigation menu",
						"aria-expanded": h,
						"aria-controls": "mobile-navigation",
						onClick: () => g((e) => !e),
						children: h ? /* @__PURE__ */ a("svg", {
							"aria-hidden": "true",
							viewBox: "0 0 24 24",
							fill: "none",
							className: "size-5",
							children: /* @__PURE__ */ a("path", {
								d: "m6 6 12 12M18 6 6 18",
								stroke: "currentColor",
								strokeWidth: "1.8",
								strokeLinecap: "round"
							})
						}) : /* @__PURE__ */ a("svg", {
							"aria-hidden": "true",
							viewBox: "0 0 24 24",
							fill: "none",
							className: "size-5",
							children: /* @__PURE__ */ a("path", {
								d: "M4 7h16M4 12h16M4 17h16",
								stroke: "currentColor",
								strokeWidth: "1.8",
								strokeLinecap: "round"
							})
						})
					})]
				})
			]
		}), h && /* @__PURE__ */ o("nav", {
			id: "mobile-navigation",
			"aria-label": "Mobile navigation",
			className: "border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3 shadow-sm md:hidden",
			children: [v.map(({ label: e, href: t }) => {
				let n = c === t;
				return /* @__PURE__ */ a("a", {
					href: t,
					"aria-current": n ? "page" : void 0,
					onClick: (n) => b(n, t, e),
					className: ["block rounded-[var(--radius-card)] px-3 py-3 text-sm font-medium transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]", n ? "text-[var(--color-primary)]" : "text-[var(--color-body)]"].join(" "),
					children: e
				}, `${e}-${t}`);
			}), l && /* @__PURE__ */ a("a", {
				href: u,
				onClick: (e) => b(e, u, l),
				className: "mt-2 block rounded-[var(--radius-card)] bg-[var(--color-primary-soft)] px-3 py-3 text-center text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]",
				children: l
			})]
		})]
	});
}
//#endregion
//#region src/components/pill/Pill.jsx
function y({ label: e, icon: t = null, variant: n = "subtle", size: r = "md", interactive: i = !1, onClick: s, className: c = "" }) {
	let l = {
		sm: "px-3 py-1 text-xs",
		md: "px-5 py-2.5 text-sm",
		lg: "px-6 py-3 text-base"
	}, u = {
		subtle: ["bg-surface text-heading border-primary-border", i || s ? "hover:bg-primary-soft hover:border-primary hover:text-primary" : ""].join(" "),
		outline: ["bg-transparent text-heading border-primary-border", i || s ? "hover:bg-primary-soft hover:border-primary hover:text-primary" : ""].join(" "),
		solid: ["bg-primary text-on-primary border-primary-border", i || s ? "hover:bg-primary-hover" : ""].join(" ")
	}, d = i || s ? "button" : "span";
	return /* @__PURE__ */ o(d, {
		type: d === "button" ? "button" : void 0,
		onClick: s,
		className: [
			"inline-flex items-center justify-center gap-2 rounded-(--radius-pill) border",
			"font-body font-medium leading-none tracking-normal select-none",
			"transition-colors duration-(--duration-fast) ease-(--ease-standard)",
			i || s ? "cursor-pointer" : "",
			l[r] || l.md,
			u[n] || u.subtle,
			c
		].filter(Boolean).join(" "),
		children: [t && /* @__PURE__ */ a("span", {
			className: "shrink-0 inline-flex items-center",
			children: t
		}), /* @__PURE__ */ a("span", { children: e })]
	});
}
//#endregion
//#region src/components/progress-bar/ProgressBar.jsx
var b = ({ value: e = 0, max: t = 100, color: n = "var(--color-primary)" }) => {
	let r = Math.min(Math.max(e / t * 100, 0), 100), i = {
		width: "100%",
		backgroundColor: "var(--color-primary-soft)",
		border: "var(--border-width) solid var(--color-border)",
		borderRadius: "var(--radius-pill)",
		height: "var(--size-progress-height)",
		overflow: "hidden",
		boxShadow: "var(--shadow-sm)"
	}, s = {
		backgroundColor: n,
		width: `${r}%`,
		height: "100%",
		transition: "width var(--duration-base) var(--ease-standard)",
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		paddingRight: "10px",
		color: "var(--color-on-primary)",
		fontFamily: "var(--font-body)",
		fontSize: "var(--text-xs)",
		fontWeight: "var(--font-weight-semibold)",
		borderRadius: "var(--radius-pill)"
	};
	return /* @__PURE__ */ a("div", {
		style: i,
		children: /* @__PURE__ */ a("div", {
			style: s,
			role: "progressBar",
			"aria-valuenow": r,
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			children: r > 5 && /* @__PURE__ */ o("span", { children: [Math.round(r), "%"] })
		})
	});
};
//#endregion
//#region src/components/tabs/Tabs.jsx
function x({ tabsData: e }) {
	let [t, n] = r(e[0].id), [i, s] = r(e[0].content);
	function c(e) {
		n(e.id), s(e.content);
	}
	return /* @__PURE__ */ o("div", { children: [/* @__PURE__ */ a("div", {
		className: "flex gap-2 border border-border bg-surface rounded-card p-1.5 shadow-sm",
		children: e.map((e) => /* @__PURE__ */ a("div", {
			onClick: () => c(e),
			className: `px-(--padding-control-x) py-2 rounded-md font-semibold cursor-pointer transition-all duration-(--duration-base) ${t === e.id ? "bg-primary text-on-primary shadow-md" : "text-body hover:bg-primary-soft hover:text-primary-hover"}`,
			children: e.title
		}, e.id))
	}), /* @__PURE__ */ a("div", {
		className: "mt-3 border border-border border-l-(length:--border-width-accent) border-l-primary bg-surface rounded-card p-(--padding-control-x) text-body shadow-md",
		children: i
	})] });
}
//#endregion
//#region src/components/timeline/timeline.jsx
function S({ title: e, icon: t = null, timelineData: n = [], className: r = "" }) {
	return !n || n.length === 0 ? /* @__PURE__ */ a("p", {
		className: "text-sm text-muted",
		children: "No timeline items provided."
	}) : /* @__PURE__ */ o("section", {
		className: `w-full ${r}`,
		children: [(e || t) && /* @__PURE__ */ o("div", {
			className: "mb-7 flex items-center gap-3",
			children: [t && /* @__PURE__ */ a("div", {
				className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-card border border-border bg-surface text-primary",
				children: t
			}), e && /* @__PURE__ */ a("h2", {
				className: "text-xl font-bold tracking-tight text-heading",
				children: e
			})]
		}), /* @__PURE__ */ a("ol", {
			className: "relative ml-3 border-l-2 border-border space-y-8",
			children: n.map((e, t) => /* @__PURE__ */ o("li", {
				className: "group relative pl-7",
				children: [/* @__PURE__ */ a("span", {
					"aria-hidden": "true",
					className: "absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-surface transition-transform duration-300 group-hover:scale-110",
					children: /* @__PURE__ */ a("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" })
				}), /* @__PURE__ */ o("div", { children: [
					e.period && /* @__PURE__ */ a("p", {
						className: "text-sm font-medium tracking-tight text-primary",
						children: e.period
					}),
					e.role && /* @__PURE__ */ a("h3", {
						className: "mt-1 text-lg font-bold tracking-tight text-heading",
						children: e.role
					}),
					(e.company || e.location) && /* @__PURE__ */ a("p", {
						className: "mt-0.5 text-sm text-muted",
						children: [e.company, e.location].filter(Boolean).join(" · ")
					}),
					e.description && /* @__PURE__ */ a("p", {
						className: "mt-2.5 max-w-2xl text-sm leading-relaxed text-body",
						children: e.description
					})
				] })]
			}, e.id ?? t))
		})]
	});
}
//#endregion
//#region src/components/media-content-block/MediaContentBlock.jsx
var C = /\.(mp4|webm|ogg|mov)(\?.*)?$/i;
function w({ eyebrow: t = "", title: i, description: s = "", ctaLabel: c = "", ctaHref: l = "", onCtaClick: u, mediaType: d = "auto", imageSrc: f = "", imageAlt: p = "", videoSrc: m = "", posterSrc: h = "", videoLoop: g = !0, videoPlaysInline: _ = !0, viewportThreshold: v = .25, imagePosition: y = "left", ratio: b = "1:1", imageAspect: x = "landscape", imageSize: S = "md", imageFit: w = "cover", verticalAlign: T = "center", textAlign: E = "left", children: D, className: O = "" }) {
	let k = n(null), [A, j] = r(!1), M = y === "left" || y === "right", N = m || (C.test(f) ? f : ""), P = d === "video" || d === "auto" && !!N, F = h || (m ? f : "");
	e(() => {
		let e = k.current;
		if (!P || !e || typeof IntersectionObserver > "u") return;
		let t = new IntersectionObserver(([e]) => {
			j(e.isIntersecting);
		}, { threshold: v });
		return t.observe(e), () => t.disconnect();
	}, [
		P,
		N,
		v
	]), e(() => {
		let e = k.current;
		if (P && e) {
			if (A) {
				let t = e.play();
				t && typeof t.catch == "function" && t.catch(() => {});
			} else e.pause();
		}
	}, [A, P]);
	let I = {
		"1:1": "md:grid-cols-2",
		"6:4": y === "left" ? "md:grid-cols-[1.5fr_1fr]" : "md:grid-cols-[1fr_1.5fr]",
		"7:5": y === "left" ? "md:grid-cols-[1.4fr_1fr]" : "md:grid-cols-[1fr_1.4fr]",
		"4:6": y === "left" ? "md:grid-cols-[1fr_1.5fr]" : "md:grid-cols-[1.5fr_1fr]"
	}, L = {
		landscape: "aspect-[4/3]",
		video: "aspect-video",
		square: "aspect-square",
		auto: "aspect-auto"
	}, R = {
		sm: "max-h-72",
		md: "max-h-96",
		lg: "max-h-[32rem]"
	}, z = {
		start: "items-start",
		center: "items-center",
		end: "items-end"
	}, B = {
		left: "text-left items-start",
		center: "text-center items-center",
		right: "text-right items-end"
	}, V = y === "right" ? "md:order-2" : y === "bottom" ? "order-2" : "order-1", H = y === "right" ? "md:order-1" : y === "bottom" ? "order-1" : "order-2", U = w === "contain" ? "object-contain p-4" : "object-cover", W = (e) => {
		u && u(e);
	};
	return /* @__PURE__ */ o("article", {
		className: [
			"grid grid-cols-1 gap-8 md:gap-12",
			M ? I[b] || I["1:1"] : "grid-cols-1",
			M ? z[T] || z.center : "",
			"transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
			O
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ a("div", {
			className: [
				"w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]",
				L[x] || L.landscape,
				R[S] || R.md,
				V
			].filter(Boolean).join(" "),
			children: P ? /* @__PURE__ */ a("video", {
				ref: k,
				src: N,
				poster: F || void 0,
				loop: g,
				muted: !0,
				defaultMuted: !0,
				playsInline: _,
				preload: "metadata",
				disablePictureInPicture: !0,
				"aria-label": p || i,
				className: `pointer-events-none h-full w-full ${U}`
			}) : /* @__PURE__ */ a("img", {
				src: f,
				alt: p || i,
				className: ["h-full w-full transition-transform duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:scale-[1.02]", U].join(" ")
			})
		}), /* @__PURE__ */ o("div", {
			className: [
				"flex flex-col gap-3",
				B[E] || B.left,
				H
			].filter(Boolean).join(" "),
			children: [
				t && /* @__PURE__ */ a("p", {
					className: "font-[var(--font-body)] text-xs font-semibold uppercase tracking-[var(--tracking-widest)] text-[var(--color-primary)]",
					children: t
				}),
				i && /* @__PURE__ */ a("h3", {
					className: "font-[var(--font-heading)] text-2xl font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-[var(--color-heading)] sm:text-3xl",
					children: i
				}),
				s && /* @__PURE__ */ a("p", {
					className: "max-w-[var(--content-width-prose)] font-[var(--font-body)] text-sm leading-[var(--leading-normal)] text-[var(--color-body)] sm:text-base",
					children: s
				}),
				D && /* @__PURE__ */ a("div", {
					className: "pt-1",
					children: D
				}),
				c && /* @__PURE__ */ a("div", {
					className: "pt-2",
					children: l ? /* @__PURE__ */ o("a", {
						href: l,
						onClick: W,
						className: "group inline-flex items-center gap-1.5 font-[var(--font-body)] text-sm font-semibold text-[var(--color-primary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary-hover)]",
						children: [/* @__PURE__ */ a("span", { children: c }), /* @__PURE__ */ a("span", {
							"aria-hidden": "true",
							className: "transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1",
							children: "→"
						})]
					}) : /* @__PURE__ */ o("button", {
						type: "button",
						onClick: W,
						className: "group inline-flex cursor-pointer items-center gap-1.5 font-[var(--font-body)] text-sm font-semibold text-[var(--color-primary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary-hover)]",
						children: [/* @__PURE__ */ a("span", { children: c }), /* @__PURE__ */ a("span", {
							"aria-hidden": "true",
							className: "transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1",
							children: "→"
						})]
					})
				})
			]
		})]
	});
}
//#endregion
export { s as Accordion, c as BentoCard, l as Button, u as Explorer, g as Footer, p as Form, d as FormField, v as Header, w as MediaContentBlock, y as Pill, b as ProgressBar, x as Tabs, S as Timeline };
