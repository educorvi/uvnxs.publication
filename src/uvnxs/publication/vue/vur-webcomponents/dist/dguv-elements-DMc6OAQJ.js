(() => {
	var e = globalThis;
	function t(t) {
		return (e.__Zone_symbol_prefix || "__zone_symbol__") + t;
	}
	function n() {
		let n = e.performance;
		function r(e) {
			n && n.mark && n.mark(e);
		}
		function i(e, t) {
			n && n.measure && n.measure(e, t);
		}
		r("Zone");
		class a {
			static __symbol__ = t;
			static assertZonePatched() {
				if (e.Promise !== se.ZoneAwarePromise) throw Error("Zone.js has detected that ZoneAwarePromise `(window|global).Promise` has been overwritten.\nMost likely cause is that a Promise polyfill has been loaded after Zone.js (Polyfilling Promise api is not necessary when zone.js is loaded. If you must load one, do so before loading zone.js.)");
			}
			static get root() {
				let e = a.current;
				for (; e.parent;) e = e.parent;
				return e;
			}
			static get current() {
				return x.zone;
			}
			static get currentTask() {
				return le;
			}
			static __load_patch(n, o, s = !1) {
				if (se.hasOwnProperty(n)) {
					let r = e[t("forceDuplicateZoneCheck")] === !0;
					if (!s && r) throw Error("Already loaded patch: " + n);
				} else if (!e["__Zone_disable_" + n]) {
					let t = "Zone:" + n;
					r(t), se[n] = o(e, a, ce), i(t, t);
				}
			}
			get parent() {
				return this._parent;
			}
			get name() {
				return this._name;
			}
			_parent;
			_name;
			_properties;
			_zoneDelegate;
			constructor(e, t) {
				this._parent = e, this._name = t ? t.name || "unnamed" : "<root>", this._properties = t && t.properties || {}, this._zoneDelegate = new s(this, this._parent && this._parent._zoneDelegate, t);
			}
			get(e) {
				let t = this.getZoneWith(e);
				if (t) return t._properties[e];
			}
			getZoneWith(e) {
				let t = this;
				for (; t;) {
					if (t._properties.hasOwnProperty(e)) return t;
					t = t._parent;
				}
				return null;
			}
			fork(e) {
				if (!e) throw Error("ZoneSpec required!");
				return this._zoneDelegate.fork(this, e);
			}
			wrap(e, t) {
				if (typeof e != "function") throw Error("Expecting function got: " + e);
				let n = this._zoneDelegate.intercept(this, e, t), r = this;
				return function() {
					return r.runGuarded(n, this, arguments, t);
				};
			}
			run(e, t, n, r) {
				x = {
					parent: x,
					zone: this
				};
				try {
					return this._zoneDelegate.invoke(this, e, t, n, r);
				} finally {
					x = x.parent;
				}
			}
			runGuarded(e, t = null, n, r) {
				x = {
					parent: x,
					zone: this
				};
				try {
					try {
						return this._zoneDelegate.invoke(this, e, t, n, r);
					} catch (e) {
						if (this._zoneDelegate.handleError(this, e)) throw e;
					}
				} finally {
					x = x.parent;
				}
			}
			runTask(e, t, n) {
				if (e.zone != this) throw Error("A task can only be run in the zone of creation! (Creation: " + (e.zone || v).name + "; Execution: " + this.name + ")");
				let r = e, { type: i, data: { isPeriodic: a = !1, isRefreshable: o = !1 } = {} } = e;
				if (e.state === ee && (i === oe || i === ae)) return;
				let s = e.state != y;
				s && r._transitionTo(y, ne);
				let c = le;
				le = r, x = {
					parent: x,
					zone: this
				};
				try {
					i == ae && e.data && !a && !o && (e.cancelFn = void 0);
					try {
						return this._zoneDelegate.invokeTask(this, r, t, n);
					} catch (e) {
						if (this._zoneDelegate.handleError(this, e)) throw e;
					}
				} finally {
					let t = e.state;
					if (t !== ee && t !== re) {
						if (i == oe || a || o && t === te) s && r._transitionTo(ne, y, te);
						else {
							let e = r._zoneDelegates;
							this._updateTaskCount(r, -1), s && r._transitionTo(ee, y, ee), o && (r._zoneDelegates = e);
						}
					}
					x = x.parent, le = c;
				}
			}
			scheduleTask(e) {
				if (e.zone && e.zone !== this) {
					let t = this;
					for (; t;) {
						if (t === e.zone) throw Error(`can not reschedule task to ${this.name} which is descendants of the original zone ${e.zone.name}`);
						t = t.parent;
					}
				}
				e._transitionTo(te, ee);
				let t = [];
				e._zoneDelegates = t, e._zone = this;
				try {
					e = this._zoneDelegate.scheduleTask(this, e);
				} catch (t) {
					throw e._transitionTo(re, te, ee), this._zoneDelegate.handleError(this, t), t;
				}
				return e._zoneDelegates === t && this._updateTaskCount(e, 1), e.state == te && e._transitionTo(ne, te), e;
			}
			scheduleMicroTask(e, t, n, r) {
				return this.scheduleTask(new c(ie, e, t, n, r, void 0));
			}
			scheduleMacroTask(e, t, n, r, i) {
				return this.scheduleTask(new c(ae, e, t, n, r, i));
			}
			scheduleEventTask(e, t, n, r, i) {
				return this.scheduleTask(new c(oe, e, t, n, r, i));
			}
			cancelTask(e) {
				if (e.zone != this) throw Error("A task can only be cancelled in the zone of creation! (Creation: " + (e.zone || v).name + "; Execution: " + this.name + ")");
				if (e.state === ne || e.state === y) {
					e._transitionTo(b, ne, y);
					try {
						this._zoneDelegate.cancelTask(this, e);
					} catch (t) {
						throw e._transitionTo(re, b), this._zoneDelegate.handleError(this, t), t;
					}
					return this._updateTaskCount(e, -1), e._transitionTo(ee, b), e.runCount = -1, e;
				}
			}
			_updateTaskCount(e, t) {
				let n = e._zoneDelegates;
				t == -1 && (e._zoneDelegates = null);
				for (let r = 0; r < n.length; r++) n[r]._updateTaskCount(e.type, t);
			}
		}
		let o = {
			name: "",
			onHasTask: (e, t, n, r) => e.hasTask(n, r),
			onScheduleTask: (e, t, n, r) => e.scheduleTask(n, r),
			onInvokeTask: (e, t, n, r, i, a) => e.invokeTask(n, r, i, a),
			onCancelTask: (e, t, n, r) => e.cancelTask(n, r)
		};
		class s {
			get zone() {
				return this._zone;
			}
			_zone;
			_taskCounts = {
				microTask: 0,
				macroTask: 0,
				eventTask: 0
			};
			_parentDelegate;
			_forkDlgt;
			_forkZS;
			_forkCurrZone;
			_interceptDlgt;
			_interceptZS;
			_interceptCurrZone;
			_invokeDlgt;
			_invokeZS;
			_invokeCurrZone;
			_handleErrorDlgt;
			_handleErrorZS;
			_handleErrorCurrZone;
			_scheduleTaskDlgt;
			_scheduleTaskZS;
			_scheduleTaskCurrZone;
			_invokeTaskDlgt;
			_invokeTaskZS;
			_invokeTaskCurrZone;
			_cancelTaskDlgt;
			_cancelTaskZS;
			_cancelTaskCurrZone;
			_hasTaskDlgt;
			_hasTaskDlgtOwner;
			_hasTaskZS;
			_hasTaskCurrZone;
			constructor(e, t, n) {
				this._zone = e, this._parentDelegate = t, this._forkZS = n && (n && n.onFork ? n : t._forkZS), this._forkDlgt = n && (n.onFork ? t : t._forkDlgt), this._forkCurrZone = n && (n.onFork ? this._zone : t._forkCurrZone), this._interceptZS = n && (n.onIntercept ? n : t._interceptZS), this._interceptDlgt = n && (n.onIntercept ? t : t._interceptDlgt), this._interceptCurrZone = n && (n.onIntercept ? this._zone : t._interceptCurrZone), this._invokeZS = n && (n.onInvoke ? n : t._invokeZS), this._invokeDlgt = n && (n.onInvoke ? t : t._invokeDlgt), this._invokeCurrZone = n && (n.onInvoke ? this._zone : t._invokeCurrZone), this._handleErrorZS = n && (n.onHandleError ? n : t._handleErrorZS), this._handleErrorDlgt = n && (n.onHandleError ? t : t._handleErrorDlgt), this._handleErrorCurrZone = n && (n.onHandleError ? this._zone : t._handleErrorCurrZone), this._scheduleTaskZS = n && (n.onScheduleTask ? n : t._scheduleTaskZS), this._scheduleTaskDlgt = n && (n.onScheduleTask ? t : t._scheduleTaskDlgt), this._scheduleTaskCurrZone = n && (n.onScheduleTask ? this._zone : t._scheduleTaskCurrZone), this._invokeTaskZS = n && (n.onInvokeTask ? n : t._invokeTaskZS), this._invokeTaskDlgt = n && (n.onInvokeTask ? t : t._invokeTaskDlgt), this._invokeTaskCurrZone = n && (n.onInvokeTask ? this._zone : t._invokeTaskCurrZone), this._cancelTaskZS = n && (n.onCancelTask ? n : t._cancelTaskZS), this._cancelTaskDlgt = n && (n.onCancelTask ? t : t._cancelTaskDlgt), this._cancelTaskCurrZone = n && (n.onCancelTask ? this._zone : t._cancelTaskCurrZone), this._hasTaskZS = null, this._hasTaskDlgt = null, this._hasTaskDlgtOwner = null, this._hasTaskCurrZone = null;
				let r = n && n.onHasTask, i = t && t._hasTaskZS;
				(r || i) && (this._hasTaskZS = r ? n : o, this._hasTaskDlgt = t, this._hasTaskDlgtOwner = this, this._hasTaskCurrZone = this._zone, n.onScheduleTask || (this._scheduleTaskZS = o, this._scheduleTaskDlgt = t, this._scheduleTaskCurrZone = this._zone), n.onInvokeTask || (this._invokeTaskZS = o, this._invokeTaskDlgt = t, this._invokeTaskCurrZone = this._zone), n.onCancelTask || (this._cancelTaskZS = o, this._cancelTaskDlgt = t, this._cancelTaskCurrZone = this._zone));
			}
			fork(e, t) {
				return this._forkZS ? this._forkZS.onFork(this._forkDlgt, this.zone, e, t) : new a(e, t);
			}
			intercept(e, t, n) {
				return this._interceptZS ? this._interceptZS.onIntercept(this._interceptDlgt, this._interceptCurrZone, e, t, n) : t;
			}
			invoke(e, t, n, r, i) {
				return this._invokeZS ? this._invokeZS.onInvoke(this._invokeDlgt, this._invokeCurrZone, e, t, n, r, i) : t.apply(n, r);
			}
			handleError(e, t) {
				return !this._handleErrorZS || this._handleErrorZS.onHandleError(this._handleErrorDlgt, this._handleErrorCurrZone, e, t);
			}
			scheduleTask(e, t) {
				let n = t;
				if (this._scheduleTaskZS) this._hasTaskZS && n._zoneDelegates.push(this._hasTaskDlgtOwner), n = this._scheduleTaskZS.onScheduleTask(this._scheduleTaskDlgt, this._scheduleTaskCurrZone, e, t), n ||= t;
				else if (t.scheduleFn) t.scheduleFn(t);
				else if (t.type == ie) g(t);
				else throw Error("Task is missing scheduleFn.");
				return n;
			}
			invokeTask(e, t, n, r) {
				return this._invokeTaskZS ? this._invokeTaskZS.onInvokeTask(this._invokeTaskDlgt, this._invokeTaskCurrZone, e, t, n, r) : t.callback.apply(n, r);
			}
			cancelTask(e, t) {
				let n;
				if (this._cancelTaskZS) n = this._cancelTaskZS.onCancelTask(this._cancelTaskDlgt, this._cancelTaskCurrZone, e, t);
				else {
					if (!t.cancelFn) throw Error("Task is not cancelable");
					n = t.cancelFn(t);
				}
				return n;
			}
			hasTask(e, t) {
				try {
					this._hasTaskZS && this._hasTaskZS.onHasTask(this._hasTaskDlgt, this._hasTaskCurrZone, e, t);
				} catch (t) {
					this.handleError(e, t);
				}
			}
			_updateTaskCount(e, t) {
				let n = this._taskCounts, r = n[e], i = n[e] = r + t;
				if (i < 0) throw Error("More tasks executed then were scheduled.");
				if (r == 0 || i == 0) {
					let t = {
						microTask: n.microTask > 0,
						macroTask: n.macroTask > 0,
						eventTask: n.eventTask > 0,
						change: e
					};
					this.hasTask(this._zone, t);
				}
			}
		}
		class c {
			type;
			source;
			invoke;
			callback;
			data;
			scheduleFn;
			cancelFn;
			_zone = null;
			runCount = 0;
			_zoneDelegates = null;
			_state = "notScheduled";
			constructor(t, n, r, i, a, o) {
				if (this.type = t, this.source = n, this.data = i, this.scheduleFn = a, this.cancelFn = o, !r) throw Error("callback is not defined");
				this.callback = r;
				let s = this;
				this.invoke = t === oe && i && i.useG ? c.invokeTask : function() {
					return c.invokeTask.call(e, s, this, arguments);
				};
			}
			static invokeTask(e, t, n) {
				e ||= this, ue++;
				try {
					return e.runCount++, e.zone.runTask(e, t, n);
				} finally {
					ue == 1 && _(), ue--;
				}
			}
			get zone() {
				return this._zone;
			}
			get state() {
				return this._state;
			}
			cancelScheduleRequest() {
				this._transitionTo(ee, te);
			}
			_transitionTo(e, t, n) {
				if (this._state === t || this._state === n) this._state = e, e == ee && (this._zoneDelegates = null);
				else throw Error(`${this.type} '${this.source}': can not transition to '${e}', expecting state '${t}'${n ? " or '" + n + "'" : ""}, was '${this._state}'.`);
			}
			toString() {
				return this.data && typeof this.data.handleId < "u" ? this.data.handleId.toString() : Object.prototype.toString.call(this);
			}
			toJSON() {
				return {
					type: this.type,
					state: this.state,
					source: this.source,
					zone: this.zone.name,
					runCount: this.runCount
				};
			}
		}
		let l = t("setTimeout"), u = t("Promise"), d = t("then"), f = [], p = !1, m;
		function h(t) {
			if (m || e[u] && (m = e[u].resolve(0)), m) {
				let e = m[d];
				(e ||= m.then).call(m, t);
			} else e[l](t, 0);
		}
		function g(e) {
			ue === 0 && f.length === 0 && h(_), e && f.push(e);
		}
		function _() {
			if (!p) {
				for (p = !0; f.length;) {
					let e = f;
					f = [];
					for (let t = 0; t < e.length; t++) {
						let n = e[t];
						try {
							n.zone.runTask(n, null, null);
						} catch (e) {
							ce.onUnhandledError(e);
						}
					}
				}
				ce.microtaskDrainDone(), p = !1;
			}
		}
		let v = { name: "NO ZONE" }, ee = "notScheduled", te = "scheduling", ne = "scheduled", y = "running", b = "canceling", re = "unknown", ie = "microTask", ae = "macroTask", oe = "eventTask", se = {}, ce = {
			symbol: t,
			currentZoneFrame: () => x,
			onUnhandledError: de,
			microtaskDrainDone: de,
			scheduleMicroTask: g,
			showUncaughtError: () => !a[t("ignoreConsoleErrorUncaughtError")],
			patchEventTarget: () => [],
			patchOnProperties: de,
			patchMethod: () => de,
			bindArguments: () => [],
			patchThen: () => de,
			patchMacroTask: () => de,
			patchEventPrototype: () => de,
			isIEOrEdge: () => !1,
			getGlobalObjects: () => {},
			ObjectDefineProperty: () => de,
			ObjectGetOwnPropertyDescriptor: () => {},
			ObjectCreate: () => {},
			ArraySlice: () => [],
			patchClass: () => de,
			wrapWithCurrentZone: () => de,
			filterProperties: () => [],
			attachOriginToPatched: () => de,
			_redefineProperty: () => de,
			patchCallbacks: () => de,
			nativeScheduleMicroTask: h
		}, x = {
			parent: null,
			zone: new a(null, null)
		}, le = null, ue = 0;
		function de() {}
		return i("Zone", "Zone"), a;
	}
	var r = Object.getOwnPropertyDescriptor, i = Object.defineProperty, a = Object.getPrototypeOf, o = Object.create, s = Array.prototype.slice, c = "addEventListener", l = "removeEventListener", u = t(c), d = t(l), f = "true", p = "false", m = t("");
	function h(e, t) {
		return Zone.current.wrap(e, t);
	}
	function g(e, t, n, r, i) {
		return Zone.current.scheduleMacroTask(e, t, n, r, i);
	}
	var _ = t, v = typeof window < "u", ee = v ? window : void 0, te = v && ee || globalThis, ne = "removeAttribute";
	function y(e, t) {
		for (let n = e.length - 1; n >= 0; n--) typeof e[n] == "function" && (e[n] = h(e[n], t + "_" + n));
		return e;
	}
	function b(e, t) {
		let n = e.constructor.name;
		for (let i = 0; i < t.length; i++) {
			let a = t[i], o = e[a];
			if (o) {
				if (!re(r(e, a))) continue;
				e[a] = ((e) => {
					let t = function() {
						return e.apply(this, y(arguments, n + "." + a));
					};
					return ge(t, e), t;
				})(o);
			}
		}
	}
	function re(e) {
		return e ? e.writable === !1 ? !1 : typeof e.get != "function" || typeof e.set < "u" : !0;
	}
	var ie = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope, ae = !("nw" in te) && typeof te.process < "u" && te.process.toString() === "[object process]", oe = !ae && !ie && !!(v && ee.HTMLElement), se = typeof te.process < "u" && te.process.toString() === "[object process]" && !ie && !!(v && ee.HTMLElement), ce = {}, x = _("enable_beforeunload"), le = function(e) {
		if (!(e ||= te.event)) return;
		let t = ce[e.type];
		t ||= ce[e.type] = _("ON_PROPERTY" + e.type);
		let n = this || e.target || te, r = n[t], i;
		if (oe && n === ee && e.type === "error") {
			let t = e;
			(i = r && r.call(this, t.message, t.filename, t.lineno, t.colno, t.error)) === !0 && e.preventDefault();
		} else i = r && r.apply(this, arguments), e.type === "beforeunload" && te[x] && typeof i == "string" ? e.returnValue = i : i != null && !i && e.preventDefault();
		return i;
	};
	function ue(e, t, n) {
		let a = r(e, t);
		if (!a && n && r(n, t) && (a = {
			enumerable: !0,
			configurable: !0
		}), !a || !a.configurable) return;
		let o = _("on" + t + "patched");
		if (e.hasOwnProperty(o) && e[o]) return;
		delete a.writable, delete a.value;
		let s = a.get, c = a.set, l = t.slice(2), u = ce[l];
		u ||= ce[l] = _("ON_PROPERTY" + l), a.set = function(t) {
			let n = this;
			!n && e === te && (n = te), n && (typeof n[u] == "function" && n.removeEventListener(l, le), c?.call(n, null), n[u] = t, typeof t == "function" && n.addEventListener(l, le, !1));
		}, a.get = function() {
			let n = this;
			if (!n && e === te && (n = te), !n) return null;
			let r = n[u];
			if (r) return r;
			if (s) {
				let e = s.call(this);
				if (e) return a.set.call(this, e), typeof n[ne] == "function" && n.removeAttribute(t), e;
			}
			return null;
		}, i(e, t, a), e[o] = !0;
	}
	function de(e, t, n) {
		if (t) for (let r = 0; r < t.length; r++) ue(e, "on" + t[r], n);
		else {
			let t = [];
			for (let n in e) n.slice(0, 2) == "on" && t.push(n);
			for (let r = 0; r < t.length; r++) ue(e, t[r], n);
		}
	}
	var fe = _("originalInstance");
	function pe(e) {
		let t = te[e];
		if (!t) return;
		te[_(e)] = t, te[e] = function() {
			let n = y(arguments, e);
			switch (n.length) {
				case 0:
					this[fe] = new t();
					break;
				case 1:
					this[fe] = new t(n[0]);
					break;
				case 2:
					this[fe] = new t(n[0], n[1]);
					break;
				case 3:
					this[fe] = new t(n[0], n[1], n[2]);
					break;
				case 4:
					this[fe] = new t(n[0], n[1], n[2], n[3]);
					break;
				default: throw Error("Arg list too long.");
			}
		}, ge(te[e], t);
		let n = new t(function() {}), r;
		for (r in n) e === "XMLHttpRequest" && r === "responseBlob" || (function(t) {
			typeof n[t] == "function" ? te[e].prototype[t] = function() {
				return this[fe][t].apply(this[fe], arguments);
			} : i(te[e].prototype, t, {
				set: function(n) {
					typeof n == "function" ? (this[fe][t] = h(n, e + "." + t), ge(this[fe][t], n)) : this[fe][t] = n;
				},
				get: function() {
					return this[fe][t];
				}
			});
		})(r);
		for (r in t) r !== "prototype" && t.hasOwnProperty(r) && (te[e][r] = t[r]);
	}
	function me(e, t, n) {
		let i = e;
		for (; i && !i.hasOwnProperty(t);) i = a(i);
		!i && e[t] && (i = e);
		let o = _(t), s = null;
		if (i && (!(s = i[o]) || !i.hasOwnProperty(o)) && (s = i[o] = i[t], re(i && r(i, t)))) {
			let e = n(s, o, t);
			i[t] = function() {
				return e(this, arguments);
			}, ge(i[t], s);
		}
		return s;
	}
	function he(e, t, n) {
		let r = null;
		function i(e) {
			let t = e.data;
			return t.args[t.cbIdx] = function() {
				e.invoke.apply(this, arguments);
			}, r.apply(t.target, t.args), e;
		}
		r = me(e, t, (e) => function(t, r) {
			let a = n(t, r);
			return a.cbIdx >= 0 && typeof r[a.cbIdx] == "function" ? g(a.name, r[a.cbIdx], a, i) : e.apply(t, r);
		});
	}
	function ge(e, t) {
		e[_("OriginalDelegate")] = t;
	}
	var _e = !1, ve = !1;
	function ye() {
		if (_e) return ve;
		_e = !0;
		try {
			let e = ee.navigator.userAgent;
			(e.indexOf("MSIE ") !== -1 || e.indexOf("Trident/") !== -1 || e.indexOf("Edge/") !== -1) && (ve = !0);
		} catch {}
		return ve;
	}
	function be(e) {
		return typeof e == "function";
	}
	function xe(e) {
		return typeof e == "number";
	}
	var Se = { useG: !0 }, Ce = {}, we = {}, Te = RegExp("^" + m + "(\\w+)(true|false)$"), Ee = _("propagationStopped");
	function et(e, t) {
		let n = (t ? t(e) : e) + p, r = (t ? t(e) : e) + f, i = m + n, a = m + r;
		Ce[e] = {}, Ce[e][p] = i, Ce[e][f] = a;
	}
	function tt(e, t, n, r) {
		let i = r && r.add || c, o = r && r.rm || l, s = r && r.listeners || "eventListeners", u = r && r.rmAll || "removeAllListeners", d = _(i), h = "." + i + ":", g = function(e, t, n) {
			if (e.isRemoved) return;
			let r = e.callback, i;
			typeof r == "object" && r.handleEvent && (e.callback = (e) => r.handleEvent(e), e.originalDelegate = r);
			try {
				e.invoke(e, t, [n]);
			} catch (e) {
				i = e;
			}
			let a = e.options;
			if (a && typeof a == "object" && a.once) {
				let r = e.originalDelegate ? e.originalDelegate : e.callback;
				t[o].call(t, n.type, r, a);
			}
			return i;
		};
		function v(n, r, i) {
			if (!(r ||= e.event)) return;
			let a = n || r.target || e, o = a[Ce[r.type][i ? f : p]];
			if (o) {
				let e = [];
				if (o.length === 1) {
					let t = g(o[0], a, r);
					t && e.push(t);
				} else {
					let t = o.slice();
					for (let n = 0; n < t.length && !(r && r[Ee] === !0); n++) {
						let i = g(t[n], a, r);
						i && e.push(i);
					}
				}
				if (e.length === 1) throw e[0];
				for (let n = 0; n < e.length; n++) {
					let r = e[n];
					t.nativeScheduleMicroTask(() => {
						throw r;
					});
				}
			}
		}
		let ee = function(e) {
			return v(this, e, !1);
		}, te = function(e) {
			return v(this, e, !0);
		};
		function ne(t, n) {
			if (!t) return !1;
			let r = !0;
			n && n.useG !== void 0 && (r = n.useG);
			let c = n && n.vh, l = !0;
			n && n.chkDup !== void 0 && (l = n.chkDup);
			let g = !1;
			n && n.rt !== void 0 && (g = n.rt);
			let v = t;
			for (; v && !v.hasOwnProperty(i);) v = a(v);
			if (!v && t[i] && (v = t), !v || v[d]) return !1;
			let ne = n && n.eventNameToString, y = {}, b = v[d] = v[i], re = v[_(o)] = v[o], ie = v[_(s)] = v[s], oe = v[_(u)] = v[u], se;
			n && n.prepend && (se = v[_(n.prepend)] = v[n.prepend]);
			function ce(e, t) {
				return t ? typeof e == "boolean" ? {
					capture: e,
					passive: !0
				} : e ? typeof e == "object" && e.passive !== !1 ? {
					...e,
					passive: !0
				} : e : { passive: !0 } : e;
			}
			let x = function(e) {
				if (!y.isExisting) return b.call(y.target, y.eventName, y.capture ? te : ee, y.options);
			}, le = function(e) {
				if (!e.isRemoved) {
					let t = Ce[e.eventName], n;
					t && (n = t[e.capture ? f : p]);
					let r = n && e.target[n];
					if (r) {
						for (let t = 0; t < r.length; t++) if (r[t] === e) {
							r.splice(t, 1), e.isRemoved = !0, e.removeAbortListener &&= (e.removeAbortListener(), null), r.length === 0 && (e.allRemoved = !0, e.target[n] = null);
							break;
						}
					}
				}
				if (e.allRemoved) return re.call(e.target, e.eventName, e.capture ? te : ee, e.options);
			}, ue = function(e) {
				return b.call(y.target, y.eventName, e.invoke, y.options);
			}, de = function(e) {
				return se.call(y.target, y.eventName, e.invoke, y.options);
			}, fe = function(e) {
				return re.call(e.target, e.eventName, e.invoke, e.options);
			}, pe = r ? x : ue, me = r ? le : fe, he = n?.diff || function(e, t) {
				let n = typeof t;
				return n === "function" && e.callback === t || n === "object" && e.originalDelegate === t;
			}, _e = Zone[_("UNPATCHED_EVENTS")], ve = e[_("PASSIVE_EVENTS")];
			function ye(e) {
				if (typeof e == "object" && e) {
					let t = { ...e };
					return e.signal && (t.signal = e.signal), t;
				}
				return e;
			}
			let be = function(t, i, a, o, s = !1, u = !1) {
				return function() {
					let d = this || e, m = arguments[0];
					n && n.transferEventName && (m = n.transferEventName(m));
					let h = arguments[1];
					if (!h || ae && m === "uncaughtException") return t.apply(this, arguments);
					let g = !1;
					if (typeof h != "function") {
						if (!h.handleEvent) return t.apply(this, arguments);
						g = !0;
					}
					if (c && !c(t, h, d, arguments)) return;
					let _ = !!ve && ve.indexOf(m) !== -1, v = ye(ce(arguments[2], _)), ee = v?.signal;
					if (ee?.aborted) return;
					if (_e) {
						for (let e = 0; e < _e.length; e++) if (m === _e[e]) return _ ? t.call(d, m, h, v) : t.apply(this, arguments);
					}
					let te = v ? typeof v == "boolean" || v.capture : !1, b = v && typeof v == "object" ? v.once : !1, re = Zone.current, ie = Ce[m];
					ie ||= (et(m, ne), Ce[m]);
					let oe = ie[te ? f : p], se = d[oe], x = !1;
					if (se) {
						if (x = !0, l) {
							for (let e = 0; e < se.length; e++) if (he(se[e], h)) return;
						}
					} else se = d[oe] = [];
					let le, ue = d.constructor.name, de = we[ue];
					de && (le = de[m]), le ||= ue + i + (ne ? ne(m) : m), y.options = v, b && (y.options.once = !1), y.target = d, y.capture = te, y.eventName = m, y.isExisting = x;
					let fe = r ? Se : void 0;
					fe && (fe.taskData = y), ee && (y.options.signal = void 0);
					let pe = re.scheduleEventTask(le, h, fe, a, o);
					if (ee) {
						y.options.signal = ee;
						let e = () => pe.zone.cancelTask(pe);
						t.call(ee, "abort", e, { once: !0 }), pe.removeAbortListener = () => ee.removeEventListener("abort", e);
					}
					if (y.target = null, fe && (fe.taskData = null), b && (y.options.once = !0), typeof pe.options != "boolean" && (pe.options = v), pe.target = d, pe.capture = te, pe.eventName = m, g && (pe.originalDelegate = h), u ? se.unshift(pe) : se.push(pe), s) return d;
				};
			};
			return v[i] = be(b, h, pe, me, g), se && (v.prependListener = be(se, ".prependListener:", de, me, g, !0)), v[o] = function() {
				let t = this || e, r = arguments[0];
				n && n.transferEventName && (r = n.transferEventName(r));
				let i = arguments[2], a = i ? typeof i == "boolean" || i.capture : !1, o = arguments[1];
				if (!o) return re.apply(this, arguments);
				if (c && !c(re, o, t, arguments)) return;
				let s = Ce[r], l;
				s && (l = s[a ? f : p]);
				let u = l && t[l];
				if (u) for (let e = 0; e < u.length; e++) {
					let n = u[e];
					if (he(n, o)) {
						if (u.splice(e, 1), n.isRemoved = !0, u.length === 0 && (n.allRemoved = !0, t[l] = null, !a && typeof r == "string")) {
							let e = m + "ON_PROPERTY" + r;
							t[e] = null;
						}
						return n.zone.cancelTask(n), g ? t : void 0;
					}
				}
				return re.apply(this, arguments);
			}, v[s] = function() {
				let t = this || e, r = arguments[0];
				n && n.transferEventName && (r = n.transferEventName(r));
				let i = [], a = nt(t, ne ? ne(r) : r);
				for (let e = 0; e < a.length; e++) {
					let t = a[e], n = t.originalDelegate ? t.originalDelegate : t.callback;
					i.push(n);
				}
				return i;
			}, v[u] = function() {
				let t = this || e, r = arguments[0];
				if (r) {
					n && n.transferEventName && (r = n.transferEventName(r));
					let e = Ce[r];
					if (e) {
						let n = e[p], i = e[f], a = t[n], s = t[i];
						if (a) {
							let e = a.slice();
							for (let t = 0; t < e.length; t++) {
								let n = e[t], i = n.originalDelegate ? n.originalDelegate : n.callback;
								this[o].call(this, r, i, n.options);
							}
						}
						if (s) {
							let e = s.slice();
							for (let t = 0; t < e.length; t++) {
								let n = e[t], i = n.originalDelegate ? n.originalDelegate : n.callback;
								this[o].call(this, r, i, n.options);
							}
						}
					}
				} else {
					let e = Object.keys(t);
					for (let t = 0; t < e.length; t++) {
						let n = e[t], r = Te.exec(n), i = r && r[1];
						i && i !== "removeListener" && this[u].call(this, i);
					}
					this[u].call(this, "removeListener");
				}
				if (g) return this;
			}, ge(v[i], b), ge(v[o], re), oe && ge(v[u], oe), ie && ge(v[s], ie), !0;
		}
		let y = [];
		for (let e = 0; e < n.length; e++) y[e] = ne(n[e], r);
		return y;
	}
	function nt(e, t) {
		if (!t) {
			let n = [];
			for (let r in e) {
				let i = Te.exec(r), a = i && i[1];
				if (a && (!t || a === t)) {
					let t = e[r];
					if (t) for (let e = 0; e < t.length; e++) n.push(t[e]);
				}
			}
			return n;
		}
		let n = Ce[t];
		n ||= (et(t), Ce[t]);
		let r = e[n[p]], i = e[n[f]];
		return r ? i ? r.concat(i) : r.slice() : i ? i.slice() : [];
	}
	function rt(e, t) {
		let n = e.Event;
		n && n.prototype && t.patchMethod(n.prototype, "stopImmediatePropagation", (e) => function(t, n) {
			t[Ee] = !0, e && e.apply(t, n);
		});
	}
	var it = _("zoneTask");
	function at(e, t, n, r) {
		let i = null, a = null;
		t += r, n += r;
		let o = {};
		function s(t) {
			let n = t.data;
			n.args[0] = function() {
				return t.invoke.apply(this, arguments);
			};
			let r = i.apply(e, n.args);
			return xe(r) ? n.handleId = r : (n.handle = r, n.isRefreshable = be(r.refresh)), t;
		}
		function c(t) {
			let { handle: n, handleId: r } = t.data;
			return a.call(e, n ?? r);
		}
		i = me(e, t, (n) => function(i, a) {
			if (be(a[0])) {
				let e = {
					isRefreshable: !1,
					isPeriodic: r === "Interval",
					delay: r === "Timeout" || r === "Interval" ? a[1] || 0 : void 0,
					args: a
				}, n = a[0];
				a[0] = function() {
					try {
						return n.apply(this, arguments);
					} finally {
						let { handle: t, handleId: n, isPeriodic: r, isRefreshable: i } = e;
						!r && !i && (n ? delete o[n] : t && (t[it] = null));
					}
				};
				let i = g(t, a[0], e, s, c);
				if (!i) return i;
				let { handleId: l, handle: u, isRefreshable: d, isPeriodic: f } = i.data;
				if (l) o[l] = i;
				else if (u && (u[it] = i, d && !f)) {
					let e = u.refresh;
					u.refresh = function() {
						let { zone: t, state: n } = i;
						return n === "notScheduled" ? (i._state = "scheduled", t._updateTaskCount(i, 1)) : n === "running" && (i._state = "scheduling"), e.call(this);
					};
				}
				return u ?? l ?? i;
			}
			return n.apply(e, a);
		}), a = me(e, n, (t) => function(n, r) {
			let i = r[0], a;
			xe(i) ? (a = o[i], delete o[i]) : (a = i?.[it]) ? i[it] = null : a = i, a?.type ? a.cancelFn && a.zone.cancelTask(a) : t.apply(e, r);
		});
	}
	function ot(e, t) {
		if (Zone[t.symbol("patchEventTarget")]) return;
		let { eventNames: n, zoneSymbolEventNames: r, TRUE_STR: i, FALSE_STR: a, ZONE_SYMBOL_PREFIX: o } = t.getGlobalObjects();
		for (let e = 0; e < n.length; e++) {
			let t = n[e], s = t + a, c = t + i, l = o + s, u = o + c;
			r[t] = {}, r[t][a] = l, r[t][i] = u;
		}
		let s = e.EventTarget;
		if (s && s.prototype) return t.patchEventTarget(e, t, [s && s.prototype]), !0;
	}
	function st(e, t, n) {
		if (!n || n.length === 0) return t;
		let r = n.filter((t) => t.target === e);
		if (r.length === 0) return t;
		let i = r[0].ignoreProperties;
		return t.filter((e) => i.indexOf(e) === -1);
	}
	function ct(e, t, n, r) {
		e && de(e, st(e, t, n), r);
	}
	function lt(e) {
		return Object.getOwnPropertyNames(e).filter((e) => e.startsWith("on") && e.length > 2).map((e) => e.substring(2));
	}
	function ut(e, t) {
		if (ae && !se || Zone[e.symbol("patchEvents")]) return;
		let n = t.__Zone_ignore_on_properties, r = [];
		if (oe) {
			let e = window;
			r = r.concat([
				"Document",
				"SVGElement",
				"Element",
				"HTMLElement",
				"HTMLBodyElement",
				"HTMLMediaElement",
				"HTMLFrameSetElement",
				"HTMLFrameElement",
				"HTMLIFrameElement",
				"HTMLMarqueeElement",
				"Worker"
			]), ct(e, lt(e), n && n.concat([]), a(e));
		}
		r = r.concat([
			"XMLHttpRequest",
			"XMLHttpRequestEventTarget",
			"IDBIndex",
			"IDBRequest",
			"IDBOpenDBRequest",
			"IDBDatabase",
			"IDBTransaction",
			"IDBCursor",
			"WebSocket"
		]);
		for (let e = 0; e < r.length; e++) {
			let i = t[r[e]];
			i?.prototype && ct(i.prototype, lt(i.prototype), n);
		}
	}
	function dt(e) {
		e.__load_patch("ZoneAwarePromise", (e, t, n) => {
			let r = Object.getOwnPropertyDescriptor, i = Object.defineProperty;
			function a(e) {
				return e && e.toString === Object.prototype.toString ? (e.constructor && e.constructor.name || "") + ": " + JSON.stringify(e) : e ? e.toString() : Object.prototype.toString.call(e);
			}
			let o = n.symbol, s = [], c = e[o("DISABLE_WRAPPING_UNCAUGHT_PROMISE_REJECTION")] !== !1, l = o("Promise"), u = o("then");
			n.onUnhandledError = (e) => {
				if (n.showUncaughtError()) {
					let t = e && e.rejection;
					t ? console.error("Unhandled Promise rejection:", t instanceof Error ? t.message : t, "; Zone:", e.zone.name, "; Task:", e.task && e.task.source, "; Value:", t, t instanceof Error ? t.stack : void 0) : console.error(e);
				}
			}, n.microtaskDrainDone = () => {
				for (; s.length;) {
					let e = s.shift();
					try {
						e.zone.runGuarded(() => {
							throw e.throwOriginal ? e.rejection : e;
						});
					} catch (e) {
						f(e);
					}
				}
			};
			let d = o("unhandledPromiseRejectionHandler");
			function f(e) {
				n.onUnhandledError(e);
				try {
					let n = t[d];
					typeof n == "function" && n.call(this, e);
				} catch {}
			}
			function p(e) {
				return e && typeof e.then == "function";
			}
			function m(e) {
				return e;
			}
			function h(e) {
				return x.reject(e);
			}
			let g = o("state"), _ = o("value"), v = o("finally"), ee = o("parentPromiseValue"), te = o("parentPromiseState");
			function ne(e, t) {
				return (n) => {
					try {
						re(e, t, n);
					} catch (t) {
						re(e, !1, t);
					}
				};
			}
			let y = function() {
				let e = !1;
				return function(t) {
					return function() {
						e || (e = !0, t.apply(null, arguments));
					};
				};
			}, b = o("currentTaskTrace");
			function re(e, r, o) {
				let l = y();
				if (e === o) throw TypeError("Promise resolved with itself");
				if (e[g] === null) {
					let u = null;
					try {
						(typeof o == "object" || typeof o == "function") && (u = o && o.then);
					} catch (t) {
						return l(() => {
							re(e, !1, t);
						})(), e;
					}
					if (r !== !1 && o instanceof x && o.hasOwnProperty(g) && o.hasOwnProperty(_) && o[g] !== null) ae(o), re(e, o[g], o[_]);
					else if (r !== !1 && typeof u == "function") try {
						u.call(o, l(ne(e, r)), l(ne(e, !1)));
					} catch (t) {
						l(() => {
							re(e, !1, t);
						})();
					}
					else {
						e[g] = r;
						let l = e[_];
						if (e[_] = o, e[v] === v && r === !0 && (e[g] = e[te], e[_] = e[ee]), r === !1 && o instanceof Error) {
							let e = t.currentTask && t.currentTask.data && t.currentTask.data.__creationTrace__;
							e && i(o, b, {
								configurable: !0,
								enumerable: !1,
								writable: !0,
								value: e
							});
						}
						for (let t = 0; t < l.length;) oe(e, l[t++], l[t++], l[t++], l[t++]);
						if (l.length == 0 && r == 0) {
							e[g] = 0;
							let r = o;
							try {
								throw Error("Uncaught (in promise): " + a(o) + (o && o.stack ? "\n" + o.stack : ""));
							} catch (e) {
								r = e;
							}
							c && (r.throwOriginal = !0), r.rejection = o, r.promise = e, r.zone = t.current, r.task = t.currentTask, s.push(r), n.scheduleMicroTask();
						}
					}
				}
				return e;
			}
			let ie = o("rejectionHandledHandler");
			function ae(e) {
				if (e[g] === 0) {
					try {
						let n = t[ie];
						n && typeof n == "function" && n.call(this, {
							rejection: e[_],
							promise: e
						});
					} catch {}
					e[g] = !1;
					for (let t = 0; t < s.length; t++) e === s[t].promise && s.splice(t, 1);
				}
			}
			function oe(e, t, n, r, i) {
				ae(e);
				let a = e[g], o = a ? typeof r == "function" ? r : m : typeof i == "function" ? i : h;
				t.scheduleMicroTask("Promise.then", () => {
					try {
						let r = e[_], i = !!n && v === n[v];
						i && (n[ee] = r, n[te] = a), re(n, !0, t.run(o, void 0, i && o !== h && o !== m ? [] : [r]));
					} catch (e) {
						re(n, !1, e);
					}
				}, n);
			}
			let se = function() {}, ce = e.AggregateError;
			class x {
				static toString() {
					return "function ZoneAwarePromise() { [native code] }";
				}
				static resolve(e) {
					return e instanceof x ? e : re(new this(null), !0, e);
				}
				static reject(e) {
					return re(new this(null), !1, e);
				}
				static withResolvers() {
					let e = {};
					return e.promise = new x((t, n) => {
						e.resolve = t, e.reject = n;
					}), e;
				}
				static any(e) {
					if (!e || typeof e[Symbol.iterator] != "function") return Promise.reject(new ce([], "All promises were rejected"));
					let t = [], n = 0;
					try {
						for (let r of e) n++, t.push(x.resolve(r));
					} catch {
						return Promise.reject(new ce([], "All promises were rejected"));
					}
					if (n === 0) return Promise.reject(new ce([], "All promises were rejected"));
					let r = !1, i = [];
					return new x((e, a) => {
						for (let o = 0; o < t.length; o++) t[o].then((t) => {
							r || (r = !0, e(t));
						}, (e) => {
							i.push(e), --n === 0 && (r = !0, a(new ce(i, "All promises were rejected")));
						});
					});
				}
				static race(e) {
					let t, n, r = new this((e, r) => {
						t = e, n = r;
					});
					function i(e) {
						t(e);
					}
					function a(e) {
						n(e);
					}
					for (let t of e) p(t) || (t = this.resolve(t)), t.then(i, a);
					return r;
				}
				static all(e) {
					return x.allWithCallback(e);
				}
				static allSettled(e) {
					return (this && this.prototype instanceof x ? this : x).allWithCallback(e, {
						thenCallback: (e) => ({
							status: "fulfilled",
							value: e
						}),
						errorCallback: (e) => ({
							status: "rejected",
							reason: e
						})
					});
				}
				static allWithCallback(e, t) {
					let n, r, i = new this((e, t) => {
						n = e, r = t;
					}), a = 2, o = 0, s = [];
					for (let i of e) {
						p(i) || (i = this.resolve(i));
						let e = o;
						try {
							i.then((r) => {
								s[e] = t ? t.thenCallback(r) : r, --a === 0 && n(s);
							}, (i) => {
								t ? (s[e] = t.errorCallback(i), --a === 0 && n(s)) : r(i);
							});
						} catch (e) {
							r(e);
						}
						a++, o++;
					}
					return (a -= 2) == 0 && n(s), i;
				}
				constructor(e) {
					let t = this;
					if (!(t instanceof x)) throw Error("Must be an instanceof Promise.");
					t[g] = null, t[_] = [];
					try {
						let n = y();
						e && e(n(ne(t, !0)), n(ne(t, !1)));
					} catch (e) {
						re(t, !1, e);
					}
				}
				get [Symbol.toStringTag]() {
					return "Promise";
				}
				get [Symbol.species]() {
					return x;
				}
				then(e, n) {
					let r = this.constructor?.[Symbol.species];
					r && typeof r == "function" || (r = this.constructor || x);
					let i = new r(se), a = t.current;
					return this[g] == null ? this[_].push(a, i, e, n) : oe(this, a, i, e, n), i;
				}
				catch(e) {
					return this.then(null, e);
				}
				finally(e) {
					let n = this.constructor?.[Symbol.species];
					n && typeof n == "function" || (n = x);
					let r = new n(se);
					r[v] = v;
					let i = t.current;
					return this[g] == null ? this[_].push(i, r, e, e) : oe(this, i, r, e, e), r;
				}
			}
			x.resolve = x.resolve, x.reject = x.reject, x.race = x.race, x.all = x.all;
			let le = e[l] = e.Promise;
			e.Promise = x;
			let ue = o("thenPatched");
			function de(e) {
				let t = e.prototype, n = r(t, "then");
				if (n && (n.writable === !1 || !n.configurable)) return;
				let i = t.then;
				t[u] = i, e.prototype.then = function(e, t) {
					return new x((e, t) => {
						i.call(this, e, t);
					}).then(e, t);
				}, e[ue] = !0;
			}
			n.patchThen = de;
			function fe(e) {
				return function(t, n) {
					let r = e.apply(t, n);
					if (r instanceof x) return r;
					let i = r.constructor;
					return i[ue] || de(i), r;
				};
			}
			return le && (de(le), me(e, "fetch", (e) => fe(e))), Promise[t.__symbol__("uncaughtPromiseErrors")] = s, x;
		});
	}
	function ft(e) {
		e.__load_patch("toString", (e) => {
			let t = Function.prototype.toString, n = _("OriginalDelegate"), r = _("Promise"), i = _("Error"), a = function() {
				if (typeof this == "function") {
					let a = this[n];
					if (a) return typeof a == "function" ? t.call(a) : Object.prototype.toString.call(a);
					if (this === Promise) {
						let n = e[r];
						if (n) return t.call(n);
					}
					if (this === Error) {
						let n = e[i];
						if (n) return t.call(n);
					}
				}
				return t.call(this);
			};
			a[n] = t, Function.prototype.toString = a;
			let o = Object.prototype.toString;
			Object.prototype.toString = function() {
				return typeof Promise == "function" && this instanceof Promise ? "[object Promise]" : o.call(this);
			};
		});
	}
	function pt(e, t, n, r, i) {
		let a = Zone.__symbol__(r);
		if (t[a]) return;
		let o = t[a] = t[r];
		t[r] = function(a, s, c) {
			return s && s.prototype && i.forEach(function(t) {
				let i = `${n}.${r}::` + t, a = s.prototype;
				try {
					if (a.hasOwnProperty(t)) {
						let n = e.ObjectGetOwnPropertyDescriptor(a, t);
						n && n.value ? (n.value = e.wrapWithCurrentZone(n.value, i), e._redefineProperty(s.prototype, t, n)) : a[t] && (a[t] = e.wrapWithCurrentZone(a[t], i));
					} else a[t] && (a[t] = e.wrapWithCurrentZone(a[t], i));
				} catch {}
			}), o.call(t, a, s, c);
		}, e.attachOriginToPatched(t[r], o);
	}
	function mt(e) {
		e.__load_patch("util", (e, t, n) => {
			let a = lt(e);
			n.patchOnProperties = de, n.patchMethod = me, n.bindArguments = y, n.patchMacroTask = he;
			let u = t.__symbol__("BLACK_LISTED_EVENTS"), d = t.__symbol__("UNPATCHED_EVENTS");
			e[d] && (e[u] = e[d]), e[u] && (t[u] = t[d] = e[u]), n.patchEventPrototype = rt, n.patchEventTarget = tt, n.isIEOrEdge = ye, n.ObjectDefineProperty = i, n.ObjectGetOwnPropertyDescriptor = r, n.ObjectCreate = o, n.ArraySlice = s, n.patchClass = pe, n.wrapWithCurrentZone = h, n.filterProperties = st, n.attachOriginToPatched = ge, n._redefineProperty = Object.defineProperty, n.patchCallbacks = pt, n.getGlobalObjects = () => ({
				globalSources: we,
				zoneSymbolEventNames: Ce,
				eventNames: a,
				isBrowser: oe,
				isMix: se,
				isNode: ae,
				TRUE_STR: f,
				FALSE_STR: p,
				ZONE_SYMBOL_PREFIX: m,
				ADD_EVENT_LISTENER_STR: c,
				REMOVE_EVENT_LISTENER_STR: l
			});
		});
	}
	var ht = function() {
		let e = globalThis, r = e[t("forceDuplicateZoneCheck")] === !0;
		if (e.Zone && (r || typeof e.Zone.__symbol__ != "function")) throw Error("Zone already loaded.");
		return e.Zone ??= n(), e.Zone;
	}();
	(function(e) {
		dt(e), ft(e), mt(e);
	})(ht), function(e) {
		e.__load_patch("legacy", (t) => {
			let n = t[e.__symbol__("legacyPatch")];
			n && n();
		}), e.__load_patch("timers", (e) => {
			let t = "clear";
			at(e, "set", t, "Timeout"), at(e, "set", t, "Interval"), at(e, "set", t, "Immediate");
		}), e.__load_patch("requestAnimationFrame", (e) => {
			at(e, "request", "cancel", "AnimationFrame"), at(e, "mozRequest", "mozCancel", "AnimationFrame"), at(e, "webkitRequest", "webkitCancel", "AnimationFrame");
		}), e.__load_patch("blocking", (e, t) => {
			let n = [
				"alert",
				"prompt",
				"confirm"
			];
			for (let r = 0; r < n.length; r++) me(e, n[r], (n, r, i) => function(r, a) {
				return t.current.run(n, e, a, i);
			});
		}), e.__load_patch("EventTarget", (e, t, n) => {
			(function(e, t) {
				t.patchEventPrototype(e, t);
			})(e, n), ot(e, n);
			let r = e.XMLHttpRequestEventTarget;
			r && r.prototype && n.patchEventTarget(e, n, [r.prototype]);
		}), e.__load_patch("MutationObserver", (e, t, n) => {
			pe("MutationObserver"), pe("WebKitMutationObserver");
		}), e.__load_patch("IntersectionObserver", (e, t, n) => {
			pe("IntersectionObserver");
		}), e.__load_patch("FileReader", (e, t, n) => {
			pe("FileReader");
		}), e.__load_patch("on_property", (e, t, n) => {
			ut(n, e);
		}), e.__load_patch("customElements", (e, t, n) => {
			{
				let t = e, r = n;
				{
					let { isBrowser: e, isMix: n } = r.getGlobalObjects();
					(e || n) && t.customElements && "customElements" in t && r.patchCallbacks(r, t.customElements, "customElements", "define", [
						"connectedCallback",
						"disconnectedCallback",
						"adoptedCallback",
						"attributeChangedCallback",
						"formAssociatedCallback",
						"formDisabledCallback",
						"formResetCallback",
						"formStateRestoreCallback"
					]);
				}
			}
		}), e.__load_patch("XHR", (e, t) => {
			(function(e) {
				let c = e.XMLHttpRequest;
				if (!c) return;
				let l = c.prototype, f = l[u], p = l[d];
				if (!f) {
					let t = e.XMLHttpRequestEventTarget;
					if (t) {
						let e = t.prototype;
						f = e[u], p = e[d];
					}
				}
				let m = "readystatechange", h = "scheduled";
				function v(e) {
					let r = e.data, o = r.target;
					o[a] = !1, o[s] = !1;
					let c = o[i];
					f || (f = o[u], p = o[d]), c && p.call(o, m, c);
					let l = o[i] = () => {
						if (o.readyState === o.DONE) {
							if (!r.aborted && o[a] && e.state === h) {
								let n = o[t.__symbol__("loadfalse")];
								if (o.status !== 0 && n && n.length > 0) {
									let i = e.invoke;
									e.invoke = function() {
										let n = o[t.__symbol__("loadfalse")];
										for (let t = 0; t < n.length; t++) n[t] === e && n.splice(t, 1);
										!r.aborted && e.state === h && i.call(e);
									}, n.push(e);
								} else e.invoke();
							} else !r.aborted && o[a] === !1 && (o[s] = !0);
						}
					};
					return f.call(o, m, l), o[n] || (o[n] = e), re.apply(o, r.args), o[a] = !0, e;
				}
				function ee() {}
				function te(e) {
					let t = e.data;
					return t.aborted = !0, ie.apply(t.target, t.args);
				}
				let ne = me(l, "open", () => function(e, t) {
					return e[r] = t[2] == 0, e[o] = t[1], ne.apply(e, t);
				}), y = _("fetchTaskAborting"), b = _("fetchTaskScheduling"), re = me(l, "send", () => function(e, n) {
					if (t.current[b] === !0 || e[r]) return re.apply(e, n);
					{
						let t = {
							target: e,
							url: e[o],
							isPeriodic: !1,
							args: n,
							aborted: !1
						}, r = g("XMLHttpRequest.send", ee, t, v, te);
						e && e[s] === !0 && !t.aborted && r.state === h && r.invoke();
					}
				}), ie = me(l, "abort", () => function(e, r) {
					let i = e[n];
					if (i && typeof i.type == "string") {
						if (i.cancelFn == null || i.data && i.data.aborted) return;
						i.zone.cancelTask(i);
					} else if (t.current[y] === !0) return ie.apply(e, r);
				});
			})(e);
			let n = _("xhrTask"), r = _("xhrSync"), i = _("xhrListener"), a = _("xhrScheduled"), o = _("xhrURL"), s = _("xhrErrorBeforeScheduled");
		}), e.__load_patch("geolocation", (e) => {
			e.navigator && e.navigator.geolocation && b(e.navigator.geolocation, ["getCurrentPosition", "watchPosition"]);
		}), e.__load_patch("PromiseRejectionEvent", (e, t) => {
			function n(t) {
				return function(n) {
					nt(e, t).forEach((r) => {
						let i = e.PromiseRejectionEvent;
						if (i) {
							let e = new i(t, {
								promise: n.promise,
								reason: n.rejection
							});
							r.invoke(e);
						}
					});
				};
			}
			e.PromiseRejectionEvent && (t[_("unhandledPromiseRejectionHandler")] = n("unhandledrejection"), t[_("rejectionHandledHandler")] = n("rejectionhandled"));
		}), e.__load_patch("queueMicrotask", (e, t, n) => {
			{
				let t = e;
				n.patchMethod(t, "queueMicrotask", (e) => function(e, t) {
					Zone.current.scheduleMicroTask("queueMicrotask", t[0]);
				});
			}
		});
	}(ht);
})(), (() => {
	var e, t, n, r, i, a, o, s = Object.defineProperty, c = Object.defineProperties, l = Object.getOwnPropertyDescriptors, u = Object.getOwnPropertySymbols, d = Object.prototype.hasOwnProperty, f = Object.prototype.propertyIsEnumerable, p = (e, t, n) => t in e ? s(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, m = (e, t) => {
		for (var n in t ||= {}) d.call(t, n) && p(e, n, t[n]);
		if (u) for (var n of u(t)) f.call(t, n) && p(e, n, t[n]);
		return e;
	}, h = (e, t) => c(e, l(t)), g = (e, t) => {
		var n = {};
		for (var r in e) d.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
		if (e != null && u) for (var r of u(e)) t.indexOf(r) < 0 && f.call(e, r) && (n[r] = e[r]);
		return n;
	}, _ = (e, t, n) => new Promise((r, i) => {
		var a = (e) => {
			try {
				s(n.next(e));
			} catch (e) {
				i(e);
			}
		}, o = (e) => {
			try {
				s(n.throw(e));
			} catch (e) {
				i(e);
			}
		}, s = (e) => e.done ? r(e.value) : Promise.resolve(e.value).then(a, o);
		s((n = n.apply(e, t)).next());
	}), v = [null], ee = [!1], te = 1, ne = null, y = Symbol("SIGNAL");
	function b(e) {
		let t = v[0];
		return v[0] = e, t;
	}
	var re = {
		version: 0,
		lastCleanEpoch: 0,
		dirty: !1,
		producers: void 0,
		producersTail: void 0,
		consumers: void 0,
		consumersTail: void 0,
		recomputing: !1,
		consumerAllowSignalWrites: !1,
		consumerIsAlwaysLive: !1,
		kind: "unknown",
		producerMustRecompute: () => !1,
		producerRecomputeValue: () => {},
		consumerMarkedDirty: () => {},
		consumerOnSignalRead: () => {}
	};
	function ie(e) {
		if (ee[0]) throw Error("");
		let t = v[0];
		if (t === null) return;
		t.consumerOnSignalRead(e);
		let n = t.producersTail;
		if (n !== void 0 && n.producer === e) return;
		let r, i = t.recomputing;
		if (i && (r = n === void 0 ? t.producers : n.nextProducer) !== void 0 && r.producer === e) {
			t.producersTail = r, r.lastReadVersion = e.version, r.knownValidAtEpoch = te;
			return;
		}
		let a = e.consumersTail;
		if (a !== void 0 && a.consumer === t && (!i || a.knownValidAtEpoch === te)) return;
		let o = _e(t), s = {
			producer: e,
			consumer: t,
			nextProducer: r,
			prevConsumer: void 0,
			knownValidAtEpoch: te,
			lastReadVersion: e.version,
			nextConsumer: void 0
		};
		t.producersTail = s, n === void 0 ? t.producers = s : n.nextProducer = s, o && he(e, s);
	}
	function ae(e) {
		if ((!_e(e) || e.dirty) && (e.dirty || e.lastCleanEpoch !== te)) {
			if (!e.producerMustRecompute(e) && !pe(e)) {
				x(e);
				return;
			}
			e.producerRecomputeValue(e), x(e);
		}
	}
	function oe(e) {
		if (e.consumers === void 0) return;
		let t = ee[0];
		ee[0] = !0;
		try {
			for (let t = e.consumers; t !== void 0; t = t.nextConsumer) {
				let e = t.consumer;
				e.dirty || ce(e);
			}
		} finally {
			ee[0] = t;
		}
	}
	function se() {
		return v[0]?.consumerAllowSignalWrites !== !1;
	}
	function ce(e) {
		e.dirty = !0, oe(e), e.consumerMarkedDirty?.(e);
	}
	function x(e) {
		e.dirty = !1, e.lastCleanEpoch = te;
	}
	function le(e) {
		return e && ue(e), b(e);
	}
	function ue(e) {
		if (e.producersTail?.knownValidAtEpoch === te) {
			let t = e.producers;
			for (; t !== void 0;) t.knownValidAtEpoch = null, t = t.nextProducer;
		}
		e.producersTail = void 0, e.recomputing = !0;
	}
	function de(e, t) {
		b(t), e && fe(e);
	}
	function fe(e) {
		e.recomputing = !1;
		let t = e.producersTail, n = t === void 0 ? e.producers : t.nextProducer;
		if (n !== void 0) {
			if (_e(e)) do
				n = ge(n);
			while (n !== void 0);
			t === void 0 ? e.producers = void 0 : t.nextProducer = void 0;
		}
	}
	function pe(e) {
		for (let t = e.producers; t !== void 0; t = t.nextProducer) {
			let e = t.producer, n = t.lastReadVersion;
			if (n !== e.version || (ae(e), n !== e.version)) return !0;
		}
		return !1;
	}
	function me(e) {
		if (_e(e)) {
			let t = e.producers;
			for (; t !== void 0;) t = ge(t);
		}
		e.producers = void 0, e.producersTail = void 0, e.consumers = void 0, e.consumersTail = void 0;
	}
	function he(e, t) {
		let n = e.consumersTail, r = _e(e);
		if (n === void 0 ? (t.nextConsumer = void 0, e.consumers = t) : (t.nextConsumer = n.nextConsumer, n.nextConsumer = t), t.prevConsumer = n, e.consumersTail = t, !r) for (let t = e.producers; t !== void 0; t = t.nextProducer) he(t.producer, t);
	}
	function ge(e) {
		let t = e.producer, n = e.nextProducer, r = e.nextConsumer, i = e.prevConsumer;
		if (e.nextConsumer = void 0, e.prevConsumer = void 0, r === void 0 ? t.consumersTail = i : r.prevConsumer = i, i !== void 0) i.nextConsumer = r;
		else if (t.consumers = r, !_e(t)) {
			let e = t.producers;
			for (; e !== void 0;) e = ge(e);
		}
		return n;
	}
	function _e(e) {
		return e.consumerIsAlwaysLive || e.consumers !== void 0;
	}
	function ve(e) {
		ne?.(e);
	}
	function ye(e, t) {
		return Object.is(e, t);
	}
	function be(e, t) {
		let n = Object.create(we);
		n.computation = e, t !== void 0 && (n.equal = t);
		let r = () => {
			if (ae(n), ie(n), n.value === Ce) throw n.error;
			return n.value;
		};
		return r[y] = n, ve(n), r;
	}
	var xe = Symbol("UNSET"), Se = Symbol("COMPUTING"), Ce = Symbol("ERRORED"), we = h(m({}, re), {
		value: xe,
		dirty: !0,
		error: null,
		equal: ye,
		kind: "computed",
		producerMustRecompute(e) {
			return e.value === xe || e.value === Se;
		},
		producerRecomputeValue(e) {
			if (e.value === Se) throw Error("");
			let t = e.value;
			e.value = Se;
			let n = le(e), r, i = !1;
			try {
				r = e.computation(), b(null), i = t !== xe && t !== Ce && r !== Ce && e.equal(t, r), e.error = null;
			} catch (t) {
				r = Ce, e.error = t;
			} finally {
				de(e, n);
			}
			i ? e.value = t : (e.value = r, e.version++);
		}
	}), Te = function() {
		throw Error();
	};
	function Ee(e) {
		Te(e);
	}
	var et = null;
	function tt(e, t) {
		let n = Object.create(rt);
		n.value = e, t !== void 0 && (n.equal = t);
		let r = () => {
			var e = n;
			return ie(e), e.value;
		};
		return r[y] = n, ve(n), [
			r,
			(e) => nt(n, e),
			(e) => function(e, t) {
				se() || Ee(e), nt(e, t(e.value));
			}(n, e)
		];
	}
	function nt(e, t) {
		se() || Ee(e), e.equal(e.value, t) || (e.value = t, function(e) {
			e.version++, te++, oe(e), et?.(e);
		}(e));
	}
	var rt = h(m({}, re), {
		equal: ye,
		value: void 0,
		kind: "signal"
	}), it = [void 0];
	function at() {
		return it[0];
	}
	function ot(e) {
		let t = it[0];
		return it[0] = e, t;
	}
	var st = Symbol("NotFound");
	function ct(e) {
		return e === st || e?.name === "ɵNotFound";
	}
	function lt(e) {
		return typeof e == "function";
	}
	function ut(e) {
		let t = e((e) => {
			Error.call(e), e.stack = (/* @__PURE__ */ Error()).stack;
		});
		return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t;
	}
	var dt = ut((e) => function(t) {
		e(this), this.message = t ? `${t.length} errors occurred during unsubscription:
${t.map((e, t) => `${t + 1}) ${e.toString()}`).join("\n  ")}` : "", this.name = "UnsubscriptionError", this.errors = t;
	});
	function ft(e, t) {
		if (e) {
			let n = e.indexOf(t);
			0 <= n && e.splice(n, 1);
		}
	}
	var pt = class e {
		constructor(e) {
			this.initialTeardown = e, this.closed = !1, this._parentage = null, this._finalizers = null;
		}
		unsubscribe() {
			let e;
			if (!this.closed) {
				this.closed = !0;
				let { _parentage: t } = this;
				if (t) {
					if (this._parentage = null, Array.isArray(t)) for (let e of t) e.remove(this);
					else t.remove(this);
				}
				let { initialTeardown: n } = this;
				if (lt(n)) try {
					n();
				} catch (t) {
					e = t instanceof dt ? t.errors : [t];
				}
				let { _finalizers: r } = this;
				if (r) {
					this._finalizers = null;
					for (let t of r) try {
						gt(t);
					} catch (t) {
						e ??= [], t instanceof dt ? e = [...e, ...t.errors] : e.push(t);
					}
				}
				if (e) throw new dt(e);
			}
		}
		add(t) {
			if (t && t !== this) {
				if (this.closed) gt(t);
				else {
					if (t instanceof e) {
						if (t.closed || t._hasParent(this)) return;
						t._addParent(this);
					}
					(this._finalizers = this._finalizers ?? []).push(t);
				}
			}
		}
		_hasParent(e) {
			let { _parentage: t } = this;
			return t === e || Array.isArray(t) && t.includes(e);
		}
		_addParent(e) {
			let { _parentage: t } = this;
			this._parentage = Array.isArray(t) ? (t.push(e), t) : t ? [t, e] : e;
		}
		_removeParent(e) {
			let { _parentage: t } = this;
			t === e ? this._parentage = null : Array.isArray(t) && ft(t, e);
		}
		remove(t) {
			let { _finalizers: n } = this;
			n && ft(n, t), t instanceof e && t._removeParent(this);
		}
	};
	pt.EMPTY = (() => {
		let e = new pt();
		return e.closed = !0, e;
	})();
	var mt = pt.EMPTY;
	function ht(e) {
		return e instanceof pt || e && "closed" in e && lt(e.remove) && lt(e.add) && lt(e.unsubscribe);
	}
	function gt(e) {
		lt(e) ? e() : e.unsubscribe();
	}
	var _t = {
		onUnhandledError: null,
		onStoppedNotification: null,
		Promise: void 0,
		useDeprecatedSynchronousErrorHandling: !1,
		useDeprecatedNextContext: !1
	}, vt = {
		setTimeout(e, t, ...n) {
			let { delegate: r } = vt;
			return r?.setTimeout ? r.setTimeout(e, t, ...n) : setTimeout(e, t, ...n);
		},
		clearTimeout(e) {
			let { delegate: t } = vt;
			return (t?.clearTimeout || clearTimeout)(e);
		},
		delegate: void 0
	};
	function yt(e) {
		vt.setTimeout(() => {
			let { onUnhandledError: t } = _t;
			if (t) t(e);
			else throw e;
		});
	}
	function bt() {}
	var xt = wt("C", void 0, void 0);
	function St(e) {
		return wt("E", void 0, e);
	}
	function Ct(e) {
		return wt("N", e, void 0);
	}
	function wt(e, t, n) {
		return {
			kind: e,
			value: t,
			error: n
		};
	}
	var Tt = null;
	function Et(e) {
		if (_t.useDeprecatedSynchronousErrorHandling) {
			let t = !Tt;
			if (t && (Tt = {
				errorThrown: !1,
				error: null
			}), e(), t) {
				let { errorThrown: e, error: t } = Tt;
				if (Tt = null, e) throw t;
			}
		} else e();
	}
	var en = class extends pt {
		constructor(e) {
			super(), this.isStopped = !1, e ? (this.destination = e, ht(e) && e.add(this)) : this.destination = cn;
		}
		static create(e, t, n) {
			return new an(e, t, n);
		}
		next(e) {
			this.isStopped ? sn(Ct(e), this) : this._next(e);
		}
		error(e) {
			this.isStopped ? sn(St(e), this) : (this.isStopped = !0, this._error(e));
		}
		complete() {
			this.isStopped ? sn(xt, this) : (this.isStopped = !0, this._complete());
		}
		unsubscribe() {
			this.closed || (this.isStopped = !0, super.unsubscribe(), this.destination = null);
		}
		_next(e) {
			this.destination.next(e);
		}
		_error(e) {
			try {
				this.destination.error(e);
			} finally {
				this.unsubscribe();
			}
		}
		_complete() {
			try {
				this.destination.complete();
			} finally {
				this.unsubscribe();
			}
		}
	}, tn = Function.prototype.bind;
	function nn(e, t) {
		return tn.call(e, t);
	}
	var rn = class {
		constructor(e) {
			this.partialObserver = e;
		}
		next(e) {
			let { partialObserver: t } = this;
			if (t.next) try {
				t.next(e);
			} catch (e) {
				on(e);
			}
		}
		error(e) {
			let { partialObserver: t } = this;
			if (t.error) try {
				t.error(e);
			} catch (e) {
				on(e);
			}
			else on(e);
		}
		complete() {
			let { partialObserver: e } = this;
			if (e.complete) try {
				e.complete();
			} catch (e) {
				on(e);
			}
		}
	}, an = class extends en {
		constructor(e, t, n) {
			super();
			let r;
			if (lt(e) || !e) r = {
				next: e ?? void 0,
				error: t ?? void 0,
				complete: n ?? void 0
			};
			else {
				let t;
				this && _t.useDeprecatedNextContext ? (t = Object.create(e), t.unsubscribe = () => this.unsubscribe(), r = {
					next: e.next && nn(e.next, t),
					error: e.error && nn(e.error, t),
					complete: e.complete && nn(e.complete, t)
				}) : r = e;
			}
			this.destination = new rn(r);
		}
	};
	function on(e) {
		_t.useDeprecatedSynchronousErrorHandling ? function(e) {
			_t.useDeprecatedSynchronousErrorHandling && Tt && (Tt.errorThrown = !0, Tt.error = e);
		}(e) : yt(e);
	}
	function sn(e, t) {
		let { onStoppedNotification: n } = _t;
		n && vt.setTimeout(() => n(e, t));
	}
	var cn = {
		closed: !0,
		next: bt,
		error: function(e) {
			throw e;
		},
		complete: bt
	}, ln = typeof Symbol == "function" && Symbol.observable || "@@observable";
	function un(e) {
		return e;
	}
	function dn(e) {
		return e.length === 0 ? un : e.length === 1 ? e[0] : function(t) {
			return e.reduce((e, t) => t(e), t);
		};
	}
	var fn = class e {
		constructor(e) {
			e && (this._subscribe = e);
		}
		lift(t) {
			let n = new e();
			return n.source = this, n.operator = t, n;
		}
		subscribe(e, t, n) {
			let r = mn(e) ? e : new an(e, t, n);
			return Et(() => {
				let { operator: e, source: t } = this;
				r.add(e ? e.call(r, t) : t ? this._subscribe(r) : this._trySubscribe(r));
			}), r;
		}
		_trySubscribe(e) {
			try {
				return this._subscribe(e);
			} catch (t) {
				e.error(t);
			}
		}
		forEach(e, t) {
			return t = pn(t), new t((t, n) => {
				let r = new an({
					next: (t) => {
						try {
							e(t);
						} catch (e) {
							n(e), r.unsubscribe();
						}
					},
					error: n,
					complete: t
				});
				this.subscribe(r);
			});
		}
		_subscribe(e) {
			return this.source?.subscribe(e);
		}
		[ln]() {
			return this;
		}
		pipe(...e) {
			return dn(e)(this);
		}
		toPromise(e) {
			return e = pn(e), new e((e, t) => {
				let n;
				this.subscribe((e) => n = e, (e) => t(e), () => e(n));
			});
		}
	};
	fn.create = (e) => new fn(e);
	function pn(e) {
		return e ?? _t.Promise ?? Promise;
	}
	function mn(e) {
		return e && e instanceof en || e && lt(e.next) && lt(e.error) && lt(e.complete) && ht(e);
	}
	function hn(e) {
		return (t) => {
			if (function(e) {
				return lt(e?.lift);
			}(t)) return t.lift(function(t) {
				try {
					return e(t, this);
				} catch (e) {
					this.error(e);
				}
			});
			throw TypeError("Unable to lift unknown Observable type");
		};
	}
	function gn(e, t, n, r, i) {
		return new _n(e, t, n, r, i);
	}
	var _n = class extends en {
		constructor(e, t, n, r, i, a) {
			super(e), this.onFinalize = i, this.shouldUnsubscribe = a, this._next = t ? function(n) {
				try {
					t(n);
				} catch (t) {
					e.error(t);
				}
			} : super._next, this._error = r ? function(t) {
				try {
					r(t);
				} catch (t) {
					e.error(t);
				} finally {
					this.unsubscribe();
				}
			} : super._error, this._complete = n ? function() {
				try {
					n();
				} catch (t) {
					e.error(t);
				} finally {
					this.unsubscribe();
				}
			} : super._complete;
		}
		unsubscribe() {
			var e;
			if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
				let { closed: t } = this;
				super.unsubscribe(), t || (e = this.onFinalize) == null || e.call(this);
			}
		}
	}, vn = ut((e) => function() {
		e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
	}), yn = class extends fn {
		constructor() {
			super(), this.closed = !1, this.currentObservers = null, this.observers = [], this.isStopped = !1, this.hasError = !1, this.thrownError = null;
		}
		lift(e) {
			let t = new bn(this, this);
			return t.operator = e, t;
		}
		_throwIfClosed() {
			if (this.closed) throw new vn();
		}
		next(e) {
			Et(() => {
				if (this._throwIfClosed(), !this.isStopped) {
					this.currentObservers ||= Array.from(this.observers);
					for (let t of this.currentObservers) t.next(e);
				}
			});
		}
		error(e) {
			Et(() => {
				if (this._throwIfClosed(), !this.isStopped) {
					this.hasError = this.isStopped = !0, this.thrownError = e;
					let { observers: t } = this;
					for (; t.length;) t.shift().error(e);
				}
			});
		}
		complete() {
			Et(() => {
				if (this._throwIfClosed(), !this.isStopped) {
					this.isStopped = !0;
					let { observers: e } = this;
					for (; e.length;) e.shift().complete();
				}
			});
		}
		unsubscribe() {
			this.isStopped = this.closed = !0, this.observers = this.currentObservers = null;
		}
		get observed() {
			return this.observers?.length > 0;
		}
		_trySubscribe(e) {
			return this._throwIfClosed(), super._trySubscribe(e);
		}
		_subscribe(e) {
			return this._throwIfClosed(), this._checkFinalizedStatuses(e), this._innerSubscribe(e);
		}
		_innerSubscribe(e) {
			let { hasError: t, isStopped: n, observers: r } = this;
			return t || n ? mt : (this.currentObservers = null, r.push(e), new pt(() => {
				this.currentObservers = null, ft(r, e);
			}));
		}
		_checkFinalizedStatuses(e) {
			let { hasError: t, thrownError: n, isStopped: r } = this;
			t ? e.error(n) : r && e.complete();
		}
		asObservable() {
			let e = new fn();
			return e.source = this, e;
		}
	};
	yn.create = (e, t) => new bn(e, t);
	var bn = class extends yn {
		constructor(e, t) {
			super(), this.destination = e, this.source = t;
		}
		next(e) {
			var t, n;
			(n = (t = this.destination)?.next) == null || n.call(t, e);
		}
		error(e) {
			var t, n;
			(n = (t = this.destination)?.error) == null || n.call(t, e);
		}
		complete() {
			var e, t;
			(t = (e = this.destination)?.complete) == null || t.call(e);
		}
		_subscribe(e) {
			return this.source?.subscribe(e) ?? mt;
		}
	}, xn = class extends yn {
		constructor(e) {
			super(), this._value = e;
		}
		get value() {
			return this.getValue();
		}
		_subscribe(e) {
			let t = super._subscribe(e);
			return !t.closed && e.next(this._value), t;
		}
		getValue() {
			let { hasError: e, thrownError: t, _value: n } = this;
			if (e) throw t;
			return this._throwIfClosed(), n;
		}
		next(e) {
			super.next(this._value = e);
		}
	}, Sn = {
		now() {
			return (Sn.delegate || Date).now();
		},
		delegate: void 0
	}, Cn = class extends yn {
		constructor(e = 1 / 0, t = 1 / 0, n = Sn) {
			super(), this._bufferSize = e, this._windowTime = t, this._timestampProvider = n, this._buffer = [], this._infiniteTimeWindow = !0, this._infiniteTimeWindow = t === 1 / 0, this._bufferSize = Math.max(1, e), this._windowTime = Math.max(1, t);
		}
		next(e) {
			let { isStopped: t, _buffer: n, _infiniteTimeWindow: r, _timestampProvider: i, _windowTime: a } = this;
			t || (n.push(e), !r && n.push(i.now() + a)), this._trimBuffer(), super.next(e);
		}
		_subscribe(e) {
			this._throwIfClosed(), this._trimBuffer();
			let t = this._innerSubscribe(e), { _infiniteTimeWindow: n, _buffer: r } = this, i = r.slice();
			for (let t = 0; t < i.length && !e.closed; t += n ? 1 : 2) e.next(i[t]);
			return this._checkFinalizedStatuses(e), t;
		}
		_trimBuffer() {
			let { _bufferSize: e, _timestampProvider: t, _buffer: n, _infiniteTimeWindow: r } = this, i = (r ? 1 : 2) * e;
			if (e < 1 / 0 && i < n.length && n.splice(0, n.length - i), !r) {
				let e = t.now(), r = 0;
				for (let t = 1; t < n.length && n[t] <= e; t += 2) r = t;
				r && n.splice(0, r + 1);
			}
		}
	}, wn = new fn((e) => e.complete());
	function Tn(e) {
		return e[e.length - 1];
	}
	function En(e, t, n, r) {
		return new (n ||= Promise)(function(i, a) {
			function o(e) {
				try {
					c(r.next(e));
				} catch (e) {
					a(e);
				}
			}
			function s(e) {
				try {
					c(r.throw(e));
				} catch (e) {
					a(e);
				}
			}
			function c(e) {
				e.done ? i(e.value) : function(e) {
					return e instanceof n ? e : new n(function(t) {
						t(e);
					});
				}(e.value).then(o, s);
			}
			c((r = r.apply(e, t || [])).next());
		});
	}
	function er(e) {
		var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], r = 0;
		if (n) return n.call(e);
		if (e && typeof e.length == "number") return { next: function() {
			return e && r >= e.length && (e = void 0), {
				value: e && e[r++],
				done: !e
			};
		} };
		throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
	}
	function tr(e) {
		return this instanceof tr ? (this.v = e, this) : new tr(e);
	}
	function nr(e, t, n) {
		if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
		var r = n.apply(e, t || []), i, a = [];
		return i = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), o("next"), o("throw"), o("return", function(e) {
			return function(t) {
				return Promise.resolve(t).then(e, u);
			};
		}), i[Symbol.asyncIterator] = function() {
			return this;
		}, i;
		function o(e, t) {
			r[e] && (i[e] = function(t) {
				return new Promise(function(n, r) {
					a.push([
						e,
						t,
						n,
						r
					]) > 1 || s(e, t);
				});
			}, t && (i[e] = t(i[e])));
		}
		function s(e, t) {
			try {
				c(r[e](t));
			} catch (e) {
				d(a[0][3], e);
			}
		}
		function c(e) {
			e.value instanceof tr ? Promise.resolve(e.value.v).then(l, u) : d(a[0][2], e);
		}
		function l(e) {
			s("next", e);
		}
		function u(e) {
			s("throw", e);
		}
		function d(e, t) {
			e(t), a.shift(), a.length && s(a[0][0], a[0][1]);
		}
	}
	function rr(e) {
		if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
		var t = e[Symbol.asyncIterator], n;
		return t ? t.call(e) : (e = typeof er == "function" ? er(e) : e[Symbol.iterator](), n = {}, r("next"), r("throw"), r("return"), n[Symbol.asyncIterator] = function() {
			return this;
		}, n);
		function r(t) {
			n[t] = e[t] && function(n) {
				return new Promise(function(r, i) {
					n = e[t](n), function(e, t, n, r) {
						Promise.resolve(r).then(function(t) {
							e({
								value: t,
								done: n
							});
						}, t);
					}(r, i, n.done, n.value);
				});
			};
		}
	}
	var ir = ((e) => e && typeof e.length == "number" && typeof e != "function");
	function ar(e) {
		return lt(e?.then);
	}
	function or(e) {
		return lt(e[ln]);
	}
	function sr(e) {
		return Symbol.asyncIterator && lt(e?.[Symbol.asyncIterator]);
	}
	function cr(e) {
		return /* @__PURE__ */ TypeError(`You provided ${typeof e == "object" && e ? "an invalid object" : `'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
	}
	var lr = typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator;
	function ur(e) {
		return lt(e?.[lr]);
	}
	function dr(e) {
		return nr(this, arguments, function* () {
			let t = e.getReader();
			try {
				for (;;) {
					let { value: e, done: n } = yield tr(t.read());
					if (n) return yield tr(void 0);
					yield yield tr(e);
				}
			} finally {
				t.releaseLock();
			}
		});
	}
	function fr(e) {
		return lt(e?.getReader);
	}
	function pr(e) {
		if (e instanceof fn) return e;
		if (e != null) {
			if (or(e)) return mr(e);
			if (ir(e)) return hr(e);
			if (ar(e)) return function(e) {
				return new fn((t) => {
					e.then((e) => {
						t.closed || (t.next(e), t.complete());
					}, (e) => t.error(e)).then(null, yt);
				});
			}(e);
			if (sr(e)) return _r(e);
			if (ur(e)) return gr(e);
			if (fr(e)) return function(e) {
				return _r(dr(e));
			}(e);
		}
		throw cr(e);
	}
	function mr(e) {
		return new fn((t) => {
			let n = e[ln]();
			if (lt(n.subscribe)) return n.subscribe(t);
			throw TypeError("Provided object does not correctly implement Symbol.observable");
		});
	}
	function hr(e) {
		return new fn((t) => {
			for (let n = 0; n < e.length && !t.closed; n++) t.next(e[n]);
			t.complete();
		});
	}
	function gr(e) {
		return new fn((t) => {
			for (let n of e) if (t.next(n), t.closed) return;
			t.complete();
		});
	}
	function _r(e) {
		return new fn((t) => {
			vr(e, t).catch((e) => t.error(e));
		});
	}
	function vr(e, t) {
		var n, r, i, a;
		return En(this, void 0, void 0, function* () {
			try {
				for (n = rr(e); !(r = yield n.next()).done;) {
					let e = r.value;
					if (t.next(e), t.closed) return;
				}
			} catch (e) {
				i = { error: e };
			} finally {
				try {
					r && !r.done && (a = n.return) && (yield a.call(n));
				} finally {
					if (i) throw i.error;
				}
			}
			t.complete();
		});
	}
	function yr(e, t, n, r = 0, i = !1) {
		let a = t.schedule(function() {
			n(), i ? e.add(this.schedule(null, r)) : this.unsubscribe();
		}, r);
		if (e.add(a), !i) return a;
	}
	function br(e, t = 0) {
		return hn((n, r) => {
			n.subscribe(gn(r, (n) => yr(r, e, () => r.next(n), t), () => yr(r, e, () => r.complete(), t), (n) => yr(r, e, () => r.error(n), t)));
		});
	}
	function xr(e, t = 0) {
		return hn((n, r) => {
			r.add(e.schedule(() => n.subscribe(r), t));
		});
	}
	function Sr(e, t) {
		return new fn((n) => {
			let r = 0;
			return t.schedule(function() {
				r === e.length ? n.complete() : (n.next(e[r++]), n.closed || this.schedule());
			});
		});
	}
	function Cr(e, t) {
		return new fn((n) => {
			let r;
			return yr(n, t, () => {
				r = e[lr](), yr(n, t, () => {
					let e, t;
					try {
						({value: e, done: t} = r.next());
					} catch (e) {
						n.error(e);
						return;
					}
					t ? n.complete() : n.next(e);
				}, 0, !0);
			}), () => lt(r?.return) && r.return();
		});
	}
	function wr(e, t) {
		if (!e) throw Error("Iterable cannot be null");
		return new fn((n) => {
			yr(n, t, () => {
				let r = e[Symbol.asyncIterator]();
				yr(n, t, () => {
					r.next().then((e) => {
						e.done ? n.complete() : n.next(e.value);
					});
				}, 0, !0);
			});
		});
	}
	function Tr(e, t) {
		if (e != null) {
			if (or(e)) return function(e, t) {
				return pr(e).pipe(xr(t), br(t));
			}(e, t);
			if (ir(e)) return Sr(e, t);
			if (ar(e)) return function(e, t) {
				return pr(e).pipe(xr(t), br(t));
			}(e, t);
			if (sr(e)) return wr(e, t);
			if (ur(e)) return Cr(e, t);
			if (fr(e)) return function(e, t) {
				return wr(dr(e), t);
			}(e, t);
		}
		throw cr(e);
	}
	function Er(e, t) {
		return hn((n, r) => {
			let i = 0;
			n.subscribe(gn(r, (n) => {
				r.next(e.call(t, n, i++));
			}));
		});
	}
	function ei(e, t, n, r, i, a, o, s) {
		let c = [], l = 0, u = 0, d = !1, f = () => {
			d && !c.length && !l && t.complete();
		}, p = (e) => l < r ? m(e) : c.push(e), m = (e) => {
			a && t.next(e), l++;
			let s = !1;
			pr(n(e, u++)).subscribe(gn(t, (e) => {
				i?.(e), a ? p(e) : t.next(e);
			}, () => {
				s = !0;
			}, void 0, () => {
				if (s) try {
					for (l--; c.length && l < r;) {
						let e = c.shift();
						o ? yr(t, o, () => m(e)) : m(e);
					}
					f();
				} catch (e) {
					t.error(e);
				}
			}));
		};
		return e.subscribe(gn(t, p, () => {
			d = !0, f();
		})), () => {
			s?.();
		};
	}
	function ti(e, t, n = 1 / 0) {
		return lt(t) ? ti((n, r) => Er((e, i) => t(n, e, r, i))(pr(e(n, r))), n) : (typeof t == "number" && (n = t), hn((t, r) => ei(t, r, e, n)));
	}
	function ni(e = 1 / 0) {
		return ti(un, e);
	}
	function ri(...e) {
		var t;
		let n = (t = Tn(e)) && lt(t.schedule) ? e.pop() : void 0, r = function(e, t) {
			return typeof Tn(e) == "number" ? e.pop() : t;
		}(e, 1 / 0), i = e;
		return i.length ? i.length === 1 ? pr(i[0]) : ni(r)(function(e, t) {
			return t ? Tr(e, t) : pr(e);
		}(i, n)) : wn;
	}
	function ii(e, t) {
		return hn((n, r) => {
			let i = null, a = 0, o = !1, s = () => o && !i && r.complete();
			n.subscribe(gn(r, (n) => {
				i?.unsubscribe();
				let o = 0, c = a++;
				pr(e(n, c)).subscribe(i = gn(r, (e) => r.next(t ? t(n, e, c, o++) : e), () => {
					i = null, s();
				}));
			}, () => {
				o = !0, s();
			}));
		});
	}
	var ai = "https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss", oi = class extends Error {
		code;
		constructor(e, t) {
			super(si(e, t)), this.code = e;
		}
	};
	function si(e, t) {
		return `${function(e) {
			return `NG0${Math.abs(e)}`;
		}(e)}${t ? ": " + t : ""}`;
	}
	function ci(e) {
		for (let t in e) if (e[t] === ci) return t;
		throw Error("");
	}
	function li(e) {
		if (typeof e == "string") return e;
		if (Array.isArray(e)) return `[${e.map(li).join(", ")}]`;
		if (e == null) return "" + e;
		let t = e.overriddenName || e.name;
		if (t) return `${t}`;
		let n = e.toString();
		if (n == null) return "" + n;
		let r = n.indexOf("\n");
		return r >= 0 ? n.slice(0, r) : n;
	}
	function ui(e, t) {
		return e ? t ? `${e} ${t}` : e : t || "";
	}
	var di = ci({ __forward_ref__: ci });
	function fi(e) {
		return e.__forward_ref__ = fi, e;
	}
	function pi(e) {
		return typeof e == "function" && Object.hasOwn(e, di) && e.__forward_ref__ === fi ? e() : e;
	}
	function mi(e) {
		return {
			token: e.token,
			providedIn: e.providedIn || null,
			factory: e.factory,
			value: void 0
		};
	}
	function hi(e) {
		return {
			providers: e.providers || [],
			imports: e.imports || []
		};
	}
	function gi(e) {
		return function(e, t) {
			return Object.hasOwn(e, t) && e[t] || null;
		}(e, vi);
	}
	function _i(e) {
		return e && Object.hasOwn(e, yi) ? e[yi] : null;
	}
	var vi = ci({ ɵprov: ci }), yi = ci({ ɵinj: ci }), bi = class {
		_desc;
		ngMetadataName = "InjectionToken";
		ɵprov;
		constructor(e, t) {
			this._desc = e, this.ɵprov = void 0, typeof t == "number" ? this.__NG_ELEMENT_ID__ = t : t !== void 0 && (this.ɵprov = mi({
				token: this,
				providedIn: t.providedIn || "root",
				factory: t.factory
			}));
		}
		get multi() {
			return this;
		}
		toString() {
			return `InjectionToken ${this._desc}`;
		}
	};
	function xi(e) {
		return e && !!e.ɵproviders;
	}
	var Si = ci({ ɵcmp: ci }), Ci = ci({ ɵdir: ci }), wi = ci({ ɵpipe: ci }), Ti = ci({ ɵfac: ci }), Ei = ci({ __NG_ELEMENT_ID__: ci }), ea = ci({ __NG_ENV_ID__: ci });
	function ta(e) {
		return ia(e, "@Component"), e[Si] || null;
	}
	function na(e) {
		return ia(e, "@Directive"), e[Ci] || null;
	}
	function ra(e) {
		return ia(e, "@Pipe"), e[wi] || null;
	}
	function ia(e, t) {
		if (e == null) throw new oi(-919, !1);
	}
	function aa(e) {
		return typeof e == "string" ? e : e == null ? "" : String(e);
	}
	var oa = ci({ ngErrorCode: ci }), sa = ci({ ngErrorMessage: ci }), ca = ci({ ngTokenPath: ci });
	function la(e, t) {
		return da("", -200, t);
	}
	function ua(e, t) {
		throw new oi(-201, !1);
	}
	function da(e, t, n) {
		let r = new oi(t, e);
		return r[oa] = t, r[sa] = e, n && (r[ca] = n), r;
	}
	function fa(e) {
		return e[oa];
	}
	var pa;
	function ma() {
		return pa;
	}
	function ha(e) {
		let t = pa;
		return pa = e, t;
	}
	function ga(e, t, n) {
		let r = gi(e);
		if (r && r.providedIn == "root") return r.value === void 0 ? r.value = r.factory() : r.value;
		if (n & 8) return null;
		if (t !== void 0) return t;
		ua(e, "");
	}
	var _a = globalThis, va = {}, ya = "__NG_DI_FLAG__", ba = class {
		injector;
		constructor(e) {
			this.injector = e;
		}
		retrieve(e, t) {
			let n = Ca(t) || 0;
			try {
				return this.injector.get(e, n & 8 ? null : va, n);
			} catch (e) {
				if (ct(e)) return e;
				throw e;
			}
		}
	};
	function xa(e, t = 0) {
		let n = at();
		if (n === void 0) throw new oi(-203, !1);
		if (n === null) return ga(e, void 0, t);
		{
			let r = function(e) {
				return {
					optional: !!(e & 8),
					host: !!(e & 1),
					self: !!(e & 2),
					skipSelf: !!(e & 4)
				};
			}(t), i = n.retrieve(e, r);
			if (ct(i)) {
				if (r.optional) return null;
				throw i;
			}
			return i;
		}
	}
	function Sa(e, t = 0) {
		return (ma() || xa)(pi(e), t);
	}
	function S(e, t) {
		return Sa(e, Ca(t));
	}
	function Ca(e) {
		return typeof e > "u" || typeof e == "number" ? e : 0 | (e.optional && 8) | (e.host && 1) | (e.self && 2) | (e.skipSelf && 4);
	}
	function wa(e) {
		let t = [];
		for (let n = 0; n < e.length; n++) {
			let r = pi(e[n]);
			if (Array.isArray(r)) {
				if (r.length === 0) throw new oi(900, !1);
				let e, n = 0;
				for (let t = 0; t < r.length; t++) {
					let i = r[t], a = Ta(i);
					typeof a == "number" ? a === -1 ? e = i.token : n |= a : e = i;
				}
				t.push(Sa(e, n));
			} else t.push(Sa(r));
		}
		return t;
	}
	function Ta(e) {
		return e[ya];
	}
	function Ea(e, t) {
		return Object.hasOwn(e, Ti) ? e[Ti] : null;
	}
	function eo(e, t, n) {
		if (e.length !== t.length) return !1;
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t[r];
			if (n && (i = n(i), a = n(a)), a !== i) return !1;
		}
		return !0;
	}
	function to(e) {
		return e.flat(1e400);
	}
	function no(e, t) {
		e.forEach((e) => Array.isArray(e) ? no(e, t) : t(e));
	}
	function ro(e, t, n) {
		t >= e.length ? e.push(n) : e.splice(t, 0, n);
	}
	function io(e, t) {
		return t >= e.length - 1 ? e.pop() : e.splice(t, 1)[0];
	}
	function ao(e, t) {
		let n = [];
		for (let r = 0; r < e; r++) n.push(t);
		return n;
	}
	function oo(e, t, n, r) {
		let i = e.length;
		if (i == t) e.push(n, r);
		else if (i === 1) e.push(r, e[0]), e[0] = n;
		else {
			for (i--, e.push(e[i - 1], e[i]); i > t;) {
				let t = i - 2;
				e[i] = e[t], i--;
			}
			e[t] = n, e[t + 1] = r;
		}
	}
	function so(e, t, n) {
		let r = lo(e, t);
		return r >= 0 ? e[r | 1] = n : (r = ~r, oo(e, r, t, n)), r;
	}
	function co(e, t) {
		let n = lo(e, t);
		if (n >= 0) return e[n | 1];
	}
	function lo(e, t) {
		return uo(e, t, 1);
	}
	function uo(e, t, n) {
		let r = 0, i = e.length >> n;
		for (; i !== r;) {
			let a = r + (i - r >> 1), o = e[a << n];
			if (t === o) return a << n;
			o > t ? i = a : r = a + 1;
		}
		return ~(i << n);
	}
	var fo = {}, po = [], mo = new bi(""), ho = new bi("", -1), go = new bi(""), _o = class {
		get(e, t = va) {
			if (t === va) {
				let e = da("", -201);
				throw e.name = "ɵNotFound", e;
			}
			return t;
		}
	};
	function vo(...e) {
		return {
			ɵproviders: yo(!0, e),
			ɵfromNgModule: !0
		};
	}
	function yo(e, ...t) {
		let n = [], r = /* @__PURE__ */ new Set(), i, a = (e) => {
			n.push(e);
		};
		return no(t, (e) => {
			let t = e;
			xo(t, a, [], r) && (i ||= []).push(t);
		}), i !== void 0 && bo(i, a), n;
	}
	function bo(e, t) {
		for (let n = 0; n < e.length; n++) {
			let { ngModule: r, providers: i } = e[n];
			So(i, (e) => {
				t(e, r);
			});
		}
	}
	function xo(e, t, n, r) {
		if (!(e = pi(e))) return !1;
		let i = null, a = _i(e), o = !a && ta(e);
		if (!a && !o) {
			let t = e.ngModule;
			if (a = _i(t)) i = t;
			else return !1;
		} else {
			if (o && !o.standalone) return !1;
			i = e;
		}
		let s = r.has(i);
		if (o) {
			if (s) return !1;
			if (r.add(i), o.dependencies) {
				let e = typeof o.dependencies == "function" ? o.dependencies() : o.dependencies;
				for (let i of e) xo(i, t, n, r);
			}
		} else if (a) {
			if (a.imports != null && !s) {
				r.add(i);
				let e;
				no(a.imports, (i) => {
					xo(i, t, n, r) && (e ||= []).push(i);
				}), e !== void 0 && bo(e, t);
			}
			if (!s) {
				let e = Ea(i) || (() => new i());
				t({
					provide: i,
					useFactory: e,
					deps: po
				}, i), t({
					provide: go,
					useValue: i,
					multi: !0
				}, i), t({
					provide: mo,
					useValue: () => Sa(i),
					multi: !0
				}, i);
			}
			let o = a.providers;
			if (o != null && !s) {
				let n = e;
				So(o, (e) => {
					t(e, n);
				});
			}
		} else return !1;
		return i !== e && e.providers !== void 0;
	}
	function So(e, t) {
		for (let n of e) xi(n) && (n = n.ɵproviders), Array.isArray(n) ? So(n, t) : t(n);
	}
	var Co = ci({
		provide: String,
		useValue: ci
	});
	function wo(e) {
		return typeof e == "object" && !!e && Co in e;
	}
	function To(e) {
		return typeof e == "function";
	}
	var Eo = new bi(""), es = {}, ts = {}, ns;
	function rs() {
		return ns === void 0 && (ns = new _o()), ns;
	}
	var is = class {}, as = class extends is {
		parent;
		source;
		scopes;
		records = /* @__PURE__ */ new Map();
		_ngOnDestroyHooks = /* @__PURE__ */ new Set();
		_onDestroyHooks = [];
		get destroyed() {
			return this._destroyed;
		}
		_destroyed = !1;
		injectorDefTypes;
		constructor(e, t, n, r) {
			super(), this.parent = t, this.source = n, this.scopes = r, ms(e, (e) => this.processProvider(e)), this.records.set(ho, ds(void 0, this)), r.has("environment") && this.records.set(is, ds(void 0, this));
			let i = this.records.get(Eo);
			i != null && typeof i.value == "string" && this.scopes.add(i.value), this.injectorDefTypes = new Set(this.get(go, po, { self: !0 }));
		}
		retrieve(e, t) {
			let n = Ca(t) || 0;
			try {
				return this.get(e, va, n);
			} catch (e) {
				if (ct(e)) return e;
				throw e;
			}
		}
		destroy() {
			us(this), this._destroyed = !0;
			let e = b(null);
			try {
				for (let e of this._ngOnDestroyHooks) e.ngOnDestroy();
				let e = this._onDestroyHooks;
				this._onDestroyHooks = [];
				for (let t of e) t();
			} finally {
				this.records.clear(), this._ngOnDestroyHooks.clear(), this.injectorDefTypes.clear(), b(e);
			}
		}
		onDestroy(e) {
			return us(this), this._onDestroyHooks.push(e), () => this.removeOnDestroy(e);
		}
		runInContext(e) {
			us(this);
			let t = ot(this), n = ha(void 0);
			try {
				return e();
			} finally {
				ot(t), ha(n);
			}
		}
		get(e, t = va, n) {
			if (us(this), Object.hasOwn(e, ea)) return e[ea](this);
			let r = Ca(n), i = ot(this), a = ha(void 0);
			try {
				if (!(r & 4)) {
					let t = this.records.get(e);
					if (t === void 0) {
						let n = ps(e) && gi(e);
						t = n && this.injectableDefInScope(n) ? ds(os(e), es) : null, this.records.set(e, t);
					}
					if (t != null) return this.hydrate(e, t, r);
				}
				let n = r & 2 ? rs() : this.parent;
				return t = r & 8 && t === va ? null : t, n.get(e, t);
			} catch (e) {
				let t = fa(e);
				throw t === -200 || t === -201 ? new oi(t, null) : e;
			} finally {
				ha(a), ot(i);
			}
		}
		resolveInjectorInitializers() {
			let e = b(null), t = ot(this), n = ha(void 0);
			try {
				let e = this.get(mo, po, { self: !0 });
				for (let t of e) t();
			} finally {
				ot(t), ha(n), b(e);
			}
		}
		toString() {
			return "R3Injector[...]";
		}
		processProvider(e) {
			e = pi(e);
			let t = To(e) ? e : pi(e && e.provide), n = cs(e);
			if (!To(e) && e.multi === !0) {
				let n = this.records.get(t);
				n || (n = ds(void 0, es, !0), n.factory = () => wa(n.multi), this.records.set(t, n)), t = e, n.multi.push(e);
			}
			this.records.set(t, n);
		}
		hydrate(e, t, n) {
			let r = b(null);
			try {
				if (t.value === ts) throw la("");
				return t.value === es && (t.value = ts, t.value = t.factory(void 0, n)), typeof t.value == "object" && t.value && fs(t.value) && this._ngOnDestroyHooks.add(t.value), t.value;
			} finally {
				b(r);
			}
		}
		injectableDefInScope(e) {
			if (!e.providedIn) return !1;
			let t = pi(e.providedIn);
			return typeof t == "string" ? t === "any" || this.scopes.has(t) : this.injectorDefTypes.has(t);
		}
		removeOnDestroy(e) {
			let t = this._onDestroyHooks.indexOf(e);
			t !== -1 && this._onDestroyHooks.splice(t, 1);
		}
	};
	function os(e) {
		let t = gi(e), n = t === null ? Ea(e) : t.factory;
		if (n !== null) return n;
		if (e instanceof bi) throw new oi(-204, !1);
		if (e instanceof Function) return ss(e);
		throw new oi(-204, !1);
	}
	function ss(e) {
		if (e.length > 0) throw new oi(-204, !1);
		let t = function(e) {
			return (e?.[vi] ?? null) || null;
		}(e);
		return t === null ? () => new e() : () => t.factory(e);
	}
	function cs(e) {
		return wo(e) ? ds(void 0, e.useValue) : ds(ls(e), es);
	}
	function ls(e, t, n) {
		let r;
		if (To(e)) {
			let t = pi(e);
			return Ea(t) || os(t);
		}
		if (wo(e)) r = () => pi(e.useValue);
		else if (e && e.useFactory) r = () => e.useFactory(...wa(e.deps || []));
		else if (e && e.useExisting) r = (t, n) => Sa(pi(e.useExisting), n !== void 0 && n & 8 ? 8 : void 0);
		else {
			let t = pi(e && (e.useClass || e.provide));
			if (e.deps) r = () => new t(...wa(e.deps));
			else return Ea(t) || os(t);
		}
		return r;
	}
	function us(e) {
		if (e.destroyed) throw new oi(-205, !1);
	}
	function ds(e, t, n = !1) {
		return {
			factory: e,
			value: t,
			multi: n ? [] : void 0
		};
	}
	function fs(e) {
		return typeof e == "object" && !!e && typeof e.ngOnDestroy == "function";
	}
	function ps(e) {
		return typeof e == "function" || typeof e == "object" && e.ngMetadataName === "InjectionToken";
	}
	function ms(e, t) {
		for (let n of e) Array.isArray(n) ? ms(n, t) : n && xi(n) ? ms(n.ɵproviders, t) : t(n);
	}
	function hs(e, t) {
		let n;
		e instanceof as ? (us(e), n = e) : n = new ba(e);
		let r = ot(n), i = ha(void 0);
		try {
			return t();
		} finally {
			ot(r), ha(i);
		}
	}
	function gs() {
		return ma() !== void 0 || at() != null;
	}
	var _s = 0, C = 1, w = 2, vs = 3, ys = 4, bs = 5, xs = 6, Ss = 7, Cs = 8, ws = 9, Ts = 10, Es = 11, ec = 12, tc = 13, nc = 14, rc = 15, ic = 16, ac = 17, oc = 18, sc = 19, cc = 20, lc = 21, uc = 22, dc = 23, fc = 24, pc = 25, mc = 26, hc = 27, gc = 28, _c = 1, vc = 6, yc = 7, bc = 8, xc = 9, Sc = 10;
	function Cc(e) {
		return Array.isArray(e) && typeof e[_c] == "object";
	}
	function wc(e) {
		return Array.isArray(e) && e[_c] === !0;
	}
	function Tc(e) {
		return !!(e.flags & 4);
	}
	function Ec(e) {
		return e.componentOffset > -1;
	}
	function el(e) {
		return (e.flags & 1) == 1;
	}
	function tl(e) {
		return !!e.template;
	}
	function nl(e) {
		return !!(e[w] & 512);
	}
	function rl(e) {
		return (e[w] & 256) == 256;
	}
	var il = (e = il || {}, e[e.NONE = 0] = "NONE", e[e.HTML = 1] = "HTML", e[e.STYLE = 2] = "STYLE", e[e.SCRIPT = 3] = "SCRIPT", e[e.URL = 4] = "URL", e[e.RESOURCE_URL = 5] = "RESOURCE_URL", e[e.ATTRIBUTE_NO_BINDING = 6] = "ATTRIBUTE_NO_BINDING", e), al, ol = "svg", sl = "math", cl = "", ll = "*", ul = () => Object.create(null);
	function dl() {
		return al || (al = ul(), fl(il.HTML, void 0, [["iframe", ["srcdoc"]], ["*", ["innerHTML", "outerHTML"]]]), fl(il.STYLE, void 0, [["*", ["style"]]]), fl(il.URL, void 0, [
			["*", ["formAction"]],
			["area", ["href"]],
			["a", ["href", "xlink:href"]],
			["form", ["action"]]
		]), fl(il.URL, sl, [["*", ["href", "xlink:href"]]]), fl(il.RESOURCE_URL, void 0, [
			["base", ["href"]],
			["embed", ["src"]],
			["frame", ["src"]],
			["iframe", ["src"]],
			["link", ["href"]],
			["object", ["codebase", "data"]]
		]), fl(il.URL, ol, [["a", ["href", "xlink:href"]]]), fl(il.ATTRIBUTE_NO_BINDING, ol, [
			["animate", [
				"attributeName",
				"values",
				"to",
				"from"
			]],
			["set", ["to", "attributeName"]],
			["animateMotion", ["attributeName"]],
			["animateTransform", ["attributeName"]]
		]), fl(il.ATTRIBUTE_NO_BINDING, void 0, [["unknown", [
			"attributeName",
			"values",
			"to",
			"from",
			"sandbox",
			"allow",
			"allowFullscreen",
			"referrerPolicy",
			"csp",
			"fetchPriority",
			"credentialless"
		]], ["iframe", [
			"sandbox",
			"allow",
			"allowFullscreen",
			"referrerPolicy",
			"csp",
			"fetchPriority",
			"credentialless"
		]]]), al);
	}
	function fl(e, t, n) {
		let r = t ?? cl;
		for (let [t, i] of n) {
			let n = t.toLowerCase();
			for (let t of i) {
				let i = t.toLowerCase(), a = al[i] ??= ul(), o = a[r] ??= ul();
				o[n] = e;
			}
		}
	}
	function pl(e, t, n) {
		let r = dl()[t.replace(/^:+/, "").toLowerCase()];
		if (!r) return il.NONE;
		let i = e.toLowerCase(), a;
		if (n) {
			let e = r[n];
			e && (a = e[i] ?? e[ll]);
		}
		if (a === void 0) {
			let e = r[cl];
			e && (a = e[i] ?? e[ll]);
		}
		if (a === void 0 && (!n || n === cl)) {
			let e = r[ol];
			e && (a = e[i]);
		}
		return a ?? il.NONE;
	}
	function ml(e) {
		for (; Array.isArray(e);) e = e[_s];
		return e;
	}
	function hl(e, t) {
		return ml(t[e]);
	}
	function gl(e, t) {
		return ml(t[e.index]);
	}
	function _l(e, t) {
		return e.data[t];
	}
	function vl(e, t) {
		let n = t[e];
		return Cc(n) ? n : n[_s];
	}
	function yl(e) {
		return (e[w] & 128) == 128;
	}
	function bl(e) {
		return wc(e[vs]);
	}
	function xl(e, t) {
		return t == null ? null : e[t];
	}
	function Sl(e) {
		e[ac] = 0;
	}
	function Cl(e) {
		e[w] & 1024 || (e[w] |= 1024, yl(e) && El(e));
	}
	function wl(e) {
		return !!(e[w] & 5120 || e[fc]?.dirty);
	}
	function Tl(e) {
		e[Ts].changeDetectionScheduler?.notify(8), e[w] & 64 && (e[w] |= 1024), wl(e) && El(e);
	}
	function El(e) {
		e[Ts].changeDetectionScheduler?.notify(0);
		let t = nu(e);
		for (; t !== null && !(t[w] & 4096 || (t[w] |= 4096, !yl(t)));) t = nu(t);
	}
	function eu(e, t) {
		if (rl(e)) throw new oi(911, !1);
		e[lc] === null && (e[lc] = []), e[lc].push(t);
	}
	function tu(e, t) {
		if (e[lc] === null) return;
		let n = e[lc].indexOf(t);
		n !== -1 && e[lc].splice(n, 1);
	}
	function nu(e) {
		let t = e[vs];
		return wc(t) ? t[vs] : t;
	}
	function ru(e) {
		return e[Ss] ??= [];
	}
	function iu(e) {
		return e.cleanup ??= [];
	}
	var au = {
		lFrame: od(null),
		bindingsEnabled: !0,
		skipHydrationRootTNode: null
	}, ou = !1;
	function su() {
		au.lFrame.elementDepthCount--;
	}
	function cu() {
		return au.bindingsEnabled;
	}
	function lu() {
		return au.skipHydrationRootTNode !== null;
	}
	function uu(e) {
		return au.skipHydrationRootTNode === e;
	}
	function du() {
		au.skipHydrationRootTNode = null;
	}
	function T() {
		return au.lFrame.lView;
	}
	function fu() {
		return au.lFrame.tView;
	}
	function E(e) {
		return au.lFrame.contextLView = e, e[Cs];
	}
	function D(e) {
		return au.lFrame.contextLView = null, e;
	}
	function pu() {
		let e = mu();
		for (; e !== null && e.type === 64;) e = e.parent;
		return e;
	}
	function mu() {
		return au.lFrame.currentTNode;
	}
	function hu(e, t) {
		let n = au.lFrame;
		n.currentTNode = e, n.isParent = t;
	}
	function gu() {
		return au.lFrame.isParent;
	}
	function _u() {
		au.lFrame.isParent = !1;
	}
	function vu() {
		return ou;
	}
	function yu(e) {
		let t = ou;
		return ou = e, t;
	}
	function bu() {
		let e = au.lFrame, t = e.bindingRootIndex;
		return t === -1 && (t = e.bindingRootIndex = e.tView.bindingStartIndex), t;
	}
	function xu() {
		return au.lFrame.bindingIndex;
	}
	function Su(e) {
		return au.lFrame.bindingIndex = e;
	}
	function Cu() {
		return au.lFrame.bindingIndex++;
	}
	function wu(e) {
		let t = au.lFrame, n = t.bindingIndex;
		return t.bindingIndex += e, n;
	}
	function Tu(e, t) {
		let n = au.lFrame;
		n.bindingIndex = n.bindingRootIndex = e, Eu(t);
	}
	function Eu(e) {
		au.lFrame.currentDirectiveIndex = e;
	}
	function ed() {
		return au.lFrame.currentQueryIndex;
	}
	function td(e) {
		au.lFrame.currentQueryIndex = e;
	}
	function nd(e) {
		let t = e[C];
		return t.type === 2 ? t.declTNode : t.type === 1 ? e[bs] : null;
	}
	function rd(e, t, n) {
		if (n & 4) {
			let r = t, i = e;
			for (; (r = r.parent) === null && !(n & 1) && !((r = nd(i)) === null || (i = i[nc], r.type & 10)););
			if (r === null) return !1;
			t = r, e = i;
		}
		let r = au.lFrame = ad();
		return r.currentTNode = t, r.lView = e, !0;
	}
	function id(e) {
		let t = ad(), n = e[C];
		au.lFrame = t, t.currentTNode = n.firstChild, t.lView = e, t.tView = n, t.contextLView = e, t.bindingIndex = n.bindingStartIndex, t.inI18n = !1;
	}
	function ad() {
		let e = au.lFrame, t = e === null ? null : e.child;
		return t === null ? od(e) : t;
	}
	function od(e) {
		let t = {
			currentTNode: null,
			isParent: !0,
			lView: null,
			tView: null,
			selectedIndex: -1,
			contextLView: null,
			elementDepthCount: 0,
			currentNamespace: null,
			currentDirectiveIndex: -1,
			bindingRootIndex: -1,
			bindingIndex: -1,
			currentQueryIndex: 0,
			parent: e,
			child: null,
			inI18n: !1
		};
		return e !== null && (e.child = t), t;
	}
	function sd() {
		let e = au.lFrame;
		return au.lFrame = e.parent, e.currentTNode = null, e.lView = null, e;
	}
	var cd = sd;
	function ld() {
		let e = sd();
		e.isParent = !0, e.tView = null, e.selectedIndex = -1, e.contextLView = null, e.elementDepthCount = 0, e.currentDirectiveIndex = -1, e.currentNamespace = null, e.bindingRootIndex = -1, e.bindingIndex = -1, e.currentQueryIndex = 0;
	}
	function ud(e) {
		return (au.lFrame.contextLView = function(e, t) {
			for (; e > 0;) t = t[nc], e--;
			return t;
		}(e, au.lFrame.contextLView))[Cs];
	}
	function dd() {
		return au.lFrame.selectedIndex;
	}
	function fd(e) {
		au.lFrame.selectedIndex = e;
	}
	function pd() {
		let e = au.lFrame;
		return _l(e.tView, e.selectedIndex);
	}
	function md() {
		au.lFrame.currentNamespace = ol;
	}
	function hd() {
		return au.lFrame.currentNamespace;
	}
	var gd = !0;
	function _d() {
		return gd;
	}
	function vd(e) {
		gd = e;
	}
	function yd(e, t = null, n = null, r) {
		let i = bd(e, t, n, r);
		return i.resolveInjectorInitializers(), i;
	}
	function bd(e, t = null, n = null, r, i = /* @__PURE__ */ new Set()) {
		return new as([n || po, vo(e)], t || rs(), null, i);
	}
	var xd = class e {
		static THROW_IF_NOT_FOUND = va;
		static NULL = new _o();
		static create(e, t) {
			if (Array.isArray(e)) return yd({ name: "" }, t, e, "");
			{
				let t = e.name ?? "";
				return yd({ name: t }, e.parent, e.providers, t);
			}
		}
		static ɵprov = mi({
			token: e,
			providedIn: "any",
			factory: () => Sa(ho)
		});
		static __NG_ELEMENT_ID__ = -1;
	}, Sd = new bi(""), Cd = class {
		static __NG_ELEMENT_ID__ = Td;
		static __NG_ENV_ID__ = (e) => e;
	}, wd = class extends Cd {
		_lView;
		constructor(e) {
			super(), this._lView = e;
		}
		get destroyed() {
			return rl(this._lView);
		}
		onDestroy(e) {
			let t = this._lView;
			return eu(t, e), () => tu(t, e);
		}
	};
	function Td() {
		return new wd(T());
	}
	var Ed = !1, ef = new bi(""), tf = (() => {
		class e {
			taskId = 0;
			pendingTasks = /* @__PURE__ */ new Set();
			destroyed = !1;
			pendingTask = new xn(!1);
			debugTaskTracker = S(ef, { optional: !0 });
			get hasPendingTasks() {
				return !this.destroyed && this.pendingTask.value;
			}
			get hasPendingTasksObservable() {
				return this.destroyed ? new fn((e) => {
					e.next(!1), e.complete();
				}) : this.pendingTask;
			}
			add() {
				!this.hasPendingTasks && !this.destroyed && this.pendingTask.next(!0);
				let e = this.taskId++;
				return this.pendingTasks.add(e), this.debugTaskTracker?.add(e), e;
			}
			has(e) {
				return this.pendingTasks.has(e);
			}
			remove(e) {
				this.pendingTasks.delete(e), this.debugTaskTracker?.remove(e), this.pendingTasks.size === 0 && this.hasPendingTasks && this.pendingTask.next(!1);
			}
			ngOnDestroy() {
				this.pendingTasks.clear(), this.hasPendingTasks && this.pendingTask.next(!1), this.destroyed = !0, this.pendingTask.unsubscribe();
			}
			static ɵprov = mi({
				token: e,
				providedIn: "root",
				factory: () => new e()
			});
		}
		return e;
	})(), O = class extends yn {
		__isAsync;
		destroyRef = void 0;
		pendingTasks = void 0;
		constructor(e = !1) {
			super(), this.__isAsync = e, gs() && (this.destroyRef = S(Cd, { optional: !0 }) ?? void 0, this.pendingTasks = S(tf, { optional: !0 }) ?? void 0);
		}
		emit(e) {
			let t = b(null);
			try {
				super.next(e);
			} finally {
				b(t);
			}
		}
		subscribe(e, t, n) {
			let r = e, i = t || (() => null), a = n;
			if (e && typeof e == "object") {
				let t = e;
				r = t.next?.bind(t), i = t.error?.bind(t), a = t.complete?.bind(t);
			}
			this.__isAsync && (i = this.wrapInTimeout(i), r &&= this.wrapInTimeout(r), a &&= this.wrapInTimeout(a));
			let o = super.subscribe({
				next: r,
				error: i,
				complete: a
			});
			return e instanceof pt && e.add(o), o;
		}
		wrapInTimeout(e) {
			return (t) => {
				let n = this.pendingTasks?.add();
				setTimeout(() => {
					try {
						e(t);
					} finally {
						n !== void 0 && this.pendingTasks?.remove(n);
					}
				});
			};
		}
	};
	function nf(...e) {}
	function rf(e) {
		let t, n;
		function r() {
			e = nf;
			try {
				n !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(n), t !== void 0 && clearTimeout(t);
			} catch {}
		}
		return t = setTimeout(() => {
			e(), r();
		}), typeof requestAnimationFrame == "function" && (n = requestAnimationFrame(() => {
			e(), r();
		})), () => r();
	}
	function af(e) {
		return queueMicrotask(() => e()), () => {
			e = nf;
		};
	}
	var of = "isAngularZone", sf = class e {
		hasPendingMacrotasks = !1;
		hasPendingMicrotasks = !1;
		isStable = !0;
		onUnstable = new O(!1);
		onMicrotaskEmpty = new O(!1);
		onStable = new O(!1);
		onError = new O(!1);
		constructor(e) {
			let { enableLongStackTrace: t = !1, shouldCoalesceEventChangeDetection: n = !1, shouldCoalesceRunChangeDetection: r = !1, scheduleInRootZone: i = Ed } = e;
			if (typeof Zone > "u") throw new oi(908, !1);
			Zone.assertZonePatched();
			let a = this;
			a._nesting = 0, a._outer = a._inner = Zone.current, Zone.TaskTrackingZoneSpec && (a._inner = a._inner.fork(new Zone.TaskTrackingZoneSpec())), t && Zone.longStackTraceZoneSpec && (a._inner = a._inner.fork(Zone.longStackTraceZoneSpec)), a.shouldCoalesceEventChangeDetection = !r && n, a.shouldCoalesceRunChangeDetection = r, a.callbackScheduled = !1, a.scheduleInRootZone = i, df(a);
		}
		static isInAngularZone() {
			return typeof Zone < "u" && Zone.current.get(of) === !0;
		}
		static assertInAngularZone() {
			if (!e.isInAngularZone()) throw new oi(909, !1);
		}
		static assertNotInAngularZone() {
			if (e.isInAngularZone()) throw new oi(909, !1);
		}
		run(e, t, n) {
			return this._inner.run(e, t, n);
		}
		runTask(e, t, n, r) {
			let i = this._inner, a = i.scheduleEventTask("NgZoneEvent: " + r, e, cf, nf, nf);
			try {
				return i.runTask(a, t, n);
			} finally {
				i.cancelTask(a);
			}
		}
		runGuarded(e, t, n) {
			return this._inner.runGuarded(e, t, n);
		}
		runOutsideAngular(e) {
			return this._outer.run(e);
		}
	}, cf = {};
	function lf(e) {
		if (e._nesting == 0 && !e.hasPendingMicrotasks && !e.isStable) try {
			e._nesting++, e.onMicrotaskEmpty.emit(null);
		} finally {
			if (e._nesting--, !e.hasPendingMicrotasks) try {
				e.runOutsideAngular(() => e.onStable.emit(null));
			} finally {
				e.isStable = !0;
			}
		}
	}
	function uf(e) {
		if (e.isCheckStableRunning || e.callbackScheduled) return;
		e.callbackScheduled = !0;
		function t() {
			rf(() => {
				e.callbackScheduled = !1, ff(e), e.isCheckStableRunning = !0, lf(e), e.isCheckStableRunning = !1;
			});
		}
		e.scheduleInRootZone ? Zone.root.run(() => {
			t();
		}) : e._outer.run(() => {
			t();
		}), ff(e);
	}
	function df(e) {
		let t = () => {
			uf(e);
		};
		e._inner = e._inner.fork({
			name: "angular",
			properties: { [of]: !0 },
			onInvokeTask: (n, r, i, a, o, s) => {
				if (function(e) {
					return _f(e, "__ignore_ng_zone__");
				}(s)) return n.invokeTask(i, a, o, s);
				try {
					return pf(e), n.invokeTask(i, a, o, s);
				} finally {
					(e.shouldCoalesceEventChangeDetection && a.type === "eventTask" || e.shouldCoalesceRunChangeDetection) && t(), mf(e);
				}
			},
			onInvoke: (n, r, i, a, o, s, c) => {
				try {
					return pf(e), n.invoke(i, a, o, s, c);
				} finally {
					e.shouldCoalesceRunChangeDetection && !e.callbackScheduled && !gf(s) && t(), mf(e);
				}
			},
			onHasTask: (t, n, r, i) => {
				t.hasTask(r, i), n === r && (i.change == "microTask" ? (e._hasPendingMicrotasks = i.microTask, ff(e), lf(e)) : i.change == "macroTask" && (e.hasPendingMacrotasks = i.macroTask));
			},
			onHandleError: (t, n, r, i) => (t.handleError(r, i), e.runOutsideAngular(() => e.onError.emit(i)), !1)
		});
	}
	function ff(e) {
		e.hasPendingMicrotasks = !!(e._hasPendingMicrotasks || (e.shouldCoalesceEventChangeDetection || e.shouldCoalesceRunChangeDetection) && e.callbackScheduled === !0);
	}
	function pf(e) {
		e._nesting++, e.isStable && (e.isStable = !1, e.onUnstable.emit(null));
	}
	function mf(e) {
		e._nesting--, lf(e);
	}
	var hf = class {
		hasPendingMicrotasks = !1;
		hasPendingMacrotasks = !1;
		isStable = !0;
		onUnstable = new O();
		onMicrotaskEmpty = new O();
		onStable = new O();
		onError = new O();
		run(e, t, n) {
			return e.apply(t, n);
		}
		runGuarded(e, t, n) {
			return e.apply(t, n);
		}
		runOutsideAngular(e) {
			return e();
		}
		runTask(e, t, n, r) {
			return e.apply(t, n);
		}
	};
	function gf(e) {
		return _f(e, "__scheduler_tick__");
	}
	function _f(e, t) {
		return !Array.isArray(e) || e.length !== 1 ? !1 : e[0]?.data?.[t] === !0;
	}
	var vf = class {
		_console = console;
		handleError(e) {
			this._console.error("ERROR", e);
		}
	};
	function yf(e) {
		return e instanceof Error || typeof e == "object" && e && typeof e.name == "string" && typeof e.message == "string" ? e : new bf(e);
	}
	var bf = class extends Error {
		constructor(e) {
			super(String(e), { cause: e }), this.name = "ErrorBoundaryWrappedError";
		}
	}, xf = new bi("", { factory: () => {
		let e = S(sf), t = S(is), n;
		return (r) => {
			e.runOutsideAngular(() => {
				t.destroyed && !n ? setTimeout(() => {
					throw r;
				}) : (n ??= t.get(vf)).handleError(r);
			});
		};
	} }), Sf = {
		provide: mo,
		useValue: () => {
			S(vf, { optional: !0 });
		},
		multi: !0
	};
	function Cf(e, t) {
		let [n, r, i] = tt(e, t?.equal), a = n;
		return a[y], a.set = r, a.update = i, a.asReadonly = wf.bind(a), a;
	}
	function wf() {
		let e = this[y];
		if (e.readonlyFn === void 0) {
			let t = () => this();
			t[y] = e, e.readonlyFn = t;
		}
		return e.readonlyFn;
	}
	var Tf = new bi("", { factory: () => Ef }), Ef = "ng", ep = new bi(""), tp = new bi("", {
		providedIn: "platform",
		factory: () => "unknown"
	}), np = new bi("", { factory: () => S(Sd).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null }), rp = (() => {
		class e {
			view;
			node;
			constructor(e, t) {
				this.view = e, this.node = t;
			}
			static __NG_ELEMENT_ID__ = ip;
		}
		return e;
	})();
	function ip() {
		return new rp(T(), pu());
	}
	var ap = class {}, op = new bi("", { factory: () => !0 }), sp = new bi(""), cp = (() => {
		class e {
			static ɵprov = mi({
				token: e,
				providedIn: "root",
				factory: () => new lp()
			});
		}
		return e;
	})(), lp = class {
		dirtyEffectCount = 0;
		queues = /* @__PURE__ */ new Map();
		add(e) {
			this.enqueue(e), this.schedule(e);
		}
		schedule(e) {
			e.dirty && this.dirtyEffectCount++;
		}
		remove(e) {
			let t = e.zone, n = this.queues.get(t);
			n.has(e) && (n.delete(e), e.dirty && this.dirtyEffectCount--);
		}
		enqueue(e) {
			let t = e.zone;
			this.queues.has(t) || this.queues.set(t, /* @__PURE__ */ new Set());
			let n = this.queues.get(t);
			n.has(e) || n.add(e);
		}
		flush() {
			for (; this.dirtyEffectCount > 0;) {
				let e = !1;
				for (let [t, n] of this.queues) e ||= t === null ? this.flushQueue(n) : t.run(() => this.flushQueue(n));
				e || (this.dirtyEffectCount = 0);
			}
		}
		flushQueue(e) {
			let t = !1;
			for (let n of e) n.dirty && (this.dirtyEffectCount--, t = !0, n.run());
			return t;
		}
	};
	function up(e) {
		return { toString: e }.toString();
	}
	var dp = (t = dp || {}, t[t.TemplateCreateStart = 0] = "TemplateCreateStart", t[t.TemplateCreateEnd = 1] = "TemplateCreateEnd", t[t.TemplateUpdateStart = 2] = "TemplateUpdateStart", t[t.TemplateUpdateEnd = 3] = "TemplateUpdateEnd", t[t.LifecycleHookStart = 4] = "LifecycleHookStart", t[t.LifecycleHookEnd = 5] = "LifecycleHookEnd", t[t.OutputStart = 6] = "OutputStart", t[t.OutputEnd = 7] = "OutputEnd", t[t.BootstrapApplicationStart = 8] = "BootstrapApplicationStart", t[t.BootstrapApplicationEnd = 9] = "BootstrapApplicationEnd", t[t.BootstrapComponentStart = 10] = "BootstrapComponentStart", t[t.BootstrapComponentEnd = 11] = "BootstrapComponentEnd", t[t.ChangeDetectionStart = 12] = "ChangeDetectionStart", t[t.ChangeDetectionEnd = 13] = "ChangeDetectionEnd", t[t.ChangeDetectionSyncStart = 14] = "ChangeDetectionSyncStart", t[t.ChangeDetectionSyncEnd = 15] = "ChangeDetectionSyncEnd", t[t.AfterRenderHooksStart = 16] = "AfterRenderHooksStart", t[t.AfterRenderHooksEnd = 17] = "AfterRenderHooksEnd", t[t.ComponentStart = 18] = "ComponentStart", t[t.ComponentEnd = 19] = "ComponentEnd", t[t.DeferBlockStateStart = 20] = "DeferBlockStateStart", t[t.DeferBlockStateEnd = 21] = "DeferBlockStateEnd", t[t.DynamicComponentStart = 22] = "DynamicComponentStart", t[t.DynamicComponentEnd = 23] = "DynamicComponentEnd", t[t.HostBindingsUpdateStart = 24] = "HostBindingsUpdateStart", t[t.HostBindingsUpdateEnd = 25] = "HostBindingsUpdateEnd", t), fp = class {
		previousValue;
		currentValue;
		firstChange;
		constructor(e, t, n) {
			this.previousValue = e, this.currentValue = t, this.firstChange = n;
		}
		isFirstChange() {
			return this.firstChange;
		}
	};
	function pp(e, t, n, r) {
		t === null ? e[n] = r : t.applyValueToInputSignal(t, r);
	}
	var mp = null, hp = (() => {
		mp = gp;
		let e = () => gp;
		return e.ngInherit = !0, e;
	})();
	function gp(e) {
		return e.type.prototype.ngOnChanges && (e.setInput = vp), _p;
	}
	function _p() {
		let e = bp(this), t = e?.current;
		if (t) {
			let n = e.previous;
			if (n === fo) e.previous = t;
			else for (let e in t) n[e] = t[e];
			e.current = null, this.ngOnChanges(t);
		}
	}
	function vp(e, t, n, r, i) {
		let a = this.declaredInputs[r], o = bp(e) || function(e, t) {
			return e[yp] = t;
		}(e, {
			previous: fo,
			current: null
		}), s = o.current ||= {}, c = o.previous, l = c[a];
		s[a] = new fp(l && l.currentValue, n, c === fo), pp(e, t, i, n);
	}
	var yp = "__ngSimpleChanges__";
	function bp(e) {
		return Object.hasOwn(e, yp) && e[yp] || null;
	}
	var xp = [], Sp = function(e, t = null, n) {
		for (let r = 0; r < xp.length; r++) (0, xp[r])(e, t, n);
	};
	function Cp(e, t, n) {
		let { ngOnChanges: r, ngOnInit: i, ngDoCheck: a } = t.type.prototype;
		if (r) {
			let r = mp(t);
			(n.preOrderHooks ??= []).push(e, r), (n.preOrderCheckHooks ??= []).push(e, r);
		}
		i && (n.preOrderHooks ??= []).push(0 - e, i), a && ((n.preOrderHooks ??= []).push(e, a), (n.preOrderCheckHooks ??= []).push(e, a));
	}
	function wp(e, t) {
		for (let n = t.directiveStart, r = t.directiveEnd; n < r; n++) {
			let { ngAfterContentInit: t, ngAfterContentChecked: r, ngAfterViewInit: i, ngAfterViewChecked: a, ngOnDestroy: o } = e.data[n].type.prototype;
			t && (e.contentHooks ??= []).push(-n, t), r && ((e.contentHooks ??= []).push(n, r), (e.contentCheckHooks ??= []).push(n, r)), i && (e.viewHooks ??= []).push(-n, i), a && ((e.viewHooks ??= []).push(n, a), (e.viewCheckHooks ??= []).push(n, a)), o != null && (e.destroyHooks ??= []).push(n, o);
		}
	}
	function Tp(e, t, n) {
		tm(e, t, 3, n);
	}
	function Ep(e, t, n, r) {
		(e[w] & 3) === n && tm(e, t, n, r);
	}
	function em(e, t) {
		let n = e[w];
		(n & 3) === t && (n &= 8191, n += 1, e[w] = n);
	}
	function tm(e, t, n, r) {
		let i = r === void 0 ? 0 : e[ac] & 65535, a = r ?? -1, o = t.length - 1, s = 0;
		for (let c = i; c < o; c++) if (typeof t[c + 1] == "number") {
			if (s = t[c], r != null && s >= r) break;
		} else t[c] < 0 && (e[ac] += 65536), (s < a || a == -1) && (rm(e, n, t, c), e[ac] = (e[ac] & 0xffff0000) + c + 2), c++;
	}
	function nm(e, t) {
		Sp(dp.LifecycleHookStart, e, t);
		let n = b(null);
		try {
			t.call(e);
		} finally {
			b(n), Sp(dp.LifecycleHookEnd, e, t);
		}
	}
	function rm(e, t, n, r) {
		let i = n[r] < 0, a = n[r + 1], o = e[i ? -n[r] : n[r]];
		i ? e[w] >> 13 < e[ac] >> 16 && (e[w] & 3) === t && (e[w] += 8192, nm(o, a)) : nm(o, a);
	}
	var im = -1, am = class {
		factory;
		name;
		injectImpl;
		resolving = !1;
		canSeeViewProviders;
		multi;
		componentProviders;
		index;
		providerFactory;
		constructor(e, t, n, r) {
			this.factory = e, this.name = r, this.canSeeViewProviders = t, this.injectImpl = n;
		}
	};
	function om(e, t, n) {
		let r = 0;
		for (; r < n.length;) {
			let i = n[r];
			if (typeof i == "number") {
				if (i !== 0) break;
				r++;
				let a = n[r++], o = n[r++], s = n[r++];
				e.setAttribute(t, o, s, a);
			} else {
				let a = i, o = n[++r];
				cm(a) ? e.setProperty(t, a, o) : e.setAttribute(t, a, o), r++;
			}
		}
		return r;
	}
	function sm(e) {
		return e === 3 || e === 4 || e === 6;
	}
	function cm(e) {
		return e.charCodeAt(0) === 64;
	}
	function lm(e, t) {
		if (t !== null && t.length !== 0) {
			if (e === null || e.length === 0) e = t.slice();
			else {
				let n = -1;
				for (let r = 0; r < t.length; r++) {
					let i = t[r];
					typeof i == "number" ? n = i : n === 0 || (n === -1 || n === 2 ? um(e, n, i, null, t[++r]) : um(e, n, i, null, null));
				}
			}
		}
		return e;
	}
	function um(e, t, n, r, i) {
		let a = 0, o = e.length;
		if (t === -1) o = -1;
		else for (; a < e.length;) {
			let n = e[a++];
			if (typeof n == "number") {
				if (n === t) {
					o = -1;
					break;
				}
				if (n > t) {
					o = a - 1;
					break;
				}
			}
		}
		for (; a < e.length;) {
			let t = e[a];
			if (typeof t == "number") break;
			if (t === n) {
				i !== null && (e[a + 1] = i);
				return;
			}
			a++, i !== null && a++;
		}
		o !== -1 && (e.splice(o, 0, t), a = o + 1), e.splice(a++, 0, n), i !== null && e.splice(a++, 0, i);
	}
	function dm(e) {
		return e !== im;
	}
	function fm(e) {
		return e & 0xfffff;
	}
	function pm(e, t) {
		let n = e >> 20, r = t;
		for (; n > 0;) r = r[nc], n--;
		return r;
	}
	var mm = !0;
	function hm(e) {
		let t = mm;
		return mm = e, t;
	}
	var gm = 255, _m = 5, vm = 0, ym = {};
	function bm(e, t, n) {
		let r;
		typeof n == "string" ? r = n.charCodeAt(0) || 0 : Object.hasOwn(n, Ei) && (r = n[Ei]), r ??= n[Ei] = vm++;
		let i = r & gm, a = 1 << i;
		t.data[e + (i >> _m)] |= a;
	}
	function xm(e, t) {
		let n = Cm(e, t);
		if (n !== -1) return n;
		let r = t[C];
		r.firstCreatePass && (e.injectorIndex = t.length, Sm(r.data, e), Sm(t, null), Sm(r.blueprint, null));
		let i = wm(e, t), a = e.injectorIndex;
		if (dm(i)) {
			let e = fm(i), n = pm(i, t), r = n[C].data;
			for (let i = 0; i < 8; i++) t[a + i] = n[e + i] | r[e + i];
		}
		return t[a + 8] = i, a;
	}
	function Sm(e, t) {
		e.push(0, 0, 0, 0, 0, 0, 0, 0, t);
	}
	function Cm(e, t) {
		return e.injectorIndex === -1 || e.parent && e.parent.injectorIndex === e.injectorIndex || t[e.injectorIndex + 8] === null ? -1 : e.injectorIndex;
	}
	function wm(e, t) {
		if (e.parent && e.parent.injectorIndex !== -1) return e.parent.injectorIndex;
		let n = 0, r = null, i = t;
		for (; i !== null;) {
			if ((r = fh(i)) === null) return im;
			if (n++, i = i[nc], r.injectorIndex !== -1) return r.injectorIndex | n << 20;
		}
		return im;
	}
	function Tm(e, t, n) {
		bm(e, t, n);
	}
	function Em(e, t, n) {
		if (n & 8 || e !== void 0) return e;
		ua(t, "NodeInjector");
	}
	function eh(e, t, n, r) {
		if (n & 8 && r === void 0 && (r = null), !(n & 3)) {
			let i = e[ws], a = ha(void 0);
			try {
				return i ? i.get(t, r, n & 8) : ga(t, r, n & 8);
			} finally {
				ha(a);
			}
		}
		return Em(r, t, n);
	}
	function th(e, t, n, r = 0, i) {
		if (e !== null) {
			if (t[w] & 2048 && !(r & 2)) {
				let i = dh(e, t, n, r, ym);
				if (i !== ym) return i;
			}
			let i = nh(e, t, n, r, ym);
			if (i !== ym) return i;
		}
		return eh(t, n, r, i);
	}
	function nh(e, t, n, r, i) {
		let a = oh(n);
		if (typeof a == "function") {
			if (!rd(t, e, r)) return r & 1 ? Em(i, n, r) : eh(t, n, r, i);
			try {
				let e;
				if ((e = a(r)) == null && !(r & 8)) ua(n);
				else return e;
			} finally {
				cd();
			}
		} else if (typeof a == "number") {
			let i = null, o = Cm(e, t), s = im, c = r & 1 ? t[rc][bs] : null;
			for ((o === -1 || r & 4) && ((s = o === -1 ? wm(e, t) : t[o + 8]) === im || !ch(r, !1) ? o = -1 : (i = t[C], o = fm(s), t = pm(s, t))); o !== -1;) {
				let e = t[C];
				if (sh(a, o, e.data)) {
					let e = rh(o, t, n, i, r, c);
					if (e !== ym) return e;
				}
				(s = t[o + 8]) !== im && ch(r, t[C].data[o + 8] === c) && sh(a, o, t) ? (i = e, o = fm(s), t = pm(s, t)) : o = -1;
			}
		}
		return i;
	}
	function rh(e, t, n, r, i, a) {
		let o = t[C], s = o.data[e + 8], c = ih(s, o, n, r == null ? Ec(s) && mm : r != o && !!(s.type & 3), i & 1 && a === s);
		return c === null ? ym : ah(t, o, c, s, i);
	}
	function ih(e, t, n, r, i) {
		let a = e.providerIndexes, o = t.data, s = a & 0xfffff, c = e.directiveStart, l = e.directiveEnd, u = a >> 20, d = r ? s : s + u, f = i ? s + u : l;
		for (let e = d; e < f; e++) {
			let t = o[e];
			if (e < c && n === t || e >= c && t.type === n) return e;
		}
		if (i) {
			let e = o[c];
			if (e && tl(e) && e.type === n) return c;
		}
		return null;
	}
	function ah(e, t, n, r, i) {
		let a = e[n], o = t.data;
		if (a instanceof am) {
			let s = a;
			if (s.resolving) throw la("");
			let c = hm(s.canSeeViewProviders);
			s.resolving = !0, o[n].type || o[n];
			let l = s.injectImpl ? ha(s.injectImpl) : null;
			rd(e, r, 0);
			let u = b(null);
			try {
				a = e[n] = s.factory(void 0, i, o, e, r), t.firstCreatePass && n >= r.directiveStart && Cp(n, o[n], t);
			} finally {
				b(u), l !== null && ha(l), hm(c), s.resolving = !1, cd();
			}
		}
		return a;
	}
	function oh(e) {
		if (typeof e == "string") return e.charCodeAt(0) || 0;
		let t = Object.hasOwn(e, Ei) ? e[Ei] : void 0;
		return typeof t == "number" ? t >= 0 ? t & gm : uh : t;
	}
	function sh(e, t, n) {
		let r = 1 << e;
		return !!(n[t + (e >> _m)] & r);
	}
	function ch(e, t) {
		return !(e & 2) && !(e & 1 && t);
	}
	var lh = class {
		_tNode;
		_lView;
		constructor(e, t) {
			this._tNode = e, this._lView = t;
		}
		get(e, t, n) {
			return th(this._tNode, this._lView, e, Ca(n), t);
		}
	};
	function uh() {
		return new lh(pu(), T());
	}
	function dh(e, t, n, r, i) {
		let a = e, o = t, s = r & 1 ? t[rc][bs] : null;
		for (; a !== null && o !== null && o[w] & 2048 && !nl(o);) {
			let e = nh(a, o, n, r | 2, ym);
			if (e !== ym) return e;
			if ((r &= -5) & 1 && a === s) return i;
			let t = a.parent;
			if (!t) {
				let e = o[cc];
				if (e) {
					let t = e.get(n, ym, r);
					if (t !== ym) return t;
				}
				t = fh(o), o = o[nc];
			}
			a = t;
		}
		return i;
	}
	function fh(e) {
		let t = e[C], n = t.type;
		return n === 2 ? t.declTNode : n === 1 ? e[bs] : null;
	}
	function ph(e) {
		return {
			token: e.token,
			providedIn: e.autoProvided === !1 ? null : "root",
			factory: e.factory,
			value: void 0
		};
	}
	function mh() {
		return hh(pu(), T());
	}
	function hh(e, t) {
		return new gh(gl(e, t));
	}
	var gh = (() => {
		class e {
			nativeElement;
			constructor(e) {
				this.nativeElement = e;
			}
			static __NG_ELEMENT_ID__ = mh;
		}
		return e;
	})();
	function _h(e) {
		return e instanceof gh ? e.nativeElement : e;
	}
	function vh() {
		return this._results[Symbol.iterator]();
	}
	var yh = class {
		_emitDistinctChangesOnly;
		dirty = !0;
		_onDirty = void 0;
		_results = [];
		_changesDetected = !1;
		_changes = void 0;
		length = 0;
		first = void 0;
		last = void 0;
		get changes() {
			return this._changes ??= new yn();
		}
		constructor(e = !1) {
			this._emitDistinctChangesOnly = e;
		}
		get(e) {
			return this._results[e];
		}
		map(e) {
			return this._results.map(e);
		}
		filter(e) {
			return this._results.filter(e);
		}
		find(e) {
			return this._results.find(e);
		}
		reduce(e, t) {
			return this._results.reduce(e, t);
		}
		forEach(e) {
			this._results.forEach(e);
		}
		some(e) {
			return this._results.some(e);
		}
		toArray() {
			return this._results.slice();
		}
		toString() {
			return this._results.toString();
		}
		reset(e, t) {
			this.dirty = !1;
			let n = to(e);
			(this._changesDetected = !eo(this._results, n, t)) && (this._results = n, this.length = n.length, this.last = n[this.length - 1], this.first = n[0]);
		}
		notifyOnChanges() {
			this._changes !== void 0 && (this._changesDetected || !this._emitDistinctChangesOnly) && this._changes.next(this);
		}
		onDirty(e) {
			this._onDirty = e;
		}
		setDirty() {
			this.dirty = !0, this._onDirty?.();
		}
		destroy() {
			this._changes !== void 0 && (this._changes.complete(), this._changes.unsubscribe());
		}
		[Symbol.iterator] = vh;
	}, bh = /(^-?|--!?)>|<(?=!--|!-$)/g, xh = /(<|>)/g, Sh = "​$1​";
	function Ch(e) {
		let t = e.nextSibling;
		if (t && e !== t.previousSibling) throw Eh(t);
		return t;
	}
	function wh(e) {
		let t = e.firstChild;
		if (t && (t.parentNode !== e || t.previousSibling !== null)) throw Eh(t);
		return t;
	}
	function Th(e) {
		let t = e.nodeName;
		return typeof t == "string" ? t : "FORM";
	}
	function Eh(e) {
		return /* @__PURE__ */ Error(`Action failed because the element is clobbered: ${e.outerHTML}`);
	}
	function eg(e) {
		return (e.flags & 128) == 128;
	}
	var tg = (n = tg || {}, n[n.OnPush = 0] = "OnPush", n[n.Eager = 1] = "Eager", n[n.Default = 1] = "Default", n), ng = /* @__PURE__ */ new Map(), rg = 0;
	function ig(e) {
		ng.delete(e[sc]);
	}
	var ag = "__ngContext__";
	function og(e, t) {
		Cc(t) ? (e[ag] = t[sc], function(e) {
			ng.set(e[sc], e);
		}(t)) : e[ag] = t;
	}
	function sg(e) {
		return lg(e[ec]);
	}
	function cg(e) {
		return lg(e[ys]);
	}
	function lg(e) {
		for (; e !== null && !wc(e);) e = e[ys];
		return e;
	}
	var ug;
	function dg() {
		if (ug !== void 0) return ug;
		if (typeof document < "u") return document;
		throw new oi(210, !1);
	}
	var fg = "r", pg = "di", mg = !1, hg = new bi("", { factory: () => mg }), gg = /* @__PURE__ */ new WeakMap();
	function _g(e, t) {
		if (typeof e != "object" || !e) return;
		let n = gg.get(e);
		n || (n = /* @__PURE__ */ new WeakSet(), gg.set(e, n)), n.add(t);
	}
	function vg(e) {
		return (e.flags & 32) == 32;
	}
	var yg = () => null;
	function bg(e, t, n = !1) {
		return yg(e, t, n);
	}
	function xg(e, t) {
		let n = e.contentQueries;
		if (n !== null) {
			let r = b(null);
			try {
				for (let r = 0; r < n.length; r += 2) {
					let i = n[r], a = n[r + 1];
					if (a !== -1) {
						let n = e.data[a];
						td(i), n.contentQueries(2, t[a], a);
					}
				}
			} finally {
				b(r);
			}
		}
	}
	function Sg(e, t, n) {
		td(0);
		let r = b(null);
		try {
			t(e, n);
		} finally {
			b(r);
		}
	}
	function Cg(e, t, n) {
		if (Tc(t)) {
			let r = b(null);
			try {
				let r = t.directiveStart, i = t.directiveEnd;
				for (let t = r; t < i; t++) {
					let r = e.data[t];
					if (r.contentQueries) {
						let e = n[t];
						r.contentQueries(1, e, t);
					}
				}
			} finally {
				b(r);
			}
		}
	}
	var wg = (r = wg || {}, r[r.Emulated = 0] = "Emulated", r[r.None = 2] = "None", r[r.ShadowDom = 3] = "ShadowDom", r[r.ExperimentalIsolatedShadowDom = 4] = "ExperimentalIsolatedShadowDom", r), Tg = class {
		changingThisBreaksApplicationSecurity;
		constructor(e) {
			this.changingThisBreaksApplicationSecurity = e;
		}
		toString() {
			return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`;
		}
	};
	function Eg(e) {
		return e instanceof Tg ? e.changingThisBreaksApplicationSecurity : e;
	}
	function e_(e, t) {
		let n = e instanceof Tg && e.getTypeName() || null;
		if (n != null && n !== t) {
			if (n === "ResourceURL" && t === "URL") return !0;
			throw Error(`Required a safe ${t}, got a ${n} (see ${ai})`);
		}
		return n === t;
	}
	var t_ = {
		"http://www.w3.org/2000/svg": ol,
		"http://www.w3.org/1998/Math/MathML": sl
	}, n_;
	function r_() {
		if (n_ === void 0 && (n_ = null, _a.trustedTypes)) try {
			n_ = _a.trustedTypes.createPolicy("angular", {
				createHTML: (e) => e,
				createScript: (e) => e,
				createScriptURL: (e) => e
			});
		} catch {}
		return n_;
	}
	function i_(e) {
		return r_()?.createHTML(e) || e;
	}
	var a_;
	function o_() {
		if (a_ === void 0 && (a_ = null, _a.trustedTypes)) try {
			a_ = _a.trustedTypes.createPolicy("angular#unsafe-bypass", {
				createHTML: (e) => e,
				createScript: (e) => e,
				createScriptURL: (e) => e
			});
		} catch {}
		return a_;
	}
	function s_(e) {
		return o_()?.createHTML(e) || e;
	}
	function c_(e) {
		let t = new u_(e);
		return function() {
			try {
				return !!new window.DOMParser().parseFromString(i_(""), "text/html");
			} catch {
				return !1;
			}
		}() ? new l_(t) : t;
	}
	var l_ = class {
		inertDocumentHelper;
		constructor(e) {
			this.inertDocumentHelper = e;
		}
		getInertBodyElement(e) {
			e = "<body><remove></remove>" + e;
			try {
				let t = new window.DOMParser().parseFromString(i_(e), "text/html").body;
				return t === null ? this.inertDocumentHelper.getInertBodyElement(e) : (t.firstChild?.remove(), t);
			} catch {
				return null;
			}
		}
	}, u_ = class {
		inertDocument;
		constructor(e) {
			this.inertDocument = e.implementation.createHTMLDocument("sanitization-inert");
		}
		getInertBodyElement(e) {
			let t = this.inertDocument.createElement("template");
			return t.innerHTML = i_(e), t;
		}
	}, d_ = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
	function f_(e) {
		return (e = String(e)).match(d_) ? e : "unsafe:" + e;
	}
	function p_(e) {
		let t = Object.create(null);
		for (let n of e.split(",")) t[n] = !0;
		return t;
	}
	function m_(...e) {
		let t = Object.create(null);
		for (let n of e) for (let e in n) Object.hasOwn(n, e) && (t[e] = !0);
		return t;
	}
	var h_ = p_("area,br,col,hr,img,wbr"), g_ = p_("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"), __ = p_("rp,rt"), v_ = m_(__, g_), y_ = m_(h_, m_(g_, p_("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")), m_(__, p_("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")), v_), b_ = p_("background,cite,href,itemtype,longdesc,poster,src,xlink:href"), x_ = m_(b_, p_("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"), p_("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext")), S_ = p_("script,style,template"), C_ = /^_(?:blank|self|parent|top)$/i, w_ = /(?:^|[\t\n\f\r ])opener(?:$|[\t\n\f\r ])/i, T_ = /(?:^|[\t\n\f\r ])no(?:opener|referrer)(?:$|[\t\n\f\r ])/i, E_ = /[\t\n\f\r ]+/, e1 = class {
		sanitizedSomething = !1;
		buf = [];
		sanitizeChildren(e) {
			let t = e.firstChild, n = !0, r = [];
			for (; t;) if (t.nodeType === Node.ELEMENT_NODE ? n = this.startElement(t) : t.nodeType === Node.TEXT_NODE ? this.chars(t.nodeValue) : this.sanitizedSomething = !0, n && t.firstChild) r.push(t), t = wh(t);
			else for (; t;) {
				t.nodeType === Node.ELEMENT_NODE && this.endElement(t);
				let e = Ch(t);
				if (e) {
					t = e;
					break;
				}
				t = r.pop();
			}
			return this.buf.join("");
		}
		startElement(e) {
			let t = Th(e).toLowerCase();
			if (!Object.hasOwn(y_, t)) return this.sanitizedSomething = !0, !Object.hasOwn(S_, t);
			this.buf.push("<"), this.buf.push(t);
			let n = !1;
			if (t === "a" || t === "area") {
				let t = e.getAttribute("target");
				t && !C_.test(t) && (n = !0);
			}
			let r = e.attributes;
			for (let e = 0; e < r.length; e++) {
				let t = r.item(e), i = t.name, a = i.toLowerCase();
				if (!Object.hasOwn(x_, a)) {
					this.sanitizedSomething = !0;
					continue;
				}
				let o = t.value;
				if (b_[a] && (o = f_(o)), a === "rel") {
					let e = this.sanitizeRel(o, n);
					if (n = !1, e === null) continue;
					o = e;
				}
				this.buf.push(" ", i, "=\"", r1(o), "\"");
			}
			return n && this.buf.push(" rel=\"noopener\""), this.buf.push(">"), !0;
		}
		sanitizeRel(e, t) {
			let n = w_.test(e), r = t && !T_.test(e);
			if (!n && !r) return e;
			n && (this.sanitizedSomething = !0);
			let i = e.split(E_).filter((e) => e && !w_.test(e));
			return r && i.push("noopener"), i.length === 0 ? null : i.join(" ");
		}
		endElement(e) {
			let t = Th(e).toLowerCase();
			Object.hasOwn(y_, t) && !Object.hasOwn(h_, t) && (this.buf.push("</"), this.buf.push(t), this.buf.push(">"));
		}
		chars(e) {
			this.buf.push(r1(e));
		}
	}, t1 = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, n1 = /([^\#-~ |!])/g;
	function r1(e) {
		return e.replace(/&/g, "&amp;").replace(t1, function(e) {
			let t = e.charCodeAt(0), n = e.charCodeAt(1);
			return "&#" + ((t - 55296) * 1024 + (n - 56320) + 65536) + ";";
		}).replace(n1, function(e) {
			return "&#" + e.charCodeAt(0) + ";";
		}).replace(/</g, "&lt;").replace(/>/g, "&gt;");
	}
	var i1;
	function a1(e, t) {
		let n = null;
		try {
			i1 ||= c_(e);
			let r = t ? String(t) : "";
			n = i1.getInertBodyElement(r);
			let i = 5, a = r;
			do {
				if (i === 0) throw Error("Failed to sanitize html because the input is unstable");
				i--, r = a, a = n.innerHTML, o1(n), n = null, n = i1.getInertBodyElement(r);
			} while (r !== a);
			return i_(new e1().sanitizeChildren(s1(n) || n));
		} finally {
			n && o1(n);
		}
	}
	function o1(e) {
		let t = s1(e) || e;
		for (; t.firstChild;) t.firstChild.remove();
	}
	function s1(e) {
		return "content" in e && e.nodeType === Node.ELEMENT_NODE && e.nodeName === "TEMPLATE" ? e.content : null;
	}
	function c1(e, t, n) {
		return e.createElement(t, n);
	}
	function l1(e, t, n, r, i) {
		e.insertBefore(t, n, r, i);
	}
	function u1(e, t, n) {
		e.appendChild(t, n);
	}
	function d1(e, t, n, r, i) {
		r === null ? u1(e, t, n) : l1(e, t, n, r, i);
	}
	function f1(e, t, n, r) {
		e.removeChild(null, t, n, r);
	}
	function p1(e, t, n, r, i, a, o) {
		if (a == null) o?.(a, r || "", i), e.removeAttribute(t, i, n);
		else {
			let s = o == null ? aa(a) : o(a, r || "", i);
			e.setAttribute(t, i, s, n);
		}
	}
	function m1(e, t, n) {
		let { mergedAttrs: r, classes: i, styles: a } = n;
		r !== null && om(e, t, r), i !== null && function(e, t, n) {
			n === "" ? e.removeAttribute(t, "class") : e.setAttribute(t, "class", n);
		}(e, t, i), a !== null && function(e, t, n) {
			e.setAttribute(t, "style", n);
		}(e, t, a);
	}
	function h1(e, t = !0) {
		if (e[0] != ":") return [null, e];
		let n = e.indexOf(":", 1);
		if (n === -1 || n === 1) {
			if (t) throw Error(`Unsupported format "${e}" expecting ":namespace:name"`);
			return [null, e];
		}
		return [e.slice(1, n), e.slice(n + 1)];
	}
	function g1(e, t, n) {
		if (t !== void 0 && n !== void 0 && function(e, t) {
			let [n, r] = b1(e);
			return pl(r, t, n);
		}(t, n) !== il.HTML) return e;
		let r = y1();
		return r ? s_(r.sanitize(il.HTML, e) || "") : e_(e, "HTML") ? s_(Eg(e)) : a1(dg(), aa(e));
	}
	function _1(e) {
		let t = y1();
		return t ? t.sanitize(il.STYLE, e) || "" : e_(e, "Style") ? Eg(e) : aa(e);
	}
	function v1(e) {
		let t = y1();
		return t ? t.sanitize(il.URL, e) || "" : e_(e, "URL") ? Eg(e) : f_(aa(e));
	}
	function y1() {
		let e = T();
		return e && e[Ts].sanitizer;
	}
	function b1(e) {
		e = e.toLowerCase();
		let t = h1(e, !1);
		if (t[0]) return t;
		let n = dd() === -1 ? null : pd(), r = n?.namespace;
		if (e === "#host" && n?.type === 2) {
			let t = gl(n, T());
			if (t.tagName && (e = t.tagName.toLowerCase()), r == null) {
				let e = t.namespaceURI;
				r = e && t_[e];
			}
		}
		return [r, e];
	}
	function x1(e) {
		return e.ownerDocument;
	}
	function S1(e, t, n) {
		let r = e.length;
		for (;;) {
			let i = e.indexOf(t, n);
			if (i === -1) return i;
			if (i === 0 || e.charCodeAt(i - 1) <= 32) {
				let n = t.length;
				if (i + n === r || e.charCodeAt(i + n) <= 32) return i;
			}
			n = i + 1;
		}
	}
	var C1 = "ng-template";
	function w1(e, t, n, r) {
		let i = 0;
		if (r) {
			for (; i < t.length && typeof t[i] == "string"; i += 2) if (t[i] === "class" && S1(t[i + 1].toLowerCase(), n, 0) !== -1) return !0;
		} else if (T1(e)) return !1;
		if ((i = t.indexOf(1, i)) > -1) {
			let e;
			for (; ++i < t.length && typeof (e = t[i]) == "string";) if (e.toLowerCase() === n) return !0;
		}
		return !1;
	}
	function T1(e) {
		return e.type === 4 && e.value !== C1;
	}
	function E1(e, t, n) {
		return t === (e.type === 4 && !n ? C1 : e.value);
	}
	function e0(e, t, n) {
		let r = 4, i = e.attrs, a = i === null ? 0 : a0(i), o = !1;
		for (let s = 0; s < t.length; s++) {
			let c = t[s];
			if (typeof c == "number") {
				if (!o && !t0(r) && !t0(c)) return !1;
				if (o && t0(c)) continue;
				o = !1, r = c | r & 1;
			} else if (!o) {
				if (r & 4) {
					if (r = 2 | r & 1, c !== "" && !E1(e, c, n) || c === "" && t.length === 1) {
						if (t0(r)) return !1;
						o = !0;
					}
				} else if (r & 8) {
					if (i === null || !w1(e, i, c, n)) {
						if (t0(r)) return !1;
						o = !0;
					}
				} else {
					let l = t[++s], u = n0(c, i, T1(e), n);
					if (u === -1) {
						if (t0(r)) return !1;
						o = !0;
						continue;
					}
					if (l !== "") {
						let e;
						if (e = u > a ? "" : i[u + 1].toLowerCase(), r & 2 && l !== e) {
							if (t0(r)) return !1;
							o = !0;
						}
					}
				}
			}
		}
		return t0(r) || o;
	}
	function t0(e) {
		return !(e & 1);
	}
	function n0(e, t, n, r) {
		if (t === null) return -1;
		let i = 0;
		if (r || !n) {
			let n = !1;
			for (; i < t.length;) {
				let r = t[i];
				if (r === e) return i;
				if (r === 3 || r === 6) n = !0;
				else if (r === 1 || r === 2) {
					let e = t[++i];
					for (; typeof e == "string";) e = t[++i];
					continue;
				} else {
					if (r === 4) break;
					if (r === 0) {
						i += 4;
						continue;
					}
				}
				i += n ? 1 : 2;
			}
			return -1;
		}
		return o0(t, e);
	}
	function r0(e, t, n = !1) {
		for (let r = 0; r < t.length; r++) if (e0(e, t[r], n)) return !0;
		return !1;
	}
	function i0(e) {
		let t = e.attrs;
		if (t != null) {
			let e = t.indexOf(5);
			if (!(e & 1)) return t[e + 1];
		}
		return null;
	}
	function a0(e) {
		for (let t = 0; t < e.length; t++) if (sm(e[t])) return t;
		return e.length;
	}
	function o0(e, t) {
		let n = e.indexOf(4);
		if (n > -1) for (n++; n < e.length;) {
			let r = e[n];
			if (typeof r == "number") return -1;
			if (r === t) return n;
			n++;
		}
		return -1;
	}
	function s0(e, t) {
		e: for (let n = 0; n < t.length; n++) {
			let r = t[n];
			if (e.length === r.length) {
				for (let t = 0; t < e.length; t++) if (e[t] !== r[t]) continue e;
				return !0;
			}
		}
		return !1;
	}
	function c0(e, t) {
		return e ? ":not(" + t.trim() + ")" : t;
	}
	function l0(e) {
		let t = e[0], n = 1, r = 2, i = "", a = !1;
		for (; n < e.length;) {
			let o = e[n];
			if (typeof o == "string") {
				if (r & 2) {
					let t = e[++n];
					i += "[" + o + (t.length > 0 ? "=\"" + t + "\"" : "") + "]";
				} else r & 8 ? i += "." + o : r & 4 && (i += " " + o);
			} else i !== "" && !t0(o) && (t += c0(a, i), i = ""), r = o, a ||= !t0(r);
			n++;
		}
		return i !== "" && (t += c0(a, i)), t;
	}
	function u0(e) {
		return e.map(l0).join(",");
	}
	function d0(e) {
		let t = [], n = [], r = 1, i = 2;
		for (; r < e.length;) {
			let a = e[r];
			if (typeof a == "string") i === 2 ? a !== "" && t.push(a, e[++r]) : i === 8 && n.push(a);
			else {
				if (!t0(i)) break;
				i = a;
			}
			r++;
		}
		return n.length && t.push(1, ...n), t;
	}
	var f0 = {}, p0 = (i = p0 || {}, i[i.Important = 1] = "Important", i[i.DashCase = 2] = "DashCase", i), m0;
	function h0(e, t) {
		return m0(e, t);
	}
	function g0(e) {
		if (!e) return 0;
		let t = e.toLowerCase().indexOf("ms") > -1 ? 1 : 1e3;
		return parseFloat(e) * t;
	}
	function _0(e, t) {
		return e.getPropertyValue(t).split(",").map((e) => e.trim());
	}
	function v0(e) {
		let t = _0(e, "transition-property"), n = _0(e, "transition-duration"), r = _0(e, "transition-delay"), i = {
			propertyName: "",
			duration: 0,
			animationName: void 0
		};
		for (let e = 0; e < t.length; e++) {
			let a = g0(r[e]) + g0(n[e]);
			a > i.duration && (i.propertyName = t[e], i.duration = a);
		}
		return i;
	}
	function y0(e) {
		let t = _0(e, "animation-name"), n = _0(e, "animation-delay"), r = _0(e, "animation-duration"), i = _0(e, "animation-iteration-count"), a = {
			animationName: "",
			propertyName: void 0,
			duration: 0
		};
		for (let e = 0; e < t.length; e++) {
			let o = g0(n[e]) + g0(r[e]), s = i[e];
			o > a.duration && s !== "infinite" && (a.animationName = t[e], a.duration = o);
		}
		return a;
	}
	function b0(e, t) {
		return e !== void 0 && e.duration > t.duration;
	}
	function x0(e) {
		return (e.animationName != null || e.propertyName != null) && e.duration > 0;
	}
	function S0(e) {
		let t = e.effect?.getTiming();
		if (t === void 0) return;
		let n = typeof t.duration == "number" ? t.duration : 0, r = (t.delay ?? 0) + n, i = e.playbackRate;
		return i !== void 0 && i !== 0 && i !== 1 && (r /= Math.abs(i)), r;
	}
	function C0(e, t, n) {
		if (!n) return;
		let r = e.getAnimations();
		return r.length === 0 ? function(e, t) {
			let n = getComputedStyle(e), r = y0(n), i = v0(n), a = r.duration > i.duration ? r : i;
			b0(t.get(e), a) || x0(a) && t.set(e, a);
		}(e, t) : w0(e, t, r);
	}
	function w0(e, t, n) {
		let r = {
			animationName: void 0,
			propertyName: void 0,
			duration: 0
		};
		for (let e of n) {
			if (e.effect?.getTiming()?.iterations === 1 / 0) continue;
			let t = S0(e) ?? 0, n, i;
			e.animationName ? i = e.animationName : n = e.transitionProperty, t >= r.duration && (r = {
				animationName: i,
				propertyName: n,
				duration: t
			});
		}
		b0(t.get(e), r) || x0(r) && t.set(e, r);
	}
	var T0 = /* @__PURE__ */ new Set(), E0 = new bi("", { factory: () => !1 }), ev = !1, tv = 1, nv = typeof document < "u" && typeof document?.documentElement?.getAnimations == "function";
	function rv(e) {
		return e[ws].get(E0, ev);
	}
	function iv(e, t, n) {
		let r = ov.get(e);
		if (r) {
			for (let e of t) r.classList.push(e);
			for (let e of n) r.cleanupFns.push(e);
		} else ov.set(e, {
			classList: t,
			cleanupFns: n
		});
	}
	function av(e) {
		let t = ov.get(e);
		if (t) {
			for (let e of t.cleanupFns) e();
			ov.delete(e);
		}
		sv.delete(e);
	}
	var ov = /* @__PURE__ */ new WeakMap(), sv = /* @__PURE__ */ new WeakMap(), cv = /* @__PURE__ */ new WeakMap();
	function lv(e) {
		return e ? e[nc] ?? e : null;
	}
	var uv = /* @__PURE__ */ new WeakSet();
	function dv(e, t) {
		let n = cv.get(e);
		if (n && n.length > 0) {
			let e = n.findIndex((e) => e.el === t);
			e > -1 && n.splice(e, 1);
		}
		n?.length === 0 && cv.delete(e);
	}
	function fv(e, t, n) {
		let r = cv.get(e);
		if (!r || r.length === 0) return;
		let i = t.parentNode, a = t.previousSibling, o = lv(n);
		for (let e = r.length - 1; e >= 0; e--) {
			let { el: n, declarationView: s } = r[e], c = n.parentNode;
			n === t ? (r.splice(e, 1), uv.add(n), n.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: !0 } }))) : (a && n === a || c && i && c !== i && (o === null || s === null || o === s)) && (r.splice(e, 1), n.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: !0 } })), n.parentNode?.removeChild(n));
		}
		r.length === 0 && cv.delete(e);
	}
	function pv(e, t, n) {
		let r = lv(n), i = cv.get(e);
		i ? i.some((e) => e.el === t) || i.push({
			el: t,
			declarationView: r
		}) : cv.set(e, [{
			el: t,
			declarationView: r
		}]);
	}
	function mv(e) {
		let t = e[mc] ??= {};
		return t.enter ??= /* @__PURE__ */ new Map();
	}
	function hv(e) {
		let t = e[mc] ??= {};
		return t.leave ??= /* @__PURE__ */ new Map();
	}
	function gv(e) {
		let t = typeof e == "function" ? e() : e;
		for (; typeof t == "function";) t = t();
		let n = Array.isArray(t) ? t : null;
		return typeof t == "string" && (n = t.trim().split(/\s+/).filter((e) => e)), n;
	}
	function _v(e, t, n) {
		for (let r of n) e.removeClass(t, r);
	}
	function vv(e, t, n) {
		for (let r of n) e.addClass(t, r);
	}
	function yv(e, t) {
		if (!nv) return;
		let n = ov.get(e);
		n && n.classList.length > 0 && bv(e, n.classList) && _v(t, e, n.classList), av(e);
	}
	function bv(e, t) {
		for (let n of t) if (e.classList.contains(n)) return !0;
		return !1;
	}
	function xv(e) {
		return e.composedPath ? e.composedPath()[0] : e.target;
	}
	function Sv(e, t) {
		let n = sv.get(t);
		if (n === void 0) return !0;
		if (t !== xv(e)) return !1;
		let r = e.animation;
		if (r) {
			let e = S0(r);
			if (e !== void 0 && e + tv < n.duration) return !1;
		}
		return n.animationName === void 0 ? n.propertyName === void 0 ? !1 : n.propertyName === "all" || e.propertyName === n.propertyName : e.animationName === n.animationName;
	}
	function Cv(e, t, n) {
		let r = e.get(t.index) ?? { animateFns: [] };
		r.animateFns.push(n), e.set(t.index, r);
	}
	function wv(e, t) {
		if (e) for (let t of e) t();
		for (let e of t) e();
	}
	function Tv(e, t) {
		let n = hv(e).get(t.index);
		n && (n.resolvers = void 0);
	}
	var Ev = (a = Ev || {}, a[a.CHANGE_DETECTION = 0] = "CHANGE_DETECTION", a[a.AFTER_NEXT_RENDER = 1] = "AFTER_NEXT_RENDER", a), ey = new bi(""), ty = /* @__PURE__ */ new Set();
	function ny(e) {
		ty.has(e) || (ty.add(e), performance?.mark?.("mark_feature_usage", { detail: { feature: e } }));
	}
	var ry = (() => {
		class e {
			impl = null;
			execute() {
				this.impl?.execute();
			}
			static ɵprov = mi({
				token: e,
				providedIn: "root",
				factory: () => new e()
			});
		}
		return e;
	})(), iy = [
		0,
		1,
		2,
		3
	], ay = (() => {
		class e {
			ngZone = S(sf);
			scheduler = S(ap);
			errorHandler = S(vf, { optional: !0 });
			sequences = /* @__PURE__ */ new Set();
			deferredRegistrations = /* @__PURE__ */ new Set();
			executing = !1;
			constructor() {
				S(ey, { optional: !0 });
			}
			execute() {
				let e = this.sequences.size > 0;
				e && Sp(dp.AfterRenderHooksStart), this.executing = !0;
				for (let e of iy) for (let t of this.sequences) if (!t.erroredOrDestroyed && t.hooks[e]) try {
					t.pipelinedValue = this.ngZone.runOutsideAngular(() => this.maybeTrace(() => (0, t.hooks[e])(t.pipelinedValue), t.snapshot));
				} catch (e) {
					t.erroredOrDestroyed = !0, this.errorHandler?.handleError(e);
				}
				this.executing = !1;
				for (let e of this.sequences) e.afterRun(), e.once && (this.sequences.delete(e), e.destroy());
				for (let e of this.deferredRegistrations) this.sequences.add(e);
				this.deferredRegistrations.size > 0 && this.scheduler.notify(7), this.deferredRegistrations.clear(), e && Sp(dp.AfterRenderHooksEnd);
			}
			register(e) {
				let { view: t } = e;
				t === void 0 ? this.addSequence(e) : ((t[pc] ??= []).push(e), El(t), t[w] |= 4096);
			}
			addSequence(e) {
				this.executing ? this.deferredRegistrations.add(e) : this.sequences.add(e), this.scheduler.notify(7);
			}
			unregister(e) {
				this.executing && this.sequences.has(e) ? (e.erroredOrDestroyed = !0, e.pipelinedValue = void 0, e.once = !0) : (this.sequences.delete(e), this.deferredRegistrations.delete(e));
			}
			maybeTrace(e, t) {
				return t ? t.run(Ev.AFTER_NEXT_RENDER, e) : e();
			}
			static ɵprov = mi({
				token: e,
				providedIn: "root",
				factory: () => new e()
			});
		}
		return e;
	})(), oy = class {
		impl;
		hooks;
		view;
		once;
		snapshot;
		erroredOrDestroyed = !1;
		pipelinedValue = void 0;
		unregisterOnDestroy;
		constructor(e, t, n, r, i, a = null) {
			this.impl = e, this.hooks = t, this.view = n, this.once = r, this.snapshot = a, this.unregisterOnDestroy = i?.onDestroy(() => this.destroy());
		}
		afterRun() {
			this.erroredOrDestroyed = !1, this.pipelinedValue = void 0, this.snapshot?.dispose(), this.snapshot = null;
		}
		destroy() {
			this.impl.unregister(this), this.unregisterOnDestroy?.();
			let e = this.view?.[pc];
			e && (this.view[pc] = e.filter((e) => e !== this));
		}
	};
	function sy(e, t) {
		let n = t?.injector ?? S(xd);
		return ny("NgAfterNextRender"), cy(e, n, t, !0);
	}
	function cy(e, t, n, r) {
		let i = t.get(ry);
		i.impl ??= t.get(ay);
		let a = t.get(ey, null, { optional: !0 }), o = n?.manualCleanup === !0 ? null : t.get(Cd), s = t.get(rp, null, { optional: !0 }), c = new oy(i.impl, e instanceof Function ? [
			void 0,
			void 0,
			e,
			void 0
		] : [
			e.earlyRead,
			e.write,
			e.mixedReadWrite,
			e.read
		], s?.view, r, o, a?.snapshot(null));
		return i.impl.register(c), c;
	}
	var ly = new bi("", { factory: () => {
		let e = S(is), t = /* @__PURE__ */ new Set();
		return e.onDestroy(() => t.clear()), {
			queue: t,
			isScheduled: !1,
			scheduler: null,
			injector: e
		};
	} });
	function uy(e, t, n, r) {
		if (Array.isArray(n)) for (let t of n) e.queue.add(t), r?.detachedLeaveAnimationFns?.push(t);
		else e.queue.add(n), r?.detachedLeaveAnimationFns?.push(n);
		e.scheduler && e.scheduler(t);
	}
	function dy(e, t) {
		if (Array.isArray(t)) for (let n of t) e.queue.delete(n);
		else e.queue.delete(t);
	}
	function fy(e, t) {
		let n = e.get(ly);
		if (t.detachedLeaveAnimationFns) {
			for (let e of t.detachedLeaveAnimationFns) n.queue.delete(e);
			t.detachedLeaveAnimationFns = void 0;
		}
	}
	function py(e) {
		let t = e.get(ly);
		t.isScheduled ||= (sy(() => {
			t.isScheduled = !1;
			for (let e of t.queue) e();
			t.queue.clear();
		}, { injector: t.injector }), !0);
	}
	function my(e) {
		let t = e.get(ly);
		t.scheduler = py, t.scheduler(e);
	}
	function hy(e, t) {
		let n = e.get(ly);
		for (let [r, i] of t) uy(n, e, i.animateFns);
	}
	var gy = null, _y = null;
	function vy(e, t, n, r) {
		gy?.maybeQueueEnterAnimation(e, t, n, r);
	}
	function yy(e, t, n, r) {
		gy === null ? r(!1) : gy.runLeaveAnimationsWithCallback(e, t, n, r);
	}
	function by(e) {
		return gy !== null && gy.reusedNodes.has(e);
	}
	function xy(e) {
		gy?.reusedNodes.delete(e);
	}
	function Sy() {
		gy ??= {
			maybeQueueEnterAnimation: Cy,
			runLeaveAnimationsWithCallback: wy,
			cancelLeavingNodes: fv,
			trackLeavingNodes: pv,
			reusedNodes: uv
		};
	}
	function Cy(e, t, n, r) {
		let i = e?.[mc]?.enter;
		t !== null && i && i.has(n.index) && hy(r, i);
	}
	function wy(e, t, n, r) {
		let i;
		try {
			i = n.get(ly);
		} catch {
			return i2(e, t), r(!1);
		}
		let a = e ? e[mc] ??= {} : void 0;
		a?.enter?.has(t.index) && dy(i, a.enter.get(t.index).animateFns);
		let o = Ty(e, t, a);
		if (o.size === 0 && !(e && e2(e, t))) return r(!1);
		e && T0.add(e[sc]), uy(i, n, () => Ey(e, t, a, o, r), a);
	}
	function Ty(e, t, n) {
		let r = /* @__PURE__ */ new Map(), i = n?.leave;
		if (i && i.has(t.index) && r.set(t.index, i.get(t.index)), e && i) for (let [n, a] of i) {
			if (r.has(n)) continue;
			let i = e[C].data[n].parent;
			for (; i;) {
				if (i === t) {
					r.set(n, a);
					break;
				}
				i = i.parent;
			}
		}
		return r;
	}
	function Ey(e, t, n, r, i) {
		let a = [];
		if (n) {
			if (n.leave) for (let [e] of r) {
				if (!n.leave.has(e)) continue;
				let t = n.leave.get(e);
				for (let e of t.animateFns) {
					let { promise: t } = e();
					a.push(t);
				}
			}
			n.detachedLeaveAnimationFns = void 0;
		}
		if (e && n2(e, t, a), a.length > 0) {
			let r = n || e?.[mc];
			if (r) {
				let n = r.running;
				n && a.push(n), r.running = Promise.allSettled(a), function(e, t, n, r) {
					n.then(() => {
						e[mc]?.running === n && (e[mc].running = void 0, T0.delete(e[sc])), i2(e, t), r(!0);
					});
				}(e, t, r.running, i);
			} else Promise.allSettled(a).then(() => {
				e && T0.delete(e[sc]), i2(e, t), i(!0);
			});
		} else e && T0.delete(e[sc]), i2(e, t), i(!1);
	}
	function e2(e, t) {
		if (t.type & 12) {
			let n = e[t.index];
			if (wc(n)) for (let e = Sc; e < n.length; e++) {
				let t = n[e];
				if (t[C].type === 2 && t2(t)) return !0;
			}
		}
		let n = t.child;
		for (; n;) {
			if (e2(e, n)) return !0;
			n = n.next;
		}
		return !1;
	}
	function t2(e) {
		let t = e[mc];
		if (t?.leave && t.leave.size > 0) return !0;
		let n = e[C].firstChild;
		for (; n;) {
			if (e2(e, n)) return !0;
			n = n.next;
		}
		return !1;
	}
	function n2(e, t, n) {
		if (t.type & 12) {
			let r = e[t.index];
			if (wc(r)) for (let e = Sc; e < r.length; e++) {
				let t = r[e];
				t[C].type === 2 && r2(t, n);
			}
		}
		let r = t.child;
		for (; r;) n2(e, r, n), r = r.next;
	}
	function r2(e, t) {
		let n = e[mc];
		if (n && n.leave) for (let e of n.leave.values()) for (let n of e.animateFns) {
			let { promise: e } = n();
			t.push(e);
		}
		let r = e[C].firstChild;
		for (; r;) n2(e, r, t), r = r.next;
	}
	function i2(e, t) {
		if (e) {
			let n = e[t.index];
			n != null && dv(t, ml(n));
		}
	}
	function a2(e) {
		let t = e[mc] ??= {};
		t.detachedLeaveAnimationFns = [];
		let n = e[C].firstChild;
		for (; n;) o2(e, n), n = n.next;
	}
	function o2(e, t) {
		if (t.type & 12) {
			let n = e[t.index];
			if (wc(n)) for (let e = Sc; e < n.length; e++) {
				let t = n[e];
				t[C].type === 2 && a2(t);
			}
		}
		let n = t.child;
		for (; n;) o2(e, n), n = n.next;
	}
	function s2(e) {
		let t = e[mc];
		t && t.detachedLeaveAnimationFns && t.detachedLeaveAnimationFns.length > 0 ? (fy(e[ws], t), T0.delete(e[sc]), t.detachedLeaveAnimationFns = void 0) : t && (t.detachedLeaveAnimationFns = void 0);
		let n = e[C].firstChild;
		for (; n;) c2(e, n), n = n.next;
	}
	function c2(e, t) {
		if (t.type & 12) {
			let n = e[t.index];
			if (wc(n)) for (let e = Sc; e < n.length; e++) {
				let t = n[e];
				t[C].type === 2 && s2(t);
			}
		}
		let n = t.child;
		for (; n;) c2(e, n), n = n.next;
	}
	function l2(e, t, n, r, i, a, o, s) {
		if (i != null) {
			let c, l = !1;
			wc(i) ? c = i : Cc(i) && (l = !0, i = i[_s]);
			let u = ml(i);
			e === 0 && r !== null ? (vy(s, r, a, n), o == null ? u1(t, r, u) : l1(t, r, u, o || null, !0)) : e === 1 && r !== null ? (l1(t, r, u, o || null, !0), function(e, t, n) {
				gy?.cancelLeavingNodes(e, t, n);
			}(a, u, s), by(u) || vy(s, r, a, n)) : e === 2 ? (s?.[mc]?.leave?.has(a.index) && function(e, t, n) {
				gy?.trackLeavingNodes(e, t, n);
			}(a, u, s), xy(u), yy(s, a, n, (e) => {
				by(u) ? xy(u) : f1(t, u, l, e);
			})) : e === 3 && (xy(u), yy(s, a, n, () => {
				t.destroyNode(u);
			})), c != null && r4(t, e, n, c, a, r, o);
		}
	}
	function u2(e, t) {
		t[Ts].changeDetectionScheduler?.notify(9), e4(e, t, t[Es], 2, null, null);
	}
	function d2(e) {
		let t = e[ec];
		if (!t) return m2(e[C], e);
		for (; t;) {
			let n = null;
			if (Cc(t)) n = t[ec];
			else {
				let e = t[Sc];
				e && (n = e);
			}
			if (!n) {
				for (; t && !t[ys] && t !== e;) Cc(t) && m2(t[C], t), t = t[vs];
				t === null && (t = e), Cc(t) && m2(t[C], t), n = t && t[ys];
			}
			t = n;
		}
	}
	function f2(e, t) {
		let n = e[xc], r = n.indexOf(t);
		n.splice(r, 1);
	}
	function p2(e, t) {
		if (rl(t)) return;
		let n = t[Es];
		n.destroyNode && e4(e, t, n, 3, null, null), d2(t);
	}
	function m2(e, t) {
		if (rl(t)) return;
		let n = b(null);
		try {
			t[w] &= -129, t[w] |= 256, t[fc] && me(t[fc]), g2(e, t), h2(e, t), t[C].type === 1 && t[Es].destroy();
			let n = t[ic];
			if (n !== null && wc(t[vs])) {
				n !== t[vs] && f2(n, t);
				let r = t[oc];
				r !== null && r.detachView(e);
			}
			ig(t);
		} finally {
			b(n);
		}
	}
	function h2(e, t) {
		let n = e.cleanup, r = t[Ss];
		if (n !== null) for (let e = 0; e < n.length - 1; e += 2) if (typeof n[e] == "string") {
			let t = n[e + 3];
			t >= 0 ? r[t]() : r[-t].unsubscribe(), e += 2;
		} else {
			let t = r[n[e + 1]];
			n[e].call(t);
		}
		r !== null && (t[Ss] = null);
		let i = t[lc];
		if (i !== null) {
			t[lc] = null;
			for (let e = 0; e < i.length; e++) (0, i[e])();
		}
		let a = t[dc];
		if (a !== null) {
			t[dc] = null;
			for (let e of a) e.destroy();
		}
	}
	function g2(e, t) {
		let n;
		if (e != null && (n = e.destroyHooks) != null) for (let e = 0; e < n.length; e += 2) {
			let r = t[n[e]];
			if (!(r instanceof am)) {
				let t = n[e + 1];
				if (Array.isArray(t)) for (let e = 0; e < t.length; e += 2) {
					let n = r[t[e]], i = t[e + 1];
					Sp(dp.LifecycleHookStart, n, i);
					try {
						i.call(n);
					} finally {
						Sp(dp.LifecycleHookEnd, n, i);
					}
				}
				else {
					Sp(dp.LifecycleHookStart, r, t);
					try {
						t.call(r);
					} finally {
						Sp(dp.LifecycleHookEnd, r, t);
					}
				}
			}
		}
	}
	function _2(e, t, n) {
		if (t === null) throw new oi(510, !1);
		return v2(e, t.parent, n);
	}
	function v2(e, t, n) {
		let r = t;
		for (; r !== null && r.type & 168;) t = r, r = t.parent;
		if (r === null) return n[_s];
		if (Ec(r)) {
			let { encapsulation: t } = e.data[r.directiveStart + r.componentOffset];
			if (t === wg.None || t === wg.Emulated) return null;
		}
		return gl(r, n);
	}
	function y2(e, t, n) {
		return b2(e, t, n);
	}
	var b2 = function(e, t, n) {
		return e.type & 40 ? gl(e, n) : null;
	}, x2;
	function S2(e, t, n, r) {
		let i = _2(e, r, t), a = t[Es], o = y2(r.parent || t[bs], r, t);
		if (i != null) {
			if (Array.isArray(n)) for (let e = 0; e < n.length; e++) d1(a, i, n[e], o, !1);
			else d1(a, i, n, o, !1);
		}
		x2 !== void 0 && x2(a, r, t, n, i);
	}
	function C2(e, t) {
		if (t !== null) {
			let n = t.type;
			if (n & 3) return gl(t, e);
			if (n & 4) return T2(-1, e[t.index]);
			if (n & 8) {
				let n = t.child;
				if (n !== null) return C2(e, n);
				{
					let n = e[t.index];
					return wc(n) ? T2(-1, n) : ml(n);
				}
			}
			if (n & 128) return C2(e, t.next);
			if (n & 32) return h0(t, e)() || ml(e[t.index]);
			{
				let n = w2(e, t);
				return n === null ? C2(e, t.next) : Array.isArray(n) ? n[0] : C2(nu(e[rc]), n);
			}
		}
		return null;
	}
	function w2(e, t) {
		if (t !== null) {
			let n = e[rc][bs], r = t.projection;
			return n.projection[r];
		}
		return null;
	}
	function T2(e, t) {
		let n = Sc + e + 1;
		if (n < t.length) {
			let e = t[n], r = e[C].firstChild;
			if (r !== null) return C2(e, r);
		}
		return t[yc];
	}
	function E2(e, t, n, r, i, a, o) {
		for (; n != null;) {
			let s = r[ws];
			if (n.type === 128) {
				n = n.next;
				continue;
			}
			let c = r[n.index], l = n.type;
			if (o && t === 0 && (c && og(ml(c), r), n.flags |= 2), !vg(n)) {
				if (l & 8) E2(e, t, n.child, r, i, a, !1), l2(t, e, s, i, c, n, a, r);
				else if (l & 32) {
					let o = h0(n, r), l;
					for (; l = o();) l2(t, e, s, i, l, n, a, r);
					l2(t, e, s, i, c, n, a, r);
				} else l & 16 ? n4(e, t, r, n, i, a) : l2(t, e, s, i, c, n, a, r);
			}
			n = o ? n.projectionNext : n.next;
		}
	}
	function e4(e, t, n, r, i, a) {
		e.type === 3 ? t4(n, r, t, i, a) : E2(n, r, e.firstChild, t, i, a, !1);
	}
	function t4(e, t, n, r, i) {
		let a = n[C].firstChild, o = a.next, s = ml(n[a.index]), c = ml(n[o.index]), l = o.index + 1, u = n[l];
		if (t === 1 || t === 0) r !== null && (u && u.hasChildNodes() ? l1(e, r, u, i, !0) : (l1(e, r, s, i, !0), l1(e, r, c, i, !0)));
		else if (t === 2) {
			if (u || (u = document.createDocumentFragment(), n[l] = u), s && s.parentNode === u) return;
			let e = s;
			for (; e !== null;) {
				let t = e.nextSibling;
				if (u.appendChild(e), e === c) break;
				e = t;
			}
		}
	}
	function n4(e, t, n, r, i, a) {
		let o = n[rc], s = o[bs].projection[r.projection];
		if (Array.isArray(s)) for (let o = 0; o < s.length; o++) {
			let c = s[o];
			l2(t, e, n[ws], i, c, r, a, n);
		}
		else {
			let n = s, c = o[vs];
			eg(r) && (n.flags |= 128), E2(e, t, n, c, i, a, !0);
		}
	}
	function r4(e, t, n, r, i, a, o) {
		let s = r[yc];
		if (s !== ml(r) && l2(t, e, n, a, s, i, o), !(r[w] & 4)) for (let n = Sc; n < r.length; n++) {
			let i = r[n];
			e4(i[C], i, e, t, a, s);
		}
	}
	function i4(e, t, n, r, i) {
		if (t) i ? e.addClass(n, r) : e.removeClass(n, r);
		else {
			let t = r.indexOf("-") === -1 ? void 0 : p0.DashCase;
			i == null ? e.removeStyle(n, r, t) : (typeof i == "string" && i.endsWith("!important") && (i = i.slice(0, -10), t |= p0.Important), e.setStyle(n, r, i, t));
		}
	}
	function a4(e, t, n, r, i, a, o, s, c, l, u) {
		let d = gc + r, f = d + i, p = o4(d, f), m = typeof l == "function" ? l() : l;
		return p[C] = {
			type: e,
			blueprint: p,
			template: n,
			queries: null,
			viewQuery: s,
			declTNode: t,
			data: p.slice().fill(null, d),
			bindingStartIndex: d,
			expandoStartIndex: f,
			hostBindingOpCodes: null,
			firstCreatePass: !0,
			firstUpdatePass: !0,
			staticViewQueries: !1,
			staticContentQueries: !1,
			preOrderHooks: null,
			preOrderCheckHooks: null,
			contentHooks: null,
			contentCheckHooks: null,
			viewHooks: null,
			viewCheckHooks: null,
			destroyHooks: null,
			cleanup: null,
			contentQueries: null,
			components: null,
			directiveRegistry: typeof a == "function" ? a() : a,
			pipeRegistry: typeof o == "function" ? o() : o,
			firstChild: null,
			schemas: c,
			consts: m,
			incompleteFirstPass: !1,
			ssrId: u
		};
	}
	function o4(e, t) {
		let n = [];
		for (let r = 0; r < t; r++) n.push(r < e ? null : f0);
		return n;
	}
	function s4(e, t, n, r, i, a, o, s, c, l, u) {
		let d = t.blueprint.slice();
		return d[_s] = i, d[w] = r | 1228, (l !== null || e && e[w] & 2048) && (d[w] |= 2048), Sl(d), d[vs] = d[nc] = e, d[Cs] = n, d[Ts] = o || e && e[Ts], d[Es] = s || e && e[Es], d[ws] = c || e && e[ws] || null, d[bs] = a, d[sc] = rg++, d[xs] = u, d[cc] = l, d[rc] = t.type == 2 ? e[rc] : d, d;
	}
	function c4(e, t, n) {
		let r = gl(t, e), i = function(e) {
			let t = e.tView;
			return t === null || t.incompleteFirstPass ? e.tView = a4(1, null, e.template, e.decls, e.vars, e.directiveDefs, e.pipeDefs, e.viewQuery, e.schemas, e.consts, e.id) : t;
		}(n), a = e[Ts].rendererFactory, o = d4(e, s4(e, i, null, l4(n), r, t, null, a.createRenderer(r, n), null, null, null));
		return e[t.index] = o;
	}
	function l4(e) {
		let t = 16;
		return e.onPush && (t = 64), t;
	}
	function u4(e, t, n, r) {
		if (n === 0) return -1;
		let i = t.length;
		for (let i = 0; i < n; i++) t.push(r), e.blueprint.push(r), e.data.push(null);
		return i;
	}
	function d4(e, t) {
		return e[ec] ? e[tc][ys] = t : e[ec] = t, e[tc] = t, t;
	}
	function k(e = 1) {
		f4(fu(), T(), dd() + e, !1);
	}
	function f4(e, t, n, r) {
		if (!r) {
			if ((t[w] & 3) == 3) {
				let r = e.preOrderCheckHooks;
				r !== null && Tp(t, r, n);
			} else {
				let r = e.preOrderHooks;
				r !== null && Ep(t, r, 0, n);
			}
		}
		fd(n);
	}
	var p4 = (o = p4 || {}, o[o.None = 0] = "None", o[o.SignalBased = 1] = "SignalBased", o[o.HasDecoratorInputTransform = 2] = "HasDecoratorInputTransform", o);
	function m4(e, t, n, r) {
		let i = b(null);
		try {
			let [i, a, o] = e.inputs[n], s = null;
			(a & p4.SignalBased) !== 0 && (s = t[i][y]), s !== null && s.transformFn !== void 0 ? r = s.transformFn(r) : o !== null && (r = o.call(t, r)), e.setInput === null ? pp(t, s, i, r) : e.setInput(t, s, r, n, i);
		} finally {
			b(i);
		}
	}
	function h4(e, t, n, r, i) {
		let a = dd(), o = r & 2;
		try {
			fd(-1), o && t.length > gc && f4(e, t, gc, !1), Sp(o ? dp.TemplateUpdateStart : dp.TemplateCreateStart, i, n), n(r, i);
		} finally {
			fd(a), Sp(o ? dp.TemplateUpdateEnd : dp.TemplateCreateEnd, i, n);
		}
	}
	function g4(e, t, n) {
		S4(e, t, n), (n.flags & 64) == 64 && C4(e, t, n);
	}
	function _4(e, t, n = gl) {
		let r = t.localNames;
		if (r !== null) {
			let i = t.index + 1;
			for (let a = 0; a < r.length; a += 2) {
				let o = r[a + 1], s = o === -1 ? n(t, e) : e[o];
				e[i++] = s;
			}
		}
	}
	function v4(e, t, n, r) {
		let i = r.get(hg, mg) || n === wg.ShadowDom || n === wg.ExperimentalIsolatedShadowDom;
		return e.selectRootElement(t, i);
	}
	function y4(e, t, n, r, i, a) {
		var o;
		r3(e, t[C], t, n, r) ? Ec(e) && function(e, t) {
			let n = vl(t, e);
			n[w] & 16 || (n[w] |= 64);
		}(t, e.index) : (e.type & 3 && (n = (o = n) === "class" ? "className" : o === "for" ? "htmlFor" : o === "formaction" ? "formAction" : o === "innerHtml" ? "innerHTML" : o === "readonly" ? "readOnly" : o === "tabindex" ? "tabIndex" : o), b4(e, t, n, r, i, a));
	}
	function b4(e, t, n, r, i, a) {
		if (e.type & 3) {
			let o = gl(e, t);
			r = a == null ? r : a(r, e.value || "", n), r = x4(n, o, r), i.setProperty(o, n, r);
		} else e.type & 12;
	}
	function x4(e, t, n, r = !1) {
		return e === "src" && (t.tagName === "IMG" || t.tagName === "VIDEO") ? n == null ? r ? n : "" : Eg(n) : n;
	}
	function S4(e, t, n) {
		let r = n.directiveStart, i = n.directiveEnd;
		Ec(n) && c4(t, n, e.data[r + n.componentOffset]), e.firstCreatePass || xm(n, t);
		let a = n.initialInputs;
		for (let o = r; o < i; o++) {
			let i = e.data[o], s = ah(t, e, o, n);
			if (og(s, t), a !== null && E4(t, o - r, s, i, n, a), tl(i)) {
				let r = vl(n.index, t);
				r[Cs] = ah(t, e, o, n);
			}
		}
	}
	function C4(e, t, n) {
		let r = n.directiveStart, i = n.directiveEnd, a = n.index, o = au.lFrame.currentDirectiveIndex;
		try {
			fd(a);
			for (let n = r; n < i; n++) {
				let r = e.data[n], i = t[n];
				Eu(n), (r.hostBindings !== null || r.hostVars !== 0 || r.hostAttrs !== null) && w4(r, i);
			}
		} finally {
			fd(-1), Eu(o);
		}
	}
	function w4(e, t) {
		e.hostBindings !== null && e.hostBindings(1, t);
	}
	function T4(e, t) {
		let n = e.directiveRegistry, r = null;
		if (n) for (let e = 0; e < n.length; e++) {
			let i = n[e];
			r0(t, i.selectors, !1) && (r ??= [], tl(i) ? r.unshift(i) : r.push(i));
		}
		return r;
	}
	function E4(e, t, n, r, i, a) {
		let o = a[t];
		if (o !== null) for (let e = 0; e < o.length; e += 2) m4(r, n, o[e], o[e + 1]);
	}
	function e3(e, t, n, r, i) {
		let a = gc + n, o = t[C], s = i(o, t, e, r, n);
		t[a] = s, hu(e, !0);
		let c = e.type === 2;
		return c ? (m1(t[Es], s, e), (au.lFrame.elementDepthCount === 0 || el(e)) && og(s, t), au.lFrame.elementDepthCount++) : og(s, t), !_d() || c && vg(e) || S2(o, t, s, e), e;
	}
	function t3(e) {
		let t = e;
		return gu() ? _u() : (t = t.parent, hu(t, !1)), t;
	}
	function n3(e, t) {
		let n = e[ws], r;
		if (n) {
			try {
				r = n.get(xf, null);
			} catch {
				r = null;
			}
			r?.(t);
		}
	}
	function r3(e, t, n, r, i) {
		let a = e.inputs?.[r], o = e.hostDirectiveInputs?.[r], s = !1;
		if (o) for (let e = 0; e < o.length; e += 2) {
			let r = o[e], a = o[e + 1];
			m4(t.data[r], n[r], a, i), s = !0;
		}
		if (a) for (let e of a) {
			let a = n[e];
			m4(t.data[e], a, r, i), s = !0;
		}
		return s;
	}
	function i3(e, t) {
		let n = vl(t, e), r = n[C];
		{
			let e = r, t = n;
			for (let n = t.length; n < e.blueprint.length; n++) t.push(e.blueprint[n]);
		}
		let i = n[_s];
		i !== null && n[xs] === null && (n[xs] = bg(i, n[ws])), Sp(dp.ComponentStart);
		try {
			a3(r, n, n[Cs]);
		} finally {
			Sp(dp.ComponentEnd, n[Cs]);
		}
	}
	function a3(e, t, n) {
		id(t);
		try {
			let r = e.viewQuery;
			r !== null && Sg(1, r, n);
			let i = e.template;
			i !== null && h4(e, t, i, 1, n), e.firstCreatePass &&= !1, t[oc]?.finishViewCreation(e), e.staticContentQueries && xg(e, t), e.staticViewQueries && Sg(2, e.viewQuery, n);
			let a = e.components;
			a !== null && o3(t, a);
		} catch (t) {
			throw e.firstCreatePass &&= (e.incompleteFirstPass = !0, !1), t;
		} finally {
			t[w] &= -5, ld();
		}
	}
	function o3(e, t) {
		for (let n = 0; n < t.length; n++) i3(e, t[n]);
	}
	function s3(e, t, n, r) {
		let i = b(null);
		try {
			let i = t.tView, a = s4(e, i, n, 16, null, t, null, null, r?.injector ?? null, r?.embeddedViewInjector ?? null, r?.dehydratedView ?? null);
			a[ic] = e[t.index];
			let o = e[oc];
			return o !== null && (a[oc] = o.createEmbeddedView(i)), a3(i, a, n), a;
		} finally {
			b(i);
		}
	}
	function c3(e, t) {
		return !t || t.firstChild === null || eg(e);
	}
	function l3(e, t, n, r, i = !1) {
		if (e.type === 3) {
			let n = e.firstChild, i = n.next, a = ml(t[n.index]), o = ml(t[i.index]), s = a;
			for (; s !== null && (r.push(s), s !== o);) s = s.nextSibling;
			return r;
		}
		for (; n !== null;) {
			if (n.type === 128) {
				n = i ? n.projectionNext : n.next;
				continue;
			}
			let a = t[n.index];
			if (a !== null) {
				if (wc(a)) {
					let e = a[yc];
					e !== a[_s] && r.push(ml(a)), a[w] & 4 || u3(a, r), r.push(e);
				} else r.push(ml(a));
			}
			let o = n.type;
			if (o & 8) l3(e, t, n.child, r);
			else if (o & 32) {
				let e = h0(n, t), i;
				for (; i = e();) r.push(i);
			} else if (o & 16) {
				let e = w2(t, n);
				if (Array.isArray(e)) r.push(...e);
				else {
					let n = nu(t[rc]);
					l3(n[C], n, e, r, !0);
				}
			}
			n = i ? n.projectionNext : n.next;
		}
		return r;
	}
	function u3(e, t) {
		for (let n = Sc; n < e.length; n++) {
			let r = e[n], i = r[C].firstChild;
			i !== null && l3(r[C], r, i, t);
		}
	}
	function d3(e) {
		if (e[pc] !== null) {
			for (let t of e[pc]) t.impl.addSequence(t);
			e[pc].length = 0;
		}
	}
	var f3 = [];
	function p3(e) {
		e.lView[fc] !== e && (e.lView = null, f3.push(e));
	}
	var m3 = h(m({}, re), {
		consumerIsAlwaysLive: !0,
		kind: "template",
		consumerMarkedDirty: (e) => {
			El(e.lView);
		},
		consumerOnSignalRead() {
			this.lView[fc] = this;
		}
	}), h3 = h(m({}, re), {
		consumerIsAlwaysLive: !0,
		kind: "template",
		consumerMarkedDirty: (e) => {
			let t = nu(e.lView);
			for (; t && !g3(t[C]);) t = nu(t);
			t && Cl(t);
		},
		consumerOnSignalRead() {
			this.lView[fc] = this;
		}
	});
	function g3(e) {
		return e.type !== 2;
	}
	function _3(e) {
		if (e[dc] === null) return;
		let t = !0;
		for (; t;) {
			let n = !1;
			for (let t of e[dc]) if (t.dirty && (n = !0, t.zone === null || Zone.current === t.zone ? t.run() : t.zone.run(() => t.run()), e[dc] === null)) return;
			t = n && !!(e[w] & 4096);
		}
	}
	var v3 = 100;
	function y3(e, t = 0) {
		let n = e[Ts].rendererFactory;
		n.begin?.();
		try {
			b3(e, t);
		} finally {
			n.end?.();
		}
	}
	function b3(e, t) {
		let n = vu();
		try {
			yu(!0), e6(e, t);
			let n = 0;
			for (; wl(e);) {
				if (n === v3) throw new oi(103, !1);
				n++, e6(e, 1);
			}
		} finally {
			yu(n);
		}
	}
	function x3(e, t, n, r) {
		var i;
		if (rl(t)) return;
		let a = t[w];
		id(t);
		let o = !0, s = null, c = null;
		g3(e) ? (c = t[fc] ?? function(e) {
			let t = f3.pop() ?? Object.create(m3);
			return t.lView = e, t;
		}(t), s = le(c)) : v[0] === null ? (o = !1, c = (i = t[fc] ?? Object.create(h3), i.lView = t, i), s = le(c)) : t[fc] && (me(t[fc]), t[fc] = null);
		try {
			Sl(t), Su(e.bindingStartIndex), n !== null && h4(e, t, n, 2, r);
			let i = (a & 3) == 3;
			if (i) {
				let n = e.preOrderCheckHooks;
				n !== null && Tp(t, n, null);
			} else {
				let n = e.preOrderHooks;
				n !== null && Ep(t, n, 0, null), em(t, 0);
			}
			if (w3(t), _3(t), C3(t, 0), e.contentQueries !== null && xg(e, t), i) {
				let n = e.contentCheckHooks;
				n !== null && Tp(t, n);
			} else {
				let n = e.contentHooks;
				n !== null && Ep(t, n, 1), em(t, 1);
			}
			n6(e, t);
			let o = e.components;
			o !== null && t6(t, o, 0);
			let s = e.viewQuery;
			if (s !== null && Sg(2, s, r), i) {
				let n = e.viewCheckHooks;
				n !== null && Tp(t, n);
			} else {
				let n = e.viewHooks;
				n !== null && Ep(t, n, 2), em(t, 2);
			}
			if (e.firstUpdatePass === !0 && (e.firstUpdatePass = !1), t[uc]) {
				for (let e of t[uc]) e();
				t[uc] = null;
			}
			d3(t), t[w] &= -73;
		} catch (e) {
			S3(t, e, !0);
		} finally {
			c !== null && (de(c, s), o && p3(c)), ld();
		}
	}
	function S3(e, t, n = !1) {
		let r = !1, i = t, a = e, o = b(null);
		try {
			for (; a !== null;) {
				if (wc(a)) {
					a = a[vs];
					continue;
				}
				let t = a[hc];
				if (t) try {
					let n = e[rc][Cs], a = {
						declarationInstance: n,
						declarationType: n?.constructor,
						caughtBy: t
					}, o = b(null);
					try {
						t(yf(i), a);
					} finally {
						b(o);
					}
					r = !0;
					break;
				} catch (e) {
					i = e;
				}
				a = a[vs];
			}
		} finally {
			b(o);
		}
		if (!r) throw n && El(e), i;
	}
	function C3(e, t) {
		for (let n = sg(e); n !== null; n = cg(n)) for (let e = Sc; e < n.length; e++) E3(n[e], t);
	}
	function w3(e) {
		for (let t = sg(e); t !== null; t = cg(t)) {
			if (!(t[w] & 2)) continue;
			let e = t[xc];
			for (let t = 0; t < e.length; t++) Cl(e[t]);
		}
	}
	function T3(e, t, n) {
		Sp(dp.ComponentStart);
		let r = vl(t, e);
		try {
			E3(r, n);
		} finally {
			Sp(dp.ComponentEnd, r[Cs]);
		}
	}
	function E3(e, t) {
		yl(e) && e6(e, t);
	}
	function e6(e, t) {
		let n = e[C], r = e[w], i = e[fc], a = !!(t === 0 && r & 16);
		if (a ||= !!(r & 64 && t === 0), a ||= !!(r & 1024), a ||= !!(i?.dirty && pe(i)), a ||= !1, i && (i.dirty = !1), e[w] &= -5121, a) x3(n, e, n.template, e[Cs]);
		else if (r & 4096) {
			let t = b(null);
			try {
				try {
					_3(e);
				} catch (t) {
					S3(e, t, !0);
				}
				C3(e, 1);
				let t = n.components;
				t !== null && t6(e, t, 1), d3(e);
			} finally {
				b(t);
			}
		}
	}
	function t6(e, t, n) {
		for (let r = 0; r < t.length; r++) T3(e, t[r], n);
	}
	function n6(e, t) {
		let n = e.hostBindingOpCodes;
		if (n !== null) try {
			for (let e = 0; e < n.length; e++) {
				let r = n[e];
				if (r < 0) fd(~r);
				else {
					let i = r, a = n[++e], o = n[++e];
					Tu(a, i);
					let s = t[i];
					Sp(dp.HostBindingsUpdateStart, s);
					try {
						o(2, s);
					} finally {
						Sp(dp.HostBindingsUpdateEnd, s);
					}
				}
			}
		} finally {
			fd(-1);
		}
	}
	function r6(e, t) {
		let n = vu() ? 64 : 1088;
		for (e[Ts].changeDetectionScheduler?.notify(t); e;) {
			e[w] |= n;
			let t = nu(e);
			if (nl(e) && !t) return e;
			e = t;
		}
		return null;
	}
	function i6(e, t, n, r) {
		return [
			e,
			!0,
			0,
			t,
			null,
			r,
			null,
			n,
			null,
			null
		];
	}
	function a6(e, t) {
		let n = Sc + t;
		if (n < e.length) return e[n];
	}
	function o6(e, t, n, r = !0) {
		let i = t[C];
		if (l6(i, t, e, n), r) {
			let r = T2(n, e), a = t[Es], o = a.parentNode(e[yc]);
			o !== null && function(e, t, n, r, i, a) {
				r[_s] = i, r[bs] = t, e4(e, r, n, 1, i, a);
			}(i, e[bs], a, t, o, r);
		}
		let a = t[xs];
		a !== null && a.firstChild !== null && (a.firstChild = null);
	}
	function s6(e, t) {
		let n = c6(e, t);
		return n !== void 0 && p2(n[C], n), n;
	}
	function c6(e, t) {
		if (e.length <= Sc) return;
		let n = Sc + t, r = e[n];
		if (r) {
			let i = r[ic];
			i !== null && i !== e && f2(i, r), t > 0 && (e[n - 1][ys] = r[ys]);
			let a = io(e, Sc + t);
			{
				let e = r[C], t = r;
				u2(e, t), t[_s] = null, t[bs] = null;
			}
			let o = a[oc];
			o !== null && o.detachView(a[C]), r[vs] = null, r[ys] = null, r[w] &= -129;
		}
		return r;
	}
	function l6(e, t, n, r) {
		let i = Sc + r, a = n.length;
		r > 0 && (n[i - 1][ys] = t), r < a - Sc ? (t[ys] = n[i], ro(n, Sc + r, t)) : (n.push(t), t[ys] = null), t[vs] = n;
		let o = t[ic];
		o !== null && n !== o && u6(o, t);
		let s = t[oc];
		s !== null && s.insertView(e), Tl(t), t[w] |= 128;
	}
	function u6(e, t) {
		let n = e[xc], r = t[vs];
		if (Cc(r)) e[w] |= 2;
		else {
			let n = r[vs][rc];
			t[rc] !== n && (e[w] |= 2);
		}
		n === null ? e[xc] = [t] : n.push(t);
	}
	var d6 = class {
		_lView;
		_cdRefInjectingView;
		_appRef = null;
		_attachedToViewContainer = !1;
		exhaustive;
		get rootNodes() {
			let e = this._lView, t = e[C];
			return l3(t, e, t.firstChild, []);
		}
		constructor(e, t) {
			this._lView = e, this._cdRefInjectingView = t;
		}
		get context() {
			return this._lView[Cs];
		}
		set context(e) {
			this._lView[Cs] = e;
		}
		get destroyed() {
			return rl(this._lView);
		}
		destroy() {
			if (this._appRef) this._appRef.detachView(this);
			else if (this._attachedToViewContainer) {
				let e = this._lView[vs];
				if (wc(e)) {
					let t = e[bc], n = t ? t.indexOf(this) : -1;
					n > -1 && (c6(e, n), io(t, n));
				}
				this._attachedToViewContainer = !1;
			}
			p2(this._lView[C], this._lView);
		}
		onDestroy(e) {
			eu(this._lView, e);
		}
		markForCheck() {
			r6(this._cdRefInjectingView || this._lView, 4);
		}
		detach() {
			this._lView[w] &= -129;
		}
		reattach() {
			Tl(this._lView), this._lView[w] |= 128;
		}
		detectChanges() {
			this._lView[w] |= 1024, y3(this._lView);
		}
		checkNoChanges() {}
		attachToViewContainerRef() {
			if (this._appRef) throw new oi(902, !1);
			this._attachedToViewContainer = !0;
		}
		detachFromAppRef() {
			this._appRef = null;
			let e = nl(this._lView), t = this._lView[ic];
			t !== null && !e && f2(t, this._lView), u2(this._lView[C], this._lView);
		}
		attachToAppRef(e) {
			if (this._attachedToViewContainer) throw new oi(902, !1);
			this._appRef = e;
			let t = nl(this._lView), n = this._lView[ic];
			n !== null && !t && u6(n, this._lView), Tl(this._lView);
		}
	};
	function f6(e) {
		return wl(e._lView) || !!(e._lView[w] & 64);
	}
	function p6(e) {
		Cl(e._lView);
	}
	var m6 = (() => {
		class e {
			_declarationLView;
			_declarationTContainer;
			elementRef;
			static __NG_ELEMENT_ID__ = h6;
			constructor(e, t, n) {
				this._declarationLView = e, this._declarationTContainer = t, this.elementRef = n;
			}
			get ssrId() {
				return this._declarationTContainer.tView?.ssrId || null;
			}
			createEmbeddedView(e, t) {
				return this.createEmbeddedViewImpl(e, t);
			}
			createEmbeddedViewImpl(e, t, n) {
				return new d6(s3(this._declarationLView, this._declarationTContainer, e, {
					embeddedViewInjector: t,
					dehydratedView: n
				}));
			}
		}
		return e;
	})();
	function h6() {
		return g6(pu(), T());
	}
	function g6(e, t) {
		return e.type & 4 ? new m6(t, e, hh(e, t)) : null;
	}
	function _6(e, t, n, r, i) {
		let a = e.data[t];
		if (a === null) a = function(e, t, n, r, i) {
			let a = mu(), o = gu(), s = o ? a : a && a.parent, c = e.data[t] = y6(e, s, n, t, r, i);
			return v6(e, c, a, o), c;
		}(e, t, n, r, i), au.lFrame.inI18n && (a.flags |= 32);
		else if (a.type & 64) {
			a.type = n, a.value = r, a.attrs = i;
			let e = function() {
				let e = au.lFrame, t = e.currentTNode;
				return e.isParent ? t : t.parent;
			}();
			a.injectorIndex = e === null ? -1 : e.injectorIndex;
		}
		return hu(a, !0), a;
	}
	function v6(e, t, n, r) {
		e.firstChild === null && (e.firstChild = t), n !== null && (r ? n.child == null && t.parent !== null && (n.child = t) : n.next === null && (n.next = t, t.prev = n));
	}
	function y6(e, t, n, r, i, a) {
		let o = t ? t.injectorIndex : -1, s = 0;
		return lu() && (s |= 128), {
			type: n,
			index: r,
			insertBeforeIndex: null,
			injectorIndex: o,
			directiveStart: -1,
			directiveEnd: -1,
			directiveStylingLast: -1,
			componentOffset: -1,
			controlDirectiveIndex: -1,
			customControlIndex: -1,
			propertyBindings: null,
			flags: s,
			providerIndexes: 0,
			value: i,
			namespace: hd(),
			attrs: a,
			mergedAttrs: null,
			localNames: null,
			initialInputs: null,
			inputs: null,
			hostDirectiveInputs: null,
			outputs: null,
			hostDirectiveOutputs: null,
			directiveToIndex: null,
			tView: null,
			next: null,
			prev: null,
			projectionNext: null,
			child: null,
			parent: t,
			projection: null,
			styles: null,
			stylesWithoutHost: null,
			residualStyles: void 0,
			classes: null,
			classesWithoutHost: null,
			residualClasses: void 0,
			classBindings: 0,
			styleBindings: 0
		};
	}
	function b6(e) {
		let t = e[vc] ?? [], n = e[vs][Es], r = [];
		for (let e of t) e.data[pg] === void 0 ? x6(e, n) : r.push(e);
		e[vc] = r;
	}
	function x6(e, t) {
		let n = 0, r = e.firstChild;
		if (r) {
			let i = e.data[fg];
			for (; n < i;) {
				let e = Ch(r);
				f1(t, r, !1), r = e, n++;
			}
		}
	}
	var S6 = () => null, C6 = () => null;
	function w6(e, t) {
		return S6(e, t);
	}
	function T6(e, t, n) {
		return C6(e, t, n);
	}
	var E6 = class {}, eb = class {}, tb = class {
		destroyNode = null;
		static __NG_ELEMENT_ID__ = () => nb();
	};
	function nb() {
		let e = T(), t = vl(pu().index, e);
		return (Cc(t) ? t : e)[Es];
	}
	var rb = (() => {
		class e {
			static ɵprov = mi({
				token: e,
				providedIn: "root",
				factory: () => null
			});
		}
		return e;
	})();
	function ib(e) {
		return e.debugInfo?.className || e.type.name || null;
	}
	var ab = {}, ob = class {
		injector;
		parentInjector;
		constructor(e, t) {
			this.injector = e, this.parentInjector = t;
		}
		get(e, t, n) {
			let r = this.injector.get(e, ab, n);
			return r !== ab || t === ab ? r : this.parentInjector.get(e, t, n);
		}
	};
	function sb(e, t, n) {
		return e[t] = n;
	}
	function cb(e, t, n) {
		if (n === f0) return !1;
		let r = e[t];
		return !Object.is(r, n) && (e[t] = n, !0);
	}
	function lb(e, t, n, r) {
		let i = cb(e, t, n);
		return cb(e, t + 1, r) || i;
	}
	function ub(e, t, n) {
		return function r(i) {
			let a = r.__ngNativeEl__;
			a !== void 0 && _g(i, a), r6(Ec(e) ? vl(e.index, t) : t, 5);
			let o = t[Cs], s = db(t, o, n, i), c = r.__ngNextListenerFn__;
			for (; c;) s = db(t, o, c, i) && s, c = c.__ngNextListenerFn__;
			return s;
		};
	}
	function db(e, t, n, r) {
		let i = b(null);
		try {
			return Sp(dp.OutputStart, t, n), n(r) !== !1;
		} catch (t) {
			return n3(e, t), !1;
		} finally {
			Sp(dp.OutputEnd, t, n), b(i);
		}
	}
	function fb(e, t, n, r, i, a, o, s) {
		let c = el(e), l = !1, u = null;
		if (!r && c && (u = pb(t, n, a, e.index)), u !== null) {
			let e = u.__ngLastListenerFn__ || u;
			e.__ngNextListenerFn__ = o, u.__ngLastListenerFn__ = o, l = !0;
		} else {
			let o = gl(e, n), c = r ? r(o) : o;
			r || (s.__ngNativeEl__ = o);
			let l = i.listen(c, a, s);
			(function(e) {
				return e.startsWith("animation") || e.startsWith("transition");
			})(a) || mb(r ? (t) => r(ml(t[e.index])) : e.index, t, n, a, s, l, !1);
		}
		return l;
	}
	function pb(e, t, n, r) {
		let i = e.cleanup;
		if (i != null) for (let e = 0; e < i.length - 1; e += 2) {
			let a = i[e];
			if (a === n && i[e + 1] === r) {
				let n = t[Ss], r = i[e + 2];
				return n && n.length > r ? n[r] : null;
			}
			typeof a == "string" && (e += 2);
		}
		return null;
	}
	function mb(e, t, n, r, i, a, o) {
		let s = t.firstCreatePass ? iu(t) : null, c = ru(n), l = c.length;
		c.push(i, a), s && s.push(r, e, l, (l + 1) * (o ? -1 : 1));
	}
	function hb(e, t, n, r, i, a) {
		let o = t[n], s = t[C], c = o[s.data[n].outputs[r]].subscribe(a);
		mb(e.index, s, t, i, a, c, !0);
	}
	var gb = Symbol("BINDING"), _b = new bi("");
	function vb(e, t, n) {
		let r = n ? e.styles : null, i = n ? e.classes : null, a = 0;
		if (t !== null) for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (typeof n == "number") a = n;
			else if (a == 1) i = ui(i, n);
			else if (a == 2) {
				let i = n, a = t[++e];
				r = ui(r, i + ": " + a + ";");
			}
		}
		n ? e.styles = r : e.stylesWithoutHost = r, n ? e.classes = i : e.classesWithoutHost = i;
	}
	function yb(e, t = 0) {
		let n = T();
		return n === null ? Sa(e, t) : th(pu(), n, pi(e), t);
	}
	function bb(e, t, n, r, i) {
		let a = r === null ? null : { "": -1 }, o = i(e, n);
		if (o !== null) {
			let r = o, i = null, s = null;
			for (let e of o) if (e.resolveHostDirectives !== null) {
				[r, i, s] = e.resolveHostDirectives(o);
				break;
			}
			Cb(e, t, n, r, a, i, s);
		}
		a !== null && r !== null && xb(n, r, a);
	}
	function xb(e, t, n) {
		let r = e.localNames = [];
		for (let e = 0; e < t.length; e += 2) {
			let i = n[t[e + 1]];
			if (i == null) throw new oi(-301, !1);
			r.push(t[e], i);
		}
	}
	function Sb(e, t, n) {
		t.componentOffset = n, (e.components ??= []).push(t.index);
	}
	function Cb(e, t, n, r, i, a, o) {
		let s = r.length, c = null;
		for (let i = 0; i < s; i++) {
			let a = r[i];
			c === null && tl(a) && (c = a, Sb(e, n, i)), Tm(xm(n, t), e, a.type);
		}
		(function(e, t, n) {
			e.flags |= 1, e.directiveStart = t, e.directiveEnd = t + n, e.providerIndexes = t;
		})(n, e.data.length, s), c?.viewProvidersResolver && c.viewProvidersResolver(c);
		for (let e = 0; e < s; e++) {
			let t = r[e];
			t.providersResolver && t.providersResolver(t);
		}
		let l = !1, u = !1, d = u4(e, t, s, null);
		s > 0 && (n.directiveToIndex = /* @__PURE__ */ new Map());
		for (let c = 0; c < s; c++) {
			let s = r[c];
			if (n.mergedAttrs = lm(n.mergedAttrs, s.hostAttrs), n8(e, n, t, d, s), a8(d, s, i), o !== null && o.has(s)) {
				let [e, t] = o.get(s);
				n.directiveToIndex.set(s.type, [
					d,
					e + n.directiveStart,
					t + n.directiveStart
				]);
			} else a !== null && a.has(s) || n.directiveToIndex.set(s.type, d);
			s.contentQueries !== null && (n.flags |= 4), (s.hostBindings !== null || s.hostAttrs !== null || s.hostVars !== 0) && (n.flags |= 64);
			let f = s.type.prototype;
			!l && (f.ngOnChanges || f.ngOnInit || f.ngDoCheck) && ((e.preOrderHooks ??= []).push(n.index), l = !0), !u && (f.ngOnChanges || f.ngDoCheck) && ((e.preOrderCheckHooks ??= []).push(n.index), u = !0), d++;
		}
		wb(e, n, a);
	}
	function wb(e, t, n) {
		for (let r = t.directiveStart; r < t.directiveEnd; r++) {
			let i = e.data[r];
			if (n === null || !n.has(i)) Tb(0, t, i, r), Tb(1, t, i, r), t8(t, r, !1);
			else {
				let e = n.get(i);
				Eb(0, t, e, r), Eb(1, t, e, r), t8(t, r, !0);
			}
		}
	}
	function Tb(e, t, n, r) {
		let i = e === 0 ? n.inputs : n.outputs;
		for (let n in i) if (Object.hasOwn(i, n)) {
			let i;
			e === 0 ? (i = t.inputs ??= {}, e8(t, n)) : i = t.outputs ??= {}, i[n] ??= [], i[n].push(r);
		}
	}
	function Eb(e, t, n, r) {
		let i = e === 0 ? n.inputs : n.outputs;
		for (let n in i) if (Object.hasOwn(i, n)) {
			let a = i[n], o;
			e === 0 ? (o = t.hostDirectiveInputs ??= {}, e8(t, a)) : o = t.hostDirectiveOutputs ??= {}, o[a] ??= [], o[a].push(r, n);
		}
	}
	function e8(e, t) {
		t === "class" ? e.flags |= 8 : t === "style" && (e.flags |= 16);
	}
	function t8(e, t, n) {
		let { attrs: r, inputs: i, hostDirectiveInputs: a } = e;
		if (r === null || !n && i === null || n && a === null || T1(e)) {
			e.initialInputs ??= [], e.initialInputs.push(null);
			return;
		}
		let o = null, s = 0;
		for (; s < r.length;) {
			let e = r[s];
			if (e === 0) s += 4;
			else if (e === 5) s += 2;
			else {
				if (typeof e == "number") break;
				if (!n && Object.hasOwn(i, e)) {
					let n = i[e];
					for (let i of n) if (i === t) {
						(o ??= []).push(e, r[s + 1]);
						break;
					}
				} else if (n && Object.hasOwn(a, e)) {
					let n = a[e];
					for (let e = 0; e < n.length; e += 2) if (n[e] === t) {
						(o ??= []).push(n[e + 1], r[s + 1]);
						break;
					}
				}
				s += 2;
			}
		}
		e.initialInputs ??= [], e.initialInputs.push(o);
	}
	function n8(e, t, n, r, i) {
		e.data[r] = i;
		let a = new am(i.factory ||= Ea(i.type, !0), tl(i), yb, null);
		e.blueprint[r] = a, n[r] = a, r8(e, t, r, u4(e, n, i.hostVars, f0), i);
	}
	function r8(e, t, n, r, i) {
		let a = i.hostBindings;
		if (a) {
			let i = e.hostBindingOpCodes;
			i === null && (i = e.hostBindingOpCodes = []);
			let o = ~t.index;
			i8(i) != o && i.push(o), i.push(n, r, a);
		}
	}
	function i8(e) {
		let t = e.length;
		for (; t > 0;) {
			let n = e[--t];
			if (typeof n == "number" && n < 0) return n;
		}
		return 0;
	}
	function a8(e, t, n) {
		if (n) {
			if (t.exportAs) for (let r = 0; r < t.exportAs.length; r++) n[t.exportAs[r]] = e;
			tl(t) && (n[""] = e);
		}
	}
	function o8(e, t, n, r, i, a, o, s) {
		let c = t[C], l = c.consts, u = _6(c, e, n, r, xl(l, o));
		return a && bb(c, t, u, xl(l, s), i), u.mergedAttrs = lm(u.mergedAttrs, u.attrs), u.attrs !== null && vb(u, u.attrs, !1), u.mergedAttrs !== null && vb(u, u.mergedAttrs, !0), c.queries !== null && c.queries.elementStart(c, u), u;
	}
	function s8(e, t) {
		wp(e, t), Tc(t) && e.queries.elementEnd(t);
	}
	function c8(e, t, n, r, i, a) {
		let o = t.consts, s = _6(t, e, n, r, xl(o, i));
		if (s.mergedAttrs = lm(s.mergedAttrs, s.attrs), a != null) {
			let e = xl(o, a);
			s.localNames = [];
			for (let t = 0; t < e.length; t += 2) s.localNames.push(e[t], -1);
		}
		return s.attrs !== null && vb(s, s.attrs, !1), s.mergedAttrs !== null && vb(s, s.mergedAttrs, !0), t.queries !== null && t.queries.elementStart(t, s), s;
	}
	var l8 = "en-US", u8 = new bi("", { factory: () => S(u8, {
		optional: !0,
		skipSelf: !0
	}) || typeof $localize < "u" && $localize.locale || l8 }), d8 = typeof ShadowRoot < "u", f8 = typeof Document < "u";
	function p8(e) {
		return Object.keys(e).map((t) => {
			let [n, r, i] = e[t], a = {
				propName: n,
				templateName: t,
				isSignal: (r & p4.SignalBased) !== 0
			};
			return i && (a.transform = i), a;
		});
	}
	function m8(e) {
		return Object.keys(e).map((t) => ({
			propName: e[t],
			templateName: t
		}));
	}
	function h8(e, t, n) {
		let r = t instanceof is ? t : t?.injector;
		return r && e.getStandaloneInjector !== null && (r = e.getStandaloneInjector(r) || r), r ? new ob(n, r) : n;
	}
	function g8(e) {
		let t = e.get(eb, null);
		if (t === null) throw new oi(407, !1);
		return {
			rendererFactory: t,
			sanitizer: e.get(rb, null),
			changeDetectionScheduler: e.get(ap, null),
			ngReflect: !1,
			tracingService: e.get(ey, null, { optional: !0 }),
			locale: e.get(u8, l8)
		};
	}
	function _8(e, t, n) {
		let r = (e.selectors[0][0] || "div").toLowerCase();
		return c1(t, r, r === "svg" ? ol : r === "math" ? sl : n);
	}
	function v8(e) {
		if ((e && "localName" in e && typeof e.localName == "string" ? e.localName : e?.tagName)?.toLowerCase() === "script") throw new oi(905, !1);
	}
	var y8 = class {
		componentDef;
		ngModule;
		selector;
		componentType;
		ngContentSelectors;
		isBoundToModule;
		cachedInputs = null;
		cachedOutputs = null;
		get inputs() {
			return this.cachedInputs ??= p8(this.componentDef.inputs), this.cachedInputs;
		}
		get outputs() {
			return this.cachedOutputs ??= m8(this.componentDef.outputs), this.cachedOutputs;
		}
		constructor(e, t) {
			this.componentDef = e, this.ngModule = t, this.componentType = e.type, this.selector = u0(e.selectors), this.ngContentSelectors = e.ngContentSelectors ?? [], this.isBoundToModule = !!t;
		}
		create(e, t, n, r, i, a, o, s) {
			Sp(dp.DynamicComponentStart);
			let c = b(null);
			try {
				let c = this.componentDef, l = h8(c, r || this.ngModule, e), u = g8(l), d = u.tracingService;
				return d && d.componentCreate ? d.componentCreate(ib(c), () => this.createComponentRef(u, l, t, n, i, a, o, s), c.type) : this.createComponentRef(u, l, t, n, i, a, o, s);
			} finally {
				b(c);
			}
		}
		createComponentRef(e, t, n, r, i, a, o, s) {
			let c = this.componentDef, l = b8(r, c, a, i, s), u = e.rendererFactory.createRenderer(null, c), d = r ? v4(u, r, c.encapsulation, t) : _8(c, u, o ?? null);
			v8(d);
			let f = t.get(_b, null), p = x8(d, () => t.get(Sd, null) ?? dg());
			f && f.addHost(p);
			let m = a?.some(C8) || i?.some((e) => typeof e != "function" && e.bindings.some(C8)), h = s4(null, l, null, 512 | l4(c), null, null, e, u, t, null, bg(d, t, !0));
			f && d8 && p instanceof ShadowRoot && eu(h, () => {
				f.removeHost(p);
			}), h[gc] = d, id(h);
			let g = null;
			try {
				let e = o8(gc, h, 2, "#host", () => l.directiveRegistry, !0, 0);
				m1(u, d, e), og(d, h), S4(l, h, e), g = vl(e.index, h), r && (g[xs] = bg(d, g[ws])), (e.flags & 64) == 64 && C4(l, h, e), Cg(l, e, h), s8(l, e), n !== void 0 && T8(e, this.ngContentSelectors, n), h[Cs] = g[Cs], a3(l, h, null);
			} catch (e) {
				throw g !== null && ig(g), ig(h), e;
			} finally {
				Sp(dp.DynamicComponentEnd), ld();
			}
			return new w8(this.componentType, h, !!m);
		}
	};
	function b8(e, t, n, r, i) {
		let a = e ? ["ng-version", "22.3.4"] : d0(t.selectors[0]), o = null, s = null, c = 0;
		if (n) for (let e of n) c += e[gb].requiredVars, e.create && (e.targetIdx = 0, (o ??= []).push(e)), e.update && (e.targetIdx = 0, (s ??= []).push(e));
		if (r) for (let e = 0; e < r.length; e++) {
			let t = r[e];
			if (typeof t != "function") for (let n of t.bindings) {
				c += n[gb].requiredVars;
				let t = e + 1;
				n.create && (n.targetIdx = t, (o ??= []).push(n)), n.update && (n.targetIdx = t, (s ??= []).push(n));
			}
		}
		let l = [t];
		if (r) for (let e of r) {
			let t = na(typeof e == "function" ? e : e.type);
			l.push(t);
		}
		return a4(0, null, S8(o, s), 1, c, l, null, null, null, [a], null);
	}
	function x8(e, t) {
		let n = e.getRootNode?.();
		return f8 && n instanceof Document ? n.head : n && d8 && n instanceof ShadowRoot ? n : t().head;
	}
	function S8(e, t) {
		return !e && !t ? null : (n) => {
			if (n & 1 && e) for (let t of e) t.create();
			if (n & 2 && t) for (let e of t) e.update();
		};
	}
	function C8(e) {
		let t = e[gb].kind;
		return t === "input" || t === "twoWay";
	}
	var w8 = class extends E6 {
		_rootLView;
		_hasInputBindings;
		instance;
		hostView;
		changeDetectorRef;
		componentType;
		location;
		previousInputValues = null;
		_tNode;
		constructor(e, t, n) {
			super(), this._rootLView = t, this._hasInputBindings = n, this._tNode = _l(t[C], gc), this.location = hh(this._tNode, t), this.instance = vl(this._tNode.index, t)[Cs], this.hostView = this.changeDetectorRef = new d6(t, void 0), this.componentType = e;
		}
		setInput(e, t) {
			this._hasInputBindings;
			let n = this._tNode;
			if (this.previousInputValues ??= /* @__PURE__ */ new Map(), this.previousInputValues.has(e) && Object.is(this.previousInputValues.get(e), t)) return;
			let r = this._rootLView;
			r3(n, r[C], r, e, t), this.previousInputValues.set(e, t), r6(vl(n.index, r), 1);
		}
		get injector() {
			return new lh(this._tNode, this._rootLView);
		}
		destroy() {
			this.hostView.destroy();
		}
		onDestroy(e) {
			this.hostView.onDestroy(e);
		}
	};
	function T8(e, t, n) {
		let r = e.projection = [];
		for (let e = 0; e < t.length; e++) {
			let t = n[e];
			r.push(t != null && t.length ? Array.from(t) : null);
		}
	}
	var E8 = (() => {
		class e {
			static __NG_ELEMENT_ID__ = ex;
		}
		return e;
	})();
	function ex() {
		return ix(pu(), T());
	}
	var tx = class e extends E8 {
		_lContainer;
		_hostTNode;
		_hostLView;
		constructor(e, t, n) {
			super(), this._lContainer = e, this._hostTNode = t, this._hostLView = n;
		}
		get element() {
			return hh(this._hostTNode, this._hostLView);
		}
		get injector() {
			return new lh(this._hostTNode, this._hostLView);
		}
		get parentInjector() {
			let e = wm(this._hostTNode, this._hostLView);
			if (dm(e)) {
				let t = pm(e, this._hostLView), n = fm(e);
				return new lh(t[C].data[n + 8], t);
			}
			return new lh(null, this._hostLView);
		}
		clear() {
			for (; this.length > 0;) this.remove(this.length - 1);
		}
		get(e) {
			let t = nx(this._lContainer);
			return t !== null && t[e] || null;
		}
		get length() {
			return this._lContainer.length - Sc;
		}
		createEmbeddedView(e, t, n) {
			let r, i, a;
			typeof n == "number" ? r = n : n != null && (r = n.index, i = n.injector, a = n.onError);
			let o = w6(this._lContainer, e.ssrId), s = e.createEmbeddedViewImpl(t || {}, i, o);
			return a && (s._lView[hc] = a), this.insertImpl(s, r, c3(this._hostTNode, o)), s;
		}
		createComponent(e, t, n, r, i, a, o) {
			let s, c, l = t || {};
			s = l.index, n = l.injector, r = l.projectableNodes, i = l.environmentInjector || l.ngModuleRef, a = l.directives, o = l.bindings, c = l.onError;
			let u = new y8(ta(e)), d = n || this.parentInjector;
			if (!i && u.ngModule == null) {
				let e = this.parentInjector.get(is, null);
				e && (i = e);
			}
			let f = ta(u.componentType ?? {}), p = w6(this._lContainer, f?.id ?? null), m = p?.firstChild ?? null, h = u.create(d, r, m, i, a, o, this._getHostElementNamespace());
			return c && (h.hostView._lView[hc] = c), this.insertImpl(h.hostView, s, c3(this._hostTNode, p)), h;
		}
		_getHostElementNamespace() {
			let e = ax(this._lContainer);
			if (!e || e.namespaceURI == null) return null;
			let t = t_[e.namespaceURI] ?? null;
			return t === ol && e.tagName?.toLowerCase() === "foreignobject" ? null : t;
		}
		insert(e, t) {
			return this.insertImpl(e, t, !0);
		}
		insertImpl(t, n, r) {
			let i = t._lView;
			if (bl(i)) {
				let n = this.indexOf(t);
				if (n !== -1) this.detach(n);
				else {
					let n = i[vs], r = new e(n, n[bs], n[vs]);
					r.detach(r.indexOf(t));
				}
			}
			let a = this._adjustIndex(n), o = this._lContainer;
			return o6(o, i, a, r), t.attachToViewContainerRef(), ro(rx(o), a, t), t;
		}
		move(e, t) {
			return this.insert(e, t);
		}
		indexOf(e) {
			let t = nx(this._lContainer);
			return t === null ? -1 : t.indexOf(e);
		}
		remove(e) {
			let t = this._adjustIndex(e, -1), n = c6(this._lContainer, t);
			n && (io(rx(this._lContainer), t), p2(n[C], n));
		}
		detach(e) {
			let t = this._adjustIndex(e, -1), n = c6(this._lContainer, t);
			return n && io(rx(this._lContainer), t) != null ? new d6(n) : null;
		}
		_adjustIndex(e, t = 0) {
			return e ?? this.length + t;
		}
	};
	function nx(e) {
		return e[bc];
	}
	function rx(e) {
		return e[bc] || (e[bc] = []);
	}
	function ix(e, t) {
		let n, r = t[e.index];
		return wc(r) ? n = r : (n = i6(r, t, null, e), t[e.index] = n, d4(t, n)), ox(n, t, e, r), new tx(n, e, t);
	}
	function ax(e) {
		let t = e[vs], n = t[Es].parentNode(e[yc]);
		if (n) return n;
		let r = e[bs].parent;
		for (; r !== null && !(r.type & 2);) r = r.parent;
		if (r !== null) return gl(r, t);
		let i = t[ic];
		return i === null ? null : ax(i);
	}
	var ox = function(e, t, n, r) {
		if (e[yc]) return;
		let i;
		i = n.type & 8 ? ml(r) : function(e, t) {
			let n = e[Es], r = n.createComment(""), i = gl(t, e);
			return l1(n, n.parentNode(i), r, n.nextSibling(i), !1), r;
		}(t, n), e[yc] = i;
	}, sx = () => !1, cx = class e {
		queryList;
		matches = null;
		constructor(e) {
			this.queryList = e;
		}
		clone() {
			return new e(this.queryList);
		}
		setDirty() {
			this.queryList.setDirty();
		}
	}, lx = class e {
		queries;
		constructor(e = []) {
			this.queries = e;
		}
		createEmbeddedView(t) {
			let n = t.queries;
			if (n !== null) {
				let r = t.contentQueries === null ? n.length : t.contentQueries[0], i = [];
				for (let e = 0; e < r; e++) {
					let t = n.getByIndex(e), r = this.queries[t.indexInDeclarationView];
					i.push(r.clone());
				}
				return new e(i);
			}
			return null;
		}
		insertView(e) {
			this.dirtyQueriesWithMatches(e);
		}
		detachView(e) {
			this.dirtyQueriesWithMatches(e);
		}
		finishViewCreation(e) {
			this.dirtyQueriesWithMatches(e);
		}
		dirtyQueriesWithMatches(e) {
			for (let t = 0; t < this.queries.length; t++) Sx(e, t).matches !== null && this.queries[t].setDirty();
		}
	}, ux = class {
		flags;
		read;
		predicate;
		constructor(e, t, n = null) {
			this.flags = t, this.read = n, this.predicate = typeof e == "string" ? bx(e) : e;
		}
	}, dx = class e {
		queries;
		constructor(e = []) {
			this.queries = e;
		}
		elementStart(e, t) {
			for (let n = 0; n < this.queries.length; n++) this.queries[n].elementStart(e, t);
		}
		elementEnd(e) {
			for (let t = 0; t < this.queries.length; t++) this.queries[t].elementEnd(e);
		}
		embeddedTView(t) {
			let n = null;
			for (let e = 0; e < this.length; e++) {
				let r = n === null ? 0 : n.length, i = this.getByIndex(e).embeddedTView(t, r);
				i && (i.indexInDeclarationView = e, n === null ? n = [i] : n.push(i));
			}
			return n === null ? null : new e(n);
		}
		template(e, t) {
			for (let n = 0; n < this.queries.length; n++) this.queries[n].template(e, t);
		}
		getByIndex(e) {
			return this.queries[e];
		}
		get length() {
			return this.queries.length;
		}
		track(e) {
			this.queries.push(e);
		}
	}, fx = class e {
		metadata;
		matches = null;
		indexInDeclarationView = -1;
		crossesNgTemplate = !1;
		_declarationNodeIndex;
		_appliesToNextNode = !0;
		constructor(e, t = -1) {
			this.metadata = e, this._declarationNodeIndex = t;
		}
		elementStart(e, t) {
			this.isApplyingToNode(t) && this.matchTNode(e, t);
		}
		elementEnd(e) {
			this._declarationNodeIndex === e.index && (this._appliesToNextNode = !1);
		}
		template(e, t) {
			this.elementStart(e, t);
		}
		embeddedTView(t, n) {
			return this.isApplyingToNode(t) ? (this.crossesNgTemplate = !0, this.addMatch(-t.index, n), new e(this.metadata)) : null;
		}
		isApplyingToNode(e) {
			if (this._appliesToNextNode && (this.metadata.flags & 1) != 1) {
				let t = this._declarationNodeIndex, n = e.parent;
				for (; n !== null && n.type & 8 && n.index !== t;) n = n.parent;
				return t === (n === null ? -1 : n.index);
			}
			return this._appliesToNextNode;
		}
		matchTNode(e, t) {
			let n = this.metadata.predicate;
			if (Array.isArray(n)) for (let r = 0; r < n.length; r++) {
				let i = n[r];
				this.matchTNodeWithReadOption(e, t, px(t, i)), this.matchTNodeWithReadOption(e, t, ih(t, e, i, !1, !1));
			}
			else n === m6 ? t.type & 4 && this.matchTNodeWithReadOption(e, t, -1) : this.matchTNodeWithReadOption(e, t, ih(t, e, n, !1, !1));
		}
		matchTNodeWithReadOption(e, t, n) {
			if (n !== null) {
				let r = this.metadata.read;
				if (r !== null) {
					if (r === gh || r === E8 || r === xd || r === m6 && t.type & 4) this.addMatch(t.index, -2);
					else {
						let n = ih(t, e, r, !1, !1);
						n !== null && this.addMatch(t.index, n);
					}
				} else this.addMatch(t.index, n);
			}
		}
		addMatch(e, t) {
			this.matches === null ? this.matches = [e, t] : this.matches.push(e, t);
		}
	};
	function px(e, t) {
		let n = e.localNames;
		if (n !== null) {
			for (let e = 0; e < n.length; e += 2) if (n[e] === t) return n[e + 1];
		}
		return null;
	}
	function mx(e, t, n, r) {
		return n === -1 ? function(e, t) {
			return e.type & 11 ? hh(e, t) : e.type & 4 ? g6(e, t) : null;
		}(t, e) : n === -2 ? hx(e, t, r) : ah(e, e[C], n, t);
	}
	function hx(e, t, n) {
		if (n === gh) return hh(t, e);
		if (n === m6) return g6(t, e);
		if (n === E8) return ix(t, e);
		if (n === xd) return new lh(t, e);
	}
	function gx(e, t, n, r) {
		let i = t[oc].queries[r];
		if (i.matches === null) {
			let r = e.data, a = n.matches, o = [];
			for (let e = 0; a !== null && e < a.length; e += 2) {
				let i = a[e];
				if (i < 0) o.push(null);
				else {
					let s = r[i];
					o.push(mx(t, s, a[e + 1], n.metadata.read));
				}
			}
			i.matches = o;
		}
		return i.matches;
	}
	function _x(e, t, n, r) {
		let i = e.queries.getByIndex(n), a = i.matches;
		if (a !== null) {
			let o = gx(e, t, i, n);
			for (let e = 0; e < a.length; e += 2) {
				let n = a[e];
				if (n > 0) r.push(o[e / 2]);
				else {
					let i = a[e + 1], o = t[-n];
					for (let e = Sc; e < o.length; e++) {
						let t = o[e];
						t[ic] === t[vs] && _x(t[C], t, i, r);
					}
					if (o[xc] !== null) {
						let e = o[xc];
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							_x(n[C], n, i, r);
						}
					}
				}
			}
		}
		return r;
	}
	function vx(e, t, n) {
		let r = new yh((n & 4) == 4);
		return function(e, t, n, r) {
			let i = ru(t);
			i.push(n), e.firstCreatePass && iu(e).push(r, i.length - 1);
		}(e, t, r, r.destroy), (t[oc] ??= new lx()).queries.push(new cx(r)) - 1;
	}
	function yx(e, t, n, r) {
		let i = fu();
		if (i.firstCreatePass) {
			let a = pu();
			xx(i, new ux(t, n, r), a.index), function(e, t) {
				let n = e.contentQueries ||= [];
				t !== (n.length ? n[n.length - 1] : -1) && n.push(e.queries.length - 1, t);
			}(i, e), (n & 2) == 2 && (i.staticContentQueries = !0);
		}
		return vx(i, T(), n);
	}
	function bx(e) {
		return e.split(",").map((e) => e.trim());
	}
	function xx(e, t, n) {
		e.queries === null && (e.queries = new dx()), e.queries.track(new fx(t, n));
	}
	function Sx(e, t) {
		return e.queries.getByIndex(t);
	}
	function Cx(e) {
		return !!e && typeof e.then == "function";
	}
	function wx(e) {
		return !!e && typeof e.subscribe == "function";
	}
	var Tx = class {}, Ex = class extends Tx {
		injector;
		instance = null;
		constructor(e) {
			super();
			let t = new as([...e.providers, {
				provide: Tx,
				useValue: this
			}], e.parent || rs(), e.debugName, /* @__PURE__ */ new Set(["environment"]));
			this.injector = t, e.runEnvironmentInitializers && t.resolveInjectorInitializers();
		}
		destroy() {
			this.injector.destroy();
		}
		onDestroy(e) {
			this.injector.onDestroy(e);
		}
	};
	function e5(e, t, n = null) {
		return new Ex({
			providers: e,
			parent: t,
			debugName: n,
			runEnvironmentInitializers: !0
		}).injector;
	}
	var t5 = (() => {
		class e {
			_injector;
			cachedInjectors = /* @__PURE__ */ new Map();
			constructor(e) {
				this._injector = e;
			}
			getOrCreateStandaloneInjector(e) {
				if (!e.standalone) return null;
				if (!this.cachedInjectors.has(e)) {
					let t = yo(!1, e.type), n = t.length > 0 ? e5([t], this._injector, "") : null;
					this.cachedInjectors.set(e, n);
				}
				return this.cachedInjectors.get(e);
			}
			ngOnDestroy() {
				try {
					for (let e of this.cachedInjectors.values()) e !== null && e.destroy();
				} finally {
					this.cachedInjectors.clear();
				}
			}
			static ɵprov = mi({
				token: e,
				providedIn: "environment",
				factory: () => new e(Sa(is))
			});
		}
		return e;
	})();
	function A(e) {
		return up(() => {
			let t = s5(e), n = h(m({}, t), {
				decls: e.decls,
				vars: e.vars,
				template: e.template,
				consts: e.consts || null,
				ngContentSelectors: e.ngContentSelectors,
				onPush: e.changeDetection !== tg.Eager,
				directiveDefs: null,
				pipeDefs: null,
				dependencies: t.standalone && e.dependencies || null,
				getStandaloneInjector: t.standalone ? (e) => e.get(t5).getOrCreateStandaloneInjector(n) : null,
				getExternalStyles: null,
				data: e.data || {},
				encapsulation: e.encapsulation || wg.Emulated,
				styles: e.styles || po,
				_: null,
				schemas: e.schemas || null,
				tView: null,
				id: ""
			});
			t.standalone && ny("NgStandalone"), c5(n);
			let r = e.dependencies;
			return n.directiveDefs = l5(r, n5), n.pipeDefs = l5(r, ra), n.id = u5(n), n;
		});
	}
	function n5(e) {
		return ta(e) || na(e);
	}
	function r5(e) {
		return up(() => ({
			type: e.type,
			bootstrap: e.bootstrap || po,
			declarations: e.declarations || po,
			imports: e.imports || po,
			exports: e.exports || po,
			transitiveCompileScopes: null,
			schemas: e.schemas || null,
			id: e.id || null
		}));
	}
	function i5(e, t) {
		if (e == null) return fo;
		let n = {};
		for (let r in e) if (Object.hasOwn(e, r)) {
			let i = e[r], a, o, s, c;
			Array.isArray(i) ? (s = i[0], a = i[1], o = i[2] ?? a, c = i[3] || null) : (a = i, o = i, s = p4.None, c = null), n[a] = [
				r,
				s,
				c
			], t[a] = o;
		}
		return n;
	}
	function a5(e) {
		if (e == null) return fo;
		let t = {};
		for (let n in e) Object.hasOwn(e, n) && (t[e[n]] = n);
		return t;
	}
	function o5(e) {
		return up(() => {
			let t = s5(e);
			return c5(t), t;
		});
	}
	function s5(e) {
		let t = {};
		return {
			type: e.type,
			providersResolver: null,
			viewProvidersResolver: null,
			factory: null,
			hostBindings: e.hostBindings || null,
			hostVars: e.hostVars || 0,
			hostAttrs: e.hostAttrs || null,
			contentQueries: e.contentQueries || null,
			declaredInputs: t,
			inputConfig: e.inputs || fo,
			exportAs: e.exportAs || null,
			standalone: e.standalone ?? !0,
			selectors: e.selectors || po,
			viewQuery: e.viewQuery || null,
			features: e.features || null,
			setInput: null,
			resolveHostDirectives: null,
			hostDirectives: null,
			controlDef: null,
			signalFormsInputPresence: null,
			inputs: i5(e.inputs, t),
			outputs: a5(e.outputs),
			debugInfo: null
		};
	}
	function c5(e) {
		e.features?.forEach((t) => t(e));
	}
	function l5(e, t) {
		return e ? () => {
			let n = typeof e == "function" ? e() : e, r = [];
			for (let e of n) {
				let n = t(e);
				n !== null && r.push(n);
			}
			return r;
		} : null;
	}
	function u5(e) {
		let t = 0, n = typeof e.consts == "function" ? "" : e.consts, r = [
			e.selectors,
			e.ngContentSelectors,
			e.hostVars,
			e.hostAttrs,
			n,
			e.vars,
			e.decls,
			e.encapsulation,
			e.standalone,
			e.exportAs,
			JSON.stringify(e.inputs),
			JSON.stringify(e.outputs),
			Object.getOwnPropertyNames(e.type.prototype),
			!!e.contentQueries,
			!!e.viewQuery
		];
		for (let e of r.join("|")) t = Math.imul(31, t) + e.charCodeAt(0) | 0;
		return t += 0x80000000, "c" + t;
	}
	var d5 = new bi(""), f5 = (() => {
		class e {
			resolve;
			reject;
			initialized = !1;
			done = !1;
			donePromise = new Promise((e, t) => {
				this.resolve = e, this.reject = t;
			});
			appInits = S(d5, { optional: !0 }) ?? [];
			injector = S(xd);
			destroyRef = S(Cd);
			constructor() {}
			runInitializers() {
				if (this.initialized) return;
				let e = [];
				for (let t of this.appInits) {
					if (this.destroyRef.destroyed) break;
					let n = hs(this.injector, t);
					if (Cx(n)) e.push(n);
					else if (wx(n)) {
						let t = new Promise((e, t) => {
							let r = !1, i, a = () => {
								r = !0, i?.(), i = void 0;
							}, o = n.subscribe({
								complete: () => {
									a(), e();
								},
								error: (e) => {
									a(), t(e);
								}
							});
							r || (this.destroyRef.destroyed ? (o?.unsubscribe?.(), a(), e()) : i = this.destroyRef.onDestroy(() => {
								o?.unsubscribe?.(), a(), e();
							}));
						});
						e.push(t);
					}
				}
				let t = () => {
					this.done = !0, this.resolve();
				};
				if (this.destroyRef.destroyed) e.length > 0 && Promise.all(e).catch(() => {}), this.resolve();
				else if (e.length === 0) t();
				else {
					let n = this.destroyRef.onDestroy(() => {
						this.resolve();
					});
					Promise.all(e).then(() => {
						n(), this.destroyRef.destroyed || t();
					}).catch((e) => {
						n(), this.destroyRef.destroyed || this.reject(e);
					});
				}
				this.initialized = !0;
			}
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵprov = ph({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})();
	function p5(e, t, n, r, i, a, o, s) {
		if (n.firstCreatePass) {
			e.mergedAttrs = lm(e.mergedAttrs, e.attrs);
			let t = e.tView = a4(2, e, i, a, o, n.directiveRegistry, n.pipeRegistry, null, n.schemas, n.consts, null);
			n.queries !== null && (n.queries.template(n, e), t.queries = n.queries.embeddedTView(e));
		}
		s && (e.flags |= s), hu(e, !1);
		let c = _5(n, t, e, r);
		_d() && S2(n, t, c, e), og(c, t);
		let l = i6(c, t, c, e);
		t[r + gc] = l, d4(t, l), function(e, t, n) {
			return sx(e, t, n);
		}(l, e, t);
	}
	function m5(e, t, n, r, i, a, o, s, c, l, u) {
		let d = n + gc, f;
		return t.firstCreatePass ? (f = _6(t, d, 4, o || null, s || null), cu() && bb(t, e, f, xl(t.consts, l), T4), wp(t, f)) : f = t.data[d], p5(f, e, t, n, r, i, a, c), el(f) && g4(t, e, f), l != null && _4(e, f, u), f;
	}
	function h5(e, t, n, r, i, a, o, s, c, l, u) {
		let d = n + gc, f;
		if (t.firstCreatePass) {
			if (f = _6(t, d, 4, o || null, s || null), l != null) {
				let e = xl(t.consts, l);
				f.localNames = [];
				for (let t = 0; t < e.length; t += 2) f.localNames.push(e[t], -1);
			}
		} else f = t.data[d];
		return p5(f, e, t, n, r, i, a, c), l != null && _4(e, f, u), f;
	}
	function g5(e, t, n, r, i, a, o, s) {
		let c = T(), l = fu();
		return m5(c, l, e, t, n, r, i, xl(l.consts, a), void 0, o, s), g5;
	}
	var _5 = function(e, t, n, r) {
		return vd(!0), t[Es].createComment("");
	}, v5 = new bi(""), y5 = new bi(""), b5 = 10, x5 = (() => {
		class e {
			_runningTick = !1;
			_destroyed = !1;
			_destroyListeners = [];
			_views = [];
			internalErrorHandler = S(xf);
			afterRenderManager = S(ry);
			zonelessEnabled = S(op);
			rootEffectScheduler = S(cp);
			dirtyFlags = 0;
			tracingSnapshot = null;
			allTestViews = /* @__PURE__ */ new Set();
			autoDetectTestViews = /* @__PURE__ */ new Set();
			includeAllTestViews = !1;
			afterTick = new yn();
			get allViews() {
				return [...(this.includeAllTestViews ? this.allTestViews : this.autoDetectTestViews).keys(), ...this._views];
			}
			get destroyed() {
				return this._destroyed;
			}
			componentTypes = [];
			components = [];
			internalPendingTask = S(tf);
			get isStable() {
				return this.internalPendingTask.hasPendingTasksObservable.pipe(Er((e) => !e));
			}
			constructor() {
				S(ey, { optional: !0 });
			}
			whenStable() {
				let e;
				return new Promise((t) => {
					e = this.isStable.subscribe({ next: (e) => {
						e && t();
					} });
				}).finally(() => {
					e.unsubscribe();
				});
			}
			_injector = S(is);
			_rendererFactory = null;
			get injector() {
				return this._injector;
			}
			bootstrap(e, t) {
				return this.bootstrapImpl(e, t);
			}
			bootstrapImpl(e, t, n = xd.NULL) {
				return this._injector.get(sf).run(() => {
					if (Sp(dp.BootstrapComponentStart), !this._injector.get(f5).done) throw new oi(405, "");
					let r = ta(e), i = this._injector.get(Tx), a = new y8(r, i);
					this.componentTypes.push(e);
					let { hostElement: o, directives: s, bindings: c } = S5(t), l = o || a.selector, u = a.create(n, [], l, i.injector, s, c), d = u.location.nativeElement, f = u.injector.get(v5, null);
					return f?.registerApplication(d), u.onDestroy(() => {
						this.detachView(u.hostView), C5(this.components, u), f?.unregisterApplication(d);
					}), this._loadComponent(u), Sp(dp.BootstrapComponentEnd, u), u;
				});
			}
			tick() {
				this.zonelessEnabled || (this.dirtyFlags |= 1), this._tick();
			}
			_tick() {
				Sp(dp.ChangeDetectionStart), this.tracingSnapshot === null ? this.tickImpl() : this.tracingSnapshot.run(Ev.CHANGE_DETECTION, this.tickImpl);
			}
			tickImpl = () => {
				if (this._runningTick) throw Sp(dp.ChangeDetectionEnd), new oi(101, !1);
				let e = b(null);
				try {
					this._runningTick = !0, this.synchronize();
				} finally {
					this._runningTick = !1, this.tracingSnapshot?.dispose(), this.tracingSnapshot = null, b(e), this.afterTick.next(), Sp(dp.ChangeDetectionEnd);
				}
			};
			synchronize() {
				this._rendererFactory === null && !this._injector.destroyed && (this._rendererFactory = this._injector.get(eb, null, { optional: !0 }));
				let e = 0;
				for (; this.dirtyFlags !== 0 && e++ < b5;) {
					Sp(dp.ChangeDetectionSyncStart);
					try {
						this.synchronizeOnce();
					} finally {
						Sp(dp.ChangeDetectionSyncEnd);
					}
				}
			}
			synchronizeOnce() {
				this.dirtyFlags & 16 && (this.dirtyFlags &= -17, this.rootEffectScheduler.flush());
				let e = !1;
				if (this.dirtyFlags & 7) {
					let t = !!(this.dirtyFlags & 1);
					this.dirtyFlags &= -8, this.dirtyFlags |= 8;
					for (let { _lView: n } of this.allViews) (t || wl(n)) && (y3(n, t && !this.zonelessEnabled ? 0 : 1), e = !0);
					if (this.dirtyFlags &= -5, this.syncDirtyFlagsWithViews(), this.dirtyFlags & 23) return;
				}
				e || (this._rendererFactory?.begin?.(), this._rendererFactory?.end?.()), this.dirtyFlags & 8 && (this.dirtyFlags &= -9, this.afterRenderManager.execute()), this.syncDirtyFlagsWithViews();
			}
			syncDirtyFlagsWithViews() {
				this.allViews.some(({ _lView: e }) => wl(e)) ? this.dirtyFlags |= 2 : this.dirtyFlags &= -8;
			}
			attachView(e) {
				let t = e;
				this._views.push(t), t.attachToAppRef(this);
			}
			detachView(e) {
				let t = e;
				C5(this._views, t), t.detachFromAppRef();
			}
			_loadComponent(e) {
				this.attachView(e.hostView);
				try {
					this.tick();
				} catch (e) {
					this.internalErrorHandler(e);
				}
				this.components.push(e), this._injector.get(y5, []).forEach((t) => t(e));
			}
			ngOnDestroy() {
				if (!this._destroyed) try {
					this._destroyListeners.forEach((e) => e()), this._views.slice().forEach((e) => e.destroy());
				} finally {
					this._destroyed = !0, this._views = [], this._destroyListeners = [], this.tracingSnapshot?.dispose(), this.tracingSnapshot = null;
				}
			}
			onDestroy(e) {
				return this._destroyListeners.push(e), () => C5(this._destroyListeners, e);
			}
			destroy() {
				if (this._destroyed) throw new oi(406, !1);
				let e = this._injector;
				e.destroy && !e.destroyed && e.destroy();
			}
			get viewCount() {
				return this._views.length;
			}
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵprov = ph({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})();
	function S5(e) {
		return e === void 0 || typeof e == "string" || e instanceof Element ? { hostElement: e } : e;
	}
	function C5(e, t) {
		let n = e.indexOf(t);
		n > -1 && e.splice(n, 1);
	}
	function j(e, t, n, r) {
		let i = T();
		return cb(i, Cu(), t) && (fu(), function(e, t, n, r, i, a) {
			let o = gl(e, t);
			r = x4(n, o, r, !0), p1(t[Es], o, a, e.value, n, r, i);
		}(pd(), i, e, t, n, r)), j;
	}
	function w5(e, t) {
		if (nl(e)) return vl(t.index, e)[xs] !== null;
		let n = e[xs];
		return n !== null && (!lu() || uu(t)) && !n.disconnectedNodes?.has(t.index - gc);
	}
	function T5(e) {
		if (ny("NgAnimateEnter"), !nv) return T5;
		let t = T();
		if (rv(t)) return T5;
		let n = pu();
		if (w5(t, n)) return T5;
		let r = t[ws].get(sf);
		return Sy(), Cv(mv(t), n, () => E5(t, n, e, r)), my(t[ws]), hy(t[ws], mv(t)), T5;
	}
	function E5(e, t, n, r) {
		let i = gl(t, e), a = e[Es], o = gv(n), s = [], c = !1, l = (e) => {
			if (xv(e) !== i) return;
			let t = e instanceof AnimationEvent ? "animationend" : "transitionend";
			r.runOutsideAngular(() => {
				a.listen(i, t, u);
			});
		}, u = (e) => {
			xv(e) === i && (Sv(e, i) && (c = !0), function(e, t, n) {
				let r = ov.get(t);
				xv(e) !== t || !r || Sv(e, t) && (e.stopPropagation(), _v(n, t, r.classList), av(t));
			}(e, i, a));
		};
		o && o.length > 0 && (r.runOutsideAngular(() => {
			s.push(a.listen(i, "animationstart", l)), s.push(a.listen(i, "transitionstart", l));
		}), iv(i, o, s), vv(a, i, o), r.runOutsideAngular(() => {
			requestAnimationFrame(() => {
				c || (C0(i, sv, nv), sv.has(i) || (_v(a, i, o), av(i)));
			});
		}));
	}
	function e7(e) {
		if (ny("NgAnimateLeave"), !nv) return e7;
		let t = T();
		if (rv(t)) return e7;
		let n = pu(), r = t[ws].get(sf);
		return Sy(), _y ??= {
			initViewDetachAnimations: a2,
			clearViewDetachAnimations: s2
		}, Cv(hv(t), n, () => t7(t, n, e, r)), my(t[ws]), e7;
	}
	function t7(e, t, n, r) {
		let { promise: i, resolve: a } = function() {
			let e, t;
			return {
				promise: new Promise((n, r) => {
					e = n, t = r;
				}),
				resolve: e,
				reject: t
			};
		}(), o = gl(t, e), s = gv(n);
		if (s && s.length > 0) {
			let n = e[Es];
			T0.add(e[sc]), (hv(e).get(t.index).resolvers ??= []).push(a), n7(o, t, e, s, n, r);
		} else a();
		return {
			promise: i,
			resolve: a
		};
	}
	function n7(e, t, n, r, i, a) {
		yv(e, i);
		let o = [], s = hv(n).get(t.index)?.resolvers, c, l = !1, u = (a) => {
			xv(a) !== e && a.type !== "animation-fallback" || (a.type === "animation-fallback" || a.detail?.cancel || Sv(a, e)) && (l = !0, c && clearTimeout(c), a.type !== "animation-fallback" && a.stopPropagation(), sv.delete(e), dv(t, e), _v(i, e, r), wv(s, o), Tv(n, t));
		};
		a.runOutsideAngular(() => {
			o.push(i.listen(e, "animationend", u)), o.push(i.listen(e, "transitionend", u));
		}), pv(t, e), vv(i, e, r), a.runOutsideAngular(() => {
			requestAnimationFrame(() => {
				if (l) return;
				C0(e, sv, nv);
				let a = sv.get(e);
				a ? (c = setTimeout(() => {
					u(new CustomEvent("animation-fallback"));
				}, a.duration + 50), o.push(() => clearTimeout(c))) : (dv(t, e), _v(i, e, r), wv(s, o), Tv(n, t));
			});
		});
	}
	var r7 = class {
		destroy(e) {}
		updateValue(e, t) {}
		swap(e, t) {
			let n = Math.min(e, t), r = Math.max(e, t), i = this.detach(r);
			if (r - n > 1) {
				let e = this.detach(n);
				this.attach(n, i), this.attach(r, e);
			} else this.attach(n, i);
		}
		move(e, t) {
			this.attach(t, this.detach(e));
		}
	};
	function i7(e, t, n, r, i) {
		return e === n && Object.is(t, r) ? 1 : Object.is(i(e, t), i(n, r)) ? -1 : 0;
	}
	function a7(e, t, n, r) {
		let i, a, o = 0, s = e.length - 1;
		if (Array.isArray(t)) {
			b(r);
			let c = t.length - 1;
			for (b(null); o <= s && o <= c;) {
				let r = e.at(o), l = t[o], u = i7(o, r, o, l, n);
				if (u !== 0) {
					u < 0 && e.updateValue(o, l), o++;
					continue;
				}
				let d = e.at(s), f = t[c], p = i7(s, d, c, f, n);
				if (p !== 0) {
					p < 0 && e.updateValue(s, f), s--, c--;
					continue;
				}
				let m = n(o, r), h = n(s, d), g = n(o, l);
				if (Object.is(g, h)) {
					let t = n(c, f);
					Object.is(t, m) ? (e.swap(o, s), e.updateValue(s, f), c--, s--) : e.move(s, o), e.updateValue(o, l), o++;
				} else if (i ??= new l7(), a ??= c7(e, o, s, n), o7(e, i, o, g)) e.updateValue(o, l), o++, s++;
				else if (a.has(g)) i.set(m, e.detach(o)), s--;
				else {
					let n = e.create(o, t[o]);
					e.attach(o, n), o++, s++;
				}
			}
			for (; o <= c;) s7(e, i, n, o, t[o]), o++;
		} else if (t != null) {
			b(r);
			let c = t[Symbol.iterator], l = typeof c == "function" ? c.call(t) : null;
			if (b(null), l === null) throw new oi(-957, !1);
			let u = l.next();
			for (; !u.done && o <= s;) {
				let t = e.at(o), r = u.value, c = i7(o, t, o, r, n);
				if (c !== 0) c < 0 && e.updateValue(o, r), o++, u = l.next();
				else {
					i ??= new l7(), a ??= c7(e, o, s, n);
					let c = n(o, r);
					if (o7(e, i, o, c)) e.updateValue(o, r), o++, s++, u = l.next();
					else if (!a.has(c)) e.attach(o, e.create(o, r)), o++, s++, u = l.next();
					else {
						let r = n(o, t);
						i.set(r, e.detach(o)), s--;
					}
				}
			}
			for (; !u.done;) s7(e, i, n, e.length, u.value), u = l.next();
		}
		for (; o <= s;) e.destroy(e.detach(s--));
		i?.forEach((t) => {
			e.destroy(t);
		});
	}
	function o7(e, t, n, r) {
		return t !== void 0 && t.has(r) ? (e.attach(n, t.get(r)), t.delete(r), !0) : !1;
	}
	function s7(e, t, n, r, i) {
		if (o7(e, t, r, n(r, i))) e.updateValue(r, i);
		else {
			let t = e.create(r, i);
			e.attach(r, t);
		}
	}
	function c7(e, t, n, r) {
		let i = /* @__PURE__ */ new Set();
		for (let a = t; a <= n; a++) i.add(r(a, e.at(a)));
		return i;
	}
	var l7 = class {
		kvMap = /* @__PURE__ */ new Map();
		_vMap = void 0;
		has(e) {
			return this.kvMap.has(e);
		}
		delete(e) {
			if (!this.has(e)) return !1;
			let t = this.kvMap.get(e);
			return this._vMap !== void 0 && this._vMap.has(t) ? (this.kvMap.set(e, this._vMap.get(t)), this._vMap.delete(t)) : this.kvMap.delete(e), !0;
		}
		get(e) {
			return this.kvMap.get(e);
		}
		set(e, t) {
			if (this.kvMap.has(e)) {
				let n = this.kvMap.get(e);
				this._vMap === void 0 && (this._vMap = /* @__PURE__ */ new Map());
				let r = this._vMap;
				for (; r.has(n);) n = r.get(n);
				r.set(n, t);
			} else this.kvMap.set(e, t);
		}
		forEach(e) {
			for (let [t, n] of this.kvMap) if (e(n, t), this._vMap !== void 0) {
				let r = this._vMap;
				for (; r.has(n);) n = r.get(n), e(n, t);
			}
		}
	};
	function M(e, t, n, r, i, a, o, s) {
		ny("NgControlFlow");
		let c = T(), l = fu();
		return h5(c, l, e, t, n, r, i, xl(l.consts, a), 256, o, s), u7;
	}
	function u7(e, t, n, r, i, a, o, s) {
		return ny("NgControlFlow"), function(e, t, n, r, i, a, o, s) {
			let c = T(), l = fu();
			h5(c, l, e, t, n, r, i, xl(l.consts, a), 512, o, s);
		}(e, t, n, r, i, a, o, s), u7;
	}
	function N(e, t) {
		ny("NgControlFlow");
		let n = T(), r = Cu(), i = n[r] === f0 ? -1 : n[r], a = i === -1 ? void 0 : g7(n, gc + i);
		if (cb(n, r, e)) {
			let r = b(null);
			try {
				if (a !== void 0 && s6(a, 0), e !== -1) {
					let r = gc + e, i = g7(n, r), a = x7(n[C], r), o = T6(i, a, n);
					o6(i, s3(n, a, t, { dehydratedView: o }), 0, c3(a, o));
				}
			} finally {
				b(r);
			}
		} else if (a !== void 0) {
			let e = a6(a, 0);
			e !== void 0 && (e[Cs] = t);
		}
	}
	var d7 = class {
		lContainer;
		$implicit;
		$index;
		constructor(e, t, n) {
			this.lContainer = e, this.$implicit = t, this.$index = n;
		}
		get $count() {
			return this.lContainer.length - Sc;
		}
	};
	function f7(e) {
		return e;
	}
	function p7(e, t) {
		return t;
	}
	var m7 = class {
		hasEmptyBlock;
		trackByFn;
		liveCollection;
		constructor(e, t, n) {
			this.hasEmptyBlock = e, this.trackByFn = t, this.liveCollection = n;
		}
	};
	function P(e, t, n, r, i, a, o, s, c, l, u, d, f) {
		ny("NgControlFlow");
		let p = T(), m = fu(), h = c !== void 0, g = T(), _ = new m7(h, s ? o.bind(g[rc][Cs]) : o);
		g[gc + e] = _, h5(p, m, e + 1, t, n, r, i, xl(m.consts, a), 256), h && h5(p, m, e + 2, c, l, u, d, xl(m.consts, f), 512);
	}
	var h7 = class extends r7 {
		lContainer;
		hostLView;
		templateTNode;
		operationsCounter = void 0;
		needsIndexUpdate = !1;
		constructor(e, t, n) {
			super(), this.lContainer = e, this.hostLView = t, this.templateTNode = n;
		}
		get length() {
			return this.lContainer.length - Sc;
		}
		at(e) {
			return this.getLView(e)[Cs].$implicit;
		}
		attach(e, t) {
			let n = t[xs];
			this.needsIndexUpdate ||= e !== this.length, o6(this.lContainer, t, e, c3(this.templateTNode, n)), _7(this.lContainer, e);
		}
		detach(e) {
			return this.needsIndexUpdate ||= e !== this.length - 1, v7(this.lContainer, e), y7(this.lContainer, e);
		}
		create(e, t) {
			let n = w6(this.lContainer, this.templateTNode.tView.ssrId);
			return s3(this.hostLView, this.templateTNode, new d7(this.lContainer, t, e), { dehydratedView: n });
		}
		destroy(e) {
			p2(e[C], e);
		}
		updateValue(e, t) {
			this.getLView(e)[Cs].$implicit = t;
		}
		reset() {
			this.needsIndexUpdate = !1;
		}
		updateIndexes() {
			if (this.needsIndexUpdate) for (let e = 0; e < this.length; e++) this.getLView(e)[Cs].$index = e;
		}
		getLView(e) {
			return b7(this.lContainer, e);
		}
	};
	function F(e) {
		let t = b(null), n = dd();
		try {
			let r = T(), i = r[C], a = r[n], o = n + 1, s = g7(r, o);
			a.liveCollection === void 0 ? a.liveCollection = new h7(s, r, x7(i, o)) : a.liveCollection.reset();
			let c = a.liveCollection;
			if (a7(c, e, a.trackByFn, t), c.updateIndexes(), a.hasEmptyBlock) {
				let e = Cu(), t = c.length === 0;
				if (cb(r, e, t)) {
					let e = n + 2, a = g7(r, e);
					if (t) {
						let t = x7(i, e), n = T6(a, t, r);
						o6(a, s3(r, t, void 0, { dehydratedView: n }), 0, c3(t, n));
					} else i.firstUpdatePass && b6(a), s6(a, 0);
				}
			}
		} finally {
			b(t);
		}
	}
	function g7(e, t) {
		return e[t];
	}
	function _7(e, t) {
		if (e.length <= Sc) return;
		let n = e[Sc + t];
		n && function(e) {
			_y?.clearViewDetachAnimations(e);
		}(n);
	}
	function v7(e, t) {
		if (e.length <= Sc) return;
		let n = e[Sc + t];
		n && function(e) {
			_y?.initViewDetachAnimations(e);
		}(n);
	}
	function y7(e, t) {
		return c6(e, t);
	}
	function b7(e, t) {
		return a6(e, t);
	}
	function x7(e, t) {
		return _l(e, t);
	}
	function I(e, t, n) {
		let r = T();
		return cb(r, Cu(), t) && (fu(), y4(pd(), r, e, t, r[Es], n)), I;
	}
	function S7(e, t, n, r, i) {
		r3(t, e, n, i ? "class" : "style", r);
	}
	function L(e, t, n, r) {
		let i = T(), a = i[C], o = e + gc, s = a.firstCreatePass ? o8(o, i, 2, t, T4, cu(), n, r) : a.data[o];
		if (Ec(s)) {
			let n = i[Ts].tracingService;
			if (n && n.componentCreate) {
				let o = a.data[s.directiveStart + s.componentOffset];
				return n.componentCreate(ib(o), () => (C7(e, t, i, s, r), L), o.type);
			}
		}
		return C7(e, t, i, s, r), L;
	}
	function C7(e, t, n, r, i) {
		if (e3(r, n, e, t, w7), el(r)) {
			let e = n[C];
			g4(e, n, r), Cg(e, r, n);
		}
		i != null && _4(n, r);
	}
	function R() {
		let e = fu(), t = t3(pu());
		return e.firstCreatePass && s8(e, t), uu(t) && du(), su(), t.classesWithoutHost != null && t.flags & 8 && S7(e, t, T(), t.classesWithoutHost, !0), t.stylesWithoutHost != null && t.flags & 16 && S7(e, t, T(), t.stylesWithoutHost, !1), R;
	}
	function z(e, t, n, r) {
		return L(e, t, n, r), R(), z;
	}
	function B(e, t, n, r) {
		let i = T(), a = i[C], o = e + gc, s = a.firstCreatePass ? c8(o, a, 2, t, n, r) : a.data[o];
		return e3(s, i, e, t, w7), r != null && _4(i, s), B;
	}
	function V() {
		return uu(t3(pu())) && du(), su(), V;
	}
	function H(e, t, n, r) {
		return B(e, t, n, r), V(), H;
	}
	var w7 = (e, t, n, r, i) => (vd(!0), c1(t[Es], r, hd()));
	function T7(e, t, n) {
		let r = T(), i = r[C], a = e + gc, o = i.firstCreatePass ? o8(a, r, 8, "ng-container", T4, cu(), t, n) : i.data[a];
		if (e3(o, r, e, "ng-container", t9), el(o)) {
			let e = r[C];
			g4(e, r, o), Cg(e, o, r);
		}
		return n != null && _4(r, o), T7;
	}
	function E7() {
		let e = fu(), t = t3(pu());
		return e.firstCreatePass && s8(e, t), E7;
	}
	function e9(e, t, n) {
		return T7(e, t, n), E7(), e9;
	}
	var t9 = (e, t, n, r, i) => (vd(!0), function(e, t) {
		return e.createComment(t.replace(bh, (e) => e.replace(xh, Sh)));
	}(t[Es], ""));
	function U() {
		return T();
	}
	function W(e, t, n) {
		let r = T();
		return cb(r, Cu(), t) && (fu(), b4(pd(), r, e, t, r[Es], n)), W;
	}
	function G(e, t, n) {
		let r = T(), i = fu(), a = pu();
		return n9(i, r, r[Es], a, e, t, n), G;
	}
	function K(e, t, n) {
		let r = T(), i = fu(), a = pu();
		return (a.type & 3 || n) && fb(a, i, r, n, r[Es], e, t, ub(a, r, t)), K;
	}
	function n9(e, t, n, r, i, a, o) {
		let s = !0, c = null;
		if ((r.type & 3 || o) && (c ??= ub(r, t, a), fb(r, e, t, o, n, i, a, c) && (s = !1)), s) {
			let e = r.outputs?.[i], n = r.hostDirectiveOutputs?.[i];
			if (n && n.length) for (let e = 0; e < n.length; e += 2) {
				let o = n[e], s = n[e + 1];
				c ??= ub(r, t, a), hb(r, t, o, s, i, c);
			}
			if (e && e.length) for (let n of e) c ??= ub(r, t, a), hb(r, t, n, i, i, c);
		}
	}
	function q(e = 1) {
		return ud(e);
	}
	function r9(e, t) {
		let n = null, r = i0(e);
		for (let i = 0; i < t.length; i++) {
			let a = t[i];
			if (a === "*") n = i;
			else if (r === null ? r0(e, a, !0) : s0(r, a)) return i;
		}
		return n;
	}
	function i9(e) {
		let t = T()[rc][bs];
		if (!t.projection) {
			let n = t.projection = ao(e ? e.length : 1, null), r = n.slice(), i = t.child;
			for (; i !== null;) {
				if (i.type !== 128) {
					let t = e ? r9(i, e) : 0;
					t !== null && (r[t] ? r[t].projectionNext = i : n[t] = i, r[t] = i);
				}
				i = i.next;
			}
		}
	}
	function a9(e, t = 0, n, r, i, a) {
		let o = T(), s = fu(), c = r ? e + 1 : null;
		c !== null && h5(o, s, c, r, i, a, null, n);
		let l = _6(s, gc + e, 16, null, n || null);
		l.projection === null && (l.projection = t), _u();
		let u = !o[xs] || lu();
		o[rc][bs].projection[l.projection] === null && c !== null ? function(e, t, n) {
			let r = gc + n, i = t.data[r], a = e[r], o = w6(a, i.tView.ssrId);
			o6(a, s3(e, i, void 0, { dehydratedView: o }), 0, c3(i, o));
		}(o, s, c) : u && !vg(l) && function(e, t, n) {
			n4(t[Es], 0, t, n, _2(e, n, t), y2(n.parent || t[bs], n, t));
		}(s, o, l);
	}
	function o9(e, t, n, r) {
		return yx(e, t, n, r), o9;
	}
	function s9(e, t, n) {
		return function(e, t, n) {
			let r = fu();
			return r.firstCreatePass && (xx(r, new ux(e, t, n), -1), (t & 2) == 2 && (r.staticViewQueries = !0)), vx(r, T(), t);
		}(e, t, n), s9;
	}
	function c9(e) {
		let t = T(), n = fu(), r = ed();
		td(r + 1);
		let i = Sx(n, r);
		if (e.dirty && (t[w] & 4) == 4 == ((i.metadata.flags & 2) == 2)) {
			if (i.matches === null) e.reset([]);
			else {
				let n = function(e, t) {
					let n = e[C], r = Sx(n, t);
					return r.crossesNgTemplate ? _x(n, e, t, []) : gx(n, e, r, t);
				}(t, r);
				e.reset(n, _h), e.notifyOnChanges();
			}
			return !0;
		}
		return !1;
	}
	function l9() {
		return function(e, t) {
			return e[oc].queries[t].queryList;
		}(T(), ed());
	}
	function u9(e) {
		return function(e, t) {
			return e[t];
		}(au.lFrame.contextLView, gc + e);
	}
	function d9(e, t) {
		return e << 17 | t << 2;
	}
	function f9(e) {
		return e >> 17 & 32767;
	}
	function p9(e) {
		return e | 2;
	}
	function m9(e) {
		return (e & 131068) >> 2;
	}
	function h9(e, t) {
		return e & -131069 | t << 2;
	}
	function g9(e) {
		return e | 1;
	}
	function _9(e, t, n, r, i, a) {
		let o = a ? t.classBindings : t.styleBindings, s = f9(o), c = m9(o);
		e[r] = n;
		let l = !1, u;
		if (Array.isArray(n)) {
			let e = n;
			((u = e[1]) === null || lo(e, u) > 0) && (l = !0);
		} else u = n;
		if (i) {
			if (c !== 0) {
				let t = f9(e[s + 1]);
				e[r + 1] = d9(t, s), t !== 0 && (e[t + 1] = h9(e[t + 1], r)), e[s + 1] = function(e, t) {
					return e & 131071 | t << 17;
				}(e[s + 1], r);
			} else e[r + 1] = d9(s, 0), s !== 0 && (e[s + 1] = h9(e[s + 1], r)), s = r;
		} else e[r + 1] = d9(c, 0), s === 0 ? s = r : e[c + 1] = h9(e[c + 1], r), c = r;
		l && (e[r + 1] = p9(e[r + 1])), v9(e, u, r, !0), v9(e, u, r, !1), function(e, t, n, r, i) {
			let a = i ? e.residualClasses : e.residualStyles;
			a != null && typeof t == "string" && lo(a, t) >= 0 && (n[r + 1] = g9(n[r + 1]));
		}(t, u, e, r, a), o = d9(s, c), a ? t.classBindings = o : t.styleBindings = o;
	}
	function v9(e, t, n, r) {
		let i = e[n + 1], a = t === null, o = r ? f9(i) : m9(i), s = !1;
		for (; o !== 0 && (s === !1 || a);) {
			let n = e[o], i = e[o + 1];
			y9(n, t) && (s = !0, e[o + 1] = r ? g9(i) : p9(i)), o = r ? f9(i) : m9(i);
		}
		s && (e[n + 1] = r ? p9(i) : g9(i));
	}
	function y9(e, t) {
		return e === null || t == null || (Array.isArray(e) ? e[1] : e) === t ? !0 : Array.isArray(e) && typeof t == "string" ? lo(e, t) >= 0 : !1;
	}
	var b9 = {
		textEnd: 0,
		key: 0,
		keyEnd: 0,
		value: 0,
		valueEnd: 0
	};
	function x9(e) {
		return e.substring(b9.key, b9.keyEnd);
	}
	function S9(e) {
		return function(e) {
			b9.key = 0, b9.keyEnd = 0, b9.value = 0, b9.valueEnd = 0, b9.textEnd = e.length;
		}(e), C9(e, w9(e, 0, b9.textEnd));
	}
	function C9(e, t) {
		let n = b9.textEnd;
		return n === t ? -1 : (t = b9.keyEnd = function(e, t, n) {
			for (; t < n && e.charCodeAt(t) > 32;) t++;
			return t;
		}(e, b9.key = t, n), w9(e, t, n));
	}
	function w9(e, t, n) {
		for (; t < n && e.charCodeAt(t) <= 32;) t++;
		return t;
	}
	function T9(e, t, n) {
		return eS(e, t, n, !1), T9;
	}
	function J(e, t) {
		return eS(e, t, null, !0), J;
	}
	function Y(e) {
		tS(lS, E9, e, !0);
	}
	function E9(e, t) {
		for (let n = S9(t); n >= 0; n = C9(t, n)) so(e, x9(t), !0);
	}
	function eS(e, t, n, r) {
		let i = T(), a = fu(), o = wu(2);
		a.firstUpdatePass && rS(a, e, o, r), t !== f0 && cb(i, o, t) && dS(a, a.data[dd()], i, i[Es], e, i[o + 1] = function(e, t) {
			return e == null || e === "" || (typeof t == "string" ? e = Eg(e) + t : typeof e == "object" && (e = li(Eg(e)))), e;
		}(t, n), r, o);
	}
	function tS(e, t, n, r) {
		let i = fu(), a = wu(2);
		i.firstUpdatePass && rS(i, null, a, r);
		let o = T();
		if (n !== f0 && cb(o, a, n)) {
			let s = i.data[dd()];
			if (mS(s, r) && !nS(i, a)) {
				let e = r ? s.classesWithoutHost : s.stylesWithoutHost;
				e !== null && (n = ui(e, n || "")), S7(i, s, o, n, r);
			} else uS(i, s, o, o[Es], o[a + 1], o[a + 1] = cS(e, t, n), r, a);
		}
	}
	function nS(e, t) {
		return t >= e.expandoStartIndex;
	}
	function rS(e, t, n, r) {
		let i = e.data;
		if (i[n + 1] === null) {
			let a = i[dd()], o = nS(e, n);
			mS(a, r) && t === null && !o && (t = !1), t = iS(i, a, t, r), _9(i, a, t, n, o, r);
		}
	}
	function iS(e, t, n, r) {
		let i = function(e) {
			let t = au.lFrame.currentDirectiveIndex;
			return t === -1 ? null : e[t];
		}(e), a = r ? t.residualClasses : t.residualStyles;
		if (i === null) (r ? t.classBindings : t.styleBindings) === 0 && (n = oS(null, e, t, n, r), n = sS(n, t.attrs, r), a = null);
		else {
			let o = t.directiveStylingLast;
			if (o === -1 || e[o] !== i) {
				if (n = oS(i, e, t, n, r), a === null) {
					let n = function(e, t, n) {
						let r = n ? t.classBindings : t.styleBindings;
						if (m9(r) !== 0) return e[f9(r)];
					}(e, t, r);
					n !== void 0 && Array.isArray(n) && (n = oS(null, e, t, n[1], r), n = sS(n, t.attrs, r), function(e, t, n, r) {
						let i = n ? t.classBindings : t.styleBindings;
						e[f9(i)] = r;
					}(e, t, r, n));
				} else a = aS(e, t, r);
			}
		}
		return a !== void 0 && (r ? t.residualClasses = a : t.residualStyles = a), n;
	}
	function aS(e, t, n) {
		let r, i = t.directiveEnd;
		for (let a = 1 + t.directiveStylingLast; a < i; a++) {
			let t = e[a].hostAttrs;
			r = sS(r, t, n);
		}
		return sS(r, t.attrs, n);
	}
	function oS(e, t, n, r, i) {
		let a = null, o = n.directiveEnd, s = n.directiveStylingLast;
		for (s === -1 ? s = n.directiveStart : s++; s < o && (a = t[s], r = sS(r, a.hostAttrs, i), a !== e);) s++;
		return e !== null && (n.directiveStylingLast = s), r;
	}
	function sS(e, t, n) {
		let r = n ? 1 : 2, i = -1;
		if (t !== null) for (let a = 0; a < t.length; a++) {
			let o = t[a];
			typeof o == "number" ? i = o : i === r && (Array.isArray(e) || (e = e === void 0 ? [] : ["", e]), so(e, o, n ? !0 : t[++a]));
		}
		return e === void 0 ? null : e;
	}
	function cS(e, t, n) {
		if (n == null || n === "") return po;
		let r = [], i = Eg(n);
		if (Array.isArray(i)) for (let t = 0; t < i.length; t++) e(r, i[t], !0);
		else if (i instanceof Set) for (let t of i) e(r, t, !0);
		else if (typeof i == "object") for (let t in i) Object.hasOwn(i, t) && e(r, t, i[t]);
		else typeof i == "string" && t(r, i);
		return r;
	}
	function lS(e, t, n) {
		let r = String(t);
		r !== "" && !r.includes(" ") && so(e, r, n);
	}
	function uS(e, t, n, r, i, a, o, s) {
		i === f0 && (i = po);
		let c = 0, l = 0, u = 0 < i.length ? i[0] : null, d = 0 < a.length ? a[0] : null;
		for (; u !== null || d !== null;) {
			let f = c < i.length ? i[c + 1] : void 0, p = l < a.length ? a[l + 1] : void 0, m = null, h;
			u === d ? (c += 2, l += 2, f !== p && (m = d, h = p)) : d === null || u !== null && u < d ? (c += 2, m = u) : (l += 2, m = d, h = p), m !== null && dS(e, t, n, r, m, h, o, s), u = c < i.length ? i[c] : null, d = l < a.length ? a[l] : null;
		}
	}
	function dS(e, t, n, r, i, a, o, s) {
		if (!(t.type & 3)) return;
		let c = e.data, l = c[s + 1];
		pS((l & 1) == 1 ? fS(c, t, n, i, m9(l), o) : void 0) || (pS(a) || (l & 2) == 2 && (a = fS(c, null, n, i, s, o)), i4(r, o, hl(dd(), n), i, a));
	}
	function fS(e, t, n, r, i, a) {
		let o = t === null, s;
		for (; i > 0;) {
			let t = e[i], a = Array.isArray(t), c = a ? t[1] : t, l = c === null, u = n[i + 1];
			u === f0 && (u = l ? po : void 0);
			let d = l ? co(u, r) : c === r ? u : void 0;
			if (a && !pS(d) && (d = co(t, r)), pS(d) && (s = d, o)) return s;
			let f = e[i + 1];
			i = o ? f9(f) : m9(f);
		}
		if (t !== null) {
			let e = a ? t.residualClasses : t.residualStyles;
			e != null && (s = co(e, r));
		}
		return s;
	}
	function pS(e) {
		return e !== void 0;
	}
	function mS(e, t) {
		return !!(e.flags & (t ? 8 : 16));
	}
	function X(e, t = "") {
		let n = T(), r = fu(), i = e + gc, a = r.firstCreatePass ? _6(r, i, 1, t, null) : r.data[i], o = hS(r, n, a, t);
		n[i] = o, _d() && S2(r, n, o, a), hu(a, !1);
	}
	var hS = (e, t, n, r) => (vd(!0), function(e, t) {
		return e.createText(t);
	}(t[Es], r));
	function gS(e, t, n, r = "") {
		return cb(e, Cu(), n) ? t + aa(n) + r : f0;
	}
	function _S(e, t, n, r, i, a = "") {
		let o = lb(e, xu(), n, i);
		return wu(2), o ? t + aa(n) + r + aa(i) + a : f0;
	}
	function vS(e, t, n, r, i, a, o, s = "") {
		let c = function(e, t, n, r, i) {
			let a = lb(e, t, n, r);
			return cb(e, t + 2, i) || a;
		}(e, xu(), n, i, o);
		return wu(3), c ? t + aa(n) + r + aa(i) + a + aa(o) + s : f0;
	}
	function Z(e) {
		return Q("", e), Z;
	}
	function Q(e, t, n) {
		let r = T(), i = gS(r, e, t, n);
		return i !== f0 && xS(r, dd(), i), Q;
	}
	function yS(e, t, n, r, i) {
		let a = T(), o = _S(a, e, t, n, r, i);
		return o !== f0 && xS(a, dd(), o), yS;
	}
	function bS(e, t, n, r, i, a, o) {
		let s = T(), c = vS(s, e, t, n, r, i, a, o);
		return c !== f0 && xS(s, dd(), c), bS;
	}
	function xS(e, t, n) {
		let r = hl(t, e);
		(function(e, t, n) {
			e.setValue(t, n);
		})(e[Es], r, n);
	}
	function SS(e, t, n = "") {
		return gS(T(), e, t, n);
	}
	function CS(e, t, n) {
		let r = fu();
		r.firstCreatePass && wS(t, r.data, r.blueprint, tl(e), n);
	}
	function wS(e, t, n, r, i) {
		if (e = pi(e), Array.isArray(e)) for (let a = 0; a < e.length; a++) wS(e[a], t, n, r, i);
		else {
			let a = fu(), o = T(), s = pu(), c = To(e) ? e : pi(e.provide), l = ls(e), u = s.providerIndexes & 0xfffff, d = s.directiveStart, f = s.providerIndexes >> 20;
			if (To(e) || !e.multi) {
				let r = new am(l, i, yb, null), p = eC(c, t, i ? u : u + f, d);
				p === -1 ? (Tm(xm(s, o), a, c), TS(a, e, t.length), t.push(c), s.directiveStart++, s.directiveEnd++, i && (s.providerIndexes += 1048576), n.push(r), o.push(r)) : (n[p] = r, o[p] = r);
			} else {
				let p = eC(c, t, u + f, d), m = eC(c, t, u, u + f), h = p >= 0 && n[p], g = m >= 0 && n[m];
				if (i && !g || !i && !h) {
					Tm(xm(s, o), a, c);
					let u = function(e, t, n, r, i, a) {
						let o = new am(e, n, yb, null);
						return o.multi = [], o.index = t, o.componentProviders = 0, ES(o, i, r && !n), o;
					}(i ? nC : tC, n.length, i, r, l, e);
					!i && g && (n[m].providerFactory = u), TS(a, e, t.length, 0), t.push(c), s.directiveStart++, s.directiveEnd++, i && (s.providerIndexes += 1048576), n.push(u), o.push(u);
				} else {
					let t = ES(n[i ? m : p], l, !i && r);
					TS(a, e, p > -1 ? p : m, t);
				}
				!i && r && g && n[m].componentProviders++;
			}
		}
	}
	function TS(e, t, n, r) {
		let i = To(t), a = !!t.useClass;
		if (i || a) {
			let o = (a ? pi(t.useClass) : t).prototype.ngOnDestroy;
			if (o) {
				let a = e.destroyHooks ||= [];
				if (!i && t.multi) {
					let e = a.indexOf(n);
					e === -1 ? a.push(n, [r, o]) : a[e + 1].push(r, o);
				} else a.push(n, o);
			}
		}
	}
	function ES(e, t, n) {
		return n && e.componentProviders++, e.multi.push(t) - 1;
	}
	function eC(e, t, n, r) {
		for (let i = n; i < r; i++) if (t[i] === e) return i;
		return -1;
	}
	function tC(e, t, n, r, i) {
		return rC(this.multi, []);
	}
	function nC(e, t, n, r, i) {
		let a = this.multi, o;
		if (this.providerFactory) {
			let e = this.providerFactory.componentProviders, t = ah(r, r[C], this.providerFactory.index, i);
			o = t.slice(0, e), rC(a, o);
			for (let n = e; n < t.length; n++) o.push(t[n]);
		} else o = [], rC(a, o);
		return o;
	}
	function rC(e, t) {
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			t.push(r());
		}
		return t;
	}
	function iC(e, t) {
		return (n) => {
			n.providersResolver = (t, n) => CS(t, n ? n(e) : e, !1), t && (n.viewProvidersResolver = (e, n) => CS(e, n ? n(t) : t, !0));
		};
	}
	function aC(e, t, n) {
		return function(e, t, n, r, i, a) {
			let o = t + n;
			return cb(e, o, i) ? sb(e, o + 1, r(i)) : sC(e, o + 1);
		}(T(), bu(), e, t, n);
	}
	function oC(e, t, n, r) {
		return function(e, t, n, r, i, a, o) {
			let s = t + n;
			return lb(e, s, i, a) ? sb(e, s + 2, r(i, a)) : sC(e, s + 2);
		}(T(), bu(), e, t, n, r);
	}
	function sC(e, t) {
		let n = e[t];
		return n === f0 ? void 0 : n;
	}
	function cC(e, t) {
		return g6(e, t);
	}
	var lC = (() => {
		class e {
			applicationErrorHandler = S(xf);
			appRef = S(x5);
			taskService = S(tf);
			ngZone = S(sf);
			zonelessEnabled = S(op);
			tracing = S(ey, { optional: !0 });
			zoneIsDefined = typeof Zone < "u" && !!Zone.root.run;
			schedulerTickApplyArgs = [{ data: { __scheduler_tick__: !0 } }];
			subscriptions = new pt();
			innerNgZone = this.zoneIsDefined ? this.ngZone._inner ?? null : null;
			scheduleInRootZone = !this.zonelessEnabled && this.zoneIsDefined && (S(sp, { optional: !0 }) ?? !1);
			cancelScheduledCallback = null;
			useMicrotaskScheduler = !1;
			runningTick = !1;
			pendingRenderTaskId = null;
			constructor() {
				this.subscriptions.add(this.appRef.afterTick.subscribe(() => {
					let e = this.taskService.add();
					!this.runningTick && (this.cleanup(), !this.zonelessEnabled || this.appRef.includeAllTestViews) || this.switchToMicrotaskScheduler(), this.taskService.remove(e);
				})), this.subscriptions.add(this.ngZone.onUnstable.subscribe(() => {
					this.runningTick || this.cleanup();
				}));
			}
			switchToMicrotaskScheduler() {
				this.ngZone.runOutsideAngular(() => {
					let e = this.taskService.add();
					this.useMicrotaskScheduler = !0, queueMicrotask(() => {
						this.useMicrotaskScheduler = !1, this.taskService.remove(e);
					});
				});
			}
			notify(e) {
				if (!this.zonelessEnabled && e === 5) return;
				switch (e) {
					case 0:
					case 2:
						this.appRef.dirtyFlags |= 2;
						break;
					case 3:
					case 4:
					case 5:
					case 1:
						this.appRef.dirtyFlags |= 4;
						break;
					case 6:
						this.appRef.dirtyFlags |= 2;
						break;
					case 12:
						this.appRef.dirtyFlags |= 16;
						break;
					case 13:
						this.appRef.dirtyFlags |= 2;
						break;
					case 11: break;
					default: this.appRef.dirtyFlags |= 8;
				}
				if (this.appRef.dirtyFlags !== 0 && !this.appRef.destroyed && (this.appRef.tracingSnapshot = this.tracing?.snapshot(this.appRef.tracingSnapshot) ?? null), !this.shouldScheduleTick()) return;
				let t = this.useMicrotaskScheduler ? af : rf;
				this.pendingRenderTaskId = this.taskService.add(), this.cancelScheduledCallback = this.scheduleInRootZone ? Zone.root.run(() => t(() => this.tick())) : this.ngZone.runOutsideAngular(() => t(() => this.tick()));
			}
			shouldScheduleTick() {
				return !(this.appRef.destroyed || this.pendingRenderTaskId !== null || this.runningTick || this.appRef._runningTick || !this.zonelessEnabled && this.innerNgZone !== null && this.isInNgZone());
			}
			isInNgZone() {
				let e = Zone.current;
				for (; e;) {
					if (e === this.innerNgZone) return !0;
					e = e.parent;
				}
				return !1;
			}
			tick() {
				if (this.runningTick || this.appRef.destroyed) return;
				if (this.appRef.dirtyFlags === 0) {
					this.appRef.tracingSnapshot?.dispose(), this.appRef.tracingSnapshot = null, this.cleanup();
					return;
				}
				!this.zonelessEnabled && this.appRef.dirtyFlags & 7 && (this.appRef.dirtyFlags |= 1);
				let e = this.taskService.add();
				try {
					this.ngZone.run(() => {
						this.runningTick = !0, this.appRef._tick();
					}, void 0, this.schedulerTickApplyArgs);
				} catch (e) {
					this.applicationErrorHandler(e);
				} finally {
					this.taskService.remove(e), this.cleanup();
				}
			}
			ngOnDestroy() {
				this.subscriptions.unsubscribe(), this.cleanup();
			}
			cleanup() {
				if (this.runningTick = !1, this.cancelScheduledCallback?.(), this.cancelScheduledCallback = null, this.pendingRenderTaskId !== null) {
					let e = this.pendingRenderTaskId;
					this.pendingRenderTaskId = null, this.taskService.remove(e);
				}
			}
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵprov = ph({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})();
	function uC() {
		return [
			{
				provide: ap,
				useExisting: lC
			},
			{
				provide: sf,
				useClass: hf
			},
			{
				provide: op,
				useValue: !0
			}
		];
	}
	function dC(e, t) {
		return be(e, t?.equal);
	}
	var fC = (() => {
		class e {
			static __NG_ELEMENT_ID__ = pC;
		}
		return e;
	})();
	function pC(e) {
		return mC(pu(), T(), (e & 16) == 16);
	}
	function mC(e, t, n) {
		if (Ec(e) && !n) {
			let n = vl(e.index, t);
			return new d6(n, n);
		}
		return e.type & 175 ? new d6(t[rc], t) : null;
	}
	var hC = (() => {
		class e {
			zone = S(sf);
			changeDetectionScheduler = S(ap);
			applicationRef = S(x5);
			applicationErrorHandler = S(xf);
			_onMicrotaskEmptySubscription;
			initialize() {
				this._onMicrotaskEmptySubscription ||= this.zone.onMicrotaskEmpty.subscribe({ next: () => {
					this.changeDetectionScheduler.runningTick || this.applicationRef._runningTick || this.zone.run(() => {
						try {
							this.applicationRef.dirtyFlags |= 1, this.applicationRef._tick();
						} catch (e) {
							this.applicationErrorHandler(e);
						}
					});
				} });
			}
			ngOnDestroy() {
				this._onMicrotaskEmptySubscription?.unsubscribe();
			}
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵprov = ph({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), gC = new bi("", { factory: () => !1 });
	function _C({ ngZoneFactory: e, scheduleInRootZone: t }) {
		return e ??= () => new sf(h(m({}, vC()), { scheduleInRootZone: t })), [
			{
				provide: op,
				useValue: !1
			},
			{
				provide: sf,
				useFactory: e
			},
			{
				provide: mo,
				multi: !0,
				useFactory: () => {
					let e = S(hC, { optional: !0 });
					return () => e.initialize();
				}
			},
			{
				provide: mo,
				multi: !0,
				useFactory: () => {
					let e = S(yC);
					return () => {
						e.initialize();
					};
				}
			},
			{
				provide: sp,
				useValue: t ?? Ed
			}
		];
	}
	function vC(e) {
		return {
			enableLongStackTrace: !1,
			shouldCoalesceEventChangeDetection: e?.eventCoalescing ?? !1,
			shouldCoalesceRunChangeDetection: e?.runCoalescing ?? !1
		};
	}
	var yC = (() => {
		class e {
			subscription = new pt();
			initialized = !1;
			zone = S(sf);
			pendingTasks = S(tf);
			initialize() {
				if (this.initialized) return;
				this.initialized = !0;
				let e = null;
				this.zone.isStable || this.zone.hasPendingMacrotasks || this.zone.hasPendingMicrotasks || (e = this.pendingTasks.add()), this.zone.runOutsideAngular(() => {
					this.subscription.add(this.zone.onStable.subscribe(() => {
						sf.assertNotInAngularZone(), queueMicrotask(() => {
							e !== null && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (this.pendingTasks.remove(e), e = null);
						});
					}));
				}), this.subscription.add(this.zone.onUnstable.subscribe(() => {
					sf.assertInAngularZone(), e ??= this.pendingTasks.add();
				}));
			}
			ngOnDestroy() {
				this.subscription.unsubscribe();
			}
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵprov = ph({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), bC = new bi(""), xC = new bi("");
	function SC(e) {
		return !e.moduleRef;
	}
	function CC(e) {
		let t = SC(e) ? e.r3Injector : e.moduleRef.injector, n = t.get(sf);
		return n.run(() => {
			SC(e) ? e.r3Injector.resolveInjectorInitializers() : e.moduleRef.resolveInjectorInitializers();
			let r = t.get(xf), i;
			if (n.runOutsideAngular(() => {
				i = n.onError.subscribe({ next: r });
			}), SC(e)) {
				let n = () => t.destroy(), r = e.platformInjector.get(bC);
				r.add(n), t.onDestroy(() => {
					i.unsubscribe(), r.delete(n);
				});
			} else {
				let t = () => e.moduleRef.destroy(), n = e.platformInjector.get(bC);
				n.add(t), e.moduleRef.onDestroy(() => {
					C5(e.allPlatformModules, e.moduleRef), i.unsubscribe(), n.delete(t);
				});
			}
			let a = (e, n) => {
				if (!t.destroyed) {
					if (!t.get(xC, !0)) {
						n?.();
						return;
					}
					e();
				}
			};
			return TC(r, n, t, () => {
				let n = t.get(tf), r = n.add(), i = t.get(f5);
				if (SC(e)) {
					let o = t.get(x5);
					return i.runInitializers(), i.donePromise.then(() => (a(() => {
						e.rootComponent !== void 0 && o.bootstrap(e.rootComponent);
					}), o)).finally(() => {
						n.remove(r);
					});
				}
				return i.runInitializers(), i.donePromise.then(() => (a(() => wC?.(e.moduleRef, e.allPlatformModules), () => e.allPlatformModules.push(e.moduleRef)), e.moduleRef)).finally(() => {
					n.remove(r);
				});
			});
		});
	}
	var wC;
	function TC(e, t, n, r) {
		try {
			let i = r();
			return Cx(i) ? i.catch((r) => {
				throw n.destroyed || t.runOutsideAngular(() => e(r)), r;
			}) : i;
		} catch (r) {
			throw n.destroyed || t.runOutsideAngular(() => e(r)), r;
		}
	}
	var EC = null;
	function ew(e = [], t) {
		return xd.create({
			name: t,
			providers: [
				{
					provide: Eo,
					useValue: "platform"
				},
				{
					provide: bC,
					useValue: /* @__PURE__ */ new Set([() => EC = null])
				},
				...e
			]
		});
	}
	function tw(e = []) {
		if (EC) return EC;
		let t = ew(e);
		return EC = t, function(e) {
			Te = e;
		}((e) => {
			throw new oi(-600, "");
		}), function(e) {
			let t = e.get(ep, null);
			hs(e, () => {
				t?.forEach((e) => e());
			});
		}(t), t;
	}
	function nw(e) {
		let { rootComponent: t, appProviders: n, platformProviders: r, platformRef: i } = e;
		Sp(dp.BootstrapApplicationStart);
		try {
			let e = i?.injector ?? tw(r), a = new Ex({
				providers: [
					uC(),
					Sf,
					...n || []
				],
				parent: e,
				debugName: "",
				runEnvironmentInitializers: !1
			});
			if (i?.destroyed) {
				let e = a.injector.get(x5);
				return a.injector.destroy(), Promise.resolve(e);
			}
			return CC({
				r3Injector: a.injector,
				platformInjector: e,
				rootComponent: t
			});
		} catch (e) {
			return Promise.reject(e);
		} finally {
			Sp(dp.BootstrapApplicationEnd);
		}
	}
	function $(e) {
		return typeof e == "boolean" ? e : e != null && e !== "false";
	}
	function rw(e, t = NaN) {
		return !isNaN(parseFloat(e)) && !isNaN(Number(e)) ? Number(e) : t;
	}
	function iw(e, t) {
		let n = ta(e), r = t.elementInjector || rs(), i = new y8(n).create(r, t.projectableNodes, t.hostElement, t.environmentInjector, t.directives, t.bindings);
		return t.onError && (i.hostView._lView[hc] = t.onError), i;
	}
	function aw(e) {
		let t = ta(e);
		if (!t) return null;
		let n = new y8(t);
		return {
			get selector() {
				return n.selector;
			},
			get type() {
				return n.componentType;
			},
			get inputs() {
				return n.inputs;
			},
			get outputs() {
				return n.outputs;
			},
			get ngContentSelectors() {
				return n.ngContentSelectors;
			},
			get isStandalone() {
				return t.standalone;
			}
		};
	}
	function ow() {
		return !1;
	}
	var sw = null;
	function cw() {
		return sw;
	}
	function lw(e) {
		sw ??= e;
	}
	var uw = class {}, dw = (() => {
		class e {
			_viewContainerRef;
			_viewRef = null;
			ngTemplateOutletContext = null;
			ngTemplateOutlet = null;
			ngTemplateOutletInjector = null;
			injector = S(xd);
			constructor(e) {
				this._viewContainerRef = e;
			}
			ngOnChanges(e) {
				if (this._shouldRecreateView(e)) {
					let e = this._viewContainerRef;
					if (this._viewRef && e.remove(e.indexOf(this._viewRef)), !this.ngTemplateOutlet) {
						this._viewRef = null;
						return;
					}
					let t = this._createContextForwardProxy();
					this._viewRef = e.createEmbeddedView(this.ngTemplateOutlet, t, { injector: this._getInjector() });
				}
			}
			_getInjector() {
				return this.ngTemplateOutletInjector === "outlet" ? this.injector : this.ngTemplateOutletInjector ?? void 0;
			}
			_shouldRecreateView(e) {
				return !!e.ngTemplateOutlet || !!e.ngTemplateOutletInjector;
			}
			_createContextForwardProxy() {
				return new Proxy({}, {
					set: (e, t, n) => this.ngTemplateOutletContext ? Reflect.set(this.ngTemplateOutletContext, t, n) : !1,
					get: (e, t, n) => {
						if (this.ngTemplateOutletContext) return Reflect.get(this.ngTemplateOutletContext, t, n);
					}
				});
			}
			static ɵfac = function(t) {
				return new (t || e)(yb(E8));
			};
			static ɵdir = o5({
				type: e,
				selectors: [[
					"",
					"ngTemplateOutlet",
					""
				]],
				inputs: {
					ngTemplateOutletContext: "ngTemplateOutletContext",
					ngTemplateOutlet: "ngTemplateOutlet",
					ngTemplateOutletInjector: "ngTemplateOutletInjector"
				},
				features: [hp]
			});
		}
		return e;
	})(), fw = (() => {
		class e {
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵmod = r5({ type: e });
			static ɵinj = hi({});
		}
		return e;
	})();
	function pw(e, t) {
		t = encodeURIComponent(t);
		for (let n of e.split(";")) {
			let e = n.indexOf("="), [r, i] = e == -1 ? [n, ""] : [n.slice(0, e), n.slice(e + 1)];
			if (r.trim() !== t) continue;
			let a = i;
			try {
				a = decodeURIComponent(i);
			} catch {}
			return a.length > 1 && a[0] === "\"" && a[a.length - 1] === "\"" && (a = a.slice(1, -1)), a;
		}
		return null;
	}
	var mw = "browser";
	function hw(e) {
		return e === mw;
	}
	var gw = class {
		_doc;
		constructor(e) {
			this._doc = e;
		}
		manager;
	}, _w = (() => {
		class e extends gw {
			constructor(e) {
				super(e);
			}
			supports(e) {
				return !0;
			}
			addEventListener(e, t, n, r) {
				return e.addEventListener(t, n, r), () => this.removeEventListener(e, t, n, r);
			}
			removeEventListener(e, t, n, r) {
				return e.removeEventListener(t, n, r);
			}
			static ɵfac = function(t) {
				return new (t || e)(Sa(Sd));
			};
			static ɵprov = mi({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), vw = new bi(""), yw = (() => {
		class e {
			_zone;
			_plugins;
			_eventNameToPlugin = /* @__PURE__ */ new Map();
			constructor(e, t) {
				this._zone = t, e.forEach((e) => {
					e.manager = this;
				});
				let n = e.filter((e) => !(e instanceof _w));
				this._plugins = n.slice().reverse();
				let r = e.find((e) => e instanceof _w);
				r && this._plugins.push(r);
			}
			addEventListener(e, t, n, r) {
				return this._findPluginFor(t).addEventListener(e, t, n, r);
			}
			getZone() {
				return this._zone;
			}
			_findPluginFor(e) {
				let t = this._eventNameToPlugin.get(e);
				if (t) return t;
				if (!(t = this._plugins.find((t) => t.supports(e)))) throw new oi(-5101, !1);
				return this._eventNameToPlugin.set(e, t), t;
			}
			static ɵfac = function(t) {
				return new (t || e)(Sa(vw), Sa(sf));
			};
			static ɵprov = mi({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), bw = "ng-app-id";
	function xw(e) {
		for (let t of e) t.remove();
	}
	function Sw(e, t) {
		let n = t.createElement("style");
		return n.textContent = e, n;
	}
	function Cw(e, t, n, r) {
		let i = e.head?.querySelectorAll(`style[${bw}="${t}"],link[${bw}="${t}"]`);
		if (!i || i.length === 0) return !1;
		for (let e of i) e.removeAttribute(bw), e instanceof HTMLLinkElement ? r.set(e.href.slice(e.href.lastIndexOf("/") + 1), {
			usage: 0,
			elements: [e]
		}) : e.textContent && n.set(e.textContent, {
			usage: 0,
			elements: [e]
		});
		return !0;
	}
	function ww(e, t) {
		let n = t.createElement("link");
		return n.setAttribute("rel", "stylesheet"), n.setAttribute("href", e), n;
	}
	var Tw = (() => {
		class e {
			doc;
			appId;
			nonce;
			inline = /* @__PURE__ */ new Map();
			external = /* @__PURE__ */ new Map();
			hosts = /* @__PURE__ */ new Set();
			constructor(e, t, n, r = {}) {
				this.doc = e, this.appId = t, this.nonce = n, Cw(e, t, this.inline, this.external) && this.hosts.add(e.head);
			}
			addStyles(e, t) {
				for (let t of e) this.addUsage(t, this.inline, Sw);
				t?.forEach((e) => this.addUsage(e, this.external, ww));
			}
			removeStyles(e, t) {
				for (let t of e) this.removeUsage(t, this.inline);
				t?.forEach((e) => this.removeUsage(e, this.external));
			}
			addUsage(e, t, n) {
				let r = t.get(e);
				r ? r.usage++ : t.set(e, {
					usage: 1,
					elements: [...this.hosts].map((t) => this.addElement(t, n(e, this.doc)))
				});
			}
			removeUsage(e, t) {
				let n = t.get(e);
				n && (n.usage--, n.usage <= 0 && (xw(n.elements), t.delete(e)));
			}
			ngOnDestroy() {
				for (let [, { elements: e }] of [...this.inline, ...this.external]) xw(e);
				this.hosts.clear();
			}
			addHost(e) {
				if (!this.hosts.has(e)) {
					this.hosts.add(e);
					for (let [t, { elements: n }] of this.inline) n.push(this.addElement(e, Sw(t, this.doc)));
					for (let [t, { elements: n }] of this.external) n.push(this.addElement(e, ww(t, this.doc)));
				}
			}
			removeHost(e) {
				this.hosts.delete(e);
				for (let t of [...this.inline.values(), ...this.external.values()]) {
					let n = [];
					for (let r of t.elements) r.parentNode === e ? r.remove() : n.push(r);
					t.elements = n;
				}
			}
			addElement(e, t) {
				return this.nonce && t.setAttribute("nonce", this.nonce), e.appendChild(t);
			}
			static ɵfac = function(t) {
				return new (t || e)(Sa(Sd), Sa(Tf), Sa(np, 8), Sa(tp));
			};
			static ɵprov = mi({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), Ew = {
		svg: "http://www.w3.org/2000/svg",
		xhtml: "http://www.w3.org/1999/xhtml",
		xlink: "http://www.w3.org/1999/xlink",
		xml: "http://www.w3.org/XML/1998/namespace",
		xmlns: "http://www.w3.org/2000/xmlns/",
		math: "http://www.w3.org/1998/Math/MathML"
	}, eT = /%COMP%/g, tT = "%COMP%", nT = `_nghost-${tT}`, rT = `_ngcontent-${tT}`, iT = !0, aT = new bi("", { factory: () => iT }), oT = new bi("");
	function sT(e) {
		return rT.replace(eT, e);
	}
	function cT(e) {
		return nT.replace(eT, e);
	}
	function lT(e, t) {
		return t.map((t) => t.replace(eT, e));
	}
	var uT = (() => {
		class e {
			eventManager;
			sharedStylesHost;
			appId;
			removeStylesOnCompDestroy;
			doc;
			ngZone;
			nonce;
			tracingService;
			rendererByCompId = /* @__PURE__ */ new Map();
			defaultRenderer;
			cssVarNamespace;
			constructor(e, t, n, r, i, a, o = null, s = null, c = null) {
				this.eventManager = e, this.sharedStylesHost = t, this.appId = n, this.removeStylesOnCompDestroy = r, this.doc = i, this.ngZone = a, this.nonce = o, this.tracingService = s, this.cssVarNamespace = c ?? "", this.defaultRenderer = new dT(e, i, a, this.tracingService, this.cssVarNamespace);
			}
			createRenderer(e, t) {
				if (!e || !t) return this.defaultRenderer;
				let n = this.getOrCreateRenderer(e, t);
				return n instanceof hT ? n.applyToHost(e) : n instanceof mT && n.applyStyles(), n;
			}
			getOrCreateRenderer(e, t) {
				let n = this.rendererByCompId, r = n.get(t.id);
				if (!r) {
					let i = this.doc, a = this.ngZone, o = this.eventManager, s = this.sharedStylesHost, c = this.removeStylesOnCompDestroy, l = this.tracingService;
					switch (t.encapsulation) {
						case wg.Emulated:
							r = new hT(o, s, t, this.appId, c, i, a, l, this.cssVarNamespace);
							break;
						case wg.ShadowDom: return new pT(o, e, t, i, a, this.nonce, l, this.cssVarNamespace, s);
						case wg.ExperimentalIsolatedShadowDom: return new pT(o, e, t, i, a, this.nonce, l, this.cssVarNamespace);
						default: r = new mT(o, s, t, c, i, a, l, this.cssVarNamespace);
					}
					n.set(t.id, r);
				}
				return r;
			}
			ngOnDestroy() {
				this.rendererByCompId.clear();
			}
			componentReplaced(e) {
				this.rendererByCompId.delete(e);
			}
			static ɵfac = function(t) {
				return new (t || e)(Sa(yw), Sa(_b), Sa(Tf), Sa(aT), Sa(Sd), Sa(sf), Sa(np), Sa(ey, 8), Sa(oT, 8));
			};
			static ɵprov = mi({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), dT = class {
		eventManager;
		doc;
		ngZone;
		tracingService;
		cssVarNamespace;
		data = Object.create(null);
		throwOnSyntheticProps = !0;
		constructor(e, t, n, r, i = "") {
			this.eventManager = e, this.doc = t, this.ngZone = n, this.tracingService = r, this.cssVarNamespace = i;
		}
		destroy() {}
		destroyNode = null;
		createElement(e, t) {
			return t ? this.doc.createElementNS(Ew[t] || t, e) : this.doc.createElement(e);
		}
		createComment(e) {
			return this.doc.createComment(e);
		}
		createText(e) {
			return this.doc.createTextNode(e);
		}
		appendChild(e, t) {
			(fT(e) ? e.content : e).appendChild(t);
		}
		insertBefore(e, t, n) {
			if (e) {
				let r = fT(e) ? e.content : e;
				try {
					r.insertBefore(t, n);
				} catch (e) {
					throw n != null && n.parentNode !== r ? new oi(-5106, !1) : e;
				}
			}
		}
		removeChild(e, t) {
			t.remove();
		}
		selectRootElement(e, t) {
			let n = typeof e == "string" ? this.doc.querySelector(e) : e;
			if (!n) throw new oi(-5104, !1);
			return t || (n.textContent = ""), n;
		}
		parentNode(e) {
			return e.parentNode;
		}
		nextSibling(e) {
			return e.nextSibling;
		}
		setAttribute(e, t, n, r) {
			if (r) {
				t = r + ":" + t;
				let i = Ew[r];
				i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n);
			} else e.setAttribute(t, n);
		}
		removeAttribute(e, t, n) {
			if (n) {
				let r = Ew[n];
				r ? e.removeAttributeNS(r, t) : e.removeAttribute(`${n}:${t}`);
			} else e.removeAttribute(t);
		}
		addClass(e, t) {
			e.classList.add(t);
		}
		removeClass(e, t) {
			e.classList.remove(t);
		}
		setStyle(e, t, n, r) {
			let i = t.startsWith("--");
			i && (t = t.replace("%NS%", this.cssVarNamespace)), i || r & (p0.DashCase | p0.Important) ? e.style.setProperty(t, n, r & p0.Important ? "important" : "") : e.style[t] = n;
		}
		removeStyle(e, t, n) {
			let r = t.startsWith("--");
			r && (t = t.replace("%NS%", this.cssVarNamespace)), r || n & p0.DashCase ? e.style.removeProperty(t) : e.style[t] = "";
		}
		setProperty(e, t, n) {
			e != null && (e[t] = n);
		}
		setValue(e, t) {
			e.nodeValue = t;
		}
		listen(e, t, n, r) {
			if (typeof e == "string" && !(e = cw().getGlobalEventTarget(this.doc, e))) throw new oi(-5102, !1);
			let i = this.decoratePreventDefault(n);
			return this.tracingService?.wrapEventListener && (i = this.tracingService.wrapEventListener(e, t, i)), this.eventManager.addEventListener(e, t, i, r);
		}
		decoratePreventDefault(e) {
			return (t) => {
				if (t === "__ngUnwrap__") return e;
				e(t) === !1 && t.preventDefault();
			};
		}
	};
	function fT(e) {
		return e.tagName === "TEMPLATE" && e.content !== void 0;
	}
	var pT = class extends dT {
		hostEl;
		sharedStylesHost;
		shadowRoot;
		constructor(e, t, n, r, i, a, o, s, c) {
			super(e, r, i, o, s), this.hostEl = t, this.sharedStylesHost = c, this.shadowRoot = t.attachShadow({ mode: "open" }), this.sharedStylesHost && this.sharedStylesHost.addHost(this.shadowRoot);
			let l = n.styles;
			l = lT(n.id, l).map((e) => e.replace(/%NS%/g, s));
			for (let e of l) {
				let t = document.createElement("style");
				a && t.setAttribute("nonce", a), t.textContent = e, this.shadowRoot.appendChild(t);
			}
			let u = n.getExternalStyles?.();
			if (u) for (let e of u) {
				let t = ww(e, r);
				a && t.setAttribute("nonce", a), this.shadowRoot.appendChild(t);
			}
		}
		nodeOrShadowRoot(e) {
			return e === this.hostEl ? this.shadowRoot : e;
		}
		appendChild(e, t) {
			return super.appendChild(this.nodeOrShadowRoot(e), t);
		}
		insertBefore(e, t, n) {
			return super.insertBefore(this.nodeOrShadowRoot(e), t, n);
		}
		removeChild(e, t) {
			return super.removeChild(null, t);
		}
		parentNode(e) {
			return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)));
		}
		destroy() {
			this.sharedStylesHost && this.sharedStylesHost.removeHost(this.shadowRoot);
		}
	}, mT = class extends dT {
		sharedStylesHost;
		removeStylesOnCompDestroy;
		styles;
		styleUrls;
		constructor(e, t, n, r, i, a, o, s, c) {
			super(e, i, a, o, s), this.sharedStylesHost = t, this.removeStylesOnCompDestroy = r;
			let l = n.styles, u = c ? lT(c, l) : l;
			this.styles = u.map((e) => e.replace(/%NS%/g, s)), this.styleUrls = n.getExternalStyles?.(c);
		}
		applyStyles() {
			this.sharedStylesHost.addStyles(this.styles, this.styleUrls);
		}
		destroy() {
			this.removeStylesOnCompDestroy && T0.size === 0 && this.sharedStylesHost.removeStyles(this.styles, this.styleUrls);
		}
	}, hT = class extends mT {
		contentAttr;
		hostAttr;
		constructor(e, t, n, r, i, a, o, s, c) {
			let l = r + "-" + n.id;
			super(e, t, n, i, a, o, s, c, l), this.contentAttr = sT(l), this.hostAttr = cT(l);
		}
		applyToHost(e) {
			this.applyStyles(), this.setAttribute(e, this.hostAttr, "");
		}
		createElement(e, t) {
			let n = super.createElement(e, t);
			return super.setAttribute(n, this.contentAttr, ""), n;
		}
	}, gT = class e extends uw {
		supportsDOMEvents = !0;
		static makeCurrent() {
			lw(new e());
		}
		onAndCancel(e, t, n, r) {
			return e.addEventListener(t, n, r), () => {
				e.removeEventListener(t, n, r);
			};
		}
		dispatchEvent(e, t) {
			e.dispatchEvent(t);
		}
		remove(e) {
			e.remove();
		}
		createElement(e, t) {
			return (t ||= this.getDefaultDocument()).createElement(e);
		}
		createHtmlDocument() {
			return document.implementation.createHTMLDocument("fakeTitle");
		}
		getDefaultDocument() {
			return document;
		}
		isElementNode(e) {
			return e.nodeType === Node.ELEMENT_NODE;
		}
		isShadowRoot(e) {
			return e instanceof DocumentFragment;
		}
		getGlobalEventTarget(e, t) {
			return t === "window" ? window : t === "document" ? e : t === "body" ? e.body : null;
		}
		getBaseHref(e) {
			let t = vT();
			return t == null ? null : yT(t);
		}
		resetBaseElement() {
			_T = null;
		}
		getUserAgent() {
			return window.navigator.userAgent;
		}
		getCookie(e) {
			return pw(document.cookie, e);
		}
	}, _T = null;
	function vT() {
		return (_T ||= document.head.querySelector("base")) ? _T.getAttribute("href") : null;
	}
	function yT(e) {
		return new URL(e, document.baseURI).pathname;
	}
	var bT = [
		"alt",
		"control",
		"meta",
		"shift"
	], xT = {
		"\b": "Backspace",
		"	": "Tab",
		"": "Delete",
		"\x1B": "Escape",
		Del: "Delete",
		Esc: "Escape",
		Left: "ArrowLeft",
		Right: "ArrowRight",
		Up: "ArrowUp",
		Down: "ArrowDown",
		Menu: "ContextMenu",
		Scroll: "ScrollLock",
		Win: "OS"
	}, ST = {
		alt: (e) => e.altKey,
		control: (e) => e.ctrlKey,
		meta: (e) => e.metaKey,
		shift: (e) => e.shiftKey
	}, CT = (() => {
		class e extends gw {
			constructor(e) {
				super(e);
			}
			supports(t) {
				return e.parseEventName(t) != null;
			}
			addEventListener(t, n, r, i) {
				let a = e.parseEventName(n), o = e.eventCallback(a.fullKey, r, this.manager.getZone());
				return this.manager.getZone().runOutsideAngular(() => cw().onAndCancel(t, a.domEventName, o, i));
			}
			static parseEventName(t) {
				let n = t.toLowerCase().split("."), r = n.shift();
				if (n.length === 0 || r !== "keydown" && r !== "keyup") return null;
				let i = e._normalizeKey(n.pop()), a = "", o = n.indexOf("code");
				if (o > -1 && (n.splice(o, 1), a = "code."), bT.forEach((e) => {
					let t = n.indexOf(e);
					t > -1 && (n.splice(t, 1), a += e + ".");
				}), a += i, n.length != 0 || i.length === 0) return null;
				let s = {};
				return s.domEventName = r, s.fullKey = a, s;
			}
			static matchEventFullKeyCode(e, t) {
				let n = xT[e.key] || e.key, r = "";
				return t.indexOf("code.") > -1 && (n = e.code, r = "code."), n == null || !n ? !1 : ((n = n.toLowerCase()) === " " ? n = "space" : n === "." && (n = "dot"), bT.forEach((t) => {
					t !== n && (0, ST[t])(e) && (r += t + ".");
				}), (r += n) === t);
			}
			static eventCallback(t, n, r) {
				return (i) => {
					e.matchEventFullKeyCode(i, t) && r.runGuarded(() => n(i));
				};
			}
			static _normalizeKey(e) {
				return e === "esc" ? "escape" : e;
			}
			static ɵfac = function(t) {
				return new (t || e)(Sa(Sd));
			};
			static ɵprov = mi({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})();
	function wT(e, t) {
		return {
			platformRef: t?.platformRef,
			appProviders: [...ET, ...e?.providers ?? []],
			platformProviders: TT
		};
	}
	var TT = [
		{
			provide: tp,
			useValue: mw
		},
		{
			provide: ep,
			useValue: function() {
				gT.makeCurrent();
			},
			multi: !0
		},
		{
			provide: Sd,
			useFactory: function() {
				return function(e) {
					ug = e;
				}(document), document;
			}
		}
	], ET = [
		{
			provide: Eo,
			useValue: "root"
		},
		{
			provide: vf,
			useFactory: function() {
				return new vf();
			}
		},
		{
			provide: vw,
			useClass: _w,
			multi: !0
		},
		{
			provide: vw,
			useClass: CT,
			multi: !0
		},
		uT,
		{
			provide: _b,
			useClass: Tw
		},
		{
			provide: Tw,
			useExisting: _b
		},
		yw,
		{
			provide: eb,
			useExisting: uT
		},
		[]
	], eE = class e {
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-root"]],
				decls: 5,
				vars: 0,
				consts: [
					[1, "shell"],
					[1, "title"],
					[1, "subtitle"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "div", 0)(1, "h1", 1), X(2, "DGUV Angular Elements"), V(), B(3, "p", 2), X(4, "Component demos moved to Storybook."), V()());
				},
				dependencies: [fw],
				styles: [".shell[_ngcontent-%COMP%]{height:100dvh;display:flex;align-items:center;justify-content:center;padding:2rem;text-align:center}.title[_ngcontent-%COMP%]{margin:0;font-size:2rem}.subtitle[_ngcontent-%COMP%]{margin:.75rem 0 0}"],
				changeDetection: 1
			});
		}
	}, tE = { schedule(e, t) {
		let n = setTimeout(e, t);
		return () => clearTimeout(n);
	} }, nE;
	function rE(e, t) {
		if (!nE) {
			let e = Element.prototype;
			nE = e.matches || e.matchesSelector || e.mozMatchesSelector || e.msMatchesSelector || e.oMatchesSelector || e.webkitMatchesSelector;
		}
		return e.nodeType === Node.ELEMENT_NODE && nE.call(e, t);
	}
	function iE(e, t) {
		let n = e.childNodes, r = t.map(() => []), i = -1;
		t.some((e, t) => e === "*" && (i = t, !0));
		for (let e = 0, a = n.length; e < a; ++e) {
			let a = n[e], o = aE(a, t, i);
			o !== -1 && r[o].push(a);
		}
		return r;
	}
	function aE(e, t, n) {
		let r = n;
		return e && e.nodeType === Node.ELEMENT_NODE && t.some((t, n) => t !== "*" && rE(e, t) ? (r = n, !0) : !1), r;
	}
	var oE = 10, sE = class {
		component;
		componentMirror;
		inputMap = /* @__PURE__ */ new Map();
		constructor(e) {
			this.component = e, this.componentMirror = aw(e);
			for (let e of this.componentMirror.inputs) this.inputMap.set(e.propName, e.templateName);
		}
		create(e) {
			return new cE(this.component, e, this.inputMap);
		}
	}, cE = class {
		component;
		injector;
		inputMap;
		eventEmitters = new Cn(1);
		events = this.eventEmitters.pipe(ii((e) => ri(...e)));
		componentRef = null;
		scheduledDestroyFn = null;
		initialInputValues = /* @__PURE__ */ new Map();
		ngZone;
		elementZone;
		appRef;
		cdScheduler;
		constructor(e, t, n) {
			this.component = e, this.injector = t, this.inputMap = n, this.ngZone = this.injector.get(sf), this.appRef = this.injector.get(x5), this.cdScheduler = t.get(ap), this.elementZone = typeof Zone > "u" ? null : this.ngZone.run(() => Zone.current);
		}
		connect(e) {
			this.runInZone(() => {
				this.scheduledDestroyFn === null ? this.componentRef === null && this.initializeComponent(e) : (this.scheduledDestroyFn(), this.scheduledDestroyFn = null);
			});
		}
		disconnect() {
			this.runInZone(() => {
				this.componentRef === null || this.scheduledDestroyFn !== null || (this.scheduledDestroyFn = tE.schedule(() => {
					this.componentRef !== null && (this.componentRef.destroy(), this.componentRef = null);
				}, oE));
			});
		}
		getInputValue(e) {
			return this.runInZone(() => this.componentRef === null ? this.initialInputValues.get(e) : this.componentRef.instance[e]);
		}
		setInputValue(e, t) {
			this.componentRef === null ? this.initialInputValues.set(e, t) : this.runInZone(() => {
				this.componentRef.setInput(this.inputMap.get(e) ?? e, t), f6(this.componentRef.hostView) && (p6(this.componentRef.changeDetectorRef), this.cdScheduler.notify(6));
			});
		}
		initializeComponent(e) {
			let t = xd.create({
				providers: [],
				parent: this.injector
			}), n = iE(e, aw(this.component).ngContentSelectors);
			this.componentRef = iw(this.component, {
				environmentInjector: this.injector,
				elementInjector: t,
				hostElement: e,
				projectableNodes: n
			}), this.initializeInputs(), this.initializeOutputs(this.componentRef), this.appRef.attachView(this.componentRef.hostView), this.componentRef.hostView.detectChanges();
		}
		initializeInputs() {
			for (let [e, t] of this.initialInputValues) this.setInputValue(e, t);
			this.initialInputValues.clear();
		}
		initializeOutputs(e) {
			let t = aw(this.component).outputs.map(({ propName: t, templateName: n }) => {
				let r = e.instance[t];
				return new fn((e) => {
					let t = r.subscribe((t) => e.next({
						name: n,
						value: t
					}));
					return () => t.unsubscribe();
				});
			});
			this.eventEmitters.next(t);
		}
		runInZone(e) {
			return this.elementZone && Zone.current !== this.elementZone ? this.ngZone.run(e) : e();
		}
	}, lE = class extends HTMLElement {
		ngElementEventsSubscription = null;
	};
	function uE(e, t) {
		let n = function(e, t) {
			return aw(e).inputs;
		}(e), r = t.strategyFactory || new sE(e), i = function(e) {
			let t = {};
			return e.forEach(({ propName: e, templateName: n, transform: r }) => {
				t[n.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)] = [e, r];
			}), t;
		}(n);
		class a extends lE {
			injector;
			static observedAttributes = Object.keys(i);
			get ngElementStrategy() {
				if (!this._ngElementStrategy) {
					let e = this._ngElementStrategy = r.create(this.injector || t.injector);
					n.forEach(({ propName: t, transform: n }) => {
						if (!Object.hasOwn(this, t)) return;
						let r = this[t];
						delete this[t], e.setInputValue(t, r, n);
					});
				}
				return this._ngElementStrategy;
			}
			_ngElementStrategy;
			constructor(e) {
				super(), this.injector = e;
			}
			attributeChangedCallback(e, t, n, r) {
				let [a, o] = i[e];
				this.ngElementStrategy.setInputValue(a, n, o);
			}
			connectedCallback() {
				let e = !1;
				this.ngElementStrategy.events && (this.subscribeToEvents(), e = !0), this.ngElementStrategy.connect(this), e || this.subscribeToEvents();
			}
			disconnectedCallback() {
				this._ngElementStrategy && this._ngElementStrategy.disconnect(), this.ngElementEventsSubscription &&= (this.ngElementEventsSubscription.unsubscribe(), null);
			}
			subscribeToEvents() {
				this.ngElementEventsSubscription = this.ngElementStrategy.events.subscribe((e) => {
					let t = new CustomEvent(e.name, { detail: e.value });
					this.dispatchEvent(t);
				});
			}
		}
		return n.forEach(({ propName: e, transform: t, isSignal: n }) => {
			Object.defineProperty(a.prototype, e, {
				get() {
					let t = this.ngElementStrategy.getInputValue(e);
					return n && typeof t == "function" && t[y] !== void 0 ? t() : t;
				},
				set(n) {
					this.ngElementStrategy.setInputValue(e, n, t);
				},
				configurable: !0,
				enumerable: !0
			});
		}), a;
	}
	var dE = ["*"], fE = class e {
		constructor() {
			this.hostClass = "accordion";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-accordion"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 2 && Y(t.hostClass);
				},
				ngContentSelectors: dE,
				decls: 1,
				vars: 0,
				template: function(e, t) {
					e & 1 && (i9(), a9(0));
				},
				styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column;width:100%}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	}, pE = ["*"];
	function mE(e, t) {
		e & 1 && H(0, "i", 2);
	}
	function hE(e, t) {
		e & 1 && H(0, "i", 2);
	}
	var gE = class e {
		constructor() {
			this.title = "", this.open = !1, this.iconPosition = "trailing", this.surface = "default", this.openChange = new O();
		}
		get itemClass() {
			return this.surface === "default" ? "accordion-item" : `accordion-item bg-${this.surface}`;
		}
		onToggle(e) {
			this.open = e.target.open, this.openChange.emit(this.open);
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-accordion-item"]],
				inputs: {
					title: "title",
					open: [
						2,
						"open",
						"open",
						$
					],
					iconPosition: "iconPosition",
					surface: "surface"
				},
				outputs: { openChange: "openChange" },
				ngContentSelectors: pE,
				decls: 8,
				vars: 6,
				consts: [
					[
						3,
						"toggle",
						"open"
					],
					[1, "accordion-header"],
					[
						"aria-hidden",
						"true",
						1,
						"accordion-icon",
						"ph-bold",
						"ph-caret-down"
					],
					[1, "accordion-title"],
					[1, "accordion-panel"]
				],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "details", 0), K("toggle", function(e) {
						return t.onToggle(e);
					}), B(1, "summary", 1), M(2, mE, 1, 0, "i", 2), B(3, "span", 3), X(4), V(), M(5, hE, 1, 0, "i", 2), V(), B(6, "div", 4), a9(7), V()()), e & 2 && (Y(t.itemClass), W("open", t.open), k(2), N(t.iconPosition === "leading" ? 2 : -1), k(2), Z(t.title), k(), N(t.iconPosition === "leading" ? -1 : 5));
				},
				styles: ["[_nghost-%COMP%]{display:block}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	};
	function _E(e, t) {
		e & 1 && H(0, "i", 4), e & 2 && Y("ph ph-" + q().leadingIcon + " action-card-leading-icon");
	}
	function vE(e, t) {
		if (e & 1 && (B(0, "span", 3), X(1), V()), e & 2) {
			let e = q();
			k(), Z(e.subline);
		}
	}
	function yE(e, t) {
		e & 1 && H(0, "i", 4), e & 2 && Y("ph ph-" + q().trailingIcon + " action-card-trailing-icon");
	}
	var bE = class e {
		constructor() {
			this.type = "contrasting", this.title = "", this.subline = "", this.href = "#", this.leadingIcon = "", this.trailingIcon = "", this.disabled = !1;
		}
		get cardClasses() {
			let e = ["action-card"];
			return this.type !== "contrasting" && e.push(this.type), this.disabled && e.push("disabled"), e.join(" ");
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-action-card"]],
				inputs: {
					type: "type",
					title: "title",
					subline: "subline",
					href: "href",
					leadingIcon: "leadingIcon",
					trailingIcon: "trailingIcon",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					]
				},
				decls: 7,
				vars: 8,
				consts: [
					[
						"aria-hidden",
						"true",
						3,
						"class"
					],
					[1, "action-card-text"],
					[1, "action-card-title"],
					[1, "action-card-subline"],
					["aria-hidden", "true"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "a"), M(1, _E, 1, 2, "i", 0), B(2, "span", 1)(3, "span", 2), X(4), V(), M(5, vE, 2, 1, "span", 3), V(), M(6, yE, 1, 2, "i", 0), V()), e & 2 && (Y(t.cardClasses), j("href", t.disabled ? null : t.href, v1)("aria-disabled", t.disabled ? "true" : null), k(), N(t.leadingIcon ? 1 : -1), k(3), Z(t.title), k(), N(t.subline ? 5 : -1), k(), N(t.trailingIcon ? 6 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block;height:100%}"],
				changeDetection: 1
			});
		}
	}, xE = class e {
		constructor() {
			this.href = "#", this.logoSrc = "", this.label = "";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-uk-button"]],
				inputs: {
					href: "href",
					logoSrc: "logoSrc",
					label: "label"
				},
				decls: 3,
				vars: 3,
				consts: [
					[1, "uk-button"],
					[
						1,
						"uk-button-logo",
						3,
						"src",
						"alt"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-right",
						"uk-button-icon"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "a", 0), H(1, "img", 1)(2, "i", 2), V()), e & 2 && (j("href", t.href, v1), k(), W("src", t.logoSrc)("alt", t.label));
				},
				styles: ["[_nghost-%COMP%]{display:block;height:100%}"]
			});
		}
	}, SE = ["*"], CE = class e {
		constructor() {
			this.label = "", this.type = "button", this.disabled = !1, this.iconSize = "";
		}
		get iconSizeStyle() {
			let e = `${this.iconSize}`.trim();
			return e ? /^\d+(\.\d+)?$/.test(e) ? `${e}px` : e : null;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-interactive-icon"]],
				inputs: {
					label: "label",
					type: "type",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					iconSize: "iconSize"
				},
				ngContentSelectors: SE,
				decls: 2,
				vars: 5,
				consts: [[
					1,
					"interactive-icon",
					3,
					"type",
					"disabled"
				]],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "button", 0), a9(1), V()), e & 2 && (T9("--%NS%icon-interactive-icon-size", t.iconSizeStyle), W("type", t.type)("disabled", t.disabled), j("aria-label", t.label || null));
				},
				styles: ["[_nghost-%COMP%]{display:inline-flex}"],
				changeDetection: 1
			});
		}
	}, wE = ["*"];
	function TE(e, t) {
		if (e & 1 && (L(0, "p", 2), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.headline);
		}
	}
	function EE(e, t) {
		if (e & 1 && (L(0, "p", 3), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.text);
		}
	}
	function eD(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-interactive-icon", 5), G("click", function() {
				return E(e), D(q().onClose());
			}), z(1, "i", 6), R();
		}
		e & 2 && I("label", q().closeLabel);
	}
	var tD = {
		success: "color-uv-green",
		danger: "color-uv-red",
		info: "color-uv-teal",
		warning: "color-uv-orange",
		neutral: "color-neutral"
	}, nD = {
		success: "ph-check-circle",
		danger: "ph-x-square",
		info: "ph-info",
		warning: "ph-warning",
		neutral: "ph-cloud-slash"
	}, rD = class e {
		constructor() {
			this.intent = "info", this.headline = "", this.text = "", this.dismissible = !1, this.borderless = !1, this.elevated = !1, this.closeLabel = "Alert schließen", this.close = new O(), this.role = "alert";
		}
		get hostClasses() {
			let e = [
				"alert",
				"bg-highlight",
				tD[this.intent]
			];
			return this.borderless && e.push("borderless"), this.elevated && e.push("elevated"), e.join(" ");
		}
		get resolvedIcon() {
			return nD[this.intent];
		}
		onClose() {
			this.close.emit();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-alert"]],
				hostVars: 3,
				hostBindings: function(e, t) {
					e & 2 && (j("role", t.role), Y(t.hostClasses));
				},
				inputs: {
					intent: "intent",
					headline: "headline",
					text: "text",
					dismissible: [
						2,
						"dismissible",
						"dismissible",
						$
					],
					borderless: [
						2,
						"borderless",
						"borderless",
						$
					],
					elevated: [
						2,
						"elevated",
						"elevated",
						$
					],
					closeLabel: "closeLabel"
				},
				outputs: { close: "close" },
				ngContentSelectors: wE,
				decls: 6,
				vars: 6,
				consts: [
					["aria-hidden", "true"],
					[1, "alert-body"],
					[1, "alert-headline"],
					[1, "alert-text"],
					[
						"iconSize",
						"var(--ref-size-16)",
						1,
						"alert-close",
						"small",
						3,
						"label"
					],
					[
						"iconSize",
						"var(--ref-size-16)",
						1,
						"alert-close",
						"small",
						3,
						"click",
						"label"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph-bold",
						"ph-x"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(), z(0, "i", 0), L(1, "div", 1), M(2, TE, 2, 1, "p", 2), M(3, EE, 2, 1, "p", 3), a9(4), R(), M(5, eD, 2, 1, "dguv-interactive-icon", 4)), e & 2 && (Y(SS("alert-icon ph-fill ", t.resolvedIcon)), k(2), N(t.headline ? 2 : -1), k(), N(t.text ? 3 : -1), k(2), N(t.dismissible ? 5 : -1));
				},
				dependencies: [fw, CE],
				styles: ["[_nghost-%COMP%]{display:flex}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	}, iD = new bi(""), aD = new bi("");
	function oD(e, t) {
		if (e & 1 && (B(0, "label", 0), X(1), V()), e & 2) {
			let e = q();
			j("for", e.inputId), k(), Z(e.label);
		}
	}
	function sD(e, t) {
		e & 1 && H(0, "i", 5), e & 2 && Y("ph ph-" + q().icon);
	}
	function cD(e, t) {
		e & 1 && (md(), B(0, "svg", 4), H(1, "path", 6), V());
	}
	function lD(e, t) {
		e & 1 && X(0), e & 2 && Q(" ", q().label, " ");
	}
	var uD = class e {
		constructor() {
			this.cdr = S(fC), this.variant = "button-side", this.placeholder = "Suchbegriff eingeben", this.label = "Suchen", this.value = "", this.disabled = !1, this.formDisabled = !1, this.inputId = "dguv-search-input", this.ariaExpanded = null, this.valueChange = new O(), this.search = new O(), this.role = "search", this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		get hostClasses() {
			let e = ["search"];
			return this.isInset && e.push("inset"), e.join(" ");
		}
		get isInset() {
			return this.variant === "button-inset" || this.variant === "button-inset-text";
		}
		get iconOnly() {
			return this.variant !== "button-side";
		}
		get buttonClasses() {
			let e = ["btn"];
			return this.iconOnly ? e.push("icon-only") : e.push("icon-left"), this.variant === "button-inset-text" && e.push("btn-text"), e.join(" ");
		}
		onInput(e) {
			let t = e.target;
			this.value = t.value, this.valueChange.emit(this.value), this.onChange(this.value);
		}
		submit() {
			this.search.emit(this.value);
		}
		onNativeSearch(e) {
			e.stopPropagation();
		}
		writeValue(e) {
			this.value = e ?? "", this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-search"]],
				hostVars: 3,
				hostBindings: function(e, t) {
					e & 2 && (j("role", t.role), Y(t.hostClasses));
				},
				inputs: {
					variant: "variant",
					placeholder: "placeholder",
					label: "label",
					value: "value",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					inputId: "inputId",
					icon: "icon",
					inputRole: "inputRole",
					ariaAutocomplete: "ariaAutocomplete",
					ariaExpanded: "ariaExpanded",
					ariaControls: "ariaControls"
				},
				outputs: {
					valueChange: "valueChange",
					search: "search"
				},
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 6,
				vars: 15,
				consts: [
					[1, "sr-only"],
					[
						"type",
						"search",
						"name",
						"q",
						1,
						"search-input",
						3,
						"input",
						"blur",
						"keydown.enter",
						"search",
						"id",
						"value",
						"placeholder",
						"disabled"
					],
					[
						"type",
						"submit",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						3,
						"class"
					],
					[
						"xmlns",
						"http://www.w3.org/2000/svg",
						"aria-hidden",
						"true",
						"focusable",
						"false",
						"width",
						"24",
						"height",
						"24",
						"viewBox",
						"0 0 24 24"
					],
					["aria-hidden", "true"],
					["d", "M21.7959 20.2041L17.3437 15.75C18.6787 14.0104 19.3019 11.8282 19.087 9.64606C18.8722 7.46389 17.8353 5.44515 16.1867 3.99936C14.5382 2.55356 12.4014 1.78898 10.2098 1.8607C8.01829 1.93243 5.93607 2.83509 4.38558 4.38558C2.83509 5.93607 1.93243 8.01829 1.8607 10.2098C1.78898 12.4014 2.55356 14.5382 3.99936 16.1867C5.44515 17.8353 7.46389 18.8722 9.64606 19.087C11.8282 19.3019 14.0104 18.6787 15.75 17.3437L20.2059 21.8006C20.3106 21.9053 20.4348 21.9883 20.5715 22.0449C20.7083 22.1015 20.8548 22.1307 21.0028 22.1307C21.1508 22.1307 21.2973 22.1015 21.4341 22.0449C21.5708 21.9883 21.695 21.9053 21.7997 21.8006C21.9043 21.696 21.9873 21.5717 22.044 21.435C22.1006 21.2983 22.1298 21.1517 22.1298 21.0037C22.1298 20.8557 22.1006 20.7092 22.044 20.5725C21.9873 20.4357 21.9043 20.3115 21.7997 20.2069L21.7959 20.2041ZM4.12499 10.5C4.12499 9.23914 4.49888 8.0066 5.19938 6.95823C5.89987 5.90987 6.89551 5.09277 8.06039 4.61026C9.22527 4.12775 10.5071 4.00151 11.7437 4.24749C12.9803 4.49347 14.1162 5.10063 15.0078 5.99219C15.8994 6.88375 16.5065 8.01966 16.7525 9.25629C16.9985 10.4929 16.8722 11.7747 16.3897 12.9396C15.9072 14.1045 15.0901 15.1001 14.0418 15.8006C12.9934 16.5011 11.7608 16.875 10.5 16.875C8.80977 16.8733 7.18927 16.201 5.99411 15.0059C4.79894 13.8107 4.12673 12.1902 4.12499 10.5Z"]
				],
				template: function(e, t) {
					e & 1 && (M(0, oD, 2, 2, "label", 0), B(1, "input", 1), K("input", function(e) {
						return t.onInput(e);
					})("blur", function() {
						return t.onTouched();
					})("keydown.enter", function() {
						return t.submit();
					})("search", function(e) {
						return t.onNativeSearch(e);
					}), V(), B(2, "button", 2), K("click", function() {
						return t.submit();
					}), M(3, sD, 1, 2, "i", 3)(4, cD, 2, 0, "svg", 4), M(5, lD, 1, 1), V()), e & 2 && (N(t.label ? 0 : -1), k(), W("id", t.inputId)("value", t.value)("placeholder", t.placeholder)("disabled", t.isDisabled), j("role", t.inputRole ?? null)("aria-autocomplete", t.ariaAutocomplete ?? null)("aria-expanded", t.ariaExpanded)("aria-controls", t.ariaControls ?? null), k(), Y(t.buttonClasses), W("disabled", t.isDisabled), j("aria-label", t.iconOnly ? t.label : null), k(), N(t.icon ? 3 : 4), k(2), N(t.iconOnly ? -1 : 5));
				},
				styles: ["[_nghost-%COMP%]{display:flex}"],
				changeDetection: 1
			});
		}
	};
	function dD(e, t) {
		e & 1 && z(0, "i", 7), e & 2 && Y("ph ph-" + q(2).$implicit.categoryIcon);
	}
	function fD(e, t) {
		if (e & 1 && (L(0, "div", 3), M(1, dD, 1, 2, "i", 6), X(2), R()), e & 2) {
			let e = q().$implicit;
			k(), N(e.categoryIcon ? 1 : -1), k(), Q(" ", e.category, " ");
		}
	}
	function pD(e, t) {
		e & 1 && z(0, "i", 9), e & 2 && j("aria-label", q().$implicit.lockedLabel ?? "Gesperrt");
	}
	function mD(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "a", 8), G("click", function() {
				let t = E(e).$implicit;
				return D(q(2).itemClick.emit(t));
			}), X(1), M(2, pD, 1, 1, "i", 9), R();
		}
		if (e & 2) {
			let e = t.$implicit;
			j("href", e.href ?? "#", v1), k(), Q(" ", e.label, " "), k(), N(e.locked ? 2 : -1);
		}
	}
	function hD(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "div", 10)(1, "button", 12), G("click", function() {
				E(e);
				let t = q(2).$implicit;
				return D(q().moreClick.emit(t));
			}), X(2), R()();
		}
		if (e & 2) {
			let e = q(2).$implicit;
			k(2), Q(" ", e.moreLabel, " ");
		}
	}
	function gD(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "div", 11)(1, "a", 13), G("click", function() {
				E(e);
				let t = q(2).$implicit;
				return D(q().moreClick.emit(t));
			}), z(2, "i", 14), X(3), R()();
		}
		if (e & 2) {
			let e = q(2).$implicit;
			k(), j("href", e.moreHref ?? "#", v1), k(2), Q(" ", e.moreLabel, " ");
		}
	}
	function _D(e, t) {
		e & 1 && M(0, hD, 3, 1, "div", 10)(1, gD, 4, 2, "div", 11), e & 2 && N(q().$implicit.moreVariant === "button" ? 0 : 1);
	}
	function vD(e, t) {
		if (e & 1 && (L(0, "div", 2), M(1, fD, 3, 2, "div", 3), L(2, "div", 4), P(3, mD, 3, 3, "a", 5, f7), R(), M(5, _D, 2, 1), R()), e & 2) {
			let e = t.$implicit;
			k(), N(e.category ? 1 : -1), k(2), F(e.items), k(2), N(e.moreLabel ? 5 : -1);
		}
	}
	var yD = class e {
		constructor() {
			this.host = S(gh), this.cdr = S(fC), this.sections = [], this.placeholder = "Suchbegriff eingeben", this.label = "Die Intelligente Suche", this.value = "", this.inputId = "dguv-autosuggest-input", this.disabled = !1, this.formDisabled = !1, this.search = new O(), this.searchValueChange = new O(), this.itemClick = new O(), this.moreClick = new O(), this.hostClass = "autosuggest", this.isOpen = !1, this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		set open(e) {
			this.isOpen = e;
		}
		get resultsId() {
			return `${this.inputId}-results`;
		}
		onValueChange(e) {
			this.value = e, this.searchValueChange.emit(e), this.onChange(e), this.isOpen = e.trim().length > 0;
		}
		onSearch(e) {
			this.value = e, this.isOpen = !0, this.search.emit(e);
		}
		close() {
			this.isOpen = !1;
		}
		onEscape() {
			this.close();
		}
		onDocumentClick(e) {
			this.host.nativeElement.contains(e.target) || this.close();
		}
		writeValue(e) {
			this.value = e ?? "", this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-autosuggest"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 1 && G("keydown.escape", function() {
						return t.onEscape();
					})("click", function(e) {
						return t.onDocumentClick(e);
					}, x1), e & 2 && Y(t.hostClass);
				},
				inputs: {
					sections: "sections",
					placeholder: "placeholder",
					label: "label",
					value: "value",
					inputId: "inputId",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					open: [
						2,
						"open",
						"open",
						$
					]
				},
				outputs: {
					search: "search",
					searchValueChange: "searchValueChange",
					itemClick: "itemClick",
					moreClick: "moreClick"
				},
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 4,
				vars: 10,
				consts: [
					[
						"variant",
						"button-inset-text",
						"icon",
						"magnifying-glass",
						"inputRole",
						"combobox",
						"ariaAutocomplete",
						"list",
						3,
						"valueChange",
						"search",
						"focusout",
						"inputId",
						"placeholder",
						"label",
						"value",
						"disabled",
						"ariaExpanded",
						"ariaControls"
					],
					[
						"role",
						"listbox",
						1,
						"autosuggest-results",
						3,
						"id",
						"hidden"
					],
					[1, "dropdown-section"],
					[
						1,
						"dropdown-category",
						"color-neutral"
					],
					[1, "dropdown-item-group"],
					[
						"role",
						"option",
						1,
						"dropdown-item",
						"color-neutral"
					],
					[
						"aria-hidden",
						"true",
						3,
						"class"
					],
					["aria-hidden", "true"],
					[
						"role",
						"option",
						1,
						"dropdown-item",
						"color-neutral",
						3,
						"click"
					],
					[
						"role",
						"img",
						1,
						"ph",
						"ph-lock",
						"dropdown-item-trailing-icon"
					],
					[
						1,
						"footer",
						"bg-default",
						"color-neutral"
					],
					[1, "footer"],
					[
						"type",
						"button",
						1,
						"btn",
						"color-neutral",
						"outlined",
						"small",
						"compact",
						3,
						"click"
					],
					[
						1,
						"link-styled",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-right"
					]
				],
				template: function(e, t) {
					e & 1 && (L(0, "dguv-search", 0), G("valueChange", function(e) {
						return t.onValueChange(e);
					})("search", function(e) {
						return t.onSearch(e);
					})("focusout", function() {
						return t.onTouched();
					}), R(), L(1, "div", 1), P(2, vD, 6, 2, "div", 2, f7), R()), e & 2 && (I("inputId", t.inputId)("placeholder", t.placeholder)("label", t.label)("value", t.value)("disabled", t.isDisabled)("ariaExpanded", t.isOpen)("ariaControls", t.resultsId), k(), I("id", t.resultsId)("hidden", !t.isOpen), j("aria-label", t.label), k(), F(t.sections));
				},
				dependencies: [fw, uD],
				styles: ["[_nghost-%COMP%]{display:block;position:relative;width:100%}"],
				changeDetection: 1
			});
		}
	};
	function bD(e, t) {
		if (e & 1 && (B(0, "span", 0), X(1), V()), e & 2) {
			let e = q();
			k(), Z(e.count);
		}
	}
	function xD(e, t) {
		e & 1 && H(0, "span", 1);
	}
	var SD = class e {
		constructor() {
			this.type = "dot", this.count = "";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-badge"]],
				inputs: {
					type: "type",
					count: "count"
				},
				decls: 2,
				vars: 1,
				consts: [[
					1,
					"badge",
					"count"
				], [
					1,
					"badge",
					"dot"
				]],
				template: function(e, t) {
					e & 1 && M(0, bD, 2, 1, "span", 0)(1, xD, 1, 0, "span", 1), e & 2 && N(t.type === "count" ? 0 : 1);
				},
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	};
	function CD(e, t) {
		if (e & 1 && (B(0, "span", 1), X(1), V()), e & 2) {
			let e = q().$implicit;
			k(), Z(e.label);
		}
	}
	function wD(e, t) {
		if (e & 1 && (B(0, "a", 2), X(1), V()), e & 2) {
			let e = q().$implicit;
			j("href", e.href || null, v1), k(), Z(e.label);
		}
	}
	function TD(e, t) {
		if (e & 1 && (B(0, "li"), M(1, CD, 2, 1, "span", 1)(2, wD, 2, 2, "a", 2), V()), e & 2) {
			let e = t.$index, n = t.$count;
			k(), N(e === n - 1 ? 1 : 2);
		}
	}
	var ED = class e {
		constructor() {
			this.items = [], this.ariaLabel = "Breadcrumb";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-breadcrumb"]],
				inputs: {
					items: "items",
					ariaLabel: "ariaLabel"
				},
				decls: 4,
				vars: 1,
				consts: [
					[1, "breadcrumb"],
					[
						"aria-current",
						"page",
						1,
						"breadcrumb-current"
					],
					[1, "breadcrumb-link"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "nav", 0)(1, "ol"), P(2, TD, 3, 1, "li", null, f7), V()()), e & 2 && (j("aria-label", t.ariaLabel), k(2), F(t.items));
				},
				dependencies: [fw],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, eO = "(prefers-reduced-motion: reduce)";
	function tO(e, t = {}) {
		if (!e || e.dataset.inpageNavSpyReady === "true") return null;
		e.dataset.inpageNavSpyReady = "true";
		let n = e.ownerDocument, r = n.defaultView, i = typeof t.onChange == "function" ? t.onChange : null, a = Array.from(e.querySelectorAll("a.inpage-nav-link")).map((e) => {
			let t = e.getAttribute("href") ?? "", r;
			if (!t.startsWith("#") || t.length < 2) return null;
			try {
				r = decodeURIComponent(t.slice(1));
			} catch {
				return null;
			}
			let i = n.getElementById(r);
			return i ? {
				link: e,
				target: i,
				href: t
			} : null;
		}).filter(Boolean), o = e.querySelector(":scope > .inpage-nav-indicator"), s = !o;
		o || (o = n.createElement("span"), o.className = "inpage-nav-indicator", o.setAttribute("aria-hidden", "true"), e.prepend(o)), e.classList.add("inpage-nav-spy");
		let c = null, l = !1, u = 0, d = 0, f = !1;
		function p(e) {
			return (Number.parseFloat(r.getComputedStyle(e).scrollMarginTop) || 0) + r.innerHeight * .2;
		}
		function m() {
			if (r.scrollY + r.innerHeight >= n.documentElement.scrollHeight - 2 && a.length) {
				let e = a.reduce((e, t) => t.target.getBoundingClientRect().top > e.target.getBoundingClientRect().top ? t : e);
				if (e.target.getBoundingClientRect().top < r.innerHeight) return e;
			}
			let e = null, t = -1 / 0;
			for (let n of a) {
				let r = n.target.getBoundingClientRect().top;
				r <= p(n.target) && r > t && (e = n, t = r);
			}
			return e;
		}
		function h() {
			if (!c) {
				o.classList.remove("is-visible");
				return;
			}
			let t = e.getBoundingClientRect(), n = c.link.getBoundingClientRect(), r = !o.classList.contains("is-visible");
			r && (o.style.transition = "none"), o.style.setProperty("--inpage-nav-indicator-x", `${n.left - t.left}px`), o.style.setProperty("--inpage-nav-indicator-y", `${n.top - t.top + e.scrollTop}px`), o.style.setProperty("--inpage-nav-indicator-width", `${n.width}px`), o.style.setProperty("--inpage-nav-indicator-height", `${n.height}px`), r && (o.offsetWidth, o.style.transition = ""), o.classList.add("is-visible");
		}
		function g() {
			if (!c || e.scrollHeight <= e.clientHeight) return;
			let t = e.getBoundingClientRect(), n = c.link.getBoundingClientRect(), i = 0;
			if (n.top < t.top ? i = n.top - t.top : n.bottom > t.bottom && (i = n.bottom - t.bottom), !i) return;
			let a = !r.matchMedia(eO).matches;
			e.scrollBy({
				top: i,
				behavior: a ? "smooth" : "auto"
			});
		}
		function _(e) {
			let t = typeof e == "string" ? a.find((t) => t.href === e) ?? null : e;
			t === c ? h() : (c?.link.removeAttribute("aria-current"), c = t, c?.link.setAttribute("aria-current", "location"), h(), g(), i?.(c ? c.href : null));
		}
		function v() {
			d = 0, e.isConnected ? (f = !0, !l && _(m())) : f && re();
		}
		function ee() {
			d ||= r.requestAnimationFrame(v);
		}
		function te() {
			r.clearTimeout(u), u = r.setTimeout(() => {
				l = !1;
			}, 150);
		}
		function ne() {
			l ? te() : ee();
		}
		function y(e) {
			let t = e.target.closest?.("a.inpage-nav-link"), n = t && a.find((e) => e.link === t);
			n && (l = !0, _(n), te());
		}
		r.addEventListener("scroll", ne, { passive: !0 }), r.addEventListener("resize", ee, { passive: !0 }), e.addEventListener("click", y);
		let b = typeof r.ResizeObserver == "function" ? new r.ResizeObserver(h) : null;
		b?.observe(e), v(), r.requestAnimationFrame(() => e.classList.add("inpage-nav-spy-ready"));
		function re() {
			r.removeEventListener("scroll", ne), r.removeEventListener("resize", ee), e.removeEventListener("click", y), b?.disconnect(), d && r.cancelAnimationFrame(d), r.clearTimeout(u), d = 0, c?.link.removeAttribute("aria-current"), c = null, s && o.remove(), e.classList.remove("inpage-nav-spy", "inpage-nav-spy-ready"), delete e.dataset.inpageNavSpyReady;
		}
		return {
			update: v,
			setCurrent: _,
			destroy: re
		};
	}
	typeof document < "u" && document.addEventListener("DOMContentLoaded", () => {
		document.querySelectorAll(".inpage-nav[data-inpage-nav-spy]").forEach((e) => tO(e));
	});
	var nO = ["nav"], rO = (e) => ({ $implicit: e });
	function iO(e, t) {
		e & 1 && z(0, "span", 2);
	}
	function aO(e, t) {
		if (e & 1 && (L(0, "p", 3), X(1), R()), e & 2) {
			let e = q();
			I("id", e.titleId), k(), Z(e.heading);
		}
	}
	function oO(e, t) {
		e & 1 && e9(0);
	}
	function sO(e, t) {
		e & 1 && e9(0);
	}
	function cO(e, t) {
		if (e & 1 && g5(0, sO, 1, 0, "ng-container", 4), e & 2) {
			let e = q().$implicit;
			q(2), I("ngTemplateOutlet", u9(6))("ngTemplateOutletContext", aC(2, rO, e.children));
		}
	}
	function lO(e, t) {
		if (e & 1 && (L(0, "li")(1, "a", 6), X(2), R(), M(3, cO, 1, 4, "ng-container"), R()), e & 2) {
			let e = t.$implicit;
			k(), j("href", e.href, v1)("aria-current", e.current ? "location" : null), k(), Z(e.label), k(), N(e.children?.length ? 3 : -1);
		}
	}
	function uO(e, t) {
		if (e & 1 && (L(0, "ul", 5), P(1, lO, 4, 4, "li", null, f7), R()), e & 2) {
			let e = t.$implicit;
			k(), F(e);
		}
	}
	var dO = 0, fO = class e {
		constructor() {
			this.zone = S(sf), this.injector = S(xd), this.spy = null, this.viewReady = !1, this.items = [], this.heading = "", this.direction = "column", this.sticky = !1, this.showIcon = !0, this.scrollSpy = !1, this.currentChange = new O(), this.ariaLabel = "Auf dieser Seite", this.titleId = `dguv-inpage-nav-title-${dO++}`;
		}
		get navClasses() {
			let e = ["inpage-nav"];
			return this.direction === "row" && e.push("inpage-nav-row"), this.sticky && e.push("inpage-nav-sticky"), this.showIcon || e.push("inpage-nav-no-icon"), this.scrollSpy && e.push("inpage-nav-spy"), e.join(" ");
		}
		ngOnChanges(e) {
			!this.viewReady || !(e.items || e.scrollSpy) || (this.stopSpy(), sy(() => this.startSpy(), { injector: this.injector }));
		}
		ngAfterViewInit() {
			this.viewReady = !0, sy(() => this.startSpy(), { injector: this.injector });
		}
		ngOnDestroy() {
			this.stopSpy();
		}
		startSpy() {
			!this.scrollSpy || this.spy || (this.spy = this.zone.runOutsideAngular(() => tO(this.navRef.nativeElement, { onChange: (e) => this.zone.run(() => this.currentChange.emit(e)) })));
		}
		stopSpy() {
			this.spy?.destroy(), this.spy = null;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-inpage-nav"]],
				viewQuery: function(e, t) {
					if (e & 1 && s9(nO, 7), e & 2) {
						let e;
						c9(e = l9()) && (t.navRef = e.first);
					}
				},
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 2 && J("is-sticky", t.sticky);
				},
				inputs: {
					items: "items",
					heading: "heading",
					direction: "direction",
					sticky: [
						2,
						"sticky",
						"sticky",
						$
					],
					showIcon: [
						2,
						"showIcon",
						"showIcon",
						$
					],
					scrollSpy: [
						2,
						"scrollSpy",
						"scrollSpy",
						$
					],
					ariaLabel: "ariaLabel"
				},
				outputs: { currentChange: "currentChange" },
				features: [hp],
				decls: 7,
				vars: 10,
				consts: [
					["nav", ""],
					["list", ""],
					[
						"aria-hidden",
						"true",
						1,
						"inpage-nav-indicator"
					],
					[
						1,
						"inpage-nav-title",
						3,
						"id"
					],
					[
						4,
						"ngTemplateOutlet",
						"ngTemplateOutletContext"
					],
					[1, "inpage-nav-list"],
					[1, "inpage-nav-link"]
				],
				template: function(e, t) {
					if (e & 1 && (L(0, "nav", null, 0), M(2, iO, 1, 0, "span", 2), M(3, aO, 2, 2, "p", 3), g5(4, oO, 1, 0, "ng-container", 4), R(), g5(5, uO, 3, 0, "ng-template", null, 1, cC)), e & 2) {
						let e = u9(6);
						Y(t.navClasses), j("aria-labelledby", t.heading ? t.titleId : null)("aria-label", t.heading ? null : t.ariaLabel), k(2), N(t.scrollSpy ? 2 : -1), k(), N(t.heading ? 3 : -1), k(), I("ngTemplateOutlet", e)("ngTemplateOutletContext", aC(8, rO, t.items));
					}
				},
				dependencies: [dw],
				styles: ["[_nghost-%COMP%]{display:block}.is-sticky[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	};
	function pO(e, t) {
		if (e & 1 && (L(0, "span", 4), X(1), R()), e & 2) {
			let e = q(2);
			k(), Z(e.label);
		}
	}
	function mO(e, t) {
		if (e & 1 && (z(0, "i", 3), M(1, pO, 2, 1, "span", 4)), e & 2) {
			let e = q();
			Y("ph ph-" + e.icon), k(), N(e.showLabel ? 1 : -1);
		}
	}
	function hO(e, t) {
		e & 1 && e9(0);
	}
	function gO(e, t) {
		if (e & 1 && (L(0, "a"), g5(1, hO, 1, 0, "ng-container", 5), R()), e & 2) {
			let e = q(), t = u9(1);
			Y(e.classes), j("href", e.href, v1)("aria-label", e.accessibleLabel)("aria-describedby", e.ariaDescribedby || null), k(), I("ngTemplateOutlet", t);
		}
	}
	function _O(e, t) {
		e & 1 && e9(0);
	}
	function vO(e, t) {
		if (e & 1 && (L(0, "button", 6), g5(1, _O, 1, 0, "ng-container", 5), R()), e & 2) {
			let e = q(), t = u9(1);
			Y(e.classes), j("aria-label", e.accessibleLabel)("aria-describedby", e.ariaDescribedby || null), k(), I("ngTemplateOutlet", t);
		}
	}
	var yO = class e {
		constructor() {
			this.document = S(Sd), this.isBrowser = hw(S(tp)), this.stopReveal = null, this.concealed = Cf(!1), this.label = "Zum Anfang", this.ariaLabel = "", this.ariaDescribedby = "", this.showLabel = !1, this.layout = "row", this.icon = "caret-up", this.href = "", this.fixed = !1, this.revealOnScroll = !1;
		}
		get accessibleLabel() {
			return this.ariaLabel ? this.ariaLabel : this.showLabel ? null : this.label;
		}
		get classes() {
			let e = ["fab"];
			return this.showLabel && this.layout === "column" && e.push("fab-column"), this.fixed && e.push("fab-fixed"), this.concealed() && e.push("fab-concealed"), e.join(" ");
		}
		ngOnChanges() {
			this.revealOnScroll ? this.startReveal() : this.endReveal();
		}
		ngOnDestroy() {
			this.endReveal();
		}
		startReveal() {
			let e = this.document.defaultView;
			if (this.stopReveal || !this.isBrowser || !e) return;
			let t = 0, n = () => {
				t = 0, this.concealed.set(e.scrollY <= e.innerHeight);
			}, r = () => {
				t ||= e.requestAnimationFrame(n);
			};
			e.addEventListener("scroll", r, { passive: !0 }), e.addEventListener("resize", r, { passive: !0 }), n(), this.stopReveal = () => {
				e.removeEventListener("scroll", r), e.removeEventListener("resize", r), t && e.cancelAnimationFrame(t);
			};
		}
		endReveal() {
			this.stopReveal?.(), this.stopReveal = null, this.concealed.set(!1);
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-fab"]],
				inputs: {
					label: "label",
					ariaLabel: "ariaLabel",
					ariaDescribedby: "ariaDescribedby",
					showLabel: [
						2,
						"showLabel",
						"showLabel",
						$
					],
					layout: "layout",
					icon: "icon",
					href: "href",
					fixed: [
						2,
						"fixed",
						"fixed",
						$
					],
					revealOnScroll: [
						2,
						"revealOnScroll",
						"revealOnScroll",
						$
					]
				},
				features: [hp],
				decls: 4,
				vars: 1,
				consts: [
					["content", ""],
					[3, "class"],
					[
						"type",
						"button",
						3,
						"class"
					],
					["aria-hidden", "true"],
					[1, "fab-label"],
					[4, "ngTemplateOutlet"],
					["type", "button"]
				],
				template: function(e, t) {
					e & 1 && (g5(0, mO, 2, 3, "ng-template", null, 0, cC), M(2, gO, 2, 6, "a", 1)(3, vO, 2, 5, "button", 2)), e & 2 && (k(2), N(t.href ? 2 : 3));
				},
				dependencies: [dw],
				styles: ["[_nghost-%COMP%]{display:inline-flex}"],
				changeDetection: 1
			});
		}
	}, bO = [[[
		"",
		"dguvbuttonicon",
		""
	]], [[
		"",
		"dguvbuttoniconright",
		""
	]]], xO = ["[dguvbuttonicon]", "[dguvbuttoniconright]"], SO = class e {
		constructor() {
			this.variant = "contained", this.layout = "text-only", this.type = "button", this.disabled = !1, this.label = "", this.ariaLabel = "", this.ariaDescribedby = "";
		}
		get accessibleLabel() {
			return this.ariaLabel ? this.ariaLabel : this.layout === "icon-only" && this.label || null;
		}
		get buttonClasses() {
			let e = ["btn"];
			return this.variant === "outlined" ? e.push("outlined") : this.variant === "text" && e.push("btn-text"), this.layout === "icon-left" ? e.push("icon-left") : this.layout === "icon-right" ? e.push("icon-right") : this.layout === "icon-only" && e.push("icon-only"), this.disabled && e.push("disabled"), e.join(" ");
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-button"]],
				inputs: {
					variant: "variant",
					layout: "layout",
					type: "type",
					disabled: "disabled",
					label: "label",
					ariaLabel: "ariaLabel",
					ariaDescribedby: "ariaDescribedby"
				},
				ngContentSelectors: xO,
				decls: 4,
				vars: 7,
				consts: [[
					3,
					"disabled",
					"type"
				]],
				template: function(e, t) {
					e & 1 && (i9(bO), B(0, "button", 0), a9(1), X(2), a9(3, 1), V()), e & 2 && (Y(t.buttonClasses), W("disabled", t.disabled)("type", t.type), j("aria-label", t.accessibleLabel)("aria-describedby", t.ariaDescribedby || null), k(2), Q(" ", t.layout === "icon-only" ? "" : t.label, " "));
				},
				styles: ["@charset \"UTF-8\";[_nghost-%COMP%]{display:inline-flex}button[_ngcontent-%COMP%]{flex:1 1 auto}"],
				changeDetection: 1
			});
		}
	}, CO = ["*"], wO = class e {
		constructor() {
			this.label = "";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-button-group"]],
				inputs: { label: "label" },
				ngContentSelectors: CO,
				decls: 2,
				vars: 1,
				consts: [[
					"role",
					"group",
					1,
					"button-group"
				]],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "div", 0), a9(1), V()), e & 2 && j("aria-label", t.label || null);
				},
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	};
	function TO(e, t) {
		e & 1 && (B(0, "div", 0), H(1, "span", 2)(2, "span", 2), V()), e & 2 && j("aria-label", q().resolvedLabel());
	}
	function EO(e, t) {
		if (e & 1 && (B(0, "div", 3), H(1, "span", 4)(2, "span", 5), V()), e & 2) {
			let e = q();
			J("loading-indicator--pulsing", e.variant === "pulsing")("loading-indicator--swing-flip", e.variant === "swing-flip"), j("aria-label", e.resolvedLabel());
		}
	}
	var ek = class e {
		constructor() {
			this.variantSignal = Cf("typing"), this.labelSignal = Cf(""), this.resolvedLabel = dC(() => this.labelSignal() || (this.variantSignal() === "typing" ? "Text wird generiert" : "Lädt"));
		}
		set variant(e) {
			this.variantSignal.set(e);
		}
		get variant() {
			return this.variantSignal();
		}
		set label(e) {
			this.labelSignal.set(e);
		}
		get label() {
			return this.labelSignal();
		}
		get isTypingVariant() {
			return this.variantSignal() === "typing";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-loading-indicator"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 2 && J("dguv-loading-typing", t.isTypingVariant);
				},
				inputs: {
					variant: "variant",
					label: "label"
				},
				decls: 2,
				vars: 1,
				consts: [
					[
						"role",
						"status",
						"aria-live",
						"polite",
						1,
						"loading-indicator",
						"loading-indicator--typing"
					],
					[
						"role",
						"status",
						"aria-live",
						"polite",
						1,
						"loading-indicator",
						"loading-indicator--orbit",
						3,
						"loading-indicator--pulsing",
						"loading-indicator--swing-flip"
					],
					[1, "loading-indicator__bar"],
					[
						"role",
						"status",
						"aria-live",
						"polite",
						1,
						"loading-indicator",
						"loading-indicator--orbit"
					],
					[1, "loading-indicator__dot"],
					[1, "loading-indicator__semi"]
				],
				template: function(e, t) {
					e & 1 && M(0, TO, 3, 1, "div", 0)(1, EO, 3, 5, "div", 1), e & 2 && N(t.variant === "typing" ? 0 : 1);
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}.dguv-loading-typing[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, tk = ((e) => (e.ASSISTANT = "ASSISTANT", e.HUMAN = "HUMAN", e.CUSTOM = "CUSTOM", e))(tk || {}), nk = ["scrollContainer"], rk = [[[
		"",
		"slot",
		"upload"
	]]], ik = ["[slot=upload]"], ak = (e, t) => t.id;
	function ok(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-interactive-icon", 13), G("click", function() {
				return E(e), D(q(2).minimize.emit());
			}), z(1, "i", 14), R();
		}
		e & 2 && I("label", q(2).minimizeLabel);
	}
	function sk(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-interactive-icon", 13), G("click", function() {
				return E(e), D(q(2).closeChat.emit());
			}), z(1, "i", 15), R();
		}
		e & 2 && I("label", q(2).closeLabel);
	}
	function ck(e, t) {
		if (e & 1 && (L(0, "div", 3), M(1, ok, 2, 1, "dguv-interactive-icon", 12), M(2, sk, 2, 1, "dguv-interactive-icon", 12), R()), e & 2) {
			let e = q();
			k(), N(e.showMinimize ? 1 : -1), k(), N(e.showClose ? 2 : -1);
		}
	}
	function lk(e, t) {
		if (e & 1 && (L(0, "div", 16)(1, "div", 18)(2, "p"), X(3), R()()()), e & 2) {
			let e = q().$implicit;
			j("data-message-id", e.id), k(3), Z(e.message);
		}
	}
	function uk(e, t) {
		if (e & 1 && (L(0, "p", 20), X(1), R()), e & 2) {
			let e = q(2).$implicit;
			k(), Z(e.headline);
		}
	}
	function dk(e, t) {
		if (e & 1 && z(0, "div", 26), e & 2) {
			let e = q(2).$implicit;
			Y(e.messageClass), I("innerHTML", e.messageHtml, g1);
		}
	}
	function fk(e, t) {
		if (e & 1 && (L(0, "p", 27), X(1), R()), e & 2) {
			let e = q(2).$implicit;
			Y(e.messageClass), k(), Q(" ", e.message, " ");
		}
	}
	function pk(e, t) {
		if (e & 1 && (L(0, "div"), z(1, "dguv-action-card", 29), R()), e & 2) {
			let e = t.$implicit;
			Y(e.size ?? ""), k(), I("type", e.type ?? "contrasting")("title", e.title)("subline", e.subline ?? "")("href", e.href ?? "#")("leadingIcon", e.leadingIcon ?? "")("trailingIcon", e.trailingIcon ?? "")("disabled", e.disabled ?? !1);
		}
	}
	function mk(e, t) {
		if (e & 1 && (L(0, "div", 23), P(1, pk, 2, 9, "div", 28, ak), R()), e & 2) {
			let e = q(2).$implicit;
			k(), F(e.actionCards);
		}
	}
	function hk(e, t) {
		if (e & 1 && z(0, "i", 33), e & 2) {
			let e = q().$implicit;
			Y(q(4).iconClass(e.icon.type));
		}
	}
	function gk(e, t) {
		if (e & 1 && z(0, "i", 33), e & 2) {
			let e = q().$implicit;
			Y(q(4).iconClass(e.icon.type));
		}
	}
	function _k(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 31), G("click", function() {
				let t = E(e).$implicit;
				return D(q(4).onButtonClick(t));
			}), M(1, hk, 1, 2, "i", 32), X(2), M(3, gk, 1, 2, "i", 32), R();
		}
		if (e & 2) {
			let e = t.$implicit;
			Y(q(4).buttonClasses(e)), I("disabled", e.disabled), k(), N(e.icon && e.icon.position !== "right" ? 1 : -1), k(), Q(" ", e.label, " "), k(), N(e.icon && e.icon.position === "right" ? 3 : -1);
		}
	}
	function vk(e, t) {
		if (e & 1 && (L(0, "div", 24), P(1, _k, 4, 6, "button", 30, ak), R()), e & 2) {
			let e = q(2).$implicit;
			k(), F(e.buttons);
		}
	}
	function yk(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "div", 25)(1, "span", 34), X(2), R(), L(3, "div", 35)(4, "dguv-interactive-icon", 36), G("click", function() {
				E(e);
				let t = q(2).$implicit;
				return D(q().onFeedback(t.id, 1));
			}), z(5, "i", 37), R(), L(6, "dguv-interactive-icon", 38), G("click", function() {
				E(e);
				let t = q(2).$implicit;
				return D(q().onFeedback(t.id, -1));
			}), z(7, "i", 39), R()()();
		}
		if (e & 2) {
			let e = q(3);
			k(2), Z(e.feedbackLabel);
		}
	}
	function bk(e, t) {
		if (e & 1 && (L(0, "div", 17)(1, "div", 19), M(2, uk, 2, 1, "p", 20), M(3, dk, 1, 3, "div", 21)(4, fk, 2, 3, "p", 22), R(), M(5, mk, 3, 0, "div", 23), M(6, vk, 3, 0, "div", 24), M(7, yk, 8, 1, "div", 25), R()), e & 2) {
			let e = q().$implicit;
			j("data-message-id", e.id), k(2), N(e.headline ? 2 : -1), k(), N(e.messageHtml ? 3 : 4), k(2), N(e.actionCards && e.actionCards.length ? 5 : -1), k(), N(e.buttons && e.buttons.length ? 6 : -1), k(), N(e.showFeedback ? 7 : -1);
		}
	}
	function xk(e, t) {
		if (e & 1 && M(0, lk, 4, 2, "div", 16)(1, bk, 8, 6, "div", 17), e & 2) {
			let e = t.$implicit;
			N(+!q().isUser(e));
		}
	}
	function Sk(e, t) {
		if (e & 1 && (L(0, "strong", 42), X(1), R()), e & 2) {
			let e = q(2);
			k(), Z(e.loadingLabel);
		}
	}
	function Ck(e, t) {
		if (e & 1 && (L(0, "div", 40), z(1, "dguv-loading-indicator", 41), M(2, Sk, 2, 1, "strong", 42), R()), e & 2) {
			let e = q();
			J("chat-loading--typing", e.loadingVariant === "typing"), k(), I("variant", e.loadingVariant)("label", e.loadingLabel), k(), N(e.loadingLabel ? 2 : -1);
		}
	}
	var wk = 8, Tk = class e {
		constructor() {
			this.chatHistory = [], this.loading = !1, this.loadingVariant = "typing", this.loadingLabel = "Denke nach …", this.scrollMode = "follow", this.chatStyle = "padded", this.inputDisabled = !1, this.headerLabel = "KI-Assistenz", this.placeholder = "Stellen Sie eine Frage ...", this.sendLabel = "Senden", this.minimizeLabel = "Chat minimieren", this.caption = "Unsere KI-Assistenz unterstützt Sie bestmöglich. Bitte überprüfen Sie alle Angaben.", this.feedbackLabel = "War diese Antwort hilfreich?", this.closeLabel = "Chat schließen", this.showClose = !0, this.showMinimize = !0, this.autofocus = !1, this.sendMessage = new O(), this.sendFeedback = new O(), this.buttonClick = new O(), this.closeChat = new O(), this.minimize = new O(), this.host = S(gh), this.zone = S(sf), this.injector = S(xd), this.Sender = tk, this.composerValue = "", this.pinned = !0, this.anchorId = null, this.programmaticTop = -1, this.lastScrollHeight = 0, this.lastMessageCount = 0, this.lastLoading = !1;
		}
		get hostClasses() {
			return this.chatStyle === "rimless" ? "dguv-chat chat-style-rimless" : "dguv-chat chat-style-padded";
		}
		ngAfterViewInit() {
			this.autofocus && sy(() => this.focusComposer({ preventScroll: !0 }), { injector: this.injector });
			let e = this.scrollContainer?.nativeElement;
			if (!e) return;
			let t = () => this.onUserScroll(e);
			this.zone.runOutsideAngular(() => e.addEventListener("scroll", t, { passive: !0 })), this.removeScrollListener = () => e.removeEventListener("scroll", t);
		}
		ngOnDestroy() {
			this.removeScrollListener?.();
		}
		ngAfterViewChecked() {
			let e = this.scrollContainer?.nativeElement;
			if (!e) return;
			let t = !1, n = this.chatHistory[this.chatHistory.length - 1];
			(this.chatHistory.length !== this.lastMessageCount || n?.id !== this.lastMessageId) && (this.lastMessageCount = this.chatHistory.length, this.lastMessageId = n?.id, n && (t = !0, this.pinned = !0, this.anchorId = this.scrollMode === "message-start" && !this.isUser(n) ? n.id : null)), this.loading !== this.lastLoading && (this.lastLoading = this.loading, this.loading && (t = !0, this.pinned = !0, this.anchorId = null)), this.pinned && (t || e.scrollHeight !== this.lastScrollHeight) && this.applyScroll(e), this.lastScrollHeight = e.scrollHeight;
		}
		isUser(e) {
			return e.sender === "HUMAN";
		}
		iconClass(e) {
			return `ph ph-${e}`;
		}
		buttonClasses(e) {
			let t = ["btn", "outlined"];
			return e.icon?.position === "right" ? t.push("icon-right") : e.icon && t.push("icon-left"), e.disabled && t.push("disabled"), t.join(" ");
		}
		onButtonClick(e) {
			e.disabled || this.buttonClick.emit({ event: e.event });
		}
		onFeedback(e, t) {
			this.sendFeedback.emit({
				messageId: e,
				sentiment: t
			});
		}
		onComposerSubmit() {
			if (this.inputDisabled) return;
			let e = this.composerValue.trim();
			e && (this.sendMessage.emit({ message: e }), this.composerValue = "");
		}
		focusComposer(e) {
			let t = this.host.nativeElement.querySelector(".chat-composer input");
			return !t || t.disabled ? !1 : (t.focus(e), this.host.nativeElement.ownerDocument.activeElement === t);
		}
		applyScroll(e) {
			let t = e.scrollHeight - e.clientHeight, n = t, r = this.anchorId ? this.findMessage(e, this.anchorId) : null;
			if (r) {
				let i = r.getBoundingClientRect().top - e.getBoundingClientRect().top + e.scrollTop - parseFloat(getComputedStyle(e).paddingTop);
				n = Math.min(t, Math.max(0, i));
			}
			e.scrollTop = n, this.programmaticTop = e.scrollTop;
		}
		onUserScroll(e) {
			Math.abs(e.scrollTop - this.programmaticTop) <= 1 || (this.programmaticTop = -1, this.pinned = this.scrollMode === "follow" && e.scrollHeight - e.clientHeight - e.scrollTop <= wk);
		}
		findMessage(e, t) {
			return Array.from(e.querySelectorAll("[data-message-id]")).find((e) => e.dataset.messageId === t) ?? null;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-chat"]],
				viewQuery: function(e, t) {
					if (e & 1 && s9(nk, 5), e & 2) {
						let e;
						c9(e = l9()) && (t.scrollContainer = e.first);
					}
				},
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 2 && Y(t.hostClasses);
				},
				inputs: {
					chatHistory: "chatHistory",
					loading: [
						2,
						"loading",
						"loading",
						$
					],
					loadingVariant: "loadingVariant",
					loadingLabel: "loadingLabel",
					scrollMode: "scrollMode",
					chatStyle: "chatStyle",
					inputDisabled: [
						2,
						"inputDisabled",
						"inputDisabled",
						$
					],
					headerLabel: "headerLabel",
					placeholder: "placeholder",
					sendLabel: "sendLabel",
					minimizeLabel: "minimizeLabel",
					caption: "caption",
					feedbackLabel: "feedbackLabel",
					closeLabel: "closeLabel",
					showClose: [
						2,
						"showClose",
						"showClose",
						$
					],
					showMinimize: [
						2,
						"showMinimize",
						"showMinimize",
						$
					],
					autofocus: [
						2,
						"autofocus",
						"autofocus",
						$
					]
				},
				outputs: {
					sendMessage: "sendMessage",
					sendFeedback: "sendFeedback",
					buttonClick: "buttonClick",
					closeChat: "closeChat",
					minimize: "minimize"
				},
				ngContentSelectors: ik,
				decls: 17,
				vars: 8,
				consts: [
					["scrollContainer", ""],
					[1, "chat-header"],
					[1, "chat-title"],
					[1, "chat-header-actions"],
					[1, "chat-content"],
					[
						1,
						"chat-core",
						"bg-default"
					],
					[1, "chat-body"],
					[
						1,
						"chat-bot-message",
						"chat-loading",
						3,
						"chat-loading--typing"
					],
					[1, "chat-upload"],
					[1, "chat-composer"],
					[
						"inputId",
						"dguv-chat-input",
						"variant",
						"button-inset",
						"icon",
						"paper-plane-tilt",
						1,
						"chat-search",
						3,
						"valueChange",
						"search",
						"label",
						"placeholder",
						"value",
						"disabled"
					],
					[1, "chat-caption"],
					[3, "label"],
					[
						3,
						"click",
						"label"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrows-in"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-x"
					],
					[1, "chat-user-message"],
					[1, "chat-bot-message"],
					[
						1,
						"chat-user-bubble",
						"bg-highlight"
					],
					[1, "chat-bot-text"],
					[1, "chat-headline"],
					[
						1,
						"chat-text",
						"rich-text",
						"chat-rich-text",
						3,
						"class",
						"innerHTML"
					],
					[
						1,
						"chat-text",
						3,
						"class"
					],
					[1, "chat-action-cards"],
					[
						1,
						"chat-options",
						"small"
					],
					[1, "chat-feedback"],
					[
						1,
						"chat-text",
						"rich-text",
						"chat-rich-text",
						3,
						"innerHTML"
					],
					[1, "chat-text"],
					[3, "class"],
					[
						3,
						"type",
						"title",
						"subline",
						"href",
						"leadingIcon",
						"trailingIcon",
						"disabled"
					],
					[
						"type",
						"button",
						3,
						"class",
						"disabled"
					],
					[
						"type",
						"button",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						3,
						"class"
					],
					["aria-hidden", "true"],
					[1, "chat-feedback-label"],
					[1, "chat-feedback-actions"],
					[
						"label",
						"Antwort war hilfreich",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-thumbs-up"
					],
					[
						"label",
						"Antwort war nicht hilfreich",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-thumbs-down"
					],
					[
						1,
						"chat-bot-message",
						"chat-loading"
					],
					[
						3,
						"variant",
						"label"
					],
					[1, "chat-loading-label"]
				],
				template: function(e, t) {
					e & 1 && (i9(rk), L(0, "header", 1)(1, "p", 2), X(2), R(), M(3, ck, 3, 2, "div", 3), R(), L(4, "div", 4)(5, "div", 5)(6, "div", 6, 0), P(8, xk, 2, 1, null, null, ak), M(10, Ck, 3, 5, "div", 7), L(11, "div", 8), a9(12), R()(), L(13, "div", 9)(14, "dguv-search", 10), G("valueChange", function(e) {
						return t.composerValue = e;
					})("search", function() {
						return t.onComposerSubmit();
					}), R(), L(15, "p", 11), X(16), R()()()()), e & 2 && (k(2), Z(t.headerLabel), k(), N(t.showMinimize || t.showClose ? 3 : -1), k(5), F(t.chatHistory), k(2), N(t.loading ? 10 : -1), k(4), I("label", t.sendLabel)("placeholder", t.placeholder)("value", t.composerValue)("disabled", t.inputDisabled), k(2), Z(t.caption));
				},
				dependencies: [
					bE,
					uD,
					CE,
					ek
				],
				styles: ["@charset \"UTF-8\";[_nghost-%COMP%]{display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden;background:var(--%NS%surface-fill);border:var(--%NS%sys-border-size-s) solid var(--%NS%surface-border);box-shadow:var(--%NS%sys-shadow-level-3)}.chat-header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:var(--%NS%sys-spacing-2);min-height:var(--%NS%ref-size-56);padding:var(--%NS%sys-spacing-2) var(--%NS%sys-spacing-2) var(--%NS%sys-spacing-2) var(--%NS%sys-spacing-4);background:var(--%NS%surface-fill)}.chat-style-rimless[_nghost-%COMP%]   .chat-header[_ngcontent-%COMP%]{border-bottom:var(--%NS%sys-border-size-s) solid var(--%NS%surface-border)}.chat-content[_ngcontent-%COMP%]{flex:1 1 auto;min-height:0;display:flex;padding:0}.chat-core[_ngcontent-%COMP%]{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.chat-style-padded[_nghost-%COMP%]   .chat-content[_ngcontent-%COMP%]{--%NS%chat-core-border-color: var(--%NS%surface-border);padding:0 var(--%NS%sys-spacing-4) var(--%NS%sys-spacing-4)}.chat-style-padded[_nghost-%COMP%]   .chat-core[_ngcontent-%COMP%]{border:var(--%NS%sys-border-size-s) solid var(--%NS%chat-core-border-color)}.chat-title[_ngcontent-%COMP%]{flex:1 0 0;margin:0;color:var(--%NS%surface-accent);font-size:var(--%NS%sys-static-typography-xlarge-font-size);line-height:var(--%NS%sys-static-typography-xlarge-line-height);font-weight:var(--%NS%sys-typography-body-strong-font-weight)}.chat-header-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%sys-spacing-2);flex-shrink:0}.chat-body[_ngcontent-%COMP%]{flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-5);padding:var(--%NS%sys-spacing-4)}.chat-bot-message[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-4);width:100%}.chat-bot-text[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-1);color:var(--%NS%surface-fg)}.chat-headline[_ngcontent-%COMP%]{margin:0;font-size:var(--%NS%sys-static-typography-xlarge-font-size);line-height:var(--%NS%sys-static-typography-xlarge-line-height);font-weight:var(--%NS%sys-typography-body-strong-font-weight)}.chat-text[_ngcontent-%COMP%]{margin:0;font-size:var(--%NS%sys-static-typography-medium-font-size);line-height:var(--%NS%sys-static-typography-medium-line-height);font-weight:var(--%NS%font-weight)}.chat-options[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--%NS%sys-spacing-3);padding-block:var(--%NS%sys-spacing-2)}.chat-action-cards[_ngcontent-%COMP%]{display:grid;gap:var(--%NS%sys-spacing-3)}.chat-loading[_ngcontent-%COMP%]{flex-direction:row;align-items:center;gap:var(--%NS%sys-spacing-3);padding-bottom:var(--%NS%sys-spacing-2)}.chat-loading--typing[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;padding-bottom:0}.chat-loading-label[_ngcontent-%COMP%]{color:var(--%NS%surface-fg);font-size:var(--%NS%sys-static-typography-medium-font-size);line-height:var(--%NS%sys-static-typography-medium-line-height);font-weight:var(--%NS%comp-text-strong-font-weight)}.chat-feedback[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:var(--%NS%sys-spacing-2)}.chat-feedback[_ngcontent-%COMP%]   .chat-feedback-label[_ngcontent-%COMP%]{font-size:var(--%NS%sys-typography-caption-font-size);line-height:var(--%NS%sys-typography-caption-line-height);opacity:.85}.chat-feedback[_ngcontent-%COMP%]   .chat-feedback-actions[_ngcontent-%COMP%]{display:flex;gap:var(--%NS%sys-spacing-1)}.chat-upload[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-3);width:100%}.chat-upload[_ngcontent-%COMP%]:not(:has(>:not([hidden]))){display:none}.chat-composer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-2);padding:var(--%NS%sys-spacing-2) var(--%NS%sys-spacing-4)}.chat-caption[_ngcontent-%COMP%]{margin:0;text-align:center;color:var(--%NS%surface-fg);font-size:var(--%NS%sys-typography-caption-font-size);line-height:var(--%NS%sys-typography-caption-line-height)}"],
				changeDetection: 1
			});
		}
	};
	function Ek(e, t) {
		if (e & 1 && (B(0, "span", 2), X(1), V()), e & 2) {
			let e = q();
			k(), Z(e.label);
		}
	}
	var eA = class e {
		constructor() {
			this.icon = "chat-circle-dots", this.label = "", this.ariaLabel = "Chat öffnen", this.ariaControls = "", this.disabled = !1;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-chat-trigger"]],
				inputs: {
					icon: "icon",
					label: "label",
					ariaLabel: "ariaLabel",
					ariaControls: "ariaControls",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					]
				},
				decls: 3,
				vars: 6,
				consts: [
					[
						"type",
						"button",
						1,
						"chat-trigger",
						3,
						"disabled"
					],
					["aria-hidden", "true"],
					[1, "chat-trigger-label"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "button", 0), H(1, "i", 1), M(2, Ek, 2, 1, "span", 2), V()), e & 2 && (W("disabled", t.disabled), j("aria-label", t.label ? null : t.ariaLabel)("aria-controls", t.ariaControls || null), k(), Y("ph ph-" + t.icon + " chat-trigger-icon"), k(), N(t.label ? 2 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	}, tA = class e {
		constructor() {
			this.message = "", this.surface = "bg-highlight";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-chat-user-message"]],
				inputs: {
					message: "message",
					surface: "surface"
				},
				decls: 4,
				vars: 3,
				consts: [[1, "chat-user-message"], [1, "chat-user-bubble"]],
				template: function(e, t) {
					e & 1 && (B(0, "div", 0)(1, "div", 1)(2, "p"), X(3), V()()()), e & 2 && (k(), Y(t.surface), k(2), Z(t.message));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, nA = 0, rA = class e {
		constructor() {
			this.cdr = S(fC), this.generatedId = `dguv-checkbox-${nA++}`, this.id = "", this.name = "", this.value = "on", this.label = "Checkbox label", this.checked = !1, this.disabled = !1, this.formDisabled = !1, this.required = !1, this.checkedChange = new O(), this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		get inputId() {
			return this.id ? `${this.id}-control` : this.generatedId;
		}
		onNativeChange(e) {
			let t = e.target;
			this.checked = t.checked, this.checkedChange.emit(this.checked), this.onChange(this.checked);
		}
		writeValue(e) {
			this.checked = !!e, this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-checkbox"]],
				inputs: {
					id: "id",
					name: "name",
					value: "value",
					label: "label",
					checked: [
						2,
						"checked",
						"checked",
						$
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					required: [
						2,
						"required",
						"required",
						$
					]
				},
				outputs: { checkedChange: "checkedChange" },
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 4,
				vars: 8,
				consts: [
					[1, "form-checkbox"],
					[
						"type",
						"checkbox",
						3,
						"change",
						"blur",
						"id",
						"name",
						"value",
						"checked",
						"disabled",
						"required"
					],
					[1, "form-checkbox-label"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "label", 0)(1, "input", 1), K("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), V(), B(2, "span", 2), X(3), V()()), e & 2 && (j("for", t.inputId), k(), W("id", t.inputId)("name", t.name || null)("value", t.value)("checked", t.checked)("disabled", t.isDisabled)("required", t.required), k(2), Z(t.label));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	};
	function iA(e, t) {
		e & 1 && H(0, "i", 3), e & 2 && Y(SS("ph ", q().iconGlyph, " chip-icon"));
	}
	function aA(e, t) {
		e & 1 && H(0, "i", 3), e & 2 && Y(SS("ph ", q().iconGlyph, " chip-icon"));
	}
	var oA = class e {
		constructor() {
			this._selected = !1, this.layout = "text-only", this.disabled = !1, this.label = "", this.ariaLabel = "", this.ariaDescribedby = "", this.selectedChange = new O();
		}
		set selected(e) {
			this._selected = e;
		}
		get selected() {
			return this._selected;
		}
		get iconGlyph() {
			return this.selected ? "ph-x-circle" : "ph-plus-circle";
		}
		toggle() {
			this._selected = !this._selected, this.selectedChange.emit(this._selected);
		}
		get chipClasses() {
			let e = ["chip"];
			return this.selected && e.push("selected"), this.layout === "icon-left" ? e.push("icon-left") : this.layout === "icon-right" && e.push("icon-right"), this.disabled && e.push("disabled"), e.join(" ");
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-chip"]],
				inputs: {
					selected: [
						2,
						"selected",
						"selected",
						$
					],
					layout: "layout",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					label: "label",
					ariaLabel: "ariaLabel",
					ariaDescribedby: "ariaDescribedby"
				},
				outputs: { selectedChange: "selectedChange" },
				decls: 5,
				vars: 9,
				consts: [
					[
						"type",
						"button",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						3,
						"class"
					],
					[1, "chip-text"],
					["aria-hidden", "true"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "button", 0), K("click", function() {
						return t.toggle();
					}), M(1, iA, 1, 3, "i", 1), B(2, "span", 2), X(3), V(), M(4, aA, 1, 3, "i", 1), V()), e & 2 && (Y(t.chipClasses), W("disabled", t.disabled), j("aria-pressed", t.selected)("aria-label", t.ariaLabel || null)("aria-describedby", t.ariaDescribedby || null), k(), N(t.layout === "icon-left" ? 1 : -1), k(2), Z(t.label), k(), N(t.layout === "icon-right" ? 4 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	}, sA = ["*"], cA = class e {
		constructor() {
			this.label = "", this.type = "button", this.disabled = !1;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-control-button"]],
				inputs: {
					label: "label",
					type: "type",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					]
				},
				ngContentSelectors: sA,
				decls: 2,
				vars: 3,
				consts: [[
					1,
					"control-btn",
					3,
					"type",
					"disabled"
				]],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "button", 0), a9(1), V()), e & 2 && (W("type", t.type)("disabled", t.disabled), j("aria-label", t.label || null));
				},
				styles: ["[_nghost-%COMP%]{display:inline-flex}"],
				changeDetection: 1
			});
		}
	}, lA = [
		"Mo",
		"Di",
		"Mi",
		"Do",
		"Fr",
		"Sa",
		"So"
	], uA = [
		"Montag",
		"Dienstag",
		"Mittwoch",
		"Donnerstag",
		"Freitag",
		"Samstag",
		"Sonntag"
	], dA = [
		"Januar",
		"Februar",
		"März",
		"April",
		"Mai",
		"Juni",
		"Juli",
		"August",
		"September",
		"Oktober",
		"November",
		"Dezember"
	], fA = [
		"Jan",
		"Feb",
		"Mär",
		"Apr",
		"Mai",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Okt",
		"Nov",
		"Dez"
	], pA = (e) => String(e).padStart(2, "0");
	function mA(e) {
		return (e.getDay() + 6) % 7;
	}
	function hA(e, t) {
		return e != null && t != null && e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
	}
	function gA(e = /* @__PURE__ */ new Date()) {
		return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	}
	function _A(e, t, n) {
		let r = new Date(n, t - 1, e);
		return r.getFullYear() === n && r.getMonth() === t - 1 && r.getDate() === e ? r : null;
	}
	function vA(e) {
		let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e ?? "").trim());
		return t ? _A(Number(t[3]), Number(t[2]), Number(t[1])) : null;
	}
	function yA(e) {
		return `${e.getFullYear()}-${pA(e.getMonth() + 1)}-${pA(e.getDate())}`;
	}
	function bA(e) {
		return `${pA(e.getDate())}.${pA(e.getMonth() + 1)}.${e.getFullYear()}`;
	}
	function xA(e) {
		return `${uA[mA(e)]}, ${e.getDate()}. ${dA[e.getMonth()]} ${e.getFullYear()}`;
	}
	function SA(e, t = gA().getFullYear()) {
		let n = String(e);
		if (n.length === 4) return Number(n);
		let r = Math.floor(t / 100) * 100 + Number(n);
		return r > t ? r - 100 : r;
	}
	var CA = /* @__PURE__ */ new Set([
		".",
		":",
		",",
		" ",
		"/",
		"-"
	]), wA = [
		{
			size: 2,
			padAbove: 3,
			max: 31
		},
		{
			size: 2,
			padAbove: 1,
			max: 12
		},
		{ size: 4 }
	];
	function TA(e, t, n) {
		let r = [], i = "", a = 0, o = !1, s = (e) => {
			let n = t[a], o = e;
			n.size === 2 && (o.length === 1 && (o = `0${o}`), n.max != null && Number(o) > n.max && (o = String(n.max).padStart(2, "0"))), r.push(o), i = "", a += 1;
		};
		for (let n of String(e ?? "")) {
			if (a >= t.length) break;
			let e = t[a];
			n >= "0" && n <= "9" ? (o = !1, i === "" && e.padAbove != null && Number(n) > e.padAbove ? s(`0${n}`) : (i += n).length === e.size && s(i)) : CA.has(n) && (i === "" ? r.length > 0 && a < t.length && (o = !0) : (s(i), o = a < t.length));
		}
		let c = r[0] ?? "";
		for (let e = 1; e < r.length; e++) c += n[e - 1] + r[e];
		return i === "" ? o && r.length > 0 && r.length <= n.length && (c += n[r.length - 1]) : (r.length > 0 && (c += n[r.length - 1]), c += i), c;
	}
	function EA(e) {
		return TA(e, wA, [".", "."]);
	}
	function ej(e = {}) {
		let t = gA(e.today), n = new Date(t.getFullYear() - 100, 0, 1), r = new Date(t.getFullYear() + 10, 11, 31), i = e.minDate instanceof Date ? e.minDate : vA(e.minDate), a = e.maxDate instanceof Date ? e.maxDate : vA(e.maxDate), o = i ? new Date(i) : n, s = a ? new Date(a) : r;
		return o <= s ? {
			min: o,
			max: s
		} : {
			min: n,
			max: r
		};
	}
	function tj(e, t) {
		return e >= t.min && e <= t.max;
	}
	function nj(e, t, n) {
		let r = new Date(e, t, 1);
		return new Date(e, t + 1, 0) >= n.min && r <= n.max;
	}
	function rj(e, t) {
		return e < t.min ? new Date(t.min) : e > t.max ? new Date(t.max) : new Date(e);
	}
	function ij(e, t, n) {
		let r = new Date(e, t, 1), i = new Date(n.min.getFullYear(), n.min.getMonth(), 1), a = new Date(n.max.getFullYear(), n.max.getMonth(), 1);
		return r < i ? i : r > a ? a : r;
	}
	function aj(e, t) {
		return new Date(e.getFullYear(), e.getMonth(), e.getDate() + t);
	}
	function oj(e, t) {
		return new Date(e, t + 1, 0).getDate();
	}
	function sj(e, t) {
		let n = e.getFullYear(), r = e.getMonth() + t, i = (r % 12 + 12) % 12;
		return new Date(n, r, Math.min(e.getDate(), oj(n, i)));
	}
	function cj(e, t) {
		let n = new Date(e, t, 1), r = new Date(e, t, 1 - mA(n)), i = [];
		for (let e = 0; e < 6; e++) {
			let e = [];
			for (let n = 0; n < 7; n++) {
				let n = new Date(r);
				e.push({
					date: n,
					day: n.getDate(),
					outside: n.getMonth() !== t
				}), r.setDate(r.getDate() + 1);
			}
			i.push(e);
		}
		return i;
	}
	function lj(e) {
		return Array.from({ length: e.max.getFullYear() - e.min.getFullYear() + 1 }, (t, n) => e.min.getFullYear() + n);
	}
	function uj(e, t) {
		return {
			code: "dateRange",
			message: `Bitte wählen Sie ein Datum zwischen dem ${bA(t.min)} und dem ${bA(t.max)} aus.`,
			value: yA(e),
			minDate: yA(t.min),
			maxDate: yA(t.max)
		};
	}
	var dj = (e) => String(e).padStart(2, "0");
	function fj(e) {
		return `${dj(Math.floor(e / 60))}:${dj(e % 60)}`;
	}
	function pj(e) {
		let t = /^(\d{1,2}):(\d{2})$/.exec(String(e ?? "").trim());
		if (!t) return null;
		let n = Number(t[1]), r = Number(t[2]);
		return n <= 23 && r <= 59 ? n * 60 + r : null;
	}
	var mj = /* @__PURE__ */ new Set([
		".",
		":",
		",",
		" ",
		"/",
		"-"
	]), hj = [{
		size: 2,
		padAbove: 2,
		max: 23
	}, {
		size: 2,
		max: 59
	}];
	function gj(e) {
		let t = [], n = "", r = 0, i = !1, a = (e) => {
			let i = hj[r], a = e;
			a.length === 1 && (a = `0${a}`), Number(a) > i.max && (a = String(i.max).padStart(2, "0")), t.push(a), n = "", r += 1;
		};
		for (let o of String(e ?? "")) {
			if (r >= hj.length) break;
			let e = hj[r];
			o >= "0" && o <= "9" ? (i = !1, n === "" && e.padAbove != null && Number(o) > e.padAbove ? a(`0${o}`) : (n += o).length === e.size && a(n)) : mj.has(o) && (n === "" ? t.length > 0 && r < hj.length && (i = !0) : (a(n), i = r < hj.length));
		}
		let o = t[0] ?? "";
		return t.length > 1 && (o += `:${t[1]}`), n === "" ? i && t.length === 1 && (o += ":") : (t.length > 0 && (o += ":"), o += n), o;
	}
	function _j(e = 15) {
		let t = function(e) {
			let t = Number(e);
			return Number.isFinite(t) && t > 0 ? Math.max(1, Math.floor(t)) : 15;
		}(e), n = [];
		for (let e = 0; e < 1440; e += t) n.push(e);
		return n;
	}
	var vj = /* @__PURE__ */ new Set([
		".",
		":",
		",",
		" ",
		"/",
		"-"
	]), yj = [
		{
			size: 2,
			padAbove: 3,
			max: 31
		},
		{
			size: 2,
			padAbove: 1,
			max: 12
		},
		{ size: 4 }
	], bj = [{
		size: 2,
		padAbove: 2,
		max: 23
	}, {
		size: 2,
		max: 59
	}];
	function xj(e, t, n) {
		let r = [], i = "", a = 0, o = !1, s = (e) => {
			let n = t[a], o = e;
			n.size === 2 && (o.length === 1 && (o = `0${o}`), n.max != null && Number(o) > n.max && (o = String(n.max).padStart(2, "0"))), r.push(o), i = "", a += 1;
		};
		for (let n of e) {
			if (a >= t.length) break;
			let e = t[a];
			n >= "0" && n <= "9" ? (o = !1, i === "" && e.padAbove != null && Number(n) > e.padAbove ? s(`0${n}`) : (i += n).length === e.size && s(i)) : vj.has(n) && (i === "" ? r.length > 0 && a < t.length && (o = !0) : (s(i), o = a < t.length));
		}
		let c = r[0] ?? "";
		for (let e = 1; e < r.length; e++) c += n[e - 1] + r[e];
		return i === "" ? o && r.length > 0 && r.length <= n.length && (c += n[r.length - 1]) : (r.length > 0 && (c += n[r.length - 1]), c += i), c;
	}
	function Sj(e) {
		return xj(e, [...yj, ...bj], [
			".",
			".",
			", ",
			":"
		]);
	}
	var Cj = (e, t) => t.index, wj = (e, t) => t.date.getTime();
	function Tj(e, t) {
		if (e & 1 && (B(0, "span", 3), H(1, "i"), V()), e & 2) {
			let e = q();
			k(), Y(e.visualState === "success" ? "ph ph-check" : "ph ph-warning-circle");
		}
	}
	function Ej(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 8), K("click", function() {
				return E(e), D(q().clear());
			}), H(1, "i", 9), V();
		}
	}
	function eM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 31), K("click", function() {
				let t = E(e).$implicit;
				return D(q(4).selectMonth(t.index));
			}), H(1, "i", 32), B(2, "span"), X(3), V()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = q(4);
			J("selected", e.index === r.viewMonth), j("aria-selected", e.index === r.viewMonth)("tabindex", n === r.flyoutActiveIndex ? 0 : -1), k(3), Z(e.label);
		}
	}
	function tM(e, t) {
		e & 1 && P(0, eM, 4, 5, "button", 30, Cj), e & 2 && F(q(3).availableMonths);
	}
	function nM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 31), K("click", function() {
				let t = E(e).$implicit;
				return D(q(4).selectYear(t));
			}), H(1, "i", 32), B(2, "span"), X(3), V()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = q(4);
			J("selected", e === r.viewYear), j("aria-selected", e === r.viewYear)("tabindex", n === r.flyoutActiveIndex ? 0 : -1), k(3), Z(e);
		}
	}
	function rM(e, t) {
		e & 1 && P(0, nM, 4, 5, "button", 30, p7), e & 2 && F(q(3).years);
	}
	function iM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "div", 29), K("keydown", function(t) {
				return E(e), D(q(2).onFlyoutKeydown(t));
			}), M(1, tM, 2, 0)(2, rM, 2, 0), V();
		}
		if (e & 2) {
			let e = q(2);
			W("id", e.flyoutId), j("aria-label", e.flyout === "month" ? "Monat wählen" : "Jahr wählen"), k(), N(e.flyout === "month" ? 1 : 2);
		}
	}
	function aM(e, t) {
		if (e & 1 && (B(0, "th", 35), X(1), V()), e & 2) {
			let e = t.$implicit, n = t.$index;
			j("aria-label", q(3).weekdaysLong[n]), k(), Q(" ", e, " ");
		}
	}
	function oM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "td", 36)(1, "button", 37), K("click", function() {
				let t = E(e).$implicit;
				return D(q(4).onDayClick(t.date));
			}), X(2), V()();
		}
		if (e & 2) {
			let e = t.$implicit;
			j("aria-selected", e.isSelected), k(), J("outside", e.outside), W("disabled", e.disabled), j("tabindex", e.isFocusTarget ? 0 : -1)("aria-label", e.label)("aria-current", e.isToday ? "date" : null)("aria-pressed", e.isSelected)("aria-disabled", e.disabled), k(), Q(" ", e.day, " ");
		}
	}
	function sM(e, t) {
		if (e & 1 && (B(0, "tr", 34), P(1, oM, 3, 10, "td", 36, wj), V()), e & 2) {
			let e = t.$implicit;
			k(), F(e);
		}
	}
	function cM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "table", 33), K("keydown", function(t) {
				return E(e), D(q(2).onGridKeydown(t));
			}), B(1, "thead")(2, "tr", 34), P(3, aM, 2, 2, "th", 35, f7), V()(), B(5, "tbody"), P(6, sM, 3, 0, "tr", 34, f7), V()();
		}
		if (e & 2) {
			let e = q(2);
			j("aria-label", e.monthYearLabel), k(3), F(e.weekdaysShort), k(3), F(e.weeks);
		}
	}
	function lM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 31), K("click", function() {
				let t = E(e).$implicit;
				return D(q(3).selectTime(t));
			}), H(1, "i", 32), B(2, "span"), X(3), V()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = q(3);
			J("selected", e === r.draftTime), j("aria-selected", e === r.draftTime)("tabindex", n === r.timeActiveIndex ? 0 : -1), k(3), Z(r.formatTime(e));
		}
	}
	function uM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "div", 26)(1, "div", 38), K("keydown", function(t) {
				return E(e), D(q(2).onTimeKeydown(t));
			}), P(2, lM, 4, 5, "button", 30, p7), V()();
		}
		if (e & 2) {
			let e = q(2);
			k(), W("id", e.timeListId), k(), F(e.timeOptions);
		}
	}
	function dM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "div", 27)(1, "button", 39), K("click", function() {
				return E(e), D(q(2).cancel());
			}), X(2, " Abbrechen "), V(), B(3, "button", 39), K("click", function() {
				return E(e), D(q(2).confirm());
			}), X(4, " Bestätigen "), V()();
		}
	}
	function fM(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "div", 10), K("keydown", function(t) {
				return E(e), D(q().onDialogKeydown(t));
			}), B(1, "div", 11)(2, "div", 12)(3, "div", 13)(4, "div", 14)(5, "button", 15), K("click", function() {
				return E(e), D(q().shiftMonth(-1));
			}), H(6, "i", 16), V(), B(7, "button", 17), K("click", function() {
				return E(e), D(q().toggleFlyout("month"));
			}), X(8), H(9, "i", 18), V(), B(10, "button", 19), K("click", function() {
				return E(e), D(q().shiftMonth(1));
			}), H(11, "i", 20), V()(), B(12, "div", 14)(13, "button", 21), K("click", function() {
				return E(e), D(q().shiftYear(-1));
			}), H(14, "i", 16), V(), B(15, "button", 22), K("click", function() {
				return E(e), D(q().toggleFlyout("year"));
			}), X(16), H(17, "i", 18), V(), B(18, "button", 23), K("click", function() {
				return E(e), D(q().shiftYear(1));
			}), H(19, "i", 20), V()()(), M(20, iM, 3, 3, "div", 24)(21, cM, 8, 1, "table", 25), V(), M(22, uM, 4, 1, "div", 26), V(), M(23, dM, 5, 0, "div", 27), B(24, "div", 28), X(25), V()();
		}
		if (e & 2) {
			let e = q();
			J("with-time", e.withTime), W("id", e.dialogId), j("aria-label", e.dialogLabel), k(5), W("disabled", e.flyout === "year" || !e.canShiftMonth(-1)), k(2), J("active", e.flyout === "month"), W("disabled", e.flyout === "year"), j("aria-expanded", e.flyout === "month")("aria-controls", e.flyout === "month" ? e.flyoutId : null)("aria-label", "Monat wählen, " + e.monthsLong[e.viewMonth]), k(), Q(" ", e.monthsShort[e.viewMonth], " "), k(), J("ph-caret-up", e.flyout === "month")("ph-caret-down", e.flyout !== "month"), k(), W("disabled", e.flyout === "year" || !e.canShiftMonth(1)), k(3), W("disabled", e.flyout === "month" || !e.canShiftYear(-1)), k(2), J("active", e.flyout === "year"), W("disabled", e.flyout === "month"), j("aria-expanded", e.flyout === "year")("aria-controls", e.flyout === "year" ? e.flyoutId : null)("aria-label", "Jahr wählen, " + e.viewYear), k(), Q(" ", e.viewYear, " "), k(), J("ph-caret-up", e.flyout === "year")("ph-caret-down", e.flyout !== "year"), k(), W("disabled", e.flyout === "month" || !e.canShiftYear(1)), k(2), N(e.flyout === "none" ? 21 : 20), k(2), N(e.withTime ? 22 : -1), k(), N(e.flyout === "none" || e.withTime ? 23 : -1), k(2), Z(e.liveMessage);
		}
	}
	var pM = /^(\d{4}-\d{2}-\d{2})(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/, mM = 0, hM = class e {
		constructor() {
			this.cdr = S(fC), this.hostRef = S(gh), this.uid = mM++, this.name = "", this.placeholder = "tt.mm.jjjj", this.state = "default", this.required = !1, this.disabled = !1, this.formDisabled = !1, this.readonly = !1, this.withTimeMode = !1, this.minuteStep = 15, this.valueChange = new O(), this.validationErrorChange = new O(), this.weekdaysShort = lA, this.weekdaysLong = uA, this.monthsShort = fA, this.monthsLong = dA, this.open = !1, this.inputText = "", this.liveMessage = "", this.validationError = null, this.flyout = "none", this.flyoutActiveIndex = 0, this.draftTime = null, this.timeActiveIndex = 0, this.selected = null, this.selectedTime = null, this.draft = null, this.focused = this.startOfToday(), this.viewYear = this.focused.getFullYear(), this.viewMonth = this.focused.getMonth(), this.today = this.startOfToday(), this.customMinDate = "", this.customMaxDate = "", this.rawValue = "", this.rangeStart = new Date(this.today.getFullYear() - 100, 0, 1), this.rangeEnd = new Date(this.today.getFullYear() + 10, 11, 31), this.years = this.buildYears(), this.cachedTimeOptions = [], this.cachedTimeStep = 0, this.onChange = () => {}, this.onTouched = () => {}, this.onValidatorChange = () => {}, this.formatTime = fj;
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		set withTime(e) {
			this.withTimeMode = e, this.applyValue(this.rawValue);
		}
		get withTime() {
			return this.withTimeMode;
		}
		set minDate(e) {
			this.customMinDate = this.normalizeBound(e, "minDate"), this.updateRange();
		}
		get minDate() {
			return this.customMinDate;
		}
		set maxDate(e) {
			this.customMaxDate = this.normalizeBound(e, "maxDate"), this.updateRange();
		}
		get maxDate() {
			return this.customMaxDate;
		}
		set value(e) {
			this.rawValue = this.normalizeValue(e), this.applyValue(this.rawValue);
		}
		get value() {
			return this.serialize(this.selected, this.selectedTime);
		}
		get range() {
			return {
				min: this.rangeStart,
				max: this.rangeEnd
			};
		}
		get base() {
			return `dguv-datepicker-${this.uid}`;
		}
		get dialogId() {
			return `${this.base}-dialog`;
		}
		get flyoutId() {
			return `${this.base}-flyout`;
		}
		get timeListId() {
			return `${this.base}-time`;
		}
		get visualState() {
			return this.validationError ? "error" : this.state;
		}
		get isReadonly() {
			return this.readonly && !this.isDisabled;
		}
		get monthYearLabel() {
			return `${dA[this.viewMonth]} ${this.viewYear}`;
		}
		get dialogLabel() {
			return (this.withTime ? "Datum und Uhrzeit wählen, " : "Datum wählen, ") + this.monthYearLabel;
		}
		get effectivePlaceholder() {
			return this.withTime && this.placeholder === "tt.mm.jjjj" ? "tt.mm.jjjj, hh:mm" : this.placeholder;
		}
		get timeOptions() {
			return this.cachedTimeStep !== this.minuteStep && (this.cachedTimeOptions = _j(this.minuteStep), this.cachedTimeStep = this.minuteStep), this.cachedTimeOptions;
		}
		get availableMonths() {
			return dA.map((e, t) => ({
				index: t,
				label: e
			})).filter((e) => this.isMonthInRange(this.viewYear, e.index));
		}
		get weeks() {
			return cj(this.viewYear, this.viewMonth).map((e) => e.map((e) => {
				let t = e.date;
				return {
					date: t,
					day: e.day,
					outside: e.outside,
					isToday: hA(t, this.today),
					isSelected: hA(t, this.draft),
					disabled: !this.isDateInRange(t),
					isFocusTarget: hA(t, this.focused),
					label: this.longLabel(t)
				};
			}));
		}
		onInput(e) {
			let t = e.target, n = this.withTime ? Sj(t.value) : EA(t.value);
			t.value !== n && (t.value = n), this.inputText = n;
			let r = this.parseField(n);
			(!n.trim() || r && this.isDateInRange(r.date)) && this.clearValidationError();
		}
		onInputBlur() {
			this.onTouched();
			let e = this.inputText.trim();
			if (!e) {
				this.commit(null, null);
				return;
			}
			let t = this.parseField(e);
			t ? this.isDateInRange(t.date) ? this.commit(t.date, t.minutes) : this.setValidationError(this.buildDateRangeError(t.date)) : this.setValidationError({
				code: "invalidDate",
				message: "Bitte geben Sie ein gültiges Datum ein.",
				value: e
			});
		}
		clear() {
			this.commit(null, null), this.focusInput();
		}
		toggle() {
			this.isDisabled || this.readonly || (this.open ? this.cancel() : this.openPopover());
		}
		openPopover() {
			let e = this.selected && this.isDateInRange(this.selected) ? this.selected : null, t = this.clampDate(e ?? this.today);
			this.draft = e, this.draftTime = this.selectedTime, this.focused = new Date(t), this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth(), this.flyout = "none", this.timeActiveIndex = this.initialTimeIndex(), this.open = !0, this.announce(this.monthYearLabel), this.focusActiveCellSoon(), this.withTime && this.scrollTimeIntoView();
		}
		confirm() {
			this.commit(this.draft, this.draftTime), this.closePopover();
		}
		cancel() {
			this.draft = this.selected, this.draftTime = this.selectedTime, this.closePopover();
		}
		closePopover() {
			this.open && (this.open = !1, this.flyout = "none", this.focusToggle());
		}
		onEscape() {
			this.open && (this.flyout === "none" ? this.cancel() : this.closeFlyout());
		}
		onDocumentPointerDown(e) {
			this.open && !this.hostRef.nativeElement.contains(e.target) && this.cancel();
		}
		canShiftMonth(e) {
			let t = this.clampView(this.viewYear, this.viewMonth + e);
			return t.getFullYear() !== this.viewYear || t.getMonth() !== this.viewMonth;
		}
		canShiftYear(e) {
			let t = this.clampView(this.viewYear + e, this.viewMonth);
			return t.getFullYear() !== this.viewYear || t.getMonth() !== this.viewMonth;
		}
		shiftMonth(e) {
			this.setView(this.viewYear, this.viewMonth + e);
		}
		shiftYear(e) {
			this.setView(this.viewYear + e, this.viewMonth);
		}
		setView(e, t) {
			let n = this.clampView(e, t);
			this.viewYear = n.getFullYear(), this.viewMonth = n.getMonth();
			let r = Math.min(this.focused.getDate(), this.daysInMonth(this.viewYear, this.viewMonth));
			this.focused = this.clampDate(new Date(this.viewYear, this.viewMonth, r)), this.announce(this.monthYearLabel);
		}
		toggleFlyout(e) {
			this.flyout === e ? this.closeFlyout() : this.openFlyout(e);
		}
		openFlyout(e) {
			this.flyout = e, this.flyoutActiveIndex = e === "month" ? Math.max(0, this.availableMonths.findIndex((e) => e.index === this.viewMonth)) : Math.max(0, this.years.indexOf(this.viewYear)), this.announce(e === "month" ? "Monat wählen" : "Jahr wählen"), this.focusFlyoutOptionSoon();
		}
		closeFlyout() {
			let e = this.flyout;
			if (e === "none") return;
			this.flyout = "none";
			let t = e === "month" ? ".datepicker-month-trigger" : ".datepicker-year-trigger";
			setTimeout(() => {
				this.hostRef.nativeElement.querySelector(t)?.focus();
			});
		}
		selectMonth(e) {
			this.isMonthInRange(this.viewYear, e) && (this.setView(this.viewYear, e), this.closeFlyout());
		}
		selectYear(e) {
			this.setView(e, this.viewMonth), this.closeFlyout();
		}
		onFlyoutKeydown(e) {
			let t = this.flyout === "month" ? this.availableMonths.length : this.years.length, n = this.flyoutActiveIndex;
			switch (e.key) {
				case "ArrowDown":
					n = Math.min(t - 1, this.flyoutActiveIndex + 1);
					break;
				case "ArrowUp":
					n = Math.max(0, this.flyoutActiveIndex - 1);
					break;
				case "Home":
					n = 0;
					break;
				case "End":
					n = t - 1;
					break;
				default: return;
			}
			e.preventDefault(), this.flyoutActiveIndex = n, this.focusFlyoutOptionSoon();
		}
		focusFlyoutOptionSoon() {
			setTimeout(() => {
				let e = this.hostRef.nativeElement.querySelector(".picker-option[tabindex=\"0\"]");
				e && (e.scrollIntoView({ block: "center" }), e.focus({ preventScroll: !0 }));
			});
		}
		buildYears() {
			return lj(this.range);
		}
		selectTime(e) {
			this.draftTime = e, this.timeActiveIndex = this.timeOptions.indexOf(e), this.announce(`Uhrzeit ${this.formatTime(e)}`);
		}
		onTimeKeydown(e) {
			let t = this.timeOptions.length, n = this.timeActiveIndex;
			switch (e.key) {
				case "ArrowDown":
					n = Math.min(t - 1, this.timeActiveIndex + 1);
					break;
				case "ArrowUp":
					n = Math.max(0, this.timeActiveIndex - 1);
					break;
				case "Home":
					n = 0;
					break;
				case "End":
					n = t - 1;
					break;
				default: return;
			}
			e.preventDefault(), this.timeActiveIndex = n, this.focusTimeOptionSoon();
		}
		initialTimeIndex() {
			let e = this.timeOptions, t = this.draftTime ?? this.currentMinutes(), n = e.indexOf(t);
			if (n >= 0) return n;
			let r = this.minuteStep > 0 ? this.minuteStep : 15;
			return Math.max(0, Math.min(e.length - 1, Math.round(t / r)));
		}
		currentMinutes() {
			let e = /* @__PURE__ */ new Date();
			return e.getHours() * 60 + e.getMinutes();
		}
		focusTimeOptionSoon() {
			setTimeout(() => {
				let e = this.hostRef.nativeElement.querySelector(".datepicker-time-list .picker-option[tabindex=\"0\"]");
				e && (e.scrollIntoView({ block: "nearest" }), e.focus({ preventScroll: !0 }));
			});
		}
		scrollTimeIntoView() {
			setTimeout(() => {
				this.hostRef.nativeElement.querySelector(".datepicker-time-list .picker-option[tabindex=\"0\"]")?.scrollIntoView({ block: "center" });
			});
		}
		onDayClick(e) {
			this.isDateInRange(e) && this.selectDay(e);
		}
		onGridKeydown(e) {
			let t = null;
			switch (e.key) {
				case "ArrowLeft":
					t = this.addDays(this.focused, -1);
					break;
				case "ArrowRight":
					t = this.addDays(this.focused, 1);
					break;
				case "ArrowUp":
					t = this.addDays(this.focused, -7);
					break;
				case "ArrowDown":
					t = this.addDays(this.focused, 7);
					break;
				case "Home":
					t = this.addDays(this.focused, -mA(this.focused));
					break;
				case "End":
					t = this.addDays(this.focused, 6 - mA(this.focused));
					break;
				case "PageUp":
					t = this.addMonths(this.focused, e.shiftKey ? -12 : -1);
					break;
				case "PageDown":
					t = this.addMonths(this.focused, e.shiftKey ? 12 : 1);
					break;
				case "Enter":
				case " ":
					e.preventDefault(), this.selectDay(this.focused), this.withTime || this.confirm();
					return;
				default: return;
			}
			e.preventDefault(), this.moveFocus(t), this.focusActiveCellSoon();
		}
		moveFocus(e) {
			let t = this.clampDate(e);
			this.focused = t, this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth(), this.announce(this.longLabel(t));
		}
		selectDay(e) {
			this.isDateInRange(e) && (this.draft = e, this.focused = e, this.viewYear = e.getFullYear(), this.viewMonth = e.getMonth(), this.announce(this.longLabel(e)));
		}
		onDialogKeydown(e) {
			if (e.key !== "Tab") return;
			let t = this.dialogFocusables();
			if (t.length === 0) return;
			let n = t[0], r = t[t.length - 1], i = this.hostRef.nativeElement.ownerDocument.activeElement;
			e.shiftKey && i === n ? (e.preventDefault(), r.focus()) : !e.shiftKey && i === r && (e.preventDefault(), n.focus());
		}
		dialogFocusables() {
			let e = this.hostRef.nativeElement.querySelector(".datepicker-popover");
			return e ? Array.from(e.querySelectorAll("button:not([disabled]):not([tabindex=\"-1\"]), select:not([disabled]), [tabindex]:not([tabindex=\"-1\"])")) : [];
		}
		focusActiveCellSoon() {
			setTimeout(() => {
				this.hostRef.nativeElement.querySelector(".datepicker-day[tabindex=\"0\"]")?.focus();
			});
		}
		focusToggle() {
			setTimeout(() => {
				this.hostRef.nativeElement.querySelector(".datepicker-toggle")?.focus();
			});
		}
		focusInput() {
			setTimeout(() => {
				this.hostRef.nativeElement.querySelector(".datepicker-input")?.focus();
			});
		}
		commit(e, t) {
			if (e && !this.isDateInRange(e)) return;
			this.clearValidationError(), this.withTime && e && t == null && (t = 0), this.selected = e, this.selectedTime = this.withTime && e ? t : null, this.draft = e, this.draftTime = this.selectedTime, this.inputText = this.formatField(e, this.selectedTime), e && (this.viewYear = e.getFullYear(), this.viewMonth = e.getMonth(), this.focused = new Date(e));
			let n = this.serialize(e, this.selectedTime);
			this.rawValue = n, this.valueChange.emit(n), this.onChange(n);
		}
		normalizeBound(e, t) {
			if (e == null) return "";
			if (e instanceof Date) return Number.isNaN(e.getTime()) ? (this.warnInvalidDateInput(t, e), "") : yA(e);
			let n = String(e).trim();
			if (!n) return "";
			let r = pM.exec(n), i = r ? vA(r[1]) : null;
			return i ? yA(i) : (this.warnInvalidDateInput(t, n), "");
		}
		normalizeValue(e) {
			if (e == null) return "";
			if (e instanceof Date) {
				if (Number.isNaN(e.getTime())) return this.warnInvalidDateInput("value", e), "";
				let t = e.getHours() * 60 + e.getMinutes();
				return `${yA(e)}T${this.formatTime(t)}`;
			}
			let t = String(e).trim();
			return t ? pM.test(t) ? t : (this.warnInvalidDateInput("value", t), "") : "";
		}
		warnInvalidDateInput(e, t) {
			if (!ow()) return;
			let n = t instanceof Date ? "Invalid Date" : `"${t}"`;
			console.warn(`[dguv-datepicker] ${e}: ${n} ist kein gültiges Datum. Erwartet wird ISO (\`yyyy-mm-dd\`, im DateTime-Modus \`yyyy-mm-ddThh:mm\`) oder ein Date-Objekt. Der Wert wird ignoriert.`);
		}
		applyValue(e) {
			this.clearValidationError();
			let { date: t, minutes: n } = this.parseValue(e);
			this.selected = t, this.selectedTime = t ? n : null, this.draft = t, this.draftTime = this.selectedTime, this.inputText = this.formatField(t, this.selectedTime), t && (this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth(), this.focused = new Date(t));
		}
		announce(e) {
			this.liveMessage = e;
		}
		startOfToday() {
			return gA();
		}
		updateRange() {
			let e = ej({
				minDate: this.customMinDate,
				maxDate: this.customMaxDate,
				today: this.today
			});
			this.rangeStart = e.min, this.rangeEnd = e.max, this.years = this.buildYears(), this.applyValue(this.rawValue);
			let t = this.clampDate(this.selected ?? this.focused ?? this.today);
			this.focused = t, this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth();
		}
		buildDateRangeError(e) {
			return uj(e, this.range);
		}
		setValidationError(e) {
			this.validationError = e, this.validationErrorChange.emit(e), this.onValidatorChange(), this.cdr.markForCheck();
		}
		clearValidationError() {
			this.validationError && (this.validationError = null, this.validationErrorChange.emit(null), this.onValidatorChange(), this.cdr.markForCheck());
		}
		isDateInRange(e) {
			return tj(e, this.range);
		}
		isMonthInRange(e, t) {
			return nj(e, t, this.range);
		}
		clampDate(e) {
			return rj(e, this.range);
		}
		clampView(e, t) {
			return ij(e, t, this.range);
		}
		addDays(e, t) {
			return aj(e, t);
		}
		addMonths(e, t) {
			return sj(e, t);
		}
		daysInMonth(e, t) {
			return oj(e, t);
		}
		toISO(e) {
			return yA(e);
		}
		formatDE(e) {
			return bA(e);
		}
		serialize(e, t) {
			return e ? this.withTime ? `${this.toISO(e)}T${this.formatTime(t ?? 0)}` : this.toISO(e) : "";
		}
		formatField(e, t) {
			return e ? this.withTime ? `${this.formatDE(e)}, ${this.formatTime(t ?? 0)}` : this.formatDE(e) : "";
		}
		longLabel(e) {
			return xA(e);
		}
		parseValue(e) {
			let t = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/.exec((e ?? "").trim());
			if (!t) return {
				date: null,
				minutes: null
			};
			let n = this.buildDate(Number(t[3]), Number(t[2]), Number(t[1])), r = n && this.isDateInRange(n) ? n : null;
			return {
				date: r,
				minutes: r ? this.toMinutes(t[4], t[5]) : null
			};
		}
		parseField(e) {
			let t = /^(\d{1,2})\.(\d{1,2})\.(\d{4}|\d{2})(?:[,\s]+(\d{1,2}):(\d{2}))?$/.exec(e.trim());
			if (!t) return null;
			let n = this.buildDate(Number(t[1]), Number(t[2]), this.expandYear(t[3]));
			if (!n) return null;
			let r = this.toMinutes(t[4], t[5]);
			return t[4] != null && r == null ? null : {
				date: n,
				minutes: r
			};
		}
		expandYear(e) {
			return SA(e, this.today.getFullYear());
		}
		toMinutes(e, t) {
			if (e == null || t == null) return null;
			let n = Number(e), r = Number(t);
			return n <= 23 && r <= 59 ? n * 60 + r : null;
		}
		buildDate(e, t, n) {
			return _A(e, t, n);
		}
		writeValue(e) {
			this.rawValue = this.normalizeValue(e), this.applyValue(this.rawValue), this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		validate(e) {
			if (!this.validationError) return null;
			let t = this.validationError, { code: n } = t, r = g(t, ["code"]);
			return { [n]: r };
		}
		registerOnValidatorChange(e) {
			this.onValidatorChange = e;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-datepicker"]],
				hostBindings: function(e, t) {
					e & 1 && G("keydown.escape", function() {
						return t.onEscape();
					})("pointerdown", function(e) {
						return t.onDocumentPointerDown(e);
					}, x1);
				},
				inputs: {
					name: "name",
					placeholder: "placeholder",
					state: "state",
					required: [
						2,
						"required",
						"required",
						$
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					readonly: [
						2,
						"readonly",
						"readonly",
						$
					],
					withTime: [
						2,
						"withTime",
						"withTime",
						$
					],
					minuteStep: [
						2,
						"minuteStep",
						"minuteStep",
						rw
					],
					minDate: "minDate",
					maxDate: "maxDate",
					value: "value"
				},
				outputs: {
					valueChange: "valueChange",
					validationErrorChange: "validationErrorChange"
				},
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}, {
					provide: aD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 8,
				vars: 18,
				consts: [
					[1, "datepicker"],
					[1, "datepicker-field"],
					[
						"type",
						"text",
						"inputmode",
						"numeric",
						"autocomplete",
						"off",
						1,
						"datepicker-input",
						3,
						"input",
						"blur",
						"name",
						"value",
						"placeholder",
						"disabled",
						"required"
					],
					[
						"aria-hidden",
						"true",
						1,
						"datepicker-state-icon"
					],
					[
						"type",
						"button",
						"aria-label",
						"Eingabe löschen",
						1,
						"datepicker-clear"
					],
					[
						"type",
						"button",
						"aria-haspopup",
						"dialog",
						1,
						"datepicker-toggle",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-calendar-blank"
					],
					[
						"role",
						"dialog",
						"aria-modal",
						"false",
						1,
						"datepicker-popover",
						"spacious",
						3,
						"id",
						"with-time"
					],
					[
						"type",
						"button",
						"aria-label",
						"Eingabe löschen",
						1,
						"datepicker-clear",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-x"
					],
					[
						"role",
						"dialog",
						"aria-modal",
						"false",
						1,
						"datepicker-popover",
						"spacious",
						3,
						"keydown",
						"id"
					],
					[1, "datepicker-main"],
					[1, "datepicker-calendar"],
					[
						1,
						"datepicker-nav",
						"small"
					],
					[1, "datepicker-nav-group"],
					[
						"type",
						"button",
						"aria-label",
						"Vorheriger Monat",
						1,
						"btn",
						"btn-text",
						"icon-only",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-left"
					],
					[
						"type",
						"button",
						"aria-haspopup",
						"listbox",
						1,
						"btn",
						"btn-text",
						"icon-right",
						"compact",
						"datepicker-nav-trigger",
						"datepicker-month-trigger",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph"
					],
					[
						"type",
						"button",
						"aria-label",
						"Nächster Monat",
						1,
						"btn",
						"btn-text",
						"icon-only",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-right"
					],
					[
						"type",
						"button",
						"aria-label",
						"Vorheriges Jahr",
						1,
						"btn",
						"btn-text",
						"icon-only",
						3,
						"click",
						"disabled"
					],
					[
						"type",
						"button",
						"aria-haspopup",
						"listbox",
						1,
						"btn",
						"btn-text",
						"icon-right",
						"compact",
						"datepicker-nav-trigger",
						"datepicker-year-trigger",
						3,
						"click",
						"disabled"
					],
					[
						"type",
						"button",
						"aria-label",
						"Nächstes Jahr",
						1,
						"btn",
						"btn-text",
						"icon-only",
						3,
						"click",
						"disabled"
					],
					[
						"role",
						"listbox",
						1,
						"datepicker-flyout",
						"regular",
						3,
						"id"
					],
					[
						"role",
						"grid",
						1,
						"datepicker-grid"
					],
					[1, "datepicker-time"],
					[
						1,
						"datepicker-actions",
						"small"
					],
					[
						"aria-live",
						"polite",
						1,
						"dp-visually-hidden"
					],
					[
						"role",
						"listbox",
						1,
						"datepicker-flyout",
						"regular",
						3,
						"keydown",
						"id"
					],
					[
						"type",
						"button",
						"role",
						"option",
						1,
						"picker-option",
						3,
						"selected"
					],
					[
						"type",
						"button",
						"role",
						"option",
						1,
						"picker-option",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-check",
						"picker-option-check"
					],
					[
						"role",
						"grid",
						1,
						"datepicker-grid",
						3,
						"keydown"
					],
					["role", "row"],
					[
						"scope",
						"col",
						"role",
						"columnheader"
					],
					["role", "gridcell"],
					[
						"type",
						"button",
						1,
						"datepicker-day",
						3,
						"click",
						"disabled"
					],
					[
						"role",
						"listbox",
						"aria-label",
						"Uhrzeit wählen",
						1,
						"datepicker-time-list",
						"regular",
						3,
						"keydown",
						"id"
					],
					[
						"type",
						"button",
						1,
						"btn",
						"btn-text",
						3,
						"click"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "div", 0)(1, "div", 1)(2, "input", 2), K("input", function(e) {
						return t.onInput(e);
					})("blur", function() {
						return t.onInputBlur();
					}), V(), M(3, Tj, 2, 2, "span", 3), M(4, Ej, 2, 0, "button", 4), B(5, "button", 5), K("click", function() {
						return t.toggle();
					}), H(6, "i", 6), V()(), M(7, fM, 26, 34, "div", 7), V()), e & 2 && (J("open", t.open), k(), j("data-state", t.visualState === "default" ? null : t.visualState), k(), W("name", t.name || null)("value", t.inputText)("placeholder", t.effectivePlaceholder)("disabled", t.isDisabled)("required", t.required), j("maxlength", t.withTime ? 17 : 10)("readonly", t.isReadonly ? "" : null)("aria-invalid", t.visualState === "error" ? "true" : null), k(), N(t.visualState === "success" || t.visualState === "error" ? 3 : -1), k(), N(t.inputText && !t.isDisabled && !t.readonly ? 4 : -1), k(), W("disabled", t.isDisabled || t.readonly), j("aria-label", t.open ? "Kalender schließen" : "Kalender öffnen")("aria-expanded", t.open)("aria-controls", t.open ? t.dialogId : null), k(2), N(t.open ? 7 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, gM = class e {
		constructor() {
			this.color = "default", this.role = "separator";
		}
		get hostClasses() {
			let e = ["divider"];
			return this.color !== "default" && e.push(this.color), e.join(" ");
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-divider"]],
				hostVars: 3,
				hostBindings: function(e, t) {
					e & 2 && (j("role", t.role), Y(t.hostClasses));
				},
				inputs: { color: "color" },
				decls: 0,
				vars: 0,
				template: function(e, t) {},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, _M = ["*"];
	function vM(e, t) {
		e & 1 && (B(0, "span", 1), X(1, " *"), V());
	}
	function yM(e, t) {
		if (e & 1 && (B(0, "p", 4), X(1), V()), e & 2) {
			let e = q(2);
			W("id", e.errorMessageId), k(), Z(e.errorMessages[0]);
		}
	}
	function bM(e, t) {
		if (e & 1 && (B(0, "li"), X(1), V()), e & 2) {
			let e = t.$implicit;
			k(), Z(e);
		}
	}
	function xM(e, t) {
		if (e & 1 && (B(0, "ul", 5), P(1, bM, 2, 1, "li", null, f7), V()), e & 2) {
			let e = q(2);
			W("id", e.errorMessageId), k(), F(e.errorMessages);
		}
	}
	function SM(e, t) {
		if (e & 1 && M(0, yM, 2, 2, "p", 4)(1, xM, 3, 1, "ul", 5), e & 2) {
			let e = q();
			N(e.errorMessages.length === 1 ? 0 : e.errorMessages.length > 1 ? 1 : -1);
		}
	}
	function CM(e, t) {
		if (e & 1 && (B(0, "p", 2), X(1), V()), e & 2) {
			let e = q();
			W("id", e.inputMessageId), k(), Z(e.inputMessages[0]);
		}
	}
	function wM(e, t) {
		if (e & 1 && (B(0, "li"), X(1), V()), e & 2) {
			let e = t.$implicit;
			k(), Z(e);
		}
	}
	function TM(e, t) {
		if (e & 1 && (B(0, "ul", 3), P(1, wM, 2, 1, "li", null, f7), V()), e & 2) {
			let e = q();
			W("id", e.inputMessageId), k(), F(e.inputMessages);
		}
	}
	var EM = 0, eN = class e {
		constructor() {
			this.generatedId = `dguv-fieldset-${EM++}`, this.legend = "", this.state = "default", this.inputMessage = "", this.errorMessage = "", this.required = !1, this.disabled = !1;
		}
		get inputMessages() {
			return tN(this.inputMessage);
		}
		get errorMessages() {
			return this.state === "error" ? tN(this.errorMessage) : [];
		}
		get inputMessageId() {
			return `${this.generatedId}-message`;
		}
		get errorMessageId() {
			return `${this.generatedId}-error`;
		}
		get describedBy() {
			let e = [];
			return this.errorMessages.length && e.push(this.errorMessageId), this.inputMessages.length && e.push(this.inputMessageId), e.length ? e.join(" ") : null;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-fieldset"]],
				inputs: {
					legend: "legend",
					state: "state",
					inputMessage: "inputMessage",
					errorMessage: "errorMessage",
					required: [
						2,
						"required",
						"required",
						$
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					]
				},
				ngContentSelectors: _M,
				decls: 8,
				vars: 10,
				consts: [
					[
						1,
						"form-group",
						3,
						"disabled"
					],
					["aria-hidden", "true"],
					[
						1,
						"input-message",
						3,
						"id"
					],
					[
						1,
						"input-message",
						"form-message-list",
						3,
						"id"
					],
					[
						1,
						"error-message",
						3,
						"id"
					],
					[
						1,
						"error-message",
						"form-message-list",
						3,
						"id"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "fieldset", 0)(1, "legend"), X(2), M(3, vM, 2, 0, "span", 1), V(), a9(4), M(5, SM, 2, 1), M(6, CM, 2, 2, "p", 2)(7, TM, 3, 1, "ul", 3), V()), e & 2 && (J("error", t.state === "error")("disabled", t.disabled), W("disabled", t.disabled), j("aria-describedby", t.describedBy), k(2), Q(" ", t.legend, " "), k(), N(t.required ? 3 : -1), k(2), N(t.state === "error" ? 5 : -1), k(), N(t.inputMessages.length === 1 ? 6 : t.inputMessages.length > 1 ? 7 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function tN(e) {
		return (Array.isArray(e) ? e : [e]).filter((e) => !!e);
	}
	var nN = ["tip"], rN = ["*"];
	function iN(e, t) {
		e & 1 && H(0, "span", 2), e & 2 && W("innerHTML", q().textHtml, g1);
	}
	function aN(e, t) {
		e & 1 && X(0), e & 2 && Q(" ", q().text, " ");
	}
	var oN = 0, sN = class e {
		constructor(e, t) {
			this.host = e, this.renderer = t, this.text = "", this.textHtml = "", this.align = "center", this.tooltipId = `dguv-tooltip-${oN++}`, this.visible = !1, this.placement = "top", this.dismissed = !1;
		}
		ngAfterViewInit() {
			let e = this.host.nativeElement.querySelector("button, a[href], input, select, textarea, [tabindex]") ?? this.firstTriggerChild();
			if (e) {
				let t = e.getAttribute("aria-describedby"), n = t ? t.split(/\s+/) : [];
				n.includes(this.tooltipId) || n.push(this.tooltipId), this.renderer.setAttribute(e, "aria-describedby", n.join(" "));
			}
		}
		onMouseEnter() {
			this.dismissed || this.show();
		}
		onMouseLeave() {
			this.hide(), this.dismissed = !1;
		}
		onFocusIn() {
			this.dismissed || this.show();
		}
		onFocusOut() {
			this.hide(), this.dismissed = !1;
		}
		onEscape() {
			this.visible && (this.hide(), this.dismissed = !0);
		}
		show() {
			this.updatePlacement(), this.visible = !0;
		}
		hide() {
			this.visible = !1;
		}
		updatePlacement() {
			let e = this.host.nativeElement.getBoundingClientRect(), t = this.tip.nativeElement.offsetHeight, n = e.top, r = window.innerHeight - e.bottom;
			this.placement = n < t + 12 && r > n ? "bottom" : "top";
		}
		firstTriggerChild() {
			return Array.from(this.host.nativeElement.children).find((e) => e !== this.tip.nativeElement) ?? null;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)(yb(gh), yb(tb));
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-tooltip"]],
				viewQuery: function(e, t) {
					if (e & 1 && s9(nN, 7), e & 2) {
						let e;
						c9(e = l9()) && (t.tip = e.first);
					}
				},
				hostBindings: function(e, t) {
					e & 1 && G("mouseenter", function() {
						return t.onMouseEnter();
					})("mouseleave", function() {
						return t.onMouseLeave();
					})("focusin", function() {
						return t.onFocusIn();
					})("focusout", function() {
						return t.onFocusOut();
					})("keydown.escape", function() {
						return t.onEscape();
					});
				},
				inputs: {
					text: "text",
					textHtml: "textHtml",
					align: "align"
				},
				ngContentSelectors: rN,
				decls: 5,
				vars: 12,
				consts: [
					["tip", ""],
					[
						"role",
						"tooltip",
						1,
						"tooltip",
						3,
						"id"
					],
					[
						1,
						"rich-text",
						3,
						"innerHTML"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(), a9(0), B(1, "span", 1, 0), M(3, iN, 1, 1, "span", 2)(4, aN, 1, 1), V()), e & 2 && (k(), J("align-left", t.align === "left")("align-center", t.align === "center")("align-right", t.align === "right")("is-visible", t.visible)("is-below", t.placement === "bottom"), W("id", t.tooltipId), k(2), N(t.textHtml ? 3 : 4));
				},
				styles: ["[_nghost-%COMP%]{position:relative;display:inline-flex}[_nghost-%COMP%]   .tooltip[_ngcontent-%COMP%]{position:absolute;bottom:calc(100% + var(--%NS%ref-size-08));opacity:0;visibility:hidden;transition:opacity .15s ease,visibility .15s ease}[_nghost-%COMP%]   .tooltip.is-visible[_ngcontent-%COMP%]{opacity:1;visibility:visible}[_nghost-%COMP%]   .tooltip.align-center[_ngcontent-%COMP%]{left:50%;transform:translate(-50%)}[_nghost-%COMP%]   .tooltip.align-left[_ngcontent-%COMP%]{left:0}[_nghost-%COMP%]   .tooltip.align-right[_ngcontent-%COMP%]{right:0}[_nghost-%COMP%]   .tooltip.is-below[_ngcontent-%COMP%]{top:calc(100% + var(--%NS%ref-size-08));bottom:auto}[_nghost-%COMP%]   .tooltip.is-below[_ngcontent-%COMP%]:after{top:auto;bottom:100%;border-top:0;border-bottom:var(--%NS%ref-size-08) solid var(--%NS%sys-color-surface-inverted-neutral-fill)}"],
				changeDetection: 1
			});
		}
	}, cN = [[
		["input"],
		["textarea"],
		["select"],
		["dguv-select"],
		["dguv-multi-select"],
		["dguv-datepicker"],
		["dguv-timepicker"]
	]], lN = ["input, textarea, select, dguv-select, dguv-multi-select, dguv-datepicker, dguv-timepicker"];
	function uN(e, t) {
		e & 1 && (L(0, "span", 11), X(1, " *"), R());
	}
	function dN(e, t) {
		if (e & 1 && (L(0, "div", 1)(1, "label", 10)(2, "span"), X(3), M(4, uN, 2, 0, "span", 11), R()(), L(5, "dguv-tooltip", 12)(6, "dguv-interactive-icon", 13), md(), L(7, "svg", 14), z(8, "path", 15), R()()()()), e & 2) {
			let e = q();
			k(), J("sr-only", e.srOnly), I("id", e.labelId), j("for", e.controlId), k(2), Q("", e.label, " "), k(), N(e.required ? 4 : -1), k(), I("text", e.infoTooltip)("textHtml", e.infoTooltipHtml), k(), I("label", e.infoLabel)("disabled", e.disabled);
		}
	}
	function fN(e, t) {
		e & 1 && (L(0, "span", 11), X(1, " *"), R());
	}
	function pN(e, t) {
		if (e & 1 && (L(0, "label"), X(1), M(2, fN, 2, 0, "span", 11), R()), e & 2) {
			let e = q();
			J("sr-only", e.srOnly), j("for", e.controlId), k(), Q(" ", e.label, " "), k(), N(e.required ? 2 : -1);
		}
	}
	function mN(e, t) {
		if (e & 1 && (L(0, "span", 3), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.unit);
		}
	}
	function hN(e, t) {
		e & 1 && (md(), L(0, "svg", 16), z(1, "path", 17), R());
	}
	function gN(e, t) {
		e & 1 && (md(), L(0, "svg", 16), z(1, "path", 18), R());
	}
	function _N(e, t) {
		if (e & 1 && (L(0, "span", 4), M(1, hN, 2, 0, "svg", 16), M(2, gN, 2, 0, "svg", 16), R()), e & 2) {
			let e = q();
			k(), N(e.state === "success" ? 1 : -1), k(), N(e.state === "error" ? 2 : -1);
		}
	}
	function vN(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-interactive-icon", 19), G("click", function() {
				return E(e), D(q().togglePasswordVisibility());
			}), z(1, "i", 11), R();
		}
		if (e & 2) {
			let e = q();
			I("label", e.passwordVisible ? e.passwordHideLabel : e.passwordShowLabel)("disabled", e.disabled), k(), Y(e.passwordVisible ? "ph ph-eye-slash" : "ph ph-eye");
		}
	}
	function yN(e, t) {
		if (e & 1 && (L(0, "p", 6), X(1), R()), e & 2) {
			let e = q();
			I("id", e.errorMessageId), k(), Z(e.errorMessages[0]);
		}
	}
	function bN(e, t) {
		if (e & 1 && (L(0, "li"), X(1), R()), e & 2) {
			let e = t.$implicit;
			k(), Z(e);
		}
	}
	function xN(e, t) {
		if (e & 1 && (L(0, "ul", 7), P(1, bN, 2, 1, "li", null, f7), R()), e & 2) {
			let e = q();
			I("id", e.errorMessageId), k(), F(e.errorMessages);
		}
	}
	function SN(e, t) {
		if (e & 1 && (L(0, "p", 8), X(1), R()), e & 2) {
			let e = q();
			I("id", e.inputMessageId), k(), Z(e.inputMessages[0]);
		}
	}
	function CN(e, t) {
		if (e & 1 && (L(0, "li"), X(1), R()), e & 2) {
			let e = t.$implicit;
			k(), Z(e);
		}
	}
	function wN(e, t) {
		if (e & 1 && (L(0, "ul", 9), P(1, CN, 2, 1, "li", null, f7), R()), e & 2) {
			let e = q();
			I("id", e.inputMessageId), k(), F(e.inputMessages);
		}
	}
	var TN = class e {
		constructor(e, t) {
			this.renderer = e, this.hostRef = t, this.state = "default", this.id = "xyz", this.name = "name", this.label = "Label", this.inputMessage = "", this.errorMessage = "", this.unit = "", this.unitWidth = "", this.passwordToggle = !1, this.passwordShowLabel = "Passwort anzeigen", this.passwordHideLabel = "Passwort verbergen", this.passwordVisible = !1, this.info = !1, this.infoLabel = "Weitere Informationen", this.infoTooltip = "", this.infoTooltipHtml = "", this.required = !1, this.disabled = !1, this.readonly = !1, this.srOnly = !1, this.projectedIsSelectLike = !1;
		}
		ngAfterContentInit() {
			this.syncProjectedControlAttributes();
		}
		ngOnChanges(e) {
			this.syncProjectedControlAttributes();
		}
		ngAfterContentChecked() {
			this.syncProjectedControlAttributes();
		}
		get inputMessages() {
			return this.toMessages(this.inputMessage);
		}
		get errorMessages() {
			return this.toMessages(this.errorMessage);
		}
		togglePasswordVisibility() {
			let e = this.passwordInput;
			e && (this.passwordVisible = e.type === "password", e.type = this.passwordVisible ? "text" : "password");
		}
		get passwordInput() {
			let e = this.hostRef.nativeElement.querySelector(`#${CSS.escape(this.controlId)}`);
			return e instanceof HTMLInputElement && (e.type === "password" || e.type === "text") ? e : null;
		}
		get showIcon() {
			return !this.hasCompositeControl && !this.showUnit && !this.projectedIsSelectLike && (this.state === "error" || this.state === "success");
		}
		get hasCompositeControl() {
			return !!this.hostRef.nativeElement.querySelector("dguv-datepicker, dguv-timepicker");
		}
		get showUnit() {
			return !!this.unit;
		}
		get unitWrapperStyle() {
			return this.showUnit && this.unitWidth ? `--form-input-unit-width: ${this.unitWidth}` : null;
		}
		get controlId() {
			return `${this.id}-control`;
		}
		get labelId() {
			return `${this.id}-label`;
		}
		get inputMessageId() {
			return `${this.id}-input-message`;
		}
		get errorMessageId() {
			return `${this.id}-error-message`;
		}
		get describedById() {
			return this.errorMessages.length > 0 ? this.errorMessageId : this.inputMessages.length > 0 ? this.inputMessageId : null;
		}
		toMessages(e) {
			return (Array.isArray(e) ? e : [e]).filter((e) => typeof e == "string" && e.trim() !== "");
		}
		syncProjectedControlAttributes() {
			let e = this.hostRef.nativeElement, t = e.querySelector("input, textarea, select, dguv-select, dguv-multi-select");
			if (!t) return;
			let n = t.tagName.toLowerCase() === "dguv-select", r = t.tagName.toLowerCase() === "dguv-multi-select";
			if (this.projectedIsSelectLike = n || r || t.tagName.toLowerCase() === "select", r) {
				this.setAttr(t, "input-id", this.controlId), this.setAttr(t, "labelledby", this.labelId), this.setAttr(t, "describedby", this.describedById), this.setAttr(t, "name", this.name || null), this.setAttr(t, "required", this.required ? "" : null), this.setAttr(t, "disabled", this.disabled ? "" : null), this.setAttr(t, "state", this.state === "default" ? null : this.state);
				return;
			}
			let i = n ? t.querySelector("select") : t;
			e.querySelector("dguv-datepicker, dguv-timepicker") ? i && (this.renderer.addClass(i, "dguv-form-group-control"), this.setAttr(i, "id", this.controlId), this.setAttr(i, "aria-describedby", this.describedById)) : (n ? (this.setAttr(t, "input-id", this.controlId), this.setAttr(t, "name", this.name || null), this.setAttr(t, "required", this.required ? "" : null), this.setAttr(t, "disabled", this.disabled ? "" : null), this.setAttr(t, "readonly", this.readonly ? "" : null), this.setAttr(t, "state", this.state === "default" ? null : this.state)) : i && (this.setAttr(i, "id", this.controlId), this.setAttr(i, "name", this.name || null), this.setAttr(i, "required", this.required ? "" : null), this.setAttr(i, "disabled", this.disabled ? "" : null), this.setAttr(i, "aria-invalid", this.state === "error" ? "true" : null), this.projectedIsSelectLike || this.setAttr(i, "readonly", this.readonly ? "" : null)), i && (this.renderer.addClass(i, "dguv-form-group-control"), this.setAttr(i, "aria-describedby", this.describedById)));
		}
		setAttr(e, t, n) {
			n === null ? this.renderer.removeAttribute(e, t) : this.renderer.setAttribute(e, t, n);
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)(yb(tb), yb(gh));
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-form-group"]],
				inputs: {
					state: "state",
					id: "id",
					name: "name",
					label: "label",
					inputMessage: "inputMessage",
					errorMessage: "errorMessage",
					unit: "unit",
					unitWidth: "unitWidth",
					passwordToggle: [
						2,
						"passwordToggle",
						"passwordToggle",
						$
					],
					passwordShowLabel: "passwordShowLabel",
					passwordHideLabel: "passwordHideLabel",
					info: [
						2,
						"info",
						"info",
						$
					],
					infoLabel: "infoLabel",
					infoTooltip: "infoTooltip",
					infoTooltipHtml: "infoTooltipHtml",
					required: [
						2,
						"required",
						"required",
						$
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					readonly: [
						2,
						"readonly",
						"readonly",
						$
					],
					srOnly: [
						2,
						"srOnly",
						"srOnly",
						$
					]
				},
				features: [hp],
				ngContentSelectors: lN,
				decls: 12,
				vars: 19,
				consts: [
					[1, "form-group"],
					[1, "label-row"],
					[3, "sr-only"],
					[1, "field-unit"],
					[
						"aria-hidden",
						"true",
						1,
						"field-icon"
					],
					[
						1,
						"small",
						"field-toggle",
						3,
						"label",
						"disabled"
					],
					[
						1,
						"error-message",
						3,
						"id"
					],
					[
						1,
						"error-message",
						"form-message-list",
						3,
						"id"
					],
					[
						1,
						"input-message",
						3,
						"id"
					],
					[
						1,
						"input-message",
						"form-message-list",
						3,
						"id"
					],
					[3, "id"],
					["aria-hidden", "true"],
					[
						"align",
						"right",
						1,
						"small",
						3,
						"text",
						"textHtml"
					],
					[
						3,
						"label",
						"disabled"
					],
					[
						"viewBox",
						"0 0 256 256",
						"aria-hidden",
						"true",
						"focusable",
						"false",
						"xmlns",
						"http://www.w3.org/2000/svg"
					],
					["d", "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"],
					[
						"width",
						"24",
						"height",
						"24",
						"viewBox",
						"0 0 24 24",
						"fill",
						"none",
						"xmlns",
						"http://www.w3.org/2000/svg",
						"focusable",
						"false"
					],
					["d", "M21.5306 7.28068L9.53061 19.2807C9.46096 19.3504 9.37824 19.4057 9.2872 19.4435C9.19615 19.4812 9.09855 19.5006 8.99999 19.5006C8.90143 19.5006 8.80383 19.4812 8.71278 19.4435C8.62174 19.4057 8.53902 19.3504 8.46936 19.2807L3.21936 14.0307C3.07863 13.8899 2.99957 13.6991 2.99957 13.5001C2.99957 13.301 3.07863 13.1102 3.21936 12.9694C3.3601 12.8287 3.55097 12.7496 3.74999 12.7496C3.94901 12.7496 4.13988 12.8287 4.28061 12.9694L8.99999 17.6897L20.4694 6.21943C20.6101 6.07869 20.801 5.99963 21 5.99963C21.199 5.99963 21.3899 6.07869 21.5306 6.21943C21.6713 6.36016 21.7504 6.55103 21.7504 6.75005C21.7504 6.94907 21.6713 7.13995 21.5306 7.28068Z"],
					["d", "M12 2.25C10.0716 2.25 8.18657 2.82183 6.58319 3.89317C4.97981 4.96451 3.73013 6.48726 2.99217 8.26884C2.25422 10.0504 2.06113 12.0108 2.43734 13.9021C2.81355 15.7934 3.74214 17.5307 5.10571 18.8943C6.46927 20.2579 8.20655 21.1865 10.0979 21.5627C11.9892 21.9389 13.9496 21.7458 15.7312 21.0078C17.5127 20.2699 19.0355 19.0202 20.1068 17.4168C21.1782 15.8134 21.75 13.9284 21.75 12C21.7473 9.41498 20.7192 6.93661 18.8913 5.10872C17.0634 3.28084 14.585 2.25273 12 2.25ZM12 20.25C10.3683 20.25 8.77325 19.7661 7.41654 18.8596C6.05984 17.9531 5.00241 16.6646 4.37799 15.1571C3.75357 13.6496 3.59019 11.9908 3.90852 10.3905C4.22685 8.79016 5.01258 7.32015 6.16637 6.16637C7.32015 5.01259 8.79016 4.22685 10.3905 3.90852C11.9908 3.59019 13.6496 3.75357 15.1571 4.37799C16.6646 5.00242 17.9531 6.05984 18.8596 7.41655C19.7661 8.77325 20.25 10.3683 20.25 12C20.2475 14.1873 19.3775 16.2843 17.8309 17.8309C16.2843 19.3775 14.1873 20.2475 12 20.25ZM11.25 12.75V7.5C11.25 7.30109 11.329 7.11032 11.4697 6.96967C11.6103 6.82902 11.8011 6.75 12 6.75C12.1989 6.75 12.3897 6.82902 12.5303 6.96967C12.671 7.11032 12.75 7.30109 12.75 7.5V12.75C12.75 12.9489 12.671 13.1397 12.5303 13.2803C12.3897 13.421 12.1989 13.5 12 13.5C11.8011 13.5 11.6103 13.421 11.4697 13.2803C11.329 13.1397 11.25 12.9489 11.25 12.75ZM13.125 16.125C13.125 16.3475 13.059 16.565 12.9354 16.75C12.8118 16.935 12.6361 17.0792 12.4305 17.1644C12.2249 17.2495 11.9987 17.2718 11.7805 17.2284C11.5623 17.185 11.3618 17.0778 11.2045 16.9205C11.0472 16.7632 10.94 16.5627 10.8966 16.3445C10.8532 16.1262 10.8755 15.9 10.9606 15.6945C11.0458 15.4889 11.19 15.3132 11.375 15.1896C11.56 15.066 11.7775 15 12 15C12.2984 15 12.5845 15.1185 12.7955 15.3295C13.0065 15.5405 13.125 15.8266 13.125 16.125Z"],
					[
						1,
						"small",
						"field-toggle",
						3,
						"click",
						"label",
						"disabled"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(cN), L(0, "div", 0), M(1, dN, 9, 10, "div", 1)(2, pN, 3, 5, "label", 2), L(3, "div"), a9(4), M(5, mN, 2, 1, "span", 3), M(6, _N, 3, 2, "span", 4), M(7, vN, 2, 4, "dguv-interactive-icon", 5), R(), M(8, yN, 2, 2, "p", 6)(9, xN, 3, 1, "ul", 7), M(10, SN, 2, 2, "p", 8)(11, wN, 3, 1, "ul", 9), R()), e & 2 && (J("error", t.state === "error")("success", t.state === "success")("disabled", t.disabled), k(), N(t.info ? 1 : 2), k(2), J("field-with-icon", t.showIcon)("field-with-unit", t.showUnit)("field-with-toggle", t.passwordToggle), j("style", t.unitWrapperStyle, _1), k(2), N(t.showUnit ? 5 : -1), k(), N(t.showIcon ? 6 : -1), k(), N(t.passwordToggle ? 7 : -1), k(), N(t.errorMessages.length === 1 ? 8 : t.errorMessages.length > 1 ? 9 : -1), k(2), N(t.inputMessages.length === 1 ? 10 : t.inputMessages.length > 1 ? 11 : -1));
				},
				dependencies: [CE, sN],
				styles: ["[_nghost-%COMP%]{display:block}.label-row[_ngcontent-%COMP%]   dguv-tooltip[_ngcontent-%COMP%]{margin-block:calc((var(--%NS%comp-label-line-height) - var(--%NS%icon-interactive-hit-area)) / 2)}"],
				changeDetection: 1
			});
		}
	}, EN = ["*"];
	function eP(e, t) {
		e & 1 && e9(0);
	}
	function tP(e, t) {
		e & 1 && e9(0);
	}
	function nP(e, t) {
		if (e & 1 && (L(0, "fieldset")(1, "legend"), X(2), R(), g5(3, eP, 1, 0, "ng-container", 3)(4, tP, 1, 0, "ng-container", 3), R()), e & 2) {
			let e = q(), t = u9(3), n = u9(5);
			Y(e.sectionClasses), k(2), Z(e.heading), k(), I("ngTemplateOutlet", t), k(), I("ngTemplateOutlet", n);
		}
	}
	function rP(e, t) {
		if (e & 1 && (L(0, "h3", 4), X(1), R()), e & 2) {
			let e = q(2);
			I("id", e.headingId), k(), Z(e.heading);
		}
	}
	function iP(e, t) {
		if (e & 1 && (L(0, "h4", 4), X(1), R()), e & 2) {
			let e = q(2);
			I("id", e.headingId), k(), Z(e.heading);
		}
	}
	function aP(e, t) {
		if (e & 1 && (L(0, "h5", 4), X(1), R()), e & 2) {
			let e = q(2);
			I("id", e.headingId), k(), Z(e.heading);
		}
	}
	function oP(e, t) {
		if (e & 1 && (L(0, "h6", 4), X(1), R()), e & 2) {
			let e = q(2);
			I("id", e.headingId), k(), Z(e.heading);
		}
	}
	function sP(e, t) {
		if (e & 1 && (L(0, "h2", 4), X(1), R()), e & 2) {
			let e = q(2);
			I("id", e.headingId), k(), Z(e.heading);
		}
	}
	function cP(e, t) {
		e & 1 && e9(0);
	}
	function lP(e, t) {
		e & 1 && e9(0);
	}
	function uP(e, t) {
		if (e & 1 && (L(0, "section"), M(1, rP, 2, 2, "h3", 4)(2, iP, 2, 2, "h4", 4)(3, aP, 2, 2, "h5", 4)(4, oP, 2, 2, "h6", 4)(5, sP, 2, 2, "h2", 4), g5(6, cP, 1, 0, "ng-container", 3)(7, lP, 1, 0, "ng-container", 3), R()), e & 2) {
			let e, t = q(), n = u9(3), r = u9(5);
			Y(t.sectionClasses), j("aria-labelledby", t.headingId), k(), N((e = t.headingLevel) === 3 ? 1 : e === 4 ? 2 : e === 5 ? 3 : e === 6 ? 4 : 5), k(5), I("ngTemplateOutlet", n), k(), I("ngTemplateOutlet", r);
		}
	}
	function dP(e, t) {
		if (e & 1 && (L(0, "p", 5), X(1), R()), e & 2) {
			let e = q(2);
			k(), Z(e.description);
		}
	}
	function fP(e, t) {
		e & 1 && M(0, dP, 2, 1, "p", 5), e & 2 && N(q().description ? 0 : -1);
	}
	function pP(e, t) {
		e & 1 && a9(0);
	}
	var mP = 0, hP = class e {
		constructor() {
			this.headingId = `dguv-form-section-${mP++}-title`, this.heading = "", this.element = "section", this.headingLevel = 2, this.description = "", this.indented = !1;
		}
		get sectionClasses() {
			return this.indented ? "form-section form-section-indented" : "form-section";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-form-section"]],
				inputs: {
					heading: "heading",
					element: "element",
					headingLevel: [
						2,
						"headingLevel",
						"headingLevel",
						rw
					],
					description: "description",
					indented: [
						2,
						"indented",
						"indented",
						$
					]
				},
				ngContentSelectors: EN,
				decls: 6,
				vars: 1,
				consts: [
					["descriptionTpl", ""],
					["content", ""],
					[3, "class"],
					[4, "ngTemplateOutlet"],
					[
						1,
						"form-section-title",
						3,
						"id"
					],
					[1, "form-section-description"]
				],
				template: function(e, t) {
					e & 1 && (i9(), M(0, nP, 5, 5, "fieldset", 2)(1, uP, 8, 6, "section", 2), g5(2, fP, 1, 1, "ng-template", null, 0, cC)(4, pP, 1, 0, "ng-template", null, 1, cC)), e & 2 && N(t.element === "fieldset" ? 0 : 1);
				},
				dependencies: [dw],
				styles: ["[_nghost-%COMP%]{display:block}[_nghost-%COMP%]:not(:first-child){margin-top:var(--%NS%responsive-spacing-xxl)}.form-section[_nghost-%COMP%], .form-section   [_nghost-%COMP%]{margin-top:0}"],
				changeDetection: 1
			});
		}
	};
	function gP(e, t) {
		if (e & 1 && (B(0, "span", 4), X(1), V()), e & 2) {
			let e = q();
			k(), Z(e.wordmark);
		}
	}
	function _P(e, t) {
		if (e & 1 && (B(0, "span", 6), X(1), V()), e & 2) {
			let e = q(2);
			k(), Z(e.sublineA);
		}
	}
	function vP(e, t) {
		if (e & 1 && (B(0, "span", 6), X(1), V()), e & 2) {
			let e = q(2);
			k(), Z(e.sublineB);
		}
	}
	function yP(e, t) {
		if (e & 1 && (B(0, "span", 5), M(1, _P, 2, 1, "span", 6), M(2, vP, 2, 1, "span", 6), V()), e & 2) {
			let e = q();
			k(), N(e.sublineA ? 1 : -1), k(), N(e.sublineB ? 2 : -1);
		}
	}
	var bP = class e {
		constructor() {
			this.variant = "full", this.wordmark = "LOGO", this.sublineA = "Unterzeile A und", this.sublineB = "Unterzeile B", this.base = "", this.hostClass = "logo";
		}
		get hostStyle() {
			return this.base ? `--logo-base: ${this.base};` : null;
		}
		get showWordmark() {
			return this.variant !== "icon-only";
		}
		get showSublines() {
			return this.variant === "full" && !!(this.sublineA || this.sublineB);
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-logo"]],
				hostVars: 3,
				hostBindings: function(e, t) {
					e & 2 && (j("style", t.hostStyle, _1), Y(t.hostClass));
				},
				inputs: {
					variant: "variant",
					wordmark: "wordmark",
					sublineA: "sublineA",
					sublineB: "sublineB",
					base: "base"
				},
				decls: 6,
				vars: 5,
				consts: [
					[1, "logo__brand"],
					[
						"viewBox",
						"0 0 42.0844 29.295",
						"fill",
						"none",
						"xmlns",
						"http://www.w3.org/2000/svg",
						1,
						"logo__icon"
					],
					[
						"d",
						"M21.0408 18.7736C15.2411 18.7736 10.5211 14.0509 10.5211 8.24979H0C0.00134972 19.8547 9.43997 29.2947 21.0408 29.2947C32.6458 29.2947 42.0844 19.8547 42.0844 8.24979H31.5646C31.5646 14.0509 26.8447 18.7736 21.0408 18.7736Z",
						"fill",
						"#00569D"
					],
					[
						"d",
						"M28.9337 8.24918C28.9337 12.6047 25.4015 16.137 21.0405 16.137C16.6822 16.137 13.1514 12.6047 13.1514 8.24918C13.1514 3.88687 16.6822 0.354646 21.0405 0.354646C25.4015 0.354646 28.9337 3.88687 28.9337 8.24918Z",
						"fill",
						"#00569D"
					],
					[1, "logo__wordmark"],
					[1, "logo__sublines"],
					[1, "logo__subline"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "span", 0), md(), B(1, "svg", 1), H(2, "path", 2)(3, "path", 3), V(), M(4, gP, 2, 1, "span", 4), V(), M(5, yP, 3, 2, "span", 5)), e & 2 && (k(), j("role", t.showWordmark ? null : "img")("aria-hidden", t.showWordmark ? "true" : null)("aria-label", t.showWordmark ? null : t.wordmark || "Logo"), k(3), N(t.showWordmark ? 4 : -1), k(), N(t.showSublines ? 5 : -1));
				},
				encapsulation: 2,
				changeDetection: 1
			});
		}
	}, xP = [
		[[
			"",
			"search",
			""
		]],
		[[
			"",
			"meta",
			""
		]],
		[[
			"",
			"brand",
			""
		]]
	], SP = [
		"[search]",
		"[meta]",
		"[brand]"
	];
	function CP(e, t) {
		if (e & 1 && (L(0, "a", 2), e9(1, 7), R()), e & 2) {
			let e = q(), t = u9(4);
			I("href", e.logo.href, v1), k(), I("ngTemplateOutlet", t);
		}
	}
	function wP(e, t) {
		if (e & 1 && (L(0, "span", 3), e9(1, 7), R()), e & 2) {
			q();
			let e = u9(4);
			k(), I("ngTemplateOutlet", e);
		}
	}
	function TP(e, t) {
		if (e & 1 && z(0, "img", 8), e & 2) {
			let e = q(3);
			I("src", e.logo.src)("alt", e.logo.alt ?? e.logo.wordmark ?? "");
		}
	}
	function EP(e, t) {
		if (e & 1 && z(0, "dguv-logo", 9), e & 2) {
			let e = q(3);
			I("variant", e.logo.variant ?? "full")("wordmark", e.logo.wordmark ?? "LOGO")("sublineA", e.logo.sublineA ?? "")("sublineB", e.logo.sublineB ?? "")("base", e.logo.base ?? "");
		}
	}
	function eF(e, t) {
		e & 1 && M(0, TP, 1, 2, "img", 8)(1, EP, 1, 5, "dguv-logo", 9), e & 2 && N(+!q(2).logo.src);
	}
	function tF(e, t) {
		e & 1 && a9(0, 2, null, eF, 2, 1);
	}
	function nF(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 12), G("click", function() {
				return E(e), D(q(2).toggleSearch());
			}), z(1, "i", 13)(2, "i", 14), R();
		}
		if (e & 2) {
			let e = q(2);
			j("aria-label", e.searchLabel)("aria-expanded", e.searchOpen)("aria-controls", e.searchId);
		}
	}
	function rF(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 15), G("click", function() {
				return E(e), D(q(2).toggleMenu());
			}), z(1, "i", 16)(2, "i", 14), R();
		}
		if (e & 2) {
			let e = q(2);
			j("aria-label", e.menuLabel)("aria-expanded", e.menuOpen)("aria-controls", e.menuControls || null);
		}
	}
	function iF(e, t) {
		if (e & 1 && (L(0, "div", 6), M(1, nF, 3, 3, "button", 10), M(2, rF, 3, 3, "button", 11), R()), e & 2) {
			let e = q();
			k(), N(e.showSearchToggle ? 1 : -1), k(), N(e.showMenuToggle ? 2 : -1);
		}
	}
	var aF = 0, oF = class e {
		constructor() {
			this.host = S(gh), this.injector = S(xd), this.searchId = `dguv-header-search-${aF++}`, this.logo = {}, this.showSearchToggle = !1, this.showMenuToggle = !1, this.searchOpen = !1, this.searchOpenChange = new O(), this.menuOpen = !1, this.menuOpenChange = new O(), this.menuControls = "", this.searchLabel = "Suche", this.menuLabel = "Menü", this.hostClass = "header", this.role = "banner";
		}
		get searchOpenClass() {
			return this.searchOpen;
		}
		toggleSearch() {
			this.setSearchOpen(!this.searchOpen);
		}
		toggleMenu() {
			this.setMenuOpen(!this.menuOpen);
		}
		setSearchOpen(e) {
			this.searchOpen = e, this.searchOpenChange.emit(e), e && (this.menuOpen && this.setMenuOpen(!1), sy(() => this.host.nativeElement.querySelector(".header-search input")?.focus(), { injector: this.injector }));
		}
		setMenuOpen(e) {
			this.menuOpen = e, this.menuOpenChange.emit(e), e && this.searchOpen && this.setSearchOpen(!1);
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-header"]],
				hostVars: 5,
				hostBindings: function(e, t) {
					e & 2 && (j("role", t.role), Y(t.hostClass), J("search-open", t.searchOpenClass));
				},
				inputs: {
					logo: "logo",
					showSearchToggle: [
						2,
						"showSearchToggle",
						"showSearchToggle",
						$
					],
					showMenuToggle: [
						2,
						"showMenuToggle",
						"showMenuToggle",
						$
					],
					searchOpen: [
						2,
						"searchOpen",
						"searchOpen",
						$
					],
					menuOpen: [
						2,
						"menuOpen",
						"menuOpen",
						$
					],
					menuControls: "menuControls",
					searchLabel: "searchLabel",
					menuLabel: "menuLabel"
				},
				outputs: {
					searchOpenChange: "searchOpenChange",
					menuOpenChange: "menuOpenChange"
				},
				ngContentSelectors: SP,
				decls: 10,
				vars: 3,
				consts: [
					["brandLogo", ""],
					[1, "wrap"],
					[
						1,
						"brand",
						3,
						"href"
					],
					[1, "brand"],
					[
						1,
						"header-search",
						3,
						"id"
					],
					[1, "header-meta"],
					[1, "header-actions"],
					[3, "ngTemplateOutlet"],
					[
						3,
						"src",
						"alt"
					],
					[
						3,
						"variant",
						"wordmark",
						"sublineA",
						"sublineB",
						"base"
					],
					[
						"type",
						"button",
						1,
						"header-toggle",
						"header-search-toggle"
					],
					[
						"type",
						"button",
						1,
						"header-toggle",
						"header-menu-toggle"
					],
					[
						"type",
						"button",
						1,
						"header-toggle",
						"header-search-toggle",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-magnifying-glass",
						"header-toggle-icon-closed"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-x",
						"header-toggle-icon-open"
					],
					[
						"type",
						"button",
						1,
						"header-toggle",
						"header-menu-toggle",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-list",
						"header-toggle-icon-closed"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(xP), L(0, "div", 1), M(1, CP, 2, 2, "a", 2)(2, wP, 2, 1, "span", 3), g5(3, tF, 2, 0, "ng-template", null, 0, cC), L(5, "div", 4), a9(6), R(), L(7, "div", 5), a9(8, 1), R(), M(9, iF, 3, 2, "div", 6), R()), e & 2 && (k(), N(t.logo.href ? 1 : 2), k(4), I("id", t.searchId), k(4), N(t.showSearchToggle || t.showMenuToggle ? 9 : -1));
				},
				dependencies: [bP, dw],
				encapsulation: 2,
				changeDetection: 1
			});
		}
	}, sF = [[[
		"",
		"dguvheromedia",
		""
	]], [[
		"",
		"dguvheroactions",
		""
	]]], cF = ["[dguvheromedia]", "[dguvheroactions]"];
	function lF(e, t) {
		if (e & 1 && (B(0, "span", 4), X(1), V()), e & 2) {
			let e = t.$implicit;
			Y(q(2).sloganLineClasses), k(), Z(e);
		}
	}
	function uF(e, t) {
		if (e & 1 && (B(0, "div", 1), P(1, lF, 2, 3, "span", 3, f7), V()), e & 2) {
			let e = q();
			k(), F(e.sloganLines);
		}
	}
	function dF(e, t) {
		e & 1 && H(0, "div", 7), e & 2 && W("innerHTML", q(2).textHtml, g1);
	}
	function fF(e, t) {
		if (e & 1 && (B(0, "p", 8), X(1), V()), e & 2) {
			let e = q(2);
			k(), Z(e.text);
		}
	}
	function pF(e, t) {
		e & 1 && (B(0, "div", 9), a9(1, 1), V());
	}
	function mF(e, t) {
		if (e & 1 && (B(0, "div")(1, "div", 5)(2, "h1", 6), X(3), V(), M(4, dF, 1, 1, "div", 7)(5, fF, 2, 1, "p", 8), V(), M(6, pF, 2, 0, "div", 9), V()), e & 2) {
			let e = q();
			Y(e.contentClasses), k(3), Z(e.title), k(), N(e.textHtml ? 4 : e.text ? 5 : -1), k(2), N(e.showActions ? 6 : -1);
		}
	}
	var hF = class e {
		constructor() {
			this.direction = "row", this.image = "cover", this.contentAlign = "start", this.surface = "inverted", this.title = "", this.text = "", this.textHtml = "", this.sloganLines = [], this.showActions = !0;
		}
		get heroClasses() {
			let e = [
				"hero",
				`hero-${this.direction}`,
				`hero-image-${this.image}`
			];
			return this.image === "cover" && this.contentAlign === "center" && e.push("hero-content-center"), [
				"cover",
				"stage",
				"slogan"
			].includes(this.image) || e.push(`bg-${this.surface}`), e.join(" ");
		}
		get contentClasses() {
			return this.image === "cover" || this.image === "stage" ? `hero-content bg-${this.surface}` : "hero-content";
		}
		get sloganLineClasses() {
			return `hero-slogan-line bg-${this.surface}`;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-hero"]],
				inputs: {
					direction: "direction",
					image: "image",
					contentAlign: "contentAlign",
					surface: "surface",
					title: "title",
					text: "text",
					textHtml: "textHtml",
					sloganLines: "sloganLines",
					showActions: [
						2,
						"showActions",
						"showActions",
						$
					]
				},
				ngContentSelectors: cF,
				decls: 5,
				vars: 3,
				consts: [
					[1, "hero-media"],
					[1, "hero-slogan"],
					[3, "class"],
					[
						1,
						"hero-slogan-line",
						3,
						"class"
					],
					[1, "hero-slogan-line"],
					[1, "hero-text-group"],
					[1, "hero-title"],
					[
						1,
						"hero-text",
						"rich-text",
						3,
						"innerHTML"
					],
					[1, "hero-text"],
					[1, "hero-actions"]
				],
				template: function(e, t) {
					e & 1 && (i9(sF), B(0, "article")(1, "div", 0), a9(2), V(), M(3, uF, 3, 0, "div", 1)(4, mF, 7, 5, "div", 2), V()), e & 2 && (Y(t.heroClasses), k(3), N(t.image === "slogan" ? 3 : 4));
				},
				dependencies: [fw],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, gF = ["*"], _F = class e {
		constructor() {
			this.label = "", this.type = "button", this.disabled = !1;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-icon-button"]],
				inputs: {
					label: "label",
					type: "type",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					]
				},
				ngContentSelectors: gF,
				decls: 2,
				vars: 3,
				consts: [[
					1,
					"icon-btn",
					3,
					"type",
					"disabled"
				]],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "button", 0), a9(1), V()), e & 2 && (W("type", t.type)("disabled", t.disabled), j("aria-label", t.label || null));
				},
				styles: ["[_nghost-%COMP%]{display:inline-flex}"],
				changeDetection: 1
			});
		}
	}, vF = [
		[[
			"",
			"dguvinfocardbadge",
			""
		]],
		[[
			"",
			"dguvinfocardcategory",
			""
		]],
		[[
			"",
			"dguvinfocardmedia",
			""
		]],
		[[
			"",
			"dguvinfocardicon",
			""
		]],
		[[
			"",
			"dguvinfocardsubline",
			""
		]],
		[[
			"",
			"dguvinfocardbottomslot",
			""
		]],
		[[
			"",
			"dguvinfocardactions",
			""
		]]
	], yF = [
		"[dguvinfocardbadge]",
		"[dguvinfocardcategory]",
		"[dguvinfocardmedia]",
		"[dguvinfocardicon]",
		"[dguvinfocardsubline]",
		"[dguvinfocardbottomslot]",
		"[dguvinfocardactions]"
	];
	function bF(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 14), G("click", function() {
				return E(e), D(q().cardClick.emit());
			}), R();
		}
		e & 2 && j("aria-labelledby", q().headlineId);
	}
	function xF(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-interactive-icon", 15), G("click", function() {
				return E(e), D(q().dismiss.emit());
			}), z(1, "i", 16), R();
		}
		if (e & 2) {
			let e = q();
			I("label", e.headline + " " + e.dismissLabel);
		}
	}
	function SF(e, t) {
		e & 1 && (L(0, "div", 2), a9(1), R());
	}
	function CF(e, t) {
		e & 1 && (L(0, "div", 3), a9(1, 1), R());
	}
	function wF(e, t) {
		e & 1 && (L(0, "div", 4), a9(1, 2), R());
	}
	function TF(e, t) {
		e & 1 && (L(0, "span", 7), a9(1, 3), R());
	}
	function EF(e, t) {
		e & 1 && (L(0, "div", 10), a9(1, 4), R());
	}
	function eI(e, t) {
		if (e & 1 && (L(0, "p", 11), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.text);
		}
	}
	function tI(e, t) {
		e & 1 && (L(0, "div", 12), a9(1, 5), R());
	}
	function nI(e, t) {
		e & 1 && (L(0, "div"), a9(1, 6), R()), e & 2 && Y(q().actionsClasses);
	}
	var rI = 0, iI = class e {
		constructor() {
			this.headline = "", this.text = "", this.direction = "column", this.rimless = !1, this.showBorder = !0, this.showMedia = !0, this.showCategory = !1, this.showActions = !1, this.actionsAlign = "start", this.showIcon = !1, this.showSubline = !1, this.showBottomSlot = !1, this.showBadge = !1, this.interactive = !1, this.cardClick = new O(), this.dismissible = !1, this.dismissLabel = "entfernen", this.dismiss = new O(), this.headlineId = `dguv-info-card-${rI++}-headline`;
		}
		get cardClasses() {
			let e = ["info-card"];
			return this.direction !== "column" && e.push("info-card-row"), this.direction === "row-1-2" && e.push("info-card-row-1-2"), this.rimless && e.push("info-card-rimless"), this.showBorder || e.push("info-card-borderless"), this.interactive && e.push("interactive"), e.join(" ");
		}
		get actionsClasses() {
			return this.actionsAlign === "start" ? "info-card-actions" : `info-card-actions info-card-actions-${this.actionsAlign}`;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-info-card"]],
				inputs: {
					headline: "headline",
					text: "text",
					direction: "direction",
					rimless: [
						2,
						"rimless",
						"rimless",
						$
					],
					showBorder: [
						2,
						"showBorder",
						"showBorder",
						$
					],
					showMedia: [
						2,
						"showMedia",
						"showMedia",
						$
					],
					showCategory: [
						2,
						"showCategory",
						"showCategory",
						$
					],
					showActions: [
						2,
						"showActions",
						"showActions",
						$
					],
					actionsAlign: "actionsAlign",
					showIcon: [
						2,
						"showIcon",
						"showIcon",
						$
					],
					showSubline: [
						2,
						"showSubline",
						"showSubline",
						$
					],
					showBottomSlot: [
						2,
						"showBottomSlot",
						"showBottomSlot",
						$
					],
					showBadge: [
						2,
						"showBadge",
						"showBadge",
						$
					],
					interactive: [
						2,
						"interactive",
						"interactive",
						$
					],
					dismissible: [
						2,
						"dismissible",
						"dismissible",
						$
					],
					dismissLabel: "dismissLabel"
				},
				outputs: {
					cardClick: "cardClick",
					dismiss: "dismiss"
				},
				ngContentSelectors: yF,
				decls: 16,
				vars: 14,
				consts: [
					[
						"type",
						"button",
						1,
						"info-card-overlay"
					],
					[
						"iconSize",
						"var(--ref-size-16)",
						1,
						"info-card-dismiss",
						"small",
						3,
						"label"
					],
					[1, "info-card-badge"],
					[1, "info-card-category"],
					[1, "info-card-media"],
					[1, "info-card-body"],
					[1, "info-card-header"],
					[
						"aria-hidden",
						"true",
						1,
						"info-card-icon"
					],
					[1, "info-card-headline-group"],
					[
						1,
						"info-card-headline",
						3,
						"id"
					],
					[1, "info-card-subline"],
					[1, "info-card-text"],
					[1, "info-card-bottom-slot"],
					[3, "class"],
					[
						"type",
						"button",
						1,
						"info-card-overlay",
						3,
						"click"
					],
					[
						"iconSize",
						"var(--ref-size-16)",
						1,
						"info-card-dismiss",
						"small",
						3,
						"click",
						"label"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph-bold",
						"ph-x"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(vF), L(0, "article"), M(1, bF, 1, 1, "button", 0), M(2, xF, 2, 1, "dguv-interactive-icon", 1), M(3, SF, 2, 0, "div", 2), M(4, CF, 2, 0, "div", 3), M(5, wF, 2, 0, "div", 4), L(6, "div", 5)(7, "div", 6), M(8, TF, 2, 0, "span", 7), L(9, "div", 8)(10, "h3", 9), X(11), R(), M(12, EF, 2, 0, "div", 10), R()(), M(13, eI, 2, 1, "p", 11), M(14, tI, 2, 0, "div", 12), M(15, nI, 2, 2, "div", 13), R()()), e & 2 && (Y(t.cardClasses), k(), N(t.interactive ? 1 : -1), k(), N(t.dismissible ? 2 : -1), k(), N(t.showBadge ? 3 : -1), k(), N(t.showCategory ? 4 : -1), k(), N(t.showMedia ? 5 : -1), k(3), N(t.showIcon ? 8 : -1), k(2), I("id", t.headlineId), k(), Z(t.headline), k(), N(t.showSubline ? 12 : -1), k(), N(t.text ? 13 : -1), k(), N(t.showBottomSlot ? 14 : -1), k(), N(t.showActions ? 15 : -1));
				},
				dependencies: [CE],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, aI = /* @__PURE__ */ new WeakMap();
	function oI(e) {
		let t = aI.get(e);
		t || (t = {
			count: 0,
			previousOverflow: ""
		}, aI.set(e, t));
		let n = t;
		n.count === 0 && (n.previousOverflow = e.body.style.overflow, e.body.style.overflow = "hidden"), n.count += 1;
		let r = !1;
		return () => {
			r || (r = !0, --n.count, n.count === 0 && (e.body.style.overflow = n.previousOverflow));
		};
	}
	var sI = ["dialog"], cI = ["*"];
	function lI(e, t) {
		if (e & 1 && (B(0, "h2", 3), X(1), V()), e & 2) {
			let e = q();
			W("id", e.titleId), k(), Z(e.title);
		}
	}
	function uI(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "div", 7)(1, "button", 8), K("click", function() {
				return E(e), D(q().onCancel());
			}), X(2), V(), B(3, "button", 9), K("click", function() {
				return E(e), D(q().onConfirm());
			}), X(4), V()();
		}
		if (e & 2) {
			let e = q();
			k(2), Q(" ", e.cancelLabel, " "), k(2), Q(" ", e.confirmLabel, " ");
		}
	}
	var dI = 0, fI = class e {
		constructor() {
			this.doc = S(Sd), this.uid = dI++, this.titleId = `dguv-modal-title-${this.uid}`, this.bodyId = `dguv-modal-body-${this.uid}`, this.title = "", this.ariaLabel = "", this.describeContent = !1, this.closeLabel = "Dialog schließen", this.cancelLabel = "Abbrechen", this.confirmLabel = "Bestätigen", this.showFooter = !0, this.closeOnBackdrop = !0, this.opened = new O(), this.closed = new O(), this.cancelled = new O(), this.confirmed = new O(), this.isOpen = !1, this.lastFocused = null, this.releaseScrollLock = null;
		}
		set open(e) {
			e ? this.doOpen() : this.doClose();
		}
		show() {
			this.doOpen();
		}
		close() {
			this.doClose();
		}
		onCancel() {
			this.cancelled.emit(), this.close();
		}
		onConfirm() {
			this.confirmed.emit();
		}
		onDialogClick(e) {
			let t = this.dialogRef?.nativeElement;
			if (!this.closeOnBackdrop || !t || e.target !== t || e.detail === 0) return;
			let n = t.getBoundingClientRect();
			e.clientX >= n.left && e.clientX <= n.right && e.clientY >= n.top && e.clientY <= n.bottom || this.close();
		}
		onNativeClose() {
			this.finishClose();
		}
		ngAfterViewInit() {
			this.isOpen && this.showDialog();
		}
		ngOnDestroy() {
			this.releaseScrollLock?.(), this.releaseScrollLock = null;
		}
		doOpen() {
			if (this.isOpen) return;
			let e = this.doc.activeElement;
			this.lastFocused = e instanceof HTMLElement && e !== this.doc.body ? e : null, this.isOpen = !0, this.releaseScrollLock ??= oI(this.doc), this.dialogRef && this.showDialog(), this.opened.emit();
		}
		showDialog() {
			let e = this.dialogRef?.nativeElement;
			!e || e.open || !e.isConnected || (e.showModal(), (e.querySelector("[autofocus]") ?? e).focus());
		}
		doClose() {
			if (!this.isOpen) return;
			let e = this.dialogRef?.nativeElement;
			e?.open && e.close(), this.finishClose();
		}
		finishClose() {
			this.isOpen && (this.isOpen = !1, this.releaseScrollLock?.(), this.releaseScrollLock = null, this.lastFocused?.isConnected && this.lastFocused.focus(), this.lastFocused = null, this.closed.emit());
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-modal"]],
				viewQuery: function(e, t) {
					if (e & 1 && s9(sI, 5), e & 2) {
						let e;
						c9(e = l9()) && (t.dialogRef = e.first);
					}
				},
				inputs: {
					title: "title",
					ariaLabel: "ariaLabel",
					describeContent: [
						2,
						"describeContent",
						"describeContent",
						$
					],
					closeLabel: "closeLabel",
					cancelLabel: "cancelLabel",
					confirmLabel: "confirmLabel",
					showFooter: [
						2,
						"showFooter",
						"showFooter",
						$
					],
					closeOnBackdrop: [
						2,
						"closeOnBackdrop",
						"closeOnBackdrop",
						$
					],
					open: [
						2,
						"open",
						"open",
						$
					]
				},
				outputs: {
					opened: "opened",
					closed: "closed",
					cancelled: "cancelled",
					confirmed: "confirmed"
				},
				ngContentSelectors: cI,
				decls: 9,
				vars: 7,
				consts: [
					["dialog", ""],
					[
						"tabindex",
						"-1",
						1,
						"modal",
						3,
						"click",
						"close"
					],
					[1, "modal-header"],
					[
						1,
						"modal-title",
						3,
						"id"
					],
					[
						"type",
						"button",
						1,
						"icon-btn",
						"modal-close",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph-bold",
						"ph-x"
					],
					[
						1,
						"modal-body",
						3,
						"id"
					],
					[1, "modal-footer"],
					[
						"type",
						"button",
						1,
						"btn",
						"outlined",
						3,
						"click"
					],
					[
						"type",
						"button",
						1,
						"btn",
						3,
						"click"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "dialog", 1, 0), K("click", function(e) {
						return t.onDialogClick(e);
					})("close", function() {
						return t.onNativeClose();
					}), B(2, "div", 2), M(3, lI, 2, 2, "h2", 3), B(4, "button", 4), K("click", function() {
						return t.close();
					}), H(5, "i", 5), V()(), B(6, "div", 6), a9(7), V(), M(8, uI, 5, 2, "div", 7), V()), e & 2 && (j("aria-labelledby", t.title ? t.titleId : null)("aria-label", t.title ? null : t.ariaLabel || null)("aria-describedby", t.describeContent ? t.bodyId : null), k(3), N(t.title ? 3 : -1), k(), j("aria-label", t.closeLabel), k(2), W("id", t.bodyId), k(2), N(t.showFooter ? 8 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	}, pI = "dguv:flyout-open";
	function mI(e) {
		typeof document > "u" || document.dispatchEvent(new CustomEvent(pI, { detail: { owner: e } }));
	}
	function hI(e, t) {
		if (typeof document > "u") return () => {};
		let n = (n) => {
			n.detail?.owner !== e && t();
		};
		return document.addEventListener(pI, n), () => document.removeEventListener(pI, n);
	}
	function gI(e) {
		return !!e.unterpunkte && e.unterpunkte.length > 0;
	}
	function _I(e) {
		return !!(e.loginBeschraenkung || e.userBeschraenkung);
	}
	function vI(e) {
		return !!e.externerLink;
	}
	function yI(e, t) {
		return e.serviceUrl ? vI(e) || !t ? e.serviceUrl : t.replace(/\/+$/, "") + "/" + e.serviceUrl.replace(/^\/+/, "") : "#";
	}
	function bI(e) {
		return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
	}
	var xI = [[[
		"",
		"utility",
		""
	]]], SI = ["[utility]"], CI = (e, t) => ({
		$implicit: e,
		level: 2,
		active: t
	}), wI = (e, t) => ({
		$implicit: e,
		level: 3,
		active: t
	}), TI = (e) => ({
		$implicit: e,
		level: 4,
		active: null
	});
	function EI(e, t) {
		e & 1 && z(0, "i", 9);
	}
	function eL(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 7), G("click", function() {
				E(e);
				let t = q(), n = t.$implicit, r = t.level;
				return D(q().selectColumn(n, r));
			}), L(1, "span", 8), X(2), R(), M(3, EI, 1, 0, "i", 9), z(4, "i", 10), R();
		}
		if (e & 2) {
			let e = q(), t = e.$implicit, n = e.active, r = q();
			J("selected", t === n), j("aria-expanded", t === n)("title", t.beschreibung || null), k(2), Z(t.name), k(), N(r.isLocked(t) ? 3 : -1);
		}
	}
	function tL(e, t) {
		e & 1 && z(0, "i", 9);
	}
	function nL(e, t) {
		if (e & 1 && (z(0, "i", 12), L(1, "span", 13), X(2), R()), e & 2) {
			let e = q(3);
			k(2), Z(e.externalLinkHint);
		}
	}
	function rL(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "a", 11), G("click", function(t) {
				E(e);
				let n = q().$implicit;
				return D(q().onLeafClick(n, t));
			}), L(1, "span", 8), X(2), R(), M(3, tL, 1, 0, "i", 9), M(4, nL, 3, 1), R();
		}
		if (e & 2) {
			let e = q().$implicit, t = q();
			j("href", t.serviceHref(e), v1)("target", t.isExternal(e) ? "_blank" : null)("rel", t.isExternal(e) ? "noopener noreferrer" : null)("title", e.beschreibung || null), k(2), Z(e.name), k(), N(t.isLocked(e) ? 3 : -1), k(), N(t.isExternal(e) ? 4 : -1);
		}
	}
	function iL(e, t) {
		if (e & 1 && M(0, eL, 5, 6, "button", 5)(1, rL, 5, 7, "a", 6), e & 2) {
			let e = t.$implicit;
			N(+!q().hasChildren(e));
		}
	}
	function aL(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 16), G("click", function() {
				E(e);
				let t = q().$implicit;
				return D(q().toggleFlyout(t));
			}), X(1), z(2, "i", 17), R();
		}
		if (e & 2) {
			let e = q().$implicit, t = q();
			J("selected", t.activeTop === e), j("aria-expanded", t.activeTop === e), k(), Q(" ", e.name, " ");
		}
	}
	function oL(e, t) {
		if (e & 1 && (z(0, "i", 19), L(1, "span", 13), X(2), R()), e & 2) {
			let e = q(3);
			k(2), Z(e.externalLinkHint);
		}
	}
	function sL(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "a", 18), G("click", function(t) {
				E(e);
				let n = q().$implicit;
				return D(q().onLeafClick(n, t));
			}), X(1), M(2, oL, 3, 1), R();
		}
		if (e & 2) {
			let e = q().$implicit, t = q();
			j("href", t.serviceHref(e), v1)("target", t.isExternal(e) ? "_blank" : null)("rel", t.isExternal(e) ? "noopener noreferrer" : null), k(), Q(" ", e.name, " "), k(), N(t.isExternal(e) ? 2 : -1);
		}
	}
	function cL(e, t) {
		if (e & 1 && (L(0, "li"), M(1, aL, 3, 4, "button", 14)(2, sL, 3, 5, "a", 15), R()), e & 2) {
			let e = t.$implicit, n = q();
			k(), N(n.hasChildren(e) ? 1 : 2);
		}
	}
	function lL(e, t) {
		e & 1 && e9(0);
	}
	function uL(e, t) {
		if (e & 1 && (L(0, "li"), g5(1, lL, 1, 0, "ng-container", 25), R()), e & 2) {
			let e = t.$implicit, n = q(2), r = u9(1);
			k(), I("ngTemplateOutlet", r)("ngTemplateOutletContext", oC(2, CI, e, n.activeL2));
		}
	}
	function dL(e, t) {
		e & 1 && e9(0);
	}
	function fL(e, t) {
		if (e & 1 && (L(0, "li"), g5(1, dL, 1, 0, "ng-container", 25), R()), e & 2) {
			let e = t.$implicit, n = q(3), r = u9(1);
			k(), I("ngTemplateOutlet", r)("ngTemplateOutletContext", oC(2, wI, e, n.activeL3));
		}
	}
	function pL(e, t) {
		e & 1 && e9(0);
	}
	function mL(e, t) {
		if (e & 1 && (L(0, "li"), g5(1, pL, 1, 0, "ng-container", 25), R()), e & 2) {
			let e = t.$implicit;
			q(4);
			let n = u9(1);
			k(), I("ngTemplateOutlet", n)("ngTemplateOutletContext", aC(2, TI, e));
		}
	}
	function hL(e, t) {
		if (e & 1 && (L(0, "ul", 27), P(1, mL, 2, 4, "li", null, f7), R()), e & 2) {
			let e = q(3);
			k(), F(e.level4Items);
		}
	}
	function gL(e, t) {
		if (e & 1 && (L(0, "div", 24)(1, "ul", 26), P(2, fL, 2, 5, "li", null, f7), R(), M(4, hL, 3, 0, "ul", 27), R()), e & 2) {
			let e = q(2);
			k(2), F(e.level3Items), k(2), N(e.activeL3 ? 4 : -1);
		}
	}
	function _L(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "div", 4)(1, "div", 20)(2, "dguv-interactive-icon", 21), G("click", function() {
				return E(e), D(q().close());
			}), z(3, "i", 22), R(), L(4, "ul", 23), P(5, uL, 2, 5, "li", null, f7), R(), M(7, gL, 5, 1, "div", 24), R()();
		}
		if (e & 2) {
			let e = q();
			k(2), I("label", e.closeLabel), k(3), F(e.level2Items), k(2), N(e.activeL2 ? 7 : -1);
		}
	}
	var vL = class e {
		constructor() {
			this.host = S(gh), this.doc = S(Sd), this.zone = S(sf), this.cdr = S(fC), this.stopExclusive = hI(this.host.nativeElement, () => {
				this.activeTop && (this.close(), this.cdr.markForCheck());
			}), this.trackingFlyoutTop = !1, this.measureFrame = 0, this.menuItems = [], this.relativeServiceUrl = "", this.ariaLabel = "Hauptnavigation", this.hasNavSheet = !1, this.closeLabel = "Menü schließen", this.externalLinkHint = "Öffnet in neuem Tab", this.itemSelect = new O(), this.activeTop = null, this.activeL2 = null, this.activeL3 = null, this.onViewportChange = () => {
				let e = this.doc.defaultView;
				!e || this.measureFrame || (this.measureFrame = e.requestAnimationFrame(() => {
					this.measureFrame = 0, this.measureFlyoutTop();
				}));
			};
		}
		get level2Items() {
			return this.activeTop?.unterpunkte ?? [];
		}
		get level3Items() {
			return this.activeL2?.unterpunkte ?? [];
		}
		get level4Items() {
			return this.activeL3?.unterpunkte ?? [];
		}
		hasChildren(e) {
			return gI(e);
		}
		isLocked(e) {
			return _I(e);
		}
		isExternal(e) {
			return vI(e);
		}
		serviceHref(e) {
			return yI(e, this.relativeServiceUrl);
		}
		onLeafClick(e, t) {
			this.isExternal(e) ? this.close() : bI(t) && (t.preventDefault(), this.itemSelect.emit(e), this.close());
		}
		toggleFlyout(e) {
			this.activeTop === e ? this.close() : (this.activeTop = e, this.activeL2 = null, this.activeL3 = null, this.trackFlyoutTop(!0), mI(this.host.nativeElement));
		}
		selectColumn(e, t) {
			t === 2 ? (this.activeL2 = e, this.activeL3 = null, this.resetColumnScroll(".level-3, .level-4")) : (this.activeL3 = e, this.resetColumnScroll(".level-4"));
		}
		close() {
			this.activeTop = null, this.activeL2 = null, this.activeL3 = null, this.trackFlyoutTop(!1);
		}
		ngOnDestroy() {
			this.stopExclusive(), this.trackFlyoutTop(!1);
		}
		resetColumnScroll(e) {
			this.host.nativeElement.querySelectorAll(`.nav-flyout-col:is(${e})`).forEach((e) => e.scrollTop = 0);
		}
		trackFlyoutTop(e) {
			let t = this.doc.defaultView;
			!t || e === this.trackingFlyoutTop || (this.trackingFlyoutTop = e, this.zone.runOutsideAngular(() => {
				e ? (this.measureFlyoutTop(), t.addEventListener("scroll", this.onViewportChange, { passive: !0 }), t.addEventListener("resize", this.onViewportChange), t.addEventListener("transitionend", this.onViewportChange)) : (t.removeEventListener("scroll", this.onViewportChange), t.removeEventListener("resize", this.onViewportChange), t.removeEventListener("transitionend", this.onViewportChange), this.measureFrame && t.cancelAnimationFrame(this.measureFrame), this.measureFrame = 0);
			}));
		}
		measureFlyoutTop() {
			let e = this.host.nativeElement.querySelector(".navbar");
			if (!e) return;
			let t = Math.max(0, Math.round(e.getBoundingClientRect().bottom));
			this.host.nativeElement.style.setProperty("--nav-flyout-top", `${t}px`);
		}
		onDocumentClick(e) {
			this.activeTop && !this.host.nativeElement.contains(e.target) && this.close();
		}
		onEscape() {
			this.activeTop && this.close();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-navbar"]],
				hostBindings: function(e, t) {
					e & 1 && G("click", function(e) {
						return t.onDocumentClick(e);
					}, x1)("keydown.escape", function() {
						return t.onEscape();
					}, x1);
				},
				inputs: {
					menuItems: "menuItems",
					relativeServiceUrl: "relativeServiceUrl",
					ariaLabel: "ariaLabel",
					hasNavSheet: [
						2,
						"hasNavSheet",
						"hasNavSheet",
						$
					],
					closeLabel: "closeLabel",
					externalLinkHint: "externalLinkHint"
				},
				outputs: { itemSelect: "itemSelect" },
				ngContentSelectors: SI,
				decls: 9,
				vars: 4,
				consts: [
					["flyoutItem", ""],
					[
						1,
						"navbar",
						"color-primary",
						"bg-inverted",
						"large",
						"spacious"
					],
					[1, "navbar-inner"],
					[1, "navmenu"],
					[
						1,
						"nav-flyout",
						"bg-default"
					],
					[
						"type",
						"button",
						1,
						"nav-flyout-item",
						3,
						"selected"
					],
					[1, "nav-flyout-item"],
					[
						"type",
						"button",
						1,
						"nav-flyout-item",
						3,
						"click"
					],
					[1, "nav-flyout-item-label"],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-lock-key",
						"nav-flyout-item-lock"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-right",
						"nav-flyout-item-indicator"
					],
					[
						1,
						"nav-flyout-item",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-square-out",
						"nav-flyout-item-external"
					],
					[1, "external-link-hint"],
					[
						"type",
						"button",
						"aria-haspopup",
						"true",
						1,
						"nav-link",
						3,
						"selected"
					],
					[1, "nav-link"],
					[
						"type",
						"button",
						"aria-haspopup",
						"true",
						1,
						"nav-link",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-down"
					],
					[
						1,
						"nav-link",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-square-out"
					],
					[1, "nav-flyout-inner"],
					[
						1,
						"nav-flyout-close",
						"small",
						3,
						"click",
						"label"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-x"
					],
					[
						1,
						"nav-flyout-col",
						"level-2"
					],
					[
						1,
						"nav-flyout-subnav",
						"is-open"
					],
					[
						4,
						"ngTemplateOutlet",
						"ngTemplateOutletContext"
					],
					[
						1,
						"nav-flyout-col",
						"level-3"
					],
					[
						1,
						"nav-flyout-col",
						"level-4"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(xI), g5(0, iL, 2, 1, "ng-template", null, 0, cC), L(2, "nav", 1)(3, "div", 2)(4, "ul", 3), P(5, cL, 3, 1, "li", null, f7), R(), a9(7), R(), M(8, _L, 8, 2, "div", 4), R()), e & 2 && (k(2), J("has-nav-sheet", t.hasNavSheet), j("aria-label", t.ariaLabel), k(3), F(t.menuItems), k(3), N(t.activeTop ? 8 : -1));
				},
				dependencies: [
					fw,
					dw,
					CE
				],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, yL = [
		[[
			"",
			"utility-top",
			""
		]],
		[[
			"",
			"utility-bottom",
			""
		]],
		[[
			"",
			"meta",
			""
		]]
	], bL = [
		"[utility-top]",
		"[utility-bottom]",
		"[meta]"
	], xL = () => [], SL = (e) => ({ $implicit: e });
	function CL(e, t) {
		if (e & 1 && (L(0, "span", 12), X(1), R()), e & 2) {
			let e = q(2).$implicit;
			k(), Z(e.beschreibung);
		}
	}
	function wL(e, t) {
		e & 1 && z(0, "i", 13);
	}
	function TL(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 9), G("click", function() {
				E(e);
				let t = q().$implicit;
				return D(q().openPanel(t));
			}), L(1, "span", 10)(2, "span", 11), X(3), R(), M(4, CL, 2, 1, "span", 12), R(), M(5, wL, 1, 0, "i", 13), z(6, "i", 14), R();
		}
		if (e & 2) {
			let e = q().$implicit, t = q();
			k(3), Z(e.name), k(), N(e.beschreibung ? 4 : -1), k(), N(t.isLocked(e) ? 5 : -1);
		}
	}
	function EL(e, t) {
		if (e & 1 && (L(0, "span", 12), X(1), R()), e & 2) {
			let e = q(2).$implicit;
			k(), Z(e.beschreibung);
		}
	}
	function eR(e, t) {
		e & 1 && z(0, "i", 13);
	}
	function tR(e, t) {
		if (e & 1 && (z(0, "i", 16), L(1, "span", 17), X(2), R()), e & 2) {
			let e = q(3);
			k(2), Z(e.externalLinkHint);
		}
	}
	function nR(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "a", 15), G("click", function(t) {
				E(e);
				let n = q().$implicit;
				return D(q().onLeafClick(n, t));
			}), L(1, "span", 10)(2, "span", 11), X(3), R(), M(4, EL, 2, 1, "span", 12), R(), M(5, eR, 1, 0, "i", 13), M(6, tR, 3, 1), R();
		}
		if (e & 2) {
			let e = q().$implicit, t = q();
			j("href", t.serviceHref(e), v1)("target", t.isExternal(e) ? "_blank" : null)("rel", t.isExternal(e) ? "noopener noreferrer" : null), k(3), Z(e.name), k(), N(e.beschreibung ? 4 : -1), k(), N(t.isLocked(e) ? 5 : -1), k(), N(t.isExternal(e) ? 6 : -1);
		}
	}
	function rR(e, t) {
		if (e & 1 && M(0, TL, 7, 3, "button", 7)(1, nR, 7, 7, "a", 8), e & 2) {
			let e = t.$implicit;
			N(+!q().hasChildren(e));
		}
	}
	function iR(e, t) {
		e & 1 && e9(0);
	}
	function aR(e, t) {
		if (e & 1 && (L(0, "li"), g5(1, iR, 1, 0, "ng-container", 22), R()), e & 2) {
			let e = t.$implicit;
			q(2);
			let n = u9(1);
			k(), I("ngTemplateOutlet", n)("ngTemplateOutletContext", aC(2, SL, e));
		}
	}
	function oR(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 18), G("click", function() {
				return E(e), D(q().back());
			}), z(1, "i", 19), L(2, "span", 10)(3, "span", 11), X(4), R()()(), L(5, "h2", 20), X(6), R(), L(7, "ul", 21), P(8, aR, 2, 4, "li", null, f7), R();
		}
		if (e & 2) {
			let e = t.$implicit, n = q();
			k(4), Z(n.backLabel), k(), I("id", n.headlineId), k(), Q(" ", e.name, " "), k(2), F(e.unterpunkte ?? function(e, t) {
				let n = bu() + e, r = T();
				return r[n] === f0 ? sb(r, n, t()) : function(e, t) {
					return e[t];
				}(r, n);
			}(3, xL));
		}
	}
	function sR(e, t) {
		e & 1 && e9(0);
	}
	function cR(e, t) {
		if (e & 1 && (L(0, "li"), g5(1, sR, 1, 0, "ng-container", 22), R()), e & 2) {
			let e = t.$implicit;
			q(2);
			let n = u9(1);
			k(), I("ngTemplateOutlet", n)("ngTemplateOutletContext", aC(2, SL, e));
		}
	}
	function lR(e, t) {
		if (e & 1 && (L(0, "div", 5), e7("nav-sheet-leaving"), T5("nav-sheet-entering"), L(1, "ul", 23), P(2, cR, 2, 4, "li", null, f7), R(), L(4, "div", 24), a9(5, 1), R(), L(6, "div", 25), a9(7, 2), R()()), e & 2) {
			let e = q();
			j("data-sheet-view", e.viewToken), k(2), F(e.menuItems);
		}
	}
	function uR(e, t) {
		e & 1 && e9(0);
	}
	function dR(e, t) {
		if (e & 1 && (L(0, "section", 6), e7("nav-sheet-leaving"), T5("nav-sheet-entering"), g5(1, uR, 1, 0, "ng-container", 22), R()), e & 2) {
			let e = q(), n = u9(3);
			j("aria-labelledby", e.headlineId)("data-sheet-view", e.viewToken), k(), I("ngTemplateOutlet", n)("ngTemplateOutletContext", aC(4, SL, t));
		}
	}
	function fR(e, t) {
		e & 1 && e9(0);
	}
	function pR(e, t) {
		if (e & 1 && (L(0, "section", 6), e7("nav-sheet-leaving"), T5("nav-sheet-entering"), g5(1, fR, 1, 0, "ng-container", 22), R()), e & 2) {
			let e = q(), n = u9(3);
			j("aria-labelledby", e.headlineId)("data-sheet-view", e.viewToken), k(), I("ngTemplateOutlet", n)("ngTemplateOutletContext", aC(4, SL, t));
		}
	}
	var mR = "not all and (min-width: 64rem)", hR = 0, gR = class e {
		constructor() {
			this.host = S(gh), this.injector = S(xd), this.doc = S(Sd), this.sheetVisible = this.doc.defaultView?.matchMedia?.(mR) ?? null, this.releaseScrollLock = null, this.uid = `dguv-nav-sheet-${hR++}`, this.menuItems = [], this.relativeServiceUrl = "", this.open = !1, this.openChange = new O(), this.path = [], this.pathChange = new O(), this.ariaLabel = "Hauptnavigation", this.backToRootLabel = "Zurück zur Hauptnavigation", this.backLabelPrefix = "Zurück zu", this.externalLinkHint = "Öffnet in neuem Tab", this.itemSelect = new O(), this.direction = "none", this.panelSlot = 0, this.viewToken = 0, this.emittedPath = null, this.syncScrollLock = () => {
				let e = this.open && (this.sheetVisible?.matches ?? !0);
				e && !this.releaseScrollLock ? this.releaseScrollLock = oI(this.doc) : !e && this.releaseScrollLock && (this.releaseScrollLock(), this.releaseScrollLock = null);
			}, this.sheetVisible?.addEventListener("change", this.syncScrollLock);
		}
		get headlineId() {
			return `${this.uid}-headline-${this.viewToken}`;
		}
		get current() {
			return this.path.length ? this.path[this.path.length - 1] : null;
		}
		get parent() {
			return this.path.length > 1 ? this.path[this.path.length - 2] : null;
		}
		get backLabel() {
			return this.parent ? `${this.backLabelPrefix} ${this.parent.name}` : this.backToRootLabel;
		}
		ngOnChanges(e) {
			let t = e.path;
			t && !t.firstChange && t.currentValue !== this.emittedPath && (this.direction = "none");
			let n = e.open;
			n && this.syncScrollLock(), n && !n.firstChange && (this.open ? this.focusFirstItem() : (this.direction = "none", this.path = []));
		}
		ngOnDestroy() {
			this.sheetVisible?.removeEventListener("change", this.syncScrollLock), this.releaseScrollLock?.(), this.releaseScrollLock = null;
		}
		hasChildren(e) {
			return gI(e);
		}
		isLocked(e) {
			return _I(e);
		}
		isExternal(e) {
			return vI(e);
		}
		serviceHref(e) {
			return yI(e, this.relativeServiceUrl);
		}
		openPanel(e) {
			this.beginTransition("forward"), this.setPath([...this.path, e]), this.focusInCurrentView(".nav-sheet-headline");
		}
		back() {
			let e = this.current;
			if (!e) return;
			this.beginTransition("back"), this.setPath(this.path.slice(0, -1));
			let t = (this.current?.unterpunkte ?? this.menuItems).indexOf(e);
			this.focusInCurrentView(t >= 0 ? `[data-sheet-list] > li:nth-child(${t + 1}) > .nav-sheet-menu-item` : ".nav-sheet-menu-item");
		}
		close() {
			this.open && (this.open = !1, this.syncScrollLock(), this.beginTransition("none", this.current !== null), this.setPath([]), this.openChange.emit(!1), this.restoreFocusToToggle());
		}
		onEscape(e) {
			e.preventDefault(), this.close();
		}
		onLeafClick(e, t) {
			this.isExternal(e) ? this.close() : bI(t) && (t.preventDefault(), this.itemSelect.emit(e), this.close());
		}
		setPath(e) {
			this.path = e, this.emittedPath = e, this.pathChange.emit(e);
		}
		beginTransition(e, t = !0) {
			let n = t ? this.viewElement(this.viewToken) : null;
			n && (n.setAttribute("inert", ""), n.setAttribute("aria-hidden", "true")), this.direction = e, this.viewToken++, this.panelSlot = +(this.panelSlot === 0);
			let r = this.host.nativeElement.querySelector(".nav-sheet-body");
			r && (r.style.setProperty("--nav-sheet-leave-top", `${-r.scrollTop}px`), r.scrollTop = 0);
		}
		viewElement(e) {
			return this.host.nativeElement.querySelector(`[data-sheet-view="${e}"]`);
		}
		focusInCurrentView(e) {
			let t = this.viewToken, n = this.direction !== "none";
			sy(() => {
				let r = this.viewElement(t), i = r?.querySelector(e);
				if (!r || !i || (i.focus({ preventScroll: n }), !n)) return;
				let a = (e) => {
					e.target === r && (r.removeEventListener("animationend", a), i.scrollIntoView({ block: "nearest" }));
				};
				r.addEventListener("animationend", a);
			}, { injector: this.injector });
		}
		focusFirstItem() {
			sy(() => {
				let e = this.host.nativeElement;
				(e.querySelector(".nav-sheet-top .nav-sheet-menu-item") ?? e.querySelector(`[data-sheet-view="${this.viewToken}"] .nav-sheet-menu-item`))?.focus();
			}, { injector: this.injector });
		}
		restoreFocusToToggle() {
			let e = this.host.nativeElement.id;
			!e || typeof document > "u" || document.querySelector(`[aria-controls="${CSS.escape(e)}"]`)?.focus();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-nav-sheet"]],
				inputs: {
					menuItems: "menuItems",
					relativeServiceUrl: "relativeServiceUrl",
					open: [
						2,
						"open",
						"open",
						$
					],
					path: "path",
					ariaLabel: "ariaLabel",
					backToRootLabel: "backToRootLabel",
					backLabelPrefix: "backLabelPrefix",
					externalLinkHint: "externalLinkHint"
				},
				outputs: {
					openChange: "openChange",
					pathChange: "pathChange",
					itemSelect: "itemSelect"
				},
				features: [hp],
				ngContentSelectors: bL,
				decls: 11,
				vars: 9,
				consts: [
					["sheetItem", ""],
					["panelContent", ""],
					[
						1,
						"nav-sheet",
						"color-primary",
						"bg-inverted",
						"large",
						"spacious",
						3,
						"keydown.escape",
						"hidden"
					],
					[1, "nav-sheet-top"],
					[1, "nav-sheet-body"],
					[1, "nav-sheet-root"],
					[
						1,
						"nav-sheet-panel",
						"bg-default",
						"medium",
						"regular"
					],
					[
						"type",
						"button",
						1,
						"nav-sheet-menu-item"
					],
					[1, "nav-sheet-menu-item"],
					[
						"type",
						"button",
						1,
						"nav-sheet-menu-item",
						3,
						"click"
					],
					[1, "nav-sheet-menu-item-text"],
					[1, "nav-sheet-menu-item-label"],
					[1, "nav-sheet-menu-item-subline"],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-lock-key",
						"nav-sheet-menu-item-indicator"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-right",
						"nav-sheet-menu-item-indicator"
					],
					[
						1,
						"nav-sheet-menu-item",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-square-out",
						"nav-sheet-menu-item-indicator"
					],
					[1, "external-link-hint"],
					[
						"type",
						"button",
						1,
						"nav-sheet-menu-item",
						"nav-sheet-back",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-left",
						"nav-sheet-menu-item-icon"
					],
					[
						"tabindex",
						"-1",
						1,
						"nav-sheet-headline",
						3,
						"id"
					],
					[
						"data-sheet-list",
						"",
						1,
						"nav-sheet-menu",
						"nav-sheet-list",
						"bg-neutral",
						"large"
					],
					[
						4,
						"ngTemplateOutlet",
						"ngTemplateOutletContext"
					],
					[
						"data-sheet-list",
						"",
						1,
						"nav-sheet-menu"
					],
					[1, "nav-sheet-bottom"],
					[
						1,
						"nav-sheet-meta",
						"medium"
					]
				],
				template: function(e, t) {
					if (e & 1 && (i9(yL), g5(0, rR, 2, 1, "ng-template", null, 0, cC)(2, oR, 10, 4, "ng-template", null, 1, cC), L(4, "nav", 2), G("keydown.escape", function(e) {
						return t.onEscape(e);
					}), L(5, "div", 3), a9(6), R(), L(7, "div", 4), M(8, lR, 8, 1, "div", 5), M(9, dR, 2, 6, "section", 6), M(10, pR, 2, 6, "section", 6), R()()), e & 2) {
						let e, n;
						k(4), I("hidden", !t.open), j("aria-label", t.ariaLabel), k(3), J("dir-forward", t.direction === "forward")("dir-back", t.direction === "back"), k(), N(t.current ? -1 : 8), k(), N((e = t.panelSlot === 0 && t.current) ? 9 : -1, e), k(), N((n = t.panelSlot === 1 && t.current) ? 10 : -1, n);
					}
				},
				dependencies: [dw],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function _R(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 10), K("click", function() {
				let t = E(e).$implicit;
				return D(q().goTo(t));
			}), X(1), V();
		}
		if (e & 2) {
			let e = t.$implicit, n = q();
			Y(e === n.currentPage ? "btn bg-inverted" : "btn outlined"), j("aria-current", e === n.currentPage ? "page" : null)("aria-label", "Seite " + e), k(), Q(" ", e, " ");
		}
	}
	var vR = class e {
		constructor() {
			this.totalPages = 1, this.currentPage = 1, this.pageChange = new O(), this.pages = [];
		}
		ngOnChanges() {
			this.pages = Array.from({ length: this.totalPages }, (e, t) => t + 1);
		}
		goTo(e) {
			e < 1 || e > this.totalPages || e === this.currentPage || (this.currentPage = e, this.pageChange.emit(e));
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-pagination"]],
				inputs: {
					totalPages: "totalPages",
					currentPage: "currentPage"
				},
				outputs: { pageChange: "pageChange" },
				features: [hp],
				decls: 11,
				vars: 4,
				consts: [
					[
						"aria-label",
						"Seitennavigation",
						1,
						"pagination"
					],
					[
						"aria-label",
						"Erste Seite",
						1,
						"btn",
						"btn-text",
						"icon-only",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-line-left"
					],
					[
						"aria-label",
						"Vorherige Seite",
						1,
						"btn",
						"btn-text",
						"icon-only",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-left"
					],
					[3, "class"],
					[
						"aria-label",
						"Nächste Seite",
						1,
						"btn",
						"btn-text",
						"icon-only",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-right"
					],
					[
						"aria-label",
						"Letzte Seite",
						1,
						"btn",
						"btn-text",
						"icon-only",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-line-right"
					],
					[3, "click"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "nav", 0)(1, "button", 1), K("click", function() {
						return t.goTo(1);
					}), H(2, "i", 2), V(), B(3, "button", 3), K("click", function() {
						return t.goTo(t.currentPage - 1);
					}), H(4, "i", 4), V(), P(5, _R, 2, 5, "button", 5, p7), B(7, "button", 6), K("click", function() {
						return t.goTo(t.currentPage + 1);
					}), H(8, "i", 7), V(), B(9, "button", 8), K("click", function() {
						return t.goTo(t.totalPages);
					}), H(10, "i", 9), V()()), e & 2 && (k(), W("disabled", t.currentPage <= 1), k(2), W("disabled", t.currentPage <= 1), k(2), F(t.pages), k(2), W("disabled", t.currentPage >= t.totalPages), k(2), W("disabled", t.currentPage >= t.totalPages));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	};
	function yR(e, t, n = e.dataset.menuAlign || "auto") {
		if (n === "start" || n === "end") {
			e.classList.toggle("menu-start", n === "start");
			return;
		}
		e.classList.remove("menu-start");
		let r = xR(e), i = t.getBoundingClientRect(), a = e.getBoundingClientRect().left, o = bR(i.left, i.right, r);
		bR(a, a + i.width, r) < o && e.classList.add("menu-start");
	}
	function bR(e, t, n) {
		return Math.max(0, n.left - e) + Math.max(0, t - n.right);
	}
	function xR(e) {
		let t = e.ownerDocument.defaultView, n = 0, r = t.innerWidth;
		for (let i = e.parentElement; i && i !== e.ownerDocument.body; i = i.parentElement) {
			if (t.getComputedStyle(i).overflowX === "visible") continue;
			let e = i.getBoundingClientRect();
			n = Math.max(n, e.left), r = Math.min(r, e.right);
		}
		return {
			left: n,
			right: r
		};
	}
	function SR(e, t) {
		if (e & 1 && (H(0, "br"), X(1)), e & 2) {
			let e = q().$implicit;
			k(), Q("", e.fachlicheReferenz.zusatz, " ");
		}
	}
	function CR(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "a", 7), K("click", function(t) {
				let n = E(e).$implicit;
				return D(q(2).onRolleClick(n, t));
			}), H(1, "i", 8), B(2, "span", 9), X(3), M(4, SR, 2, 1), V()();
		}
		if (e & 2) {
			let e = t.$implicit, n = q(2);
			j("aria-current", n.isAktiv(e) ? "true" : null)("title", e.fachlicheReferenz.zusatz || null), k(), J("ph-check-circle", n.isAktiv(e))("ph-circle", !n.isAktiv(e)), k(2), Q("", e.fachlicheReferenz.bezeichnung, " "), k(), N(e.fachlicheReferenz.zusatz ? 4 : -1);
		}
	}
	function wR(e, t) {
		if (e & 1 && (B(0, "div", 5), P(1, CR, 5, 8, "a", 6, f7), V()), e & 2) {
			let e = q();
			k(), F(e.rollen);
		}
	}
	function TR(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "a", 11), K("click", function(t) {
				let n = E(e).$implicit;
				return D(q(2).onAktionClick(n, t));
			}), H(1, "i", 12), X(2), V();
		}
		if (e & 2) {
			let e = t.$implicit;
			j("href", q(2).serviceHref(e), v1)("title", e.beschreibung || null), k(), Y("ph ph-" + e.icon), k(), Q(" ", e.name, " ");
		}
	}
	function ER(e, t) {
		if (e & 1 && (B(0, "div", 5), P(1, TR, 3, 5, "a", 10, f7), V()), e & 2) {
			let e = q();
			k(), F(e.aktionen);
		}
	}
	function ez(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "div", 5)(1, "a", 13), K("click", function(t) {
				return E(e), D(q().onAbmeldenClick(t));
			}), H(2, "i", 12), X(3), V()();
		}
		if (e & 2) {
			let e = q();
			k(), j("title", e.abmelden.beschreibung || null), k(), Y("ph ph-" + e.abmelden.icon), k(), Q(" ", e.abmelden.name, " ");
		}
	}
	var tz = class e {
		constructor() {
			this.host = S(gh), this.cdr = S(fC), this.injector = S(xd), this.hostClass = "profile-dropdown large spacious", this.benutzerName = "", this.rollen = [], this.aktiveRolle = null, this.aktionen = [], this.abmelden = null, this.relativeServiceUrl = "", this.menuId = "dguv-profile-menu", this.ariaLabel = "Profilmenü", this.menuAlign = "auto", this.rolleSelect = new O(), this.aktionSelect = new O(), this.abmeldenSelect = new O(), this.isOpen = !1, sy(() => {
				this.isOpen && this.placeMenu();
			});
			let e = hI(this.host.nativeElement, () => {
				this.isOpen && (this.close(), this.cdr.markForCheck());
			});
			S(Cd).onDestroy(e);
		}
		set open(e) {
			this.isOpen = e;
		}
		isAktiv(e) {
			return this.aktiveRolle === e;
		}
		toggle() {
			this.isOpen = !this.isOpen, this.isOpen && (sy(() => this.placeMenu(), { injector: this.injector }), mI(this.host.nativeElement));
		}
		placeMenu() {
			let e = this.host.nativeElement.querySelector(".profile-menu");
			e && !e.hidden && yR(this.host.nativeElement, e, this.menuAlign);
		}
		close() {
			this.isOpen = !1;
		}
		onRolleClick(e, t) {
			t.preventDefault(), this.rolleSelect.emit(e), this.close();
		}
		onAktionClick(e, t) {
			this.isPlainLeftClick(t) && (t.preventDefault(), this.aktionSelect.emit(e), this.close());
		}
		onAbmeldenClick(e) {
			e.preventDefault(), this.abmeldenSelect.emit(), this.close();
		}
		serviceHref(e) {
			return e.serviceUrl ? this.relativeServiceUrl ? this.relativeServiceUrl.replace(/\/+$/, "") + "/" + e.serviceUrl.replace(/^\/+/, "") : e.serviceUrl : "#";
		}
		isPlainLeftClick(e) {
			return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
		}
		onDocumentClick(e) {
			this.isOpen && !this.host.nativeElement.contains(e.target) && this.close();
		}
		onEscape() {
			this.isOpen && this.close();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-profile-dropdown"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 1 && G("click", function(e) {
						return t.onDocumentClick(e);
					}, x1)("keydown.escape", function() {
						return t.onEscape();
					}, x1), e & 2 && Y(t.hostClass);
				},
				inputs: {
					benutzerName: "benutzerName",
					rollen: "rollen",
					aktiveRolle: "aktiveRolle",
					aktionen: "aktionen",
					abmelden: "abmelden",
					relativeServiceUrl: "relativeServiceUrl",
					menuId: "menuId",
					ariaLabel: "ariaLabel",
					menuAlign: "menuAlign",
					open: [
						2,
						"open",
						"open",
						$
					]
				},
				outputs: {
					rolleSelect: "rolleSelect",
					aktionSelect: "aktionSelect",
					abmeldenSelect: "abmeldenSelect"
				},
				decls: 9,
				vars: 10,
				consts: [
					[
						"type",
						"button",
						"aria-haspopup",
						"true",
						1,
						"nav-link",
						"profile-trigger",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-user-circle"
					],
					[1, "profile-trigger-name"],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-down"
					],
					[
						1,
						"profile-menu",
						"bg-default",
						3,
						"id",
						"hidden"
					],
					[1, "profile-menu-group"],
					[
						"href",
						"#",
						1,
						"link-styled",
						"profile-case"
					],
					[
						"href",
						"#",
						1,
						"link-styled",
						"profile-case",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph"
					],
					[1, "profile-case-text"],
					[1, "link-styled"],
					[
						1,
						"link-styled",
						3,
						"click"
					],
					["aria-hidden", "true"],
					[
						"href",
						"#",
						1,
						"link-styled",
						3,
						"click"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "button", 0), K("click", function() {
						return t.toggle();
					}), H(1, "i", 1), B(2, "span", 2), X(3), V(), H(4, "i", 3), V(), B(5, "div", 4), M(6, wR, 3, 0, "div", 5), M(7, ER, 3, 0, "div", 5), M(8, ez, 4, 4, "div", 5), V()), e & 2 && (j("aria-expanded", t.isOpen)("aria-controls", t.menuId)("title", t.benutzerName || null), k(3), Z(t.benutzerName), k(2), W("id", t.menuId)("hidden", !t.isOpen), j("aria-label", t.ariaLabel), k(), N(t.rollen.length ? 6 : -1), k(), N(t.aktionen.length ? 7 : -1), k(), N(t.abmelden ? 8 : -1));
				},
				dependencies: [fw],
				styles: ["[_nghost-%COMP%]{display:inline-flex;position:relative}"],
				changeDetection: 1
			});
		}
	}, nz = ["*"];
	function rz(e, t) {
		if (e & 1 && H(0, "img", 0), e & 2) {
			let e = q();
			W("src", e.src)("alt", e.alt);
		}
	}
	function iz(e, t) {
		e & 1 && a9(0);
	}
	function az(e, t) {
		if (e & 1 && (B(0, "p", 2), X(1), V()), e & 2) {
			let e = q(2);
			k(), Z(e.description);
		}
	}
	function oz(e, t) {
		if (e & 1 && (B(0, "p", 3), X(1), V()), e & 2) {
			let e = q(2);
			k(), Z(e.copyright);
		}
	}
	function sz(e, t) {
		if (e & 1 && (B(0, "figcaption", 1), M(1, az, 2, 1, "p", 2), M(2, oz, 2, 1, "p", 3), V()), e & 2) {
			let e = q();
			k(), N(e.showDescription ? 1 : -1), k(), N(e.showCopyright ? 2 : -1);
		}
	}
	var cz = class e {
		constructor() {
			this.aspect = "16-9", this.src = "", this.alt = "", this.showDescription = !1, this.description = "", this.showCopyright = !1, this.copyright = "", this.indent = !1;
		}
		get figureClass() {
			return this.indent ? "image indent" : "image";
		}
		get mediaClass() {
			return `image-media aspect-${this.aspect}`;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-image"]],
				inputs: {
					aspect: "aspect",
					src: "src",
					alt: "alt",
					showDescription: "showDescription",
					description: "description",
					showCopyright: "showCopyright",
					copyright: "copyright",
					indent: "indent"
				},
				ngContentSelectors: nz,
				decls: 5,
				vars: 6,
				consts: [
					[
						3,
						"src",
						"alt"
					],
					[1, "image-caption"],
					[1, "image-description"],
					[1, "image-copyright"]
				],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "figure")(1, "div"), M(2, rz, 1, 2, "img", 0)(3, iz, 1, 0), V(), M(4, sz, 3, 2, "figcaption", 1), V()), e & 2 && (Y(t.figureClass), k(), Y(t.mediaClass), k(), N(t.src ? 2 : 3), k(2), N(t.showDescription || t.showCopyright ? 4 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, lz = [[[
		"",
		8,
		"footer-claim"
	]]], uz = [".footer-claim"];
	function dz(e, t) {
		e & 1 && H(0, "i", 12), e & 2 && Y("ph ph-" + q().icon);
	}
	function fz(e, t) {
		if (e & 1 && (B(0, "span", 11), X(1), V()), e & 2) {
			let e = q(5);
			k(), Z(e.externalLinkHint);
		}
	}
	function pz(e, t) {
		if (e & 1 && (B(0, "a", 9), M(1, dz, 1, 2, "i", 10), X(2), M(3, fz, 2, 1, "span", 11), V()), e & 2) {
			let e = t;
			J("outlined", e.variant === "outlined")("icon-left", !!e.icon), W("href", e.href, v1), j("target", e.external ? "_blank" : null)("rel", e.external ? "noopener noreferrer" : null), k(), N(e.icon ? 1 : -1), k(), Q(" ", e.label, " "), k(), N(e.external ? 3 : -1);
		}
	}
	function mz(e, t) {
		if (e & 1 && (B(0, "div", 4)(1, "p", 7), X(2), V(), B(3, "p"), X(4), V(), M(5, pz, 4, 10, "a", 8), V()), e & 2) {
			let e, t = q().$implicit;
			k(2), Z(t.headline), k(2), Z(t.text), k(), N((e = t.action) ? 5 : -1, e);
		}
	}
	function hz(e, t) {
		if (e & 1 && (B(0, "h3", 13), X(1), V()), e & 2) {
			let e = q(2), t = e.$implicit, n = e.$index;
			W("id", q(2).headingId(n)), k(), Q(" ", t.headline, " ");
		}
	}
	function gz(e, t) {
		if (e & 1 && (B(0, "h4", 13), X(1), V()), e & 2) {
			let e = q(2), t = e.$implicit, n = e.$index;
			W("id", q(2).headingId(n)), k(), Q(" ", t.headline, " ");
		}
	}
	function _z(e, t) {
		if (e & 1 && (B(0, "h2", 13), X(1), V()), e & 2) {
			let e = q(2), t = e.$implicit, n = e.$index;
			W("id", q(2).headingId(n)), k(), Q(" ", t.headline, " ");
		}
	}
	function vz(e, t) {
		if (e & 1 && (H(0, "i", 16), B(1, "span", 11), X(2), V()), e & 2) {
			let e = q(5);
			k(2), Z(e.externalLinkHint);
		}
	}
	function yz(e, t) {
		if (e & 1 && (B(0, "li")(1, "a", 15), X(2), M(3, vz, 3, 1), V()()), e & 2) {
			let e = t.$implicit;
			k(), W("href", e.href, v1), j("target", e.external ? "_blank" : null)("rel", e.external ? "noopener noreferrer" : null), k(), Q(" ", e.label, " "), k(), N(e.external ? 3 : -1);
		}
	}
	function bz(e, t) {
		if (e & 1 && (B(0, "nav", 5), M(1, hz, 2, 2, "h3", 13)(2, gz, 2, 2, "h4", 13)(3, _z, 2, 2, "h2", 13), B(4, "ul", 14), P(5, yz, 4, 5, "li", null, f7), V()()), e & 2) {
			let e, t = q(), n = t.$implicit, r = t.$index, i = q(2);
			j("aria-labelledby", i.headingId(r)), k(), N((e = i.headingLevel) === 3 ? 1 : e === 4 ? 2 : 3), k(4), F(n.links);
		}
	}
	function xz(e, t) {
		if (e & 1 && (B(0, "span", 11), X(1), V()), e & 2) {
			let e = q(5);
			k(), Z(e.externalLinkHint);
		}
	}
	function Sz(e, t) {
		if (e & 1 && (B(0, "li")(1, "a", 18), H(2, "i", 12), B(3, "span"), X(4), V(), M(5, xz, 2, 1, "span", 11), V()()), e & 2) {
			let e = t.$implicit;
			k(), W("href", e.href, v1), j("target", e.external ? "_blank" : null)("rel", e.external ? "noopener noreferrer" : null), k(), Y("ph-bold ph-" + e.icon), k(2), Z(e.label), k(), N(e.external ? 5 : -1);
		}
	}
	function Cz(e, t) {
		if (e & 1 && (B(0, "div", 6)(1, "ul", 17), P(2, Sz, 6, 7, "li", null, f7), V()()), e & 2) {
			let e = q().$implicit;
			k(2), F(e.links);
		}
	}
	function wz(e, t) {
		if (e & 1 && M(0, mz, 6, 3, "div", 4)(1, bz, 7, 2, "nav", 5)(2, Cz, 4, 0, "div", 6), e & 2) {
			let e;
			N((e = t.$implicit.typ) === "text" ? 0 : e === "nav" ? 1 : e === "social" ? 2 : -1);
		}
	}
	function Tz(e, t) {
		if (e & 1 && (B(0, "div", 1), P(1, wz, 3, 1, null, null, f7), V()), e & 2) {
			let e = q();
			k(), F(e.columns);
		}
	}
	function Ez(e, t) {
		if (e & 1 && (B(0, "h3", 19), X(1), V()), e & 2) {
			let e = q(2);
			W("id", e.legalHeadingId), k(), Q(" ", e.legalHeadline, " ");
		}
	}
	function eB(e, t) {
		if (e & 1 && (B(0, "h4", 19), X(1), V()), e & 2) {
			let e = q(2);
			W("id", e.legalHeadingId), k(), Q(" ", e.legalHeadline, " ");
		}
	}
	function tB(e, t) {
		if (e & 1 && (B(0, "h2", 19), X(1), V()), e & 2) {
			let e = q(2);
			W("id", e.legalHeadingId), k(), Q(" ", e.legalHeadline, " ");
		}
	}
	function nB(e, t) {
		if (e & 1 && (H(0, "i", 16), B(1, "span", 11), X(2), V()), e & 2) {
			let e = q(3);
			k(2), Z(e.externalLinkHint);
		}
	}
	function rB(e, t) {
		if (e & 1 && (B(0, "li")(1, "a", 15), X(2), M(3, nB, 3, 1), V()()), e & 2) {
			let e = t.$implicit;
			k(), W("href", e.href, v1), j("target", e.external ? "_blank" : null)("rel", e.external ? "noopener noreferrer" : null), k(), Q(" ", e.label, " "), k(), N(e.external ? 3 : -1);
		}
	}
	function iB(e, t) {
		if (e & 1 && (B(0, "nav", 3), M(1, Ez, 2, 2, "h3", 19)(2, eB, 2, 2, "h4", 19)(3, tB, 2, 2, "h2", 19), B(4, "ul", 20), P(5, rB, 4, 5, "li", null, f7), V()()), e & 2) {
			let e, t = q();
			j("aria-labelledby", t.legalHeadingId), k(), N((e = t.headingLevel) === 3 ? 1 : e === 4 ? 2 : 3), k(4), F(t.legalLinks);
		}
	}
	var aB = 0, oB = class e {
		constructor() {
			this.columns = [], this.legalLinks = [], this.legalHeadline = "Rechtliches", this.ariaLabel = "Fußbereich", this.externalLinkHint = "Öffnet in neuem Tab", this.headingLevel = 2, this.idPrefix = `dguv-footer-${aB++}`, this.legalHeadingId = `${this.idPrefix}-legal`;
		}
		headingId(e) {
			return `${this.idPrefix}-nav-${e}`;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-footer"]],
				inputs: {
					columns: "columns",
					legalLinks: "legalLinks",
					legalHeadline: "legalHeadline",
					ariaLabel: "ariaLabel",
					externalLinkHint: "externalLinkHint",
					headingLevel: "headingLevel"
				},
				ngContentSelectors: uz,
				decls: 5,
				vars: 3,
				consts: [
					[
						1,
						"footer",
						"color-primary",
						"bg-inverted"
					],
					[1, "footer-columns"],
					[1, "footer-bottom"],
					[1, "footer-legal"],
					[1, "footer-slot"],
					[
						1,
						"footer-slot",
						"footer-nav"
					],
					[
						1,
						"footer-slot",
						"footer-slot-social"
					],
					[1, "footer-headline"],
					[
						1,
						"btn",
						"footer-action",
						3,
						"outlined",
						"icon-left",
						"href"
					],
					[
						1,
						"btn",
						"footer-action",
						3,
						"href"
					],
					[
						"aria-hidden",
						"true",
						3,
						"class"
					],
					[1, "external-link-hint"],
					["aria-hidden", "true"],
					[
						1,
						"footer-headline",
						3,
						"id"
					],
					[1, "footer-links"],
					[
						1,
						"link-styled",
						3,
						"href"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-square-out"
					],
					[1, "footer-social"],
					[
						1,
						"link-styled",
						"footer-social-link",
						3,
						"href"
					],
					[
						1,
						"visually-hidden",
						3,
						"id"
					],
					[1, "footer-legal-links"]
				],
				template: function(e, t) {
					e & 1 && (i9(lz), B(0, "footer", 0), M(1, Tz, 3, 0, "div", 1), B(2, "div", 2), M(3, iB, 7, 2, "nav", 3), a9(4), V()()), e & 2 && (j("aria-label", t.ariaLabel), k(), N(t.columns.length ? 1 : -1), k(2), N(t.legalLinks.length ? 3 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, sB = ["track"];
	function cB(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "div", 3)(1, "dguv-info-card", 10), G("dismiss", function() {
				let t = E(e).$implicit;
				return D(q().cardDismiss.emit(t));
			}), L(2, "span", 11), X(3), R(), z(4, "img", 12), L(5, "a", 13), X(6), R()()();
		}
		if (e & 2) {
			let e = t.$implicit, n = q();
			k(), I("headline", e.headline)("text", e.text || "")("showMedia", !!e.image)("showCategory", !!e.category)("showActions", !!e.action)("dismissible", n.dismissible)("dismissLabel", n.dismissLabel), k(2), Z(e.category), k(), j("src", e.image?.src || null)("alt", e.image?.alt || ""), k(), j("href", e.action?.href || null, v1), k(), Z(e.action?.label);
		}
	}
	function lB(e, t) {
		if (e & 1 && (L(0, "p", 19), X(1), R()), e & 2) {
			let e = q(2).$implicit;
			k(), Z(e.description);
		}
	}
	function uB(e, t) {
		if (e & 1 && (L(0, "p", 20), X(1), R()), e & 2) {
			let e = q(2).$implicit;
			k(), Z(e.copyright);
		}
	}
	function dB(e, t) {
		if (e & 1 && (L(0, "figure", 14)(1, "div", 16), z(2, "img", 17), R(), L(3, "figcaption", 18), M(4, lB, 2, 1, "p", 19), M(5, uB, 2, 1, "p", 20), R()()), e & 2) {
			let e = q().$implicit;
			k(2), I("src", e.src)("alt", e.alt), k(2), N(e.description ? 4 : -1), k(), N(e.copyright ? 5 : -1);
		}
	}
	function fB(e, t) {
		if (e & 1 && (L(0, "figure", 15), z(1, "img", 17), R()), e & 2) {
			let e = q().$implicit;
			k(), I("src", e.src)("alt", e.alt);
		}
	}
	function pB(e, t) {
		if (e & 1 && (L(0, "div", 3), M(1, dB, 6, 4, "figure", 14)(2, fB, 2, 2, "figure", 15), R()), e & 2) {
			let e = t.$implicit;
			k(), N(e.description || e.copyright ? 1 : 2);
		}
	}
	function mB(e, t) {
		e & 1 && P(0, pB, 3, 1, "div", 3, f7), e & 2 && F(q().slides);
	}
	var hB = class e {
		constructor() {
			this.slides = [], this.cards = [], this.dismissible = !1, this.dismissLabel = "entfernen", this.cardDismiss = new O(), this.triple = !1, this.label = "Bild", this.labelPlural = "Bilder", this.ariaLabel = "Bildergalerie", this.prevLabel = "Vorheriges Bild", this.nextLabel = "Nächstes Bild", this.activeIndex = 0, this.rangeEnd = 0, this.atStart = !0, this.atEnd = !1, this.zone = S(sf), this.frame = 0, this.fadeFrame = 0, this.pending = null, this.trackWidth = 0, this.onScroll = () => {
				let e = this.trackRef?.nativeElement;
				if (e) {
					if (cancelAnimationFrame(this.fadeFrame), this.fadeFrame = requestAnimationFrame(() => this.fade()), this.pending !== null) {
						if (Math.abs(e.scrollLeft - this.pending) > 1) return;
						this.settle();
					}
					cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.sync());
				}
			}, this.onResize = () => {
				let e = this.trackRef?.nativeElement.clientWidth ?? 0;
				e !== this.trackWidth && (this.trackWidth = e, this.onSettle());
			}, this.onSettle = () => {
				this.settle(), cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.sync());
			};
		}
		get slideCount() {
			return this.cards.length || this.slides.length;
		}
		ngAfterViewInit() {
			this.zone.runOutsideAngular(() => {
				let e = this.trackRef.nativeElement;
				e.addEventListener("scroll", this.onScroll, { passive: !0 }), e.addEventListener("scrollend", this.onSettle), e.addEventListener("wheel", this.onSettle, { passive: !0 }), e.addEventListener("touchstart", this.onSettle, { passive: !0 }), this.trackWidth = e.clientWidth, this.resizeObserver = new ResizeObserver(this.onResize), this.resizeObserver.observe(e), this.frame = requestAnimationFrame(() => this.sync());
			});
		}
		ngOnChanges(e) {
			let t = e.slides && !e.slides.firstChange, n = e.cards && !e.cards.firstChange, r = e.triple && !e.triple.firstChange;
			!t && !n && !r || (this.settle(), t && (this.activeIndex = 0, this.trackRef && (this.trackRef.nativeElement.scrollLeft = 0)), this.zone.runOutsideAngular(() => {
				cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.sync());
			}));
		}
		ngOnDestroy() {
			let e = this.trackRef?.nativeElement;
			e && (e.removeEventListener("scroll", this.onScroll), e.removeEventListener("scrollend", this.onSettle), e.removeEventListener("wheel", this.onSettle), e.removeEventListener("touchstart", this.onSettle)), this.resizeObserver?.disconnect(), cancelAnimationFrame(this.frame), cancelAnimationFrame(this.fadeFrame), clearTimeout(this.settleTimer);
		}
		step(e) {
			this.scrollToIndex(this.activeIndex + e);
		}
		onKeydown(e) {
			if (e.target !== this.trackRef?.nativeElement) return;
			let t;
			switch (e.key) {
				case "ArrowRight":
					t = this.activeIndex + 1;
					break;
				case "ArrowLeft":
					t = this.activeIndex - 1;
					break;
				case "Home":
					t = 0;
					break;
				case "End":
					t = this.slideEls().length - 1;
					break;
				default: return;
			}
			e.preventDefault(), this.scrollToIndex(t);
		}
		scrollToIndex(e) {
			let t = this.slideEls();
			if (!t.length) return;
			let n = this.trackRef.nativeElement, r = Math.max(0, Math.min(e, t.length - 1)), i = this.clampScroll(t[r].offsetLeft - t[0].offsetLeft);
			this.pending = i, this.markSlides(i), this.apply(i), n.style.scrollSnapType = "none", n.scrollTo({
				left: i,
				behavior: "smooth"
			}), this.zone.runOutsideAngular(() => {
				clearTimeout(this.settleTimer), this.settleTimer = setTimeout(this.onSettle, 700);
			});
		}
		settle() {
			if (this.pending === null) return;
			this.pending = null, clearTimeout(this.settleTimer);
			let e = this.trackRef?.nativeElement;
			e && (e.style.scrollSnapType = "");
		}
		sync() {
			let e = this.trackRef?.nativeElement;
			if (e) {
				if (!this.slideEls().length) {
					this.update(0, 0, !0, !0);
					return;
				}
				this.markSlides(e.scrollLeft), this.apply(e.scrollLeft), this.fade();
			}
		}
		fade() {
			let e = this.slideEls(), t = this.trackRef?.nativeElement;
			if (!t || !e.length) return;
			let n = getComputedStyle(t), r = t.clientWidth - parseFloat(n.paddingLeft) - parseFloat(n.paddingRight), i = e[0].offsetLeft;
			e.forEach((e) => {
				let n = e.offsetLeft - i - t.scrollLeft, a = n + e.offsetWidth, o = (Math.min(a, r) - Math.max(n, 0)) / e.offsetWidth, s = String(Math.round(Math.max(0, Math.min(1, o)) * 100) / 100);
				e.style.getPropertyValue("--dguv-carousel-slide-visibility") !== s && e.style.setProperty("--dguv-carousel-slide-visibility", s);
			});
		}
		markSlides(e) {
			let t = this.inGrid(e);
			this.slideEls().forEach((e, n) => {
				e.inert = !t[n];
			});
		}
		apply(e) {
			let t = this.trackRef.nativeElement, n = this.indexAt(e), r = this.inGrid(e), i = r.indexOf(!0), a = r.lastIndexOf(!0);
			this.update(n, i !== -1 && a > i ? a : n, e <= 1, Math.ceil(e) >= t.scrollWidth - t.clientWidth - 1);
		}
		update(e, t, n, r) {
			e === this.activeIndex && t === this.rangeEnd && n === this.atStart && r === this.atEnd || this.zone.run(() => {
				this.activeIndex = e, this.rangeEnd = t, this.atStart = n, this.atEnd = r;
			});
		}
		clampScroll(e) {
			let t = this.trackRef.nativeElement;
			return Math.max(0, Math.min(e, t.scrollWidth - t.clientWidth));
		}
		inGrid(e) {
			let t = this.slideEls();
			if (!t.length) return [];
			let n = this.trackRef.nativeElement, r = getComputedStyle(n), i = n.clientWidth - parseFloat(r.paddingLeft) - parseFloat(r.paddingRight), a = t[0].offsetLeft;
			return t.map((t) => {
				let n = t.offsetLeft - a - e;
				return n >= -1 && n + t.offsetWidth <= i + 1;
			});
		}
		indexAt(e) {
			let t = this.slideEls();
			if (!t.length) return 0;
			let n = t[0].offsetLeft, r = 0, i = 1 / 0;
			return t.forEach((t, a) => {
				let o = Math.abs(t.offsetLeft - n - e);
				o < i && (i = o, r = a);
			}), r;
		}
		slideEls() {
			let e = this.trackRef?.nativeElement;
			return e ? Array.from(e.querySelectorAll(".dguv-carousel-slide")) : [];
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-carousel"]],
				viewQuery: function(e, t) {
					if (e & 1 && s9(sB, 5), e & 2) {
						let e;
						c9(e = l9()) && (t.trackRef = e.first);
					}
				},
				inputs: {
					slides: "slides",
					cards: "cards",
					dismissible: [
						2,
						"dismissible",
						"dismissible",
						$
					],
					dismissLabel: "dismissLabel",
					triple: [
						2,
						"triple",
						"triple",
						$
					],
					label: "label",
					labelPlural: "labelPlural",
					ariaLabel: "ariaLabel",
					prevLabel: "prevLabel",
					nextLabel: "nextLabel"
				},
				outputs: { cardDismiss: "cardDismiss" },
				features: [hp],
				decls: 17,
				vars: 12,
				consts: [
					["track", ""],
					[
						"role",
						"group",
						"aria-roledescription",
						"Karussell",
						1,
						"dguv-carousel"
					],
					[
						"tabindex",
						"0",
						1,
						"dguv-carousel-track",
						3,
						"keydown"
					],
					[1, "dguv-carousel-slide"],
					[1, "dguv-carousel-nav"],
					[
						"aria-live",
						"polite",
						1,
						"dguv-carousel-label"
					],
					[1, "dguv-carousel-buttons"],
					[
						"type",
						"button",
						1,
						"control-btn",
						"small",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-left"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-right"
					],
					[
						1,
						"dguv-carousel-card",
						3,
						"dismiss",
						"headline",
						"text",
						"showMedia",
						"showCategory",
						"showActions",
						"dismissible",
						"dismissLabel"
					],
					[
						"dguvinfocardcategory",
						"",
						1,
						"tag"
					],
					["dguvinfocardmedia", ""],
					[
						"dguvinfocardactions",
						"",
						1,
						"btn"
					],
					[1, "image"],
					[
						1,
						"image",
						"aspect-16-9"
					],
					[
						1,
						"image-media",
						"aspect-16-9"
					],
					[
						3,
						"src",
						"alt"
					],
					[1, "image-caption"],
					[1, "image-description"],
					[1, "image-copyright"]
				],
				template: function(e, t) {
					e & 1 && (L(0, "div", 1)(1, "div", 2, 0), G("keydown", function(e) {
						return t.onKeydown(e);
					}), P(3, cB, 7, 12, "div", 3, f7), M(5, mB, 2, 0), R(), L(6, "div", 4)(7, "p", 5)(8, "span"), X(9), R(), L(10, "span"), X(11), R()(), L(12, "div", 6)(13, "button", 7), G("click", function() {
						return t.step(-1);
					}), z(14, "i", 8), R(), L(15, "button", 7), G("click", function() {
						return t.step(1);
					}), z(16, "i", 9), R()()()()), e & 2 && (J("dguv-carousel--triple", t.triple), j("aria-label", t.ariaLabel), k(3), F(t.cards), k(2), N(t.cards.length ? -1 : 5), k(4), Z(t.rangeEnd > t.activeIndex ? t.labelPlural : t.label), k(2), bS("", t.slideCount ? t.activeIndex + 1 : 0, "", t.rangeEnd > t.activeIndex ? "–" + (t.rangeEnd + 1) : "", " von ", t.slideCount), k(2), I("disabled", t.atStart), j("aria-label", t.prevLabel), k(2), I("disabled", t.atEnd), j("aria-label", t.nextLabel));
				},
				dependencies: [iI],
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, gB = class e {
		constructor() {
			this.value = 0, this.variant = "outside", this.label = "";
		}
		get clampedValue() {
			return Math.max(0, Math.min(100, this.value));
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-progressbar"]],
				inputs: {
					value: [
						2,
						"value",
						"value",
						rw
					],
					variant: "variant",
					label: "label"
				},
				decls: 5,
				vars: 9,
				consts: [
					[
						"role",
						"progressbar",
						"aria-valuemin",
						"0",
						"aria-valuemax",
						"100",
						1,
						"progressbar"
					],
					[1, "progressbar-track"],
					[1, "progressbar-fill"],
					[1, "progressbar-label"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "div", 0)(1, "div", 1), H(2, "div", 2), V(), B(3, "span", 3), X(4), V()()), e & 2 && (T9("--%NS%progressbar-value", t.clampedValue), J("label-inside", t.variant === "inside")("no-label", t.variant === "no-label"), j("aria-valuenow", t.clampedValue)("aria-label", t.label || null), k(4), Q("", t.clampedValue, " %"));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function _B(e, t) {
		e & 1 && (L(0, "span", 2), z(1, "i", 10), R());
	}
	function vB(e, t) {
		e & 1 && (L(0, "span", 2), z(1, "i", 11), R());
	}
	function yB(e, t) {
		if (e & 1 && (L(0, "span", 5), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.message);
		}
	}
	function bB(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-interactive-icon", 12), G("click", function() {
				return E(e), D(q().retry.emit());
			}), z(1, "i", 13), R();
		}
		e & 2 && I("label", q().retryAriaLabel);
	}
	function xB(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-interactive-icon", 14), G("click", function() {
				return E(e), D(q().remove.emit());
			}), z(1, "i", 15), R();
		}
		e & 2 && I("label", q().removeAriaLabel);
	}
	function SB(e, t) {
		if (e & 1 && (L(0, "div", 16)(1, "div", 17), z(2, "div", 18), R()()), e & 2) {
			let e = q();
			T9("--%NS%progressbar-value", e.clampedProgress), j("aria-valuenow", e.clampedProgress)("aria-label", e.progressLabel + " " + e.name);
		}
	}
	var CB = class e {
		constructor() {
			this.name = "", this.state = "default", this.message = "", this.progress = 0, this.removable = !0, this.removeLabel = "entfernen", this.retryable = !1, this.retryLabel = "erneut hochladen", this.successLabel = "Hochgeladen", this.progressLabel = "Upload-Fortschritt", this.remove = new O(), this.retry = new O();
		}
		get hostClasses() {
			return this.state === "error" || this.state === "success" ? `upload-item ${this.state}` : "upload-item";
		}
		get clampedProgress() {
			return Math.max(0, Math.min(100, this.progress));
		}
		get retryAriaLabel() {
			return `${this.name} ${this.retryLabel}`;
		}
		get removeAriaLabel() {
			return `${this.name} ${this.removeLabel}`;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-upload-item"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 2 && Y(t.hostClasses);
				},
				inputs: {
					name: "name",
					state: "state",
					message: "message",
					progress: [
						2,
						"progress",
						"progress",
						rw
					],
					removable: [
						2,
						"removable",
						"removable",
						$
					],
					removeLabel: "removeLabel",
					retryable: [
						2,
						"retryable",
						"retryable",
						$
					],
					retryLabel: "retryLabel",
					successLabel: "successLabel",
					progressLabel: "progressLabel"
				},
				outputs: {
					remove: "remove",
					retry: "retry"
				},
				decls: 13,
				vars: 7,
				consts: [
					[1, "upload-item-thumb"],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-file"
					],
					[1, "upload-item-status"],
					[1, "upload-item-info"],
					[1, "upload-item-name"],
					[1, "upload-item-message"],
					[
						"role",
						"status",
						1,
						"upload-item-status-text"
					],
					[
						1,
						"small",
						"upload-item-retry",
						3,
						"label"
					],
					[
						1,
						"small",
						"upload-item-remove",
						3,
						"label"
					],
					[
						"role",
						"progressbar",
						"aria-valuemin",
						"0",
						"aria-valuemax",
						"100",
						1,
						"progressbar",
						"upload-item-progress",
						3,
						"--%NS%progressbar-value"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph-fill",
						"ph-x-circle"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph-fill",
						"ph-check-circle"
					],
					[
						1,
						"small",
						"upload-item-retry",
						3,
						"click",
						"label"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-clockwise"
					],
					[
						1,
						"small",
						"upload-item-remove",
						3,
						"click",
						"label"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-x"
					],
					[
						"role",
						"progressbar",
						"aria-valuemin",
						"0",
						"aria-valuemax",
						"100",
						1,
						"progressbar",
						"upload-item-progress"
					],
					[1, "progressbar-track"],
					[1, "progressbar-fill"]
				],
				template: function(e, t) {
					e & 1 && (L(0, "span", 0), z(1, "i", 1), M(2, _B, 2, 0, "span", 2)(3, vB, 2, 0, "span", 2), R(), L(4, "span", 3)(5, "span", 4), X(6), R(), M(7, yB, 2, 1, "span", 5), L(8, "span", 6), X(9), R()(), M(10, bB, 2, 1, "dguv-interactive-icon", 7), M(11, xB, 2, 1, "dguv-interactive-icon", 8), M(12, SB, 3, 4, "div", 9)), e & 2 && (k(2), N(t.state === "error" ? 2 : t.state === "success" ? 3 : -1), k(4), Z(t.name), k(), N(t.state === "error" && t.message ? 7 : -1), k(2), Z(t.state === "success" ? t.successLabel : ""), k(), N(t.state === "error" && t.retryable ? 10 : -1), k(), N(t.removable ? 11 : -1), k(), N(t.state === "uploading" ? 12 : -1));
				},
				dependencies: [CE],
				encapsulation: 2,
				changeDetection: 1
			});
		}
	}, wB = (e, t) => t.id;
	function TB(e, t) {
		if (e & 1 && (L(0, "div", 2)(1, "label", 4), X(2), R(), e9(3, 3), R()), e & 2) {
			let e = q(), t = u9(3);
			k(), I("for", e.resolvedInputId), k(), Z(e.label), k(), I("ngTemplateOutlet", t);
		}
	}
	function EB(e, t) {
		e & 1 && e9(0, 3), e & 2 && (q(), I("ngTemplateOutlet", u9(3)));
	}
	function eV(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-upload-item", 16), G("remove", function() {
				let t = E(e).$implicit;
				return D(q(3).remove.emit(t));
			})("retry", function() {
				let t = E(e).$implicit;
				return D(q(3).retry.emit(t));
			}), R();
		}
		if (e & 2) {
			let e = t.$implicit, n = q(3);
			I("name", e.name)("state", e.state ?? "default")("progress", e.progress ?? 0)("message", e.message ?? "")("retryable", e.retryable ?? !1)("removeLabel", n.removeLabel)("retryLabel", n.retryLabel);
		}
	}
	function tV(e, t) {
		if (e & 1 && (L(0, "div", 8), P(1, eV, 1, 7, "dguv-upload-item", 15, wB), R()), e & 2) {
			let e = q(2);
			k(), F(e.files);
		}
	}
	function nV(e, t) {
		if (e & 1 && (L(0, "p", 10), X(1), R()), e & 2) {
			let e = q(2);
			k(), Z(e.hint);
		}
	}
	function rV(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 19), G("click", function() {
				return E(e), D(q(3).retryAll.emit());
			}), z(1, "i", 20), X(2), R();
		}
		if (e & 2) {
			let e = q(3);
			k(2), Q("", e.retryAllLabel, " ");
		}
	}
	function iV(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "button", 21), G("click", function() {
				return E(e), D(q(3).confirmUpload.emit());
			}), X(1), R();
		}
		if (e & 2) {
			let e = q(3);
			I("disabled", e.confirmDisabled), k(), Q(" ", e.confirmLabel, " ");
		}
	}
	function aV(e, t) {
		if (e & 1 && (L(0, "div", 14), M(1, rV, 3, 1, "button", 17), M(2, iV, 2, 2, "button", 18), R()), e & 2) {
			let e = q(2);
			k(), N(e.showRetryAll ? 1 : -1), k(), N(e.confirmLabel ? 2 : -1);
		}
	}
	function oV(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "div", 5)(1, "div", 6), G("dragover", function(t) {
				return E(e), D(q().onDragOver(t));
			})("drop", function(t) {
				return E(e), D(q().onDrop(t));
			}), L(2, "p", 7), X(3), R(), M(4, tV, 3, 0, "div", 8), R(), L(5, "div", 9), M(6, nV, 2, 1, "p", 10), L(7, "input", 11, 1), G("change", function() {
				E(e);
				let t = u9(8);
				return D(q().onInputChange(t));
			}), R(), L(9, "label", 12), z(10, "i", 13), X(11), R()(), M(12, aV, 3, 2, "div", 14), R();
		}
		if (e & 2) {
			let e = q();
			J("single", e.single), k(3), Z(e.dropzoneText), k(), N(e.files.length ? 4 : -1), k(2), N(e.hint ? 6 : -1), k(), I("id", e.resolvedInputId)("multiple", !e.single)("disabled", e.triggerDisabled), j("name", e.name || null)("accept", e.accept || null)("aria-label", e.label ? null : e.ariaLabel || e.triggerLabel), k(2), J("disabled", e.triggerDisabled), I("for", e.resolvedInputId), j("aria-disabled", e.triggerDisabled || null), k(2), Q("", e.triggerLabel, " "), k(), N(e.showRetryAll || e.confirmLabel ? 12 : -1);
		}
	}
	var sV = 0;
	function cV(e, t) {
		let n = t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
		if (!n.length) return !0;
		let r = e.name.toLowerCase(), i = e.type.toLowerCase();
		return n.some((e) => e.startsWith(".") ? r.endsWith(e) : e.endsWith("/*") ? i.startsWith(e.slice(0, -1)) : i === e);
	}
	function lV(e) {
		let t = (e) => e.toLocaleString("de-DE", { maximumFractionDigits: 1 });
		return e >= 1048576 ? `${t(e / 1048576)} MB` : e >= 1024 ? `${t(e / 1024)} KB` : `${e} B`;
	}
	var uV = class e {
		constructor() {
			this.files = [], this.single = !1, this.label = "", this.ariaLabel = "", this.inputId = "", this.name = "", this.accept = "", this.dropzoneText = "Datei auf diese Fläche ziehen.", this.hint = "", this.triggerLabel = "Datei hinzufügen", this.triggerDisabled = !1, this.confirmLabel = "", this.confirmDisabled = !1, this.showRetryAll = !1, this.retryAllLabel = "Alle erneut hochladen", this.removeLabel = "entfernen", this.retryLabel = "erneut hochladen", this.maxFileSize = 0, this.maxFiles = 0, this.maxTotalSize = 0, this.acceptMessage = "Dieses Dateiformat ist nicht zulässig.", this.maxFileSizeMessage = "Die Datei ist größer als {size}.", this.maxFilesMessage = "Es sind höchstens {max} Dateien möglich.", this.maxTotalSizeMessage = "Alle Dateien zusammen dürfen höchstens {size} groß sein.", this.allowDuplicateFileNames = !0, this.duplicateFileNameMessage = "Eine Datei mit diesem Namen ist bereits vorhanden.", this.filesSelected = new O(), this.remove = new O(), this.retry = new O(), this.filesRejected = new O(), this.confirmUpload = new O(), this.retryAll = new O(), this.generatedId = `dguv-file-upload-${++sV}`;
		}
		get counted() {
			return this.files.filter((e) => e.state !== "error" || e.retryable);
		}
		get countedFiles() {
			return this.counted.length;
		}
		get totalSize() {
			return this.counted.reduce((e, t) => e + (t.size ?? 0), 0);
		}
		get resolvedInputId() {
			return this.inputId || this.generatedId;
		}
		onInputChange(e) {
			this.emitFiles(e.files), e.value = "";
		}
		onDragOver(e) {
			e.preventDefault();
		}
		onDrop(e) {
			e.preventDefault(), this.emitFiles(e.dataTransfer?.files ?? null);
		}
		emitFiles(e) {
			let t = Array.from(e ?? []), n = this.single ? t.slice(0, 1) : t;
			if (!n.length) return;
			let r = [], i = [], a = this.maxFiles > 0 && !this.single ? Math.max(0, this.maxFiles - this.countedFiles) : 1 / 0, o = this.maxTotalSize > 0 ? this.single ? this.maxTotalSize : Math.max(0, this.maxTotalSize - this.totalSize) : 1 / 0, s = this.allowDuplicateFileNames || this.single ? null : new Set(this.counted.map((e) => e.name.toLowerCase()));
			for (let e of n) {
				let t = this.check(e, a, o, s);
				t ? i.push(t) : (r.push(e), s?.add(e.name.toLowerCase()), a--, o -= e.size);
			}
			r.length && this.filesSelected.emit(r), i.length && this.filesRejected.emit(i);
		}
		check(e, t, n, r) {
			return cV(e, this.accept) ? this.maxFileSize > 0 && e.size > this.maxFileSize ? {
				file: e,
				reason: "size",
				message: this.maxFileSizeMessage.replace("{size}", lV(this.maxFileSize))
			} : r?.has(e.name.toLowerCase()) ? {
				file: e,
				reason: "duplicate",
				message: this.duplicateFileNameMessage
			} : t <= 0 ? {
				file: e,
				reason: "count",
				message: this.maxFilesMessage.replace("{max}", String(this.maxFiles))
			} : e.size > n ? {
				file: e,
				reason: "total",
				message: this.maxTotalSizeMessage.replace("{size}", lV(this.maxTotalSize))
			} : null : {
				file: e,
				reason: "type",
				message: this.acceptMessage
			};
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-file-upload"]],
				inputs: {
					files: "files",
					single: [
						2,
						"single",
						"single",
						$
					],
					label: "label",
					ariaLabel: "ariaLabel",
					inputId: "inputId",
					name: "name",
					accept: "accept",
					dropzoneText: "dropzoneText",
					hint: "hint",
					triggerLabel: "triggerLabel",
					triggerDisabled: [
						2,
						"triggerDisabled",
						"triggerDisabled",
						$
					],
					confirmLabel: "confirmLabel",
					confirmDisabled: [
						2,
						"confirmDisabled",
						"confirmDisabled",
						$
					],
					showRetryAll: [
						2,
						"showRetryAll",
						"showRetryAll",
						$
					],
					retryAllLabel: "retryAllLabel",
					removeLabel: "removeLabel",
					retryLabel: "retryLabel",
					maxFileSize: [
						2,
						"maxFileSize",
						"maxFileSize",
						rw
					],
					maxFiles: [
						2,
						"maxFiles",
						"maxFiles",
						rw
					],
					maxTotalSize: [
						2,
						"maxTotalSize",
						"maxTotalSize",
						rw
					],
					acceptMessage: "acceptMessage",
					maxFileSizeMessage: "maxFileSizeMessage",
					maxFilesMessage: "maxFilesMessage",
					maxTotalSizeMessage: "maxTotalSizeMessage",
					allowDuplicateFileNames: [
						2,
						"allowDuplicateFileNames",
						"allowDuplicateFileNames",
						$
					],
					duplicateFileNameMessage: "duplicateFileNameMessage"
				},
				outputs: {
					filesSelected: "filesSelected",
					remove: "remove",
					retry: "retry",
					filesRejected: "filesRejected",
					confirmUpload: "confirmUpload",
					retryAll: "retryAll"
				},
				decls: 4,
				vars: 1,
				consts: [
					["upload", ""],
					["fileInput", ""],
					[1, "form-group"],
					[3, "ngTemplateOutlet"],
					[3, "for"],
					[1, "file-upload"],
					[
						1,
						"file-upload-dropzone",
						3,
						"dragover",
						"drop"
					],
					[1, "file-upload-dropzone-text"],
					[
						"role",
						"list",
						1,
						"file-upload-list"
					],
					[1, "file-upload-footer"],
					[1, "file-upload-hint"],
					[
						"type",
						"file",
						1,
						"file-upload-input",
						3,
						"change",
						"id",
						"multiple",
						"disabled"
					],
					[
						1,
						"btn",
						"outlined",
						"small",
						"file-upload-trigger",
						3,
						"for"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-plus"
					],
					[1, "file-upload-actions"],
					[
						"role",
						"listitem",
						3,
						"name",
						"state",
						"progress",
						"message",
						"retryable",
						"removeLabel",
						"retryLabel"
					],
					[
						"role",
						"listitem",
						3,
						"remove",
						"retry",
						"name",
						"state",
						"progress",
						"message",
						"retryable",
						"removeLabel",
						"retryLabel"
					],
					[
						"type",
						"button",
						1,
						"btn",
						"outlined"
					],
					[
						"type",
						"button",
						1,
						"btn",
						3,
						"disabled"
					],
					[
						"type",
						"button",
						1,
						"btn",
						"outlined",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-clockwise"
					],
					[
						"type",
						"button",
						1,
						"btn",
						3,
						"click",
						"disabled"
					]
				],
				template: function(e, t) {
					e & 1 && (M(0, TB, 4, 3, "div", 2)(1, EB, 1, 1, "ng-container", 3), g5(2, oV, 13, 17, "ng-template", null, 0, cC)), e & 2 && N(+!t.label);
				},
				dependencies: [dw, CB],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function dV(e, t) {
		if (e & 1 && (B(0, "li", 1)(1, "span", 3), X(2), V(), B(3, "span", 4), X(4), V()()), e & 2) {
			let e = q().$implicit;
			k(2), Q("+ ", e.step.overflowCount), k(2), Z(e.step.label);
		}
	}
	function fV(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 7), K("click", function() {
				E(e);
				let t = q(2).$implicit;
				return D(q().stepSelect.emit(t.index));
			}), B(1, "span", 8), H(2, "i", 9), V(), B(3, "span", 4), X(4), V()();
		}
		if (e & 2) {
			let e = q(2).$implicit;
			k(4), Z(e.step.label);
		}
	}
	function pV(e, t) {
		e & 1 && H(0, "i", 9);
	}
	function mV(e, t) {
		e & 1 && X(0), e & 2 && Q(" ", q(3).$implicit.stepNumber, " ");
	}
	function hV(e, t) {
		if (e & 1 && (B(0, "span", 8), M(1, pV, 1, 0, "i", 9)(2, mV, 1, 1), V(), B(3, "span", 4), X(4), V()), e & 2) {
			let e = q(2).$implicit;
			k(), N(e.state === "completed" ? 1 : 2), k(3), Z(e.step.label);
		}
	}
	function gV(e, t) {
		if (e & 1 && (B(0, "li", 5), M(1, fV, 5, 1, "button", 6)(2, hV, 5, 2), V()), e & 2) {
			let e = q().$implicit, t = q();
			J("step-completed", e.state === "completed")("step-current", e.state === "current")("step-upcoming", e.state === "upcoming"), j("aria-current", e.state === "current" ? "step" : null), k(), N(t.isNavigable(e) ? 1 : 2);
		}
	}
	function _V(e, t) {
		e & 1 && M(0, dV, 5, 2, "li", 1)(1, gV, 3, 8, "li", 2), e & 2 && N(t.$implicit.state === "overflow" ? 0 : 1);
	}
	var vV = class e {
		constructor() {
			this.steps = [], this.activeIndex = 0, this.layout = "horizontal", this.ariaLabel = "Fortschritt", this.interactive = !1, this.stepSelect = new O();
		}
		isNavigable(e) {
			return this.interactive && e.state === "completed";
		}
		get displaySteps() {
			let e = 0;
			return this.steps.map((t) => {
				if (t.overflowCount !== void 0) return e += t.overflowCount, {
					step: t,
					index: -1,
					stepNumber: -1,
					state: "overflow"
				};
				let n = e++, r = n < this.activeIndex ? "completed" : n === this.activeIndex ? "current" : "upcoming";
				return {
					step: t,
					index: n,
					stepNumber: n + 1,
					state: r
				};
			});
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-progress-indicator"]],
				inputs: {
					steps: "steps",
					activeIndex: [
						2,
						"activeIndex",
						"activeIndex",
						rw
					],
					layout: "layout",
					ariaLabel: "ariaLabel",
					interactive: [
						2,
						"interactive",
						"interactive",
						$
					]
				},
				outputs: { stepSelect: "stepSelect" },
				decls: 3,
				vars: 5,
				consts: [
					[1, "progress-indicator"],
					[
						"aria-hidden",
						"true",
						1,
						"step",
						"step-overflow"
					],
					[
						1,
						"step",
						3,
						"step-completed",
						"step-current",
						"step-upcoming"
					],
					[1, "step-marker"],
					[1, "step-label"],
					[1, "step"],
					[
						"type",
						"button",
						1,
						"step-button"
					],
					[
						"type",
						"button",
						1,
						"step-button",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"step-marker"
					],
					[
						1,
						"ph-bold",
						"ph-check"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "ol", 0), P(1, _V, 2, 1, null, null, f7), V()), e & 2 && (J("vertical", t.layout === "vertical")("interactive", t.interactive), j("aria-label", t.ariaLabel), k(), F(t.displaySteps));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, yV = class e {
		constructor() {
			this.steps = [], this.activeIndex = 0;
		}
		get currentStep() {
			return this.activeIndex + 1;
		}
		get total() {
			return this.steps.length;
		}
		get currentLabel() {
			return this.steps[this.activeIndex] ?? "";
		}
		get progressValue() {
			return this.total === 0 ? 0 : Math.round(this.currentStep / this.total * 100);
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-progress-indicator-mobile"]],
				inputs: {
					steps: "steps",
					activeIndex: [
						2,
						"activeIndex",
						"activeIndex",
						rw
					]
				},
				decls: 8,
				vars: 8,
				consts: [
					[
						"role",
						"progressbar",
						"aria-valuemin",
						"1",
						1,
						"progress-indicator-mobile"
					],
					[1, "progress-indicator-mobile-header"],
					[1, "progress-indicator-mobile-step"],
					[1, "progress-indicator-mobile-label"],
					[1, "progress-indicator-mobile-bar"],
					[1, "progress-indicator-mobile-fill"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "div", 0)(1, "div", 1)(2, "span", 2), X(3), V(), B(4, "span", 3), X(5), V()(), B(6, "div", 4), H(7, "div", 5), V()()), e & 2 && (T9("--%NS%progress-indicator-mobile-value", t.progressValue), j("aria-valuenow", t.currentStep)("aria-valuemax", t.total)("aria-label", "Schritt " + t.currentStep + " von " + t.total + ": " + t.currentLabel), k(3), yS("Schritt ", t.currentStep, " von ", t.total), k(2), Z(t.currentLabel));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, bV = [[[
		"",
		"dguvquoteimage",
		""
	]]], xV = ["[dguvquoteimage]"];
	function SV(e, t) {
		e & 1 && (B(0, "div", 2), a9(1), V());
	}
	function CV(e, t) {
		if (e & 1 && (B(0, "figcaption", 1), M(1, SV, 2, 0, "div", 2), B(2, "p", 3), X(3), V()()), e & 2) {
			let e = q();
			k(), N(e.showAuthorImage ? 1 : -1), k(2), Z(e.source);
		}
	}
	var wV = class e {
		constructor() {
			this.quote = "", this.source = "", this.type = "default", this.showAuthorImage = !0;
		}
		get quoteClasses() {
			let e = ["quote"];
			return this.type === "statement" && e.push("quote-statement"), e.join(" ");
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-quote"]],
				inputs: {
					quote: "quote",
					source: "source",
					type: "type",
					showAuthorImage: [
						2,
						"showAuthorImage",
						"showAuthorImage",
						$
					]
				},
				ngContentSelectors: xV,
				decls: 4,
				vars: 4,
				consts: [
					[1, "quote-text"],
					[1, "quote-author"],
					[1, "quote-author-image"],
					[1, "quote-source"]
				],
				template: function(e, t) {
					e & 1 && (i9(bV), B(0, "figure")(1, "blockquote", 0), X(2), V(), M(3, CV, 4, 2, "figcaption", 1), V()), e & 2 && (Y(t.quoteClasses), k(2), Z(t.quote), k(), N(t.type === "default" ? 3 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, TV = 0, EV = class e {
		constructor() {
			this.cdr = S(fC), this.generatedId = `dguv-radiobutton-${TV++}`, this.id = "", this.name = "", this.value = "on", this.label = "Radiobutton label", this.checked = !1, this.disabled = !1, this.formDisabled = !1, this.required = !1, this.checkedChange = new O(), this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		get inputId() {
			return this.id ? `${this.id}-control` : this.generatedId;
		}
		onNativeChange(e) {
			let t = e.target;
			this.checked = t.checked, this.checkedChange.emit(this.checked), this.onChange(this.checked);
		}
		writeValue(e) {
			this.checked = !!e, this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-radiobutton"]],
				inputs: {
					id: "id",
					name: "name",
					value: "value",
					label: "label",
					checked: [
						2,
						"checked",
						"checked",
						$
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					required: [
						2,
						"required",
						"required",
						$
					]
				},
				outputs: { checkedChange: "checkedChange" },
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 4,
				vars: 8,
				consts: [
					[1, "form-radio"],
					[
						"type",
						"radio",
						3,
						"change",
						"blur",
						"id",
						"name",
						"value",
						"checked",
						"disabled",
						"required"
					],
					[1, "form-radiobutton-label"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "label", 0)(1, "input", 1), K("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), V(), B(2, "span", 2), X(3), V()()), e & 2 && (j("for", t.inputId), k(), W("id", t.inputId)("name", t.name || null)("value", t.value)("checked", t.checked)("disabled", t.isDisabled)("required", t.required), k(2), Z(t.label));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	};
	function eH(e, t) {
		e & 1 && H(0, "i", 9), e & 2 && Y("ph ph-" + q().icon + " radio-option-list-item-icon");
	}
	function tH(e, t) {
		if (e & 1 && (B(0, "span", 7), X(1), V()), e & 2) {
			let e = q();
			k(), Z(e.subline);
		}
	}
	function nH(e, t) {
		if (e & 1 && (B(0, "span", 8)(1, "span", 10), X(2), V()()), e & 2) {
			let e = q();
			k(2), Z(e.tag);
		}
	}
	var rH = 0, iH = class e {
		constructor() {
			this.cdr = S(fC), this.generatedId = `dguv-radio-option-list-item-${rH++}`, this.id = "", this.name = "", this.value = "", this.label = "", this.subline = "", this.icon = "", this.tag = "", this.checked = !1, this.disabled = !1, this.formDisabled = !1, this.required = !1, this.checkedChange = new O(), this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		get inputId() {
			return this.id ? `${this.id}-control` : this.generatedId;
		}
		onNativeChange(e) {
			let t = e.target;
			this.checked = t.checked, this.checkedChange.emit(this.checked), this.onChange(this.checked);
		}
		writeValue(e) {
			this.checked = !!e, this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-radio-option-list-item"]],
				inputs: {
					id: "id",
					name: "name",
					value: "value",
					label: "label",
					subline: "subline",
					icon: "icon",
					tag: "tag",
					checked: [
						2,
						"checked",
						"checked",
						$
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					required: [
						2,
						"required",
						"required",
						$
					]
				},
				outputs: { checkedChange: "checkedChange" },
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 10,
				vars: 11,
				consts: [
					[
						1,
						"form-radio",
						"radio-option-list-item"
					],
					[
						"type",
						"radio",
						3,
						"change",
						"blur",
						"id",
						"name",
						"value",
						"checked",
						"disabled",
						"required"
					],
					[1, "radio-option-list-item-content"],
					[1, "radio-option-list-item-leading"],
					[
						"aria-hidden",
						"true",
						3,
						"class"
					],
					[1, "radio-option-list-item-text"],
					[1, "radio-option-list-item-label"],
					[1, "radio-option-list-item-subline"],
					[1, "radio-option-list-item-trailing"],
					["aria-hidden", "true"],
					[1, "tag"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "label", 0)(1, "input", 1), K("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), V(), B(2, "span", 2)(3, "span", 3), M(4, eH, 1, 2, "i", 4), B(5, "span", 5)(6, "span", 6), X(7), V(), M(8, tH, 2, 1, "span", 7), V()(), M(9, nH, 3, 1, "span", 8), V()()), e & 2 && (j("for", t.inputId), k(), W("id", t.inputId)("name", t.name || null)("value", t.value)("checked", t.checked)("disabled", t.isDisabled)("required", t.required), k(3), N(t.icon ? 4 : -1), k(3), Z(t.label), k(), N(t.subline ? 8 : -1), k(), N(t.tag ? 9 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, aH = (e, t) => t.value;
	function oH(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-radio-option-list-item", 2), G("checkedChange", function(t) {
				let n = E(e).$implicit;
				return D(q().onItemChecked(n, t));
			}), R();
		}
		if (e & 2) {
			let e = t.$implicit, n = q();
			I("name", n.groupName)("value", e.value)("label", e.label)("subline", e.subline ?? "")("icon", e.icon ?? "")("tag", e.tag ?? "")("checked", e.value === n.value)("disabled", n.isDisabled || !!e.disabled);
		}
	}
	var sH = 0, cH = class e {
		constructor() {
			this.cdr = S(fC), this.generatedName = `dguv-radio-option-list-${sH++}`, this.options = [], this.name = "", this.value = null, this.ariaLabel = "", this.ariaLabelledby = "", this.disabled = !1, this.formDisabled = !1, this.valueChange = new O(), this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		get groupName() {
			return this.name || this.generatedName;
		}
		onGroupFocusout(e) {
			let t = e.currentTarget, n = e.relatedTarget;
			n && t.contains(n) || this.onTouched();
		}
		onItemChecked(e, t) {
			t && (this.value = e.value, this.valueChange.emit(e.value), this.onChange(e.value));
		}
		writeValue(e) {
			this.value = e ?? null, this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-radio-option-list"]],
				inputs: {
					options: "options",
					name: "name",
					value: "value",
					ariaLabel: "ariaLabel",
					ariaLabelledby: "ariaLabelledby",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					]
				},
				outputs: { valueChange: "valueChange" },
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 3,
				vars: 2,
				consts: [
					[
						"role",
						"radiogroup",
						1,
						"radio-option-list",
						3,
						"focusout"
					],
					[
						3,
						"name",
						"value",
						"label",
						"subline",
						"icon",
						"tag",
						"checked",
						"disabled"
					],
					[
						3,
						"checkedChange",
						"name",
						"value",
						"label",
						"subline",
						"icon",
						"tag",
						"checked",
						"disabled"
					]
				],
				template: function(e, t) {
					e & 1 && (L(0, "div", 0), G("focusout", function(e) {
						return t.onGroupFocusout(e);
					}), P(1, oH, 1, 8, "dguv-radio-option-list-item", 1, aH), R()), e & 2 && (j("aria-label", t.ariaLabel || null)("aria-labelledby", t.ariaLabelledby || null), k(), F(t.options));
				},
				dependencies: [iH],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, lH = (e, t) => t.value;
	function uH(e, t) {
		if (e & 1 && (B(0, "option", 2), X(1), V()), e & 2) {
			let e = t.$implicit, n = q();
			W("value", e.value)("disabled", e.disabled || null)("selected", e.value === n.value), k(), Q(" ", e.label, " ");
		}
	}
	var dH = 0, fH = /* @__PURE__ */ new Set([
		"ArrowUp",
		"ArrowDown",
		"ArrowLeft",
		"ArrowRight",
		"Home",
		"End",
		"PageUp",
		"PageDown",
		"Enter"
	]), pH = class e {
		constructor() {
			this.cdr = S(fC), this.generatedId = `dguv-select-${dH++}`, this.id = "", this.name = "", this.value = "", this.placeholder = "", this.inputId = "", this.ariaLabel = "", this.options = [], this.state = "default", this.disabled = !1, this.readonly = !1, this.required = !1, this.valueChange = new O(), this.formDisabled = !1, this.onChange = () => {}, this.onTouched = () => {};
		}
		get controlId() {
			return this.inputId || (this.id ? `${this.id}-control` : this.generatedId);
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		get isReadonly() {
			return this.readonly && !this.isDisabled;
		}
		get displayText() {
			if (this.value) {
				let e = this.options.find((e) => e.value === this.value);
				if (e) return e.label;
			}
			return this.placeholder;
		}
		onMouseDown(e) {
			this.isReadonly && (e.preventDefault(), e.currentTarget.focus());
		}
		onKeyDown(e) {
			!this.isReadonly || e.ctrlKey || e.metaKey || (fH.has(e.key) || e.key.length === 1 && !e.altKey) && e.preventDefault();
		}
		onNativeChange(e) {
			let t = e.target;
			this.isReadonly ? t.value = this.value : (this.value = t.value, this.valueChange.emit(this.value), this.onChange(this.value));
		}
		writeValue(e) {
			this.value = e ?? "", this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-select"]],
				inputs: {
					id: "id",
					name: "name",
					value: "value",
					placeholder: "placeholder",
					inputId: "inputId",
					ariaLabel: "ariaLabel",
					options: "options",
					state: "state",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					readonly: [
						2,
						"readonly",
						"readonly",
						$
					],
					required: [
						2,
						"required",
						"required",
						$
					]
				},
				outputs: { valueChange: "valueChange" },
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 7,
				vars: 11,
				consts: [
					[
						1,
						"form-select",
						3,
						"mousedown",
						"keydown",
						"change",
						"blur",
						"id",
						"name",
						"disabled",
						"required"
					],
					[
						"value",
						"",
						"disabled",
						"",
						"hidden",
						"",
						3,
						"selected"
					],
					[
						3,
						"value",
						"disabled",
						"selected"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "select", 0), K("mousedown", function(e) {
						return t.onMouseDown(e);
					})("keydown", function(e) {
						return t.onKeyDown(e);
					})("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), B(1, "button"), X(2), V(), B(3, "option", 1), X(4), V(), P(5, uH, 2, 4, "option", 2, lH), V()), e & 2 && (W("id", t.controlId)("name", t.name || null)("disabled", t.isDisabled)("required", t.required), j("aria-invalid", t.state === "error" ? "true" : null)("aria-readonly", t.isReadonly ? "true" : null)("aria-label", t.ariaLabel || null)("data-state", t.state === "default" ? null : t.state), k(2), Z(t.displayText), k(), W("selected", !t.value), k(), Z(t.placeholder), k(), F(t.options));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, mH = (e, t) => t.value;
	function hH(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "span", 4)(1, "span", 16), X(2), V(), B(3, "button", 17), K("mousedown", function(e) {
				return e.preventDefault();
			})("click", function(t) {
				let n = E(e).$index;
				return D(q().removeChip(n, t));
			}), H(4, "i", 18), V()();
		}
		if (e & 2) {
			let e = t.$implicit, n = q();
			k(2), Z(e.label), k(), W("disabled", n.isDisabled), j("aria-label", e.label + " " + n.removeLabel);
		}
	}
	function gH(e, t) {
		if (e & 1 && (B(0, "span", 5), X(1), V()), e & 2) {
			let e = q();
			k(), Z(e.placeholder);
		}
	}
	function _H(e, t) {
		e & 1 && H(0, "span", 8), e & 2 && j("data-state", q().state);
	}
	function vH(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "li", 19), K("click", function() {
				let t = E(e).$index;
				return D(q().onOptionClick(t + 1));
			}), H(1, "span", 12), B(2, "span", 13), X(3), V()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = q();
			W("id", r.optionId(n + 1)), j("aria-selected", r.isSelected(e))("aria-disabled", e.disabled ? "true" : null)("tabindex", r.activeIndex === n + 1 ? 0 : -1), k(), J("checked", r.isSelected(e)), k(2), Z(e.label);
		}
	}
	var yH = 0, bH = class e {
		constructor() {
			this.host = S(gh), this.cdr = S(fC), this.generatedId = `dguv-multi-select-${yH++}`, this.id = "", this.name = "", this.placeholder = "Bitte auswählen", this.options = [], this.state = "default", this.ariaLabel = "", this.labelledby = "", this.describedby = "", this.inputId = "", this.removeLabel = "entfernen", this.moreLabel = "weitere", this.selectAllLabel = "Alle auswählen", this.maxChips = 5, this.disabled = !1, this.required = !1, this.valueChange = new O(), this.open = !1, this.activeIndex = 0, this.liveMessage = "", this.selected = /* @__PURE__ */ new Set(), this.typeaheadBuffer = "", this.typeaheadTimer = null, this.visibleChips = 0, this.activeChip = 0, this.lastChipSignature = "", this.formDisabled = !1, this.onChange = () => {}, this.onTouched = () => {};
		}
		set value(e) {
			this.selected = new Set(e ?? []);
		}
		get value() {
			return this.options.filter((e) => this.selected.has(e.value)).map((e) => e.value);
		}
		get controlId() {
			return this.inputId || (this.id ? `${this.id}-control` : this.generatedId);
		}
		get listboxId() {
			return `${this.controlId}-listbox`;
		}
		get valueId() {
			return `${this.controlId}-value`;
		}
		optionId(e) {
			return `${this.controlId}-option-${e}`;
		}
		get triggerLabelledby() {
			return this.labelledby ? `${this.labelledby} ${this.valueId}` : this.ariaLabel ? null : this.valueId;
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		get dataState() {
			return this.state === "default" ? null : this.state;
		}
		get enabledOptions() {
			return this.options.filter((e) => !e.disabled);
		}
		get allSelected() {
			let e = this.enabledOptions;
			return e.length > 0 && e.every((e) => this.selected.has(e.value));
		}
		get someSelected() {
			return this.selected.size > 0 && !this.allSelected;
		}
		isSelected(e) {
			return this.selected.has(e.value);
		}
		get selectedOptions() {
			return this.options.filter((e) => this.selected.has(e.value));
		}
		get chipOptions() {
			return this.selectedOptions.slice(0, this.chipLimit);
		}
		get chipLimit() {
			return Math.max(1, Math.floor(this.maxChips) || 1);
		}
		get accessibleValue() {
			let e = this.selectedOptions.map((e) => e.label);
			return e.length ? e.join(", ") : this.placeholder;
		}
		moreText(e) {
			return `+${e} ${this.moreLabel}`;
		}
		toggleOpen() {
			this.isDisabled || (this.open ? this.closeListbox() : this.openListbox());
		}
		openListbox() {
			if (this.isDisabled) return;
			this.open = !0;
			let e = this.options.findIndex((e) => this.selected.has(e.value));
			this.activeIndex = e >= 0 ? e + 1 : 0, this.focusActiveSoon();
		}
		closeListbox(e = !0) {
			this.open && (this.open = !1, this.onTouched(), e && this.focusTrigger());
		}
		onEscape(e) {
			this.open && (e.preventDefault(), this.closeListbox());
		}
		onDocumentPointerDown(e) {
			this.open && !this.host.nativeElement.contains(e.target) && this.closeListbox(!1);
		}
		onTriggerKeydown(e) {
			if (!this.isDisabled) switch (e.key) {
				case "ArrowDown":
				case "ArrowUp":
				case "Enter":
				case " ":
					e.preventDefault(), this.open || this.openListbox();
					break;
				case "Backspace":
				case "Delete":
					this.value.length && (e.preventDefault(), this.clearAll());
					break;
				default: this.isTypeaheadChar(e) && (e.preventDefault(), this.open || this.openListbox(), this.typeahead(e.key));
			}
		}
		onListboxKeydown(e) {
			let t = this.options.length;
			switch (e.key) {
				case "ArrowDown":
					e.preventDefault(), this.setActive(this.nextEnabled(this.activeIndex, 1, t));
					break;
				case "ArrowUp":
					e.preventDefault(), this.setActive(this.nextEnabled(this.activeIndex, -1, t));
					break;
				case "Home":
					e.preventDefault(), this.setActive(this.nextEnabled(-1, 1, t));
					break;
				case "End":
					e.preventDefault(), this.setActive(this.nextEnabled(t + 1, -1, t));
					break;
				case "Enter":
				case " ":
					e.preventDefault(), this.toggleActive();
					break;
				case "Escape":
					e.preventDefault(), this.closeListbox();
					break;
				case "Tab":
					this.closeListbox(!1);
					break;
				default: this.isTypeaheadChar(e) && (e.preventDefault(), this.typeahead(e.key));
			}
		}
		nextEnabled(e, t, n) {
			let r = e + t;
			for (; r >= 0 && r <= n;) {
				if (r === 0 || !this.options[r - 1]?.disabled) return r;
				r += t;
			}
			return e >= 0 && e <= n ? e : t > 0 ? 0 : n;
		}
		setActive(e) {
			this.activeIndex = e, this.focusActiveSoon();
		}
		toggleActive() {
			if (this.activeIndex === 0) this.toggleAll();
			else {
				let e = this.options[this.activeIndex - 1];
				e && this.toggleOption(e);
			}
		}
		onOptionClick(e) {
			e > 0 && this.options[e - 1]?.disabled || (this.activeIndex = e, e === 0 ? this.toggleAll() : this.toggleOption(this.options[e - 1]), this.focusActiveSoon());
		}
		isTypeaheadChar(e) {
			return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
		}
		typeahead(e) {
			this.typeaheadBuffer += e.toLowerCase(), this.typeaheadTimer && clearTimeout(this.typeaheadTimer), this.typeaheadTimer = setTimeout(() => this.typeaheadBuffer = "", 500);
			let t = this.options.findIndex((e) => e.label.toLowerCase().startsWith(this.typeaheadBuffer));
			t >= 0 && this.setActive(t + 1);
		}
		toggleOption(e) {
			e.disabled || (this.selected.has(e.value) ? this.selected.delete(e.value) : this.selected.add(e.value), this.emit(), this.announce(`${e.label} ${this.selected.has(e.value) ? "ausgewählt" : "nicht ausgewählt"}, ${this.selected.size} von ${this.options.length} gewählt`));
		}
		toggleAll() {
			this.allSelected ? (this.enabledOptions.forEach((e) => this.selected.delete(e.value)), this.announce("Alle abgewählt")) : (this.enabledOptions.forEach((e) => this.selected.add(e.value)), this.announce(`Alle ausgewählt, ${this.selected.size} von ${this.options.length}`)), this.emit();
		}
		clearAll(e) {
			e?.stopPropagation(), !this.isDisabled && this.value.length && (this.selected.clear(), this.emit(), this.announce("Auswahl gelöscht"));
		}
		emit() {
			let e = this.value;
			this.valueChange.emit(e), this.onChange(e);
		}
		removeChip(e, t) {
			t?.stopPropagation();
			let n = this.chipOptions[e];
			this.isDisabled || !n || (this.toggleOption(n), setTimeout(() => {
				this.chipRemoveButtons().length ? this.focusChip(e) : this.focusTrigger();
			}));
		}
		onChipsKeydown(e) {
			let t = this.chipRemoveButtons(), n = t.indexOf(e.target);
			if (!(n < 0)) switch (e.key) {
				case "ArrowRight":
				case "ArrowDown":
					e.preventDefault(), this.focusChip(n + 1);
					break;
				case "ArrowLeft":
				case "ArrowUp":
					e.preventDefault(), this.focusChip(n - 1);
					break;
				case "Home":
					e.preventDefault(), this.focusChip(0);
					break;
				case "End":
					e.preventDefault(), this.focusChip(t.length - 1);
					break;
				case "Backspace":
				case "Delete":
					e.preventDefault(), this.removeChip(n);
					break;
				case "Escape": e.preventDefault(), this.focusTrigger();
			}
		}
		chipRemoveButtons() {
			return Array.from(this.host.nativeElement.querySelectorAll(".ms-chip-item:not([hidden]) .ms-chip-remove"));
		}
		focusChip(e) {
			let t = this.chipRemoveButtons();
			t.length ? (this.activeChip = Math.max(0, Math.min(e, t.length - 1)), this.syncChipTabstops(t), t[this.activeChip].focus()) : this.focusTrigger();
		}
		syncChipTabstops(e = this.chipRemoveButtons()) {
			this.activeChip = Math.max(0, Math.min(this.activeChip, e.length - 1)), e.forEach((e, t) => e.setAttribute("tabindex", t === this.activeChip ? "0" : "-1"));
		}
		updateChipOverflow() {
			let e = this.host.nativeElement, t = e.querySelector(".ms-value"), n = e.querySelector(".ms-chip-more");
			if (!t || !n) return;
			let r = Array.from(e.querySelectorAll(".ms-chip-item")), i = this.selectedOptions.length;
			if (!r.length) {
				n.hidden = !0, this.visibleChips = 0;
				return;
			}
			r.forEach((e) => {
				e.hidden = !1, e.style.maxWidth = "";
			}), n.hidden = !1, n.textContent = this.moreText(i - 1);
			let a = parseFloat(getComputedStyle(t).columnGap) || 0, o = t.clientWidth, s = n.offsetWidth, c = r.map((e) => e.offsetWidth), l = r.length, u = 0;
			if (o > 0) {
				let e = 0;
				l = 0;
				for (let t = 1; t <= r.length; t++) {
					let n = e + c[t - 1] + (t > 1 ? a : 0), r = t < i ? a + s : 0;
					if (t > 1 && n + r > o) break;
					u = e, e = n, l = t;
				}
			}
			let d = i - l;
			if (r.forEach((e, t) => e.hidden = t >= l), n.hidden = d <= 0, n.textContent = d > 0 ? this.moreText(d) : "", o > 0) {
				let e = d > 0 ? a + s : 0, t = o - u - (l > 1 ? a : 0) - e;
				t > 0 && c[l - 1] > t && (r[l - 1].style.maxWidth = `${t}px`);
			}
			this.visibleChips = l, this.syncChipTabstops();
		}
		ngAfterViewInit() {
			let e = this.host.nativeElement.querySelector(".ms-field");
			e && typeof ResizeObserver < "u" && (this.resizeObserver = new ResizeObserver(() => this.updateChipOverflow()), this.resizeObserver.observe(e));
		}
		ngAfterViewChecked() {
			let e = `${this.chipOptions.map((e) => e.label).join("")}|${this.selectedOptions.length}|${this.state}|${this.isDisabled}`;
			e !== this.lastChipSignature && (this.lastChipSignature = e, this.updateChipOverflow());
		}
		ngOnDestroy() {
			this.resizeObserver?.disconnect(), this.typeaheadTimer && clearTimeout(this.typeaheadTimer);
		}
		announce(e) {
			this.liveMessage = e;
		}
		focusActiveSoon() {
			setTimeout(() => {
				this.host.nativeElement.querySelector(`#${CSS.escape(this.optionId(this.activeIndex))}`)?.focus();
			});
		}
		focusTrigger() {
			setTimeout(() => {
				this.host.nativeElement.querySelector(".ms-trigger")?.focus();
			});
		}
		onTriggerBlur() {
			this.open || this.onTouched();
		}
		writeValue(e) {
			this.selected = new Set(e ?? []), this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-multi-select"]],
				hostBindings: function(e, t) {
					e & 1 && G("keydown.escape", function(e) {
						return t.onEscape(e);
					})("pointerdown", function(e) {
						return t.onDocumentPointerDown(e);
					}, x1);
				},
				inputs: {
					id: "id",
					name: "name",
					placeholder: "placeholder",
					options: "options",
					state: "state",
					ariaLabel: "ariaLabel",
					labelledby: "labelledby",
					describedby: "describedby",
					inputId: "inputId",
					removeLabel: "removeLabel",
					moreLabel: "moreLabel",
					selectAllLabel: "selectAllLabel",
					maxChips: [
						2,
						"maxChips",
						"maxChips",
						rw
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					required: [
						2,
						"required",
						"required",
						$
					],
					value: "value"
				},
				outputs: { valueChange: "valueChange" },
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 21,
				vars: 30,
				consts: [
					[1, "form-multi-select"],
					[1, "ms-field"],
					[
						"type",
						"button",
						"aria-haspopup",
						"listbox",
						1,
						"ms-trigger",
						3,
						"click",
						"keydown",
						"blur",
						"id",
						"disabled"
					],
					[
						1,
						"ms-value",
						3,
						"keydown"
					],
					[
						1,
						"ms-chip",
						"ms-chip-item",
						"chip",
						"selected",
						"icon-right"
					],
					[1, "ms-placeholder"],
					[
						"hidden",
						"",
						"aria-hidden",
						"true",
						1,
						"ms-chip",
						"ms-chip-more",
						"chip"
					],
					[
						1,
						"ms-visually-hidden",
						3,
						"id"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ms-status-icon"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ms-chevron"
					],
					[
						"role",
						"listbox",
						"aria-multiselectable",
						"true",
						1,
						"ms-listbox",
						3,
						"keydown",
						"id",
						"hidden"
					],
					[
						"role",
						"option",
						1,
						"ms-option",
						"ms-option-all",
						3,
						"click",
						"id"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ms-check"
					],
					[1, "ms-option-label"],
					[
						"role",
						"option",
						1,
						"ms-option",
						3,
						"id"
					],
					[
						"aria-live",
						"polite",
						1,
						"ms-visually-hidden"
					],
					[
						1,
						"chip-text",
						"ms-chip-text"
					],
					[
						"type",
						"button",
						"tabindex",
						"-1",
						1,
						"ms-chip-remove",
						3,
						"mousedown",
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-x-circle",
						"chip-icon"
					],
					[
						"role",
						"option",
						1,
						"ms-option",
						3,
						"click",
						"id"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "div", 0)(1, "div", 1)(2, "button", 2), K("click", function() {
						return t.toggleOpen();
					})("keydown", function(e) {
						return t.onTriggerKeydown(e);
					})("blur", function() {
						return t.onTriggerBlur();
					}), V(), B(3, "span", 3), K("keydown", function(e) {
						return t.onChipsKeydown(e);
					}), P(4, hH, 5, 3, "span", 4, mH), M(6, gH, 2, 1, "span", 5), H(7, "span", 6), B(8, "span", 7), X(9), V()(), M(10, _H, 1, 1, "span", 8), H(11, "span", 9), V(), B(12, "ul", 10), K("keydown", function(e) {
						return t.onListboxKeydown(e);
					}), B(13, "li", 11), K("click", function() {
						return t.onOptionClick(0);
					}), H(14, "span", 12), B(15, "span", 13), X(16), V()(), P(17, vH, 4, 7, "li", 14, mH), V(), B(19, "span", 15), X(20), V()()), e & 2 && (J("open", t.open)("disabled", t.isDisabled), j("data-state", t.dataState), k(2), W("id", t.controlId)("disabled", t.isDisabled), j("aria-expanded", t.open)("aria-controls", t.open ? t.listboxId : null)("aria-labelledby", t.triggerLabelledby)("aria-label", !t.labelledby && t.ariaLabel ? t.ariaLabel : null)("aria-describedby", t.describedby || null)("aria-invalid", t.state === "error" ? "true" : null), k(2), F(t.chipOptions), k(2), N(t.value.length ? -1 : 6), k(2), W("id", t.valueId), k(), Z(t.accessibleValue), k(), N(t.state === "error" || t.state === "success" ? 10 : -1), k(2), W("id", t.listboxId)("hidden", !t.open), j("aria-label", t.labelledby ? null : t.ariaLabel || null)("aria-labelledby", t.labelledby || null), k(), W("id", t.optionId(0)), j("aria-selected", t.allSelected)("tabindex", t.activeIndex === 0 ? 0 : -1), k(), J("checked", t.allSelected)("indeterminate", t.someSelected), k(2), Z(t.selectAllLabel), k(), F(t.options), k(3), Z(t.liveMessage));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	};
	function xH(e, t) {
		if (e & 1 && (L(0, "a", 2), X(1), z(2, "i", 7), R()), e & 2) {
			let e = q();
			j("href", e.resolvedTitleHref, v1), k(), Z(e.title), k(), j("aria-label", e.lockedLabel);
		}
	}
	function SH(e, t) {
		if (e & 1 && (L(0, "span", 2), X(1), z(2, "i", 7), R()), e & 2) {
			let e = q();
			k(), Z(e.title), k(), j("aria-label", e.lockedLabel);
		}
	}
	function CH(e, t) {
		if (e & 1 && (L(0, "span", 3)(1, "span", 8), X(2), R()()), e & 2) {
			let e = q();
			k(2), Z(e.tag);
		}
	}
	function wH(e, t) {
		if (e & 1 && (L(0, "p", 4), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.url);
		}
	}
	function TH(e, t) {
		if (e & 1 && (L(0, "p", 5), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.description);
		}
	}
	function EH(e, t) {
		if (e & 1 && (L(0, "a", 6), X(1), z(2, "i", 9), R()), e & 2) {
			let e = q();
			j("href", e.href || "#", v1), k(), Q(" ", e.linkLabel, " ");
		}
	}
	function eU(e, t) {
		e & 1 && z(0, "dguv-divider");
	}
	var tU = class e {
		constructor() {
			this.title = "", this.tag = "", this.url = "", this.description = "", this.linkLabel = "Link", this.href = "", this.linkTitle = !1, this.titleHref = "", this.showUrl = !0, this.showLink = !0, this.showDivider = !0, this.locked = !1, this.lockedLabel = "Gesperrt", this.hostClass = "search-result";
		}
		get resolvedTitleHref() {
			return this.titleHref || this.href || "#";
		}
		get lockedClass() {
			return this.locked;
		}
		get colorNeutralClass() {
			return this.locked;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-search-result"]],
				hostVars: 6,
				hostBindings: function(e, t) {
					e & 2 && (Y(t.hostClass), J("locked", t.lockedClass)("color-neutral", t.colorNeutralClass));
				},
				inputs: {
					title: "title",
					tag: "tag",
					url: "url",
					description: "description",
					linkLabel: "linkLabel",
					href: "href",
					linkTitle: [
						2,
						"linkTitle",
						"linkTitle",
						$
					],
					titleHref: "titleHref",
					showUrl: [
						2,
						"showUrl",
						"showUrl",
						$
					],
					showLink: [
						2,
						"showLink",
						"showLink",
						$
					],
					showDivider: [
						2,
						"showDivider",
						"showDivider",
						$
					],
					locked: [
						2,
						"locked",
						"locked",
						$
					],
					lockedLabel: "lockedLabel"
				},
				decls: 9,
				vars: 6,
				consts: [
					[1, "search-result-content"],
					[1, "search-result-header"],
					[
						1,
						"search-result-title",
						"text-xxlarge",
						"typo-strong"
					],
					[
						1,
						"tag",
						"borderless",
						"contrast-rich"
					],
					[1, "search-result-url"],
					[1, "search-result-description"],
					[
						1,
						"link-styled",
						"typo-strong"
					],
					[
						"role",
						"img",
						1,
						"ph",
						"ph-lock"
					],
					[1, "tag-text"],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-right"
					]
				],
				template: function(e, t) {
					e & 1 && (L(0, "div", 0)(1, "div", 1), M(2, xH, 3, 3, "a", 2)(3, SH, 3, 2, "span", 2), M(4, CH, 3, 1, "span", 3), R(), M(5, wH, 2, 1, "p", 4), M(6, TH, 2, 1, "p", 5), M(7, EH, 3, 2, "a", 6), R(), M(8, eU, 1, 0, "dguv-divider")), e & 2 && (k(2), N(t.linkTitle ? 2 : 3), k(2), N(t.tag ? 4 : -1), k(), N(t.showUrl && t.url ? 5 : -1), k(), N(t.description ? 6 : -1), k(), N(t.showLink ? 7 : -1), k(), N(t.showDivider ? 8 : -1));
				},
				dependencies: [fw, gM],
				styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column}"],
				changeDetection: 1
			});
		}
	};
	function nU(e, t) {
		if (e & 1 && (L(0, "p", 5), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.hint);
		}
	}
	function rU(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-search-result", 9), G("click", function() {
				let t = E(e).$implicit;
				return D(q(2).resultClick.emit(t));
			}), R();
		}
		if (e & 2) {
			let e = t.$implicit;
			I("title", e.title)("tag", e.tag ?? "")("url", e.url ?? "")("description", e.description ?? "")("linkLabel", e.linkLabel ?? "Link")("href", e.href ?? "#")("linkTitle", e.linkTitle ?? !1)("titleHref", e.titleHref ?? "")("locked", e.locked ?? !1)("lockedLabel", e.lockedLabel ?? "Gesperrt");
		}
	}
	function iU(e, t) {
		e & 1 && P(0, rU, 1, 10, "dguv-search-result", 8, f7), e & 2 && F(q().results);
	}
	function aU(e, t) {
		if (e & 1 && (L(0, "p", 7), X(1), R()), e & 2) {
			let e = q();
			k(), Z(e.emptyText);
		}
	}
	var oU = class e {
		constructor() {
			this.cdr = S(fC), this.heading = "Suchergebnisse", this.results = [], this.searchValue = "", this.searchPlaceholder = "Suchbegriff eingeben", this.searchLabel = "Suchen", this.searchVariant = "button-inset", this.hint = "", this.emptyText = "Keine Ergebnisse gefunden.", this.disabled = !1, this.formDisabled = !1, this.search = new O(), this.searchValueChange = new O(), this.resultClick = new O(), this.hostClass = "search-results", this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		onSearchValueChange(e) {
			this.searchValue = e, this.searchValueChange.emit(e), this.onChange(e);
		}
		writeValue(e) {
			this.searchValue = e ?? "", this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-search-results"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 2 && Y(t.hostClass);
				},
				inputs: {
					heading: "heading",
					results: "results",
					searchValue: "searchValue",
					searchPlaceholder: "searchPlaceholder",
					searchLabel: "searchLabel",
					searchVariant: "searchVariant",
					searchIcon: "searchIcon",
					hint: "hint",
					emptyText: "emptyText",
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					]
				},
				outputs: {
					search: "search",
					searchValueChange: "searchValueChange",
					resultClick: "resultClick"
				},
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 10,
				vars: 9,
				consts: [
					[
						1,
						"search-results-header",
						"bg-inverted"
					],
					[1, "search-results-header-inner"],
					[1, "search-results-heading"],
					[1, "search-results-search"],
					[
						3,
						"valueChange",
						"search",
						"focusout",
						"variant",
						"placeholder",
						"label",
						"icon",
						"value",
						"disabled"
					],
					[1, "search-results-hint"],
					[1, "search-results-list"],
					[1, "search-results-empty"],
					[
						3,
						"title",
						"tag",
						"url",
						"description",
						"linkLabel",
						"href",
						"linkTitle",
						"titleHref",
						"locked",
						"lockedLabel"
					],
					[
						3,
						"click",
						"title",
						"tag",
						"url",
						"description",
						"linkLabel",
						"href",
						"linkTitle",
						"titleHref",
						"locked",
						"lockedLabel"
					]
				],
				template: function(e, t) {
					e & 1 && (L(0, "div", 0)(1, "div", 1)(2, "h1", 2), X(3), R(), L(4, "div", 3)(5, "dguv-search", 4), G("valueChange", function(e) {
						return t.onSearchValueChange(e);
					})("search", function(e) {
						return t.search.emit(e);
					})("focusout", function() {
						return t.onTouched();
					}), R(), M(6, nU, 2, 1, "p", 5), R()()(), L(7, "div", 6), M(8, iU, 2, 0)(9, aU, 2, 1, "p", 7), R()), e & 2 && (k(3), Z(t.heading), k(2), I("variant", t.searchVariant)("placeholder", t.searchPlaceholder)("label", t.searchLabel)("icon", t.searchIcon)("value", t.searchValue)("disabled", t.isDisabled), k(), N(t.hint ? 6 : -1), k(2), N(t.results.length ? 8 : 9));
				},
				dependencies: [
					fw,
					uD,
					tU
				],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, sU = class e {
		constructor() {
			this.label = "", this.variant = "contained", this.disabled = !1, this.triggerLabel = "Weitere Optionen", this.ariaLabel = "", this.ariaDescribedby = "", this.actionClick = new O(), this.triggerClick = new O();
		}
		get actionClasses() {
			let e = ["btn"];
			return this.variant === "outlined" && e.push("outlined"), e.join(" ");
		}
		get triggerClasses() {
			let e = [
				"btn",
				"icon-only",
				"split-btn-trigger"
			];
			return this.variant === "outlined" && e.push("outlined"), e.join(" ");
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-split-button"]],
				inputs: {
					label: "label",
					variant: "variant",
					disabled: "disabled",
					triggerLabel: "triggerLabel",
					ariaLabel: "ariaLabel",
					ariaDescribedby: "ariaDescribedby"
				},
				outputs: {
					actionClick: "actionClick",
					triggerClick: "triggerClick"
				},
				decls: 5,
				vars: 10,
				consts: [
					[
						"role",
						"group",
						1,
						"split-btn"
					],
					[
						"type",
						"button",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-caret-down"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "div", 0)(1, "button", 1), K("click", function(e) {
						return t.actionClick.emit(e);
					}), X(2), V(), B(3, "button", 1), K("click", function(e) {
						return t.triggerClick.emit(e);
					}), H(4, "i", 2), V()()), e & 2 && (k(), Y(t.actionClasses), W("disabled", t.disabled), j("aria-label", t.ariaLabel || null)("aria-describedby", t.ariaDescribedby || null), k(), Q(" ", t.label, " "), k(), Y(t.triggerClasses), W("disabled", t.disabled), j("aria-label", t.triggerLabel));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	}, cU = [
		[[
			"",
			"dguvTagIconLeft",
			""
		]],
		"*",
		[[
			"",
			"dguvTagIconRight",
			""
		]]
	], lU = [
		"[dguvTagIconLeft]",
		"*",
		"[dguvTagIconRight]"
	];
	function uU(e, t) {
		e & 1 && (a9(0), L(1, "span", 3), a9(2, 1), R(), a9(3, 2));
	}
	function dU(e, t) {
		if (e & 1 && (L(0, "button", 4), e9(1, 5), R()), e & 2) {
			let e = q(), t = u9(1);
			J("borderless", !e.showBorder), k(), I("ngTemplateOutlet", t);
		}
	}
	function fU(e, t) {
		if (e & 1 && (L(0, "span", 6), e9(1, 5), R()), e & 2) {
			let e = q(), t = u9(1);
			J("borderless", !e.showBorder), k(), I("ngTemplateOutlet", t);
		}
	}
	var pU = class e {
		constructor() {
			this.interactive = !1, this.showBorder = !0;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-tag"]],
				inputs: {
					interactive: "interactive",
					showBorder: "showBorder"
				},
				ngContentSelectors: lU,
				decls: 4,
				vars: 1,
				consts: [
					["content", ""],
					[
						"type",
						"button",
						1,
						"tag",
						"interactive",
						3,
						"borderless"
					],
					[
						1,
						"tag",
						3,
						"borderless"
					],
					[1, "tag-text"],
					[
						"type",
						"button",
						1,
						"tag",
						"interactive"
					],
					[3, "ngTemplateOutlet"],
					[1, "tag"]
				],
				template: function(e, t) {
					e & 1 && (i9(cU), g5(0, uU, 4, 0, "ng-template", null, 0, cC), M(2, dU, 2, 3, "button", 1)(3, fU, 2, 3, "span", 2)), e & 2 && (k(2), N(t.interactive ? 2 : 3));
				},
				dependencies: [dw],
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	}, mU = class e {
		constructor() {
			this.dguvTableFilter = "", this.template = S(m6);
		}
		static ngTemplateContextGuard(e, t) {
			return !0;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵdir = o5({
				type: e,
				selectors: [[
					"ng-template",
					"dguvTableFilter",
					""
				]],
				inputs: { dguvTableFilter: "dguvTableFilter" }
			});
		}
	}, hU = class e {
		constructor() {
			this.dguvTableCell = "", this.template = S(m6);
		}
		static ngTemplateContextGuard(e, t) {
			return !0;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵdir = o5({
				type: e,
				selectors: [[
					"ng-template",
					"dguvTableCell",
					""
				]],
				inputs: { dguvTableCell: "dguvTableCell" }
			});
		}
	}, gU = (e, t) => ({
		$implicit: e,
		column: t
	}), _U = (e, t) => t.key;
	function vU(e, t) {
		e & 1 && z(0, "col"), e & 2 && T9("width", t.$implicit.width || null);
	}
	function yU(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "th", 9)(1, "div", 10)(2, "span", 11), X(3), R(), L(4, "dguv-interactive-icon", 12), G("click", function() {
				E(e);
				let t = q().$implicit;
				return D(q(2).toggleSort(t));
			}), z(5, "i", 13), R()()();
		}
		if (e & 2) {
			let e = q().$implicit, t = q(2);
			J("table-cell--action", e.align === "end"), j("aria-sort", t.ariaSort(e)), k(3), Z(e.label), k(), I("iconSize", 16)("label", "Nach " + e.label + " sortieren"), k(), Y(t.sortIconClass(e));
		}
	}
	function bU(e, t) {
		if (e & 1 && (L(0, "th", 14), X(1), R()), e & 2) {
			let e = q().$implicit;
			J("table-cell--action", e.align === "end"), k(), Q(" ", e.label, " ");
		}
	}
	function xU(e, t) {
		if (e & 1 && M(0, yU, 6, 8, "th", 7)(1, bU, 2, 3, "th", 8), e & 2) {
			let e = t.$implicit;
			N(+!q(2).isSortable(e));
		}
	}
	function SU(e, t) {
		if (e & 1 && (L(0, "div", 16), e9(1, 17), R()), e & 2) {
			let e = q().$implicit;
			k(), I("ngTemplateOutlet", t)("ngTemplateOutletContext", oC(2, gU, e, e));
		}
	}
	function CU(e, t) {
		if (e & 1 && (L(0, "td"), M(1, SU, 2, 5, "div", 16), R()), e & 2) {
			let e, n = t.$implicit, r = q(3);
			J("table-cell--action", n.align === "end"), k(), N((e = r.filterTemplate(n)) ? 1 : -1, e);
		}
	}
	function wU(e, t) {
		if (e & 1 && (L(0, "tr", 5), P(1, CU, 2, 3, "td", 15, _U), R()), e & 2) {
			let e = q(2);
			k(), F(e.columns);
		}
	}
	function TU(e, t) {
		if (e & 1 && (L(0, "td")(1, "div", 18), e9(2, 17), R()()), e & 2) {
			let e = q().$implicit, n = q(), r = n.$implicit, i = n.$index, a = q(2);
			J("table-cell--action", e.align === "end"), k(2), I("ngTemplateOutlet", t)("ngTemplateOutletContext", a.cellContext(r, e, i, "table"));
		}
	}
	function EU(e, t) {
		if (e & 1 && (L(0, "td")(1, "dguv-tag", 21), X(2), R()()), e & 2) {
			let e = q(2).$implicit, t = q().$implicit, n = q(2);
			Y("color-" + (n.statusOf(t, e)?.color ?? "neutral")), k(), I("showBorder", !1), k(), Z(n.statusOf(t, e)?.label);
		}
	}
	function eW(e, t) {
		if (e & 1 && (L(0, "td", 20)(1, "a", 22), X(2), z(3, "i", 23), R()()), e & 2) {
			let e = q(2).$implicit, t = q().$implicit, n = q(2);
			k(), I("href", n.actionOf(t, e)?.href, v1), k(), Q(" ", n.actionOf(t, e)?.label, " ");
		}
	}
	function tW(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "a", 25), G("click", function(t) {
				E(e);
				let n = q(4).$implicit;
				return D(q(2).activateRow(n, t));
			}), X(1), R();
		}
		if (e & 2) {
			let e = q(3).$implicit, t = q().$implicit, n = q(2);
			I("href", n.rowHref(t), v1), j("aria-label", n.rowLinkLabel(t)), k(), Z(n.text(t, e));
		}
	}
	function nW(e, t) {
		if (e & 1 && X(0), e & 2) {
			let e = q(3).$implicit, t = q().$implicit;
			Q(" ", q(2).text(t, e), " ");
		}
	}
	function rW(e, t) {
		if (e & 1 && (L(0, "td"), M(1, tW, 2, 3, "a", 24)(2, nW, 1, 1), R()), e & 2) {
			let e = q(2).$index, t = q().$implicit, n = q(2);
			k(), N(e === 0 && n.isInteractiveRow(t) ? 1 : 2);
		}
	}
	function iW(e, t) {
		if (e & 1 && M(0, EU, 3, 4, "td", 19)(1, eW, 4, 2, "td", 20)(2, rW, 3, 1, "td"), e & 2) {
			let e, t = q().$implicit;
			N((e = q(3).cellType(t)) === "status" ? 0 : e === "action" ? 1 : 2);
		}
	}
	function aW(e, t) {
		if (e & 1 && M(0, TU, 3, 4, "td", 15)(1, iW, 3, 1), e & 2) {
			let e, n = t.$implicit;
			N((e = q(3).cellTemplate(n)) ? 0 : 1, e);
		}
	}
	function oW(e, t) {
		if (e & 1 && (L(0, "tr"), P(1, aW, 2, 1, null, null, _U), R()), e & 2) {
			let e = t.$implicit, n = q(2);
			J("table-row--interactive", n.isInteractiveRow(e)), k(), F(n.columns);
		}
	}
	function sW(e, t) {
		if (e & 1 && (L(0, "div", 0)(1, "table", 2)(2, "colgroup"), P(3, vU, 1, 2, "col", 3, _U), R(), L(5, "thead")(6, "tr", 4), P(7, xU, 2, 1, null, null, _U), R(), M(9, wU, 3, 0, "tr", 5), R(), L(10, "tbody"), P(11, oW, 3, 2, "tr", 6, p7), R()()()), e & 2) {
			let e = q();
			k(3), F(e.columns), k(4), F(e.columns), k(2), N(e.hasFilters ? 9 : -1), k(2), F(e.displayRows);
		}
	}
	function cW(e, t) {
		if (e & 1 && e9(0, 17), e & 2) {
			let e = q().$implicit, n = q(), r = n.$implicit, i = n.$index, a = q(2);
			I("ngTemplateOutlet", t)("ngTemplateOutletContext", a.cellContext(r, e, i, "accordion"));
		}
	}
	function lW(e, t) {
		if (e & 1 && (L(0, "span")(1, "dguv-tag", 21), X(2), R()()), e & 2) {
			let e = q(2).$implicit, t = q().$implicit, n = q(2);
			Y("color-" + (n.statusOf(t, e)?.color ?? "neutral")), k(), I("showBorder", !1), k(), Z(n.statusOf(t, e)?.label);
		}
	}
	function uW(e, t) {
		if (e & 1 && (L(0, "a", 22), X(1), z(2, "i", 23), R()), e & 2) {
			let e = q(2).$implicit, t = q().$implicit, n = q(2);
			I("href", n.actionOf(t, e)?.href, v1), k(), Q(" ", n.actionOf(t, e)?.label, " ");
		}
	}
	function dW(e, t) {
		if (e & 1 && (L(0, "span", 29), X(1), R()), e & 2) {
			let e = q(2).$implicit, t = q().$implicit, n = q(2);
			k(), Z(n.text(t, e));
		}
	}
	function fW(e, t) {
		if (e & 1 && M(0, lW, 3, 4, "span", 19)(1, uW, 3, 2, "a", 22)(2, dW, 2, 1, "span", 29), e & 2) {
			let e, t = q().$implicit;
			N((e = q(3).cellType(t)) === "status" ? 0 : e === "action" ? 1 : 2);
		}
	}
	function pW(e, t) {
		if (e & 1 && (L(0, "div", 32)(1, "span", 33), X(2), R(), M(3, cW, 1, 2, "ng-container", 17)(4, fW, 3, 1), R()), e & 2) {
			let e, n = t.$implicit, r = q(3);
			k(2), Z(n.label), k(), N((e = r.cellTemplate(n)) ? 3 : 4, e);
		}
	}
	function mW(e, t) {
		if (e & 1 && (L(0, "details", 26)(1, "summary", 27)(2, "span", 28), X(3), L(4, "span", 29), X(5), R()(), z(6, "i", 30), R(), L(7, "div", 31), P(8, pW, 5, 2, "div", 32, _U), R()()), e & 2) {
			let e = t.$implicit, n = t.$index, r = q(2);
			I("open", n === 0), k(3), Q("", r.keyColumn?.label, " "), k(2), Z(r.keyText(e)), k(3), F(r.restColumns);
		}
	}
	function hW(e, t) {
		if (e & 1 && (L(0, "div", 1), P(1, mW, 10, 3, "details", 26, p7), R()), e & 2) {
			let e = q();
			k(), F(e.displayRows);
		}
	}
	var gW = class e {
		constructor() {
			this.columns = [], this.rows = [], this.layout = "auto", this.interactiveRows = !1, this.sortChange = new O(), this.rowActivate = new O(), this.sortKey = null, this.sortDirection = "ascending", this.displayRows = [];
		}
		ngOnInit() {
			this.applySort();
		}
		ngOnChanges() {
			this.applySort();
		}
		cellTemplate(e) {
			return this.cellDefs?.find((t) => t.dguvTableCell === e.key)?.template ?? null;
		}
		cellContext(e, t, n, r) {
			return {
				$implicit: e,
				row: e,
				column: t,
				value: e[t.key],
				index: n,
				view: r
			};
		}
		filterTemplate(e) {
			return this.filterDefs?.find((t) => t.dguvTableFilter === e.key)?.template ?? null;
		}
		get hasFilters() {
			return this.columns.some((e) => this.filterTemplate(e) !== null);
		}
		cellType(e) {
			return e.type ?? "text";
		}
		get keyColumn() {
			return this.columns[0];
		}
		get restColumns() {
			return this.columns.slice(1);
		}
		keyText(e) {
			return this.keyColumn ? this.text(e, this.keyColumn) : "";
		}
		isInteractiveRow(e) {
			return this.interactiveRows && this.keyColumn !== void 0 && this.cellType(this.keyColumn) === "text" && this.cellTemplate(this.keyColumn) === null && this.rowHref(e) !== null;
		}
		rowHref(e) {
			return typeof e.rowHref == "string" && e.rowHref.length > 0 ? e.rowHref : null;
		}
		rowLinkLabel(e) {
			return typeof e.rowLinkLabel == "string" && e.rowLinkLabel.length > 0 ? e.rowLinkLabel : `Details zu ${this.keyText(e) || "dieser Zeile"} öffnen`;
		}
		activateRow(e, t) {
			let n = this.rowHref(e);
			n && this.rowActivate.emit({
				row: e,
				href: n,
				sourceEvent: t
			});
		}
		isSortable(e) {
			return e.sortable ?? this.cellType(e) !== "action";
		}
		ariaSort(e) {
			return this.sortKey === e.key ? this.sortDirection : "none";
		}
		sortIconClass(e) {
			return this.sortKey === e.key ? this.sortDirection === "ascending" ? "ph-bold ph-sort-ascending" : "ph-bold ph-sort-descending" : "ph-bold ph-arrows-down-up";
		}
		toggleSort(e) {
			this.isSortable(e) && (this.sortKey === e.key ? this.sortDirection = this.sortDirection === "ascending" ? "descending" : "ascending" : (this.sortKey = e.key, this.sortDirection = "ascending"), this.applySort(), this.sortChange.emit({
				key: this.sortKey,
				direction: this.sortDirection
			}));
		}
		statusOf(e, t) {
			let n = e[t.key];
			return this.isStatus(n) ? n : null;
		}
		actionOf(e, t) {
			let n = e[t.key];
			return this.isAction(n) ? n : null;
		}
		text(e, t) {
			let n = e[t.key];
			return typeof n == "string" ? n : "";
		}
		isStatus(e) {
			return !!e && typeof e == "object" && "color" in e;
		}
		isAction(e) {
			return !!e && typeof e == "object" && "href" in e;
		}
		applySort() {
			let e = this.sortKey ? this.columns.find((e) => e.key === this.sortKey) : void 0;
			if (!e) {
				this.displayRows = [...this.rows];
				return;
			}
			let t = this.sortDirection === "ascending" ? 1 : -1;
			this.displayRows = [...this.rows].sort((n, r) => t * this.compare(this.sortValue(n, e), this.sortValue(r, e)));
		}
		sortValue(e, t) {
			let n = e[t.key];
			return typeof n == "string" ? n : this.isStatus(n) || this.isAction(n) ? n.label : "";
		}
		compare(e, t) {
			let n = this.toComparable(e), r = this.toComparable(t);
			return typeof n == "number" && typeof r == "number" ? n - r : String(n).localeCompare(String(r), "de");
		}
		toComparable(e) {
			let t = e.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
			if (t) return +`${t[3]}${t[2]}${t[1]}`;
			let n = e.replace(/[^\d,.-]/g, "").replace(",", ".");
			return n !== "" && !Number.isNaN(Number(n)) && /\d/.test(e) ? Number(n) : e.toLocaleLowerCase("de");
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-table"]],
				contentQueries: function(e, t, n) {
					if (e & 1 && o9(n, mU, 5)(n, hU, 5), e & 2) {
						let e;
						c9(e = l9()) && (t.filterDefs = e), c9(e = l9()) && (t.cellDefs = e);
					}
				},
				inputs: {
					columns: "columns",
					rows: "rows",
					layout: "layout",
					interactiveRows: "interactiveRows"
				},
				outputs: {
					sortChange: "sortChange",
					rowActivate: "rowActivate"
				},
				features: [hp],
				decls: 3,
				vars: 4,
				consts: [
					[1, "table-wrapper"],
					[
						1,
						"table-mobile",
						"accordion"
					],
					[1, "table"],
					[3, "width"],
					[1, "bg-inverted"],
					[1, "table-filter-row"],
					[3, "table-row--interactive"],
					[
						"scope",
						"col",
						1,
						"is-sortable",
						3,
						"table-cell--action"
					],
					[
						"scope",
						"col",
						3,
						"table-cell--action"
					],
					[
						"scope",
						"col",
						1,
						"is-sortable"
					],
					[1, "table-th-inner"],
					[1, "table-th-label"],
					[
						1,
						"small",
						3,
						"click",
						"iconSize",
						"label"
					],
					["aria-hidden", "true"],
					["scope", "col"],
					[3, "table-cell--action"],
					[1, "table-filter-inner"],
					[
						3,
						"ngTemplateOutlet",
						"ngTemplateOutletContext"
					],
					[1, "table-cell-inner"],
					[3, "class"],
					[1, "table-cell--action"],
					[3, "showBorder"],
					[
						1,
						"link-styled",
						3,
						"href"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-right"
					],
					[
						1,
						"table-row-link",
						3,
						"href"
					],
					[
						1,
						"table-row-link",
						3,
						"click",
						"href"
					],
					[
						1,
						"accordion-item",
						"bg-default",
						3,
						"open"
					],
					[1, "accordion-header"],
					[1, "accordion-title"],
					[1, "table-mobile-value"],
					[
						"aria-hidden",
						"true",
						1,
						"accordion-icon",
						"ph-bold",
						"ph-caret-down"
					],
					[1, "accordion-panel"],
					[1, "table-mobile-field"],
					[1, "table-mobile-label"]
				],
				template: function(e, t) {
					e & 1 && (L(0, "div"), M(1, sW, 13, 1, "div", 0), M(2, hW, 3, 0, "div", 1), R()), e & 2 && (J("table-responsive", t.layout === "auto"), k(), N(t.layout === "accordion" ? -1 : 1), k(), N(t.layout === "table" ? -1 : 2));
				},
				dependencies: [
					pU,
					CE,
					dw
				],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, _W = ["*"], vW = class e {
		constructor() {
			this.label = "", this.active = !1, this.panelId = "", this.tabId = "";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-tab-panel"]],
				hostVars: 1,
				hostBindings: function(e, t) {
					e & 2 && W("hidden", !t.active);
				},
				inputs: { label: "label" },
				ngContentSelectors: _W,
				decls: 2,
				vars: 2,
				consts: [[
					"role",
					"tabpanel",
					1,
					"tab-panel",
					"bg-default",
					3,
					"id"
				]],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "div", 0), a9(1), V()), e & 2 && (W("id", t.panelId), j("aria-labelledby", t.tabId || null));
				},
				styles: ["[_nghost-%COMP%]{display:block}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	}, yW = ["tabBar"], bW = ["tabBarWrapper"], xW = ["*"], SW = (e, t) => t.label;
	function CW(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 6), K("click", function() {
				let t = E(e).$index;
				return D(q().select(t));
			}), X(1), V();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = q();
			J("bg-default", n === r.activeIndex), W("id", r.tabId(n)), j("aria-controls", r.panelId(n))("aria-selected", n === r.activeIndex), k(), Q(" ", e.label, " ");
		}
	}
	var wW = 0, TW = class e {
		constructor() {
			this.activeIndex = 0, this.tabChange = new O(), this.panelList = [], this.baseId = `dguv-tabs-${wW++}`;
		}
		tabId(e) {
			return `${this.baseId}-tab-${e}`;
		}
		panelId(e) {
			return `${this.baseId}-panel-${e}`;
		}
		ngAfterContentInit() {
			this.panelList = this.panels.toArray(), this.updatePanels(), this.panelsSub = this.panels.changes.subscribe(() => {
				this.panelList = this.panels.toArray(), this.updatePanels();
			});
		}
		ngAfterViewInit() {
			let e = this.tabBarRef.nativeElement, t = this.tabBarWrapperRef.nativeElement, n = () => {
				t.classList.toggle("can-scroll-left", e.scrollLeft > 0), t.classList.toggle("can-scroll-right", e.scrollLeft < e.scrollWidth - e.clientWidth - 1);
			};
			this.scrollHandler = n, e.addEventListener("scroll", n), this.resizeObserver = new ResizeObserver(n), this.resizeObserver.observe(e), n();
		}
		ngOnChanges() {
			this.panelList.length > 0 && this.updatePanels();
		}
		ngOnDestroy() {
			this.resizeObserver?.disconnect(), this.panelsSub?.unsubscribe(), this.scrollHandler && this.tabBarRef?.nativeElement.removeEventListener("scroll", this.scrollHandler);
		}
		select(e) {
			this.activeIndex = e, this.updatePanels(), this.tabChange.emit(e);
		}
		updatePanels() {
			this.panelList.forEach((e, t) => {
				e.active = t === this.activeIndex, e.tabId = this.tabId(t), e.panelId = this.panelId(t);
			});
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-tabs"]],
				contentQueries: function(e, t, n) {
					if (e & 1 && o9(n, vW, 4), e & 2) {
						let e;
						c9(e = l9()) && (t.panels = e);
					}
				},
				viewQuery: function(e, t) {
					if (e & 1 && s9(yW, 5)(bW, 5), e & 2) {
						let e;
						c9(e = l9()) && (t.tabBarRef = e.first), c9(e = l9()) && (t.tabBarWrapperRef = e.first);
					}
				},
				inputs: { activeIndex: "activeIndex" },
				outputs: { tabChange: "tabChange" },
				features: [hp],
				ngContentSelectors: xW,
				decls: 8,
				vars: 0,
				consts: [
					["tabBarWrapper", ""],
					["tabBar", ""],
					[1, "tabs"],
					[1, "tab-bar-wrapper"],
					[
						"role",
						"tablist",
						1,
						"tab-bar"
					],
					[
						"role",
						"tab",
						1,
						"tab",
						3,
						"id",
						"bg-default"
					],
					[
						"role",
						"tab",
						1,
						"tab",
						3,
						"click",
						"id"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(), B(0, "div", 2)(1, "div", 3, 0)(3, "div", 4, 1), P(5, CW, 2, 6, "button", 5, SW), V()(), a9(7), V()), e & 2 && (k(5), F(t.panelList));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function EW(e, t) {
		if (e & 1 && H(0, "img", 9), e & 2) {
			let e = q(2);
			W("src", e.imageSrc)("alt", e.imageAlt);
		}
	}
	function eG(e, t) {
		if (e & 1 && (B(0, "div", 1)(1, "div", 8), M(2, EW, 1, 2, "img", 9), V()()), e & 2) {
			let e = q();
			k(), J("teaser-media-placeholder", !e.imageSrc), k(), N(e.imageSrc ? 2 : -1);
		}
	}
	function tG(e, t) {
		if (e & 1 && (B(0, "span")(1, "span", 10), X(2), V()()), e & 2) {
			let e = q();
			Y(e.tagClasses), k(2), Z(e.tagLabel);
		}
	}
	function nG(e, t) {
		if (e & 1 && (B(0, "p", 6), X(1), V()), e & 2) {
			let e = q();
			k(), Z(e.text);
		}
	}
	function rG(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "a", 11), K("click", function(t) {
				return E(e), D(q().onLinkClick(t));
			}), X(1), H(2, "i", 12), V();
		}
		if (e & 2) {
			let e = q();
			W("href", e.linkHref, v1), k(), Q(" ", e.linkLabel, " ");
		}
	}
	var iG = class e {
		constructor() {
			this.title = "", this.text = "", this.imageSrc = "", this.imageAlt = "", this.linkLabel = "Weiterlesen", this.linkHref = "#", this.tagLabel = "", this.tagColor = "color-primary", this.showImage = !0, this.showTag = !1, this.showLink = !0, this.linkClick = new O();
		}
		get tagClasses() {
			return `tag ${this.tagColor}`;
		}
		onLinkClick(e) {
			this.linkClick.emit(e);
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-teaser"]],
				inputs: {
					title: "title",
					text: "text",
					imageSrc: "imageSrc",
					imageAlt: "imageAlt",
					linkLabel: "linkLabel",
					linkHref: "linkHref",
					tagLabel: "tagLabel",
					tagColor: "tagColor",
					showImage: [
						2,
						"showImage",
						"showImage",
						$
					],
					showTag: [
						2,
						"showTag",
						"showTag",
						$
					],
					showLink: [
						2,
						"showLink",
						"showLink",
						$
					]
				},
				outputs: { linkClick: "linkClick" },
				decls: 9,
				vars: 5,
				consts: [
					[1, "teaser"],
					[1, "teaser-media"],
					[1, "teaser-content"],
					[1, "teaser-head"],
					[1, "teaser-title"],
					[3, "class"],
					[1, "teaser-text"],
					[
						1,
						"link-styled",
						3,
						"href"
					],
					[
						1,
						"image",
						"aspect-1-1"
					],
					[
						3,
						"src",
						"alt"
					],
					[1, "tag-text"],
					[
						1,
						"link-styled",
						3,
						"click",
						"href"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-arrow-right"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "article", 0), M(1, eG, 3, 3, "div", 1), B(2, "div", 2)(3, "div", 3)(4, "p", 4), X(5), V(), M(6, tG, 3, 3, "span", 5), V(), M(7, nG, 2, 1, "p", 6), M(8, rG, 3, 2, "a", 7), V()()), e & 2 && (k(), N(t.showImage ? 1 : -1), k(4), Z(t.title), k(), N(t.showTag ? 6 : -1), k(), N(t.text ? 7 : -1), k(), N(t.showLink ? 8 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}.teaser-media-placeholder[_ngcontent-%COMP%]{background:var(--%NS%sys-color-surface-neutral-fill)}"],
				changeDetection: 1
			});
		}
	}, aG = [
		[[
			"",
			"dguvTagLegacyIcon",
			""
		]],
		"*",
		[[
			"",
			"dguvTagLegacyDeleteIcon",
			""
		]]
	], oG = [
		"[dguvTagLegacyIcon]",
		"*",
		"[dguvTagLegacyDeleteIcon]"
	];
	function sG(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "span", 3), K("click", function(t) {
				return E(e), D(q().onDelete(t));
			})("keydown.enter", function(t) {
				return E(e), D(q().onDelete(t));
			}), a9(1, 2), V();
		}
	}
	var cG = class e {
		constructor() {
			this.deletable = !1, this.deleteTag = new O(), this.hostClasses = "tag-legacy";
		}
		onDelete(e) {
			e.stopPropagation(), this.deleteTag.emit();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-tag-legacy"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 2 && Y(t.hostClasses);
				},
				inputs: {
					progress: "progress",
					deletable: "deletable"
				},
				outputs: { deleteTag: "deleteTag" },
				ngContentSelectors: oG,
				decls: 5,
				vars: 3,
				consts: [
					[1, "progress"],
					[1, "tag-legacy-text"],
					[
						"tabindex",
						"0",
						"role",
						"button",
						"aria-label",
						"Remove tag",
						1,
						"tag-legacy-delete-trigger"
					],
					[
						"tabindex",
						"0",
						"role",
						"button",
						"aria-label",
						"Remove tag",
						1,
						"tag-legacy-delete-trigger",
						3,
						"click",
						"keydown.enter"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(aG), H(0, "div", 0), a9(1), B(2, "span", 1), a9(3, 1), V(), M(4, sG, 2, 0, "span", 2)), e & 2 && (T9("width", t.progress ?? 0, "%"), k(4), N(t.deletable ? 4 : -1));
				},
				dependencies: [fw],
				styles: [".tag-legacy-delete-trigger[_ngcontent-%COMP%]{display:contents}  [dguvTagLegacyDeleteIcon]{cursor:pointer}"],
				changeDetection: 1
			});
		}
	};
	function lG(e, t) {
		if (e & 1 && (B(0, "span", 3), H(1, "i"), V()), e & 2) {
			let e = q();
			k(), Y(e.state === "success" ? "ph ph-check" : "ph ph-warning-circle");
		}
	}
	function uG(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 9), K("click", function() {
				return E(e), D(q().clear());
			}), H(1, "i", 10), V();
		}
	}
	function dG(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "button", 13), K("click", function() {
				let t = E(e).$implicit;
				return D(q(2).selectTime(t));
			}), H(1, "i", 14), B(2, "span"), X(3), V()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = q(2);
			J("selected", e === r.selectedMinutes), j("aria-selected", e === r.selectedMinutes)("tabindex", n === r.activeIndex ? 0 : -1), k(3), Z(r.formatTime(e));
		}
	}
	function fG(e, t) {
		if (e & 1) {
			let e = U();
			B(0, "div", 11), K("keydown", function(t) {
				return E(e), D(q().onListKeydown(t));
			}), P(1, dG, 4, 5, "button", 12, p7), V();
		}
		if (e & 2) {
			let e = q();
			W("id", e.listId), k(), F(e.timeOptions);
		}
	}
	var pG = 0, mG = class e {
		constructor() {
			this.cdr = S(fC), this.hostRef = S(gh), this.uid = pG++, this.name = "", this.placeholder = "HH:MM", this.state = "default", this.required = !1, this.disabled = !1, this.formDisabled = !1, this.readonly = !1, this.minuteStep = 15, this.valueChange = new O(), this.formatTime = fj, this.open = !1, this.inputText = "", this.liveMessage = "", this.selectedMinutes = null, this.activeIndex = 0, this.cachedTimeOptions = [], this.cachedTimeStep = 0, this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		set value(e) {
			this.applyValue(e);
		}
		get value() {
			return this.selectedMinutes == null ? "" : fj(this.selectedMinutes);
		}
		get listId() {
			return `dguv-timepicker-${this.uid}-list`;
		}
		get isReadonly() {
			return this.readonly && !this.isDisabled;
		}
		get timeOptions() {
			return this.cachedTimeStep !== this.minuteStep && (this.cachedTimeOptions = _j(this.minuteStep), this.cachedTimeStep = this.minuteStep), this.cachedTimeOptions;
		}
		onInput(e) {
			let t = e.target, n = gj(t.value);
			t.value !== n && (t.value = n), this.inputText = n;
		}
		onInputBlur() {
			this.onTouched();
			let e = this.inputText.trim();
			if (!e) {
				this.commit(null);
				return;
			}
			let t = pj(e);
			t != null && this.commit(t);
		}
		clear() {
			this.commit(null), this.focusInput();
		}
		toggle() {
			this.isDisabled || this.readonly || (this.open ? this.close() : this.openList());
		}
		openList() {
			this.activeIndex = this.initialIndex(), this.open = !0, this.focusActiveOptionSoon();
		}
		close() {
			this.open && (this.open = !1, this.focusToggle());
		}
		selectTime(e) {
			this.commit(e), this.close();
		}
		onEscape() {
			this.open && this.close();
		}
		onDocumentPointerDown(e) {
			this.open && !this.hostRef.nativeElement.contains(e.target) && this.close();
		}
		onListKeydown(e) {
			let t = this.timeOptions.length, n = this.activeIndex;
			switch (e.key) {
				case "ArrowDown":
					n = Math.min(t - 1, this.activeIndex + 1);
					break;
				case "ArrowUp":
					n = Math.max(0, this.activeIndex - 1);
					break;
				case "Home":
					n = 0;
					break;
				case "End":
					n = t - 1;
					break;
				default: return;
			}
			e.preventDefault(), this.activeIndex = n, this.focusActiveOptionSoon();
		}
		initialIndex() {
			let e = this.timeOptions, t = this.selectedMinutes ?? this.currentMinutes(), n = e.indexOf(t);
			if (n >= 0) return n;
			let r = this.minuteStep > 0 ? this.minuteStep : 15;
			return Math.max(0, Math.min(e.length - 1, Math.round(t / r)));
		}
		currentMinutes() {
			let e = /* @__PURE__ */ new Date();
			return e.getHours() * 60 + e.getMinutes();
		}
		focusActiveOptionSoon() {
			setTimeout(() => {
				let e = this.hostRef.nativeElement.querySelector(".timepicker-popover .picker-option[tabindex=\"0\"]");
				e && (e.scrollIntoView({ block: "center" }), e.focus({ preventScroll: !0 }));
			});
		}
		focusToggle() {
			setTimeout(() => {
				this.hostRef.nativeElement.querySelector(".timepicker-toggle")?.focus();
			});
		}
		focusInput() {
			setTimeout(() => {
				this.hostRef.nativeElement.querySelector(".timepicker-input")?.focus();
			});
		}
		commit(e) {
			this.selectedMinutes = e, this.inputText = e == null ? "" : fj(e);
			let t = e == null ? "" : fj(e);
			this.valueChange.emit(t), this.onChange(t);
		}
		applyValue(e) {
			let t = pj((e ?? "").trim());
			this.selectedMinutes = t, this.inputText = t == null ? "" : fj(t);
		}
		writeValue(e) {
			this.applyValue(e ?? ""), this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-timepicker"]],
				hostBindings: function(e, t) {
					e & 1 && G("keydown.escape", function() {
						return t.onEscape();
					})("pointerdown", function(e) {
						return t.onDocumentPointerDown(e);
					}, x1);
				},
				inputs: {
					name: "name",
					placeholder: "placeholder",
					state: "state",
					required: [
						2,
						"required",
						"required",
						$
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					readonly: [
						2,
						"readonly",
						"readonly",
						$
					],
					minuteStep: [
						2,
						"minuteStep",
						"minuteStep",
						rw
					],
					value: "value"
				},
				outputs: { valueChange: "valueChange" },
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 10,
				vars: 18,
				consts: [
					[1, "timepicker"],
					[1, "timepicker-field"],
					[
						"type",
						"text",
						"inputmode",
						"numeric",
						"autocomplete",
						"off",
						"maxlength",
						"5",
						1,
						"timepicker-input",
						3,
						"input",
						"blur",
						"name",
						"value",
						"placeholder",
						"disabled",
						"required"
					],
					[
						"aria-hidden",
						"true",
						1,
						"timepicker-state-icon"
					],
					[
						"type",
						"button",
						"aria-label",
						"Eingabe löschen",
						1,
						"timepicker-clear"
					],
					[
						"type",
						"button",
						"aria-haspopup",
						"listbox",
						1,
						"timepicker-toggle",
						3,
						"click",
						"disabled"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-clock"
					],
					[
						"role",
						"listbox",
						"aria-label",
						"Uhrzeit wählen",
						1,
						"timepicker-popover",
						"regular",
						3,
						"id"
					],
					[
						"aria-live",
						"polite",
						1,
						"tp-visually-hidden"
					],
					[
						"type",
						"button",
						"aria-label",
						"Eingabe löschen",
						1,
						"timepicker-clear",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-x"
					],
					[
						"role",
						"listbox",
						"aria-label",
						"Uhrzeit wählen",
						1,
						"timepicker-popover",
						"regular",
						3,
						"keydown",
						"id"
					],
					[
						"type",
						"button",
						"role",
						"option",
						1,
						"picker-option",
						3,
						"selected"
					],
					[
						"type",
						"button",
						"role",
						"option",
						1,
						"picker-option",
						3,
						"click"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph",
						"ph-check",
						"picker-option-check"
					]
				],
				template: function(e, t) {
					e & 1 && (B(0, "div", 0)(1, "div", 1)(2, "input", 2), K("input", function(e) {
						return t.onInput(e);
					})("blur", function() {
						return t.onInputBlur();
					}), V(), M(3, lG, 2, 2, "span", 3), M(4, uG, 2, 0, "button", 4), B(5, "button", 5), K("click", function() {
						return t.toggle();
					}), H(6, "i", 6), V()(), M(7, fG, 3, 1, "div", 7), B(8, "div", 8), X(9), V()()), e & 2 && (J("open", t.open), k(), j("data-state", t.state === "default" ? null : t.state), k(), W("name", t.name || null)("value", t.inputText)("placeholder", t.placeholder)("disabled", t.isDisabled)("required", t.required), j("readonly", t.isReadonly ? "" : null)("aria-invalid", t.state === "error" ? "true" : null), k(), N(t.state === "success" || t.state === "error" ? 3 : -1), k(), N(t.inputText && !t.isDisabled && !t.readonly ? 4 : -1), k(), W("disabled", t.isDisabled || t.readonly), j("aria-label", t.open ? "Uhrzeitliste schließen" : "Uhrzeit wählen")("aria-expanded", t.open)("aria-controls", t.open ? t.listId : null), k(2), N(t.open ? 7 : -1), k(2), Z(t.liveMessage));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, hG = ["*"];
	function gG(e, t) {
		e & 1 && z(0, "i", 4), e & 2 && Y(SS("dguv-toast-icon ph-fill ", q().icon));
	}
	function _G(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "dguv-interactive-icon", 5), G("click", function() {
				return E(e), D(q().onClose());
			}), z(1, "i", 6), R();
		}
		e & 2 && I("label", q().closeLabel);
	}
	function vG(e, t) {
		if (e & 1) {
			let e = U();
			L(0, "div", 3)(1, "button", 7), G("click", function() {
				return E(e), D(q().onAction());
			}), X(2), R()();
		}
		if (e & 2) {
			let e = q();
			k(2), Q(" ", e.actionLabel, " ");
		}
	}
	var yG = class e {
		constructor() {
			this.message = "", this.showIcon = !0, this.icon = "ph-check-circle", this.actionLabel = "", this.dismissible = !0, this.closeLabel = "Toast schließen", this.action = new O(), this.close = new O(), this.hostClass = "dguv-toast", this.role = "status", this.ariaLive = "polite";
		}
		onAction() {
			this.action.emit();
		}
		onClose() {
			this.close.emit();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-toast"]],
				hostVars: 4,
				hostBindings: function(e, t) {
					e & 2 && (j("role", t.role)("aria-live", t.ariaLive), Y(t.hostClass));
				},
				inputs: {
					message: "message",
					showIcon: [
						2,
						"showIcon",
						"showIcon",
						$
					],
					icon: "icon",
					actionLabel: "actionLabel",
					dismissible: [
						2,
						"dismissible",
						"dismissible",
						$
					],
					closeLabel: "closeLabel"
				},
				outputs: {
					action: "action",
					close: "close"
				},
				ngContentSelectors: hG,
				decls: 6,
				vars: 4,
				consts: [
					[
						"aria-hidden",
						"true",
						3,
						"class"
					],
					[1, "dguv-toast-message"],
					[
						"iconSize",
						"var(--ref-size-16)",
						1,
						"dguv-toast-close",
						"small",
						3,
						"label"
					],
					[1, "dguv-toast-actions"],
					["aria-hidden", "true"],
					[
						"iconSize",
						"var(--ref-size-16)",
						1,
						"dguv-toast-close",
						"small",
						3,
						"click",
						"label"
					],
					[
						"aria-hidden",
						"true",
						1,
						"ph-bold",
						"ph-x"
					],
					[
						"type",
						"button",
						1,
						"btn",
						"btn-text",
						"small",
						3,
						"click"
					]
				],
				template: function(e, t) {
					e & 1 && (i9(), M(0, gG, 1, 3, "i", 0), L(1, "p", 1), X(2), a9(3), R(), M(4, _G, 2, 1, "dguv-interactive-icon", 2), M(5, vG, 3, 1, "div", 3)), e & 2 && (N(t.showIcon ? 0 : -1), k(2), Z(t.message), k(2), N(t.dismissible ? 4 : -1), k(), N(t.actionLabel ? 5 : -1));
				},
				dependencies: [fw, CE],
				styles: ["[_nghost-%COMP%]{display:flex}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	}, bG = 0, xG = class e {
		constructor() {
			this.cdr = S(fC), this.generatedId = `dguv-toggle-${bG++}`, this.id = "", this.name = "", this.value = "on", this.label = "Toggle label", this.checked = !1, this.disabled = !1, this.formDisabled = !1, this.required = !1, this.checkedChange = new O(), this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		get inputId() {
			return this.id ? `${this.id}-control` : this.generatedId;
		}
		onNativeChange(e) {
			let t = e.target;
			this.checked = t.checked, this.checkedChange.emit(this.checked), this.onChange(this.checked);
		}
		writeValue(e) {
			this.checked = !!e, this.cdr.markForCheck();
		}
		registerOnChange(e) {
			this.onChange = e;
		}
		registerOnTouched(e) {
			this.onTouched = e;
		}
		setDisabledState(e) {
			this.formDisabled = e, this.cdr.markForCheck();
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = A({
				type: e,
				selectors: [["dguv-toggle"]],
				inputs: {
					id: "id",
					name: "name",
					value: "value",
					label: "label",
					checked: [
						2,
						"checked",
						"checked",
						$
					],
					disabled: [
						2,
						"disabled",
						"disabled",
						$
					],
					required: [
						2,
						"required",
						"required",
						$
					]
				},
				outputs: { checkedChange: "checkedChange" },
				features: [iC([{
					provide: iD,
					useExisting: fi(() => e),
					multi: !0
				}])],
				decls: 4,
				vars: 8,
				consts: [
					[1, "form-toggle"],
					[
						"type",
						"checkbox",
						3,
						"change",
						"blur",
						"id",
						"name",
						"value",
						"checked",
						"disabled",
						"required"
					],
					[1, "form-toggle-label"]
				],
				template: function(e, t) {
					e & 1 && (B(0, "label", 0)(1, "input", 1), K("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), V(), B(2, "span", 2), X(3), V()()), e & 2 && (j("for", t.inputId), k(), W("id", t.inputId)("name", t.name || null)("value", t.value)("checked", t.checked)("disabled", t.isDisabled)("required", t.required), k(2), Z(t.label));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	};
	function SG(e) {
		[
			{
				name: "dguv-accordion",
				component: fE
			},
			{
				name: "dguv-accordion-item",
				component: gE
			},
			{
				name: "dguv-action-card",
				component: bE
			},
			{
				name: "dguv-uk-button",
				component: xE
			},
			{
				name: "dguv-alert",
				component: rD
			},
			{
				name: "dguv-autosuggest",
				component: yD
			},
			{
				name: "dguv-badge",
				component: SD
			},
			{
				name: "dguv-breadcrumb",
				component: ED
			},
			{
				name: "dguv-button",
				component: SO
			},
			{
				name: "dguv-button-group",
				component: wO
			},
			{
				name: "dguv-chat",
				component: Tk
			},
			{
				name: "dguv-chat-trigger",
				component: eA
			},
			{
				name: "dguv-chat-user-message",
				component: tA
			},
			{
				name: "dguv-checkbox",
				component: rA
			},
			{
				name: "dguv-chip",
				component: oA
			},
			{
				name: "dguv-control-button",
				component: cA
			},
			{
				name: "dguv-datepicker",
				component: hM
			},
			{
				name: "dguv-divider",
				component: gM
			},
			{
				name: "dguv-fab",
				component: yO
			},
			{
				name: "dguv-fieldset",
				component: eN
			},
			{
				name: "dguv-form-group",
				component: TN
			},
			{
				name: "dguv-form-section",
				component: hP
			},
			{
				name: "dguv-header",
				component: oF
			},
			{
				name: "dguv-hero",
				component: hF
			},
			{
				name: "dguv-icon-button",
				component: _F
			},
			{
				name: "dguv-info-card",
				component: iI
			},
			{
				name: "dguv-inpage-nav",
				component: fO
			},
			{
				name: "dguv-modal",
				component: fI
			},
			{
				name: "dguv-navbar",
				component: vL
			},
			{
				name: "dguv-nav-sheet",
				component: gR
			},
			{
				name: "dguv-pagination",
				component: vR
			},
			{
				name: "dguv-profile-dropdown",
				component: tz
			},
			{
				name: "dguv-image",
				component: cz
			},
			{
				name: "dguv-footer",
				component: oB
			},
			{
				name: "dguv-carousel",
				component: hB
			},
			{
				name: "dguv-interactive-icon",
				component: CE
			},
			{
				name: "dguv-loading-indicator",
				component: ek
			},
			{
				name: "dguv-logo",
				component: bP
			},
			{
				name: "dguv-progressbar",
				component: gB
			},
			{
				name: "dguv-upload-item",
				component: CB
			},
			{
				name: "dguv-file-upload",
				component: uV
			},
			{
				name: "dguv-progress-indicator",
				component: vV
			},
			{
				name: "dguv-progress-indicator-mobile",
				component: yV
			},
			{
				name: "dguv-quote",
				component: wV
			},
			{
				name: "dguv-radiobutton",
				component: EV
			},
			{
				name: "dguv-radio-option-list-item",
				component: iH
			},
			{
				name: "dguv-radio-option-list",
				component: cH
			},
			{
				name: "dguv-select",
				component: pH
			},
			{
				name: "dguv-multi-select",
				component: bH
			},
			{
				name: "dguv-search",
				component: uD
			},
			{
				name: "dguv-search-result",
				component: tU
			},
			{
				name: "dguv-search-results",
				component: oU
			},
			{
				name: "dguv-split-button",
				component: sU
			},
			{
				name: "dguv-tag",
				component: pU
			},
			{
				name: "dguv-table",
				component: gW
			},
			{
				name: "dguv-tabs",
				component: TW
			},
			{
				name: "dguv-tab-panel",
				component: vW
			},
			{
				name: "dguv-teaser",
				component: iG
			},
			{
				name: "dguv-tooltip",
				component: sN
			},
			{
				name: "dguv-tag-legacy",
				component: cG
			},
			{
				name: "dguv-timepicker",
				component: mG
			},
			{
				name: "dguv-toast",
				component: yG
			},
			{
				name: "dguv-toggle",
				component: xG
			}
		].forEach(({ name: t, component: n }) => {
			if (!customElements.get(t)) {
				let r = uE(n, { injector: e });
				customElements.define(t, r);
			}
		});
	}
	var CG = { providers: [function(e) {
		let t = e?.scheduleInRootZone, n = _C({
			ngZoneFactory: () => {
				let n = vC(e);
				return n.scheduleInRootZone = t, n.shouldCoalesceEventChangeDetection && ny("NgZone_CoalesceEvent"), new sf(n);
			},
			scheduleInRootZone: t
		});
		return function(e) {
			return { ɵproviders: e };
		}([{
			provide: gC,
			useValue: !0
		}, n]);
	}({ eventCoalescing: !0 }), {
		provide: d5,
		useFactory: function() {
			return () => {
				SG(S(xd));
			};
		},
		multi: !0
	}] };
	document.querySelector("dguv-root") ? function(e, t, n) {
		return _(this, null, function* () {
			return nw(m({ rootComponent: e }, wT(t, n)));
		});
	}(eE, CG).catch((e) => console.error(e)) : function(e, t) {
		return _(this, null, function* () {
			return nw(wT(e, t));
		});
	}(CG).then((e) => {
		SG(e.injector);
	}).catch((e) => console.error(e));
})();
