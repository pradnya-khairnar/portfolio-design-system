import { useState as e } from "react";
import { Fragment as t, jsx as n, jsxs as r } from "react/jsx-runtime";
//#region \0rolldown/runtime.js
var i = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), a = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), o = /* @__PURE__ */ i(((e) => {
	var t = a("react").__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	e.c = function(e) {
		return t.H.useMemoCache(e);
	};
})), s = /* @__PURE__ */ i(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = a("react").__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		e.c = function(e) {
			var n = t.H;
			return n === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), n.useMemoCache(e);
		};
	})();
})), c = (/* @__PURE__ */ i(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? o() : s();
})))(), l = (e) => {
	let t = (0, c.c)(10), { title: i, subtitle: a, children: o, className: s, onClick: l } = e, u = `relative overflow-hidden rounded-card border border-border border-l-4 border-l-primary bg-surface p-6 transition-all duration-300 hover:border-border-strong hover:border-l-primary hover:shadow-xl shadow-md ${l ? "cursor-pointer group" : ""} ${s === void 0 ? "" : s}`, d;
	t[0] !== a || t[1] !== i ? (d = (i || a) && /* @__PURE__ */ r("div", {
		className: "mb-4",
		children: [i && /* @__PURE__ */ n("h3", {
			className: "text-lg font-bold text-heading tracking-tight",
			children: i
		}), a && /* @__PURE__ */ n("p", {
			className: "text-sm text-muted mt-0.5",
			children: a
		})]
	}), t[0] = a, t[1] = i, t[2] = d) : d = t[2];
	let f;
	t[3] === o ? f = t[4] : (f = /* @__PURE__ */ n("div", {
		className: "text-body",
		children: o
	}), t[3] = o, t[4] = f);
	let p;
	return t[5] !== l || t[6] !== u || t[7] !== d || t[8] !== f ? (p = /* @__PURE__ */ r("div", {
		onClick: l,
		className: u,
		children: [d, f]
	}), t[5] = l, t[6] = u, t[7] = d, t[8] = f, t[9] = p) : p = t[9], p;
};
//#endregion
//#region src/components/accordion/Accordion.jsx
function u(i) {
	let a = (0, c.c)(11), { accordionData: o } = i, [s, l] = e(null), u;
	a[0] === s ? u = a[1] : (u = function(e) {
		l(s === e ? null : e);
	}, a[0] = s, a[1] = u);
	let d = u, f;
	if (a[2] !== o || a[3] !== s || a[4] !== d) {
		let e;
		a[6] !== s || a[7] !== d ? (e = (e) => /* @__PURE__ */ r("div", {
			className: "mb-3",
			children: [/* @__PURE__ */ r("div", {
				onClick: () => d(e.id),
				className: `${s === e.id ? "bg-primary-soft text-primary-hover border-l-4 border-l-primary shadow-md" : "bg-surface text-heading hover:bg-page shadow-sm"} relative z-10 w-full flex justify-between items-center border border-border rounded-2xl px-5 py-3 font-semibold cursor-pointer transition-all duration-300`,
				children: [/* @__PURE__ */ n("span", { children: e.title }), /* @__PURE__ */ n("span", {
					className: "text-primary",
					children: s === e.id ? "−" : "+"
				})]
			}), s === e.id && /* @__PURE__ */ n("div", {
				className: "-mt-4 border border-border bg-page rounded-b-2xl px-5 pb-5 pt-9 text-body shadow-sm",
				children: e.content
			})]
		}, e.id), a[6] = s, a[7] = d, a[8] = e) : e = a[8], f = o.map(e), a[2] = o, a[3] = s, a[4] = d, a[5] = f;
	} else f = a[5];
	let p;
	return a[9] === f ? p = a[10] : (p = /* @__PURE__ */ n(t, { children: f }), a[9] = f, a[10] = p), p;
}
//#endregion
//#region src/components/file-explorer/Explorer.jsx
function d(t) {
	let i = (0, c.c)(21), { explorerData: a } = t, [o, s] = e(!1), l = a?.isFolder, u;
	i[0] !== o || i[1] !== l ? (u = () => l && s(!o), i[0] = o, i[1] = l, i[2] = u) : u = i[2];
	let d = l ? "📁" : "📄", p;
	i[3] === d ? p = i[4] : (p = /* @__PURE__ */ n("span", {
		className: "item-icon",
		children: d
	}), i[3] = d, i[4] = p);
	let m = a?.name, h;
	i[5] === m ? h = i[6] : (h = /* @__PURE__ */ n("span", {
		className: "item-name",
		children: m
	}), i[5] = m, i[6] = h);
	let g;
	i[7] !== o || i[8] !== l ? (g = l && /* @__PURE__ */ n("span", {
		className: `expand-arrow ${o ? "open" : ""}`,
		children: "▶"
	}), i[7] = o, i[8] = l, i[9] = g) : g = i[9];
	let _;
	i[10] !== u || i[11] !== p || i[12] !== h || i[13] !== g ? (_ = /* @__PURE__ */ r("div", {
		className: "explorer-item",
		onClick: u,
		children: [
			p,
			h,
			g
		]
	}), i[10] = u, i[11] = p, i[12] = h, i[13] = g, i[14] = _) : _ = i[14];
	let v;
	i[15] !== o || i[16] !== a ? (v = o && a?.items && /* @__PURE__ */ n("div", {
		className: "explorer-children",
		children: a.items.map(f)
	}), i[15] = o, i[16] = a, i[17] = v) : v = i[17];
	let y;
	return i[18] !== _ || i[19] !== v ? (y = /* @__PURE__ */ r("div", {
		className: "explorer-container",
		children: [_, v]
	}), i[18] = _, i[19] = v, i[20] = y) : y = i[20], y;
}
function f(e) {
	return /* @__PURE__ */ n(d, { explorerData: e }, e.id);
}
//#endregion
//#region src/components/progress-bar/ProgressBar.jsx
var p = (e) => {
	let t = (0, c.c)(10), { value: i, max: a, color: o } = e, s = i === void 0 ? 0 : i, l = a === void 0 ? 100 : a, u = o === void 0 ? "var(--color-primary)" : o, d = Math.min(Math.max(s / l * 100, 0), 100), f;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (f = {
		width: "100%",
		backgroundColor: "var(--color-primary-soft)",
		border: "var(--border-width) solid var(--color-border)",
		borderRadius: "var(--radius-pill)",
		height: "var(--size-progress-height)",
		overflow: "hidden",
		boxShadow: "var(--shadow-sm)"
	}, t[0] = f) : f = t[0];
	let p = f, m = `${d}%`, h;
	t[1] !== u || t[2] !== m ? (h = {
		backgroundColor: u,
		width: m,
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
	}, t[1] = u, t[2] = m, t[3] = h) : h = t[3];
	let g = h, _;
	t[4] === d ? _ = t[5] : (_ = d > 5 && /* @__PURE__ */ r("span", { children: [Math.round(d), "%"] }), t[4] = d, t[5] = _);
	let v;
	return t[6] !== g || t[7] !== d || t[8] !== _ ? (v = /* @__PURE__ */ n("div", {
		style: p,
		children: /* @__PURE__ */ n("div", {
			style: g,
			role: "progressBar",
			"aria-valuenow": d,
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			children: _
		})
	}), t[6] = g, t[7] = d, t[8] = _, t[9] = v) : v = t[9], v;
};
//#endregion
//#region src/components/tabs/Tabs.jsx
function m(t) {
	let i = (0, c.c)(13), { tabsData: a } = t, [o, s] = e(a[0].id), [l, u] = e(a[0].content), d;
	i[0] === Symbol.for("react.memo_cache_sentinel") ? (d = function(e) {
		s(e.id), u(e.content);
	}, i[0] = d) : d = i[0];
	let f = d, p;
	if (i[1] !== o || i[2] !== a) {
		let e;
		i[4] === o ? e = i[5] : (e = (e) => /* @__PURE__ */ n("div", {
			onClick: () => f(e),
			className: `px-(--padding-control-x) py-2 rounded-md font-semibold cursor-pointer transition-all duration-(--duration-base) ${o === e.id ? "bg-primary text-on-primary shadow-md" : "text-body hover:bg-primary-soft hover:text-primary-hover"}`,
			children: e.title
		}, e.id), i[4] = o, i[5] = e), p = a.map(e), i[1] = o, i[2] = a, i[3] = p;
	} else p = i[3];
	let m;
	i[6] === p ? m = i[7] : (m = /* @__PURE__ */ n("div", {
		className: "flex gap-2 border border-border bg-surface rounded-card p-1.5 shadow-sm",
		children: p
	}), i[6] = p, i[7] = m);
	let h;
	i[8] === l ? h = i[9] : (h = /* @__PURE__ */ n("div", {
		className: "mt-3 border border-border border-l-(length:--border-width-accent) border-l-primary bg-surface rounded-card p-(--padding-control-x) text-body shadow-md",
		children: l
	}), i[8] = l, i[9] = h);
	let g;
	return i[10] !== m || i[11] !== h ? (g = /* @__PURE__ */ r("div", { children: [m, h] }), i[10] = m, i[11] = h, i[12] = g) : g = i[12], g;
}
//#endregion
//#region src/components/timeline/Timeline.jsx
function h(e) {
	let t = (0, c.c)(14), { title: i, icon: a, timelineData: o, className: s } = e, l;
	t[0] === o ? l = t[1] : (l = o === void 0 ? [] : o, t[0] = o, t[1] = l);
	let u = l, d = s === void 0 ? "" : s;
	if (!u || u.length === 0) {
		let e;
		return t[2] === Symbol.for("react.memo_cache_sentinel") ? (e = /* @__PURE__ */ n("p", {
			className: "text-sm text-muted",
			children: "No timeline items provided."
		}), t[2] = e) : e = t[2], e;
	}
	let f = `w-full ${d}`, p;
	t[3] !== a || t[4] !== i ? (p = (i || a) && /* @__PURE__ */ r("div", {
		className: "mb-7 flex items-center gap-3",
		children: [a && /* @__PURE__ */ n("div", {
			className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-card border border-border bg-surface text-primary",
			children: a
		}), i && /* @__PURE__ */ n("h2", {
			className: "text-xl font-bold tracking-tight text-heading",
			children: i
		})]
	}), t[3] = a, t[4] = i, t[5] = p) : p = t[5];
	let m;
	t[6] === u ? m = t[7] : (m = u.map(g), t[6] = u, t[7] = m);
	let h;
	t[8] === m ? h = t[9] : (h = /* @__PURE__ */ n("ol", {
		className: "relative ml-3 border-l-2 border-border space-y-8",
		children: m
	}), t[8] = m, t[9] = h);
	let _;
	return t[10] !== f || t[11] !== p || t[12] !== h ? (_ = /* @__PURE__ */ r("section", {
		className: f,
		children: [p, h]
	}), t[10] = f, t[11] = p, t[12] = h, t[13] = _) : _ = t[13], _;
}
function g(e, t) {
	return /* @__PURE__ */ r("li", {
		className: "group relative pl-7",
		children: [/* @__PURE__ */ n("span", {
			"aria-hidden": "true",
			className: "absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-surface transition-transform duration-300 group-hover:scale-110",
			children: /* @__PURE__ */ n("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" })
		}), /* @__PURE__ */ r("div", { children: [
			e.period && /* @__PURE__ */ n("p", {
				className: "text-sm font-medium tracking-tight text-primary",
				children: e.period
			}),
			e.role && /* @__PURE__ */ n("h3", {
				className: "mt-1 text-lg font-bold tracking-tight text-heading",
				children: e.role
			}),
			(e.company || e.location) && /* @__PURE__ */ n("p", {
				className: "mt-0.5 text-sm text-muted",
				children: [e.company, e.location].filter(Boolean).join(" · ")
			}),
			e.description && /* @__PURE__ */ n("p", {
				className: "mt-2.5 max-w-2xl text-sm leading-relaxed text-body",
				children: e.description
			})
		] })]
	}, e.id ?? t);
}
//#endregion
export { u as Accordion, l as BentoCard, d as Explorer, p as ProgressBar, m as Tabs, h as Timeline };
