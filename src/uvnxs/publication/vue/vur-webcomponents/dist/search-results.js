// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ee = 1e4, te = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > ee && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ne = /-\w/g, E = /* @__PURE__ */ te((e) => e.replace(ne, (e) => e.slice(1).toUpperCase())), re = /\B([A-Z])/g, D = /* @__PURE__ */ te((e) => e.replace(re, "-$1").toLowerCase()), ie = /* @__PURE__ */ te((e) => e.charAt(0).toUpperCase() + e.slice(1)), ae = /* @__PURE__ */ te((e) => e ? `on${ie(e)}` : ""), O = (e, t) => !Object.is(e, t), k = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, oe = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, se = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ce = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, le, ue = () => le ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function de(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? he(r) : de(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var fe = /;(?![^(]*\))/g, pe = /:([^]+)/, me = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function he(e) {
	let t = {};
	return e.replace(me, (e) => e.startsWith("/*") ? "" : e).split(fe).forEach((e) => {
		if (e) {
			let n = e.split(pe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function ge(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = ge(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var _e = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", et = /* @__PURE__ */ e(_e);
_e + "";
function tt(e) {
	return !!e || e === "";
}
function nt(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = ot(e[i], t[i], n);
	return r;
}
function rt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && ot(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function it(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? rt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !ot(e[r], t[r], n)) return !1;
	}
	return ct(e) === ct(t);
}
function at(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function ot(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? at(e, t, n, nt) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : at(e, t, n, it) : String(e) === String(t))));
}
function st(e, t) {
	return e.findIndex((e) => ot(e, t));
}
function ct(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var lt = (e) => !!(e && e.__v_isRef === !0), A = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? lt(e) ? A(e.value) : JSON.stringify(e, ut, 2) : String(e), ut = (e, t) => lt(t) ? ut(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[dt(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => dt(e)) } : _(t) ? dt(t) : v(t) && !d(t) && !C(t) ? String(t) : t, dt = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, j, ft = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && j && (j.active ? (this.parent = j, this.index = (j.scopes || (j.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = j;
			try {
				return j = this, e();
			} finally {
				j = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = j, j = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (j === this) j = this.prevScope;
			else {
				let e = j;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function pt() {
	return j;
}
function mt(e, t = !1) {
	j && (j.active ? j.cleanups.push(e) : e());
}
var M, ht = /* @__PURE__ */ new WeakSet(), gt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, j && (j.active ? j.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, ht.has(this) && (ht.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || nn(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, gn(this), on(this);
		let e = M, t = fn;
		M = this, fn = !0;
		try {
			return this.fn();
		} finally {
			sn(this), M = e, fn = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) un(e);
			this.deps = this.depsTail = void 0, gn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? ht.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		cn(this) && this.run();
	}
	get dirty() {
		return cn(this);
	}
}, _t = 0, en, tn;
function nn(e, t = !1) {
	e.flags |= 8, t ? (e.next = tn, tn = e) : (e.next = en, en = e);
}
function rn() {
	_t++;
}
function an() {
	if (--_t > 0) return;
	if (tn) {
		let e = tn;
		for (tn = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; en;) {
		let t = en;
		for (en = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function on(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function sn(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), un(r), dn(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function cn(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ln(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ln(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === _n) || (e.globalVersion = _n, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !cn(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = M, r = fn;
	M = e, fn = !0;
	try {
		on(e);
		let n = e.fn(e._value);
		(t.version === 0 || O(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		M = n, fn = r, sn(e), e.flags &= -3;
	}
}
function un(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) un(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function dn(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var fn = !0, pn = [];
function mn() {
	pn.push(fn), fn = !1;
}
function hn() {
	let e = pn.pop();
	fn = e === void 0 || e;
}
function gn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = M;
		M = void 0;
		try {
			t();
		} finally {
			M = e;
		}
	}
}
var _n = 0, er = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, tr = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!M || !fn || M === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== M) t = this.activeLink = new er(M, this), M.deps ? (t.prevDep = M.depsTail, M.depsTail.nextDep = t, M.depsTail = t) : M.deps = M.depsTail = t, nr(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = M.depsTail, t.nextDep = void 0, M.depsTail.nextDep = t, M.depsTail = t, M.deps === t && (M.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, _n++, this.notify(e);
	}
	notify(e) {
		rn();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			an();
		}
	}
};
function nr(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) nr(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ Symbol(""), ar = /* @__PURE__ */ Symbol(""), or = /* @__PURE__ */ Symbol("");
function N(e, t, n) {
	if (fn && M) {
		let t = rr.get(e);
		t || rr.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new tr()), r.map = t, r.key = n), r.track();
	}
}
function sr(e, t, n, r, i, a) {
	let o = rr.get(e);
	if (!o) {
		_n++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (rn(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === or || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(or)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(ir)), f(e) && s(o.get(ar)));
				break;
			case "delete":
				i || (s(o.get(ir)), f(e) && s(o.get(ar)));
				break;
			case "set": f(e) && s(o.get(ir));
		}
	}
	an();
}
function cr(e) {
	let t = /* @__PURE__ */ F(e);
	return t === e || (N(t, "iterate", or), /* @__PURE__ */ P(e)) ? t : /* @__PURE__ */ da(e) ? /* @__PURE__ */ ua(e) ? t.map((e) => pa(I(e))) : t.map(pa) : t.map(I);
}
function lr(e) {
	return N(e = /* @__PURE__ */ F(e), "iterate", or), e;
}
var ur = (e) => pa(I(e));
function dr(e) {
	return /* @__PURE__ */ da(e) ? /* @__PURE__ */ ua(e) ? ur : pa : I;
}
var fr = {
	__proto__: null,
	[Symbol.iterator]() {
		return pr(this, Symbol.iterator, dr(this));
	},
	concat(...e) {
		return cr(this).concat(...e.map((e) => d(e) ? cr(e) : e));
	},
	entries() {
		let e = dr(this);
		return pr(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return gr(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return gr(this, "filter", e, t, (e) => e.map(dr(this)), arguments);
	},
	find(e, t) {
		return gr(this, "find", e, t, (e) => dr(this)(e), arguments);
	},
	findIndex(e, t) {
		return gr(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return gr(this, "findLast", e, t, (e) => dr(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return gr(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return gr(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ei(this, "includes", e);
	},
	indexOf(...e) {
		return ei(this, "indexOf", e);
	},
	join(e) {
		return cr(this).join(e);
	},
	lastIndexOf(...e) {
		return ei(this, "lastIndexOf", e);
	},
	map(e, t) {
		return gr(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ti(this, "pop");
	},
	push(...e) {
		return ti(this, "push", e);
	},
	reduce(e, ...t) {
		return _r(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return _r(this, "reduceRight", e, t);
	},
	shift() {
		return ti(this, "shift");
	},
	some(e, t) {
		return gr(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ti(this, "splice", e);
	},
	toReversed() {
		return cr(this).toReversed();
	},
	toSorted(e) {
		return cr(this).toSorted(e);
	},
	toSpliced(...e) {
		return cr(this).toSpliced(...e);
	},
	unshift(...e) {
		return ti(this, "unshift", e);
	},
	values() {
		return pr(this, "values", dr(this));
	}
};
function pr(e, t, n) {
	let r = lr(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ P(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => mr(a.next(), n), i !== hr[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => mr(a._next(), n);
	}
	return a;
}
function mr(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var hr = Array.prototype;
function gr(e, t, n, r, i, a) {
	let o = lr(e), s = o !== e && !/* @__PURE__ */ P(e), c = o[t];
	if (c !== hr[t]) {
		let t = c.apply(e, a);
		return s ? I(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = dr(e);
			l = function(r, i) {
				return n.call(this, t(r), i, e);
			};
		} else n.length > 2 && (l = function(t, r) {
			return n.call(this, t, r, e);
		});
	}
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function _r(e, t, n, r) {
	let i = lr(e), a = i !== e && !/* @__PURE__ */ P(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = dr(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? dr(e)(c) : c;
}
function ei(e, t, n) {
	let r = /* @__PURE__ */ F(e);
	N(r, "iterate", or);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ fa(n[0]) ? (n[0] = /* @__PURE__ */ F(n[0]), r[t](...n)) : i;
}
function ti(e, t, n = []) {
	mn(), rn();
	let r = (/* @__PURE__ */ F(e))[t].apply(e, n);
	return an(), hn(), r;
}
var ni = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ri = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function ii(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ F(this);
	return N(t, "has", e), t.hasOwnProperty(e);
}
var ai = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? aa : ia : i ? ra : na).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = fr[t])) return e;
			if (t === "hasOwnProperty") return ii;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ L(e) ? e : n);
		if ((_(t) ? ri.has(t) : ni(t)) || (r || N(e, "get", t), i)) return o;
		if (/* @__PURE__ */ L(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ ca(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ ca(o) : /* @__PURE__ */ sa(o) : o;
	}
}, oi = class extends ai {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ da(i);
			if (!/* @__PURE__ */ P(n) && !/* @__PURE__ */ da(n) && (i = /* @__PURE__ */ F(i), n = /* @__PURE__ */ F(n)), !a && /* @__PURE__ */ L(i) && !/* @__PURE__ */ L(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ L(e) ? e : r);
		return e === /* @__PURE__ */ F(r) && s && (o ? O(n, i) && sr(e, "set", t, n, i) : sr(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && sr(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && ri.has(t) || N(e, "has", t), n;
	}
	ownKeys(e) {
		return N(e, "iterate", d(e) ? "length" : ir), Reflect.ownKeys(e);
	}
}, si = class extends ai {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, ci = /* @__PURE__ */ new oi(), li = /* @__PURE__ */ new si(), ui = /* @__PURE__ */ new oi(!0), di = (e) => e, fi = (e) => Reflect.getPrototypeOf(e);
function pi(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ F(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? di : t ? pa : I;
		return !t && N(a, "iterate", l ? ar : ir), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function mi(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function hi(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ F(r), a = /* @__PURE__ */ F(n);
			e || (O(n, a) && N(i, "get", n), N(i, "get", a));
			let { has: o } = fi(i), s = t ? di : e ? pa : I;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && N(/* @__PURE__ */ F(t), "iterate", ir), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ F(n), i = /* @__PURE__ */ F(t);
			return e || (O(t, i) && N(r, "has", t), N(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ F(a), s = t ? di : e ? pa : I;
			return !e && N(o, "iterate", ir), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: mi("add"),
		set: mi("set"),
		delete: mi("delete"),
		clear: mi("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ F(this), r = fi(n), i = /* @__PURE__ */ F(e), a = !t && !/* @__PURE__ */ P(e) && !/* @__PURE__ */ da(e) ? i : e;
			return r.has.call(n, a) || O(e, a) && r.has.call(n, e) || O(i, a) && r.has.call(n, i) || (n.add(a), sr(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ P(n) || /* @__PURE__ */ da(n) || (n = /* @__PURE__ */ F(n));
			let r = /* @__PURE__ */ F(this), { has: i, get: a } = fi(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ F(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? O(n, s) && sr(r, "set", e, n, s) : sr(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ F(this), { has: n, get: r } = fi(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ F(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && sr(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ F(this), t = e.size !== 0, n = e.clear();
			return t && sr(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = pi(r, e, t);
	}), n;
}
function gi(e, t) {
	let n = hi(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var _i = { get: /* @__PURE__ */ gi(!1, !1) }, ea = { get: /* @__PURE__ */ gi(!1, !0) }, ta = { get: /* @__PURE__ */ gi(!0, !1) }, na = /* @__PURE__ */ new WeakMap(), ra = /* @__PURE__ */ new WeakMap(), ia = /* @__PURE__ */ new WeakMap(), aa = /* @__PURE__ */ new WeakMap();
function oa(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function sa(e) {
	return /* @__PURE__ */ da(e) ? e : la(e, !1, ci, _i, na);
}
// @__NO_SIDE_EFFECTS__
function ca(e) {
	return la(e, !0, li, ta, ia);
}
function la(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = oa(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function ua(e) {
	return /* @__PURE__ */ da(e) ? /* @__PURE__ */ ua(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function da(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function P(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function fa(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ F(t) : e;
}
var I = (e) => v(e) ? /* @__PURE__ */ sa(e) : e, pa = (e) => v(e) ? /* @__PURE__ */ ca(e) : e;
// @__NO_SIDE_EFFECTS__
function L(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ma(e) {
	return ha(e, !1);
}
function ha(e, t) {
	return /* @__PURE__ */ L(e) ? e : new ga(e, t);
}
var ga = class {
	constructor(e, t) {
		this.dep = new tr(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ F(e), this._value = t ? e : I(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ P(e) || /* @__PURE__ */ da(e);
		e = n ? e : /* @__PURE__ */ F(e), O(e, t) && (this._rawValue = e, this._value = n ? e : I(e), this.dep.trigger());
	}
};
function _a(e) {
	return /* @__PURE__ */ L(e) ? e.value : e;
}
var eo = {
	get: (e, t, n) => t === "__v_raw" ? e : _a(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ L(i) && !/* @__PURE__ */ L(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function to(e) {
	return /* @__PURE__ */ ua(e) ? e : new Proxy(e, eo);
}
var no = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new tr(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
}, ro = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new tr(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = _n - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && M !== this) return nn(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ln(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function io(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new ro(r, i, n);
}
var ao = {}, oo = /* @__PURE__ */ new WeakMap(), so = void 0;
function co(e, t = !1, n = so) {
	if (n) {
		let t = oo.get(n);
		t || oo.set(n, t = []), t.push(e);
	}
}
function lo(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ P(e) || o === !1 || o === 0 ? uo(e, 1) : uo(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ L(e) ? (_ = () => e.value, b = /* @__PURE__ */ P(e)) : /* @__PURE__ */ ua(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ ua(e) || /* @__PURE__ */ P(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ L(e)) return e.value;
		if (/* @__PURE__ */ ua(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			mn();
			try {
				v();
			} finally {
				hn();
			}
		}
		let t = so;
		so = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			so = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => uo(e(), x ? t + 1 : t);
	}
	let S = pt(), C = () => {
		g.stop(), S && S.active && c(S.effects, g);
	}, w = !1;
	if (s && n) {
		let e = n;
		n = (...t) => {
			w = !0;
			try {
				return e(...t);
			} finally {
				C();
			}
		};
	}
	let T = x ? Array(e.length).fill(ao) : ao, ee = (e) => {
		if (!w && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => O(e, T[t])) : O(t, T))) {
					let e = so;
					mn();
					try {
						v && v(), so = g;
						let e = [
							t,
							T === ao ? void 0 : x && T[0] === ao ? [] : T,
							y
						];
						T = t, f ? f(n, 3, e) : n(...e);
					} finally {
						so = e, hn();
					}
				}
			} else g.run();
		}
	};
	return u && u(ee), g = new gt(_), g.scheduler = l ? () => l(ee, !1) : ee, y = (e) => co(e, !1, g), v = g.onStop = () => {
		let e = oo.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			oo.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? ee(!0) : T = g.run() : l ? l(ee.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function uo(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ L(e)) uo(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ ua(e) && !/* @__PURE__ */ da(e) && !/* @__PURE__ */ P(e)) {
			let r = /* @__PURE__ */ F(e);
			N(r, "iterate", or);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				uo(/* @__PURE__ */ L(i) ? i : I(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) uo(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		uo(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) uo(e[r], t, n);
		let r = /* @__PURE__ */ F(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && uo(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function fo(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		po(e, t, n);
	}
}
function R(e, t, n, r) {
	if (h(e)) {
		let i = fo(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			po(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(R(e[a], t, n, r));
		return i;
	}
}
function po(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			mn(), fo(s, null, 10, [
				e,
				i,
				o
			]), hn();
			return;
		}
	}
	mo(e, r, o, i, c);
}
function mo(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var z = [], ho = -1, go = [], _o = null, es = 0, ts = /* @__PURE__ */ Promise.resolve(), ns = null;
function rs(e) {
	let t = ns || ts;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function is(e) {
	let t = ho + 1, n = z.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = z[r], a = fs(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function as(e) {
	if (!(e.flags & 1)) {
		let t = fs(e), n = z[z.length - 1];
		!n || !(e.flags & 2) && t >= fs(n) ? z.push(e) : z.splice(is(t), 0, e), e.flags |= 1, os();
	}
}
function os() {
	ns ||= ts.then(ps);
}
function ss(e) {
	if (!d(e)) _o && e.id === -1 ? _o.splice(es + 1, 0, e) : e.flags & 1 || (go.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) go.push(e[t]);
	os();
}
function cs(e, t, n, r = ho + 1) {
	for (; r < z.length; r++) {
		let n = z[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			z.splice(r, 1), r = e ? r - 1 : ho, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function ls(e, t, n = 0) {
	if (go.length) {
		let e = go, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < go.length; i++) {
				let a = go[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? go[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => fs(e) - fs(t));
		if (go.length = r, _o) {
			for (let e = 0; e < i.length; e++) _o.push(i[e]);
			return;
		}
		for (_o = i, es = 0; es < _o.length; es++) {
			let e = _o[es];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		_o = null, es = 0;
	}
}
var us = !1;
function ds(e, t) {
	if (us) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(go);
	e(), us = !0;
	try {
		cs(void 0, t), ls(void 0, n, t);
	} finally {
		us = !1;
	}
}
var fs = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function ps(e) {
	try {
		for (ho = 0; ho < z.length; ho++) {
			let e = z[ho];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), fo(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; ho < z.length; ho++) {
			let e = z[ho];
			e && (e.flags &= -2);
		}
		ho = -1, z.length = 0, ls(e), ns = null, (z.length || go.length) && ps(e);
	}
}
var B = null, ms = null;
function hs(e) {
	let t = B;
	return B = e, ms = e && e.type.__scopeId || null, t;
}
function gs(e, t = B, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && fm(-1);
		let i = hs(t), a = lm.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = lm.length; e > a; e--) um();
			hs(i), r._d && fm(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function _s(e, n) {
	if (B === null) return e;
	let r = sg(B), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let a = n[e], o = a[0], s = a[1], c = a[2], l = a[3] === void 0 ? t : a[3];
		o && (h(o) && (o = {
			mounted: o,
			updated: o
		}), o.deep && uo(s), i.push({
			dir: o,
			instance: r,
			value: s,
			oldValue: void 0,
			arg: c,
			modifiers: l
		}));
	}
	return e;
}
function ec(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (mn(), R(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), hn());
	}
}
function tc(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function nc(e, t, n = !1) {
	let r = fh();
	if (r || _d) {
		let i = _d ? _d._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var rc = /* @__PURE__ */ Symbol.for("v-scx"), ic = () => nc(rc);
function ac(e, t, n) {
	return oc(e, t, n);
}
function oc(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (eg) {
		if (c === "sync") {
			let e = ic();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Q, m;
	if (p && pt() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new ft());
			e.run(() => mt(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => R(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, W(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : as(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = lo(e, n, u);
	return eg && (f ? f.push(g) : d && g()), g;
}
function sc(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? cc(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = hh(this), s = oc(i, a.bind(r), n);
	return o(), s;
}
function cc(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var lc = /* @__PURE__ */ Symbol("_vte"), uc = (e) => e.__isTeleport, V = /* @__PURE__ */ Symbol("_leaveCb"), dc = /* @__PURE__ */ Symbol("_enterCb");
function fc() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return ru(() => {
		e.isMounted = !0;
	}), ou(() => {
		e.isUnmounting = !0;
	}), e;
}
var H = [Function, Array], pc = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: H,
	onEnter: H,
	onAfterEnter: H,
	onEnterCancelled: H,
	onBeforeLeave: H,
	onLeave: H,
	onAfterLeave: H,
	onLeaveCancelled: H,
	onBeforeAppear: H,
	onAppear: H,
	onAfterAppear: H,
	onAppearCancelled: H
};
function mc(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== K) {
			t = n;
			break;
		}
	}
	return t;
}
var hc = {
	name: "BaseTransition",
	props: pc,
	setup(e, { slots: t }) {
		let n = fh(), r = fc();
		return () => {
			let i = t.default && rl(t.default(), !0), a = i && i.length ? mc(i) : n.subTree ? rh() : void 0;
			if (!a) return;
			let o = /* @__PURE__ */ F(e), { mode: s } = o;
			if (r.isLeaving) return el(a);
			let c = tl(a);
			if (!c) return el(a);
			let l = _c(c, o, r, n);
			c.type !== K && nl(c, l);
			let u = n.subTree && tl(n.subTree);
			if (u && u.type !== K && !gm(u, c) && il(n.subTree)) {
				let e = _c(u, o, r, n);
				if (nl(u, e), s === "out-in" && c.type !== K) return r.isLeaving = !0, e.afterLeave = () => {
					if (r.isLeaving = !1, !(n.job.flags & 8)) {
						if (n.effect.flags & 2) {
							let e = () => {
								n.job.flags & 8 || n.update();
							};
							e.i = n, as(e);
						} else n.update();
					}
					delete e.afterLeave, u = void 0;
				}, el(a);
				s === "in-out" && c.type !== K ? e.delayLeave = (t, n, i) => {
					let a = gc(r, u);
					a[String(u.key)] = u, t[V] = () => {
						n(), t[V] = void 0, delete l.delayedLeave, delete e.delayLeave, u = void 0;
					}, l.delayedLeave = () => {
						i(), delete l.delayedLeave, delete e.delayLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function gc(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function _c(e, t, n, r) {
	let { appear: i, mode: a, persisted: o = !1, onBeforeEnter: s, onEnter: c, onAfterEnter: l, onEnterCancelled: u, onBeforeLeave: f, onLeave: p, onAfterLeave: m, onLeaveCancelled: h, onBeforeAppear: g, onAppear: _, onAfterAppear: v, onAppearCancelled: y } = t, b = String(e.key), x = gc(n, e), S = (e, t) => {
		e && R(e, r, 9, t);
	}, C = (e, t) => {
		let n = t[1];
		S(e, t), d(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, w = {
		mode: a,
		persisted: o,
		beforeEnter(t) {
			let r = s;
			if (!n.isMounted) {
				if (i) r = g || s;
				else return;
			}
			t[V] && t[V](!0);
			let a = x[b];
			if (a && gm(e, a)) {
				let e = a.el[V];
				if (!e) {
					let t = il(a);
					e = t && t.el[V];
				}
				e && e();
			}
			S(r, [t]);
		},
		enter(e) {
			if (e[V]) {
				w.delayedLeave && w.delayedLeave();
				return;
			}
			let t = c, r = l, a = u;
			if (!n.isMounted) {
				if (i) t = _ || c, r = v || l, a = y || u;
				else return;
			}
			let o = !1;
			e[dc] = (t) => {
				o || (o = !0, S(t ? a : r, [e]), w.delayedLeave && w.delayedLeave(), e[dc] = void 0);
			};
			let s = e[dc].bind(null, !1);
			t ? C(t, [e, s]) : s();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[dc] && t[dc](!0), n.isUnmounting) return r();
			S(f, [t]);
			let a = !1;
			t[V] = (n) => {
				a || (a = !0, r(), S(n ? h : m, [t]), t[V] = void 0, x[i] === e && delete x[i]);
			};
			let o = t[V].bind(null, !1);
			x[i] = e, p ? C(p, [t, o]) : o();
		},
		clone(e) {
			let i = _c(e, t, n, r);
			return i.afterLeave = () => {
				w.afterLeave && w.afterLeave();
			}, i.delayLeave = (e, t, n) => {
				w.delayLeave ? w.delayLeave(e, t, n) : n();
			}, i.delayedLeave = () => {
				w.delayedLeave && w.delayedLeave();
			}, i;
		}
	};
	return w;
}
function el(e) {
	if (pl(e)) return e = th(e), e.children = null, e;
}
function tl(e) {
	if (!pl(e)) return uc(e.type) && e.children ? mc(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function nl(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		nl(uc(n.type) && tl(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && nl(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === G && d(e.children)) {
		let n = cf(e.children, !1);
		n && nl(n, t);
	}
}
function rl(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === G ? (o.patchFlag & 128 && i++, r = r.concat(rl(o.children, t, s))) : (t || o.type !== K) && r.push(s == null ? o : th(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
function il(e) {
	if (e.component) return il(e.component.subTree);
	if (e.type === G) {
		let t = d(e.children) && cf(e.children, !1);
		return t ? il(t) : void 0;
	}
	if (e.type !== K) return e;
}
// @__NO_SIDE_EFFECTS__
function al(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function ol(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function sl(e) {
	let n = fh(), r = /* @__PURE__ */ ha(null, !0);
	if (n) {
		let i = n.refs === t ? n.refs = {} : n.refs;
		Object.defineProperty(i, e, {
			enumerable: !0,
			get: () => r.value,
			set: (e) => r.value = e
		});
	}
	return r;
}
function cl(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ll = /* @__PURE__ */ new WeakMap();
function ul(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => ul(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (fl(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && ul(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? sg(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ F(v), b = v === t ? i : (e) => !cl(_, e) && u(y, e), x = (e, t) => !(t && cl(_, t));
	if (m != null && m !== p) {
		if (dl(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ L(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) fo(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ L(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), ll.delete(e);
				};
				t.id = -1, ll.set(e, t), W(t, r);
			} else dl(e), i();
		}
	}
}
function dl(e) {
	let t = ll.get(e);
	t && (t.flags |= 8, ll.delete(e));
}
ue().requestIdleCallback, ue().cancelIdleCallback;
var fl = (e) => !!e.type.__asyncLoader, pl = (e) => e.type.__isKeepAlive;
function ml(e, t) {
	gl(e, "a", t);
}
function hl(e, t) {
	gl(e, "da", t);
}
function gl(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (eu(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) pl(e.parent.vnode) && _l(r, t, n, e), e = e.parent;
	}
}
function _l(e, t, n, r) {
	let i = eu(t, e, r, !0), a = eu("um", () => c(r[t], i), n);
	a.flags = 16;
}
function eu(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			mn();
			let i = hh(n), a = R(t, n, e, r);
			return i(), hn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var tu = (e) => (t, n = Q) => {
	eg && e !== "sp" || eu(e, (...e) => t(...e), n);
}, nu = tu("bm"), ru = tu("m"), iu = tu("bu"), au = tu("u"), ou = tu("bum"), su = tu("um"), cu = tu("sp"), lu = tu("rtg"), uu = tu("rtc");
function du(e, t = Q) {
	eu("ec", e, t);
}
var fu = /* @__PURE__ */ Symbol.for("v-ndc");
function pu(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ ua(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ P(e), s = /* @__PURE__ */ da(e), e = lr(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? pa(I(e[n])) : I(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var mu = (e) => e ? _h(e) ? sg(e) : mu(e.parent) : null, hu = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => mu(e.parent),
	$root: (e) => mu(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => sd(e),
	$forceUpdate: (e) => e.f ||= () => {
		as(e.update);
	},
	$nextTick: (e) => e.n ||= rs.bind(e.proxy),
	$watch: (e) => sc.bind(e)
}), gu = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), _u = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (gu(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else nd && (s[n] = 0);
		}
		let d = hu[n], f, p;
		if (d) return n === "$attrs" && N(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return gu(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || gu(n, c) || u(o, c) || u(i, c) || u(hu, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function ed(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function td(e, t) {
	return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, ed(e), ed(t));
}
var nd = !0;
function rd(e) {
	let t = sd(e), n = e.proxy, i = e.ctx;
	nd = !1, t.beforeCreate && ad(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: ee, renderTriggered: te, errorCaptured: ne, serverPrefetch: E, expose: re, inheritAttrs: D, components: ie, directives: ae, filters: O } = t;
	if (u && id(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ sa(t));
	}
	if (nd = !0, o) for (let e in o) {
		let t = o[e], a = $({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) od(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			tc(t, e[t]);
		});
	}
	f && ad(f, e, "c");
	function k(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (k(nu, p), k(ru, m), k(iu, g), k(au, _), k(ml, y), k(hl, b), k(du, ne), k(uu, ee), k(lu, te), k(ou, S), k(su, w), k(cu, E), d(re)) {
		if (re.length) {
			let t = e.exposed ||= {};
			re.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === r && (e.render = T), D != null && (e.inheritAttrs = D), ie && (e.components = ie), ae && (e.directives = ae), E && ol(e);
}
function id(e, t, n = r) {
	d(e) && (e = dd(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? nc(r.from || n, r.default, !0) : nc(r.from || n) : nc(r), /* @__PURE__ */ L(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ad(e, t, n) {
	R(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function od(e, t, n, r) {
	let i = r.includes(".") ? cc(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && ac(i, n);
	} else if (h(e)) ac(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => od(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && ac(i, r, e);
		}
	}
}
function sd(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => cd(c, e, o, !0)), cd(c, t, o)), v(t) && a.set(t, c), c;
}
function cd(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && cd(e, a, n, !0), i && i.forEach((t) => cd(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ld[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ld = {
	data: ud,
	props: pd,
	emits: pd,
	methods: fd,
	computed: fd,
	beforeCreate: U,
	created: U,
	beforeMount: U,
	mounted: U,
	beforeUpdate: U,
	updated: U,
	beforeDestroy: U,
	beforeUnmount: U,
	destroyed: U,
	unmounted: U,
	activated: U,
	deactivated: U,
	errorCaptured: U,
	serverPrefetch: U,
	components: fd,
	directives: fd,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = U(e[r], t[r]);
		return n;
	},
	provide: ud,
	inject: function(e, t) {
		return fd(dd(e), dd(t));
	}
};
function ud(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function dd(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function U(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function fd(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function pd(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), ed(e), ed(t ?? {})) : t;
}
function md() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var hd = 0;
function gd(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = md(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: hd++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: lg,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || Z(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, sg(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (R(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = _d;
				_d = l;
				try {
					return e();
				} finally {
					_d = t;
				}
			}
		};
		return l;
	};
}
var _d = null;
function ef(e, n, r = t) {
	let i = fh(), a = E(n), o = D(n), s = tf(e, a), c = function(e) {
		return new no(e);
	}((s, c) => {
		let l, u = t, d;
		return function(e, t) {
			return oc(e, null, { flush: "sync" });
		}(() => {
			let t = e[a];
			O(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!O(s, l) && !(u !== t && O(e, u))) return;
				let f = i.vnode.props, p = !!(f && (n in f || a in f || o in f) && (`onUpdate:${n}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${n}`, s), O(e, u) && (O(e, s) && !O(s, d) || p && u !== t && !O(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || t : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var tf = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${D(t)}Modifiers`];
function nf(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && tf(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(se)));
	let c, l = i[c = ae(n)] || i[c = ae(E(n))];
	!l && o && (l = i[c = ae(D(n))]), l && R(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, R(u, e, 6, a);
	}
}
var rf = /* @__PURE__ */ new WeakMap();
function af(e, t, n = !1) {
	let r = n ? rf : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = af(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function of(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, D(t)) || u(e, t));
}
function sf(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = hs(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ih(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = ih(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : lf(c);
		}
	} catch (t) {
		lm.length = 0, po(t, e, 1), v = Z(K);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = uf(y, a)), b = th(b, y, !1, !0));
	}
	return n.dirs && (b = th(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && nl(uc(b.type) && tl(b) || b, n.transition), v = b, hs(_), v;
}
function cf(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (hm(r)) {
			if (r.type !== K || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var lf = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, uf = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function df(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ff(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (pf(o, r, n) && !of(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ff(r, o, l) : !!o;
	return !1;
}
function ff(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || pf(t, e, a) && !of(n, a)) return !0;
	}
	return !1;
}
function pf(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !ot(r, i) : r !== i;
}
function mf({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var hf = {}, gf = () => Object.create(hf), _f = (e) => Object.getPrototypeOf(e) === hf;
function ep(e, t, n, r = !1) {
	let i = {}, a = gf();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), np(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return la(e, !1, ui, ea, ra);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function tp(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ F(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (of(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = E(o);
						i[t] = rp(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		np(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = D(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = rp(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && sr(e.attrs, "set", "");
}
function np(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = E(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : of(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ F(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = rp(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function rp(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = hh(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === D(n)) && (r = !0));
	}
	return r;
}
var ip = /* @__PURE__ */ new WeakMap();
function ap(e, r, i = !1) {
	let a = i ? ip : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = ap(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = E(c[e]);
		op(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = E(e);
		if (op(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function op(e) {
	return e[0] !== "$" && !T(e);
}
var sp = (e) => e === "_" || e === "_ctx" || e === "$stable", cp = (e) => d(e) ? e.map(ih) : [ih(e)], lp = (e, t, n) => {
	if (t._n) return t;
	let r = gs((...e) => cp(t(...e)), n);
	return r._c = !1, r;
}, up = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (sp(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = lp(n, i, r);
		else if (i != null) {
			let e = cp(i);
			t[n] = () => e;
		}
	}
}, dp = (e, t) => {
	let n = cp(t);
	e.slots.default = () => n;
}, fp = (e, t, n) => {
	for (let r in t) (n || !sp(r)) && (e[r] = t[r]);
}, pp = (e, t, n) => {
	let r = e.slots = gf();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (fp(r, t, n), n && oe(r, "_", e, !0)) : up(t, r);
	} else t && dp(e, t);
}, mp = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : fp(a, n, r) : (o = !n.$stable, up(n, a)), s = n;
	} else n && (dp(e, n), s = { default: 1 });
	if (o) for (let e in a) !sp(e) && s[e] == null && delete a[e];
}, W = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : ss(e);
};
function hp(e, i) {
	let a = ue();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !gm(e, t) && (i = tt(e), me(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case sm:
				y(e, t, r, i);
				break;
			case K:
				b(e, t, r, i);
				break;
			case cm:
				e ?? x(t, r, i, s);
				break;
			case G:
				ie(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? ae(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, rt);
		}
		d != null && a ? ul(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && ul(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), E(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ne(e.children, d, null, r, i, gp(e, a), s, u), _ && ec(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ch(f, r, e);
		}
		_ && ec(e, null, r, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[om] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && W(() => {
			try {
				f && ch(f, r, e), v && g.enter(d), _ && ec(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || am(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ne = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ah(e[l]) : ih(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, E = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && _p(r, !1), (g = h.onVnodeBeforeUpdate) && ch(g, r, n, e), f && ec(n, e, r, "beforeUpdate"), r && _p(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? re(e.dynamicChildren, d, l, r, i, gp(n, a), o) : s || le(e, n, l, null, r, i, gp(n, a), o, !1), u > 0) {
			if (u & 16) D(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && D(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && W(() => {
			g && ch(g, r, n, e), f && ec(n, e, r, "updated");
		}, i);
	}, re = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || im(c), d = u && (c.type === G || !gm(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, D = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ie = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ne(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (re(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && em(e, t, !0)) : le(e, t, n, f, i, a, s, c, l);
	}, ae = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : O(t, n, r, i, a, o, c) : oe(e, t, c);
	}, O = (e, t, n, r, i, a, o) => {
		let s = e.component = dh(e, r, i);
		if (pl(e) && (s.ctx.renderer = rt), tg(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, se, o, a), !e.el) {
				let r = s.subTree = Z(K);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else se(s, e, t, n, i, a, o);
	}, oe = (e, t, n) => {
		let r = t.component = e.component;
		if (df(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ce(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, se = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = nm(e);
					if (n) {
						t && (t.el = c.el, ce(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? W(t, i) : l());
							};
							t.flags = 48, W(t, i);
						});
						return;
					}
				}
				let u = t, d;
				_p(e, !1), t ? (t.el = c.el, ce(e, t, o)) : t = c, n && k(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ch(d, s, t, c), _p(e, !0);
				let f = sf(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || im(p)), tt(p), e, i, a), t.el = f.el, u === null && mf(e, f.el), r && W(r, i), (d = t.props && t.props.onVnodeUpdated) && W(() => ch(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = fl(t);
				if (_p(e, !1), l && k(l), !m && (o = c && c.onVnodeBeforeMount) && ch(o, d, t), _p(e, !0), s && at) {
					let t = () => {
						e.subTree = sf(e), at(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = sf(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && W(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					W(() => ch(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && fl(d.vnode) && d.vnode.shapeFlag & 256) && e.a && W(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new gt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => as(u), _p(e, !0), l();
	}, ce = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, tp(e, t.props, r, n), mp(e, t.children, n), mn(), cs(e), hn();
	}, le = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				fe(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				de(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && et(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? fe(l, d, n, r, i, a, o, s, c) : et(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ne(d, n, r, i, a, o, s, c));
	}, de = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? ah(t[p]) : ih(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? et(e, a, o, !0, !1, f) : ne(t, r, i, a, o, s, c, l, f);
	}, fe = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ah(t[u]) : ih(t[u]);
			if (gm(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ah(t[p]) : ih(t[p]);
			if (gm(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ah(t[u]) : ih(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) me(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ah(t[u]) : ih(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u], i;
				if (y >= b) me(n, a, o, !0);
				else {
					if (n.key != null) i = g.get(n.key);
					else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && gm(n, t[_])) {
						i = _;
						break;
					}
					i === void 0 ? me(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
				}
			}
			let w = x ? tm(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || im(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? pe(n, r, p, 2) : _--);
			}
		}
	}, pe = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) pe(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, rt);
		else if (c === G) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) pe(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === cm) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[V] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), W(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[V];
					a._isLeaving && a[V](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, me = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (mn(), ul(s, null, n, e, !0), hn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !fl(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ch(_, t, e), u & 6) _e(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && ec(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, rt, r) : l && !l.hasOnce && (a !== G || d > 0 && d & 64) ? et(l, t, n, !1, !0) : (a === G && d & 384 || !i && u & 16) && et(c, t, n), r && he(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && W(() => {
			_ && ch(_, t, e), h && ec(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, he = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === G;
		if (a && !i) {
			ge(n, r);
			return;
		}
		if (t === cm) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? il(e) : e, c = () => {
			a ? m(n) && ge(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ge = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, _e = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		rm(c), rm(l), r && k(r), i.stop(), a ? (a.flags |= 8, me(o, e, t, n)) : o && (o.transition = e.vnode.transition, me(o, e, t, n)), s && W(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, W(u, t);
	}, et = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) me(e[o], t, n, r, i);
	}, tt = (e) => {
		if (e.shapeFlag & 6) return tt(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[lc];
		return n ? h(n) : t;
	}, nt = (e, t, n) => {
		ds(() => {
			e == null ? t._vnode && me(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : uh);
	}, rt = {
		p: v,
		um: me,
		m: pe,
		r: he,
		mt: O,
		mc: ne,
		pc: le,
		pbc: re,
		n: tt,
		o: e
	}, it, at;
	return i && ([it, at] = i(rt)), {
		render: nt,
		hydrate: it,
		createApp: gd(nt, it)
	};
}
function gp({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function _p({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function em(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ah(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && em(t, a)), a.type === sm && (a.patchFlag === -1 && (a = i[e] = ah(a)), a.el = t.el), a.type === cm && (a = i[e] = ah(a), a.el = t.el, a.anchor = t.anchor), a.type === K && !a.el && (a.el = t.el);
	}
}
function tm(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function nm(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : nm(t);
}
function rm(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function im(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return im(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? im(n.activeBranch) : null;
}
var am = (e) => e.__isSuspense, om = /* @__PURE__ */ Symbol("_deferredEnter"), G = /* @__PURE__ */ Symbol.for("v-fgt"), sm = /* @__PURE__ */ Symbol.for("v-txt"), K = /* @__PURE__ */ Symbol.for("v-cmt"), cm = /* @__PURE__ */ Symbol.for("v-stc"), lm = [], q = null;
function J(e = !1) {
	lm.push(q = e ? null : []);
}
function um() {
	lm.pop(), q = lm[lm.length - 1] || null;
}
var dm = 1;
function fm(e, t = !1) {
	dm += e, e < 0 && q && t && (q.hasOnce = !0);
}
function pm(e) {
	return e.dynamicChildren = dm > 0 ? q || n : null, um(), dm > 0 && q && q.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return pm(X(e, t, n, r, i, a, !0));
}
function mm(e, t, n, r, i) {
	return pm(Z(e, t, n, r, i, !0));
}
function hm(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function gm(e, t) {
	return e.type === t.type && e.key === t.key;
}
var _m = ({ key: e }) => e ?? null, eh = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ L(e) || h(e) ? {
	i: B,
	r: e,
	k: t,
	f: !!n
} : e);
function X(e, t = null, n = null, r = 0, i = null, a = e === G ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && _m(t),
		ref: t && eh(t),
		scopeId: ms,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: B
	};
	return s ? (oh(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), dm > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var Z = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== fu || (e = K), hm(e)) {
		let r = th(e, t, !0);
		if (n && oh(r, n), dm > 0 && !a && q) {
			let t = r.shapeFlag & 6 ? q.indexOf(e) : -1;
			t > -1 ? q[t] = r : q.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ fa(e) ? s({}, e) : _f(e) ? s({}, e[ag] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = ge(e)), v(n) && (/* @__PURE__ */ fa(n) && !d(n) && (n = s({}, n)), t.style = de(n));
	}
	let c = g(e) ? 1 : am(e) ? 128 : uc(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return X(e, t, n, r, i, c, a, !0);
};
function th(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? sh(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && _m(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(eh(t)) : [a, eh(t)] : eh(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== G ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && th(e.ssContent),
		ssFallback: e.ssFallback && th(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && nl(u, c.clone(u)), u;
}
function nh(e = " ", t = 0) {
	return Z(sm, null, e, t);
}
function rh(e = "", t = !1) {
	return t ? (J(), mm(K, null, e)) : Z(K, null, e);
}
function ih(e) {
	return e == null || typeof e == "boolean" ? Z(K) : d(e) ? Z(G, null, e.slice()) : hm(e) ? ah(e) : Z(sm, null, String(e));
}
function ah(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : th(e);
}
function oh(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), oh(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !_f(t) ? t._ctx = B : r === 3 && B && (B.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			oh(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: B
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [nh(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function sh(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = ge([t.class, r.class]));
		else if (e === "style") t.style = de([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ch(e, t, n, r = null) {
	R(e, t, 7, [n, r]);
}
var lh = /* @__PURE__ */ md(), uh = 0;
function dh(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || lh, o = {
		uid: uh++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new ft(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: ap(i, a),
		emitsOptions: af(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = nf.bind(null, o), e.ce && e.ce(o), o;
}
var Q = null, fh = () => Q || B, ph, mh;
{
	let e = ue(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ph = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), mh = t("__VUE_SSR_SETTERS__", (e) => eg = e);
}
var hh = (e) => {
	let t = Q;
	return ph(e), e.scope.on(), () => {
		e.scope.off(), ph(t);
	};
}, gh = () => {
	Q && Q.scope.off(), ph(null);
};
function _h(e) {
	return e.vnode.shapeFlag & 4;
}
var eg = !1;
function tg(e, t = !1, n = !1) {
	t && mh(t);
	let { props: r, children: i } = e.vnode, a = _h(e);
	ep(e, r, a, t), pp(e, i, n || t);
	let o = a ? ng(e, t) : void 0;
	return t && mh(!1), o;
}
function ng(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, _u);
	let { setup: r } = n;
	if (r) {
		mn();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, og),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = hh(e), a = fo(r, e, 0, [e.props, n]), o = y(a);
		if (hn(), i(), (o || e.sp) && !fl(e) && ol(e), o) {
			if (a.then(gh, gh), t) return a.then((n) => {
				mh(!0);
				try {
					rg(e, n, t);
				} finally {
					mh(!1);
				}
			}).catch((t) => {
				po(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else rg(e, a, t);
	} else ig(e, t);
}
function rg(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = to(t)), ig(e, n);
}
function ig(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = hh(e);
		mn();
		try {
			rd(e);
		} finally {
			hn(), t();
		}
	}
}
var ag = /* @__PURE__ */ Symbol(), og = { get(e, t) {
	return N(e, "get", ""), t === ag ? e : e[t];
} };
function sg(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(to((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && oe(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in hu) return hu[n](e);
		},
		has(e, t) {
			return t in e || t in hu;
		}
	}) : e.proxy;
}
var $ = (e, t) => /* @__PURE__ */ io(e, t, eg);
function cg(e, t, n) {
	try {
		fm(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? hm(t) ? Z(e, null, [t]) : Z(e, t) : Z(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && hm(n) && (n = [n]), Z(e, t, n));
	} finally {
		fm(1);
	}
}
var lg = "3.5.48", ug = void 0, dg = typeof window < "u" && window.trustedTypes;
if (dg) try {
	ug = /* @__PURE__ */ dg.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var fg = ug ? (e) => ug.createHTML(e) : (e) => e, pg = "http://www.w3.org/2000/svg", mg = "http://www.w3.org/1998/Math/MathML", hg = typeof document < "u" ? document : null, gg = hg && /* @__PURE__ */ hg.createElement("template"), _g = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? hg.createElementNS(pg, e) : t === "mathml" ? hg.createElementNS(mg, e) : n ? hg.createElement(e, { is: n }) : hg.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => hg.createTextNode(e),
	createComment: (e) => hg.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => hg.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			gg.innerHTML = fg(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = gg.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, e_ = "transition", t_ = "animation", n_ = /* @__PURE__ */ Symbol("_vtc"), r_ = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, i_ = /* @__PURE__ */ s({}, pc, r_), a_ = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = i_, e))((e, { slots: t }) => cg(hc, c_(e), t)), o_ = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, s_ = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function c_(e) {
	let t = {};
	for (let n in e) n in r_ || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = l_(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, ee = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, f_(e, t ? d : c), f_(e, t ? u : o), n && n();
	}, te = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, f_(e, f), f_(e, m), f_(e, p), t && t();
	}, ne = (e) => (t, n) => {
		let i = e ? w : y, o = () => {
			t._enterResolve === o && ee(t, e, n);
		};
		t._enterResolve = o, o_(i, [t, o]), p_(() => {
			f_(t, e ? l : a), t._enterResolve === o && (d_(t, e ? d : c), s_(i) || h_(t, r, g, o));
		});
	};
	return s(t, {
		onBeforeEnter(e) {
			o_(v, [e]), d_(e, a), d_(e, o);
		},
		onBeforeAppear(e) {
			o_(C, [e]), d_(e, l), d_(e, u);
		},
		onEnter: ne(!1),
		onAppear: ne(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && te(e, t);
			};
			e._leaveResolve = n, d_(e, f), e._enterCancelled ? (d_(e, p), t1(e)) : (t1(e), d_(e, p)), p_(() => {
				e._leaveResolve === n && (f_(e, f), d_(e, m), s_(x) || h_(e, r, _, n));
			}), o_(x, [e, n]);
		},
		onEnterCancelled(e) {
			ee(e, !1, void 0, !0), o_(b, [e]);
		},
		onAppearCancelled(e) {
			ee(e, !0, void 0, !0), o_(T, [e]);
		},
		onLeaveCancelled(e) {
			te(e), o_(S, [e]);
		}
	});
}
function l_(e) {
	if (e == null) return null;
	if (v(e)) return [u_(e.enter), u_(e.leave)];
	{
		let t = u_(e);
		return [t, t];
	}
}
function u_(e) {
	return ce(e);
}
function d_(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[n_] || (e[n_] = /* @__PURE__ */ new Set())).add(t);
}
function f_(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[n_];
	n && (n.delete(t), n.size || (e[n_] = void 0));
}
function p_(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var m_ = 0;
function h_(e, t, n, r) {
	let i = e._endId = ++m_, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = g_(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function g_(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${e_}Delay`), a = r(`${e_}Duration`), o = __(i, a), s = r(`${t_}Delay`), c = r(`${t_}Duration`), l = __(s, c), u = null, d = 0, f = 0;
	t === e_ ? o > 0 && (u = e_, d = o, f = a.length) : t === t_ ? l > 0 && (u = t_, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? e_ : t_ : null, f = u ? u === e_ ? a.length : c.length : 0);
	let p = u === e_ && /\b(?:transform|all)(?:,|$)/.test(r(`${e_}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function __(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => e1(t) + e1(e[n])));
}
function e1(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function t1(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
var n1 = /* @__PURE__ */ Symbol("_vod"), r1 = /* @__PURE__ */ Symbol("_vsh"), i1 = /* @__PURE__ */ Symbol(""), a1 = /(?:^|;)\s*display\s*:/;
function o1(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? c1(r, t, "");
			}
			else for (let e in t) n[e] ?? c1(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? c1(r, i, "") : f1(e, i, !g(t) && t ? t[i] : void 0, o) || c1(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[i1];
			e && (n += ";" + e), r.cssText = n, a = a1.test(n);
		}
	} else t && e.removeAttribute("style");
	n1 in e && (i && t === n || (e[n1] = a ? r.display : ""), e[r1] && (r.display = "none"));
}
var s1 = /\s*!important$/;
function c1(e, t, n) {
	if (d(n)) n.forEach((n) => c1(e, t, n));
	else if (n ??= "", t.startsWith("--")) s1.test(n) ? e.setProperty(t, n.replace(s1, ""), "important") : e.setProperty(t, n);
	else {
		let r = d1(e, t);
		s1.test(n) ? e.setProperty(D(r), n.replace(s1, ""), "important") : e[r] = n;
	}
}
var l1 = [
	"Webkit",
	"Moz",
	"ms"
], u1 = {};
function d1(e, t) {
	let n = u1[t];
	if (n) return n;
	let r = E(t);
	if (r !== "filter" && r in e) return u1[t] = r;
	r = ie(r);
	for (let n = 0; n < l1.length; n++) {
		let i = l1[n] + r;
		if (i in e) return u1[t] = i;
	}
	return t;
}
function f1(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var p1 = "http://www.w3.org/1999/xlink";
function m1(e, t, n, r, i, a = et(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(p1, t.slice(6, t.length)) : e.setAttributeNS(p1, t, n) : n == null || a && !tt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function h1(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? fg(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = tt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function g1(e, t, n, r) {
	e.addEventListener(t, n, r);
}
var _1 = /* @__PURE__ */ Symbol("_vei");
function e0(e, t, n, r, i = null) {
	let a = e[_1] || (e[_1] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = r0(t);
		r ? g1(e, n, a[t] = s0(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var t0 = /(Once|Passive|Capture)$/, n0 = /^on:?(?:Once|Passive|Capture)$/;
function r0(e) {
	let t, n;
	for (; (n = e.match(t0)) && !n0.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : D(e.slice(2)), t];
}
var i0 = 0, a0 = /* @__PURE__ */ Promise.resolve(), o0 = () => i0 ||= (a0.then(() => i0 = 0), Date.now());
function s0(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && R(e, t, 5, a);
			}
		} else R(r, t, 5, [e]);
	};
	return n.value = e, n.attached = o0(), n;
}
var c0 = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, l0 = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[n_];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? o1(e, n, r) : a(t) ? o(t) || e0(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : u0(e, t, r, c)) ? (h1(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || m1(e, t, r, c, s, t !== "value")) : e._isVueCE && (d0(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? h1(e, E(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), m1(e, t, r, c));
};
function u0(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && c0(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return c0(t) && g(n) ? !1 : t in e;
}
function d0(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = E(t);
	return Array.isArray(n) ? n.some((e) => E(e) === r) : Object.keys(n).some((e) => E(e) === r);
}
var f0 = {}, p0 = typeof HTMLElement < "u" ? HTMLElement : class {}, m0 = class e extends p0 {
	constructor(e, t = {}, n = sv) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== sv ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, rs(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !d(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = ce(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[E(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._connected && this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) u(this, e) || Object.defineProperty(this, e, { get: () => _a(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = d(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(E)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : f0, r = E(e);
		t && this._numberProps && this._numberProps[r] && (n = ce(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === f0 ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(D(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(D(e), t + "") : t || this.removeAttribute(D(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), ov(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = Z(this._def, s(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, C(t[0]) ? s({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), D(e) !== e && t(D(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1), i;
					for (e.setAttribute(n, ""); i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
}, h0 = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => k(t, e) : t;
}, g0 = /* @__PURE__ */ Symbol("_assign"), _0 = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, g1(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? se(nv(e)) : nv(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[g0](i);
			} finally {
				rs(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[g0] = h0(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		tv(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[g0] = h0(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && ev(t, r[1], r[0]) || tv(e, t, n);
	}
};
function ev(e, t, n) {
	if (!n || d(e)) return ot(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function tv(e, t, n = !1) {
	let r = e.multiple, i = d(t);
	if (!r || i || p(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = nv(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : st(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(se(s));
			} else if (ot(nv(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function nv(e) {
	return "_value" in e ? e._value : e.value;
}
var rv = /* @__PURE__ */ s({ patchProp: l0 }, _g), iv;
function av() {
	return iv ||= function(e) {
		return hp(e);
	}(rv);
}
var ov = ((...e) => {
	av().render(...e);
}), sv = ((...e) => {
	let t = av().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = g(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, cv(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function cv(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// src/components/load-dguv-components.ts
async function lv(e) {
	if (typeof e == "string") {
		if (customElements.get(e)) return;
	} else if (e.every((e) => customElements.get(e))) return;
	await import("./dguv-elements-DMc6OAQJ.js"), typeof e == "string" ? await customElements.whenDefined(e) : await Promise.all(e.map((e) => customElements.whenDefined(e)));
}
// src/components/LoadingIndicator.vue?vue&type=script&setup=true&lang.ts
var uv = ["variant", "label"], dv = /* @__PURE__ */ al({
	__name: "LoadingIndicator",
	props: {
		variant: {},
		label: { default: "Antwort wird generiert" }
	},
	setup(e) {
		let t = /* @__PURE__ */ ma(!1);
		return ru(async () => {
			await lv("dguv-loading-indicator"), t.value = !0;
		}), (t, n) => (J(), Y("dguv-loading-indicator", {
			variant: e.variant,
			label: e.label
		}, null, 8, uv));
	}
}), fv = { class: "vur-documents-list__item" }, pv = ["href"], mv = { class: "vur-documents-list__item-content" }, hv = { class: "vur-documents-list__article-id" }, gv = { class: "vur-documents-list__title" }, _v = { class: "vur-documents-list__item-dates" }, ey = { key: 0 }, ty = { key: 1 }, ny = {
	key: 0,
	class: "vur-documents-list__load-results"
}, ry = {
	key: 0,
	class: "vur-documents-list__matches"
}, iy = { key: 0 }, ay = ["aria-expanded"], oy = {
	key: 0,
	class: "ph ph-caret-down"
}, sy = {
	key: 1,
	class: "ph ph-caret-up"
}, cy = { key: 2 }, ly = { key: 3 }, uy = /*@__PURE__*/ al({
	__name: "SearchResult",
	props: {
		expanded: { type: Boolean },
		query: {},
		doc: {},
		matches: {}
	},
	emits: [
		"updateMatches",
		"expand",
		"collapse"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ ma(!1);
		function a(e) {
			return new Date(e).toLocaleDateString("de-DE", {
				year: "numeric",
				month: "long",
				day: "2-digit"
			});
		}
		let o;
		async function s() {
			o?.abort(), i.value = !1;
			let { query: e, doc: t, matches: a } = n;
			if (!e || a) return;
			let s = new AbortController();
			o = s;
			let c = setTimeout(() => {
				s.signal.aborted || (i.value = !0);
			}, 200);
			try {
				let n = new URL("@search_highlights", t.url + "/");
				n.searchParams.set("query", e);
				let i = await fetch(n, {
					headers: { Accept: "application/json" },
					signal: s.signal
				});
				if (!i.ok) {
					console.error("Failed to get highlights", i);
					return;
				}
				let a = await i.json();
				s.signal.aborted || r("updateMatches", t.uid, a.matches);
			} catch (e) {
				s.signal.aborted || console.error("Failed to get highlights", e);
			} finally {
				clearTimeout(c), o === s && (o = void 0, i.value = !1);
			}
		}
		return ou(() => o?.abort()), ru(s), ac([() => n.query, () => n.doc.uid], s), (t, n) => (J(), Y("div", fv, [
			X("a", {
				href: e.doc.url || "#",
				class: "text-black text-decoration-none"
			}, [X("div", mv, [X("p", hv, A(e.doc.article_id), 1), X("h3", gv, A(e.doc.title), 1)]), X("div", _v, [e.doc.pub_date ? (J(), Y("div", ey, [n[1] ||= X("span", null, "Ausgabedatum: ", -1), X("strong", null, A(a(e.doc.pub_date)), 1)])) : rh("", !0), e.doc.pub_date_updated ? (J(), Y("div", ty, [n[2] ||= X("span", null, "Aktualisierte Fassung: ", -1), X("strong", null, A(a(e.doc.pub_date_updated)), 1)])) : rh("", !0)])], 8, pv),
			i.value ? (J(), Y("div", ny, [Z(dv, { variant: "typing" })])) : rh("", !0),
			Z(a_, { name: "highlights" }, {
				default: gs(() => [e.matches?.length ? (J(), Y("div", ry, [(J(!0), Y(G, null, pu([{
					key: "preview",
					matches: e.matches.slice(0, 3)
				}, {
					key: "additional",
					matches: e.matches.slice(3)
				}], (t) => (J(), mm(a_, {
					key: t.key,
					name: "additional-matches"
				}, {
					default: gs(() => [t.key === "preview" || e.expanded && t.matches.length ? (J(), Y("div", iy, [X("div", null, [(J(!0), Y(G, null, pu(t.matches, (e) => (J(), Y("p", {
						key: JSON.stringify(e),
						class: "vur-documents-list__snippet"
					}, [
						n[3] ||= X("span", null, "... ", -1),
						X("span", null, A(e.snippet.substring(0, e.mark_start ?? e.start)), 1),
						X("mark", null, [
							nh(A(e.snippet.substring(e.mark_start ?? e.start, e.start)), 1),
							X("strong", null, A(e.snippet.substring(e.start, e.end)), 1),
							nh(A(e.snippet.substring(e.end, e.mark_end ?? e.end)), 1)
						]),
						X("span", null, A(e.snippet.substring(e.mark_end ?? e.end)), 1),
						n[4] ||= X("span", null, " ...", -1)
					]))), 128))])])) : rh("", !0)]),
					_: 2
				}, 1024))), 128)), e.matches.length > 3 ? (J(), Y("button", {
					key: 0,
					type: "button",
					"aria-expanded": e.expanded,
					class: "vur-documents-list__show-more",
					onClick: n[0] ||= (t) => e.expanded ? r("collapse") : r("expand")
				}, [e.expanded ? (J(), Y("i", sy)) : (J(), Y("i", oy)), e.expanded ? (J(), Y("span", ly, "Weniger anzeigen")) : (J(), Y("span", cy, A(e.matches.length - 3) + " weitere Fundstellen anzeigen", 1))], 8, ay)) : rh("", !0)])) : rh("", !0)]),
				_: 1
			})
		]));
	}
}), dy = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, fy = /*#__PURE__*/ dy(uy, [["__scopeId", "data-v-982370b9"]]), py = ["id", "for"], my = [
	"input-id",
	"labelledby",
	".options",
	".value"
], hy = {
	key: 1,
	disabled: ""
}, gy = /* @__PURE__ */ al({
	__name: "MultiSelect",
	props: /*@__PURE__*/ td({
		id: {},
		label: {},
		options: {}
	}, {
		modelValue: { default: () => [] },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = /* @__PURE__ */ ma(!1);
		ru(async () => {
			await lv("dguv-multi-select"), t.value = !0;
		});
		let n = e, r = function() {
			let e = fh();
			return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
		}(), i = $(() => n.id ?? `multi-select-${r}`), a = ef(e, "modelValue"), o = $(() => n.options.map((e) => ({
			value: e,
			label: e
		}))), s = $(() => JSON.stringify(n.options)), c = sl("element");
		ac(c, (e, t, n) => {
			e && (e.addEventListener("valueChange", l), n(() => e.removeEventListener("valueChange", l)));
		}, { flush: "post" }), ac(s, () => {
			let e = n.options, t = a.value.filter((t) => e.includes(t));
			t.length !== a.value.length && (a.value = t);
		});
		function l(e) {
			a.value = e.detail;
		}
		return (n, r) => (J(), Y("div", null, [X("label", {
			id: `${i.value}-label`,
			for: `${i.value}-multi-select`
		}, A(e.label), 9, py), t.value ? (J(), Y("dguv-multi-select", {
			key: 0,
			ref_key: "element",
			ref: c,
			"input-id": `${i.value}-multi-select`,
			labelledby: `${i.value}-label`,
			".options": o.value,
			".value": a.value,
			placeholder: "Auswählen"
		}, null, 40, my)) : (J(), Y("input", hy))]));
	}
}), _y = [
	"rubrik",
	"fachbereich",
	"sachgebiet"
], e2 = { class: "vur-filter-section" }, t2 = { class: "vur-filter-section__filters" }, n2 = { class: "vur-filter-section__header d-flex flex-wrap align-items-baseline justify-content-between gap-3" }, r2 = { class: "vur-filter-section__sorting d-flex flex-wrap align-items-center justify-content-between gap-3" }, i2 = {
	"aria-live": "polite",
	"aria-atomic": "true"
}, a2 = { class: "vur-filter-section__results-count" }, o2 = { class: "vur-filter-section__sort d-flex align-items-center gap-3" }, s2 = ["selected"], c2 = ["selected"], l2 = ["selected"], u2 = ["selected"], d2 = /*#__PURE__*/ dy(/* @__PURE__ */ al({
	__name: "SearchFilters",
	props: /*@__PURE__*/ td({
		filters: {},
		filterHeading: {},
		hideRelevance: { type: Boolean },
		totalCount: {},
		filteredCount: {}
	}, {
		sortBy: { required: !0 },
		sortByModifiers: {}
	}),
	emits: /*@__PURE__*/ td(["selection-change"], ["update:sortBy"]),
	setup(e, { emit: t }) {
		let n = e, r = ef(e, "sortBy"), i = t;
		function a(e, t) {
			let r = {
				rubrik: [],
				fachbereich: [],
				sachgebiet: []
			};
			for (let i of n.filters) r[i.id] = i.id === e ? t : i.selected;
			i("selection-change", r);
		}
		return (t, n) => (J(), Y("section", e2, [X("div", t2, [X("div", n2, [X("h2", null, A(e.filterHeading), 1), n[1] ||= X("p", { class: "small" }, "Mehrfachauswahl erweitert die Trefferliste.", -1)]), X("div", {
			class: "vur-filter-section__filterlist",
			style: de({ "--filter-columns": e.filters.length })
		}, [(J(!0), Y(G, null, pu(e.filters, (e) => (J(), mm(gy, {
			key: e.id,
			id: e.id,
			label: e.label,
			options: e.options,
			"model-value": e.selected,
			class: ge(["form-group", { "flex-fill": e.id === "sachgebiet" }]),
			"onUpdate:modelValue": (t) => a(e.id, t)
		}, null, 8, [
			"id",
			"label",
			"options",
			"model-value",
			"class",
			"onUpdate:modelValue"
		]))), 128))], 4)]), X("div", r2, [X("div", i2, [
			X("strong", null, A(e.totalCount), 1),
			n[3] ||= nh(" Dokumente ", -1),
			n[4] ||= X("span", { "aria-hidden": "true" }, " • ", -1),
			X("span", a2, [X("strong", null, A(e.filteredCount), 1), n[2] ||= nh(" nach Filtern ", -1)])
		]), X("label", o2, [n[5] ||= X("strong", null, "Sortieren nach", -1), _s(X("select", {
			"onUpdate:modelValue": n[0] ||= (e) => r.value = e,
			class: "form-select"
		}, [
			e.hideRelevance ? rh("", !0) : (J(), Y("option", {
				key: 0,
				value: "score",
				selected: r.value === "score"
			}, " Relevanz ", 8, s2)),
			X("option", {
				value: "article_id",
				selected: r.value === "article_id"
			}, "Nummer", 8, c2),
			X("option", {
				value: "title",
				selected: r.value === "title"
			}, "Titel", 8, l2),
			X("option", {
				value: "pub_date",
				selected: r.value === "pub_date"
			}, "Ausgabedatum", 8, u2)
		], 512), [[_0, r.value]])])])]));
	}
}), [["__scopeId", "data-v-5d754ae1"]]);
// src/helpers.ts
function f2(e, t) {
	return t.some((t) => e.includes(t));
}
// src/components/PaginationWidget.vue?vue&type=script&setup=true&lang.ts
var p2 = {
	class: "pagination",
	"aria-label": "Seitennavigation"
}, m2 = ["disabled"], h2 = ["disabled"], g2 = [
	"aria-current",
	"aria-label",
	"onClick"
], _2 = {
	key: 1,
	class: "btn outlined",
	disabled: "",
	"aria-hidden": "true"
}, e4 = ["disabled"], t4 = ["disabled"], n4 = /*#__PURE__*/ dy(/* @__PURE__ */ al({
	__name: "PaginationWidget",
	props: /*@__PURE__*/ td({ totalPages: {} }, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = ef(e, "modelValue"), r = $(() => {
			let e = t.totalPages, r = n.value;
			return e <= 7 ? Array.from({ length: e }, (e, t) => t + 1) : r <= 4 ? [
				1,
				2,
				3,
				4,
				5,
				"end-gap",
				e
			] : r >= e - 3 ? [
				1,
				"start-gap",
				e - 4,
				e - 3,
				e - 2,
				e - 1,
				e
			] : [
				1,
				"start-gap",
				r - 1,
				r,
				r + 1,
				"end-gap",
				e
			];
		});
		return (t, i) => (J(), Y("nav", p2, [
			X("button", {
				type: "button",
				class: "btn btn-text icon-only",
				disabled: n.value <= 1,
				"aria-label": "Erste Seite",
				onClick: i[0] ||= (e) => n.value = 1
			}, [...i[4] ||= [X("i", {
				class: "ph ph-caret-line-left",
				"aria-hidden": "true"
			}, null, -1)]], 8, m2),
			X("button", {
				type: "button",
				class: "btn btn-text icon-only",
				disabled: n.value <= 1,
				"aria-label": "Vorherige Seite",
				onClick: i[1] ||= (e) => n.value--
			}, [...i[5] ||= [X("i", {
				class: "ph ph-caret-left",
				"aria-hidden": "true"
			}, null, -1)]], 8, h2),
			(J(!0), Y(G, null, pu(r.value, (e) => (J(), Y(G, { key: e }, [typeof e == "number" ? (J(), Y("button", {
				key: 0,
				type: "button",
				class: ge(["btn", e === n.value ? "bg-inverted" : "outlined"]),
				"aria-current": e === n.value ? "page" : void 0,
				"aria-label": `Seite ${e}`,
				onClick: (t) => n.value = e
			}, A(e), 11, g2)) : (J(), Y("button", _2, "…"))], 64))), 128)),
			X("button", {
				type: "button",
				class: "btn btn-text icon-only",
				disabled: n.value >= e.totalPages,
				"aria-label": "Nächste Seite",
				onClick: i[2] ||= (e) => n.value++
			}, [...i[6] ||= [X("i", {
				class: "ph ph-caret-right",
				"aria-hidden": "true"
			}, null, -1)]], 8, e4),
			X("button", {
				type: "button",
				class: "btn btn-text icon-only",
				disabled: n.value >= e.totalPages,
				"aria-label": "Letzte Seite",
				onClick: i[3] ||= (t) => n.value = e.totalPages
			}, [...i[7] ||= [X("i", {
				class: "ph ph-caret-line-right",
				"aria-hidden": "true"
			}, null, -1)]], 8, t4)
		]));
	}
}), [["__scopeId", "data-v-01016759"]]), r4 = {
	class: "vur-documents-list",
	"aria-label": "Suchergebnisse",
	id: "vur-search-results"
}, i4 = /* @__PURE__ */ function(e, t, n) {
	let r = /* @__PURE__ */ al(e, t);
	C(r) && (r = s({}, r, t));
	class i extends m0 {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}(/* @__PURE__ */ al({
	__name: "SearchResults.ce",
	props: {
		searchResults: {
			default: "[]",
			type: String
		},
		filterHeading: {
			default: "Dokumente filtern",
			type: String
		},
		hideRelevance: { type: Boolean },
		sortBy: { type: String },
		rubrikenOptions: { type: String },
		fachbereicheOptions: {
			default: "[]",
			type: String
		},
		sachgebieteOptions: {
			default: "[]",
			type: String
		},
		rubriken: {
			default: () => [],
			type: Array
		},
		fachbereiche: {
			default: () => [],
			type: Array
		},
		sachgebiete: {
			default: () => [],
			type: Array
		},
		query: { type: String },
		pageSize: {
			default: "10",
			type: String
		}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ ma({
			rubrik: [],
			fachbereich: [],
			sachgebiet: []
		});
		ac(() => [
			t.rubriken,
			t.fachbereiche,
			t.sachgebiete
		], ([e, t, r]) => {
			n.value = {
				rubrik: [...e],
				fachbereich: [...t],
				sachgebiet: [...r]
			};
		}, { immediate: !0 });
		let r = /* @__PURE__ */ ma(t.sortBy ?? "score");
		ac(() => t.hideRelevance, (e) => {
			e && r.value === "score" && (r.value = "article_id");
		}, { immediate: !0 });
		let i = /* @__PURE__ */ ma(/* @__PURE__ */ new Set()), a = $(() => JSON.parse(t.searchResults)), o = $(() => {
			let e = JSON.parse(t.rubrikenOptions ?? "[]"), r = JSON.parse(t.fachbereicheOptions), i = JSON.parse(t.sachgebieteOptions), a = r, o = i;
			return n.value.rubrik.length > 0 && (a = a.filter((e) => f2(e.rubriken, n.value.rubrik)), o = o.filter((e) => f2(e.rubriken, n.value.rubrik))), n.value.fachbereich.length > 0 && (o = o.filter((e) => f2(e.fachbereiche, n.value.fachbereich))), {
				rubrik: e,
				fachbereich: a.map((e) => e.name),
				sachgebiet: o.map((e) => e.name)
			};
		}), s = {
			rubrik: "Kategorie",
			fachbereich: "Branche",
			sachgebiet: "Thema"
		}, c = $(() => _y.filter((e) => e !== "rubrik" || t.rubrikenOptions !== void 0).map((e) => ({
			id: e,
			label: s[e],
			options: o.value[e],
			selected: n.value[e]
		})));
		ac(a, () => i.value.clear());
		let l = $(() => {
			let e = _y.map((e) => [e, new Set(n.value[e])]);
			return a.value.filter((t) => e.every(([e, n]) => n.size === 0 || n.has(t[e] ?? ""))).sort((e, t) => {
				let n = String(e[r.value] ?? ""), i = String(t[r.value] ?? "");
				switch (r.value) {
					case "score": return (t.score || 0) - (e.score || 0);
					case "pub_date": return i.localeCompare(n, "de");
					default: return n.localeCompare(i, "de", { numeric: r.value === "article_id" });
				}
			});
		}), u = $(() => Number.parseInt(t.pageSize)), d = /* @__PURE__ */ ma(1), f = $(() => Math.ceil(l.value.length / u.value));
		ac(f, (e) => {
			d.value = Math.min(d.value, Math.max(1, e));
		});
		let p = $(() => l.value.slice((d.value - 1) * u.value, d.value * u.value));
		ac(d, () => {
			document.getElementById("vur-search-results")?.scrollIntoView({ behavior: "smooth" });
		});
		let m = /* @__PURE__ */ ma({});
		return (t, o) => (J(), Y(G, null, [Z(d2, {
			"sort-by": r.value,
			"onUpdate:sortBy": o[0] ||= (e) => r.value = e,
			filters: c.value,
			"filter-heading": e.filterHeading,
			"hide-relevance": e.hideRelevance,
			"total-count": a.value.length,
			"filtered-count": l.value.length,
			onSelectionChange: o[1] ||= (e) => n.value = e
		}, null, 8, [
			"sort-by",
			"filters",
			"filter-heading",
			"hide-relevance",
			"total-count",
			"filtered-count"
		]), X("section", r4, [(J(!0), Y(G, null, pu(p.value, (t) => (J(), mm(fy, {
			key: t.uid,
			doc: t,
			expanded: i.value.has(t),
			query: e.query,
			matches: m.value[t.uid + e.query],
			onExpand: (e) => i.value.add(t),
			onCollapse: (e) => i.value.delete(t),
			onUpdateMatches: o[2] ||= (t, n) => {
				m.value[t + e.query] = n;
			}
		}, null, 8, [
			"doc",
			"expanded",
			"query",
			"matches",
			"onExpand",
			"onCollapse"
		]))), 128)), f.value > 1 ? (J(), mm(n4, {
			key: 0,
			modelValue: d.value,
			"onUpdate:modelValue": o[3] ||= (e) => d.value = e,
			"total-pages": f.value
		}, null, 8, ["modelValue", "total-pages"])) : rh("", !0)])], 64));
	}
}), { shadowRoot: !1 });
customElements.define("search-results", i4);
