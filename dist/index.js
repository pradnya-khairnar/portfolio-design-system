import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import { useState as r } from "react";
//#region src/components/bento-card/BentoCard.jsx
var i = ({ title: e, subtitle: r, children: i, className: a = "", onClick: o }) => /* @__PURE__ */ n("div", {
	onClick: o,
	className: `relative overflow-hidden rounded-card border border-border border-l-4 border-l-primary bg-surface p-6 transition-all duration-300 hover:border-border-strong hover:border-l-primary hover:shadow-xl shadow-md ${o ? "cursor-pointer group" : ""} ${a}`,
	children: [(e || r) && /* @__PURE__ */ n("div", {
		className: "mb-4",
		children: [e && /* @__PURE__ */ t("h3", {
			className: "text-lg font-bold text-heading tracking-tight",
			children: e
		}), r && /* @__PURE__ */ t("p", {
			className: "text-sm text-muted mt-0.5",
			children: r
		})]
	}), /* @__PURE__ */ t("div", {
		className: "text-body",
		children: i
	})]
});
//#endregion
//#region src/components/accordion/Accordion.jsx
function a({ accordionData: i }) {
	let [a, o] = r(null);
	function s(e) {
		o(a === e ? null : e);
	}
	return /* @__PURE__ */ t(e, { children: i.map((e) => /* @__PURE__ */ n("div", {
		className: "mb-3",
		children: [/* @__PURE__ */ n("div", {
			onClick: () => s(e.id),
			className: `${a === e.id ? "bg-primary-soft text-primary-hover border-l-4 border-l-primary shadow-md" : "bg-surface text-heading hover:bg-page shadow-sm"} relative z-10 w-full flex justify-between items-center border border-border rounded-2xl px-5 py-3 font-semibold cursor-pointer transition-all duration-300`,
			children: [/* @__PURE__ */ t("span", { children: e.title }), /* @__PURE__ */ t("span", {
				className: "text-primary",
				children: a === e.id ? "−" : "+"
			})]
		}), a === e.id && /* @__PURE__ */ t("div", {
			className: "-mt-4 border border-border bg-page rounded-b-2xl px-5 pb-5 pt-9 text-body shadow-sm",
			children: e.content
		})]
	}, e.id)) });
}
//#endregion
//#region src/components/file-explorer/Explorer.jsx
function o({ explorerData: e }) {
	let [i, a] = r(!1), s = e?.isFolder;
	return /* @__PURE__ */ n("div", {
		className: "explorer-container",
		children: [/* @__PURE__ */ n("div", {
			className: "explorer-item",
			onClick: () => s && a(!i),
			children: [
				/* @__PURE__ */ t("span", {
					className: "item-icon",
					children: s ? "📁" : "📄"
				}),
				/* @__PURE__ */ t("span", {
					className: "item-name",
					children: e?.name
				}),
				s && /* @__PURE__ */ t("span", {
					className: `expand-arrow ${i ? "open" : ""}`,
					children: "▶"
				})
			]
		}), i && e?.items && /* @__PURE__ */ t("div", {
			className: "explorer-children",
			children: e.items.map((e) => /* @__PURE__ */ t(o, { explorerData: e }, e.id))
		})]
	});
}
//#endregion
//#region src/components/progress-bar/ProgressBar.jsx
var s = ({ value: e = 0, max: r = 100, color: i = "var(--color-primary)" }) => {
	let a = Math.min(Math.max(e / r * 100, 0), 100), o = {
		width: "100%",
		backgroundColor: "var(--color-primary-soft)",
		border: "var(--border-width) solid var(--color-border)",
		borderRadius: "var(--radius-pill)",
		height: "var(--size-progress-height)",
		overflow: "hidden",
		boxShadow: "var(--shadow-sm)"
	}, s = {
		backgroundColor: i,
		width: `${a}%`,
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
	return /* @__PURE__ */ t("div", {
		style: o,
		children: /* @__PURE__ */ t("div", {
			style: s,
			role: "progressBar",
			"aria-valuenow": a,
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			children: a > 5 && /* @__PURE__ */ n("span", { children: [Math.round(a), "%"] })
		})
	});
};
//#endregion
//#region src/components/tabs/Tabs.jsx
function c({ tabsData: e }) {
	let [i, a] = r(e[0].id), [o, s] = r(e[0].content);
	function c(e) {
		a(e.id), s(e.content);
	}
	return /* @__PURE__ */ n("div", { children: [/* @__PURE__ */ t("div", {
		className: "flex gap-2 border border-border bg-surface rounded-card p-1.5 shadow-sm",
		children: e.map((e) => /* @__PURE__ */ t("div", {
			onClick: () => c(e),
			className: `px-(--padding-control-x) py-2 rounded-md font-semibold cursor-pointer transition-all duration-(--duration-base) ${i === e.id ? "bg-primary text-on-primary shadow-md" : "text-body hover:bg-primary-soft hover:text-primary-hover"}`,
			children: e.title
		}, e.id))
	}), /* @__PURE__ */ t("div", {
		className: "mt-3 border border-border border-l-(length:--border-width-accent) border-l-primary bg-surface rounded-card p-(--padding-control-x) text-body shadow-md",
		children: o
	})] });
}
//#endregion
//#region src/components/timeline/timeline.jsx
function l({ title: e, icon: r, timelineData: i = [], className: a = "" }) {
	return !i || i.length === 0 ? /* @__PURE__ */ t("p", {
		className: "text-sm text-muted",
		children: "No timeline items provided."
	}) : /* @__PURE__ */ n("section", {
		className: `w-full ${a}`,
		children: [(e || r) && /* @__PURE__ */ n("div", {
			className: "mb-7 flex items-center gap-3",
			children: [r && /* @__PURE__ */ t("div", {
				className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-card border border-border bg-surface text-primary",
				children: r
			}), e && /* @__PURE__ */ t("h2", {
				className: "text-xl font-bold tracking-tight text-heading",
				children: e
			})]
		}), /* @__PURE__ */ t("ol", {
			className: "relative ml-3 border-l-2 border-border space-y-8",
			children: i.map((e, r) => /* @__PURE__ */ n("li", {
				className: "group relative pl-7",
				children: [/* @__PURE__ */ t("span", {
					"aria-hidden": "true",
					className: "absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-surface transition-transform duration-300 group-hover:scale-110",
					children: /* @__PURE__ */ t("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" })
				}), /* @__PURE__ */ n("div", { children: [
					e.period && /* @__PURE__ */ t("p", {
						className: "text-sm font-medium tracking-tight text-primary",
						children: e.period
					}),
					e.role && /* @__PURE__ */ t("h3", {
						className: "mt-1 text-lg font-bold tracking-tight text-heading",
						children: e.role
					}),
					(e.company || e.location) && /* @__PURE__ */ t("p", {
						className: "mt-0.5 text-sm text-muted",
						children: [e.company, e.location].filter(Boolean).join(" · ")
					}),
					e.description && /* @__PURE__ */ t("p", {
						className: "mt-2.5 max-w-2xl text-sm leading-relaxed text-body",
						children: e.description
					})
				] })]
			}, e.id ?? r))
		})]
	});
}
//#endregion
export { a as Accordion, i as BentoCard, o as Explorer, s as ProgressBar, c as Tabs, l as Timeline };
