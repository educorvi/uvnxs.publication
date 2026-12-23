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
				if (e.Promise !== le.ZoneAwarePromise) throw Error("Zone.js has detected that ZoneAwarePromise `(window|global).Promise` has been overwritten.\nMost likely cause is that a Promise polyfill has been loaded after Zone.js (Polyfilling Promise api is not necessary when zone.js is loaded. If you must load one, do so before loading zone.js.)");
			}
			static get root() {
				let e = a.current;
				for (; e.parent;) e = e.parent;
				return e;
			}
			static get current() {
				return y.zone;
			}
			static get currentTask() {
				return de;
			}
			static __load_patch(n, o, s = !1) {
				if (le.hasOwnProperty(n)) {
					let r = e[t("forceDuplicateZoneCheck")] === !0;
					if (!s && r) throw Error("Already loaded patch: " + n);
				} else if (!e["__Zone_disable_" + n]) {
					let t = "Zone:" + n;
					r(t), le[n] = o(e, a, ue), i(t, t);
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
				y = {
					parent: y,
					zone: this
				};
				try {
					return this._zoneDelegate.invoke(this, e, t, n, r);
				} finally {
					y = y.parent;
				}
			}
			runGuarded(e, t = null, n, r) {
				y = {
					parent: y,
					zone: this
				};
				try {
					try {
						return this._zoneDelegate.invoke(this, e, t, n, r);
					} catch (e) {
						if (this._zoneDelegate.handleError(this, e)) throw e;
					}
				} finally {
					y = y.parent;
				}
			}
			runTask(e, t, n) {
				if (e.zone != this) throw Error("A task can only be run in the zone of creation! (Creation: " + (e.zone || v).name + "; Execution: " + this.name + ")");
				let r = e, { type: i, data: { isPeriodic: a = !1, isRefreshable: o = !1 } = {} } = e;
				if (e.state === ee && (i === ce || i === se)) return;
				let s = e.state != re;
				s && r._transitionTo(re, ne);
				let c = de;
				de = r, y = {
					parent: y,
					zone: this
				};
				try {
					i == se && e.data && !a && !o && (e.cancelFn = void 0);
					try {
						return this._zoneDelegate.invokeTask(this, r, t, n);
					} catch (e) {
						if (this._zoneDelegate.handleError(this, e)) throw e;
					}
				} finally {
					let t = e.state;
					if (t !== ee && t !== ae) {
						if (i == ce || a || o && t === te) s && r._transitionTo(ne, re, te);
						else {
							let e = r._zoneDelegates;
							this._updateTaskCount(r, -1), s && r._transitionTo(ee, re, ee), o && (r._zoneDelegates = e);
						}
					}
					y = y.parent, de = c;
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
					throw e._transitionTo(ae, te, ee), this._zoneDelegate.handleError(this, t), t;
				}
				return e._zoneDelegates === t && this._updateTaskCount(e, 1), e.state == te && e._transitionTo(ne, te), e;
			}
			scheduleMicroTask(e, t, n, r) {
				return this.scheduleTask(new c(oe, e, t, n, r, void 0));
			}
			scheduleMacroTask(e, t, n, r, i) {
				return this.scheduleTask(new c(se, e, t, n, r, i));
			}
			scheduleEventTask(e, t, n, r, i) {
				return this.scheduleTask(new c(ce, e, t, n, r, i));
			}
			cancelTask(e) {
				if (e.zone != this) throw Error("A task can only be cancelled in the zone of creation! (Creation: " + (e.zone || v).name + "; Execution: " + this.name + ")");
				if (e.state === ne || e.state === re) {
					e._transitionTo(ie, ne, re);
					try {
						this._zoneDelegate.cancelTask(this, e);
					} catch (t) {
						throw e._transitionTo(ae, ie), this._zoneDelegate.handleError(this, t), t;
					}
					return this._updateTaskCount(e, -1), e._transitionTo(ee, ie), e.runCount = -1, e;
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
				else if (t.type == oe) g(t);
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
				this.invoke = t === ce && i && i.useG ? c.invokeTask : function() {
					return c.invokeTask.call(e, s, this, arguments);
				};
			}
			static invokeTask(e, t, n) {
				e ||= this, fe++;
				try {
					return e.runCount++, e.zone.runTask(e, t, n);
				} finally {
					fe == 1 && _(), fe--;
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
				e ||= m.then, e.call(m, t);
			} else e[l](t, 0);
		}
		function g(e) {
			fe === 0 && f.length === 0 && h(_), e && f.push(e);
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
							ue.onUnhandledError(e);
						}
					}
				}
				ue.microtaskDrainDone(), p = !1;
			}
		}
		let v = { name: "NO ZONE" }, ee = "notScheduled", te = "scheduling", ne = "scheduled", re = "running", ie = "canceling", ae = "unknown", oe = "microTask", se = "macroTask", ce = "eventTask", le = {}, ue = {
			symbol: t,
			currentZoneFrame: () => y,
			onUnhandledError: pe,
			microtaskDrainDone: pe,
			scheduleMicroTask: g,
			showUncaughtError: () => !a[t("ignoreConsoleErrorUncaughtError")],
			patchEventTarget: () => [],
			patchOnProperties: pe,
			patchMethod: () => pe,
			bindArguments: () => [],
			patchThen: () => pe,
			patchMacroTask: () => pe,
			patchEventPrototype: () => pe,
			isIEOrEdge: () => !1,
			getGlobalObjects: () => {},
			ObjectDefineProperty: () => pe,
			ObjectGetOwnPropertyDescriptor: () => {},
			ObjectCreate: () => {},
			ArraySlice: () => [],
			patchClass: () => pe,
			wrapWithCurrentZone: () => pe,
			filterProperties: () => [],
			attachOriginToPatched: () => pe,
			_redefineProperty: () => pe,
			patchCallbacks: () => pe,
			nativeScheduleMicroTask: h
		}, y = {
			parent: null,
			zone: new a(null, null)
		}, de = null, fe = 0;
		function pe() {}
		return i("Zone", "Zone"), a;
	}
	function r() {
		let e = globalThis, r = e[t("forceDuplicateZoneCheck")] === !0;
		if (e.Zone && (r || typeof e.Zone.__symbol__ != "function")) throw Error("Zone already loaded.");
		return e.Zone ??= n(), e.Zone;
	}
	var i = Object.getOwnPropertyDescriptor, a = Object.defineProperty, o = Object.getPrototypeOf, s = Object.create, c = Array.prototype.slice, l = "addEventListener", u = "removeEventListener", d = t(l), f = t(u), p = "true", m = "false", h = t("");
	function g(e, t) {
		return Zone.current.wrap(e, t);
	}
	function _(e, t, n, r, i) {
		return Zone.current.scheduleMacroTask(e, t, n, r, i);
	}
	var v = t, ee = typeof window < "u", te = ee ? window : void 0, ne = ee && te || globalThis, re = "removeAttribute";
	function ie(e, t) {
		for (let n = e.length - 1; n >= 0; n--) typeof e[n] == "function" && (e[n] = g(e[n], t + "_" + n));
		return e;
	}
	function ae(e, t) {
		let n = e.constructor.name;
		for (let r = 0; r < t.length; r++) {
			let a = t[r], o = e[a];
			if (o) {
				if (!oe(i(e, a))) continue;
				e[a] = ((e) => {
					let t = function() {
						return e.apply(this, ie(arguments, n + "." + a));
					};
					return ye(t, e), t;
				})(o);
			}
		}
	}
	function oe(e) {
		return e ? e.writable === !1 ? !1 : typeof e.get != "function" || typeof e.set < "u" : !0;
	}
	var se = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope, ce = !("nw" in ne) && typeof ne.process < "u" && ne.process.toString() === "[object process]", le = !ce && !se && !!(ee && te.HTMLElement), ue = typeof ne.process < "u" && ne.process.toString() === "[object process]" && !se && !!(ee && te.HTMLElement), y = {}, de = v("enable_beforeunload"), fe = function(e) {
		if (e ||= ne.event, !e) return;
		let t = y[e.type];
		t ||= y[e.type] = v("ON_PROPERTY" + e.type);
		let n = this || e.target || ne, r = n[t], i;
		if (le && n === te && e.type === "error") {
			let t = e;
			i = r && r.call(this, t.message, t.filename, t.lineno, t.colno, t.error), i === !0 && e.preventDefault();
		} else i = r && r.apply(this, arguments), e.type === "beforeunload" && ne[de] && typeof i == "string" ? e.returnValue = i : i != null && !i && e.preventDefault();
		return i;
	};
	function pe(e, t, n) {
		let r = i(e, t);
		if (!r && n && i(n, t) && (r = {
			enumerable: !0,
			configurable: !0
		}), !r || !r.configurable) return;
		let o = v("on" + t + "patched");
		if (e.hasOwnProperty(o) && e[o]) return;
		delete r.writable, delete r.value;
		let s = r.get, c = r.set, l = t.slice(2), u = y[l];
		u ||= y[l] = v("ON_PROPERTY" + l), r.set = function(t) {
			let n = this;
			!n && e === ne && (n = ne), n && (typeof n[u] == "function" && n.removeEventListener(l, fe), c?.call(n, null), n[u] = t, typeof t == "function" && n.addEventListener(l, fe, !1));
		}, r.get = function() {
			let n = this;
			if (!n && e === ne && (n = ne), !n) return null;
			let i = n[u];
			if (i) return i;
			if (s) {
				let e = s.call(this);
				if (e) return r.set.call(this, e), typeof n[re] == "function" && n.removeAttribute(t), e;
			}
			return null;
		}, a(e, t, r), e[o] = !0;
	}
	function me(e, t, n) {
		if (t) for (let r = 0; r < t.length; r++) pe(e, "on" + t[r], n);
		else {
			let t = [];
			for (let n in e) n.slice(0, 2) == "on" && t.push(n);
			for (let r = 0; r < t.length; r++) pe(e, t[r], n);
		}
	}
	var he = v("originalInstance");
	function ge(e) {
		let t = ne[e];
		if (!t) return;
		ne[v(e)] = t, ne[e] = function() {
			let n = ie(arguments, e);
			switch (n.length) {
				case 0:
					this[he] = new t();
					break;
				case 1:
					this[he] = new t(n[0]);
					break;
				case 2:
					this[he] = new t(n[0], n[1]);
					break;
				case 3:
					this[he] = new t(n[0], n[1], n[2]);
					break;
				case 4:
					this[he] = new t(n[0], n[1], n[2], n[3]);
					break;
				default: throw Error("Arg list too long.");
			}
		}, ye(ne[e], t);
		let n = new t(function() {}), r;
		for (r in n) e === "XMLHttpRequest" && r === "responseBlob" || (function(t) {
			typeof n[t] == "function" ? ne[e].prototype[t] = function() {
				return this[he][t].apply(this[he], arguments);
			} : a(ne[e].prototype, t, {
				set: function(n) {
					typeof n == "function" ? (this[he][t] = g(n, e + "." + t), ye(this[he][t], n)) : this[he][t] = n;
				},
				get: function() {
					return this[he][t];
				}
			});
		})(r);
		for (r in t) r !== "prototype" && t.hasOwnProperty(r) && (ne[e][r] = t[r]);
	}
	function _e(e, t, n) {
		let r = e;
		for (; r && !r.hasOwnProperty(t);) r = o(r);
		!r && e[t] && (r = e);
		let a = v(t), s = null;
		if (r && (!(s = r[a]) || !r.hasOwnProperty(a)) && (s = r[a] = r[t], oe(r && i(r, t)))) {
			let e = n(s, a, t);
			r[t] = function() {
				return e(this, arguments);
			}, ye(r[t], s);
		}
		return s;
	}
	function ve(e, t, n) {
		let r = null;
		function i(e) {
			let t = e.data;
			return t.args[t.cbIdx] = function() {
				e.invoke.apply(this, arguments);
			}, r.apply(t.target, t.args), e;
		}
		r = _e(e, t, (e) => function(t, r) {
			let a = n(t, r);
			return a.cbIdx >= 0 && typeof r[a.cbIdx] == "function" ? _(a.name, r[a.cbIdx], a, i) : e.apply(t, r);
		});
	}
	function ye(e, t) {
		e[v("OriginalDelegate")] = t;
	}
	var be = !1, xe = !1;
	function Se() {
		if (be) return xe;
		be = !0;
		try {
			let e = te.navigator.userAgent;
			(e.indexOf("MSIE ") !== -1 || e.indexOf("Trident/") !== -1 || e.indexOf("Edge/") !== -1) && (xe = !0);
		} catch {}
		return xe;
	}
	function Ce(e) {
		return typeof e == "function";
	}
	function we(e) {
		return typeof e == "number";
	}
	var Te = { useG: !0 }, Ee = {}, De = {}, Oe = RegExp("^" + h + "(\\w+)(true|false)$"), ke = v("propagationStopped");
	function Ae(e, t) {
		let n = (t ? t(e) : e) + m, r = (t ? t(e) : e) + p, i = h + n, a = h + r;
		Ee[e] = {}, Ee[e][m] = i, Ee[e][p] = a;
	}
	function je(e, t, n, r) {
		let i = r && r.add || l, a = r && r.rm || u, s = r && r.listeners || "eventListeners", c = r && r.rmAll || "removeAllListeners", d = v(i), f = "." + i + ":", g = function(e, t, n) {
			if (e.isRemoved) return;
			let r = e.callback;
			typeof r == "object" && r.handleEvent && (e.callback = (e) => r.handleEvent(e), e.originalDelegate = r);
			let i;
			try {
				e.invoke(e, t, [n]);
			} catch (e) {
				i = e;
			}
			let o = e.options;
			if (o && typeof o == "object" && o.once) {
				let r = e.originalDelegate ? e.originalDelegate : e.callback;
				t[a].call(t, n.type, r, o);
			}
			return i;
		};
		function _(n, r, i) {
			if (r ||= e.event, !r) return;
			let a = n || r.target || e, o = a[Ee[r.type][i ? p : m]];
			if (o) {
				let e = [];
				if (o.length === 1) {
					let t = g(o[0], a, r);
					t && e.push(t);
				} else {
					let t = o.slice();
					for (let n = 0; n < t.length && !(r && r[ke] === !0); n++) {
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
			return _(this, e, !1);
		}, te = function(e) {
			return _(this, e, !0);
		};
		function ne(t, n) {
			if (!t) return !1;
			let r = !0;
			n && n.useG !== void 0 && (r = n.useG);
			let l = n && n.vh, u = !0;
			n && n.chkDup !== void 0 && (u = n.chkDup);
			let g = !1;
			n && n.rt !== void 0 && (g = n.rt);
			let _ = t;
			for (; _ && !_.hasOwnProperty(i);) _ = o(_);
			if (!_ && t[i] && (_ = t), !_ || _[d]) return !1;
			let ne = n && n.eventNameToString, re = {}, ie = _[d] = _[i], ae = _[v(a)] = _[a], oe = _[v(s)] = _[s], se = _[v(c)] = _[c], le;
			n && n.prepend && (le = _[v(n.prepend)] = _[n.prepend]);
			function ue(e, t) {
				return t ? typeof e == "boolean" ? {
					capture: e,
					passive: !0
				} : e ? typeof e == "object" && e.passive !== !1 ? {
					...e,
					passive: !0
				} : e : { passive: !0 } : e;
			}
			let y = function(e) {
				if (!re.isExisting) return ie.call(re.target, re.eventName, re.capture ? te : ee, re.options);
			}, de = function(e) {
				if (!e.isRemoved) {
					let t = Ee[e.eventName], n;
					t && (n = t[e.capture ? p : m]);
					let r = n && e.target[n];
					if (r) {
						for (let t = 0; t < r.length; t++) if (r[t] === e) {
							r.splice(t, 1), e.isRemoved = !0, e.removeAbortListener &&= (e.removeAbortListener(), null), r.length === 0 && (e.allRemoved = !0, e.target[n] = null);
							break;
						}
					}
				}
				if (e.allRemoved) return ae.call(e.target, e.eventName, e.capture ? te : ee, e.options);
			}, fe = function(e) {
				return ie.call(re.target, re.eventName, e.invoke, re.options);
			}, pe = function(e) {
				return le.call(re.target, re.eventName, e.invoke, re.options);
			}, me = function(e) {
				return ae.call(e.target, e.eventName, e.invoke, e.options);
			}, he = r ? y : fe, ge = r ? de : me, _e = n?.diff || function(e, t) {
				let n = typeof t;
				return n === "function" && e.callback === t || n === "object" && e.originalDelegate === t;
			}, ve = Zone[v("UNPATCHED_EVENTS")], be = e[v("PASSIVE_EVENTS")];
			function xe(e) {
				if (typeof e == "object" && e) {
					let t = { ...e };
					return e.signal && (t.signal = e.signal), t;
				}
				return e;
			}
			let Se = function(t, i, a, o, s = !1, c = !1) {
				return function() {
					let d = this || e, f = arguments[0];
					n && n.transferEventName && (f = n.transferEventName(f));
					let h = arguments[1];
					if (!h || ce && f === "uncaughtException") return t.apply(this, arguments);
					let g = !1;
					if (typeof h != "function") {
						if (!h.handleEvent) return t.apply(this, arguments);
						g = !0;
					}
					if (l && !l(t, h, d, arguments)) return;
					let _ = !!be && be.indexOf(f) !== -1, v = xe(ue(arguments[2], _)), ee = v?.signal;
					if (ee?.aborted) return;
					if (ve) {
						for (let e = 0; e < ve.length; e++) if (f === ve[e]) return _ ? t.call(d, f, h, v) : t.apply(this, arguments);
					}
					let te = v ? typeof v == "boolean" || v.capture : !1, ie = v && typeof v == "object" ? v.once : !1, ae = Zone.current, oe = Ee[f];
					oe ||= (Ae(f, ne), Ee[f]);
					let se = oe[te ? p : m], le = d[se], y = !1;
					if (le) {
						if (y = !0, u) {
							for (let e = 0; e < le.length; e++) if (_e(le[e], h)) return;
						}
					} else le = d[se] = [];
					let de, fe = d.constructor.name, pe = De[fe];
					pe && (de = pe[f]), de ||= fe + i + (ne ? ne(f) : f), re.options = v, ie && (re.options.once = !1), re.target = d, re.capture = te, re.eventName = f, re.isExisting = y;
					let me = r ? Te : void 0;
					me && (me.taskData = re), ee && (re.options.signal = void 0);
					let he = ae.scheduleEventTask(de, h, me, a, o);
					if (ee) {
						re.options.signal = ee;
						let e = () => he.zone.cancelTask(he);
						t.call(ee, "abort", e, { once: !0 }), he.removeAbortListener = () => ee.removeEventListener("abort", e);
					}
					if (re.target = null, me && (me.taskData = null), ie && (re.options.once = !0), typeof he.options != "boolean" && (he.options = v), he.target = d, he.capture = te, he.eventName = f, g && (he.originalDelegate = h), c ? le.unshift(he) : le.push(he), s) return d;
				};
			};
			return _[i] = Se(ie, f, he, ge, g), le && (_.prependListener = Se(le, ".prependListener:", pe, ge, g, !0)), _[a] = function() {
				let t = this || e, r = arguments[0];
				n && n.transferEventName && (r = n.transferEventName(r));
				let i = arguments[2], a = i ? typeof i == "boolean" || i.capture : !1, o = arguments[1];
				if (!o) return ae.apply(this, arguments);
				if (l && !l(ae, o, t, arguments)) return;
				let s = Ee[r], c;
				s && (c = s[a ? p : m]);
				let u = c && t[c];
				if (u) for (let e = 0; e < u.length; e++) {
					let n = u[e];
					if (_e(n, o)) {
						if (u.splice(e, 1), n.isRemoved = !0, u.length === 0 && (n.allRemoved = !0, t[c] = null, !a && typeof r == "string")) {
							let e = h + "ON_PROPERTY" + r;
							t[e] = null;
						}
						return n.zone.cancelTask(n), g ? t : void 0;
					}
				}
				return ae.apply(this, arguments);
			}, _[s] = function() {
				let t = this || e, r = arguments[0];
				n && n.transferEventName && (r = n.transferEventName(r));
				let i = [], a = Me(t, ne ? ne(r) : r);
				for (let e = 0; e < a.length; e++) {
					let t = a[e], n = t.originalDelegate ? t.originalDelegate : t.callback;
					i.push(n);
				}
				return i;
			}, _[c] = function() {
				let t = this || e, r = arguments[0];
				if (r) {
					n && n.transferEventName && (r = n.transferEventName(r));
					let e = Ee[r];
					if (e) {
						let n = e[m], i = e[p], o = t[n], s = t[i];
						if (o) {
							let e = o.slice();
							for (let t = 0; t < e.length; t++) {
								let n = e[t], i = n.originalDelegate ? n.originalDelegate : n.callback;
								this[a].call(this, r, i, n.options);
							}
						}
						if (s) {
							let e = s.slice();
							for (let t = 0; t < e.length; t++) {
								let n = e[t], i = n.originalDelegate ? n.originalDelegate : n.callback;
								this[a].call(this, r, i, n.options);
							}
						}
					}
				} else {
					let e = Object.keys(t);
					for (let t = 0; t < e.length; t++) {
						let n = e[t], r = Oe.exec(n), i = r && r[1];
						i && i !== "removeListener" && this[c].call(this, i);
					}
					this[c].call(this, "removeListener");
				}
				if (g) return this;
			}, ye(_[i], ie), ye(_[a], ae), se && ye(_[c], se), oe && ye(_[s], oe), !0;
		}
		let re = [];
		for (let e = 0; e < n.length; e++) re[e] = ne(n[e], r);
		return re;
	}
	function Me(e, t) {
		if (!t) {
			let n = [];
			for (let r in e) {
				let i = Oe.exec(r), a = i && i[1];
				if (a && (!t || a === t)) {
					let t = e[r];
					if (t) for (let e = 0; e < t.length; e++) n.push(t[e]);
				}
			}
			return n;
		}
		let n = Ee[t];
		n ||= (Ae(t), Ee[t]);
		let r = e[n[m]], i = e[n[p]];
		return r ? i ? r.concat(i) : r.slice() : i ? i.slice() : [];
	}
	function Ne(e, t) {
		let n = e.Event;
		n && n.prototype && t.patchMethod(n.prototype, "stopImmediatePropagation", (e) => function(t, n) {
			t[ke] = !0, e && e.apply(t, n);
		});
	}
	function Pe(e, t) {
		t.patchMethod(e, "queueMicrotask", (e) => function(e, t) {
			Zone.current.scheduleMicroTask("queueMicrotask", t[0]);
		});
	}
	var Fe = v("zoneTask");
	function Ie(e, t, n, r) {
		let i = null, a = null;
		t += r, n += r;
		let o = {};
		function s(t) {
			let n = t.data;
			n.args[0] = function() {
				return t.invoke.apply(this, arguments);
			};
			let r = i.apply(e, n.args);
			return we(r) ? n.handleId = r : (n.handle = r, n.isRefreshable = Ce(r.refresh)), t;
		}
		function c(t) {
			let { handle: n, handleId: r } = t.data;
			return a.call(e, n ?? r);
		}
		i = _e(e, t, (n) => function(i, a) {
			if (Ce(a[0])) {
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
						!r && !i && (n ? delete o[n] : t && (t[Fe] = null));
					}
				};
				let i = _(t, a[0], e, s, c);
				if (!i) return i;
				let { handleId: l, handle: u, isRefreshable: d, isPeriodic: f } = i.data;
				if (l) o[l] = i;
				else if (u && (u[Fe] = i, d && !f)) {
					let e = u.refresh;
					u.refresh = function() {
						let { zone: t, state: n } = i;
						return n === "notScheduled" ? (i._state = "scheduled", t._updateTaskCount(i, 1)) : n === "running" && (i._state = "scheduling"), e.call(this);
					};
				}
				return u ?? l ?? i;
			}
			return n.apply(e, a);
		}), a = _e(e, n, (t) => function(n, r) {
			let i = r[0], a;
			we(i) ? (a = o[i], delete o[i]) : (a = i?.[Fe], a ? i[Fe] = null : a = i), a?.type ? a.cancelFn && a.zone.cancelTask(a) : t.apply(e, r);
		});
	}
	function Le(e, t) {
		let { isBrowser: n, isMix: r } = t.getGlobalObjects();
		(n || r) && e.customElements && "customElements" in e && t.patchCallbacks(t, e.customElements, "customElements", "define", [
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
	function Re(e, t) {
		if (Zone[t.symbol("patchEventTarget")]) return;
		let { eventNames: n, zoneSymbolEventNames: r, TRUE_STR: i, FALSE_STR: a, ZONE_SYMBOL_PREFIX: o } = t.getGlobalObjects();
		for (let e = 0; e < n.length; e++) {
			let t = n[e], s = t + a, c = t + i, l = o + s, u = o + c;
			r[t] = {}, r[t][a] = l, r[t][i] = u;
		}
		let s = e.EventTarget;
		if (s && s.prototype) return t.patchEventTarget(e, t, [s && s.prototype]), !0;
	}
	function ze(e, t) {
		t.patchEventPrototype(e, t);
	}
	function Be(e, t, n) {
		if (!n || n.length === 0) return t;
		let r = n.filter((t) => t.target === e);
		if (r.length === 0) return t;
		let i = r[0].ignoreProperties;
		return t.filter((e) => i.indexOf(e) === -1);
	}
	function Ve(e, t, n, r) {
		e && me(e, Be(e, t, n), r);
	}
	function He(e) {
		return Object.getOwnPropertyNames(e).filter((e) => e.startsWith("on") && e.length > 2).map((e) => e.substring(2));
	}
	function Ue(e, t) {
		if (ce && !ue || Zone[e.symbol("patchEvents")]) return;
		let n = t.__Zone_ignore_on_properties, r = [];
		if (le) {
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
			]), Ve(e, He(e), n && n.concat([]), o(e));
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
			i?.prototype && Ve(i.prototype, He(i.prototype), n);
		}
	}
	function We(e) {
		e.__load_patch("legacy", (t) => {
			let n = t[e.__symbol__("legacyPatch")];
			n && n();
		}), e.__load_patch("timers", (e) => {
			let t = "clear";
			Ie(e, "set", t, "Timeout"), Ie(e, "set", t, "Interval"), Ie(e, "set", t, "Immediate");
		}), e.__load_patch("requestAnimationFrame", (e) => {
			Ie(e, "request", "cancel", "AnimationFrame"), Ie(e, "mozRequest", "mozCancel", "AnimationFrame"), Ie(e, "webkitRequest", "webkitCancel", "AnimationFrame");
		}), e.__load_patch("blocking", (e, t) => {
			let n = [
				"alert",
				"prompt",
				"confirm"
			];
			for (let r = 0; r < n.length; r++) {
				let i = n[r];
				_e(e, i, (n, r, i) => function(r, a) {
					return t.current.run(n, e, a, i);
				});
			}
		}), e.__load_patch("EventTarget", (e, t, n) => {
			ze(e, n), Re(e, n);
			let r = e.XMLHttpRequestEventTarget;
			r && r.prototype && n.patchEventTarget(e, n, [r.prototype]);
		}), e.__load_patch("MutationObserver", (e, t, n) => {
			ge("MutationObserver"), ge("WebKitMutationObserver");
		}), e.__load_patch("IntersectionObserver", (e, t, n) => {
			ge("IntersectionObserver");
		}), e.__load_patch("FileReader", (e, t, n) => {
			ge("FileReader");
		}), e.__load_patch("on_property", (e, t, n) => {
			Ue(n, e);
		}), e.__load_patch("customElements", (e, t, n) => {
			Le(e, n);
		}), e.__load_patch("XHR", (e, t) => {
			c(e);
			let n = v("xhrTask"), r = v("xhrSync"), i = v("xhrListener"), a = v("xhrScheduled"), o = v("xhrURL"), s = v("xhrErrorBeforeScheduled");
			function c(e) {
				let c = e.XMLHttpRequest;
				if (!c) return;
				let l = c.prototype;
				function u(e) {
					return e[n];
				}
				let p = l[d], m = l[f];
				if (!p) {
					let t = e.XMLHttpRequestEventTarget;
					if (t) {
						let e = t.prototype;
						p = e[d], m = e[f];
					}
				}
				let h = "readystatechange", g = "scheduled";
				function ee(e) {
					let r = e.data, o = r.target;
					o[a] = !1, o[s] = !1;
					let c = o[i];
					p || (p = o[d], m = o[f]), c && m.call(o, h, c);
					let l = o[i] = () => {
						if (o.readyState === o.DONE) {
							if (!r.aborted && o[a] && e.state === g) {
								let n = o[t.__symbol__("loadfalse")];
								if (o.status !== 0 && n && n.length > 0) {
									let i = e.invoke;
									e.invoke = function() {
										let n = o[t.__symbol__("loadfalse")];
										for (let t = 0; t < n.length; t++) n[t] === e && n.splice(t, 1);
										!r.aborted && e.state === g && i.call(e);
									}, n.push(e);
								} else e.invoke();
							} else !r.aborted && o[a] === !1 && (o[s] = !0);
						}
					};
					return p.call(o, h, l), o[n] || (o[n] = e), oe.apply(o, r.args), o[a] = !0, e;
				}
				function te() {}
				function ne(e) {
					let t = e.data;
					return t.aborted = !0, se.apply(t.target, t.args);
				}
				let re = _e(l, "open", () => function(e, t) {
					return e[r] = t[2] == 0, e[o] = t[1], re.apply(e, t);
				}), ie = v("fetchTaskAborting"), ae = v("fetchTaskScheduling"), oe = _e(l, "send", () => function(e, n) {
					if (t.current[ae] === !0 || e[r]) return oe.apply(e, n);
					{
						let t = {
							target: e,
							url: e[o],
							isPeriodic: !1,
							args: n,
							aborted: !1
						}, r = _("XMLHttpRequest.send", te, t, ee, ne);
						e && e[s] === !0 && !t.aborted && r.state === g && r.invoke();
					}
				}), se = _e(l, "abort", () => function(e, n) {
					let r = u(e);
					if (r && typeof r.type == "string") {
						if (r.cancelFn == null || r.data && r.data.aborted) return;
						r.zone.cancelTask(r);
					} else if (t.current[ie] === !0) return se.apply(e, n);
				});
			}
		}), e.__load_patch("geolocation", (e) => {
			e.navigator && e.navigator.geolocation && ae(e.navigator.geolocation, ["getCurrentPosition", "watchPosition"]);
		}), e.__load_patch("PromiseRejectionEvent", (e, t) => {
			function n(t) {
				return function(n) {
					Me(e, t).forEach((r) => {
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
			e.PromiseRejectionEvent && (t[v("unhandledPromiseRejectionHandler")] = n("unhandledrejection"), t[v("rejectionHandledHandler")] = n("rejectionhandled"));
		}), e.__load_patch("queueMicrotask", (e, t, n) => {
			Pe(e, n);
		});
	}
	function Ge(e) {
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
				return y.reject(e);
			}
			let g = o("state"), _ = o("value"), v = o("finally"), ee = o("parentPromiseValue"), te = o("parentPromiseState");
			function ne(e, t) {
				return (n) => {
					try {
						ae(e, t, n);
					} catch (t) {
						ae(e, !1, t);
					}
				};
			}
			let re = function() {
				let e = !1;
				return function(t) {
					return function() {
						e || (e = !0, t.apply(null, arguments));
					};
				};
			}, ie = o("currentTaskTrace");
			function ae(e, r, o) {
				let l = re();
				if (e === o) throw TypeError("Promise resolved with itself");
				if (e[g] === null) {
					let u = null;
					try {
						(typeof o == "object" || typeof o == "function") && (u = o && o.then);
					} catch (t) {
						return l(() => {
							ae(e, !1, t);
						})(), e;
					}
					if (r !== !1 && o instanceof y && o.hasOwnProperty(g) && o.hasOwnProperty(_) && o[g] !== null) se(o), ae(e, o[g], o[_]);
					else if (r !== !1 && typeof u == "function") try {
						u.call(o, l(ne(e, r)), l(ne(e, !1)));
					} catch (t) {
						l(() => {
							ae(e, !1, t);
						})();
					}
					else {
						e[g] = r;
						let l = e[_];
						if (e[_] = o, e[v] === v && r === !0 && (e[g] = e[te], e[_] = e[ee]), r === !1 && o instanceof Error) {
							let e = t.currentTask && t.currentTask.data && t.currentTask.data.__creationTrace__;
							e && i(o, ie, {
								configurable: !0,
								enumerable: !1,
								writable: !0,
								value: e
							});
						}
						for (let t = 0; t < l.length;) ce(e, l[t++], l[t++], l[t++], l[t++]);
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
			let oe = o("rejectionHandledHandler");
			function se(e) {
				if (e[g] === 0) {
					try {
						let n = t[oe];
						n && typeof n == "function" && n.call(this, {
							rejection: e[_],
							promise: e
						});
					} catch {}
					e[g] = !1;
					for (let t = 0; t < s.length; t++) e === s[t].promise && s.splice(t, 1);
				}
			}
			function ce(e, t, n, r, i) {
				se(e);
				let a = e[g], o = a ? typeof r == "function" ? r : m : typeof i == "function" ? i : h;
				t.scheduleMicroTask("Promise.then", () => {
					try {
						let r = e[_], i = !!n && v === n[v];
						i && (n[ee] = r, n[te] = a), ae(n, !0, t.run(o, void 0, i && o !== h && o !== m ? [] : [r]));
					} catch (e) {
						ae(n, !1, e);
					}
				}, n);
			}
			let le = function() {}, ue = e.AggregateError;
			class y {
				static toString() {
					return "function ZoneAwarePromise() { [native code] }";
				}
				static resolve(e) {
					return e instanceof y ? e : ae(new this(null), !0, e);
				}
				static reject(e) {
					return ae(new this(null), !1, e);
				}
				static withResolvers() {
					let e = {};
					return e.promise = new y((t, n) => {
						e.resolve = t, e.reject = n;
					}), e;
				}
				static any(e) {
					if (!e || typeof e[Symbol.iterator] != "function") return Promise.reject(new ue([], "All promises were rejected"));
					let t = [], n = 0;
					try {
						for (let r of e) n++, t.push(y.resolve(r));
					} catch {
						return Promise.reject(new ue([], "All promises were rejected"));
					}
					if (n === 0) return Promise.reject(new ue([], "All promises were rejected"));
					let r = !1, i = [];
					return new y((e, a) => {
						for (let o = 0; o < t.length; o++) t[o].then((t) => {
							r || (r = !0, e(t));
						}, (e) => {
							i.push(e), n--, n === 0 && (r = !0, a(new ue(i, "All promises were rejected")));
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
					return y.allWithCallback(e);
				}
				static allSettled(e) {
					return (this && this.prototype instanceof y ? this : y).allWithCallback(e, {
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
								s[e] = t ? t.thenCallback(r) : r, a--, a === 0 && n(s);
							}, (i) => {
								t ? (s[e] = t.errorCallback(i), a--, a === 0 && n(s)) : r(i);
							});
						} catch (e) {
							r(e);
						}
						a++, o++;
					}
					return a -= 2, a === 0 && n(s), i;
				}
				constructor(e) {
					let t = this;
					if (!(t instanceof y)) throw Error("Must be an instanceof Promise.");
					t[g] = null, t[_] = [];
					try {
						let n = re();
						e && e(n(ne(t, !0)), n(ne(t, !1)));
					} catch (e) {
						ae(t, !1, e);
					}
				}
				get [Symbol.toStringTag]() {
					return "Promise";
				}
				get [Symbol.species]() {
					return y;
				}
				then(e, n) {
					let r = this.constructor?.[Symbol.species];
					r && typeof r == "function" || (r = this.constructor || y);
					let i = new r(le), a = t.current;
					return this[g] == null ? this[_].push(a, i, e, n) : ce(this, a, i, e, n), i;
				}
				catch(e) {
					return this.then(null, e);
				}
				finally(e) {
					let n = this.constructor?.[Symbol.species];
					n && typeof n == "function" || (n = y);
					let r = new n(le);
					r[v] = v;
					let i = t.current;
					return this[g] == null ? this[_].push(i, r, e, e) : ce(this, i, r, e, e), r;
				}
			}
			y.resolve = y.resolve, y.reject = y.reject, y.race = y.race, y.all = y.all;
			let de = e[l] = e.Promise;
			e.Promise = y;
			let fe = o("thenPatched");
			function pe(e) {
				let t = e.prototype, n = r(t, "then");
				if (n && (n.writable === !1 || !n.configurable)) return;
				let i = t.then;
				t[u] = i, e.prototype.then = function(e, t) {
					return new y((e, t) => {
						i.call(this, e, t);
					}).then(e, t);
				}, e[fe] = !0;
			}
			n.patchThen = pe;
			function me(e) {
				return function(t, n) {
					let r = e.apply(t, n);
					if (r instanceof y) return r;
					let i = r.constructor;
					return i[fe] || pe(i), r;
				};
			}
			return de && (pe(de), _e(e, "fetch", (e) => me(e))), Promise[t.__symbol__("uncaughtPromiseErrors")] = s, y;
		});
	}
	function Ke(e) {
		e.__load_patch("toString", (e) => {
			let t = Function.prototype.toString, n = v("OriginalDelegate"), r = v("Promise"), i = v("Error"), a = function() {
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
	function qe(e, t, n, r, i) {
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
	function Je(e) {
		e.__load_patch("util", (e, t, n) => {
			let r = He(e);
			n.patchOnProperties = me, n.patchMethod = _e, n.bindArguments = ie, n.patchMacroTask = ve;
			let o = t.__symbol__("BLACK_LISTED_EVENTS"), d = t.__symbol__("UNPATCHED_EVENTS");
			e[d] && (e[o] = e[d]), e[o] && (t[o] = t[d] = e[o]), n.patchEventPrototype = Ne, n.patchEventTarget = je, n.isIEOrEdge = Se, n.ObjectDefineProperty = a, n.ObjectGetOwnPropertyDescriptor = i, n.ObjectCreate = s, n.ArraySlice = c, n.patchClass = ge, n.wrapWithCurrentZone = g, n.filterProperties = Be, n.attachOriginToPatched = ye, n._redefineProperty = Object.defineProperty, n.patchCallbacks = qe, n.getGlobalObjects = () => ({
				globalSources: De,
				zoneSymbolEventNames: Ee,
				eventNames: r,
				isBrowser: le,
				isMix: ue,
				isNode: ce,
				TRUE_STR: p,
				FALSE_STR: m,
				ZONE_SYMBOL_PREFIX: h,
				ADD_EVENT_LISTENER_STR: l,
				REMOVE_EVENT_LISTENER_STR: u
			});
		});
	}
	function Ye(e) {
		Ge(e), Ke(e), Je(e);
	}
	var Xe = r();
	Ye(Xe), We(Xe);
})(), (() => {
	var e = Object.defineProperty, t = Object.defineProperties, n = Object.getOwnPropertyDescriptors, r = Object.getOwnPropertySymbols, i = Object.prototype.hasOwnProperty, a = Object.prototype.propertyIsEnumerable, o = (t, n, r) => n in t ? e(t, n, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: r
	}) : t[n] = r, s = (e, t) => {
		for (var n in t ||= {}) i.call(t, n) && o(e, n, t[n]);
		if (r) for (var n of r(t)) a.call(t, n) && o(e, n, t[n]);
		return e;
	}, c = (e, r) => t(e, n(r)), l = (e, t) => {
		var n = {};
		for (var o in e) i.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
		if (e != null && r) for (var o of r(e)) t.indexOf(o) < 0 && a.call(e, o) && (n[o] = e[o]);
		return n;
	}, u = (e, t, n) => new Promise((r, i) => {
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
	}), d = [null], f = [!1], p = 1, m = null, h = Symbol("SIGNAL");
	function g(e) {
		let t = d[0];
		return d[0] = e, t;
	}
	function _() {
		return d[0];
	}
	var v = {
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
	function ee(e) {
		if (f[0]) throw Error("");
		let t = d[0];
		if (t === null) return;
		t.consumerOnSignalRead(e);
		let n = t.producersTail;
		if (n !== void 0 && n.producer === e) return;
		let r, i = t.recomputing;
		if (i && (r = n === void 0 ? t.producers : n.nextProducer, r !== void 0 && r.producer === e)) {
			t.producersTail = r, r.lastReadVersion = e.version, r.knownValidAtEpoch = p;
			return;
		}
		let a = e.consumersTail;
		if (a !== void 0 && a.consumer === t && (!i || a.knownValidAtEpoch === p)) return;
		let o = me(t), s = {
			producer: e,
			consumer: t,
			nextProducer: r,
			prevConsumer: void 0,
			knownValidAtEpoch: p,
			lastReadVersion: e.version,
			nextConsumer: void 0
		};
		t.producersTail = s, n === void 0 ? t.producers = s : n.nextProducer = s, o && fe(e, s);
	}
	function te() {
		p++;
	}
	function ne(e) {
		if ((!me(e) || e.dirty) && (e.dirty || e.lastCleanEpoch !== p)) {
			if (!e.producerMustRecompute(e) && !y(e)) {
				oe(e);
				return;
			}
			e.producerRecomputeValue(e), oe(e);
		}
	}
	function re(e) {
		if (e.consumers === void 0) return;
		let t = f[0];
		f[0] = !0;
		try {
			for (let t = e.consumers; t !== void 0; t = t.nextConsumer) {
				let e = t.consumer;
				e.dirty || ae(e);
			}
		} finally {
			f[0] = t;
		}
	}
	function ie() {
		return d[0]?.consumerAllowSignalWrites !== !1;
	}
	function ae(e) {
		e.dirty = !0, re(e), e.consumerMarkedDirty?.(e);
	}
	function oe(e) {
		e.dirty = !1, e.lastCleanEpoch = p;
	}
	function se(e) {
		return e && ce(e), g(e);
	}
	function ce(e) {
		if (e.producersTail?.knownValidAtEpoch === p) {
			let t = e.producers;
			for (; t !== void 0;) t.knownValidAtEpoch = null, t = t.nextProducer;
		}
		e.producersTail = void 0, e.recomputing = !0;
	}
	function le(e, t) {
		g(t), e && ue(e);
	}
	function ue(e) {
		e.recomputing = !1;
		let t = e.producersTail, n = t === void 0 ? e.producers : t.nextProducer;
		if (n !== void 0) {
			if (me(e)) do
				n = pe(n);
			while (n !== void 0);
			t === void 0 ? e.producers = void 0 : t.nextProducer = void 0;
		}
	}
	function y(e) {
		for (let t = e.producers; t !== void 0; t = t.nextProducer) {
			let e = t.producer, n = t.lastReadVersion;
			if (n !== e.version || (ne(e), n !== e.version)) return !0;
		}
		return !1;
	}
	function de(e) {
		if (me(e)) {
			let t = e.producers;
			for (; t !== void 0;) t = pe(t);
		}
		e.producers = void 0, e.producersTail = void 0, e.consumers = void 0, e.consumersTail = void 0;
	}
	function fe(e, t) {
		let n = e.consumersTail, r = me(e);
		if (n === void 0 ? (t.nextConsumer = void 0, e.consumers = t) : (t.nextConsumer = n.nextConsumer, n.nextConsumer = t), t.prevConsumer = n, e.consumersTail = t, !r) for (let t = e.producers; t !== void 0; t = t.nextProducer) fe(t.producer, t);
	}
	function pe(e) {
		let t = e.producer, n = e.nextProducer, r = e.nextConsumer, i = e.prevConsumer;
		if (e.nextConsumer = void 0, e.prevConsumer = void 0, r === void 0 ? t.consumersTail = i : r.prevConsumer = i, i !== void 0) i.nextConsumer = r;
		else if (t.consumers = r, !me(t)) {
			let e = t.producers;
			for (; e !== void 0;) e = pe(e);
		}
		return n;
	}
	function me(e) {
		return e.consumerIsAlwaysLive || e.consumers !== void 0;
	}
	function he(e) {
		m?.(e);
	}
	function ge(e, t) {
		return Object.is(e, t);
	}
	function _e(e, t) {
		let n = Object.create(xe);
		n.computation = e, t !== void 0 && (n.equal = t);
		let r = () => {
			if (ne(n), ee(n), n.value === be) throw n.error;
			return n.value;
		};
		return r[h] = n, he(n), r;
	}
	var ve = Symbol("UNSET"), ye = Symbol("COMPUTING"), be = Symbol("ERRORED"), xe = c(s({}, v), {
		value: ve,
		dirty: !0,
		error: null,
		equal: ge,
		kind: "computed",
		producerMustRecompute(e) {
			return e.value === ve || e.value === ye;
		},
		producerRecomputeValue(e) {
			if (e.value === ye) throw Error("");
			let t = e.value;
			e.value = ye;
			let n = se(e), r, i = !1;
			try {
				r = e.computation(), g(null), i = t !== ve && t !== be && r !== be && e.equal(t, r), e.error = null;
			} catch (t) {
				r = be, e.error = t;
			} finally {
				le(e, n);
			}
			i ? e.value = t : (e.value = r, e.version++);
		}
	});
	function Se() {
		throw Error();
	}
	var Ce = Se;
	function we(e) {
		Ce(e);
	}
	function Te(e) {
		Ce = e;
	}
	var Ee = null;
	function De(e, t) {
		let n = Object.create(je);
		n.value = e, t !== void 0 && (n.equal = t);
		let r = () => Oe(n);
		return r[h] = n, he(n), [
			r,
			(e) => ke(n, e),
			(e) => Ae(n, e)
		];
	}
	function Oe(e) {
		return ee(e), e.value;
	}
	function ke(e, t) {
		ie() || we(e), e.equal(e.value, t) || (e.value = t, Me(e));
	}
	function Ae(e, t) {
		ie() || we(e), ke(e, t(e.value));
	}
	var je = c(s({}, v), {
		equal: ge,
		value: void 0,
		kind: "signal"
	});
	function Me(e) {
		e.version++, te(), re(e), Ee?.(e);
	}
	var Ne = [void 0];
	function Pe() {
		return Ne[0];
	}
	function Fe(e) {
		let t = Ne[0];
		return Ne[0] = e, t;
	}
	var Ie = Symbol("NotFound");
	function Le(e) {
		return e === Ie || e?.name === "ɵNotFound";
	}
	function Re(e) {
		return typeof e == "function";
	}
	function ze(e) {
		let t = e((e) => {
			Error.call(e), e.stack = (/* @__PURE__ */ Error()).stack;
		});
		return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t;
	}
	var Be = ze((e) => function(t) {
		e(this), this.message = t ? `${t.length} errors occurred during unsubscription:
${t.map((e, t) => `${t + 1}) ${e.toString()}`).join("\n  ")}` : "", this.name = "UnsubscriptionError", this.errors = t;
	});
	function Ve(e, t) {
		if (e) {
			let n = e.indexOf(t);
			0 <= n && e.splice(n, 1);
		}
	}
	var He = class e {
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
				if (Re(n)) try {
					n();
				} catch (t) {
					e = t instanceof Be ? t.errors : [t];
				}
				let { _finalizers: r } = this;
				if (r) {
					this._finalizers = null;
					for (let t of r) try {
						Ge(t);
					} catch (t) {
						e ??= [], t instanceof Be ? e = [...e, ...t.errors] : e.push(t);
					}
				}
				if (e) throw new Be(e);
			}
		}
		add(t) {
			if (t && t !== this) {
				if (this.closed) Ge(t);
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
			t === e ? this._parentage = null : Array.isArray(t) && Ve(t, e);
		}
		remove(t) {
			let { _finalizers: n } = this;
			n && Ve(n, t), t instanceof e && t._removeParent(this);
		}
	};
	He.EMPTY = (() => {
		let e = new He();
		return e.closed = !0, e;
	})();
	var Ue = He.EMPTY;
	function We(e) {
		return e instanceof He || e && "closed" in e && Re(e.remove) && Re(e.add) && Re(e.unsubscribe);
	}
	function Ge(e) {
		Re(e) ? e() : e.unsubscribe();
	}
	var Ke = {
		onUnhandledError: null,
		onStoppedNotification: null,
		Promise: void 0,
		useDeprecatedSynchronousErrorHandling: !1,
		useDeprecatedNextContext: !1
	}, qe = {
		setTimeout(e, t, ...n) {
			let { delegate: r } = qe;
			return r?.setTimeout ? r.setTimeout(e, t, ...n) : setTimeout(e, t, ...n);
		},
		clearTimeout(e) {
			let { delegate: t } = qe;
			return (t?.clearTimeout || clearTimeout)(e);
		},
		delegate: void 0
	};
	function Je(e) {
		qe.setTimeout(() => {
			let { onUnhandledError: t } = Ke;
			if (t) t(e);
			else throw e;
		});
	}
	function Ye() {}
	var Xe = $e("C", void 0, void 0);
	function Ze(e) {
		return $e("E", void 0, e);
	}
	function Qe(e) {
		return $e("N", e, void 0);
	}
	function $e(e, t, n) {
		return {
			kind: e,
			value: t,
			error: n
		};
	}
	var et = null;
	function tt(e) {
		if (Ke.useDeprecatedSynchronousErrorHandling) {
			let t = !et;
			if (t && (et = {
				errorThrown: !1,
				error: null
			}), e(), t) {
				let { errorThrown: e, error: t } = et;
				if (et = null, e) throw t;
			}
		} else e();
	}
	function nt(e) {
		Ke.useDeprecatedSynchronousErrorHandling && et && (et.errorThrown = !0, et.error = e);
	}
	var rt = class extends He {
		constructor(e) {
			super(), this.isStopped = !1, e ? (this.destination = e, We(e) && e.add(this)) : this.destination = dt;
		}
		static create(e, t, n) {
			return new st(e, t, n);
		}
		next(e) {
			this.isStopped ? ut(Qe(e), this) : this._next(e);
		}
		error(e) {
			this.isStopped ? ut(Ze(e), this) : (this.isStopped = !0, this._error(e));
		}
		complete() {
			this.isStopped ? ut(Xe, this) : (this.isStopped = !0, this._complete());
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
	}, it = Function.prototype.bind;
	function at(e, t) {
		return it.call(e, t);
	}
	var ot = class {
		constructor(e) {
			this.partialObserver = e;
		}
		next(e) {
			let { partialObserver: t } = this;
			if (t.next) try {
				t.next(e);
			} catch (e) {
				ct(e);
			}
		}
		error(e) {
			let { partialObserver: t } = this;
			if (t.error) try {
				t.error(e);
			} catch (e) {
				ct(e);
			}
			else ct(e);
		}
		complete() {
			let { partialObserver: e } = this;
			if (e.complete) try {
				e.complete();
			} catch (e) {
				ct(e);
			}
		}
	}, st = class extends rt {
		constructor(e, t, n) {
			super();
			let r;
			if (Re(e) || !e) r = {
				next: e ?? void 0,
				error: t ?? void 0,
				complete: n ?? void 0
			};
			else {
				let t;
				this && Ke.useDeprecatedNextContext ? (t = Object.create(e), t.unsubscribe = () => this.unsubscribe(), r = {
					next: e.next && at(e.next, t),
					error: e.error && at(e.error, t),
					complete: e.complete && at(e.complete, t)
				}) : r = e;
			}
			this.destination = new ot(r);
		}
	};
	function ct(e) {
		Ke.useDeprecatedSynchronousErrorHandling ? nt(e) : Je(e);
	}
	function lt(e) {
		throw e;
	}
	function ut(e, t) {
		let { onStoppedNotification: n } = Ke;
		n && qe.setTimeout(() => n(e, t));
	}
	var dt = {
		closed: !0,
		next: Ye,
		error: lt,
		complete: Ye
	}, ft = typeof Symbol == "function" && Symbol.observable || "@@observable";
	function pt(e) {
		return e;
	}
	function mt(e) {
		return e.length === 0 ? pt : e.length === 1 ? e[0] : function(t) {
			return e.reduce((e, t) => t(e), t);
		};
	}
	var ht = class e {
		constructor(e) {
			e && (this._subscribe = e);
		}
		lift(t) {
			let n = new e();
			return n.source = this, n.operator = t, n;
		}
		subscribe(e, t, n) {
			let r = vt(e) ? e : new st(e, t, n);
			return tt(() => {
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
			return t = gt(t), new t((t, n) => {
				let r = new st({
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
		[ft]() {
			return this;
		}
		pipe(...e) {
			return mt(e)(this);
		}
		toPromise(e) {
			return e = gt(e), new e((e, t) => {
				let n;
				this.subscribe((e) => n = e, (e) => t(e), () => e(n));
			});
		}
	};
	ht.create = (e) => new ht(e);
	function gt(e) {
		return e ?? Ke.Promise ?? Promise;
	}
	function _t(e) {
		return e && Re(e.next) && Re(e.error) && Re(e.complete);
	}
	function vt(e) {
		return e && e instanceof rt || _t(e) && We(e);
	}
	function yt(e) {
		return Re(e?.lift);
	}
	function bt(e) {
		return (t) => {
			if (yt(t)) return t.lift(function(t) {
				try {
					return e(t, this);
				} catch (e) {
					this.error(e);
				}
			});
			throw TypeError("Unable to lift unknown Observable type");
		};
	}
	function xt(e, t, n, r, i) {
		return new St(e, t, n, r, i);
	}
	var St = class extends rt {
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
	}, Ct = ze((e) => function() {
		e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
	}), wt = class extends ht {
		constructor() {
			super(), this.closed = !1, this.currentObservers = null, this.observers = [], this.isStopped = !1, this.hasError = !1, this.thrownError = null;
		}
		lift(e) {
			let t = new Tt(this, this);
			return t.operator = e, t;
		}
		_throwIfClosed() {
			if (this.closed) throw new Ct();
		}
		next(e) {
			tt(() => {
				if (this._throwIfClosed(), !this.isStopped) {
					this.currentObservers ||= Array.from(this.observers);
					for (let t of this.currentObservers) t.next(e);
				}
			});
		}
		error(e) {
			tt(() => {
				if (this._throwIfClosed(), !this.isStopped) {
					this.hasError = this.isStopped = !0, this.thrownError = e;
					let { observers: t } = this;
					for (; t.length;) t.shift().error(e);
				}
			});
		}
		complete() {
			tt(() => {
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
			return t || n ? Ue : (this.currentObservers = null, r.push(e), new He(() => {
				this.currentObservers = null, Ve(r, e);
			}));
		}
		_checkFinalizedStatuses(e) {
			let { hasError: t, thrownError: n, isStopped: r } = this;
			t ? e.error(n) : r && e.complete();
		}
		asObservable() {
			let e = new ht();
			return e.source = this, e;
		}
	};
	wt.create = (e, t) => new Tt(e, t);
	var Tt = class extends wt {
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
			return this.source?.subscribe(e) ?? Ue;
		}
	}, Et = class extends wt {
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
	}, Dt = {
		now() {
			return (Dt.delegate || Date).now();
		},
		delegate: void 0
	}, Ot = class extends wt {
		constructor(e = 1 / 0, t = 1 / 0, n = Dt) {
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
	}, kt = new ht((e) => e.complete());
	function At(e) {
		return e && Re(e.schedule);
	}
	function jt(e) {
		return e[e.length - 1];
	}
	function Mt(e) {
		return At(jt(e)) ? e.pop() : void 0;
	}
	function Nt(e, t) {
		return typeof jt(e) == "number" ? e.pop() : t;
	}
	function Pt(e, t, n, r) {
		function i(e) {
			return e instanceof n ? e : new n(function(t) {
				t(e);
			});
		}
		return new (n ||= Promise)(function(n, a) {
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
				e.done ? n(e.value) : i(e.value).then(o, s);
			}
			c((r = r.apply(e, t || [])).next());
		});
	}
	function Ft(e) {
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
	function It(e) {
		return this instanceof It ? (this.v = e, this) : new It(e);
	}
	function Lt(e, t, n) {
		if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
		var r = n.apply(e, t || []), i, a = [];
		return i = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), s("next"), s("throw"), s("return", o), i[Symbol.asyncIterator] = function() {
			return this;
		}, i;
		function o(e) {
			return function(t) {
				return Promise.resolve(t).then(e, d);
			};
		}
		function s(e, t) {
			r[e] && (i[e] = function(t) {
				return new Promise(function(n, r) {
					a.push([
						e,
						t,
						n,
						r
					]) > 1 || c(e, t);
				});
			}, t && (i[e] = t(i[e])));
		}
		function c(e, t) {
			try {
				l(r[e](t));
			} catch (e) {
				f(a[0][3], e);
			}
		}
		function l(e) {
			e.value instanceof It ? Promise.resolve(e.value.v).then(u, d) : f(a[0][2], e);
		}
		function u(e) {
			c("next", e);
		}
		function d(e) {
			c("throw", e);
		}
		function f(e, t) {
			e(t), a.shift(), a.length && c(a[0][0], a[0][1]);
		}
	}
	function Rt(e) {
		if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
		var t = e[Symbol.asyncIterator], n;
		return t ? t.call(e) : (e = typeof Ft == "function" ? Ft(e) : e[Symbol.iterator](), n = {}, r("next"), r("throw"), r("return"), n[Symbol.asyncIterator] = function() {
			return this;
		}, n);
		function r(t) {
			n[t] = e[t] && function(n) {
				return new Promise(function(r, a) {
					n = e[t](n), i(r, a, n.done, n.value);
				});
			};
		}
		function i(e, t, n, r) {
			Promise.resolve(r).then(function(t) {
				e({
					value: t,
					done: n
				});
			}, t);
		}
	}
	var zt = ((e) => e && typeof e.length == "number" && typeof e != "function");
	function Bt(e) {
		return Re(e?.then);
	}
	function Vt(e) {
		return Re(e[ft]);
	}
	function Ht(e) {
		return Symbol.asyncIterator && Re(e?.[Symbol.asyncIterator]);
	}
	function Ut(e) {
		return /* @__PURE__ */ TypeError(`You provided ${typeof e == "object" && e ? "an invalid object" : `'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
	}
	function Wt() {
		return typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator;
	}
	var Gt = Wt();
	function Kt(e) {
		return Re(e?.[Gt]);
	}
	function qt(e) {
		return Lt(this, arguments, function* () {
			let t = e.getReader();
			try {
				for (;;) {
					let { value: e, done: n } = yield It(t.read());
					if (n) return yield It(void 0);
					yield yield It(e);
				}
			} finally {
				t.releaseLock();
			}
		});
	}
	function Jt(e) {
		return Re(e?.getReader);
	}
	function Yt(e) {
		if (e instanceof ht) return e;
		if (e != null) {
			if (Vt(e)) return Xt(e);
			if (zt(e)) return Zt(e);
			if (Bt(e)) return Qt(e);
			if (Ht(e)) return en(e);
			if (Kt(e)) return $t(e);
			if (Jt(e)) return tn(e);
		}
		throw Ut(e);
	}
	function Xt(e) {
		return new ht((t) => {
			let n = e[ft]();
			if (Re(n.subscribe)) return n.subscribe(t);
			throw TypeError("Provided object does not correctly implement Symbol.observable");
		});
	}
	function Zt(e) {
		return new ht((t) => {
			for (let n = 0; n < e.length && !t.closed; n++) t.next(e[n]);
			t.complete();
		});
	}
	function Qt(e) {
		return new ht((t) => {
			e.then((e) => {
				t.closed || (t.next(e), t.complete());
			}, (e) => t.error(e)).then(null, Je);
		});
	}
	function $t(e) {
		return new ht((t) => {
			for (let n of e) if (t.next(n), t.closed) return;
			t.complete();
		});
	}
	function en(e) {
		return new ht((t) => {
			nn(e, t).catch((e) => t.error(e));
		});
	}
	function tn(e) {
		return en(qt(e));
	}
	function nn(e, t) {
		var n, r, i, a;
		return Pt(this, void 0, void 0, function* () {
			try {
				for (n = Rt(e); r = yield n.next(), !r.done;) {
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
	function rn(e, t, n, r = 0, i = !1) {
		let a = t.schedule(function() {
			n(), i ? e.add(this.schedule(null, r)) : this.unsubscribe();
		}, r);
		if (e.add(a), !i) return a;
	}
	function an(e, t = 0) {
		return bt((n, r) => {
			n.subscribe(xt(r, (n) => rn(r, e, () => r.next(n), t), () => rn(r, e, () => r.complete(), t), (n) => rn(r, e, () => r.error(n), t)));
		});
	}
	function on(e, t = 0) {
		return bt((n, r) => {
			r.add(e.schedule(() => n.subscribe(r), t));
		});
	}
	function sn(e, t) {
		return Yt(e).pipe(on(t), an(t));
	}
	function cn(e, t) {
		return Yt(e).pipe(on(t), an(t));
	}
	function ln(e, t) {
		return new ht((n) => {
			let r = 0;
			return t.schedule(function() {
				r === e.length ? n.complete() : (n.next(e[r++]), n.closed || this.schedule());
			});
		});
	}
	function un(e, t) {
		return new ht((n) => {
			let r;
			return rn(n, t, () => {
				r = e[Gt](), rn(n, t, () => {
					let e, t;
					try {
						({value: e, done: t} = r.next());
					} catch (e) {
						n.error(e);
						return;
					}
					t ? n.complete() : n.next(e);
				}, 0, !0);
			}), () => Re(r?.return) && r.return();
		});
	}
	function dn(e, t) {
		if (!e) throw Error("Iterable cannot be null");
		return new ht((n) => {
			rn(n, t, () => {
				let r = e[Symbol.asyncIterator]();
				rn(n, t, () => {
					r.next().then((e) => {
						e.done ? n.complete() : n.next(e.value);
					});
				}, 0, !0);
			});
		});
	}
	function fn(e, t) {
		return dn(qt(e), t);
	}
	function pn(e, t) {
		if (e != null) {
			if (Vt(e)) return sn(e, t);
			if (zt(e)) return ln(e, t);
			if (Bt(e)) return cn(e, t);
			if (Ht(e)) return dn(e, t);
			if (Kt(e)) return un(e, t);
			if (Jt(e)) return fn(e, t);
		}
		throw Ut(e);
	}
	function mn(e, t) {
		return t ? pn(e, t) : Yt(e);
	}
	function hn(e, t) {
		return bt((n, r) => {
			let i = 0;
			n.subscribe(xt(r, (n) => {
				r.next(e.call(t, n, i++));
			}));
		});
	}
	function gn(e, t, n, r, i, a, o, s) {
		let c = [], l = 0, u = 0, d = !1, f = () => {
			d && !c.length && !l && t.complete();
		}, p = (e) => l < r ? m(e) : c.push(e), m = (e) => {
			a && t.next(e), l++;
			let s = !1;
			Yt(n(e, u++)).subscribe(xt(t, (e) => {
				i?.(e), a ? p(e) : t.next(e);
			}, () => {
				s = !0;
			}, void 0, () => {
				if (s) try {
					for (l--; c.length && l < r;) {
						let e = c.shift();
						o ? rn(t, o, () => m(e)) : m(e);
					}
					f();
				} catch (e) {
					t.error(e);
				}
			}));
		};
		return e.subscribe(xt(t, p, () => {
			d = !0, f();
		})), () => {
			s?.();
		};
	}
	function _n(e, t, n = 1 / 0) {
		return Re(t) ? _n((n, r) => hn((e, i) => t(n, e, r, i))(Yt(e(n, r))), n) : (typeof t == "number" && (n = t), bt((t, r) => gn(t, r, e, n)));
	}
	function vn(e = 1 / 0) {
		return _n(pt, e);
	}
	function yn(...e) {
		let t = Mt(e), n = Nt(e, 1 / 0), r = e;
		return r.length ? r.length === 1 ? Yt(r[0]) : vn(n)(mn(r, t)) : kt;
	}
	function bn(e, t) {
		return bt((n, r) => {
			let i = null, a = 0, o = !1, s = () => o && !i && r.complete();
			n.subscribe(xt(r, (n) => {
				i?.unsubscribe();
				let o = 0, c = a++;
				Yt(e(n, c)).subscribe(i = xt(r, (e) => r.next(t ? t(n, e, c, o++) : e), () => {
					i = null, s();
				}));
			}, () => {
				o = !0, s();
			}));
		});
	}
	var xn = "https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss", Sn = class extends Error {
		code;
		constructor(e, t) {
			super(wn(e, t)), this.code = e;
		}
	};
	function Cn(e) {
		return `NG0${Math.abs(e)}`;
	}
	function wn(e, t) {
		return `${Cn(e)}${t ? ": " + t : ""}`;
	}
	function Tn(e) {
		for (let t in e) if (e[t] === Tn) return t;
		throw Error("");
	}
	function En(e) {
		if (typeof e == "string") return e;
		if (Array.isArray(e)) return `[${e.map(En).join(", ")}]`;
		if (e == null) return "" + e;
		let t = e.overriddenName || e.name;
		if (t) return `${t}`;
		let n = e.toString();
		if (n == null) return "" + n;
		let r = n.indexOf("\n");
		return r >= 0 ? n.slice(0, r) : n;
	}
	function Dn(e, t) {
		return e ? t ? `${e} ${t}` : e : t || "";
	}
	var On = Tn({ __forward_ref__: Tn });
	function kn(e) {
		return e.__forward_ref__ = kn, e;
	}
	function An(e) {
		return jn(e) ? e() : e;
	}
	function jn(e) {
		return typeof e == "function" && Object.hasOwn(e, On) && e.__forward_ref__ === kn;
	}
	function Mn(e) {
		return {
			token: e.token,
			providedIn: e.providedIn || null,
			factory: e.factory,
			value: void 0
		};
	}
	function Nn(e) {
		return {
			providers: e.providers || [],
			imports: e.imports || []
		};
	}
	function Pn(e) {
		return Fn(e, Rn);
	}
	function Fn(e, t) {
		return Object.hasOwn(e, t) && e[t] || null;
	}
	function In(e) {
		return (e?.[Rn] ?? null) || null;
	}
	function Ln(e) {
		return e && Object.hasOwn(e, zn) ? e[zn] : null;
	}
	var Rn = Tn({ ɵprov: Tn }), zn = Tn({ ɵinj: Tn }), Bn = class {
		_desc;
		ngMetadataName = "InjectionToken";
		ɵprov;
		constructor(e, t) {
			this._desc = e, this.ɵprov = void 0, typeof t == "number" ? this.__NG_ELEMENT_ID__ = t : t !== void 0 && (this.ɵprov = Mn({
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
	function Vn(e) {
		return e && !!e.ɵproviders;
	}
	var Hn = Tn({ ɵcmp: Tn }), Un = Tn({ ɵdir: Tn }), Wn = Tn({ ɵpipe: Tn }), Gn = Tn({ ɵfac: Tn }), Kn = Tn({ __NG_ELEMENT_ID__: Tn }), qn = Tn({ __NG_ENV_ID__: Tn });
	function Jn(e) {
		return Zn(e, "@Component"), e[Hn] || null;
	}
	function Yn(e) {
		return Zn(e, "@Directive"), e[Un] || null;
	}
	function Xn(e) {
		return Zn(e, "@Pipe"), e[Wn] || null;
	}
	function Zn(e, t) {
		if (e == null) throw new Sn(-919, !1);
	}
	function Qn(e) {
		return typeof e == "string" ? e : e == null ? "" : String(e);
	}
	var $n = Tn({ ngErrorCode: Tn }), er = Tn({ ngErrorMessage: Tn }), tr = Tn({ ngTokenPath: Tn });
	function nr(e, t) {
		return ir("", -200, t);
	}
	function rr(e, t) {
		throw new Sn(-201, !1);
	}
	function ir(e, t, n) {
		let r = new Sn(t, e);
		return r[$n] = t, r[er] = e, n && (r[tr] = n), r;
	}
	function ar(e) {
		return e[$n];
	}
	var or;
	function sr() {
		return or;
	}
	function cr(e) {
		let t = or;
		return or = e, t;
	}
	function lr(e, t, n) {
		let r = Pn(e);
		if (r && r.providedIn == "root") return r.value === void 0 ? r.value = r.factory() : r.value;
		if (n & 8) return null;
		if (t !== void 0) return t;
		rr(e, "");
	}
	var ur = globalThis, dr = {}, fr = "__NG_DI_FLAG__", pr = class {
		injector;
		constructor(e) {
			this.injector = e;
		}
		retrieve(e, t) {
			let n = gr(t) || 0;
			try {
				return this.injector.get(e, n & 8 ? null : dr, n);
			} catch (e) {
				if (Le(e)) return e;
				throw e;
			}
		}
	};
	function mr(e, t = 0) {
		let n = Pe();
		if (n === void 0) throw new Sn(-203, !1);
		if (n === null) return lr(e, void 0, t);
		{
			let r = _r(t), i = n.retrieve(e, r);
			if (Le(i)) {
				if (r.optional) return null;
				throw i;
			}
			return i;
		}
	}
	function hr(e, t = 0) {
		return (sr() || mr)(An(e), t);
	}
	function b(e, t) {
		return hr(e, gr(t));
	}
	function gr(e) {
		return typeof e > "u" || typeof e == "number" ? e : 0 | (e.optional && 8) | (e.host && 1) | (e.self && 2) | (e.skipSelf && 4);
	}
	function _r(e) {
		return {
			optional: !!(e & 8),
			host: !!(e & 1),
			self: !!(e & 2),
			skipSelf: !!(e & 4)
		};
	}
	function vr(e) {
		let t = [];
		for (let n = 0; n < e.length; n++) {
			let r = An(e[n]);
			if (Array.isArray(r)) {
				if (r.length === 0) throw new Sn(900, !1);
				let e, n = 0;
				for (let t = 0; t < r.length; t++) {
					let i = r[t], a = yr(i);
					typeof a == "number" ? a === -1 ? e = i.token : n |= a : e = i;
				}
				t.push(hr(e, n));
			} else t.push(hr(r));
		}
		return t;
	}
	function yr(e) {
		return e[fr];
	}
	function br(e, t) {
		return Object.hasOwn(e, Gn) ? e[Gn] : null;
	}
	function xr(e, t, n) {
		if (e.length !== t.length) return !1;
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t[r];
			if (n && (i = n(i), a = n(a)), a !== i) return !1;
		}
		return !0;
	}
	function Sr(e) {
		return e.flat(Infinity);
	}
	function Cr(e, t) {
		e.forEach((e) => Array.isArray(e) ? Cr(e, t) : t(e));
	}
	function wr(e, t, n) {
		t >= e.length ? e.push(n) : e.splice(t, 0, n);
	}
	function Tr(e, t) {
		return t >= e.length - 1 ? e.pop() : e.splice(t, 1)[0];
	}
	function Er(e, t) {
		let n = [];
		for (let r = 0; r < e; r++) n.push(t);
		return n;
	}
	function Dr(e, t, n, r) {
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
	function Or(e, t, n) {
		let r = Ar(e, t);
		return r >= 0 ? e[r | 1] = n : (r = ~r, Dr(e, r, t, n)), r;
	}
	function kr(e, t) {
		let n = Ar(e, t);
		if (n >= 0) return e[n | 1];
	}
	function Ar(e, t) {
		return jr(e, t, 1);
	}
	function jr(e, t, n) {
		let r = 0, i = e.length >> n;
		for (; i !== r;) {
			let a = r + (i - r >> 1), o = e[a << n];
			if (t === o) return a << n;
			o > t ? i = a : r = a + 1;
		}
		return ~(i << n);
	}
	var Mr = {}, Nr = [], Pr = new Bn(""), Fr = new Bn("", -1), Ir = new Bn(""), Lr = class {
		get(e, t = dr) {
			if (t === dr) {
				let e = ir("", -201);
				throw e.name = "ɵNotFound", e;
			}
			return t;
		}
	};
	function Rr(e) {
		return { ɵproviders: e };
	}
	function zr(...e) {
		return {
			ɵproviders: Br(!0, e),
			ɵfromNgModule: !0
		};
	}
	function Br(e, ...t) {
		let n = [], r = /* @__PURE__ */ new Set(), i, a = (e) => {
			n.push(e);
		};
		return Cr(t, (e) => {
			let t = e;
			Hr(t, a, [], r) && (i ||= [], i.push(t));
		}), i !== void 0 && Vr(i, a), n;
	}
	function Vr(e, t) {
		for (let n = 0; n < e.length; n++) {
			let { ngModule: r, providers: i } = e[n];
			Ur(i, (e) => {
				t(e, r);
			});
		}
	}
	function Hr(e, t, n, r) {
		if (e = An(e), !e) return !1;
		let i = null, a = Ln(e), o = !a && Jn(e);
		if (!a && !o) {
			let t = e.ngModule;
			if (a = Ln(t), a) i = t;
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
				for (let i of e) Hr(i, t, n, r);
			}
		} else if (a) {
			if (a.imports != null && !s) {
				r.add(i);
				let e;
				Cr(a.imports, (i) => {
					Hr(i, t, n, r) && (e ||= [], e.push(i));
				}), e !== void 0 && Vr(e, t);
			}
			if (!s) {
				let e = br(i) || (() => new i());
				t({
					provide: i,
					useFactory: e,
					deps: Nr
				}, i), t({
					provide: Ir,
					useValue: i,
					multi: !0
				}, i), t({
					provide: Pr,
					useValue: () => hr(i),
					multi: !0
				}, i);
			}
			let o = a.providers;
			if (o != null && !s) {
				let n = e;
				Ur(o, (e) => {
					t(e, n);
				});
			}
		} else return !1;
		return i !== e && e.providers !== void 0;
	}
	function Ur(e, t) {
		for (let n of e) Vn(n) && (n = n.ɵproviders), Array.isArray(n) ? Ur(n, t) : t(n);
	}
	var Wr = Tn({
		provide: String,
		useValue: Tn
	});
	function Gr(e) {
		return typeof e == "object" && !!e && Wr in e;
	}
	function Kr(e) {
		return !!(e && e.useExisting);
	}
	function qr(e) {
		return !!(e && e.useFactory);
	}
	function Jr(e) {
		return typeof e == "function";
	}
	function Yr(e) {
		return !!e.useClass;
	}
	var Xr = new Bn(""), Zr = {}, Qr = {}, $r;
	function ei() {
		return $r === void 0 && ($r = new Lr()), $r;
	}
	var ti = class {}, ni = class extends ti {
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
			super(), this.parent = t, this.source = n, this.scopes = r, fi(e, (e) => this.processProvider(e)), this.records.set(Fr, ci(void 0, this)), r.has("environment") && this.records.set(ti, ci(void 0, this));
			let i = this.records.get(Xr);
			i != null && typeof i.value == "string" && this.scopes.add(i.value), this.injectorDefTypes = new Set(this.get(Ir, Nr, { self: !0 }));
		}
		retrieve(e, t) {
			let n = gr(t) || 0;
			try {
				return this.get(e, dr, n);
			} catch (e) {
				if (Le(e)) return e;
				throw e;
			}
		}
		destroy() {
			si(this), this._destroyed = !0;
			let e = g(null);
			try {
				for (let e of this._ngOnDestroyHooks) e.ngOnDestroy();
				let e = this._onDestroyHooks;
				this._onDestroyHooks = [];
				for (let t of e) t();
			} finally {
				this.records.clear(), this._ngOnDestroyHooks.clear(), this.injectorDefTypes.clear(), g(e);
			}
		}
		onDestroy(e) {
			return si(this), this._onDestroyHooks.push(e), () => this.removeOnDestroy(e);
		}
		runInContext(e) {
			si(this);
			let t = Fe(this), n = cr(void 0);
			try {
				return e();
			} finally {
				Fe(t), cr(n);
			}
		}
		get(e, t = dr, n) {
			if (si(this), Object.hasOwn(e, qn)) return e[qn](this);
			let r = gr(n), i = Fe(this), a = cr(void 0);
			try {
				if (!(r & 4)) {
					let t = this.records.get(e);
					if (t === void 0) {
						let n = di(e) && Pn(e);
						t = n && this.injectableDefInScope(n) ? ci(ri(e), Zr) : null, this.records.set(e, t);
					}
					if (t != null) return this.hydrate(e, t, r);
				}
				let n = r & 2 ? ei() : this.parent;
				return t = r & 8 && t === dr ? null : t, n.get(e, t);
			} catch (e) {
				let t = ar(e);
				throw t === -200 || t === -201 ? new Sn(t, null) : e;
			} finally {
				cr(a), Fe(i);
			}
		}
		resolveInjectorInitializers() {
			let e = g(null), t = Fe(this), n = cr(void 0);
			try {
				let e = this.get(Pr, Nr, { self: !0 });
				for (let t of e) t();
			} finally {
				Fe(t), cr(n), g(e);
			}
		}
		toString() {
			return "R3Injector[...]";
		}
		processProvider(e) {
			e = An(e);
			let t = Jr(e) ? e : An(e && e.provide), n = ai(e);
			if (!Jr(e) && e.multi === !0) {
				let n = this.records.get(t);
				n || (n = ci(void 0, Zr, !0), n.factory = () => vr(n.multi), this.records.set(t, n)), t = e, n.multi.push(e);
			}
			this.records.set(t, n);
		}
		hydrate(e, t, n) {
			let r = g(null);
			try {
				if (t.value === Qr) throw nr("");
				return t.value === Zr && (t.value = Qr, t.value = t.factory(void 0, n)), typeof t.value == "object" && t.value && ui(t.value) && this._ngOnDestroyHooks.add(t.value), t.value;
			} finally {
				g(r);
			}
		}
		injectableDefInScope(e) {
			if (!e.providedIn) return !1;
			let t = An(e.providedIn);
			return typeof t == "string" ? t === "any" || this.scopes.has(t) : this.injectorDefTypes.has(t);
		}
		removeOnDestroy(e) {
			let t = this._onDestroyHooks.indexOf(e);
			t !== -1 && this._onDestroyHooks.splice(t, 1);
		}
	};
	function ri(e) {
		let t = Pn(e), n = t === null ? br(e) : t.factory;
		if (n !== null) return n;
		if (e instanceof Bn) throw new Sn(-204, !1);
		if (e instanceof Function) return ii(e);
		throw new Sn(-204, !1);
	}
	function ii(e) {
		if (e.length > 0) throw new Sn(-204, !1);
		let t = In(e);
		return t === null ? () => new e() : () => t.factory(e);
	}
	function ai(e) {
		return Gr(e) ? ci(void 0, e.useValue) : ci(oi(e), Zr);
	}
	function oi(e, t, n) {
		let r;
		if (Jr(e)) {
			let t = An(e);
			return br(t) || ri(t);
		}
		if (Gr(e)) r = () => An(e.useValue);
		else if (qr(e)) r = () => e.useFactory(...vr(e.deps || []));
		else if (Kr(e)) r = (t, n) => hr(An(e.useExisting), n !== void 0 && n & 8 ? 8 : void 0);
		else {
			let t = An(e && (e.useClass || e.provide));
			if (li(e)) r = () => new t(...vr(e.deps));
			else return br(t) || ri(t);
		}
		return r;
	}
	function si(e) {
		if (e.destroyed) throw new Sn(-205, !1);
	}
	function ci(e, t, n = !1) {
		return {
			factory: e,
			value: t,
			multi: n ? [] : void 0
		};
	}
	function li(e) {
		return !!e.deps;
	}
	function ui(e) {
		return typeof e == "object" && !!e && typeof e.ngOnDestroy == "function";
	}
	function di(e) {
		return typeof e == "function" || typeof e == "object" && e.ngMetadataName === "InjectionToken";
	}
	function fi(e, t) {
		for (let n of e) Array.isArray(n) ? fi(n, t) : n && Vn(n) ? fi(n.ɵproviders, t) : t(n);
	}
	function pi(e, t) {
		let n;
		e instanceof ni ? (si(e), n = e) : n = new pr(e);
		let r = Fe(n), i = cr(void 0);
		try {
			return t();
		} finally {
			Fe(r), cr(i);
		}
	}
	function mi() {
		return sr() !== void 0 || Pe() != null;
	}
	var hi = 0, x = 1, S = 2, gi = 3, _i = 4, vi = 5, yi = 6, bi = 7, xi = 8, Si = 9, Ci = 10, wi = 11, Ti = 12, Ei = 13, Di = 14, Oi = 15, ki = 16, Ai = 17, ji = 18, Mi = 19, Ni = 20, Pi = 21, Fi = 22, Ii = 23, Li = 24, Ri = 25, zi = 26, Bi = 27, Vi = 28, Hi = 1, Ui = 6, Wi = 7, Gi = 8, Ki = 9, qi = 10;
	function Ji(e) {
		return Array.isArray(e) && typeof e[Hi] == "object";
	}
	function Yi(e) {
		return Array.isArray(e) && e[Hi] === !0;
	}
	function Xi(e) {
		return !!(e.flags & 4);
	}
	function Zi(e) {
		return e.componentOffset > -1;
	}
	function Qi(e) {
		return (e.flags & 1) == 1;
	}
	function $i(e) {
		return !!e.template;
	}
	function ea(e) {
		return !!(e[S] & 512);
	}
	function ta(e) {
		return (e[S] & 256) == 256;
	}
	var na = (function(e) {
		return e[e.NONE = 0] = "NONE", e[e.HTML = 1] = "HTML", e[e.STYLE = 2] = "STYLE", e[e.SCRIPT = 3] = "SCRIPT", e[e.URL = 4] = "URL", e[e.RESOURCE_URL = 5] = "RESOURCE_URL", e[e.ATTRIBUTE_NO_BINDING = 6] = "ATTRIBUTE_NO_BINDING", e;
	})(na || {}), ra, ia = "svg", aa = "math", oa = "", sa = "*", ca = () => Object.create(null);
	function la() {
		return ra || (ra = ca(), ua(na.HTML, void 0, [["iframe", ["srcdoc"]], ["*", ["innerHTML", "outerHTML"]]]), ua(na.STYLE, void 0, [["*", ["style"]]]), ua(na.URL, void 0, [
			["*", ["formAction"]],
			["area", ["href"]],
			["a", ["href", "xlink:href"]],
			["form", ["action"]]
		]), ua(na.URL, aa, [["*", ["href", "xlink:href"]]]), ua(na.RESOURCE_URL, void 0, [
			["base", ["href"]],
			["embed", ["src"]],
			["frame", ["src"]],
			["iframe", ["src"]],
			["link", ["href"]],
			["object", ["codebase", "data"]]
		]), ua(na.URL, ia, [["a", ["href", "xlink:href"]]]), ua(na.ATTRIBUTE_NO_BINDING, ia, [
			["animate", [
				"attributeName",
				"values",
				"to",
				"from"
			]],
			["set", ["to", "attributeName"]],
			["animateMotion", ["attributeName"]],
			["animateTransform", ["attributeName"]]
		]), ua(na.ATTRIBUTE_NO_BINDING, void 0, [["unknown", [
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
		]]]), ra);
	}
	function ua(e, t, n) {
		let r = t ?? oa;
		for (let [t, i] of n) {
			let n = t.toLowerCase();
			for (let t of i) {
				let i = t.toLowerCase(), a = ra[i] ??= ca(), o = a[r] ??= ca();
				o[n] = e;
			}
		}
	}
	function da(e, t, n) {
		let r = la()[t.replace(/^:+/, "").toLowerCase()];
		if (!r) return na.NONE;
		let i = e.toLowerCase(), a;
		if (n) {
			let e = r[n];
			e && (a = e[i] ?? e[sa]);
		}
		if (a === void 0) {
			let e = r[oa];
			e && (a = e[i] ?? e[sa]);
		}
		if (a === void 0 && (!n || n === oa)) {
			let e = r[ia];
			e && (a = e[i]);
		}
		return a ?? na.NONE;
	}
	function fa(e) {
		for (; Array.isArray(e);) e = e[hi];
		return e;
	}
	function pa(e, t) {
		return fa(t[e]);
	}
	function ma(e, t) {
		return fa(t[e.index]);
	}
	function ha(e, t) {
		return e.data[t];
	}
	function ga(e, t) {
		return e[t];
	}
	function _a(e, t) {
		let n = t[e];
		return Ji(n) ? n : n[hi];
	}
	function va(e) {
		return (e[S] & 4) == 4;
	}
	function ya(e) {
		return (e[S] & 128) == 128;
	}
	function ba(e) {
		return Yi(e[gi]);
	}
	function xa(e, t) {
		return t == null ? null : e[t];
	}
	function Sa(e) {
		e[Ai] = 0;
	}
	function Ca(e) {
		e[S] & 1024 || (e[S] |= 1024, ya(e) && Da(e));
	}
	function wa(e, t) {
		for (; e > 0;) t = t[Di], e--;
		return t;
	}
	function Ta(e) {
		return !!(e[S] & 5120 || e[Li]?.dirty);
	}
	function Ea(e) {
		e[Ci].changeDetectionScheduler?.notify(8), e[S] & 64 && (e[S] |= 1024), Ta(e) && Da(e);
	}
	function Da(e) {
		e[Ci].changeDetectionScheduler?.notify(0);
		let t = Aa(e);
		for (; t !== null && !(t[S] & 4096 || (t[S] |= 4096, !ya(t)));) t = Aa(t);
	}
	function Oa(e, t) {
		if (ta(e)) throw new Sn(911, !1);
		e[Pi] === null && (e[Pi] = []), e[Pi].push(t);
	}
	function ka(e, t) {
		if (e[Pi] === null) return;
		let n = e[Pi].indexOf(t);
		n !== -1 && e[Pi].splice(n, 1);
	}
	function Aa(e) {
		let t = e[gi];
		return Yi(t) ? t[gi] : t;
	}
	function ja(e) {
		return e[bi] ??= [];
	}
	function Ma(e) {
		return e.cleanup ??= [];
	}
	function Na(e, t, n, r) {
		let i = ja(t);
		i.push(n), e.firstCreatePass && Ma(e).push(r, i.length - 1);
	}
	var C = {
		lFrame: ho(null),
		bindingsEnabled: !0,
		skipHydrationRootTNode: null
	}, Pa = !1;
	function Fa() {
		return C.lFrame.elementDepthCount;
	}
	function Ia() {
		C.lFrame.elementDepthCount++;
	}
	function La() {
		C.lFrame.elementDepthCount--;
	}
	function Ra() {
		return C.bindingsEnabled;
	}
	function za() {
		return C.skipHydrationRootTNode !== null;
	}
	function Ba(e) {
		return C.skipHydrationRootTNode === e;
	}
	function Va() {
		C.skipHydrationRootTNode = null;
	}
	function w() {
		return C.lFrame.lView;
	}
	function Ha() {
		return C.lFrame.tView;
	}
	function T(e) {
		return C.lFrame.contextLView = e, e[xi];
	}
	function E(e) {
		return C.lFrame.contextLView = null, e;
	}
	function Ua() {
		let e = Wa();
		for (; e !== null && e.type === 64;) e = e.parent;
		return e;
	}
	function Wa() {
		return C.lFrame.currentTNode;
	}
	function Ga() {
		let e = C.lFrame, t = e.currentTNode;
		return e.isParent ? t : t.parent;
	}
	function Ka(e, t) {
		let n = C.lFrame;
		n.currentTNode = e, n.isParent = t;
	}
	function qa() {
		return C.lFrame.isParent;
	}
	function Ja() {
		C.lFrame.isParent = !1;
	}
	function Ya() {
		return C.lFrame.contextLView;
	}
	function Xa() {
		return Pa;
	}
	function Za(e) {
		let t = Pa;
		return Pa = e, t;
	}
	function Qa() {
		let e = C.lFrame, t = e.bindingRootIndex;
		return t === -1 && (t = e.bindingRootIndex = e.tView.bindingStartIndex), t;
	}
	function $a() {
		return C.lFrame.bindingIndex;
	}
	function eo(e) {
		return C.lFrame.bindingIndex = e;
	}
	function to() {
		return C.lFrame.bindingIndex++;
	}
	function no(e) {
		let t = C.lFrame, n = t.bindingIndex;
		return t.bindingIndex += e, n;
	}
	function ro() {
		return C.lFrame.inI18n;
	}
	function io(e, t) {
		let n = C.lFrame;
		n.bindingIndex = n.bindingRootIndex = e, oo(t);
	}
	function ao() {
		return C.lFrame.currentDirectiveIndex;
	}
	function oo(e) {
		C.lFrame.currentDirectiveIndex = e;
	}
	function so(e) {
		let t = C.lFrame.currentDirectiveIndex;
		return t === -1 ? null : e[t];
	}
	function co() {
		return C.lFrame.currentQueryIndex;
	}
	function lo(e) {
		C.lFrame.currentQueryIndex = e;
	}
	function uo(e) {
		let t = e[x];
		return t.type === 2 ? t.declTNode : t.type === 1 ? e[vi] : null;
	}
	function fo(e, t, n) {
		if (n & 4) {
			let r = t, i = e;
			for (; r = r.parent, r === null && !(n & 1) && (r = uo(i), !(r === null || (i = i[Di], r.type & 10))););
			if (r === null) return !1;
			t = r, e = i;
		}
		let r = C.lFrame = mo();
		return r.currentTNode = t, r.lView = e, !0;
	}
	function po(e) {
		let t = mo(), n = e[x];
		C.lFrame = t, t.currentTNode = n.firstChild, t.lView = e, t.tView = n, t.contextLView = e, t.bindingIndex = n.bindingStartIndex, t.inI18n = !1;
	}
	function mo() {
		let e = C.lFrame, t = e === null ? null : e.child;
		return t === null ? ho(e) : t;
	}
	function ho(e) {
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
	function go() {
		let e = C.lFrame;
		return C.lFrame = e.parent, e.currentTNode = null, e.lView = null, e;
	}
	var _o = go;
	function vo() {
		let e = go();
		e.isParent = !0, e.tView = null, e.selectedIndex = -1, e.contextLView = null, e.elementDepthCount = 0, e.currentDirectiveIndex = -1, e.currentNamespace = null, e.bindingRootIndex = -1, e.bindingIndex = -1, e.currentQueryIndex = 0;
	}
	function yo(e) {
		return (C.lFrame.contextLView = wa(e, C.lFrame.contextLView))[xi];
	}
	function bo() {
		return C.lFrame.selectedIndex;
	}
	function xo(e) {
		C.lFrame.selectedIndex = e;
	}
	function So() {
		let e = C.lFrame;
		return ha(e.tView, e.selectedIndex);
	}
	function Co() {
		C.lFrame.currentNamespace = ia;
	}
	function wo() {
		return C.lFrame.currentNamespace;
	}
	var To = !0;
	function Eo() {
		return To;
	}
	function Do(e) {
		To = e;
	}
	function Oo() {
		let e, t;
		return {
			promise: new Promise((n, r) => {
				e = n, t = r;
			}),
			resolve: e,
			reject: t
		};
	}
	function ko(e, t = null, n = null, r) {
		let i = Ao(e, t, n, r);
		return i.resolveInjectorInitializers(), i;
	}
	function Ao(e, t = null, n = null, r, i = /* @__PURE__ */ new Set()) {
		return new ni([n || Nr, zr(e)], t || ei(), null, i);
	}
	var jo = class e {
		static THROW_IF_NOT_FOUND = dr;
		static NULL = new Lr();
		static create(e, t) {
			if (Array.isArray(e)) return ko({ name: "" }, t, e, "");
			{
				let t = e.name ?? "";
				return ko({ name: t }, e.parent, e.providers, t);
			}
		}
		static ɵprov = Mn({
			token: e,
			providedIn: "any",
			factory: () => hr(Fr)
		});
		static __NG_ELEMENT_ID__ = -1;
	}, Mo = new Bn(""), No = class {
		static __NG_ELEMENT_ID__ = Fo;
		static __NG_ENV_ID__ = (e) => e;
	}, Po = class extends No {
		_lView;
		constructor(e) {
			super(), this._lView = e;
		}
		get destroyed() {
			return ta(this._lView);
		}
		onDestroy(e) {
			let t = this._lView;
			return Oa(t, e), () => ka(t, e);
		}
	};
	function Fo() {
		return new Po(w());
	}
	var Io = !1, Lo = new Bn(""), Ro = (() => {
		class e {
			taskId = 0;
			pendingTasks = /* @__PURE__ */ new Set();
			destroyed = !1;
			pendingTask = new Et(!1);
			debugTaskTracker = b(Lo, { optional: !0 });
			get hasPendingTasks() {
				return !this.destroyed && this.pendingTask.value;
			}
			get hasPendingTasksObservable() {
				return this.destroyed ? new ht((e) => {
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
			static ɵprov = Mn({
				token: e,
				providedIn: "root",
				factory: () => new e()
			});
		}
		return e;
	})(), D = class extends wt {
		__isAsync;
		destroyRef = void 0;
		pendingTasks = void 0;
		constructor(e = !1) {
			super(), this.__isAsync = e, mi() && (this.destroyRef = b(No, { optional: !0 }) ?? void 0, this.pendingTasks = b(Ro, { optional: !0 }) ?? void 0);
		}
		emit(e) {
			let t = g(null);
			try {
				super.next(e);
			} finally {
				g(t);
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
			return e instanceof He && e.add(o), o;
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
	function zo(...e) {}
	function Bo(e) {
		let t, n;
		function r() {
			e = zo;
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
	function Vo(e) {
		return queueMicrotask(() => e()), () => {
			e = zo;
		};
	}
	var Ho = "isAngularZone", Uo = class e {
		hasPendingMacrotasks = !1;
		hasPendingMicrotasks = !1;
		isStable = !0;
		onUnstable = new D(!1);
		onMicrotaskEmpty = new D(!1);
		onStable = new D(!1);
		onError = new D(!1);
		constructor(e) {
			let { enableLongStackTrace: t = !1, shouldCoalesceEventChangeDetection: n = !1, shouldCoalesceRunChangeDetection: r = !1, scheduleInRootZone: i = Io } = e;
			if (typeof Zone > "u") throw new Sn(908, !1);
			Zone.assertZonePatched();
			let a = this;
			a._nesting = 0, a._outer = a._inner = Zone.current, Zone.TaskTrackingZoneSpec && (a._inner = a._inner.fork(new Zone.TaskTrackingZoneSpec())), t && Zone.longStackTraceZoneSpec && (a._inner = a._inner.fork(Zone.longStackTraceZoneSpec)), a.shouldCoalesceEventChangeDetection = !r && n, a.shouldCoalesceRunChangeDetection = r, a.callbackScheduled = !1, a.scheduleInRootZone = i, qo(a);
		}
		static isInAngularZone() {
			return typeof Zone < "u" && Zone.current.get(Ho) === !0;
		}
		static assertInAngularZone() {
			if (!e.isInAngularZone()) throw new Sn(909, !1);
		}
		static assertNotInAngularZone() {
			if (e.isInAngularZone()) throw new Sn(909, !1);
		}
		run(e, t, n) {
			return this._inner.run(e, t, n);
		}
		runTask(e, t, n, r) {
			let i = this._inner, a = i.scheduleEventTask("NgZoneEvent: " + r, e, Wo, zo, zo);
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
	}, Wo = {};
	function Go(e) {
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
	function Ko(e) {
		if (e.isCheckStableRunning || e.callbackScheduled) return;
		e.callbackScheduled = !0;
		function t() {
			Bo(() => {
				e.callbackScheduled = !1, Jo(e), e.isCheckStableRunning = !0, Go(e), e.isCheckStableRunning = !1;
			});
		}
		e.scheduleInRootZone ? Zone.root.run(() => {
			t();
		}) : e._outer.run(() => {
			t();
		}), Jo(e);
	}
	function qo(e) {
		let t = () => {
			Ko(e);
		};
		e._inner = e._inner.fork({
			name: "angular",
			properties: { [Ho]: !0 },
			onInvokeTask: (n, r, i, a, o, s) => {
				if (Qo(s)) return n.invokeTask(i, a, o, s);
				try {
					return Yo(e), n.invokeTask(i, a, o, s);
				} finally {
					(e.shouldCoalesceEventChangeDetection && a.type === "eventTask" || e.shouldCoalesceRunChangeDetection) && t(), Xo(e);
				}
			},
			onInvoke: (n, r, i, a, o, s, c) => {
				try {
					return Yo(e), n.invoke(i, a, o, s, c);
				} finally {
					e.shouldCoalesceRunChangeDetection && !e.callbackScheduled && !$o(s) && t(), Xo(e);
				}
			},
			onHasTask: (t, n, r, i) => {
				t.hasTask(r, i), n === r && (i.change == "microTask" ? (e._hasPendingMicrotasks = i.microTask, Jo(e), Go(e)) : i.change == "macroTask" && (e.hasPendingMacrotasks = i.macroTask));
			},
			onHandleError: (t, n, r, i) => (t.handleError(r, i), e.runOutsideAngular(() => e.onError.emit(i)), !1)
		});
	}
	function Jo(e) {
		e.hasPendingMicrotasks = !!(e._hasPendingMicrotasks || (e.shouldCoalesceEventChangeDetection || e.shouldCoalesceRunChangeDetection) && e.callbackScheduled === !0);
	}
	function Yo(e) {
		e._nesting++, e.isStable && (e.isStable = !1, e.onUnstable.emit(null));
	}
	function Xo(e) {
		e._nesting--, Go(e);
	}
	var Zo = class {
		hasPendingMicrotasks = !1;
		hasPendingMacrotasks = !1;
		isStable = !0;
		onUnstable = new D();
		onMicrotaskEmpty = new D();
		onStable = new D();
		onError = new D();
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
	function Qo(e) {
		return es(e, "__ignore_ng_zone__");
	}
	function $o(e) {
		return es(e, "__scheduler_tick__");
	}
	function es(e, t) {
		return !Array.isArray(e) || e.length !== 1 ? !1 : e[0]?.data?.[t] === !0;
	}
	var ts = class {
		_console = console;
		handleError(e) {
			this._console.error("ERROR", e);
		}
	};
	function ns(e) {
		return rs(e) ? e : new is(e);
	}
	function rs(e) {
		return e instanceof Error || typeof e == "object" && !!e && typeof e.name == "string" && typeof e.message == "string";
	}
	var is = class extends Error {
		constructor(e) {
			super(String(e), { cause: e }), this.name = "ErrorBoundaryWrappedError";
		}
	}, as = new Bn("", { factory: () => {
		let e = b(Uo), t = b(ti), n;
		return (r) => {
			e.runOutsideAngular(() => {
				t.destroyed && !n ? setTimeout(() => {
					throw r;
				}) : (n ??= t.get(ts), n.handleError(r));
			});
		};
	} }), os = {
		provide: Pr,
		useValue: () => {
			b(ts, { optional: !0 });
		},
		multi: !0
	};
	function ss(e, t) {
		let [n, r, i] = De(e, t?.equal), a = n;
		return a[h], a.set = r, a.update = i, a.asReadonly = cs.bind(a), a;
	}
	function cs() {
		let e = this[h];
		if (e.readonlyFn === void 0) {
			let t = () => this();
			t[h] = e, e.readonlyFn = t;
		}
		return e.readonlyFn;
	}
	var ls = new Bn("", { factory: () => us }), us = "ng", ds = new Bn(""), fs = new Bn("", {
		providedIn: "platform",
		factory: () => "unknown"
	}), ps = new Bn("", { factory: () => b(Mo).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null }), ms = (() => {
		class e {
			view;
			node;
			constructor(e, t) {
				this.view = e, this.node = t;
			}
			static __NG_ELEMENT_ID__ = hs;
		}
		return e;
	})();
	function hs() {
		return new ms(w(), Ua());
	}
	var gs = class {}, _s = new Bn("", { factory: () => !0 }), vs = new Bn(""), ys = (() => {
		class e {
			static ɵprov = Mn({
				token: e,
				providedIn: "root",
				factory: () => new bs()
			});
		}
		return e;
	})(), bs = class {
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
	function xs(e) {
		return typeof e == "function" && e[h] !== void 0;
	}
	function Ss(e) {
		return { toString: e }.toString();
	}
	var Cs = (function(e) {
		return e[e.TemplateCreateStart = 0] = "TemplateCreateStart", e[e.TemplateCreateEnd = 1] = "TemplateCreateEnd", e[e.TemplateUpdateStart = 2] = "TemplateUpdateStart", e[e.TemplateUpdateEnd = 3] = "TemplateUpdateEnd", e[e.LifecycleHookStart = 4] = "LifecycleHookStart", e[e.LifecycleHookEnd = 5] = "LifecycleHookEnd", e[e.OutputStart = 6] = "OutputStart", e[e.OutputEnd = 7] = "OutputEnd", e[e.BootstrapApplicationStart = 8] = "BootstrapApplicationStart", e[e.BootstrapApplicationEnd = 9] = "BootstrapApplicationEnd", e[e.BootstrapComponentStart = 10] = "BootstrapComponentStart", e[e.BootstrapComponentEnd = 11] = "BootstrapComponentEnd", e[e.ChangeDetectionStart = 12] = "ChangeDetectionStart", e[e.ChangeDetectionEnd = 13] = "ChangeDetectionEnd", e[e.ChangeDetectionSyncStart = 14] = "ChangeDetectionSyncStart", e[e.ChangeDetectionSyncEnd = 15] = "ChangeDetectionSyncEnd", e[e.AfterRenderHooksStart = 16] = "AfterRenderHooksStart", e[e.AfterRenderHooksEnd = 17] = "AfterRenderHooksEnd", e[e.ComponentStart = 18] = "ComponentStart", e[e.ComponentEnd = 19] = "ComponentEnd", e[e.DeferBlockStateStart = 20] = "DeferBlockStateStart", e[e.DeferBlockStateEnd = 21] = "DeferBlockStateEnd", e[e.DynamicComponentStart = 22] = "DynamicComponentStart", e[e.DynamicComponentEnd = 23] = "DynamicComponentEnd", e[e.HostBindingsUpdateStart = 24] = "HostBindingsUpdateStart", e[e.HostBindingsUpdateEnd = 25] = "HostBindingsUpdateEnd", e;
	})(Cs || {}), ws = class {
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
	function Ts(e, t, n, r) {
		t === null ? e[n] = r : t.applyValueToInputSignal(t, r);
	}
	var Es = null, Ds = (() => {
		Es = ks;
		let e = () => ks;
		return e.ngInherit = !0, e;
	})();
	function Os() {
		return Es;
	}
	function ks(e) {
		return e.type.prototype.ngOnChanges && (e.setInput = js), As;
	}
	function As() {
		let e = Ns(this), t = e?.current;
		if (t) {
			let n = e.previous;
			if (n === Mr) e.previous = t;
			else for (let e in t) n[e] = t[e];
			e.current = null, this.ngOnChanges(t);
		}
	}
	function js(e, t, n, r, i) {
		let a = this.declaredInputs[r], o = Ns(e) || Ps(e, {
			previous: Mr,
			current: null
		}), s = o.current ||= {}, c = o.previous, l = c[a];
		s[a] = new ws(l && l.currentValue, n, c === Mr), Ts(e, t, i, n);
	}
	var Ms = "__ngSimpleChanges__";
	function Ns(e) {
		return Object.hasOwn(e, Ms) && e[Ms] || null;
	}
	function Ps(e, t) {
		return e[Ms] = t;
	}
	var Fs = [], Is = function(e, t = null, n) {
		for (let r = 0; r < Fs.length; r++) {
			let i = Fs[r];
			i(e, t, n);
		}
	};
	function Ls(e, t, n) {
		let { ngOnChanges: r, ngOnInit: i, ngDoCheck: a } = t.type.prototype;
		if (r) {
			let r = Os()(t);
			(n.preOrderHooks ??= []).push(e, r), (n.preOrderCheckHooks ??= []).push(e, r);
		}
		i && (n.preOrderHooks ??= []).push(0 - e, i), a && ((n.preOrderHooks ??= []).push(e, a), (n.preOrderCheckHooks ??= []).push(e, a));
	}
	function Rs(e, t) {
		for (let n = t.directiveStart, r = t.directiveEnd; n < r; n++) {
			let { ngAfterContentInit: t, ngAfterContentChecked: r, ngAfterViewInit: i, ngAfterViewChecked: a, ngOnDestroy: o } = e.data[n].type.prototype;
			t && (e.contentHooks ??= []).push(-n, t), r && ((e.contentHooks ??= []).push(n, r), (e.contentCheckHooks ??= []).push(n, r)), i && (e.viewHooks ??= []).push(-n, i), a && ((e.viewHooks ??= []).push(n, a), (e.viewCheckHooks ??= []).push(n, a)), o != null && (e.destroyHooks ??= []).push(n, o);
		}
	}
	function zs(e, t, n) {
		Hs(e, t, 3, n);
	}
	function Bs(e, t, n, r) {
		(e[S] & 3) === n && Hs(e, t, n, r);
	}
	function Vs(e, t) {
		let n = e[S];
		(n & 3) === t && (n &= 8191, n += 1, e[S] = n);
	}
	function Hs(e, t, n, r) {
		let i = r === void 0 ? 0 : e[Ai] & 65535, a = r ?? -1, o = t.length - 1, s = 0;
		for (let c = i; c < o; c++) if (typeof t[c + 1] == "number") {
			if (s = t[c], r != null && s >= r) break;
		} else t[c] < 0 && (e[Ai] += 65536), (s < a || a == -1) && (Ws(e, n, t, c), e[Ai] = (e[Ai] & 4294901760) + c + 2), c++;
	}
	function Us(e, t) {
		Is(Cs.LifecycleHookStart, e, t);
		let n = g(null);
		try {
			t.call(e);
		} finally {
			g(n), Is(Cs.LifecycleHookEnd, e, t);
		}
	}
	function Ws(e, t, n, r) {
		let i = n[r] < 0, a = n[r + 1], o = e[i ? -n[r] : n[r]];
		i ? e[S] >> 13 < e[Ai] >> 16 && (e[S] & 3) === t && (e[S] += 8192, Us(o, a)) : Us(o, a);
	}
	var Gs = -1, Ks = class {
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
	function qs(e) {
		return !!(e.flags & 8);
	}
	function Js(e) {
		return !!(e.flags & 16);
	}
	function Ys(e, t, n) {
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
				Zs(a) ? e.setProperty(t, a, o) : e.setAttribute(t, a, o), r++;
			}
		}
		return r;
	}
	function Xs(e) {
		return e === 3 || e === 4 || e === 6;
	}
	function Zs(e) {
		return e.charCodeAt(0) === 64;
	}
	function Qs(e, t) {
		if (t !== null && t.length !== 0) {
			if (e === null || e.length === 0) e = t.slice();
			else {
				let n = -1;
				for (let r = 0; r < t.length; r++) {
					let i = t[r];
					typeof i == "number" ? n = i : n === 0 || (n === -1 || n === 2 ? $s(e, n, i, null, t[++r]) : $s(e, n, i, null, null));
				}
			}
		}
		return e;
	}
	function $s(e, t, n, r, i) {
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
	function ec(e) {
		return e !== Gs;
	}
	function tc(e) {
		return e & 1048575;
	}
	function nc(e) {
		return e >> 20;
	}
	function rc(e, t) {
		let n = nc(e), r = t;
		for (; n > 0;) r = r[Di], n--;
		return r;
	}
	var ic = !0;
	function ac(e) {
		let t = ic;
		return ic = e, t;
	}
	var oc = 255, sc = 5, cc = 0, lc = {};
	function uc(e, t, n) {
		let r;
		typeof n == "string" ? r = n.charCodeAt(0) || 0 : Object.hasOwn(n, Kn) && (r = n[Kn]), r ??= n[Kn] = cc++;
		let i = r & oc, a = 1 << i;
		t.data[e + (i >> sc)] |= a;
	}
	function dc(e, t) {
		let n = pc(e, t);
		if (n !== -1) return n;
		let r = t[x];
		r.firstCreatePass && (e.injectorIndex = t.length, fc(r.data, e), fc(t, null), fc(r.blueprint, null));
		let i = mc(e, t), a = e.injectorIndex;
		if (ec(i)) {
			let e = tc(i), n = rc(i, t), r = n[x].data;
			for (let i = 0; i < 8; i++) t[a + i] = n[e + i] | r[e + i];
		}
		return t[a + 8] = i, a;
	}
	function fc(e, t) {
		e.push(0, 0, 0, 0, 0, 0, 0, 0, t);
	}
	function pc(e, t) {
		return e.injectorIndex === -1 || e.parent && e.parent.injectorIndex === e.injectorIndex || t[e.injectorIndex + 8] === null ? -1 : e.injectorIndex;
	}
	function mc(e, t) {
		if (e.parent && e.parent.injectorIndex !== -1) return e.parent.injectorIndex;
		let n = 0, r = null, i = t;
		for (; i !== null;) {
			if (r = kc(i), r === null) return Gs;
			if (n++, i = i[Di], r.injectorIndex !== -1) return r.injectorIndex | n << 20;
		}
		return Gs;
	}
	function hc(e, t, n) {
		uc(e, t, n);
	}
	function gc(e, t, n) {
		if (n & 8 || e !== void 0) return e;
		rr(t, "NodeInjector");
	}
	function _c(e, t, n, r) {
		if (n & 8 && r === void 0 && (r = null), !(n & 3)) {
			let i = e[Si], a = cr(void 0);
			try {
				return i ? i.get(t, r, n & 8) : lr(t, r, n & 8);
			} finally {
				cr(a);
			}
		}
		return gc(r, t, n);
	}
	function vc(e, t, n, r = 0, i) {
		if (e !== null) {
			if (t[S] & 2048 && !(r & 2)) {
				let i = Oc(e, t, n, r, lc);
				if (i !== lc) return i;
			}
			let i = yc(e, t, n, r, lc);
			if (i !== lc) return i;
		}
		return _c(t, n, r, i);
	}
	function yc(e, t, n, r, i) {
		let a = Cc(n);
		if (typeof a == "function") {
			if (!fo(t, e, r)) return r & 1 ? gc(i, n, r) : _c(t, n, r, i);
			try {
				let e;
				if (e = a(r), e == null && !(r & 8)) rr(n);
				else return e;
			} finally {
				_o();
			}
		} else if (typeof a == "number") {
			let i = null, o = pc(e, t), s = Gs, c = r & 1 ? t[Oi][vi] : null;
			for ((o === -1 || r & 4) && (s = o === -1 ? mc(e, t) : t[o + 8], s === Gs || !Tc(r, !1) ? o = -1 : (i = t[x], o = tc(s), t = rc(s, t))); o !== -1;) {
				let e = t[x];
				if (wc(a, o, e.data)) {
					let e = bc(o, t, n, i, r, c);
					if (e !== lc) return e;
				}
				s = t[o + 8], s !== Gs && Tc(r, t[x].data[o + 8] === c) && wc(a, o, t) ? (i = e, o = tc(s), t = rc(s, t)) : o = -1;
			}
		}
		return i;
	}
	function bc(e, t, n, r, i, a) {
		let o = t[x], s = o.data[e + 8], c = xc(s, o, n, r == null ? Zi(s) && ic : r != o && !!(s.type & 3), i & 1 && a === s);
		return c === null ? lc : Sc(t, o, c, s, i);
	}
	function xc(e, t, n, r, i) {
		let a = e.providerIndexes, o = t.data, s = a & 1048575, c = e.directiveStart, l = e.directiveEnd, u = a >> 20, d = r ? s : s + u, f = i ? s + u : l;
		for (let e = d; e < f; e++) {
			let t = o[e];
			if (e < c && n === t || e >= c && t.type === n) return e;
		}
		if (i) {
			let e = o[c];
			if (e && $i(e) && e.type === n) return c;
		}
		return null;
	}
	function Sc(e, t, n, r, i) {
		let a = e[n], o = t.data;
		if (a instanceof Ks) {
			let s = a;
			if (s.resolving) throw nr("");
			let c = ac(s.canSeeViewProviders);
			s.resolving = !0, o[n].type || o[n];
			let l = s.injectImpl ? cr(s.injectImpl) : null;
			fo(e, r, 0);
			let u = g(null);
			try {
				a = e[n] = s.factory(void 0, i, o, e, r), t.firstCreatePass && n >= r.directiveStart && Ls(n, o[n], t);
			} finally {
				g(u), l !== null && cr(l), ac(c), s.resolving = !1, _o();
			}
		}
		return a;
	}
	function Cc(e) {
		if (typeof e == "string") return e.charCodeAt(0) || 0;
		let t = Object.hasOwn(e, Kn) ? e[Kn] : void 0;
		return typeof t == "number" ? t >= 0 ? t & oc : Dc : t;
	}
	function wc(e, t, n) {
		let r = 1 << e;
		return !!(n[t + (e >> sc)] & r);
	}
	function Tc(e, t) {
		return !(e & 2) && !(e & 1 && t);
	}
	var Ec = class {
		_tNode;
		_lView;
		constructor(e, t) {
			this._tNode = e, this._lView = t;
		}
		get(e, t, n) {
			return vc(this._tNode, this._lView, e, gr(n), t);
		}
	};
	function Dc() {
		return new Ec(Ua(), w());
	}
	function Oc(e, t, n, r, i) {
		let a = e, o = t, s = r & 1 ? t[Oi][vi] : null;
		for (; a !== null && o !== null && o[S] & 2048 && !ea(o);) {
			let e = yc(a, o, n, r | 2, lc);
			if (e !== lc) return e;
			if (r &= -5, r & 1 && a === s) return i;
			let t = a.parent;
			if (!t) {
				let e = o[Ni];
				if (e) {
					let t = e.get(n, lc, r);
					if (t !== lc) return t;
				}
				t = kc(o), o = o[Di];
			}
			a = t;
		}
		return i;
	}
	function kc(e) {
		let t = e[x], n = t.type;
		return n === 2 ? t.declTNode : n === 1 ? e[vi] : null;
	}
	function Ac(e) {
		return {
			token: e.token,
			providedIn: e.autoProvided === !1 ? null : "root",
			factory: e.factory,
			value: void 0
		};
	}
	function jc() {
		return Mc(Ua(), w());
	}
	function Mc(e, t) {
		return new Nc(ma(e, t));
	}
	var Nc = (() => {
		class e {
			nativeElement;
			constructor(e) {
				this.nativeElement = e;
			}
			static __NG_ELEMENT_ID__ = jc;
		}
		return e;
	})();
	function Pc(e) {
		return e instanceof Nc ? e.nativeElement : e;
	}
	function Fc() {
		return this._results[Symbol.iterator]();
	}
	var Ic = class {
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
			return this._changes ??= new wt();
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
			let n = Sr(e);
			(this._changesDetected = !xr(this._results, n, t)) && (this._results = n, this.length = n.length, this.last = n[this.length - 1], this.first = n[0]);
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
		[Symbol.iterator] = Fc;
	}, Lc = /(^-?|--!?)>|<(?=!--|!-$)/g, Rc = /(<|>)/g, zc = "​$1​";
	function Bc(e) {
		return e.replace(Lc, (e) => e.replace(Rc, zc));
	}
	function Vc(e) {
		let t = e.nextSibling;
		if (t && e !== t.previousSibling) throw Wc(t);
		return t;
	}
	function Hc(e) {
		let t = e.firstChild;
		if (t && (t.parentNode !== e || t.previousSibling !== null)) throw Wc(t);
		return t;
	}
	function Uc(e) {
		let t = e.nodeName;
		return typeof t == "string" ? t : "FORM";
	}
	function Wc(e) {
		return /* @__PURE__ */ Error(`Action failed because the element is clobbered: ${e.outerHTML}`);
	}
	function Gc(e) {
		return (e.flags & 128) == 128;
	}
	var Kc = (function(e) {
		return e[e.OnPush = 0] = "OnPush", e[e.Eager = 1] = "Eager", e[e.Default = 1] = "Default", e;
	})(Kc || {}), qc = /* @__PURE__ */ new Map(), Jc = 0;
	function Yc() {
		return Jc++;
	}
	function Xc(e) {
		qc.set(e[Mi], e);
	}
	function Zc(e) {
		qc.delete(e[Mi]);
	}
	var Qc = "__ngContext__";
	function $c(e, t) {
		Ji(t) ? (e[Qc] = t[Mi], Xc(t)) : e[Qc] = t;
	}
	function el(e) {
		return nl(e[Ti]);
	}
	function tl(e) {
		return nl(e[_i]);
	}
	function nl(e) {
		for (; e !== null && !Yi(e);) e = e[_i];
		return e;
	}
	var rl;
	function il(e) {
		rl = e;
	}
	function al() {
		if (rl !== void 0) return rl;
		if (typeof document < "u") return document;
		throw new Sn(210, !1);
	}
	var ol = "r", sl = "di", cl = !1, ll = new Bn("", { factory: () => cl }), ul = /* @__PURE__ */ new WeakMap();
	function dl(e, t) {
		if (typeof e != "object" || !e) return;
		let n = ul.get(e);
		n || (n = /* @__PURE__ */ new WeakSet(), ul.set(e, n)), n.add(t);
	}
	function fl(e) {
		return (e.flags & 32) == 32;
	}
	var pl = () => null;
	function ml(e, t, n = !1) {
		return pl(e, t, n);
	}
	function hl(e, t) {
		let n = e.contentQueries;
		if (n !== null) {
			let r = g(null);
			try {
				for (let r = 0; r < n.length; r += 2) {
					let i = n[r], a = n[r + 1];
					if (a !== -1) {
						let n = e.data[a];
						lo(i), n.contentQueries(2, t[a], a);
					}
				}
			} finally {
				g(r);
			}
		}
	}
	function gl(e, t, n) {
		lo(0);
		let r = g(null);
		try {
			t(e, n);
		} finally {
			g(r);
		}
	}
	function _l(e, t, n) {
		if (Xi(t)) {
			let r = g(null);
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
				g(r);
			}
		}
	}
	var vl = (function(e) {
		return e[e.Emulated = 0] = "Emulated", e[e.None = 2] = "None", e[e.ShadowDom = 3] = "ShadowDom", e[e.ExperimentalIsolatedShadowDom = 4] = "ExperimentalIsolatedShadowDom", e;
	})(vl || {}), yl = class {
		changingThisBreaksApplicationSecurity;
		constructor(e) {
			this.changingThisBreaksApplicationSecurity = e;
		}
		toString() {
			return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`;
		}
	};
	function bl(e) {
		return e instanceof yl ? e.changingThisBreaksApplicationSecurity : e;
	}
	function xl(e, t) {
		let n = Sl(e);
		if (n != null && n !== t) {
			if (n === "ResourceURL" && t === "URL") return !0;
			throw Error(`Required a safe ${t}, got a ${n} (see ${xn})`);
		}
		return n === t;
	}
	function Sl(e) {
		return e instanceof yl && e.getTypeName() || null;
	}
	var Cl = {
		"http://www.w3.org/2000/svg": ia,
		"http://www.w3.org/1998/Math/MathML": aa
	}, wl;
	function Tl() {
		if (wl === void 0 && (wl = null, ur.trustedTypes)) try {
			wl = ur.trustedTypes.createPolicy("angular", {
				createHTML: (e) => e,
				createScript: (e) => e,
				createScriptURL: (e) => e
			});
		} catch {}
		return wl;
	}
	function El(e) {
		return Tl()?.createHTML(e) || e;
	}
	var Dl;
	function Ol() {
		if (Dl === void 0 && (Dl = null, ur.trustedTypes)) try {
			Dl = ur.trustedTypes.createPolicy("angular#unsafe-bypass", {
				createHTML: (e) => e,
				createScript: (e) => e,
				createScriptURL: (e) => e
			});
		} catch {}
		return Dl;
	}
	function kl(e) {
		return Ol()?.createHTML(e) || e;
	}
	function Al(e) {
		let t = new Ml(e);
		return Nl() ? new jl(t) : t;
	}
	var jl = class {
		inertDocumentHelper;
		constructor(e) {
			this.inertDocumentHelper = e;
		}
		getInertBodyElement(e) {
			e = "<body><remove></remove>" + e;
			try {
				let t = new window.DOMParser().parseFromString(El(e), "text/html").body;
				return t === null ? this.inertDocumentHelper.getInertBodyElement(e) : (t.firstChild?.remove(), t);
			} catch {
				return null;
			}
		}
	}, Ml = class {
		inertDocument;
		constructor(e) {
			this.inertDocument = e.implementation.createHTMLDocument("sanitization-inert");
		}
		getInertBodyElement(e) {
			let t = this.inertDocument.createElement("template");
			return t.innerHTML = El(e), t;
		}
	};
	function Nl() {
		try {
			return !!new window.DOMParser().parseFromString(El(""), "text/html");
		} catch {
			return !1;
		}
	}
	var Pl = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
	function Fl(e) {
		return e = String(e), e.match(Pl) ? e : "unsafe:" + e;
	}
	function Il(e) {
		let t = Object.create(null);
		for (let n of e.split(",")) t[n] = !0;
		return t;
	}
	function Ll(...e) {
		let t = Object.create(null);
		for (let n of e) for (let e in n) Object.hasOwn(n, e) && (t[e] = !0);
		return t;
	}
	var Rl = Il("area,br,col,hr,img,wbr"), zl = Il("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"), Bl = Il("rp,rt"), Vl = Ll(Bl, zl), Hl = Ll(Rl, Ll(zl, Il("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")), Ll(Bl, Il("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")), Vl), Ul = Il("background,cite,href,itemtype,longdesc,poster,src,xlink:href"), Wl = Ll(Ul, Il("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"), Il("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext")), Gl = Il("script,style,template"), Kl = /^_(?:blank|self|parent|top)$/i, ql = /(?:^|[\t\n\f\r ])opener(?:$|[\t\n\f\r ])/i, Jl = /(?:^|[\t\n\f\r ])no(?:opener|referrer)(?:$|[\t\n\f\r ])/i, Yl = /[\t\n\f\r ]+/, Xl = class {
		sanitizedSomething = !1;
		buf = [];
		sanitizeChildren(e) {
			let t = e.firstChild, n = !0, r = [];
			for (; t;) if (t.nodeType === Node.ELEMENT_NODE ? n = this.startElement(t) : t.nodeType === Node.TEXT_NODE ? this.chars(t.nodeValue) : this.sanitizedSomething = !0, n && t.firstChild) r.push(t), t = Hc(t);
			else for (; t;) {
				t.nodeType === Node.ELEMENT_NODE && this.endElement(t);
				let e = Vc(t);
				if (e) {
					t = e;
					break;
				}
				t = r.pop();
			}
			return this.buf.join("");
		}
		startElement(e) {
			let t = Uc(e).toLowerCase();
			if (!Object.hasOwn(Hl, t)) return this.sanitizedSomething = !0, !Object.hasOwn(Gl, t);
			this.buf.push("<"), this.buf.push(t);
			let n = !1;
			if (t === "a" || t === "area") {
				let t = e.getAttribute("target");
				t && !Kl.test(t) && (n = !0);
			}
			let r = e.attributes;
			for (let e = 0; e < r.length; e++) {
				let t = r.item(e), i = t.name, a = i.toLowerCase();
				if (!Object.hasOwn(Wl, a)) {
					this.sanitizedSomething = !0;
					continue;
				}
				let o = t.value;
				if (Ul[a] && (o = Fl(o)), a === "rel") {
					let e = this.sanitizeRel(o, n);
					if (n = !1, e === null) continue;
					o = e;
				}
				this.buf.push(" ", i, "=\"", $l(o), "\"");
			}
			return n && this.buf.push(" rel=\"noopener\""), this.buf.push(">"), !0;
		}
		sanitizeRel(e, t) {
			let n = ql.test(e), r = t && !Jl.test(e);
			if (!n && !r) return e;
			n && (this.sanitizedSomething = !0);
			let i = e.split(Yl).filter((e) => e && !ql.test(e));
			return r && i.push("noopener"), i.length === 0 ? null : i.join(" ");
		}
		endElement(e) {
			let t = Uc(e).toLowerCase();
			Object.hasOwn(Hl, t) && !Object.hasOwn(Rl, t) && (this.buf.push("</"), this.buf.push(t), this.buf.push(">"));
		}
		chars(e) {
			this.buf.push($l(e));
		}
	}, Zl = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, Ql = /([^\#-~ |!])/g;
	function $l(e) {
		return e.replace(/&/g, "&amp;").replace(Zl, function(e) {
			let t = e.charCodeAt(0), n = e.charCodeAt(1);
			return "&#" + ((t - 55296) * 1024 + (n - 56320) + 65536) + ";";
		}).replace(Ql, function(e) {
			return "&#" + e.charCodeAt(0) + ";";
		}).replace(/</g, "&lt;").replace(/>/g, "&gt;");
	}
	var eu;
	function tu(e, t) {
		let n = null;
		try {
			eu ||= Al(e);
			let r = t ? String(t) : "";
			n = eu.getInertBodyElement(r);
			let i = 5, a = r;
			do {
				if (i === 0) throw Error("Failed to sanitize html because the input is unstable");
				i--, r = a, a = n.innerHTML, nu(n), n = null, n = eu.getInertBodyElement(r);
			} while (r !== a);
			return El(new Xl().sanitizeChildren(ru(n) || n));
		} finally {
			n && nu(n);
		}
	}
	function nu(e) {
		let t = ru(e) || e;
		for (; t.firstChild;) t.firstChild.remove();
	}
	function ru(e) {
		return "content" in e && iu(e) ? e.content : null;
	}
	function iu(e) {
		return e.nodeType === Node.ELEMENT_NODE && e.nodeName === "TEMPLATE";
	}
	function au(e, t) {
		return e.createText(t);
	}
	function ou(e, t, n) {
		e.setValue(t, n);
	}
	function su(e, t) {
		return e.createComment(Bc(t));
	}
	function cu(e, t, n) {
		return e.createElement(t, n);
	}
	function lu(e, t, n, r, i) {
		e.insertBefore(t, n, r, i);
	}
	function uu(e, t, n) {
		e.appendChild(t, n);
	}
	function du(e, t, n, r, i) {
		r === null ? uu(e, t, n) : lu(e, t, n, r, i);
	}
	function fu(e, t, n, r) {
		e.removeChild(null, t, n, r);
	}
	function pu(e, t, n, r, i, a, o) {
		if (a == null) o?.(a, r || "", i), e.removeAttribute(t, i, n);
		else {
			let s = o == null ? Qn(a) : o(a, r || "", i);
			e.setAttribute(t, i, s, n);
		}
	}
	function mu(e, t, n) {
		e.setAttribute(t, "style", n);
	}
	function hu(e, t, n) {
		n === "" ? e.removeAttribute(t, "class") : e.setAttribute(t, "class", n);
	}
	function gu(e, t, n) {
		let { mergedAttrs: r, classes: i, styles: a } = n;
		r !== null && Ys(e, t, r), i !== null && hu(e, t, i), a !== null && mu(e, t, a);
	}
	function _u(e, t = !0) {
		if (e[0] != ":") return [null, e];
		let n = e.indexOf(":", 1);
		if (n === -1 || n === 1) {
			if (t) throw Error(`Unsupported format "${e}" expecting ":namespace:name"`);
			return [null, e];
		}
		return [e.slice(1, n), e.slice(n + 1)];
	}
	function vu(e, t, n) {
		if (t !== void 0 && n !== void 0 && Su(t, n) !== na.HTML) return e;
		let r = xu();
		return r ? kl(r.sanitize(na.HTML, e) || "") : xl(e, "HTML") ? kl(bl(e)) : tu(al(), Qn(e));
	}
	function yu(e) {
		let t = xu();
		return t ? t.sanitize(na.STYLE, e) || "" : xl(e, "Style") ? bl(e) : Qn(e);
	}
	function bu(e) {
		let t = xu();
		return t ? t.sanitize(na.URL, e) || "" : xl(e, "URL") ? bl(e) : Fl(Qn(e));
	}
	function xu() {
		let e = w();
		return e && e[Ci].sanitizer;
	}
	function Su(e, t) {
		let [n, r] = Cu(e);
		return da(r, t, n);
	}
	function Cu(e) {
		e = e.toLowerCase();
		let t = _u(e, !1);
		if (t[0]) return t;
		let n = bo() === -1 ? null : So(), r = n?.namespace;
		if (e === "#host" && n?.type === 2) {
			let t = ma(n, w());
			if (t.tagName && (e = t.tagName.toLowerCase()), r == null) {
				let e = t.namespaceURI;
				r = e && Cl[e];
			}
		}
		return [r, e];
	}
	function wu(e) {
		return e.ownerDocument;
	}
	function Tu(e, t, n) {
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
	var Eu = "ng-template";
	function Du(e, t, n, r) {
		let i = 0;
		if (r) {
			for (; i < t.length && typeof t[i] == "string"; i += 2) if (t[i] === "class" && Tu(t[i + 1].toLowerCase(), n, 0) !== -1) return !0;
		} else if (Ou(e)) return !1;
		if (i = t.indexOf(1, i), i > -1) {
			let e;
			for (; ++i < t.length && typeof (e = t[i]) == "string";) if (e.toLowerCase() === n) return !0;
		}
		return !1;
	}
	function Ou(e) {
		return e.type === 4 && e.value !== Eu;
	}
	function ku(e, t, n) {
		return t === (e.type === 4 && !n ? Eu : e.value);
	}
	function Au(e, t, n) {
		let r = 4, i = e.attrs, a = i === null ? 0 : Fu(i), o = !1;
		for (let s = 0; s < t.length; s++) {
			let c = t[s];
			if (typeof c == "number") {
				if (!o && !ju(r) && !ju(c)) return !1;
				if (o && ju(c)) continue;
				o = !1, r = c | r & 1;
			} else if (!o) {
				if (r & 4) {
					if (r = 2 | r & 1, c !== "" && !ku(e, c, n) || c === "" && t.length === 1) {
						if (ju(r)) return !1;
						o = !0;
					}
				} else if (r & 8) {
					if (i === null || !Du(e, i, c, n)) {
						if (ju(r)) return !1;
						o = !0;
					}
				} else {
					let l = t[++s], u = Mu(c, i, Ou(e), n);
					if (u === -1) {
						if (ju(r)) return !1;
						o = !0;
						continue;
					}
					if (l !== "") {
						let e;
						if (e = u > a ? "" : i[u + 1].toLowerCase(), r & 2 && l !== e) {
							if (ju(r)) return !1;
							o = !0;
						}
					}
				}
			}
		}
		return ju(r) || o;
	}
	function ju(e) {
		return !(e & 1);
	}
	function Mu(e, t, n, r) {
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
		return Iu(t, e);
	}
	function Nu(e, t, n = !1) {
		for (let r = 0; r < t.length; r++) if (Au(e, t[r], n)) return !0;
		return !1;
	}
	function Pu(e) {
		let t = e.attrs;
		if (t != null) {
			let e = t.indexOf(5);
			if (!(e & 1)) return t[e + 1];
		}
		return null;
	}
	function Fu(e) {
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			if (Xs(n)) return t;
		}
		return e.length;
	}
	function Iu(e, t) {
		let n = e.indexOf(4);
		if (n > -1) for (n++; n < e.length;) {
			let r = e[n];
			if (typeof r == "number") return -1;
			if (r === t) return n;
			n++;
		}
		return -1;
	}
	function Lu(e, t) {
		e: for (let n = 0; n < t.length; n++) {
			let r = t[n];
			if (e.length === r.length) {
				for (let t = 0; t < e.length; t++) if (e[t] !== r[t]) continue e;
				return !0;
			}
		}
		return !1;
	}
	function Ru(e, t) {
		return e ? ":not(" + t.trim() + ")" : t;
	}
	function zu(e) {
		let t = e[0], n = 1, r = 2, i = "", a = !1;
		for (; n < e.length;) {
			let o = e[n];
			if (typeof o == "string") {
				if (r & 2) {
					let t = e[++n];
					i += "[" + o + (t.length > 0 ? "=\"" + t + "\"" : "") + "]";
				} else r & 8 ? i += "." + o : r & 4 && (i += " " + o);
			} else i !== "" && !ju(o) && (t += Ru(a, i), i = ""), r = o, a ||= !ju(r);
			n++;
		}
		return i !== "" && (t += Ru(a, i)), t;
	}
	function Bu(e) {
		return e.map(zu).join(",");
	}
	function Vu(e) {
		let t = [], n = [], r = 1, i = 2;
		for (; r < e.length;) {
			let a = e[r];
			if (typeof a == "string") i === 2 ? a !== "" && t.push(a, e[++r]) : i === 8 && n.push(a);
			else {
				if (!ju(i)) break;
				i = a;
			}
			r++;
		}
		return n.length && t.push(1, ...n), t;
	}
	var Hu = {}, Uu = (function(e) {
		return e[e.Important = 1] = "Important", e[e.DashCase = 2] = "DashCase", e;
	})(Uu || {}), Wu;
	function Gu(e, t) {
		return Wu(e, t);
	}
	function Ku(e) {
		if (!e) return 0;
		let t = e.toLowerCase().indexOf("ms") > -1 ? 1 : 1e3;
		return parseFloat(e) * t;
	}
	function qu(e, t) {
		return e.getPropertyValue(t).split(",").map((e) => e.trim());
	}
	function Ju(e) {
		let t = qu(e, "transition-property"), n = qu(e, "transition-duration"), r = qu(e, "transition-delay"), i = {
			propertyName: "",
			duration: 0,
			animationName: void 0
		};
		for (let e = 0; e < t.length; e++) {
			let a = Ku(r[e]) + Ku(n[e]);
			a > i.duration && (i.propertyName = t[e], i.duration = a);
		}
		return i;
	}
	function Yu(e) {
		let t = qu(e, "animation-name"), n = qu(e, "animation-delay"), r = qu(e, "animation-duration"), i = qu(e, "animation-iteration-count"), a = {
			animationName: "",
			propertyName: void 0,
			duration: 0
		};
		for (let e = 0; e < t.length; e++) {
			let o = Ku(n[e]) + Ku(r[e]), s = i[e];
			o > a.duration && s !== "infinite" && (a.animationName = t[e], a.duration = o);
		}
		return a;
	}
	function Xu(e, t) {
		return e !== void 0 && e.duration > t.duration;
	}
	function Zu(e) {
		return (e.animationName != null || e.propertyName != null) && e.duration > 0;
	}
	function Qu(e) {
		let t = e.effect?.getTiming();
		if (t === void 0) return;
		let n = typeof t.duration == "number" ? t.duration : 0, r = (t.delay ?? 0) + n, i = e.playbackRate;
		return i !== void 0 && i !== 0 && i !== 1 && (r /= Math.abs(i)), r;
	}
	function $u(e, t) {
		let n = getComputedStyle(e), r = Yu(n), i = Ju(n), a = r.duration > i.duration ? r : i;
		Xu(t.get(e), a) || Zu(a) && t.set(e, a);
	}
	function ed(e, t, n) {
		if (!n) return;
		let r = e.getAnimations();
		return r.length === 0 ? $u(e, t) : td(e, t, r);
	}
	function td(e, t, n) {
		let r = {
			animationName: void 0,
			propertyName: void 0,
			duration: 0
		};
		for (let e of n) {
			if (e.effect?.getTiming()?.iterations === 1 / 0) continue;
			let t = Qu(e) ?? 0, n, i;
			e.animationName ? i = e.animationName : n = e.transitionProperty, t >= r.duration && (r = {
				animationName: i,
				propertyName: n,
				duration: t
			});
		}
		Xu(t.get(e), r) || Zu(r) && t.set(e, r);
	}
	var nd = /* @__PURE__ */ new Set(), rd = new Bn("", { factory: () => !1 }), id = !1, ad = 1, od = typeof document < "u" && typeof document?.documentElement?.getAnimations == "function";
	function sd(e) {
		return e[Si].get(rd, id);
	}
	function cd(e, t, n) {
		let r = ud.get(e);
		if (r) {
			for (let e of t) r.classList.push(e);
			for (let e of n) r.cleanupFns.push(e);
		} else ud.set(e, {
			classList: t,
			cleanupFns: n
		});
	}
	function ld(e) {
		let t = ud.get(e);
		if (t) {
			for (let e of t.cleanupFns) e();
			ud.delete(e);
		}
		dd.delete(e);
	}
	var ud = /* @__PURE__ */ new WeakMap(), dd = /* @__PURE__ */ new WeakMap(), fd = /* @__PURE__ */ new WeakMap();
	function pd(e) {
		return e ? e[Di] ?? e : null;
	}
	var md = /* @__PURE__ */ new WeakSet();
	function hd(e, t) {
		let n = fd.get(e);
		if (n && n.length > 0) {
			let e = n.findIndex((e) => e.el === t);
			e > -1 && n.splice(e, 1);
		}
		n?.length === 0 && fd.delete(e);
	}
	function gd(e, t, n) {
		let r = fd.get(e);
		if (!r || r.length === 0) return;
		let i = t.parentNode, a = t.previousSibling, o = pd(n);
		for (let e = r.length - 1; e >= 0; e--) {
			let { el: n, declarationView: s } = r[e], c = n.parentNode;
			n === t ? (r.splice(e, 1), md.add(n), n.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: !0 } }))) : (a && n === a || c && i && c !== i && (o === null || s === null || o === s)) && (r.splice(e, 1), n.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: !0 } })), n.parentNode?.removeChild(n));
		}
		r.length === 0 && fd.delete(e);
	}
	function _d(e, t, n) {
		let r = pd(n), i = fd.get(e);
		i ? i.some((e) => e.el === t) || i.push({
			el: t,
			declarationView: r
		}) : fd.set(e, [{
			el: t,
			declarationView: r
		}]);
	}
	function vd(e) {
		let t = e[zi] ??= {};
		return t.enter ??= /* @__PURE__ */ new Map();
	}
	function yd(e) {
		let t = e[zi] ??= {};
		return t.leave ??= /* @__PURE__ */ new Map();
	}
	function bd(e) {
		let t = typeof e == "function" ? e() : e;
		for (; typeof t == "function";) t = t();
		let n = Array.isArray(t) ? t : null;
		return typeof t == "string" && (n = t.trim().split(/\s+/).filter((e) => e)), n;
	}
	function xd(e, t, n) {
		for (let r of n) e.removeClass(t, r);
	}
	function Sd(e, t, n) {
		for (let r of n) e.addClass(t, r);
	}
	function Cd(e, t) {
		if (!od) return;
		let n = ud.get(e);
		n && n.classList.length > 0 && wd(e, n.classList) && xd(t, e, n.classList), ld(e);
	}
	function wd(e, t) {
		for (let n of t) if (e.classList.contains(n)) return !0;
		return !1;
	}
	function Td(e) {
		return e.composedPath ? e.composedPath()[0] : e.target;
	}
	function Ed(e, t) {
		let n = dd.get(t);
		if (n === void 0) return !0;
		if (t !== Td(e)) return !1;
		let r = e.animation;
		if (r) {
			let e = Qu(r);
			if (e !== void 0 && e + ad < n.duration) return !1;
		}
		return n.animationName === void 0 ? n.propertyName === void 0 ? !1 : n.propertyName === "all" || e.propertyName === n.propertyName : e.animationName === n.animationName;
	}
	function Dd(e, t, n) {
		let r = e.get(t.index) ?? { animateFns: [] };
		r.animateFns.push(n), e.set(t.index, r);
	}
	function Od(e, t) {
		if (e) for (let t of e) t();
		for (let e of t) e();
	}
	function kd(e, t) {
		let n = yd(e).get(t.index);
		n && (n.resolvers = void 0);
	}
	var Ad = (function(e) {
		return e[e.CHANGE_DETECTION = 0] = "CHANGE_DETECTION", e[e.AFTER_NEXT_RENDER = 1] = "AFTER_NEXT_RENDER", e;
	})(Ad || {}), jd = new Bn(""), Md = /* @__PURE__ */ new Set();
	function Nd(e) {
		Md.has(e) || (Md.add(e), performance?.mark?.("mark_feature_usage", { detail: { feature: e } }));
	}
	var Pd = (() => {
		class e {
			impl = null;
			execute() {
				this.impl?.execute();
			}
			static ɵprov = Mn({
				token: e,
				providedIn: "root",
				factory: () => new e()
			});
		}
		return e;
	})(), Fd = [
		0,
		1,
		2,
		3
	], Id = (() => {
		class e {
			ngZone = b(Uo);
			scheduler = b(gs);
			errorHandler = b(ts, { optional: !0 });
			sequences = /* @__PURE__ */ new Set();
			deferredRegistrations = /* @__PURE__ */ new Set();
			executing = !1;
			constructor() {
				b(jd, { optional: !0 });
			}
			execute() {
				let e = this.sequences.size > 0;
				e && Is(Cs.AfterRenderHooksStart), this.executing = !0;
				for (let e of Fd) for (let t of this.sequences) if (!t.erroredOrDestroyed && t.hooks[e]) try {
					t.pipelinedValue = this.ngZone.runOutsideAngular(() => this.maybeTrace(() => {
						let n = t.hooks[e];
						return n(t.pipelinedValue);
					}, t.snapshot));
				} catch (e) {
					t.erroredOrDestroyed = !0, this.errorHandler?.handleError(e);
				}
				this.executing = !1;
				for (let e of this.sequences) e.afterRun(), e.once && (this.sequences.delete(e), e.destroy());
				for (let e of this.deferredRegistrations) this.sequences.add(e);
				this.deferredRegistrations.size > 0 && this.scheduler.notify(7), this.deferredRegistrations.clear(), e && Is(Cs.AfterRenderHooksEnd);
			}
			register(e) {
				let { view: t } = e;
				t === void 0 ? this.addSequence(e) : ((t[Ri] ??= []).push(e), Da(t), t[S] |= 4096);
			}
			addSequence(e) {
				this.executing ? this.deferredRegistrations.add(e) : this.sequences.add(e), this.scheduler.notify(7);
			}
			unregister(e) {
				this.executing && this.sequences.has(e) ? (e.erroredOrDestroyed = !0, e.pipelinedValue = void 0, e.once = !0) : (this.sequences.delete(e), this.deferredRegistrations.delete(e));
			}
			maybeTrace(e, t) {
				return t ? t.run(Ad.AFTER_NEXT_RENDER, e) : e();
			}
			static ɵprov = Mn({
				token: e,
				providedIn: "root",
				factory: () => new e()
			});
		}
		return e;
	})(), Ld = class {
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
			let e = this.view?.[Ri];
			e && (this.view[Ri] = e.filter((e) => e !== this));
		}
	};
	function Rd(e, t) {
		let n = t?.injector ?? b(jo);
		return Nd("NgAfterNextRender"), Bd(e, n, t, !0);
	}
	function zd(e) {
		return e instanceof Function ? [
			void 0,
			void 0,
			e,
			void 0
		] : [
			e.earlyRead,
			e.write,
			e.mixedReadWrite,
			e.read
		];
	}
	function Bd(e, t, n, r) {
		let i = t.get(Pd);
		i.impl ??= t.get(Id);
		let a = t.get(jd, null, { optional: !0 }), o = n?.manualCleanup === !0 ? null : t.get(No), s = t.get(ms, null, { optional: !0 }), c = new Ld(i.impl, zd(e), s?.view, r, o, a?.snapshot(null));
		return i.impl.register(c), c;
	}
	var Vd = new Bn("", { factory: () => {
		let e = b(ti), t = /* @__PURE__ */ new Set();
		return e.onDestroy(() => t.clear()), {
			queue: t,
			isScheduled: !1,
			scheduler: null,
			injector: e
		};
	} });
	function Hd(e, t, n, r) {
		if (Array.isArray(n)) for (let t of n) e.queue.add(t), r?.detachedLeaveAnimationFns?.push(t);
		else e.queue.add(n), r?.detachedLeaveAnimationFns?.push(n);
		e.scheduler && e.scheduler(t);
	}
	function Ud(e, t) {
		if (Array.isArray(t)) for (let n of t) e.queue.delete(n);
		else e.queue.delete(t);
	}
	function Wd(e, t) {
		let n = e.get(Vd);
		if (t.detachedLeaveAnimationFns) {
			for (let e of t.detachedLeaveAnimationFns) n.queue.delete(e);
			t.detachedLeaveAnimationFns = void 0;
		}
	}
	function Gd(e) {
		let t = e.get(Vd);
		t.isScheduled ||= (Rd(() => {
			t.isScheduled = !1;
			for (let e of t.queue) e();
			t.queue.clear();
		}, { injector: t.injector }), !0);
	}
	function Kd(e) {
		let t = e.get(Vd);
		t.scheduler = Gd, t.scheduler(e);
	}
	function qd(e, t) {
		let n = e.get(Vd);
		for (let [r, i] of t) Hd(n, e, i.animateFns);
	}
	var Jd = null, Yd = null;
	function Xd(e, t, n, r) {
		Jd?.maybeQueueEnterAnimation(e, t, n, r);
	}
	function Zd(e, t, n, r) {
		Jd === null ? r(!1) : Jd.runLeaveAnimationsWithCallback(e, t, n, r);
	}
	function Qd(e, t, n) {
		Jd?.cancelLeavingNodes(e, t, n);
	}
	function $d(e, t, n) {
		Jd?.trackLeavingNodes(e, t, n);
	}
	function ef(e) {
		return Jd !== null && Jd.reusedNodes.has(e);
	}
	function tf(e) {
		Jd?.reusedNodes.delete(e);
	}
	function nf(e) {
		Yd?.initViewDetachAnimations(e);
	}
	function rf(e) {
		Yd?.clearViewDetachAnimations(e);
	}
	function af() {
		Jd ??= {
			maybeQueueEnterAnimation: sf,
			runLeaveAnimationsWithCallback: cf,
			cancelLeavingNodes: gd,
			trackLeavingNodes: _d,
			reusedNodes: md
		};
	}
	function of() {
		Yd ??= {
			initViewDetachAnimations: _f,
			clearViewDetachAnimations: yf
		};
	}
	function sf(e, t, n, r) {
		let i = e?.[zi]?.enter;
		t !== null && i && i.has(n.index) && qd(r, i);
	}
	function cf(e, t, n, r) {
		let i;
		try {
			i = n.get(Vd);
		} catch {
			return hf(e, t), r(!1);
		}
		let a = e ? e[zi] ??= {} : void 0;
		a?.enter?.has(t.index) && Ud(i, a.enter.get(t.index).animateFns);
		let o = lf(e, t, a);
		if (o.size === 0 && !(e && df(e, t))) return r(!1);
		e && nd.add(e[Mi]), Hd(i, n, () => uf(e, t, a, o, r), a);
	}
	function lf(e, t, n) {
		let r = /* @__PURE__ */ new Map(), i = n?.leave;
		if (i && i.has(t.index) && r.set(t.index, i.get(t.index)), e && i) for (let [n, a] of i) {
			if (r.has(n)) continue;
			let i = e[x].data[n].parent;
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
	function uf(e, t, n, r, i) {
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
		if (e && pf(e, t, a), a.length > 0) {
			let r = n || e?.[zi];
			if (r) {
				let n = r.running;
				n && a.push(n), r.running = Promise.allSettled(a), gf(e, t, r.running, i);
			} else Promise.allSettled(a).then(() => {
				e && nd.delete(e[Mi]), hf(e, t), i(!0);
			});
		} else e && nd.delete(e[Mi]), hf(e, t), i(!1);
	}
	function df(e, t) {
		if (t.type & 12) {
			let n = e[t.index];
			if (Yi(n)) for (let e = qi; e < n.length; e++) {
				let t = n[e];
				if (t[x].type === 2 && ff(t)) return !0;
			}
		}
		let n = t.child;
		for (; n;) {
			if (df(e, n)) return !0;
			n = n.next;
		}
		return !1;
	}
	function ff(e) {
		let t = e[zi];
		if (t?.leave && t.leave.size > 0) return !0;
		let n = e[x].firstChild;
		for (; n;) {
			if (df(e, n)) return !0;
			n = n.next;
		}
		return !1;
	}
	function pf(e, t, n) {
		if (t.type & 12) {
			let r = e[t.index];
			if (Yi(r)) for (let e = qi; e < r.length; e++) {
				let t = r[e];
				t[x].type === 2 && mf(t, n);
			}
		}
		let r = t.child;
		for (; r;) pf(e, r, n), r = r.next;
	}
	function mf(e, t) {
		let n = e[zi];
		if (n && n.leave) for (let e of n.leave.values()) for (let n of e.animateFns) {
			let { promise: e } = n();
			t.push(e);
		}
		let r = e[x].firstChild;
		for (; r;) pf(e, r, t), r = r.next;
	}
	function hf(e, t) {
		if (e) {
			let n = e[t.index];
			n != null && hd(t, fa(n));
		}
	}
	function gf(e, t, n, r) {
		n.then(() => {
			e[zi]?.running === n && (e[zi].running = void 0, nd.delete(e[Mi])), hf(e, t), r(!0);
		});
	}
	function _f(e) {
		let t = e[zi] ??= {};
		t.detachedLeaveAnimationFns = [];
		let n = e[x].firstChild;
		for (; n;) vf(e, n), n = n.next;
	}
	function vf(e, t) {
		if (t.type & 12) {
			let n = e[t.index];
			if (Yi(n)) for (let e = qi; e < n.length; e++) {
				let t = n[e];
				t[x].type === 2 && _f(t);
			}
		}
		let n = t.child;
		for (; n;) vf(e, n), n = n.next;
	}
	function yf(e) {
		let t = e[zi];
		if (t && t.detachedLeaveAnimationFns && t.detachedLeaveAnimationFns.length > 0) {
			let n = e[Si];
			Wd(n, t), nd.delete(e[Mi]), t.detachedLeaveAnimationFns = void 0;
		} else t && (t.detachedLeaveAnimationFns = void 0);
		let n = e[x].firstChild;
		for (; n;) bf(e, n), n = n.next;
	}
	function bf(e, t) {
		if (t.type & 12) {
			let n = e[t.index];
			if (Yi(n)) for (let e = qi; e < n.length; e++) {
				let t = n[e];
				t[x].type === 2 && yf(t);
			}
		}
		let n = t.child;
		for (; n;) bf(e, n), n = n.next;
	}
	function xf(e, t, n, r, i, a, o, s) {
		if (i != null) {
			let c, l = !1;
			Yi(i) ? c = i : Ji(i) && (l = !0, i = i[hi]);
			let u = fa(i);
			e === 0 && r !== null ? (Xd(s, r, a, n), o == null ? uu(t, r, u) : lu(t, r, u, o || null, !0)) : e === 1 && r !== null ? (lu(t, r, u, o || null, !0), Qd(a, u, s), ef(u) || Xd(s, r, a, n)) : e === 2 ? (s?.[zi]?.leave?.has(a.index) && $d(a, u, s), tf(u), Zd(s, a, n, (e) => {
				ef(u) ? tf(u) : fu(t, u, l, e);
			})) : e === 3 && (tf(u), Zd(s, a, n, () => {
				t.destroyNode(u);
			})), c != null && Kf(t, e, n, c, a, r, o);
		}
	}
	function Sf(e, t) {
		wf(e, t), t[hi] = null, t[vi] = null;
	}
	function Cf(e, t, n, r, i, a) {
		r[hi] = i, r[vi] = t, Hf(e, r, n, 1, i, a);
	}
	function wf(e, t) {
		t[Ci].changeDetectionScheduler?.notify(9), Hf(e, t, t[wi], 2, null, null);
	}
	function Tf(e) {
		let t = e[Ti];
		if (!t) return Of(e[x], e);
		for (; t;) {
			let n = null;
			if (Ji(t)) n = t[Ti];
			else {
				let e = t[qi];
				e && (n = e);
			}
			if (!n) {
				for (; t && !t[_i] && t !== e;) Ji(t) && Of(t[x], t), t = t[gi];
				t === null && (t = e), Ji(t) && Of(t[x], t), n = t && t[_i];
			}
			t = n;
		}
	}
	function Ef(e, t) {
		let n = e[Ki], r = n.indexOf(t);
		n.splice(r, 1);
	}
	function Df(e, t) {
		if (ta(t)) return;
		let n = t[wi];
		n.destroyNode && Hf(e, t, n, 3, null, null), Tf(t);
	}
	function Of(e, t) {
		if (ta(t)) return;
		let n = g(null);
		try {
			t[S] &= -129, t[S] |= 256, t[Li] && de(t[Li]), Af(e, t), kf(e, t), t[x].type === 1 && t[wi].destroy();
			let n = t[ki];
			if (n !== null && Yi(t[gi])) {
				n !== t[gi] && Ef(n, t);
				let r = t[ji];
				r !== null && r.detachView(e);
			}
			Zc(t);
		} finally {
			g(n);
		}
	}
	function kf(e, t) {
		let n = e.cleanup, r = t[bi];
		if (n !== null) for (let e = 0; e < n.length - 1; e += 2) if (typeof n[e] == "string") {
			let t = n[e + 3];
			t >= 0 ? r[t]() : r[-t].unsubscribe(), e += 2;
		} else {
			let t = r[n[e + 1]];
			n[e].call(t);
		}
		r !== null && (t[bi] = null);
		let i = t[Pi];
		if (i !== null) {
			t[Pi] = null;
			for (let e = 0; e < i.length; e++) {
				let t = i[e];
				t();
			}
		}
		let a = t[Ii];
		if (a !== null) {
			t[Ii] = null;
			for (let e of a) e.destroy();
		}
	}
	function Af(e, t) {
		let n;
		if (e != null && (n = e.destroyHooks) != null) for (let e = 0; e < n.length; e += 2) {
			let r = t[n[e]];
			if (!(r instanceof Ks)) {
				let t = n[e + 1];
				if (Array.isArray(t)) for (let e = 0; e < t.length; e += 2) {
					let n = r[t[e]], i = t[e + 1];
					Is(Cs.LifecycleHookStart, n, i);
					try {
						i.call(n);
					} finally {
						Is(Cs.LifecycleHookEnd, n, i);
					}
				}
				else {
					Is(Cs.LifecycleHookStart, r, t);
					try {
						t.call(r);
					} finally {
						Is(Cs.LifecycleHookEnd, r, t);
					}
				}
			}
		}
	}
	function jf(e, t, n) {
		if (t === null) throw new Sn(510, !1);
		return Mf(e, t.parent, n);
	}
	function Mf(e, t, n) {
		let r = t;
		for (; r !== null && r.type & 168;) t = r, r = t.parent;
		if (r === null) return n[hi];
		if (Zi(r)) {
			let { encapsulation: t } = e.data[r.directiveStart + r.componentOffset];
			if (t === vl.None || t === vl.Emulated) return null;
		}
		return ma(r, n);
	}
	function Nf(e, t, n) {
		return Ff(e, t, n);
	}
	function Pf(e, t, n) {
		return e.type & 40 ? ma(e, n) : null;
	}
	var Ff = Pf, If;
	function Lf(e, t, n, r) {
		let i = jf(e, r, t), a = t[wi], o = Nf(r.parent || t[vi], r, t);
		if (i != null) {
			if (Array.isArray(n)) for (let e = 0; e < n.length; e++) du(a, i, n[e], o, !1);
			else du(a, i, n, o, !1);
		}
		If !== void 0 && If(a, r, t, n, i);
	}
	function Rf(e, t) {
		if (t !== null) {
			let n = t.type;
			if (n & 3) return ma(t, e);
			if (n & 4) return Bf(-1, e[t.index]);
			if (n & 8) {
				let n = t.child;
				if (n !== null) return Rf(e, n);
				{
					let n = e[t.index];
					return Yi(n) ? Bf(-1, n) : fa(n);
				}
			}
			if (n & 128) return Rf(e, t.next);
			if (n & 32) return Gu(t, e)() || fa(e[t.index]);
			{
				let n = zf(e, t);
				return n === null ? Rf(e, t.next) : Array.isArray(n) ? n[0] : Rf(Aa(e[Oi]), n);
			}
		}
		return null;
	}
	function zf(e, t) {
		if (t !== null) {
			let n = e[Oi][vi], r = t.projection;
			return n.projection[r];
		}
		return null;
	}
	function Bf(e, t) {
		let n = qi + e + 1;
		if (n < t.length) {
			let e = t[n], r = e[x].firstChild;
			if (r !== null) return Rf(e, r);
		}
		return t[Wi];
	}
	function Vf(e, t, n, r, i, a, o) {
		for (; n != null;) {
			let s = r[Si];
			if (n.type === 128) {
				n = n.next;
				continue;
			}
			let c = r[n.index], l = n.type;
			if (o && t === 0 && (c && $c(fa(c), r), n.flags |= 2), !fl(n)) {
				if (l & 8) Vf(e, t, n.child, r, i, a, !1), xf(t, e, s, i, c, n, a, r);
				else if (l & 32) {
					let o = Gu(n, r), l;
					for (; l = o();) xf(t, e, s, i, l, n, a, r);
					xf(t, e, s, i, c, n, a, r);
				} else l & 16 ? Gf(e, t, r, n, i, a) : xf(t, e, s, i, c, n, a, r);
			}
			n = o ? n.projectionNext : n.next;
		}
	}
	function Hf(e, t, n, r, i, a) {
		e.type === 3 ? Uf(n, r, t, i, a) : Vf(n, r, e.firstChild, t, i, a, !1);
	}
	function Uf(e, t, n, r, i) {
		let a = n[x].firstChild, o = a.next, s = fa(n[a.index]), c = fa(n[o.index]), l = o.index + 1, u = n[l];
		if (t === 1 || t === 0) r !== null && (u && u.hasChildNodes() ? lu(e, r, u, i, !0) : (lu(e, r, s, i, !0), lu(e, r, c, i, !0)));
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
	function Wf(e, t, n) {
		let r = t[wi];
		Gf(r, 0, t, n, jf(e, n, t), Nf(n.parent || t[vi], n, t));
	}
	function Gf(e, t, n, r, i, a) {
		let o = n[Oi], s = o[vi].projection[r.projection];
		if (Array.isArray(s)) for (let o = 0; o < s.length; o++) {
			let c = s[o];
			xf(t, e, n[Si], i, c, r, a, n);
		}
		else {
			let n = s, c = o[gi];
			Gc(r) && (n.flags |= 128), Vf(e, t, n, c, i, a, !0);
		}
	}
	function Kf(e, t, n, r, i, a, o) {
		let s = r[Wi];
		if (s !== fa(r) && xf(t, e, n, a, s, i, o), !(r[S] & 4)) for (let n = qi; n < r.length; n++) {
			let i = r[n];
			Hf(i[x], i, e, t, a, s);
		}
	}
	function qf(e, t, n, r, i) {
		if (t) i ? e.addClass(n, r) : e.removeClass(n, r);
		else {
			let t = r.indexOf("-") === -1 ? void 0 : Uu.DashCase;
			i == null ? e.removeStyle(n, r, t) : (typeof i == "string" && i.endsWith("!important") && (i = i.slice(0, -10), t |= Uu.Important), e.setStyle(n, r, i, t));
		}
	}
	function Jf(e, t, n, r, i, a, o, s, c, l, u) {
		let d = Vi + r, f = d + i, p = Yf(d, f), m = typeof l == "function" ? l() : l;
		return p[x] = {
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
	function Yf(e, t) {
		let n = [];
		for (let r = 0; r < t; r++) n.push(r < e ? null : Hu);
		return n;
	}
	function Xf(e) {
		let t = e.tView;
		return t === null || t.incompleteFirstPass ? e.tView = Jf(1, null, e.template, e.decls, e.vars, e.directiveDefs, e.pipeDefs, e.viewQuery, e.schemas, e.consts, e.id) : t;
	}
	function Zf(e, t, n, r, i, a, o, s, c, l, u) {
		let d = t.blueprint.slice();
		return d[hi] = i, d[S] = r | 1228, (l !== null || e && e[S] & 2048) && (d[S] |= 2048), Sa(d), d[gi] = d[Di] = e, d[xi] = n, d[Ci] = o || e && e[Ci], d[wi] = s || e && e[wi], d[Si] = c || e && e[Si] || null, d[vi] = a, d[Mi] = Yc(), d[yi] = u, d[Ni] = l, d[Oi] = t.type == 2 ? e[Oi] : d, d;
	}
	function Qf(e, t, n) {
		let r = ma(t, e), i = Xf(n), a = e[Ci].rendererFactory, o = tp(e, Zf(e, i, null, $f(n), r, t, null, a.createRenderer(r, n), null, null, null));
		return e[t.index] = o;
	}
	function $f(e) {
		let t = 16;
		return e.onPush && (t = 64), t;
	}
	function ep(e, t, n, r) {
		if (n === 0) return -1;
		let i = t.length;
		for (let i = 0; i < n; i++) t.push(r), e.blueprint.push(r), e.data.push(null);
		return i;
	}
	function tp(e, t) {
		return e[Ti] ? e[Ei][_i] = t : e[Ti] = t, e[Ei] = t, t;
	}
	function O(e = 1) {
		np(Ha(), w(), bo() + e, !1);
	}
	function np(e, t, n, r) {
		if (!r) {
			if ((t[S] & 3) == 3) {
				let r = e.preOrderCheckHooks;
				r !== null && zs(t, r, n);
			} else {
				let r = e.preOrderHooks;
				r !== null && Bs(t, r, 0, n);
			}
		}
		xo(n);
	}
	var rp = (function(e) {
		return e[e.None = 0] = "None", e[e.SignalBased = 1] = "SignalBased", e[e.HasDecoratorInputTransform = 2] = "HasDecoratorInputTransform", e;
	})(rp || {});
	function ip(e, t, n, r) {
		let i = g(null);
		try {
			let [i, a, o] = e.inputs[n], s = null;
			(a & rp.SignalBased) !== 0 && (s = t[i][h]), s !== null && s.transformFn !== void 0 ? r = s.transformFn(r) : o !== null && (r = o.call(t, r)), e.setInput === null ? Ts(t, s, i, r) : e.setInput(t, s, r, n, i);
		} finally {
			g(i);
		}
	}
	function ap(e, t, n, r, i) {
		let a = bo(), o = r & 2;
		try {
			xo(-1), o && t.length > Vi && np(e, t, Vi, !1), Is(o ? Cs.TemplateUpdateStart : Cs.TemplateCreateStart, i, n), n(r, i);
		} finally {
			xo(a), Is(o ? Cs.TemplateUpdateEnd : Cs.TemplateCreateEnd, i, n);
		}
	}
	function op(e, t, n) {
		mp(e, t, n), (n.flags & 64) == 64 && hp(e, t, n);
	}
	function sp(e, t, n = ma) {
		let r = t.localNames;
		if (r !== null) {
			let i = t.index + 1;
			for (let a = 0; a < r.length; a += 2) {
				let o = r[a + 1], s = o === -1 ? n(t, e) : e[o];
				e[i++] = s;
			}
		}
	}
	function cp(e, t, n, r) {
		let i = r.get(ll, cl) || n === vl.ShadowDom || n === vl.ExperimentalIsolatedShadowDom;
		return e.selectRootElement(t, i);
	}
	function lp(e) {
		return e === "class" ? "className" : e === "for" ? "htmlFor" : e === "formaction" ? "formAction" : e === "innerHtml" ? "innerHTML" : e === "readonly" ? "readOnly" : e === "tabindex" ? "tabIndex" : e;
	}
	function up(e, t, n, r, i, a) {
		let o = t[x];
		Cp(e, o, t, n, r) ? Zi(e) && pp(t, e.index) : (e.type & 3 && (n = lp(n)), dp(e, t, n, r, i, a));
	}
	function dp(e, t, n, r, i, a) {
		if (e.type & 3) {
			let o = ma(e, t);
			r = a == null ? r : a(r, e.value || "", n), r = fp(n, o, r), i.setProperty(o, n, r);
		} else e.type & 12;
	}
	function fp(e, t, n, r = !1) {
		return e === "src" && (t.tagName === "IMG" || t.tagName === "VIDEO") ? n == null ? r ? n : "" : bl(n) : n;
	}
	function pp(e, t) {
		let n = _a(t, e);
		n[S] & 16 || (n[S] |= 64);
	}
	function mp(e, t, n) {
		let r = n.directiveStart, i = n.directiveEnd;
		Zi(n) && Qf(t, n, e.data[r + n.componentOffset]), e.firstCreatePass || dc(n, t);
		let a = n.initialInputs;
		for (let o = r; o < i; o++) {
			let i = e.data[o], s = Sc(t, e, o, n);
			if ($c(s, t), a !== null && yp(t, o - r, s, i, n, a), $i(i)) {
				let r = _a(n.index, t);
				r[xi] = Sc(t, e, o, n);
			}
		}
	}
	function hp(e, t, n) {
		let r = n.directiveStart, i = n.directiveEnd, a = n.index, o = ao();
		try {
			xo(a);
			for (let n = r; n < i; n++) {
				let r = e.data[n], i = t[n];
				oo(n), (r.hostBindings !== null || r.hostVars !== 0 || r.hostAttrs !== null) && gp(r, i);
			}
		} finally {
			xo(-1), oo(o);
		}
	}
	function gp(e, t) {
		e.hostBindings !== null && e.hostBindings(1, t);
	}
	function _p(e, t) {
		let n = e.directiveRegistry, r = null;
		if (n) for (let e = 0; e < n.length; e++) {
			let i = n[e];
			Nu(t, i.selectors, !1) && (r ??= [], $i(i) ? r.unshift(i) : r.push(i));
		}
		return r;
	}
	function vp(e, t, n, r, i, a) {
		let o = ma(e, t);
		r = fp(n, o, r, !0), pu(t[wi], o, a, e.value, n, r, i);
	}
	function yp(e, t, n, r, i, a) {
		let o = a[t];
		if (o !== null) for (let e = 0; e < o.length; e += 2) {
			let t = o[e], i = o[e + 1];
			ip(r, n, t, i);
		}
	}
	function bp(e, t, n, r, i) {
		let a = Vi + n, o = t[x], s = i(o, t, e, r, n);
		t[a] = s, Ka(e, !0);
		let c = e.type === 2;
		return c ? (gu(t[wi], s, e), (Fa() === 0 || Qi(e)) && $c(s, t), Ia()) : $c(s, t), !Eo() || c && fl(e) || Lf(o, t, s, e), e;
	}
	function xp(e) {
		let t = e;
		return qa() ? Ja() : (t = t.parent, Ka(t, !1)), t;
	}
	function Sp(e, t) {
		let n = e[Si];
		if (!n) return;
		let r;
		try {
			r = n.get(as, null);
		} catch {
			r = null;
		}
		r?.(t);
	}
	function Cp(e, t, n, r, i) {
		let a = e.inputs?.[r], o = e.hostDirectiveInputs?.[r], s = !1;
		if (o) for (let e = 0; e < o.length; e += 2) {
			let r = o[e], a = o[e + 1], c = t.data[r];
			ip(c, n[r], a, i), s = !0;
		}
		if (a) for (let e of a) {
			let a = n[e], o = t.data[e];
			ip(o, a, r, i), s = !0;
		}
		return s;
	}
	function wp(e, t) {
		let n = _a(t, e), r = n[x];
		Tp(r, n);
		let i = n[hi];
		i !== null && n[yi] === null && (n[yi] = ml(i, n[Si])), Is(Cs.ComponentStart);
		try {
			Ep(r, n, n[xi]);
		} finally {
			Is(Cs.ComponentEnd, n[xi]);
		}
	}
	function Tp(e, t) {
		for (let n = t.length; n < e.blueprint.length; n++) t.push(e.blueprint[n]);
	}
	function Ep(e, t, n) {
		po(t);
		try {
			let r = e.viewQuery;
			r !== null && gl(1, r, n);
			let i = e.template;
			i !== null && ap(e, t, i, 1, n), e.firstCreatePass &&= !1, t[ji]?.finishViewCreation(e), e.staticContentQueries && hl(e, t), e.staticViewQueries && gl(2, e.viewQuery, n);
			let a = e.components;
			a !== null && Dp(t, a);
		} catch (t) {
			throw e.firstCreatePass &&= (e.incompleteFirstPass = !0, !1), t;
		} finally {
			t[S] &= -5, vo();
		}
	}
	function Dp(e, t) {
		for (let n = 0; n < t.length; n++) wp(e, t[n]);
	}
	function Op(e, t, n, r) {
		let i = g(null);
		try {
			let i = t.tView, a = Zf(e, i, n, 16, null, t, null, null, r?.injector ?? null, r?.embeddedViewInjector ?? null, r?.dehydratedView ?? null);
			a[ki] = e[t.index];
			let o = e[ji];
			return o !== null && (a[ji] = o.createEmbeddedView(i)), Ep(i, a, n), a;
		} finally {
			g(i);
		}
	}
	function kp(e, t) {
		return !t || t.firstChild === null || Gc(e);
	}
	function Ap(e, t, n, r, i = !1) {
		if (e.type === 3) {
			let n = e.firstChild, i = n.next, a = fa(t[n.index]), o = fa(t[i.index]), s = a;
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
				if (Yi(a)) {
					let e = a[Wi];
					e !== a[hi] && r.push(fa(a)), a[S] & 4 || jp(a, r), r.push(e);
				} else r.push(fa(a));
			}
			let o = n.type;
			if (o & 8) Ap(e, t, n.child, r);
			else if (o & 32) {
				let e = Gu(n, t), i;
				for (; i = e();) r.push(i);
			} else if (o & 16) {
				let e = zf(t, n);
				if (Array.isArray(e)) r.push(...e);
				else {
					let n = Aa(t[Oi]);
					Ap(n[x], n, e, r, !0);
				}
			}
			n = i ? n.projectionNext : n.next;
		}
		return r;
	}
	function jp(e, t) {
		for (let n = qi; n < e.length; n++) {
			let r = e[n], i = r[x].firstChild;
			i !== null && Ap(r[x], r, i, t);
		}
	}
	function Mp(e) {
		if (e[Ri] !== null) {
			for (let t of e[Ri]) t.impl.addSequence(t);
			e[Ri].length = 0;
		}
	}
	var Np = [];
	function Pp(e) {
		return e[Li] ?? Fp(e);
	}
	function Fp(e) {
		let t = Np.pop() ?? Object.create(Lp);
		return t.lView = e, t;
	}
	function Ip(e) {
		e.lView[Li] !== e && (e.lView = null, Np.push(e));
	}
	var Lp = c(s({}, v), {
		consumerIsAlwaysLive: !0,
		kind: "template",
		consumerMarkedDirty: (e) => {
			Da(e.lView);
		},
		consumerOnSignalRead() {
			this.lView[Li] = this;
		}
	});
	function Rp(e) {
		let t = e[Li] ?? Object.create(zp);
		return t.lView = e, t;
	}
	var zp = c(s({}, v), {
		consumerIsAlwaysLive: !0,
		kind: "template",
		consumerMarkedDirty: (e) => {
			let t = Aa(e.lView);
			for (; t && !Bp(t[x]);) t = Aa(t);
			t && Ca(t);
		},
		consumerOnSignalRead() {
			this.lView[Li] = this;
		}
	});
	function Bp(e) {
		return e.type !== 2;
	}
	function Vp(e) {
		if (e[Ii] === null) return;
		let t = !0;
		for (; t;) {
			let n = !1;
			for (let t of e[Ii]) if (t.dirty && (n = !0, t.zone === null || Zone.current === t.zone ? t.run() : t.zone.run(() => t.run()), e[Ii] === null)) return;
			t = n && !!(e[S] & 4096);
		}
	}
	var Hp = 100;
	function Up(e, t = 0) {
		let n = e[Ci].rendererFactory;
		n.begin?.();
		try {
			Wp(e, t);
		} finally {
			n.end?.();
		}
	}
	function Wp(e, t) {
		let n = Xa();
		try {
			Za(!0), Zp(e, t);
			let n = 0;
			for (; Ta(e);) {
				if (n === Hp) throw new Sn(103, !1);
				n++, Zp(e, 1);
			}
		} finally {
			Za(n);
		}
	}
	function Gp(e, t, n, r) {
		if (ta(t)) return;
		let i = t[S];
		po(t);
		let a = !0, o = null, s = null;
		Bp(e) ? (s = Pp(t), o = se(s)) : _() === null ? (a = !1, s = Rp(t), o = se(s)) : t[Li] && (de(t[Li]), t[Li] = null);
		try {
			Sa(t), eo(e.bindingStartIndex), n !== null && ap(e, t, n, 2, r);
			let a = (i & 3) == 3;
			if (a) {
				let n = e.preOrderCheckHooks;
				n !== null && zs(t, n, null);
			} else {
				let n = e.preOrderHooks;
				n !== null && Bs(t, n, 0, null), Vs(t, 0);
			}
			if (Jp(t), Vp(t), qp(t, 0), e.contentQueries !== null && hl(e, t), 1) {
				if (a) {
					let n = e.contentCheckHooks;
					n !== null && zs(t, n);
				} else {
					let n = e.contentHooks;
					n !== null && Bs(t, n, 1), Vs(t, 1);
				}
			}
			$p(e, t);
			let o = e.components;
			o !== null && Qp(t, o, 0);
			let s = e.viewQuery;
			if (s !== null && gl(2, s, r), 1) {
				if (a) {
					let n = e.viewCheckHooks;
					n !== null && zs(t, n);
				} else {
					let n = e.viewHooks;
					n !== null && Bs(t, n, 2), Vs(t, 2);
				}
			}
			if (e.firstUpdatePass === !0 && (e.firstUpdatePass = !1), t[Fi]) {
				for (let e of t[Fi]) e();
				t[Fi] = null;
			}
			Mp(t), t[S] &= -73;
		} catch (e) {
			Kp(t, e, !0);
		} finally {
			s !== null && (le(s, o), a && Ip(s)), vo();
		}
	}
	function Kp(e, t, n = !1) {
		let r = !1, i = t, a = e, o = g(null);
		try {
			for (; a !== null;) {
				if (Yi(a)) {
					a = a[gi];
					continue;
				}
				let t = a[Bi];
				if (t) try {
					let n = e[Oi][xi], a = {
						declarationInstance: n,
						declarationType: n?.constructor,
						caughtBy: t
					}, o = g(null);
					try {
						t(ns(i), a);
					} finally {
						g(o);
					}
					r = !0;
					break;
				} catch (e) {
					i = e;
				}
				a = a[gi];
			}
		} finally {
			g(o);
		}
		if (!r) throw n && Da(e), i;
	}
	function qp(e, t) {
		for (let n = el(e); n !== null; n = tl(n)) for (let e = qi; e < n.length; e++) {
			let r = n[e];
			Xp(r, t);
		}
	}
	function Jp(e) {
		for (let t = el(e); t !== null; t = tl(t)) {
			if (!(t[S] & 2)) continue;
			let e = t[Ki];
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				Ca(n);
			}
		}
	}
	function Yp(e, t, n) {
		Is(Cs.ComponentStart);
		let r = _a(t, e);
		try {
			Xp(r, n);
		} finally {
			Is(Cs.ComponentEnd, r[xi]);
		}
	}
	function Xp(e, t) {
		ya(e) && Zp(e, t);
	}
	function Zp(e, t) {
		let n = e[x], r = e[S], i = e[Li], a = !!(t === 0 && r & 16);
		if (a ||= !!(r & 64 && t === 0), a ||= !!(r & 1024), a ||= !!(i?.dirty && y(i)), a ||= !1, i && (i.dirty = !1), e[S] &= -5121, a) Gp(n, e, n.template, e[xi]);
		else if (r & 4096) {
			let t = g(null);
			try {
				try {
					Vp(e);
				} catch (t) {
					Kp(e, t, !0);
				}
				qp(e, 1);
				let t = n.components;
				t !== null && Qp(e, t, 1), Mp(e);
			} finally {
				g(t);
			}
		}
	}
	function Qp(e, t, n) {
		for (let r = 0; r < t.length; r++) Yp(e, t[r], n);
	}
	function $p(e, t) {
		let n = e.hostBindingOpCodes;
		if (n !== null) try {
			for (let e = 0; e < n.length; e++) {
				let r = n[e];
				if (r < 0) xo(~r);
				else {
					let i = r, a = n[++e], o = n[++e];
					io(a, i);
					let s = t[i];
					Is(Cs.HostBindingsUpdateStart, s);
					try {
						o(2, s);
					} finally {
						Is(Cs.HostBindingsUpdateEnd, s);
					}
				}
			}
		} finally {
			xo(-1);
		}
	}
	function em(e, t) {
		let n = Xa() ? 64 : 1088;
		for (e[Ci].changeDetectionScheduler?.notify(t); e;) {
			e[S] |= n;
			let t = Aa(e);
			if (ea(e) && !t) return e;
			e = t;
		}
		return null;
	}
	function tm(e, t, n, r) {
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
	function nm(e, t) {
		let n = qi + t;
		if (n < e.length) return e[n];
	}
	function rm(e, t, n, r = !0) {
		let i = t[x];
		if (om(i, t, e, n), r) {
			let r = Bf(n, e), a = t[wi], o = a.parentNode(e[Wi]);
			o !== null && Cf(i, e[vi], a, t, o, r);
		}
		let a = t[yi];
		a !== null && a.firstChild !== null && (a.firstChild = null);
	}
	function im(e, t) {
		let n = am(e, t);
		return n !== void 0 && Df(n[x], n), n;
	}
	function am(e, t) {
		if (e.length <= qi) return;
		let n = qi + t, r = e[n];
		if (r) {
			let i = r[ki];
			i !== null && i !== e && Ef(i, r), t > 0 && (e[n - 1][_i] = r[_i]);
			let a = Tr(e, qi + t);
			Sf(r[x], r);
			let o = a[ji];
			o !== null && o.detachView(a[x]), r[gi] = null, r[_i] = null, r[S] &= -129;
		}
		return r;
	}
	function om(e, t, n, r) {
		let i = qi + r, a = n.length;
		r > 0 && (n[i - 1][_i] = t), r < a - qi ? (t[_i] = n[i], wr(n, qi + r, t)) : (n.push(t), t[_i] = null), t[gi] = n;
		let o = t[ki];
		o !== null && n !== o && sm(o, t);
		let s = t[ji];
		s !== null && s.insertView(e), Ea(t), t[S] |= 128;
	}
	function sm(e, t) {
		let n = e[Ki], r = t[gi];
		if (Ji(r)) e[S] |= 2;
		else {
			let n = r[gi][Oi];
			t[Oi] !== n && (e[S] |= 2);
		}
		n === null ? e[Ki] = [t] : n.push(t);
	}
	var cm = class {
		_lView;
		_cdRefInjectingView;
		_appRef = null;
		_attachedToViewContainer = !1;
		exhaustive;
		get rootNodes() {
			let e = this._lView, t = e[x];
			return Ap(t, e, t.firstChild, []);
		}
		constructor(e, t) {
			this._lView = e, this._cdRefInjectingView = t;
		}
		get context() {
			return this._lView[xi];
		}
		set context(e) {
			this._lView[xi] = e;
		}
		get destroyed() {
			return ta(this._lView);
		}
		destroy() {
			if (this._appRef) this._appRef.detachView(this);
			else if (this._attachedToViewContainer) {
				let e = this._lView[gi];
				if (Yi(e)) {
					let t = e[Gi], n = t ? t.indexOf(this) : -1;
					n > -1 && (am(e, n), Tr(t, n));
				}
				this._attachedToViewContainer = !1;
			}
			Df(this._lView[x], this._lView);
		}
		onDestroy(e) {
			Oa(this._lView, e);
		}
		markForCheck() {
			em(this._cdRefInjectingView || this._lView, 4);
		}
		detach() {
			this._lView[S] &= -129;
		}
		reattach() {
			Ea(this._lView), this._lView[S] |= 128;
		}
		detectChanges() {
			this._lView[S] |= 1024, Up(this._lView);
		}
		checkNoChanges() {}
		attachToViewContainerRef() {
			if (this._appRef) throw new Sn(902, !1);
			this._attachedToViewContainer = !0;
		}
		detachFromAppRef() {
			this._appRef = null;
			let e = ea(this._lView), t = this._lView[ki];
			t !== null && !e && Ef(t, this._lView), wf(this._lView[x], this._lView);
		}
		attachToAppRef(e) {
			if (this._attachedToViewContainer) throw new Sn(902, !1);
			this._appRef = e;
			let t = ea(this._lView), n = this._lView[ki];
			n !== null && !t && sm(n, this._lView), Ea(this._lView);
		}
	};
	function lm(e) {
		return Ta(e._lView) || !!(e._lView[S] & 64);
	}
	function um(e) {
		Ca(e._lView);
	}
	var dm = (() => {
		class e {
			_declarationLView;
			_declarationTContainer;
			elementRef;
			static __NG_ELEMENT_ID__ = fm;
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
				return new cm(Op(this._declarationLView, this._declarationTContainer, e, {
					embeddedViewInjector: t,
					dehydratedView: n
				}));
			}
		}
		return e;
	})();
	function fm() {
		return pm(Ua(), w());
	}
	function pm(e, t) {
		return e.type & 4 ? new dm(t, e, Mc(e, t)) : null;
	}
	function mm(e, t, n, r, i) {
		let a = e.data[t];
		if (a === null) a = hm(e, t, n, r, i), ro() && (a.flags |= 32);
		else if (a.type & 64) {
			a.type = n, a.value = r, a.attrs = i;
			let e = Ga();
			a.injectorIndex = e === null ? -1 : e.injectorIndex;
		}
		return Ka(a, !0), a;
	}
	function hm(e, t, n, r, i) {
		let a = Wa(), o = qa(), s = o ? a : a && a.parent, c = e.data[t] = _m(e, s, n, t, r, i);
		return gm(e, c, a, o), c;
	}
	function gm(e, t, n, r) {
		e.firstChild === null && (e.firstChild = t), n !== null && (r ? n.child == null && t.parent !== null && (n.child = t) : n.next === null && (n.next = t, t.prev = n));
	}
	function _m(e, t, n, r, i, a) {
		let o = t ? t.injectorIndex : -1, s = 0;
		return za() && (s |= 128), {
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
			namespace: wo(),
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
	function vm(e) {
		let t = e[Ui] ?? [], n = e[gi][wi], r = [];
		for (let e of t) e.data[sl] === void 0 ? ym(e, n) : r.push(e);
		e[Ui] = r;
	}
	function ym(e, t) {
		let n = 0, r = e.firstChild;
		if (r) {
			let i = e.data[ol];
			for (; n < i;) {
				let e = Vc(r);
				fu(t, r, !1), r = e, n++;
			}
		}
	}
	var bm = () => null, xm = () => null;
	function Sm(e, t) {
		return bm(e, t);
	}
	function Cm(e, t, n) {
		return xm(e, t, n);
	}
	var wm = class {}, Tm = class {}, Em = class {
		destroyNode = null;
		static __NG_ELEMENT_ID__ = () => Dm();
	};
	function Dm() {
		let e = w(), t = _a(Ua().index, e);
		return (Ji(t) ? t : e)[wi];
	}
	var Om = (() => {
		class e {
			static ɵprov = Mn({
				token: e,
				providedIn: "root",
				factory: () => null
			});
		}
		return e;
	})();
	function km(e) {
		return e.debugInfo?.className || e.type.name || null;
	}
	var Am = {}, jm = class {
		injector;
		parentInjector;
		constructor(e, t) {
			this.injector = e, this.parentInjector = t;
		}
		get(e, t, n) {
			let r = this.injector.get(e, Am, n);
			return r !== Am || t === Am ? r : this.parentInjector.get(e, t, n);
		}
	};
	function Mm(e, t, n) {
		return e[t] = n;
	}
	function Nm(e, t) {
		return e[t];
	}
	function Pm(e, t, n) {
		if (n === Hu) return !1;
		let r = e[t];
		return !Object.is(r, n) && (e[t] = n, !0);
	}
	function Fm(e, t, n, r) {
		let i = Pm(e, t, n);
		return Pm(e, t + 1, r) || i;
	}
	function Im(e, t, n, r, i) {
		let a = Fm(e, t, n, r);
		return Pm(e, t + 2, i) || a;
	}
	function Lm(e, t, n) {
		return function r(i) {
			let a = r.__ngNativeEl__;
			a !== void 0 && dl(i, a), em(Zi(e) ? _a(e.index, t) : t, 5);
			let o = t[xi], s = Rm(t, o, n, i), c = r.__ngNextListenerFn__;
			for (; c;) s = Rm(t, o, c, i) && s, c = c.__ngNextListenerFn__;
			return s;
		};
	}
	function Rm(e, t, n, r) {
		let i = g(null);
		try {
			return Is(Cs.OutputStart, t, n), n(r) !== !1;
		} catch (t) {
			return Sp(e, t), !1;
		} finally {
			Is(Cs.OutputEnd, t, n), g(i);
		}
	}
	function zm(e, t, n, r, i, a, o, s) {
		let c = Qi(e), l = !1, u = null;
		if (!r && c && (u = Vm(t, n, a, e.index)), u !== null) {
			let e = u.__ngLastListenerFn__ || u;
			e.__ngNextListenerFn__ = o, u.__ngLastListenerFn__ = o, l = !0;
		} else {
			let o = ma(e, n), c = r ? r(o) : o;
			r || (s.__ngNativeEl__ = o);
			let l = i.listen(c, a, s);
			Bm(a) || Hm(r ? (t) => r(fa(t[e.index])) : e.index, t, n, a, s, l, !1);
		}
		return l;
	}
	function Bm(e) {
		return e.startsWith("animation") || e.startsWith("transition");
	}
	function Vm(e, t, n, r) {
		let i = e.cleanup;
		if (i != null) for (let e = 0; e < i.length - 1; e += 2) {
			let a = i[e];
			if (a === n && i[e + 1] === r) {
				let n = t[bi], r = i[e + 2];
				return n && n.length > r ? n[r] : null;
			}
			typeof a == "string" && (e += 2);
		}
		return null;
	}
	function Hm(e, t, n, r, i, a, o) {
		let s = t.firstCreatePass ? Ma(t) : null, c = ja(n), l = c.length;
		c.push(i, a), s && s.push(r, e, l, (l + 1) * (o ? -1 : 1));
	}
	function Um(e, t, n, r, i, a) {
		let o = t[n], s = t[x], c = o[s.data[n].outputs[r]].subscribe(a);
		Hm(e.index, s, t, i, a, c, !0);
	}
	var Wm = Symbol("BINDING"), Gm = new Bn("");
	function Km(e, t, n) {
		let r = n ? e.styles : null, i = n ? e.classes : null, a = 0;
		if (t !== null) for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (typeof n == "number") a = n;
			else if (a == 1) i = Dn(i, n);
			else if (a == 2) {
				let i = n, a = t[++e];
				r = Dn(r, i + ": " + a + ";");
			}
		}
		n ? e.styles = r : e.stylesWithoutHost = r, n ? e.classes = i : e.classesWithoutHost = i;
	}
	function qm(e, t = 0) {
		let n = w();
		return n === null ? hr(e, t) : vc(Ua(), n, An(e), t);
	}
	function Jm(e, t, n, r, i) {
		let a = r === null ? null : { "": -1 }, o = i(e, n);
		if (o !== null) {
			let r = o, i = null, s = null;
			for (let e of o) if (e.resolveHostDirectives !== null) {
				[r, i, s] = e.resolveHostDirectives(o);
				break;
			}
			Zm(e, t, n, r, a, i, s);
		}
		a !== null && r !== null && Ym(n, r, a);
	}
	function Ym(e, t, n) {
		let r = e.localNames = [];
		for (let e = 0; e < t.length; e += 2) {
			let i = n[t[e + 1]];
			if (i == null) throw new Sn(-301, !1);
			r.push(t[e], i);
		}
	}
	function Xm(e, t, n) {
		t.componentOffset = n, (e.components ??= []).push(t.index);
	}
	function Zm(e, t, n, r, i, a, o) {
		let s = r.length, c = null;
		for (let i = 0; i < s; i++) {
			let a = r[i];
			c === null && $i(a) && (c = a, Xm(e, n, i)), hc(dc(n, t), e, a.type);
		}
		sh(n, e.data.length, s), c?.viewProvidersResolver && c.viewProvidersResolver(c);
		for (let e = 0; e < s; e++) {
			let t = r[e];
			t.providersResolver && t.providersResolver(t);
		}
		let l = !1, u = !1, d = ep(e, t, s, null);
		s > 0 && (n.directiveToIndex = /* @__PURE__ */ new Map());
		for (let c = 0; c < s; c++) {
			let s = r[c];
			if (n.mergedAttrs = Qs(n.mergedAttrs, s.hostAttrs), rh(e, n, t, d, s), oh(d, s, i), o !== null && o.has(s)) {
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
		Qm(e, n, a);
	}
	function Qm(e, t, n) {
		for (let r = t.directiveStart; r < t.directiveEnd; r++) {
			let i = e.data[r];
			if (n === null || !n.has(i)) $m(0, t, i, r), $m(1, t, i, r), nh(t, r, !1);
			else {
				let e = n.get(i);
				eh(0, t, e, r), eh(1, t, e, r), nh(t, r, !0);
			}
		}
	}
	function $m(e, t, n, r) {
		let i = e === 0 ? n.inputs : n.outputs;
		for (let n in i) if (Object.hasOwn(i, n)) {
			let i;
			e === 0 ? (i = t.inputs ??= {}, th(t, n)) : i = t.outputs ??= {}, i[n] ??= [], i[n].push(r);
		}
	}
	function eh(e, t, n, r) {
		let i = e === 0 ? n.inputs : n.outputs;
		for (let n in i) if (Object.hasOwn(i, n)) {
			let a = i[n], o;
			e === 0 ? (o = t.hostDirectiveInputs ??= {}, th(t, a)) : o = t.hostDirectiveOutputs ??= {}, o[a] ??= [], o[a].push(r, n);
		}
	}
	function th(e, t) {
		t === "class" ? e.flags |= 8 : t === "style" && (e.flags |= 16);
	}
	function nh(e, t, n) {
		let { attrs: r, inputs: i, hostDirectiveInputs: a } = e;
		if (r === null || !n && i === null || n && a === null || Ou(e)) {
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
						o ??= [], o.push(e, r[s + 1]);
						break;
					}
				} else if (n && Object.hasOwn(a, e)) {
					let n = a[e];
					for (let e = 0; e < n.length; e += 2) if (n[e] === t) {
						o ??= [], o.push(n[e + 1], r[s + 1]);
						break;
					}
				}
				s += 2;
			}
		}
		e.initialInputs ??= [], e.initialInputs.push(o);
	}
	function rh(e, t, n, r, i) {
		e.data[r] = i;
		let a = new Ks(i.factory ||= br(i.type, !0), $i(i), qm, null);
		e.blueprint[r] = a, n[r] = a, ih(e, t, r, ep(e, n, i.hostVars, Hu), i);
	}
	function ih(e, t, n, r, i) {
		let a = i.hostBindings;
		if (a) {
			let i = e.hostBindingOpCodes;
			i === null && (i = e.hostBindingOpCodes = []);
			let o = ~t.index;
			ah(i) != o && i.push(o), i.push(n, r, a);
		}
	}
	function ah(e) {
		let t = e.length;
		for (; t > 0;) {
			let n = e[--t];
			if (typeof n == "number" && n < 0) return n;
		}
		return 0;
	}
	function oh(e, t, n) {
		if (n) {
			if (t.exportAs) for (let r = 0; r < t.exportAs.length; r++) n[t.exportAs[r]] = e;
			$i(t) && (n[""] = e);
		}
	}
	function sh(e, t, n) {
		e.flags |= 1, e.directiveStart = t, e.directiveEnd = t + n, e.providerIndexes = t;
	}
	function ch(e, t, n, r, i, a, o, s) {
		let c = t[x], l = c.consts, u = mm(c, e, n, r, xa(l, o));
		return a && Jm(c, t, u, xa(l, s), i), u.mergedAttrs = Qs(u.mergedAttrs, u.attrs), u.attrs !== null && Km(u, u.attrs, !1), u.mergedAttrs !== null && Km(u, u.mergedAttrs, !0), c.queries !== null && c.queries.elementStart(c, u), u;
	}
	function lh(e, t) {
		Rs(e, t), Xi(t) && e.queries.elementEnd(t);
	}
	function uh(e, t, n, r, i, a) {
		let o = t.consts, s = mm(t, e, n, r, xa(o, i));
		if (s.mergedAttrs = Qs(s.mergedAttrs, s.attrs), a != null) {
			let e = xa(o, a);
			s.localNames = [];
			for (let t = 0; t < e.length; t += 2) s.localNames.push(e[t], -1);
		}
		return s.attrs !== null && Km(s, s.attrs, !1), s.mergedAttrs !== null && Km(s, s.mergedAttrs, !0), t.queries !== null && t.queries.elementStart(t, s), s;
	}
	var dh = "en-US";
	function fh() {
		return typeof $localize < "u" && $localize.locale || dh;
	}
	var ph = new Bn("", { factory: () => b(ph, {
		optional: !0,
		skipSelf: !0
	}) || fh() }), mh = typeof ShadowRoot < "u", hh = typeof Document < "u";
	function gh(e) {
		return Object.keys(e).map((t) => {
			let [n, r, i] = e[t], a = {
				propName: n,
				templateName: t,
				isSignal: (r & rp.SignalBased) !== 0
			};
			return i && (a.transform = i), a;
		});
	}
	function _h(e) {
		return Object.keys(e).map((t) => ({
			propName: e[t],
			templateName: t
		}));
	}
	function vh(e, t, n) {
		let r = t instanceof ti ? t : t?.injector;
		return r && e.getStandaloneInjector !== null && (r = e.getStandaloneInjector(r) || r), r ? new jm(n, r) : n;
	}
	function yh(e) {
		let t = e.get(Tm, null);
		if (t === null) throw new Sn(407, !1);
		return {
			rendererFactory: t,
			sanitizer: e.get(Om, null),
			changeDetectionScheduler: e.get(gs, null),
			ngReflect: !1,
			tracingService: e.get(jd, null, { optional: !0 }),
			locale: e.get(ph, dh)
		};
	}
	function bh(e, t, n) {
		let r = Sh(e);
		return cu(t, r, r === "svg" ? ia : r === "math" ? aa : n);
	}
	function xh(e) {
		if ((e && "localName" in e && typeof e.localName == "string" ? e.localName : e?.tagName)?.toLowerCase() === "script") throw new Sn(905, !1);
	}
	function Sh(e) {
		return (e.selectors[0][0] || "div").toLowerCase();
	}
	var Ch = class {
		componentDef;
		ngModule;
		selector;
		componentType;
		ngContentSelectors;
		isBoundToModule;
		cachedInputs = null;
		cachedOutputs = null;
		get inputs() {
			return this.cachedInputs ??= gh(this.componentDef.inputs), this.cachedInputs;
		}
		get outputs() {
			return this.cachedOutputs ??= _h(this.componentDef.outputs), this.cachedOutputs;
		}
		constructor(e, t) {
			this.componentDef = e, this.ngModule = t, this.componentType = e.type, this.selector = Bu(e.selectors), this.ngContentSelectors = e.ngContentSelectors ?? [], this.isBoundToModule = !!t;
		}
		create(e, t, n, r, i, a, o, s) {
			Is(Cs.DynamicComponentStart);
			let c = g(null);
			try {
				let c = this.componentDef, l = vh(c, r || this.ngModule, e), u = yh(l), d = u.tracingService;
				return d && d.componentCreate ? d.componentCreate(km(c), () => this.createComponentRef(u, l, t, n, i, a, o, s), c.type) : this.createComponentRef(u, l, t, n, i, a, o, s);
			} finally {
				g(c);
			}
		}
		createComponentRef(e, t, n, r, i, a, o, s) {
			let c = this.componentDef, l = wh(r, c, a, i, s), u = e.rendererFactory.createRenderer(null, c), d = r ? cp(u, r, c.encapsulation, t) : bh(c, u, o ?? null);
			xh(d);
			let f = t.get(Gm, null), p = Th(d, () => t.get(Mo, null) ?? al());
			f && f.addHost(p);
			let m = a?.some(Dh) || i?.some((e) => typeof e != "function" && e.bindings.some(Dh)), h = Zf(null, l, null, 512 | $f(c), null, null, e, u, t, null, ml(d, t, !0));
			f && mh && p instanceof ShadowRoot && Oa(h, () => {
				f.removeHost(p);
			}), h[Vi] = d, po(h);
			let g = null;
			try {
				let e = ch(Vi, h, 2, "#host", () => l.directiveRegistry, !0, 0);
				gu(u, d, e), $c(d, h), mp(l, h, e), g = _a(e.index, h), r && (g[yi] = ml(d, g[Si])), (e.flags & 64) == 64 && hp(l, h, e), _l(l, e, h), lh(l, e), n !== void 0 && kh(e, this.ngContentSelectors, n), h[xi] = g[xi], Ep(l, h, null);
			} catch (e) {
				throw g !== null && Zc(g), Zc(h), e;
			} finally {
				Is(Cs.DynamicComponentEnd), vo();
			}
			return new Oh(this.componentType, h, !!m);
		}
	};
	function wh(e, t, n, r, i) {
		let a = e ? ["ng-version", "22.3.4"] : Vu(t.selectors[0]), o = null, s = null, c = 0;
		if (n) for (let e of n) c += e[Wm].requiredVars, e.create && (e.targetIdx = 0, (o ??= []).push(e)), e.update && (e.targetIdx = 0, (s ??= []).push(e));
		if (r) for (let e = 0; e < r.length; e++) {
			let t = r[e];
			if (typeof t != "function") for (let n of t.bindings) {
				c += n[Wm].requiredVars;
				let t = e + 1;
				n.create && (n.targetIdx = t, (o ??= []).push(n)), n.update && (n.targetIdx = t, (s ??= []).push(n));
			}
		}
		let l = [t];
		if (r) for (let e of r) {
			let t = Yn(typeof e == "function" ? e : e.type);
			l.push(t);
		}
		return Jf(0, null, Eh(o, s), 1, c, l, null, null, null, [a], null);
	}
	function Th(e, t) {
		let n = e.getRootNode?.();
		return hh && n instanceof Document ? n.head : n && mh && n instanceof ShadowRoot ? n : t().head;
	}
	function Eh(e, t) {
		return !e && !t ? null : (n) => {
			if (n & 1 && e) for (let t of e) t.create();
			if (n & 2 && t) for (let e of t) e.update();
		};
	}
	function Dh(e) {
		let t = e[Wm].kind;
		return t === "input" || t === "twoWay";
	}
	var Oh = class extends wm {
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
			super(), this._rootLView = t, this._hasInputBindings = n, this._tNode = ha(t[x], Vi), this.location = Mc(this._tNode, t), this.instance = _a(this._tNode.index, t)[xi], this.hostView = this.changeDetectorRef = new cm(t, void 0), this.componentType = e;
		}
		setInput(e, t) {
			this._hasInputBindings;
			let n = this._tNode;
			if (this.previousInputValues ??= /* @__PURE__ */ new Map(), this.previousInputValues.has(e) && Object.is(this.previousInputValues.get(e), t)) return;
			let r = this._rootLView;
			Cp(n, r[x], r, e, t), this.previousInputValues.set(e, t), em(_a(n.index, r), 1);
		}
		get injector() {
			return new Ec(this._tNode, this._rootLView);
		}
		destroy() {
			this.hostView.destroy();
		}
		onDestroy(e) {
			this.hostView.onDestroy(e);
		}
	};
	function kh(e, t, n) {
		let r = e.projection = [];
		for (let e = 0; e < t.length; e++) {
			let t = n[e];
			r.push(t != null && t.length ? Array.from(t) : null);
		}
	}
	var Ah = (() => {
		class e {
			static __NG_ELEMENT_ID__ = jh;
		}
		return e;
	})();
	function jh() {
		return Fh(Ua(), w());
	}
	var Mh = class e extends Ah {
		_lContainer;
		_hostTNode;
		_hostLView;
		constructor(e, t, n) {
			super(), this._lContainer = e, this._hostTNode = t, this._hostLView = n;
		}
		get element() {
			return Mc(this._hostTNode, this._hostLView);
		}
		get injector() {
			return new Ec(this._hostTNode, this._hostLView);
		}
		get parentInjector() {
			let e = mc(this._hostTNode, this._hostLView);
			if (ec(e)) {
				let t = rc(e, this._hostLView), n = tc(e), r = t[x].data[n + 8];
				return new Ec(r, t);
			}
			return new Ec(null, this._hostLView);
		}
		clear() {
			for (; this.length > 0;) this.remove(this.length - 1);
		}
		get(e) {
			let t = Nh(this._lContainer);
			return t !== null && t[e] || null;
		}
		get length() {
			return this._lContainer.length - qi;
		}
		createEmbeddedView(e, t, n) {
			let r, i, a;
			typeof n == "number" ? r = n : n != null && (r = n.index, i = n.injector, a = n.onError);
			let o = Sm(this._lContainer, e.ssrId), s = e.createEmbeddedViewImpl(t || {}, i, o);
			return a && (s._lView[Bi] = a), this.insertImpl(s, r, kp(this._hostTNode, o)), s;
		}
		createComponent(e, t, n, r, i, a, o) {
			let s, c, l = t || {};
			s = l.index, n = l.injector, r = l.projectableNodes, i = l.environmentInjector || l.ngModuleRef, a = l.directives, o = l.bindings, c = l.onError;
			let u = new Ch(Jn(e)), d = n || this.parentInjector;
			if (!i && u.ngModule == null) {
				let e = this.parentInjector.get(ti, null);
				e && (i = e);
			}
			let f = Jn(u.componentType ?? {}), p = Sm(this._lContainer, f?.id ?? null), m = p?.firstChild ?? null, h = u.create(d, r, m, i, a, o, this._getHostElementNamespace());
			return c && (h.hostView._lView[Bi] = c), this.insertImpl(h.hostView, s, kp(this._hostTNode, p)), h;
		}
		_getHostElementNamespace() {
			let e = Lh(this._lContainer);
			if (!e || e.namespaceURI == null) return null;
			let t = Cl[e.namespaceURI] ?? null;
			return t === ia && e.tagName?.toLowerCase() === "foreignobject" ? null : t;
		}
		insert(e, t) {
			return this.insertImpl(e, t, !0);
		}
		insertImpl(t, n, r) {
			let i = t._lView;
			if (ba(i)) {
				let n = this.indexOf(t);
				if (n !== -1) this.detach(n);
				else {
					let n = i[gi], r = new e(n, n[vi], n[gi]);
					r.detach(r.indexOf(t));
				}
			}
			let a = this._adjustIndex(n), o = this._lContainer;
			return rm(o, i, a, r), t.attachToViewContainerRef(), wr(Ph(o), a, t), t;
		}
		move(e, t) {
			return this.insert(e, t);
		}
		indexOf(e) {
			let t = Nh(this._lContainer);
			return t === null ? -1 : t.indexOf(e);
		}
		remove(e) {
			let t = this._adjustIndex(e, -1), n = am(this._lContainer, t);
			n && (Tr(Ph(this._lContainer), t), Df(n[x], n));
		}
		detach(e) {
			let t = this._adjustIndex(e, -1), n = am(this._lContainer, t);
			return n && Tr(Ph(this._lContainer), t) != null ? new cm(n) : null;
		}
		_adjustIndex(e, t = 0) {
			return e ?? this.length + t;
		}
	};
	function Nh(e) {
		return e[Gi];
	}
	function Ph(e) {
		return e[Gi] || (e[Gi] = []);
	}
	function Fh(e, t) {
		let n, r = t[e.index];
		return Yi(r) ? n = r : (n = tm(r, t, null, e), t[e.index] = n, tp(t, n)), Rh(n, t, e, r), new Mh(n, e, t);
	}
	function Ih(e, t) {
		let n = e[wi], r = n.createComment(""), i = ma(t, e);
		return lu(n, n.parentNode(i), r, n.nextSibling(i), !1), r;
	}
	function Lh(e) {
		let t = e[gi], n = t[wi].parentNode(e[Wi]);
		if (n) return n;
		let r = e[vi].parent;
		for (; r !== null && !(r.type & 2);) r = r.parent;
		if (r !== null) return ma(r, t);
		let i = t[ki];
		return i === null ? null : Lh(i);
	}
	var Rh = Vh, zh = () => !1;
	function Bh(e, t, n) {
		return zh(e, t, n);
	}
	function Vh(e, t, n, r) {
		if (e[Wi]) return;
		let i;
		i = n.type & 8 ? fa(r) : Ih(t, n), e[Wi] = i;
	}
	var Hh = class e {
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
	}, Uh = class e {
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
			for (let t = 0; t < this.queries.length; t++) og(e, t).matches !== null && this.queries[t].setDirty();
		}
	}, Wh = class {
		flags;
		read;
		predicate;
		constructor(e, t, n = null) {
			this.flags = t, this.read = n, this.predicate = typeof e == "string" ? rg(e) : e;
		}
	}, Gh = class e {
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
	}, Kh = class e {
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
				this.matchTNodeWithReadOption(e, t, qh(t, i)), this.matchTNodeWithReadOption(e, t, xc(t, e, i, !1, !1));
			}
			else n === dm ? t.type & 4 && this.matchTNodeWithReadOption(e, t, -1) : this.matchTNodeWithReadOption(e, t, xc(t, e, n, !1, !1));
		}
		matchTNodeWithReadOption(e, t, n) {
			if (n !== null) {
				let r = this.metadata.read;
				if (r !== null) {
					if (r === Nc || r === Ah || r === jo || r === dm && t.type & 4) this.addMatch(t.index, -2);
					else {
						let n = xc(t, e, r, !1, !1);
						n !== null && this.addMatch(t.index, n);
					}
				} else this.addMatch(t.index, n);
			}
		}
		addMatch(e, t) {
			this.matches === null ? this.matches = [e, t] : this.matches.push(e, t);
		}
	};
	function qh(e, t) {
		let n = e.localNames;
		if (n !== null) {
			for (let e = 0; e < n.length; e += 2) if (n[e] === t) return n[e + 1];
		}
		return null;
	}
	function Jh(e, t) {
		return e.type & 11 ? Mc(e, t) : e.type & 4 ? pm(e, t) : null;
	}
	function Yh(e, t, n, r) {
		return n === -1 ? Jh(t, e) : n === -2 ? Xh(e, t, r) : Sc(e, e[x], n, t);
	}
	function Xh(e, t, n) {
		if (n === Nc) return Mc(t, e);
		if (n === dm) return pm(t, e);
		if (n === Ah) return Fh(t, e);
		if (n === jo) return new Ec(t, e);
	}
	function Zh(e, t, n, r) {
		let i = t[ji].queries[r];
		if (i.matches === null) {
			let r = e.data, a = n.matches, o = [];
			for (let e = 0; a !== null && e < a.length; e += 2) {
				let i = a[e];
				if (i < 0) o.push(null);
				else {
					let s = r[i];
					o.push(Yh(t, s, a[e + 1], n.metadata.read));
				}
			}
			i.matches = o;
		}
		return i.matches;
	}
	function Qh(e, t, n, r) {
		let i = e.queries.getByIndex(n), a = i.matches;
		if (a !== null) {
			let o = Zh(e, t, i, n);
			for (let e = 0; e < a.length; e += 2) {
				let n = a[e];
				if (n > 0) r.push(o[e / 2]);
				else {
					let i = a[e + 1], o = t[-n];
					for (let e = qi; e < o.length; e++) {
						let t = o[e];
						t[ki] === t[gi] && Qh(t[x], t, i, r);
					}
					if (o[Ki] !== null) {
						let e = o[Ki];
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							Qh(n[x], n, i, r);
						}
					}
				}
			}
		}
		return r;
	}
	function $h(e, t) {
		return e[ji].queries[t].queryList;
	}
	function eg(e, t, n) {
		let r = new Ic((n & 4) == 4);
		return Na(e, t, r, r.destroy), (t[ji] ??= new Uh()).queries.push(new Hh(r)) - 1;
	}
	function tg(e, t, n) {
		let r = Ha();
		return r.firstCreatePass && (ig(r, new Wh(e, t, n), -1), (t & 2) == 2 && (r.staticViewQueries = !0)), eg(r, w(), t);
	}
	function ng(e, t, n, r) {
		let i = Ha();
		if (i.firstCreatePass) {
			let a = Ua();
			ig(i, new Wh(t, n, r), a.index), ag(i, e), (n & 2) == 2 && (i.staticContentQueries = !0);
		}
		return eg(i, w(), n);
	}
	function rg(e) {
		return e.split(",").map((e) => e.trim());
	}
	function ig(e, t, n) {
		e.queries === null && (e.queries = new Gh()), e.queries.track(new Kh(t, n));
	}
	function ag(e, t) {
		let n = e.contentQueries ||= [];
		t !== (n.length ? n[n.length - 1] : -1) && n.push(e.queries.length - 1, t);
	}
	function og(e, t) {
		return e.queries.getByIndex(t);
	}
	function sg(e, t) {
		let n = e[x], r = og(n, t);
		return r.crossesNgTemplate ? Qh(n, e, t, []) : Zh(n, e, r, t);
	}
	function cg(e) {
		return !!e && typeof e.then == "function";
	}
	function lg(e) {
		return !!e && typeof e.subscribe == "function";
	}
	var ug = class {}, dg = class extends ug {
		injector;
		instance = null;
		constructor(e) {
			super();
			let t = new ni([...e.providers, {
				provide: ug,
				useValue: this
			}], e.parent || ei(), e.debugName, /* @__PURE__ */ new Set(["environment"]));
			this.injector = t, e.runEnvironmentInitializers && t.resolveInjectorInitializers();
		}
		destroy() {
			this.injector.destroy();
		}
		onDestroy(e) {
			this.injector.onDestroy(e);
		}
	};
	function fg(e, t, n = null) {
		return new dg({
			providers: e,
			parent: t,
			debugName: n,
			runEnvironmentInitializers: !0
		}).injector;
	}
	var pg = (() => {
		class e {
			_injector;
			cachedInjectors = /* @__PURE__ */ new Map();
			constructor(e) {
				this._injector = e;
			}
			getOrCreateStandaloneInjector(e) {
				if (!e.standalone) return null;
				if (!this.cachedInjectors.has(e)) {
					let t = Br(!1, e.type), n = t.length > 0 ? fg([t], this._injector, "") : null;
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
			static ɵprov = Mn({
				token: e,
				providedIn: "environment",
				factory: () => new e(hr(ti))
			});
		}
		return e;
	})();
	function k(e) {
		return Ss(() => {
			let t = yg(e), n = c(s({}, t), {
				decls: e.decls,
				vars: e.vars,
				template: e.template,
				consts: e.consts || null,
				ngContentSelectors: e.ngContentSelectors,
				onPush: e.changeDetection !== Kc.Eager,
				directiveDefs: null,
				pipeDefs: null,
				dependencies: t.standalone && e.dependencies || null,
				getStandaloneInjector: t.standalone ? (e) => e.get(pg).getOrCreateStandaloneInjector(n) : null,
				getExternalStyles: null,
				data: e.data || {},
				encapsulation: e.encapsulation || vl.Emulated,
				styles: e.styles || Nr,
				_: null,
				schemas: e.schemas || null,
				tView: null,
				id: ""
			});
			t.standalone && Nd("NgStandalone"), bg(n);
			let r = e.dependencies;
			return n.directiveDefs = xg(r, mg), n.pipeDefs = xg(r, Xn), n.id = Sg(n), n;
		});
	}
	function mg(e) {
		return Jn(e) || Yn(e);
	}
	function hg(e) {
		return Ss(() => ({
			type: e.type,
			bootstrap: e.bootstrap || Nr,
			declarations: e.declarations || Nr,
			imports: e.imports || Nr,
			exports: e.exports || Nr,
			transitiveCompileScopes: null,
			schemas: e.schemas || null,
			id: e.id || null
		}));
	}
	function gg(e, t) {
		if (e == null) return Mr;
		let n = {};
		for (let r in e) if (Object.hasOwn(e, r)) {
			let i = e[r], a, o, s, c;
			Array.isArray(i) ? (s = i[0], a = i[1], o = i[2] ?? a, c = i[3] || null) : (a = i, o = i, s = rp.None, c = null), n[a] = [
				r,
				s,
				c
			], t[a] = o;
		}
		return n;
	}
	function _g(e) {
		if (e == null) return Mr;
		let t = {};
		for (let n in e) Object.hasOwn(e, n) && (t[e[n]] = n);
		return t;
	}
	function vg(e) {
		return Ss(() => {
			let t = yg(e);
			return bg(t), t;
		});
	}
	function yg(e) {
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
			inputConfig: e.inputs || Mr,
			exportAs: e.exportAs || null,
			standalone: e.standalone ?? !0,
			selectors: e.selectors || Nr,
			viewQuery: e.viewQuery || null,
			features: e.features || null,
			setInput: null,
			resolveHostDirectives: null,
			hostDirectives: null,
			controlDef: null,
			signalFormsInputPresence: null,
			inputs: gg(e.inputs, t),
			outputs: _g(e.outputs),
			debugInfo: null
		};
	}
	function bg(e) {
		e.features?.forEach((t) => t(e));
	}
	function xg(e, t) {
		return e ? () => {
			let n = typeof e == "function" ? e() : e, r = [];
			for (let e of n) {
				let n = t(e);
				n !== null && r.push(n);
			}
			return r;
		} : null;
	}
	function Sg(e) {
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
		return t += 2147483648, "c" + t;
	}
	var Cg = new Bn(""), wg = (() => {
		class e {
			resolve;
			reject;
			initialized = !1;
			done = !1;
			donePromise = new Promise((e, t) => {
				this.resolve = e, this.reject = t;
			});
			appInits = b(Cg, { optional: !0 }) ?? [];
			injector = b(jo);
			destroyRef = b(No);
			constructor() {}
			runInitializers() {
				if (this.initialized) return;
				let e = [];
				for (let t of this.appInits) {
					if (this.destroyRef.destroyed) break;
					let n = pi(this.injector, t);
					if (cg(n)) e.push(n);
					else if (lg(n)) {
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
			static ɵprov = Ac({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})();
	function Tg(e, t, n, r, i, a, o, s) {
		if (n.firstCreatePass) {
			e.mergedAttrs = Qs(e.mergedAttrs, e.attrs);
			let t = e.tView = Jf(2, e, i, a, o, n.directiveRegistry, n.pipeRegistry, null, n.schemas, n.consts, null);
			n.queries !== null && (n.queries.template(n, e), t.queries = n.queries.embeddedTView(e));
		}
		s && (e.flags |= s), Ka(e, !1);
		let c = kg(n, t, e, r);
		Eo() && Lf(n, t, c, e), $c(c, t);
		let l = tm(c, t, c, e);
		t[r + Vi] = l, tp(t, l), Bh(l, e, t);
	}
	function Eg(e, t, n, r, i, a, o, s, c, l, u) {
		let d = n + Vi, f;
		return t.firstCreatePass ? (f = mm(t, d, 4, o || null, s || null), Ra() && Jm(t, e, f, xa(t.consts, l), _p), Rs(t, f)) : f = t.data[d], Tg(f, e, t, n, r, i, a, c), Qi(f) && op(t, e, f), l != null && sp(e, f, u), f;
	}
	function Dg(e, t, n, r, i, a, o, s, c, l, u) {
		let d = n + Vi, f;
		if (t.firstCreatePass) {
			if (f = mm(t, d, 4, o || null, s || null), l != null) {
				let e = xa(t.consts, l);
				f.localNames = [];
				for (let t = 0; t < e.length; t += 2) f.localNames.push(e[t], -1);
			}
		} else f = t.data[d];
		return Tg(f, e, t, n, r, i, a, c), l != null && sp(e, f, u), f;
	}
	function Og(e, t, n, r, i, a, o, s) {
		let c = w(), l = Ha();
		return Eg(c, l, e, t, n, r, i, xa(l.consts, a), void 0, o, s), Og;
	}
	var kg = Ag;
	function Ag(e, t, n, r) {
		return Do(!0), t[wi].createComment("");
	}
	var jg = new Bn(""), Mg = new Bn("");
	function Ng() {
		Te((e) => {
			throw new Sn(-600, "");
		});
	}
	var Pg = 10, Fg = (() => {
		class e {
			_runningTick = !1;
			_destroyed = !1;
			_destroyListeners = [];
			_views = [];
			internalErrorHandler = b(as);
			afterRenderManager = b(Pd);
			zonelessEnabled = b(_s);
			rootEffectScheduler = b(ys);
			dirtyFlags = 0;
			tracingSnapshot = null;
			allTestViews = /* @__PURE__ */ new Set();
			autoDetectTestViews = /* @__PURE__ */ new Set();
			includeAllTestViews = !1;
			afterTick = new wt();
			get allViews() {
				return [...(this.includeAllTestViews ? this.allTestViews : this.autoDetectTestViews).keys(), ...this._views];
			}
			get destroyed() {
				return this._destroyed;
			}
			componentTypes = [];
			components = [];
			internalPendingTask = b(Ro);
			get isStable() {
				return this.internalPendingTask.hasPendingTasksObservable.pipe(hn((e) => !e));
			}
			constructor() {
				b(jd, { optional: !0 });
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
			_injector = b(ti);
			_rendererFactory = null;
			get injector() {
				return this._injector;
			}
			bootstrap(e, t) {
				return this.bootstrapImpl(e, t);
			}
			bootstrapImpl(e, t, n = jo.NULL) {
				return this._injector.get(Uo).run(() => {
					if (Is(Cs.BootstrapComponentStart), !this._injector.get(wg).done) throw new Sn(405, "");
					let r = Jn(e), i = this._injector.get(ug), a = new Ch(r, i);
					this.componentTypes.push(e);
					let { hostElement: o, directives: s, bindings: c } = Ig(t), l = o || a.selector, u = a.create(n, [], l, i.injector, s, c), d = u.location.nativeElement, f = u.injector.get(jg, null);
					return f?.registerApplication(d), u.onDestroy(() => {
						this.detachView(u.hostView), Lg(this.components, u), f?.unregisterApplication(d);
					}), this._loadComponent(u), Is(Cs.BootstrapComponentEnd, u), u;
				});
			}
			tick() {
				this.zonelessEnabled || (this.dirtyFlags |= 1), this._tick();
			}
			_tick() {
				Is(Cs.ChangeDetectionStart), this.tracingSnapshot === null ? this.tickImpl() : this.tracingSnapshot.run(Ad.CHANGE_DETECTION, this.tickImpl);
			}
			tickImpl = () => {
				if (this._runningTick) throw Is(Cs.ChangeDetectionEnd), new Sn(101, !1);
				let e = g(null);
				try {
					this._runningTick = !0, this.synchronize();
				} finally {
					this._runningTick = !1, this.tracingSnapshot?.dispose(), this.tracingSnapshot = null, g(e), this.afterTick.next(), Is(Cs.ChangeDetectionEnd);
				}
			};
			synchronize() {
				this._rendererFactory === null && !this._injector.destroyed && (this._rendererFactory = this._injector.get(Tm, null, { optional: !0 }));
				let e = 0;
				for (; this.dirtyFlags !== 0 && e++ < Pg;) {
					Is(Cs.ChangeDetectionSyncStart);
					try {
						this.synchronizeOnce();
					} finally {
						Is(Cs.ChangeDetectionSyncEnd);
					}
				}
			}
			synchronizeOnce() {
				this.dirtyFlags & 16 && (this.dirtyFlags &= -17, this.rootEffectScheduler.flush());
				let e = !1;
				if (this.dirtyFlags & 7) {
					let t = !!(this.dirtyFlags & 1);
					this.dirtyFlags &= -8, this.dirtyFlags |= 8;
					for (let { _lView: n } of this.allViews) (t || Ta(n)) && (Up(n, t && !this.zonelessEnabled ? 0 : 1), e = !0);
					if (this.dirtyFlags &= -5, this.syncDirtyFlagsWithViews(), this.dirtyFlags & 23) return;
				}
				e || (this._rendererFactory?.begin?.(), this._rendererFactory?.end?.()), this.dirtyFlags & 8 && (this.dirtyFlags &= -9, this.afterRenderManager.execute()), this.syncDirtyFlagsWithViews();
			}
			syncDirtyFlagsWithViews() {
				this.allViews.some(({ _lView: e }) => Ta(e)) ? this.dirtyFlags |= 2 : this.dirtyFlags &= -8;
			}
			attachView(e) {
				let t = e;
				this._views.push(t), t.attachToAppRef(this);
			}
			detachView(e) {
				let t = e;
				Lg(this._views, t), t.detachFromAppRef();
			}
			_loadComponent(e) {
				this.attachView(e.hostView);
				try {
					this.tick();
				} catch (e) {
					this.internalErrorHandler(e);
				}
				this.components.push(e), this._injector.get(Mg, []).forEach((t) => t(e));
			}
			ngOnDestroy() {
				if (!this._destroyed) try {
					this._destroyListeners.forEach((e) => e()), this._views.slice().forEach((e) => e.destroy());
				} finally {
					this._destroyed = !0, this._views = [], this._destroyListeners = [], this.tracingSnapshot?.dispose(), this.tracingSnapshot = null;
				}
			}
			onDestroy(e) {
				return this._destroyListeners.push(e), () => Lg(this._destroyListeners, e);
			}
			destroy() {
				if (this._destroyed) throw new Sn(406, !1);
				let e = this._injector;
				e.destroy && !e.destroyed && e.destroy();
			}
			get viewCount() {
				return this._views.length;
			}
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵprov = Ac({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})();
	function Ig(e) {
		return e === void 0 || typeof e == "string" || e instanceof Element ? { hostElement: e } : e;
	}
	function Lg(e, t) {
		let n = e.indexOf(t);
		n > -1 && e.splice(n, 1);
	}
	function A(e, t, n, r) {
		let i = w();
		return Pm(i, to(), t) && (Ha(), vp(So(), i, e, t, n, r)), A;
	}
	function Rg(e, t) {
		if (ea(e)) return _a(t.index, e)[yi] !== null;
		let n = e[yi];
		return n !== null && (!za() || Ba(t)) && !n.disconnectedNodes?.has(t.index - Vi);
	}
	function zg(e) {
		if (Nd("NgAnimateEnter"), !od) return zg;
		let t = w();
		if (sd(t)) return zg;
		let n = Ua();
		if (Rg(t, n)) return zg;
		let r = t[Si].get(Uo);
		return af(), Dd(vd(t), n, () => Bg(t, n, e, r)), Kd(t[Si]), qd(t[Si], vd(t)), zg;
	}
	function Bg(e, t, n, r) {
		let i = ma(t, e), a = e[wi], o = bd(n), s = [], c = !1, l = (e) => {
			if (Td(e) !== i) return;
			let t = e instanceof AnimationEvent ? "animationend" : "transitionend";
			r.runOutsideAngular(() => {
				a.listen(i, t, u);
			});
		}, u = (e) => {
			Td(e) === i && (Ed(e, i) && (c = !0), Vg(e, i, a));
		};
		o && o.length > 0 && (r.runOutsideAngular(() => {
			s.push(a.listen(i, "animationstart", l)), s.push(a.listen(i, "transitionstart", l));
		}), cd(i, o, s), Sd(a, i, o), r.runOutsideAngular(() => {
			requestAnimationFrame(() => {
				c || (ed(i, dd, od), dd.has(i) || (xd(a, i, o), ld(i)));
			});
		}));
	}
	function Vg(e, t, n) {
		let r = ud.get(t);
		Td(e) !== t || !r || Ed(e, t) && (e.stopPropagation(), xd(n, t, r.classList), ld(t));
	}
	function Hg(e) {
		if (Nd("NgAnimateLeave"), !od) return Hg;
		let t = w();
		if (sd(t)) return Hg;
		let n = Ua(), r = t[Si].get(Uo);
		return af(), of(), Dd(yd(t), n, () => Ug(t, n, e, r)), Kd(t[Si]), Hg;
	}
	function Ug(e, t, n, r) {
		let { promise: i, resolve: a } = Oo(), o = ma(t, e), s = bd(n);
		if (s && s.length > 0) {
			let n = e[wi];
			nd.add(e[Mi]), (yd(e).get(t.index).resolvers ??= []).push(a), Wg(o, t, e, s, n, r);
		} else a();
		return {
			promise: i,
			resolve: a
		};
	}
	function Wg(e, t, n, r, i, a) {
		Cd(e, i);
		let o = [], s = yd(n).get(t.index)?.resolvers, c, l = !1, u = (a) => {
			Td(a) !== e && a.type !== "animation-fallback" || (a.type === "animation-fallback" || a.detail?.cancel || Ed(a, e)) && (l = !0, c && clearTimeout(c), a.type !== "animation-fallback" && a.stopPropagation(), dd.delete(e), hd(t, e), xd(i, e, r), Od(s, o), kd(n, t));
		};
		a.runOutsideAngular(() => {
			o.push(i.listen(e, "animationend", u)), o.push(i.listen(e, "transitionend", u));
		}), _d(t, e), Sd(i, e, r), a.runOutsideAngular(() => {
			requestAnimationFrame(() => {
				if (l) return;
				ed(e, dd, od);
				let a = dd.get(e);
				a ? (c = setTimeout(() => {
					u(new CustomEvent("animation-fallback"));
				}, a.duration + 50), o.push(() => clearTimeout(c))) : (hd(t, e), xd(i, e, r), Od(s, o), kd(n, t));
			});
		});
	}
	var Gg = class {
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
	function Kg(e, t, n, r, i) {
		return e === n && Object.is(t, r) ? 1 : Object.is(i(e, t), i(n, r)) ? -1 : 0;
	}
	function qg(e, t, n, r) {
		let i, a, o = 0, s = e.length - 1;
		if (Array.isArray(t)) {
			g(r);
			let c = t.length - 1;
			for (g(null); o <= s && o <= c;) {
				let r = e.at(o), l = t[o], u = Kg(o, r, o, l, n);
				if (u !== 0) {
					u < 0 && e.updateValue(o, l), o++;
					continue;
				}
				let d = e.at(s), f = t[c], p = Kg(s, d, c, f, n);
				if (p !== 0) {
					p < 0 && e.updateValue(s, f), s--, c--;
					continue;
				}
				let m = n(o, r), h = n(s, d), g = n(o, l);
				if (Object.is(g, h)) {
					let t = n(c, f);
					Object.is(t, m) ? (e.swap(o, s), e.updateValue(s, f), c--, s--) : e.move(s, o), e.updateValue(o, l), o++;
				} else if (i ??= new Zg(), a ??= Xg(e, o, s, n), Jg(e, i, o, g)) e.updateValue(o, l), o++, s++;
				else if (a.has(g)) i.set(m, e.detach(o)), s--;
				else {
					let n = e.create(o, t[o]);
					e.attach(o, n), o++, s++;
				}
			}
			for (; o <= c;) Yg(e, i, n, o, t[o]), o++;
		} else if (t != null) {
			g(r);
			let c = t[Symbol.iterator], l = typeof c == "function" ? c.call(t) : null;
			if (g(null), l === null) throw new Sn(-957, !1);
			let u = l.next();
			for (; !u.done && o <= s;) {
				let t = e.at(o), r = u.value, c = Kg(o, t, o, r, n);
				if (c !== 0) c < 0 && e.updateValue(o, r), o++, u = l.next();
				else {
					i ??= new Zg(), a ??= Xg(e, o, s, n);
					let c = n(o, r);
					if (Jg(e, i, o, c)) e.updateValue(o, r), o++, s++, u = l.next();
					else if (!a.has(c)) e.attach(o, e.create(o, r)), o++, s++, u = l.next();
					else {
						let r = n(o, t);
						i.set(r, e.detach(o)), s--;
					}
				}
			}
			for (; !u.done;) Yg(e, i, n, e.length, u.value), u = l.next();
		}
		for (; o <= s;) e.destroy(e.detach(s--));
		i?.forEach((t) => {
			e.destroy(t);
		});
	}
	function Jg(e, t, n, r) {
		return t !== void 0 && t.has(r) ? (e.attach(n, t.get(r)), t.delete(r), !0) : !1;
	}
	function Yg(e, t, n, r, i) {
		if (Jg(e, t, r, n(r, i))) e.updateValue(r, i);
		else {
			let t = e.create(r, i);
			e.attach(r, t);
		}
	}
	function Xg(e, t, n, r) {
		let i = /* @__PURE__ */ new Set();
		for (let a = t; a <= n; a++) i.add(r(a, e.at(a)));
		return i;
	}
	var Zg = class {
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
	function j(e, t, n, r, i, a, o, s) {
		Nd("NgControlFlow");
		let c = w(), l = Ha();
		return Dg(c, l, e, t, n, r, i, xa(l.consts, a), 256, o, s), Qg;
	}
	function Qg(e, t, n, r, i, a, o, s) {
		return Nd("NgControlFlow"), $g(e, t, n, r, i, a, o, s), Qg;
	}
	function $g(e, t, n, r, i, a, o, s) {
		let c = w(), l = Ha();
		Dg(c, l, e, t, n, r, i, xa(l.consts, a), 512, o, s);
	}
	function M(e, t) {
		Nd("NgControlFlow");
		let n = w(), r = to(), i = n[r] === Hu ? -1 : n[r], a = i === -1 ? void 0 : a_(n, Vi + i);
		if (Pm(n, r, e)) {
			let r = g(null);
			try {
				if (a !== void 0 && im(a, 0), e !== -1) {
					let r = Vi + e, i = a_(n, r), a = u_(n[x], r), o = Cm(i, a, n);
					rm(i, Op(n, a, t, { dehydratedView: o }), 0, kp(a, o));
				}
			} finally {
				g(r);
			}
		} else if (a !== void 0) {
			let e = nm(a, 0);
			e !== void 0 && (e[xi] = t);
		}
	}
	var e_ = class {
		lContainer;
		$implicit;
		$index;
		constructor(e, t, n) {
			this.lContainer = e, this.$implicit = t, this.$index = n;
		}
		get $count() {
			return this.lContainer.length - qi;
		}
	};
	function t_(e) {
		return e;
	}
	function n_(e, t) {
		return t;
	}
	var r_ = class {
		hasEmptyBlock;
		trackByFn;
		liveCollection;
		constructor(e, t, n) {
			this.hasEmptyBlock = e, this.trackByFn = t, this.liveCollection = n;
		}
	};
	function N(e, t, n, r, i, a, o, s, c, l, u, d, f) {
		Nd("NgControlFlow");
		let p = w(), m = Ha(), h = c !== void 0, g = w(), _ = new r_(h, s ? o.bind(g[Oi][xi]) : o);
		g[Vi + e] = _, Dg(p, m, e + 1, t, n, r, i, xa(m.consts, a), 256), h && Dg(p, m, e + 2, c, l, u, d, xa(m.consts, f), 512);
	}
	var i_ = class extends Gg {
		lContainer;
		hostLView;
		templateTNode;
		operationsCounter = void 0;
		needsIndexUpdate = !1;
		constructor(e, t, n) {
			super(), this.lContainer = e, this.hostLView = t, this.templateTNode = n;
		}
		get length() {
			return this.lContainer.length - qi;
		}
		at(e) {
			return this.getLView(e)[xi].$implicit;
		}
		attach(e, t) {
			let n = t[yi];
			this.needsIndexUpdate ||= e !== this.length, rm(this.lContainer, t, e, kp(this.templateTNode, n)), o_(this.lContainer, e);
		}
		detach(e) {
			return this.needsIndexUpdate ||= e !== this.length - 1, s_(this.lContainer, e), c_(this.lContainer, e);
		}
		create(e, t) {
			let n = Sm(this.lContainer, this.templateTNode.tView.ssrId);
			return Op(this.hostLView, this.templateTNode, new e_(this.lContainer, t, e), { dehydratedView: n });
		}
		destroy(e) {
			Df(e[x], e);
		}
		updateValue(e, t) {
			this.getLView(e)[xi].$implicit = t;
		}
		reset() {
			this.needsIndexUpdate = !1;
		}
		updateIndexes() {
			if (this.needsIndexUpdate) for (let e = 0; e < this.length; e++) this.getLView(e)[xi].$index = e;
		}
		getLView(e) {
			return l_(this.lContainer, e);
		}
	};
	function P(e) {
		let t = g(null), n = bo();
		try {
			let r = w(), i = r[x], a = r[n], o = n + 1, s = a_(r, o);
			a.liveCollection === void 0 ? a.liveCollection = new i_(s, r, u_(i, o)) : a.liveCollection.reset();
			let c = a.liveCollection;
			if (qg(c, e, a.trackByFn, t), c.updateIndexes(), a.hasEmptyBlock) {
				let e = to(), t = c.length === 0;
				if (Pm(r, e, t)) {
					let e = n + 2, a = a_(r, e);
					if (t) {
						let t = u_(i, e), n = Cm(a, t, r);
						rm(a, Op(r, t, void 0, { dehydratedView: n }), 0, kp(t, n));
					} else i.firstUpdatePass && vm(a), im(a, 0);
				}
			}
		} finally {
			g(t);
		}
	}
	function a_(e, t) {
		return e[t];
	}
	function o_(e, t) {
		if (e.length <= qi) return;
		let n = e[qi + t];
		n && rf(n);
	}
	function s_(e, t) {
		if (e.length <= qi) return;
		let n = e[qi + t];
		n && nf(n);
	}
	function c_(e, t) {
		return am(e, t);
	}
	function l_(e, t) {
		return nm(e, t);
	}
	function u_(e, t) {
		return ha(e, t);
	}
	function F(e, t, n) {
		let r = w();
		return Pm(r, to(), t) && (Ha(), up(So(), r, e, t, r[wi], n)), F;
	}
	function d_(e, t, n, r, i) {
		Cp(t, e, n, i ? "class" : "style", r);
	}
	function I(e, t, n, r) {
		let i = w(), a = i[x], o = e + Vi, s = a.firstCreatePass ? ch(o, i, 2, t, _p, Ra(), n, r) : a.data[o];
		if (Zi(s)) {
			let n = i[Ci].tracingService;
			if (n && n.componentCreate) {
				let o = a.data[s.directiveStart + s.componentOffset];
				return n.componentCreate(km(o), () => (f_(e, t, i, s, r), I), o.type);
			}
		}
		return f_(e, t, i, s, r), I;
	}
	function f_(e, t, n, r, i) {
		if (bp(r, n, e, t, p_), Qi(r)) {
			let e = n[x];
			op(e, n, r), _l(e, r, n);
		}
		i != null && sp(n, r);
	}
	function L() {
		let e = Ha(), t = xp(Ua());
		return e.firstCreatePass && lh(e, t), Ba(t) && Va(), La(), t.classesWithoutHost != null && qs(t) && d_(e, t, w(), t.classesWithoutHost, !0), t.stylesWithoutHost != null && Js(t) && d_(e, t, w(), t.stylesWithoutHost, !1), L;
	}
	function R(e, t, n, r) {
		return I(e, t, n, r), L(), R;
	}
	function z(e, t, n, r) {
		let i = w(), a = i[x], o = e + Vi, s = a.firstCreatePass ? uh(o, a, 2, t, n, r) : a.data[o];
		return bp(s, i, e, t, p_), r != null && sp(i, s), z;
	}
	function B() {
		return Ba(xp(Ua())) && Va(), La(), B;
	}
	function V(e, t, n, r) {
		return z(e, t, n, r), B(), V;
	}
	var p_ = (e, t, n, r, i) => (Do(!0), cu(t[wi], r, wo()));
	function m_(e, t, n) {
		let r = w(), i = r[x], a = e + Vi, o = i.firstCreatePass ? ch(a, r, 8, "ng-container", _p, Ra(), t, n) : i.data[a];
		if (bp(o, r, e, "ng-container", __), Qi(o)) {
			let e = r[x];
			op(e, r, o), _l(e, o, r);
		}
		return n != null && sp(r, o), m_;
	}
	function h_() {
		let e = Ha(), t = xp(Ua());
		return e.firstCreatePass && lh(e, t), h_;
	}
	function g_(e, t, n) {
		return m_(e, t, n), h_(), g_;
	}
	var __ = (e, t, n, r, i) => (Do(!0), su(t[wi], ""));
	function H() {
		return w();
	}
	function U(e, t, n) {
		let r = w();
		return Pm(r, to(), t) && (Ha(), dp(So(), r, e, t, r[wi], n)), U;
	}
	function W(e, t, n) {
		let r = w(), i = Ha(), a = Ua();
		return v_(i, r, r[wi], a, e, t, n), W;
	}
	function G(e, t, n) {
		let r = w(), i = Ha(), a = Ua();
		return (a.type & 3 || n) && zm(a, i, r, n, r[wi], e, t, Lm(a, r, t)), G;
	}
	function v_(e, t, n, r, i, a, o) {
		let s = !0, c = null;
		if ((r.type & 3 || o) && (c ??= Lm(r, t, a), zm(r, e, t, o, n, i, a, c) && (s = !1)), s) {
			let e = r.outputs?.[i], n = r.hostDirectiveOutputs?.[i];
			if (n && n.length) for (let e = 0; e < n.length; e += 2) {
				let o = n[e], s = n[e + 1];
				c ??= Lm(r, t, a), Um(r, t, o, s, i, c);
			}
			if (e && e.length) for (let n of e) c ??= Lm(r, t, a), Um(r, t, n, i, i, c);
		}
	}
	function K(e = 1) {
		return yo(e);
	}
	function y_(e, t) {
		let n = null, r = Pu(e);
		for (let i = 0; i < t.length; i++) {
			let a = t[i];
			if (a === "*") n = i;
			else if (r === null ? Nu(e, a, !0) : Lu(r, a)) return i;
		}
		return n;
	}
	function b_(e) {
		let t = w()[Oi][vi];
		if (!t.projection) {
			let n = t.projection = Er(e ? e.length : 1, null), r = n.slice(), i = t.child;
			for (; i !== null;) {
				if (i.type !== 128) {
					let t = e ? y_(i, e) : 0;
					t !== null && (r[t] ? r[t].projectionNext = i : n[t] = i, r[t] = i);
				}
				i = i.next;
			}
		}
	}
	function q(e, t = 0, n, r, i, a) {
		let o = w(), s = Ha(), c = r ? e + 1 : null;
		c !== null && Dg(o, s, c, r, i, a, null, n);
		let l = mm(s, Vi + e, 16, null, n || null);
		l.projection === null && (l.projection = t), Ja();
		let u = !o[yi] || za();
		o[Oi][vi].projection[l.projection] === null && c !== null ? x_(o, s, c) : u && !fl(l) && Wf(s, o, l);
	}
	function x_(e, t, n) {
		let r = Vi + n, i = t.data[r], a = e[r], o = Sm(a, i.tView.ssrId);
		rm(a, Op(e, i, void 0, { dehydratedView: o }), 0, kp(i, o));
	}
	function S_(e, t, n, r) {
		return ng(e, t, n, r), S_;
	}
	function C_(e, t, n) {
		return tg(e, t, n), C_;
	}
	function w_(e) {
		let t = w(), n = Ha(), r = co();
		lo(r + 1);
		let i = og(n, r);
		if (e.dirty && va(t) === ((i.metadata.flags & 2) == 2)) {
			if (i.matches === null) e.reset([]);
			else {
				let n = sg(t, r);
				e.reset(n, Pc), e.notifyOnChanges();
			}
			return !0;
		}
		return !1;
	}
	function T_() {
		return $h(w(), co());
	}
	function E_(e) {
		return ga(Ya(), Vi + e);
	}
	function D_(e, t) {
		return e << 17 | t << 2;
	}
	function O_(e) {
		return e >> 17 & 32767;
	}
	function k_(e) {
		return (e & 2) == 2;
	}
	function A_(e, t) {
		return e & 131071 | t << 17;
	}
	function j_(e) {
		return e | 2;
	}
	function M_(e) {
		return (e & 131068) >> 2;
	}
	function N_(e, t) {
		return e & -131069 | t << 2;
	}
	function P_(e) {
		return (e & 1) == 1;
	}
	function F_(e) {
		return e | 1;
	}
	function I_(e, t, n, r, i, a) {
		let o = a ? t.classBindings : t.styleBindings, s = O_(o), c = M_(o);
		e[r] = n;
		let l = !1, u;
		if (Array.isArray(n)) {
			let e = n;
			u = e[1], (u === null || Ar(e, u) > 0) && (l = !0);
		} else u = n;
		if (i) {
			if (c !== 0) {
				let t = O_(e[s + 1]);
				e[r + 1] = D_(t, s), t !== 0 && (e[t + 1] = N_(e[t + 1], r)), e[s + 1] = A_(e[s + 1], r);
			} else e[r + 1] = D_(s, 0), s !== 0 && (e[s + 1] = N_(e[s + 1], r)), s = r;
		} else e[r + 1] = D_(c, 0), s === 0 ? s = r : e[c + 1] = N_(e[c + 1], r), c = r;
		l && (e[r + 1] = j_(e[r + 1])), R_(e, u, r, !0), R_(e, u, r, !1), L_(t, u, e, r, a), o = D_(s, c), a ? t.classBindings = o : t.styleBindings = o;
	}
	function L_(e, t, n, r, i) {
		let a = i ? e.residualClasses : e.residualStyles;
		a != null && typeof t == "string" && Ar(a, t) >= 0 && (n[r + 1] = F_(n[r + 1]));
	}
	function R_(e, t, n, r) {
		let i = e[n + 1], a = t === null, o = r ? O_(i) : M_(i), s = !1;
		for (; o !== 0 && (s === !1 || a);) {
			let n = e[o], i = e[o + 1];
			z_(n, t) && (s = !0, e[o + 1] = r ? F_(i) : j_(i)), o = r ? O_(i) : M_(i);
		}
		s && (e[n + 1] = r ? j_(i) : F_(i));
	}
	function z_(e, t) {
		return e === null || t == null || (Array.isArray(e) ? e[1] : e) === t ? !0 : Array.isArray(e) && typeof t == "string" ? Ar(e, t) >= 0 : !1;
	}
	var B_ = {
		textEnd: 0,
		key: 0,
		keyEnd: 0,
		value: 0,
		valueEnd: 0
	};
	function V_(e) {
		return e.substring(B_.key, B_.keyEnd);
	}
	function H_(e) {
		return W_(e), U_(e, G_(e, 0, B_.textEnd));
	}
	function U_(e, t) {
		let n = B_.textEnd;
		return n === t ? -1 : (t = B_.keyEnd = K_(e, B_.key = t, n), G_(e, t, n));
	}
	function W_(e) {
		B_.key = 0, B_.keyEnd = 0, B_.value = 0, B_.valueEnd = 0, B_.textEnd = e.length;
	}
	function G_(e, t, n) {
		for (; t < n && e.charCodeAt(t) <= 32;) t++;
		return t;
	}
	function K_(e, t, n) {
		for (; t < n && e.charCodeAt(t) > 32;) t++;
		return t;
	}
	function q_(e, t, n) {
		return Y_(e, t, n, !1), q_;
	}
	function J(e, t) {
		return Y_(e, t, null, !0), J;
	}
	function Y(e) {
		X_(ov, J_, e, !0);
	}
	function J_(e, t) {
		for (let n = H_(t); n >= 0; n = U_(t, n)) Or(e, V_(t), !0);
	}
	function Y_(e, t, n, r) {
		let i = w(), a = Ha(), o = no(2);
		if (a.firstUpdatePass && Q_(a, e, o, r), t !== Hu && Pm(i, o, t)) {
			let s = a.data[bo()];
			cv(a, s, i, i[wi], e, i[o + 1] = dv(t, n), r, o);
		}
	}
	function X_(e, t, n, r) {
		let i = Ha(), a = no(2);
		i.firstUpdatePass && Q_(i, null, a, r);
		let o = w();
		if (n !== Hu && Pm(o, a, n)) {
			let s = i.data[bo()];
			if (fv(s, r) && !Z_(i, a)) {
				let e = r ? s.classesWithoutHost : s.stylesWithoutHost;
				e !== null && (n = Dn(e, n || "")), d_(i, s, o, n, r);
			} else sv(i, s, o, o[wi], o[a + 1], o[a + 1] = av(e, t, n), r, a);
		}
	}
	function Z_(e, t) {
		return t >= e.expandoStartIndex;
	}
	function Q_(e, t, n, r) {
		let i = e.data;
		if (i[n + 1] === null) {
			let a = i[bo()], o = Z_(e, n);
			fv(a, r) && t === null && !o && (t = !1), t = $_(i, a, t, r), I_(i, a, t, n, o, r);
		}
	}
	function $_(e, t, n, r) {
		let i = so(e), a = r ? t.residualClasses : t.residualStyles;
		if (i === null) (r ? t.classBindings : t.styleBindings) === 0 && (n = rv(null, e, t, n, r), n = iv(n, t.attrs, r), a = null);
		else {
			let o = t.directiveStylingLast;
			if (o === -1 || e[o] !== i) {
				if (n = rv(i, e, t, n, r), a === null) {
					let n = ev(e, t, r);
					n !== void 0 && Array.isArray(n) && (n = rv(null, e, t, n[1], r), n = iv(n, t.attrs, r), tv(e, t, r, n));
				} else a = nv(e, t, r);
			}
		}
		return a !== void 0 && (r ? t.residualClasses = a : t.residualStyles = a), n;
	}
	function ev(e, t, n) {
		let r = n ? t.classBindings : t.styleBindings;
		if (M_(r) !== 0) return e[O_(r)];
	}
	function tv(e, t, n, r) {
		let i = n ? t.classBindings : t.styleBindings;
		e[O_(i)] = r;
	}
	function nv(e, t, n) {
		let r, i = t.directiveEnd;
		for (let a = 1 + t.directiveStylingLast; a < i; a++) {
			let t = e[a].hostAttrs;
			r = iv(r, t, n);
		}
		return iv(r, t.attrs, n);
	}
	function rv(e, t, n, r, i) {
		let a = null, o = n.directiveEnd, s = n.directiveStylingLast;
		for (s === -1 ? s = n.directiveStart : s++; s < o && (a = t[s], r = iv(r, a.hostAttrs, i), a !== e);) s++;
		return e !== null && (n.directiveStylingLast = s), r;
	}
	function iv(e, t, n) {
		let r = n ? 1 : 2, i = -1;
		if (t !== null) for (let a = 0; a < t.length; a++) {
			let o = t[a];
			typeof o == "number" ? i = o : i === r && (Array.isArray(e) || (e = e === void 0 ? [] : ["", e]), Or(e, o, n ? !0 : t[++a]));
		}
		return e === void 0 ? null : e;
	}
	function av(e, t, n) {
		if (n == null || n === "") return Nr;
		let r = [], i = bl(n);
		if (Array.isArray(i)) for (let t = 0; t < i.length; t++) e(r, i[t], !0);
		else if (i instanceof Set) for (let t of i) e(r, t, !0);
		else if (typeof i == "object") for (let t in i) Object.hasOwn(i, t) && e(r, t, i[t]);
		else typeof i == "string" && t(r, i);
		return r;
	}
	function ov(e, t, n) {
		let r = String(t);
		r !== "" && !r.includes(" ") && Or(e, r, n);
	}
	function sv(e, t, n, r, i, a, o, s) {
		i === Hu && (i = Nr);
		let c = 0, l = 0, u = 0 < i.length ? i[0] : null, d = 0 < a.length ? a[0] : null;
		for (; u !== null || d !== null;) {
			let f = c < i.length ? i[c + 1] : void 0, p = l < a.length ? a[l + 1] : void 0, m = null, h;
			u === d ? (c += 2, l += 2, f !== p && (m = d, h = p)) : d === null || u !== null && u < d ? (c += 2, m = u) : (l += 2, m = d, h = p), m !== null && cv(e, t, n, r, m, h, o, s), u = c < i.length ? i[c] : null, d = l < a.length ? a[l] : null;
		}
	}
	function cv(e, t, n, r, i, a, o, s) {
		if (!(t.type & 3)) return;
		let c = e.data, l = c[s + 1];
		uv(P_(l) ? lv(c, t, n, i, M_(l), o) : void 0) || (uv(a) || k_(l) && (a = lv(c, null, n, i, s, o)), qf(r, o, pa(bo(), n), i, a));
	}
	function lv(e, t, n, r, i, a) {
		let o = t === null, s;
		for (; i > 0;) {
			let t = e[i], a = Array.isArray(t), c = a ? t[1] : t, l = c === null, u = n[i + 1];
			u === Hu && (u = l ? Nr : void 0);
			let d = l ? kr(u, r) : c === r ? u : void 0;
			if (a && !uv(d) && (d = kr(t, r)), uv(d) && (s = d, o)) return s;
			let f = e[i + 1];
			i = o ? O_(f) : M_(f);
		}
		if (t !== null) {
			let e = a ? t.residualClasses : t.residualStyles;
			e != null && (s = kr(e, r));
		}
		return s;
	}
	function uv(e) {
		return e !== void 0;
	}
	function dv(e, t) {
		return e == null || e === "" || (typeof t == "string" ? e = bl(e) + t : typeof e == "object" && (e = En(bl(e)))), e;
	}
	function fv(e, t) {
		return !!(e.flags & (t ? 8 : 16));
	}
	function X(e, t = "") {
		let n = w(), r = Ha(), i = e + Vi, a = r.firstCreatePass ? mm(r, i, 1, t, null) : r.data[i], o = pv(r, n, a, t);
		n[i] = o, Eo() && Lf(r, n, o, a), Ka(a, !1);
	}
	var pv = (e, t, n, r) => (Do(!0), au(t[wi], r));
	function mv(e, t, n, r = "") {
		return Pm(e, to(), n) ? t + Qn(n) + r : Hu;
	}
	function hv(e, t, n, r, i, a = "") {
		let o = Fm(e, $a(), n, i);
		return no(2), o ? t + Qn(n) + r + Qn(i) + a : Hu;
	}
	function gv(e, t, n, r, i, a, o, s = "") {
		let c = Im(e, $a(), n, i, o);
		return no(3), c ? t + Qn(n) + r + Qn(i) + a + Qn(o) + s : Hu;
	}
	function Z(e) {
		return Q("", e), Z;
	}
	function Q(e, t, n) {
		let r = w(), i = mv(r, e, t, n);
		return i !== Hu && yv(r, bo(), i), Q;
	}
	function _v(e, t, n, r, i) {
		let a = w(), o = hv(a, e, t, n, r, i);
		return o !== Hu && yv(a, bo(), o), _v;
	}
	function vv(e, t, n, r, i, a, o) {
		let s = w(), c = gv(s, e, t, n, r, i, a, o);
		return c !== Hu && yv(s, bo(), c), vv;
	}
	function yv(e, t, n) {
		let r = pa(t, e);
		ou(e[wi], r, n);
	}
	function bv(e, t, n = "") {
		return mv(w(), e, t, n);
	}
	function xv(e, t, n) {
		let r = Ha();
		r.firstCreatePass && Sv(t, r.data, r.blueprint, $i(e), n);
	}
	function Sv(e, t, n, r, i) {
		if (e = An(e), Array.isArray(e)) for (let a = 0; a < e.length; a++) Sv(e[a], t, n, r, i);
		else {
			let a = Ha(), o = w(), s = Ua(), c = Jr(e) ? e : An(e.provide), l = oi(e), u = s.providerIndexes & 1048575, d = s.directiveStart, f = s.providerIndexes >> 20;
			if (Jr(e) || !e.multi) {
				let r = new Ks(l, i, qm, null), p = Tv(c, t, i ? u : u + f, d);
				p === -1 ? (hc(dc(s, o), a, c), Cv(a, e, t.length), t.push(c), s.directiveStart++, s.directiveEnd++, i && (s.providerIndexes += 1048576), n.push(r), o.push(r)) : (n[p] = r, o[p] = r);
			} else {
				let p = Tv(c, t, u + f, d), m = Tv(c, t, u, u + f), h = p >= 0 && n[p], g = m >= 0 && n[m];
				if (i && !g || !i && !h) {
					hc(dc(s, o), a, c);
					let u = kv(i ? Dv : Ev, n.length, i, r, l, e);
					!i && g && (n[m].providerFactory = u), Cv(a, e, t.length, 0), t.push(c), s.directiveStart++, s.directiveEnd++, i && (s.providerIndexes += 1048576), n.push(u), o.push(u);
				} else {
					let t = wv(n[i ? m : p], l, !i && r);
					Cv(a, e, p > -1 ? p : m, t);
				}
				!i && r && g && n[m].componentProviders++;
			}
		}
	}
	function Cv(e, t, n, r) {
		let i = Jr(t), a = Yr(t);
		if (i || a) {
			let o = (a ? An(t.useClass) : t).prototype.ngOnDestroy;
			if (o) {
				let a = e.destroyHooks ||= [];
				if (!i && t.multi) {
					let e = a.indexOf(n);
					e === -1 ? a.push(n, [r, o]) : a[e + 1].push(r, o);
				} else a.push(n, o);
			}
		}
	}
	function wv(e, t, n) {
		return n && e.componentProviders++, e.multi.push(t) - 1;
	}
	function Tv(e, t, n, r) {
		for (let i = n; i < r; i++) if (t[i] === e) return i;
		return -1;
	}
	function Ev(e, t, n, r, i) {
		return Ov(this.multi, []);
	}
	function Dv(e, t, n, r, i) {
		let a = this.multi, o;
		if (this.providerFactory) {
			let e = this.providerFactory.componentProviders, t = Sc(r, r[x], this.providerFactory.index, i);
			o = t.slice(0, e), Ov(a, o);
			for (let n = e; n < t.length; n++) o.push(t[n]);
		} else o = [], Ov(a, o);
		return o;
	}
	function Ov(e, t) {
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			t.push(r());
		}
		return t;
	}
	function kv(e, t, n, r, i, a) {
		let o = new Ks(e, n, qm, null);
		return o.multi = [], o.index = t, o.componentProviders = 0, wv(o, i, r && !n), o;
	}
	function Av(e, t) {
		return (n) => {
			n.providersResolver = (t, n) => xv(t, n ? n(e) : e, !1), t && (n.viewProvidersResolver = (e, n) => xv(e, n ? n(t) : t, !0));
		};
	}
	function jv(e, t) {
		let n = Qa() + e, r = w();
		return r[n] === Hu ? Mm(r, n, t()) : Nm(r, n);
	}
	function Mv(e, t, n) {
		return Fv(w(), Qa(), e, t, n);
	}
	function Nv(e, t, n, r) {
		return Iv(w(), Qa(), e, t, n, r);
	}
	function Pv(e, t) {
		let n = e[t];
		return n === Hu ? void 0 : n;
	}
	function Fv(e, t, n, r, i, a) {
		let o = t + n;
		return Pm(e, o, i) ? Mm(e, o + 1, a ? r.call(a, i) : r(i)) : Pv(e, o + 1);
	}
	function Iv(e, t, n, r, i, a, o) {
		let s = t + n;
		return Fm(e, s, i, a) ? Mm(e, s + 2, o ? r.call(o, i, a) : r(i, a)) : Pv(e, s + 2);
	}
	function Lv(e, t) {
		return pm(e, t);
	}
	var Rv = (() => {
		class e {
			applicationErrorHandler = b(as);
			appRef = b(Fg);
			taskService = b(Ro);
			ngZone = b(Uo);
			zonelessEnabled = b(_s);
			tracing = b(jd, { optional: !0 });
			zoneIsDefined = typeof Zone < "u" && !!Zone.root.run;
			schedulerTickApplyArgs = [{ data: { __scheduler_tick__: !0 } }];
			subscriptions = new He();
			innerNgZone = this.zoneIsDefined ? this.ngZone._inner ?? null : null;
			scheduleInRootZone = !this.zonelessEnabled && this.zoneIsDefined && (b(vs, { optional: !0 }) ?? !1);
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
				let t = this.useMicrotaskScheduler ? Vo : Bo;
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
			static ɵprov = Ac({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})();
	function zv() {
		return [
			{
				provide: gs,
				useExisting: Rv
			},
			{
				provide: Uo,
				useClass: Zo
			},
			{
				provide: _s,
				useValue: !0
			}
		];
	}
	function Bv(e, t) {
		return _e(e, t?.equal);
	}
	var Vv = (() => {
		class e {
			static __NG_ELEMENT_ID__ = Hv;
		}
		return e;
	})();
	function Hv(e) {
		return Uv(Ua(), w(), (e & 16) == 16);
	}
	function Uv(e, t, n) {
		if (Zi(e) && !n) {
			let n = _a(e.index, t);
			return new cm(n, n);
		}
		if (e.type & 175) {
			let e = t[Oi];
			return new cm(e, t);
		}
		return null;
	}
	var Wv = (() => {
		class e {
			zone = b(Uo);
			changeDetectionScheduler = b(gs);
			applicationRef = b(Fg);
			applicationErrorHandler = b(as);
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
			static ɵprov = Ac({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), Gv = new Bn("", { factory: () => !1 });
	function Kv({ ngZoneFactory: e, scheduleInRootZone: t }) {
		return e ??= () => new Uo(c(s({}, Jv()), { scheduleInRootZone: t })), [
			{
				provide: _s,
				useValue: !1
			},
			{
				provide: Uo,
				useFactory: e
			},
			{
				provide: Pr,
				multi: !0,
				useFactory: () => {
					let e = b(Wv, { optional: !0 });
					return () => e.initialize();
				}
			},
			{
				provide: Pr,
				multi: !0,
				useFactory: () => {
					let e = b(Yv);
					return () => {
						e.initialize();
					};
				}
			},
			{
				provide: vs,
				useValue: t ?? Io
			}
		];
	}
	function qv(e) {
		let t = e?.scheduleInRootZone, n = Kv({
			ngZoneFactory: () => {
				let n = Jv(e);
				return n.scheduleInRootZone = t, n.shouldCoalesceEventChangeDetection && Nd("NgZone_CoalesceEvent"), new Uo(n);
			},
			scheduleInRootZone: t
		});
		return Rr([{
			provide: Gv,
			useValue: !0
		}, n]);
	}
	function Jv(e) {
		return {
			enableLongStackTrace: !1,
			shouldCoalesceEventChangeDetection: e?.eventCoalescing ?? !1,
			shouldCoalesceRunChangeDetection: e?.runCoalescing ?? !1
		};
	}
	var Yv = (() => {
		class e {
			subscription = new He();
			initialized = !1;
			zone = b(Uo);
			pendingTasks = b(Ro);
			initialize() {
				if (this.initialized) return;
				this.initialized = !0;
				let e = null;
				this.zone.isStable || this.zone.hasPendingMacrotasks || this.zone.hasPendingMicrotasks || (e = this.pendingTasks.add()), this.zone.runOutsideAngular(() => {
					this.subscription.add(this.zone.onStable.subscribe(() => {
						Uo.assertNotInAngularZone(), queueMicrotask(() => {
							e !== null && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (this.pendingTasks.remove(e), e = null);
						});
					}));
				}), this.subscription.add(this.zone.onUnstable.subscribe(() => {
					Uo.assertInAngularZone(), e ??= this.pendingTasks.add();
				}));
			}
			ngOnDestroy() {
				this.subscription.unsubscribe();
			}
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵprov = Ac({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), Xv = new Bn(""), Zv = new Bn("");
	function Qv(e) {
		return !e.moduleRef;
	}
	function $v(e) {
		let t = Qv(e) ? e.r3Injector : e.moduleRef.injector, n = t.get(Uo);
		return n.run(() => {
			Qv(e) ? e.r3Injector.resolveInjectorInitializers() : e.moduleRef.resolveInjectorInitializers();
			let r = t.get(as), i;
			if (n.runOutsideAngular(() => {
				i = n.onError.subscribe({ next: r });
			}), Qv(e)) {
				let n = () => t.destroy(), r = e.platformInjector.get(Xv);
				r.add(n), t.onDestroy(() => {
					i.unsubscribe(), r.delete(n);
				});
			} else {
				let t = () => e.moduleRef.destroy(), n = e.platformInjector.get(Xv);
				n.add(t), e.moduleRef.onDestroy(() => {
					Lg(e.allPlatformModules, e.moduleRef), i.unsubscribe(), n.delete(t);
				});
			}
			let a = (e, n) => {
				if (!t.destroyed) {
					if (!t.get(Zv, !0)) {
						n?.();
						return;
					}
					e();
				}
			};
			return ty(r, n, t, () => {
				let n = t.get(Ro), r = n.add(), i = t.get(wg);
				if (Qv(e)) {
					let o = t.get(Fg);
					return i.runInitializers(), i.donePromise.then(() => (a(() => {
						e.rootComponent !== void 0 && o.bootstrap(e.rootComponent);
					}), o)).finally(() => {
						n.remove(r);
					});
				}
				return i.runInitializers(), i.donePromise.then(() => (a(() => ey?.(e.moduleRef, e.allPlatformModules), () => e.allPlatformModules.push(e.moduleRef)), e.moduleRef)).finally(() => {
					n.remove(r);
				});
			});
		});
	}
	var ey;
	function ty(e, t, n, r) {
		try {
			let i = r();
			return cg(i) ? i.catch((r) => {
				throw n.destroyed || t.runOutsideAngular(() => e(r)), r;
			}) : i;
		} catch (r) {
			throw n.destroyed || t.runOutsideAngular(() => e(r)), r;
		}
	}
	var ny = null;
	function ry(e = [], t) {
		return jo.create({
			name: t,
			providers: [
				{
					provide: Xr,
					useValue: "platform"
				},
				{
					provide: Xv,
					useValue: /* @__PURE__ */ new Set([() => ny = null])
				},
				...e
			]
		});
	}
	function iy(e = []) {
		if (ny) return ny;
		let t = ry(e);
		return ny = t, Ng(), ay(t), t;
	}
	function ay(e) {
		let t = e.get(ds, null);
		pi(e, () => {
			t?.forEach((e) => e());
		});
	}
	function oy(e) {
		let { rootComponent: t, appProviders: n, platformProviders: r, platformRef: i } = e;
		Is(Cs.BootstrapApplicationStart);
		try {
			let e = i?.injector ?? iy(r), a = new dg({
				providers: [
					zv(),
					os,
					...n || []
				],
				parent: e,
				debugName: "",
				runEnvironmentInitializers: !1
			});
			if (i?.destroyed) {
				let e = a.injector.get(Fg);
				return a.injector.destroy(), Promise.resolve(e);
			}
			return $v({
				r3Injector: a.injector,
				platformInjector: e,
				rootComponent: t
			});
		} catch (e) {
			return Promise.reject(e);
		} finally {
			Is(Cs.BootstrapApplicationEnd);
		}
	}
	function $(e) {
		return typeof e == "boolean" ? e : e != null && e !== "false";
	}
	function sy(e, t = NaN) {
		return !isNaN(parseFloat(e)) && !isNaN(Number(e)) ? Number(e) : t;
	}
	function cy(e, t) {
		let n = Jn(e), r = t.elementInjector || ei(), i = new Ch(n).create(r, t.projectableNodes, t.hostElement, t.environmentInjector, t.directives, t.bindings);
		return t.onError && (i.hostView._lView[Bi] = t.onError), i;
	}
	function ly(e) {
		let t = Jn(e);
		if (!t) return null;
		let n = new Ch(t);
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
	function uy() {
		return !1;
	}
	var dy = null;
	function fy() {
		return dy;
	}
	function py(e) {
		dy ??= e;
	}
	var my = class {}, hy = (() => {
		class e {
			_viewContainerRef;
			_viewRef = null;
			ngTemplateOutletContext = null;
			ngTemplateOutlet = null;
			ngTemplateOutletInjector = null;
			injector = b(jo);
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
				return new (t || e)(qm(Ah));
			};
			static ɵdir = vg({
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
				features: [Ds]
			});
		}
		return e;
	})(), gy = (() => {
		class e {
			static ɵfac = function(t) {
				return new (t || e)();
			};
			static ɵmod = hg({ type: e });
			static ɵinj = Nn({});
		}
		return e;
	})();
	function _y(e, t) {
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
	var vy = "browser";
	function yy(e) {
		return e === vy;
	}
	var by = class {
		_doc;
		constructor(e) {
			this._doc = e;
		}
		manager;
	}, xy = (() => {
		class e extends by {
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
				return new (t || e)(hr(Mo));
			};
			static ɵprov = Mn({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), Sy = new Bn(""), Cy = (() => {
		class e {
			_zone;
			_plugins;
			_eventNameToPlugin = /* @__PURE__ */ new Map();
			constructor(e, t) {
				this._zone = t, e.forEach((e) => {
					e.manager = this;
				});
				let n = e.filter((e) => !(e instanceof xy));
				this._plugins = n.slice().reverse();
				let r = e.find((e) => e instanceof xy);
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
				if (t = this._plugins.find((t) => t.supports(e)), !t) throw new Sn(-5101, !1);
				return this._eventNameToPlugin.set(e, t), t;
			}
			static ɵfac = function(t) {
				return new (t || e)(hr(Sy), hr(Uo));
			};
			static ɵprov = Mn({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), wy = "ng-app-id";
	function Ty(e) {
		for (let t of e) t.remove();
	}
	function Ey(e, t) {
		let n = t.createElement("style");
		return n.textContent = e, n;
	}
	function Dy(e, t, n, r) {
		let i = e.head?.querySelectorAll(`style[${wy}="${t}"],link[${wy}="${t}"]`);
		if (!i || i.length === 0) return !1;
		for (let e of i) e.removeAttribute(wy), e instanceof HTMLLinkElement ? r.set(e.href.slice(e.href.lastIndexOf("/") + 1), {
			usage: 0,
			elements: [e]
		}) : e.textContent && n.set(e.textContent, {
			usage: 0,
			elements: [e]
		});
		return !0;
	}
	function Oy(e, t) {
		let n = t.createElement("link");
		return n.setAttribute("rel", "stylesheet"), n.setAttribute("href", e), n;
	}
	var ky = (() => {
		class e {
			doc;
			appId;
			nonce;
			inline = /* @__PURE__ */ new Map();
			external = /* @__PURE__ */ new Map();
			hosts = /* @__PURE__ */ new Set();
			constructor(e, t, n, r = {}) {
				this.doc = e, this.appId = t, this.nonce = n, Dy(e, t, this.inline, this.external) && this.hosts.add(e.head);
			}
			addStyles(e, t) {
				for (let t of e) this.addUsage(t, this.inline, Ey);
				t?.forEach((e) => this.addUsage(e, this.external, Oy));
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
				n && (n.usage--, n.usage <= 0 && (Ty(n.elements), t.delete(e)));
			}
			ngOnDestroy() {
				for (let [, { elements: e }] of [...this.inline, ...this.external]) Ty(e);
				this.hosts.clear();
			}
			addHost(e) {
				if (!this.hosts.has(e)) {
					this.hosts.add(e);
					for (let [t, { elements: n }] of this.inline) n.push(this.addElement(e, Ey(t, this.doc)));
					for (let [t, { elements: n }] of this.external) n.push(this.addElement(e, Oy(t, this.doc)));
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
				return new (t || e)(hr(Mo), hr(ls), hr(ps, 8), hr(fs));
			};
			static ɵprov = Mn({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), Ay = {
		svg: "http://www.w3.org/2000/svg",
		xhtml: "http://www.w3.org/1999/xhtml",
		xlink: "http://www.w3.org/1999/xlink",
		xml: "http://www.w3.org/XML/1998/namespace",
		xmlns: "http://www.w3.org/2000/xmlns/",
		math: "http://www.w3.org/1998/Math/MathML"
	}, jy = /%COMP%/g, My = "%COMP%", Ny = `_nghost-${My}`, Py = `_ngcontent-${My}`, Fy = !0, Iy = new Bn("", { factory: () => Fy }), Ly = new Bn("");
	function Ry(e) {
		return Py.replace(jy, e);
	}
	function zy(e) {
		return Ny.replace(jy, e);
	}
	function By(e, t) {
		return t.map((t) => t.replace(jy, e));
	}
	var Vy = (() => {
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
				this.eventManager = e, this.sharedStylesHost = t, this.appId = n, this.removeStylesOnCompDestroy = r, this.doc = i, this.ngZone = a, this.nonce = o, this.tracingService = s, this.cssVarNamespace = c ?? "", this.defaultRenderer = new Hy(e, i, a, this.tracingService, this.cssVarNamespace);
			}
			createRenderer(e, t) {
				if (!e || !t) return this.defaultRenderer;
				let n = this.getOrCreateRenderer(e, t);
				return n instanceof Ky ? n.applyToHost(e) : n instanceof Gy && n.applyStyles(), n;
			}
			getOrCreateRenderer(e, t) {
				let n = this.rendererByCompId, r = n.get(t.id);
				if (!r) {
					let i = this.doc, a = this.ngZone, o = this.eventManager, s = this.sharedStylesHost, c = this.removeStylesOnCompDestroy, l = this.tracingService;
					switch (t.encapsulation) {
						case vl.Emulated:
							r = new Ky(o, s, t, this.appId, c, i, a, l, this.cssVarNamespace);
							break;
						case vl.ShadowDom: return new Wy(o, e, t, i, a, this.nonce, l, this.cssVarNamespace, s);
						case vl.ExperimentalIsolatedShadowDom: return new Wy(o, e, t, i, a, this.nonce, l, this.cssVarNamespace);
						default: r = new Gy(o, s, t, c, i, a, l, this.cssVarNamespace);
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
				return new (t || e)(hr(Cy), hr(Gm), hr(ls), hr(Iy), hr(Mo), hr(Uo), hr(ps), hr(jd, 8), hr(Ly, 8));
			};
			static ɵprov = Mn({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})(), Hy = class {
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
			return t ? this.doc.createElementNS(Ay[t] || t, e) : this.doc.createElement(e);
		}
		createComment(e) {
			return this.doc.createComment(e);
		}
		createText(e) {
			return this.doc.createTextNode(e);
		}
		appendChild(e, t) {
			(Uy(e) ? e.content : e).appendChild(t);
		}
		insertBefore(e, t, n) {
			if (e) {
				let r = Uy(e) ? e.content : e;
				try {
					r.insertBefore(t, n);
				} catch (e) {
					throw n != null && n.parentNode !== r ? new Sn(-5106, !1) : e;
				}
			}
		}
		removeChild(e, t) {
			t.remove();
		}
		selectRootElement(e, t) {
			let n = typeof e == "string" ? this.doc.querySelector(e) : e;
			if (!n) throw new Sn(-5104, !1);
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
				let i = Ay[r];
				i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n);
			} else e.setAttribute(t, n);
		}
		removeAttribute(e, t, n) {
			if (n) {
				let r = Ay[n];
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
			i && (t = t.replace("%NS%", this.cssVarNamespace)), i || r & (Uu.DashCase | Uu.Important) ? e.style.setProperty(t, n, r & Uu.Important ? "important" : "") : e.style[t] = n;
		}
		removeStyle(e, t, n) {
			let r = t.startsWith("--");
			r && (t = t.replace("%NS%", this.cssVarNamespace)), r || n & Uu.DashCase ? e.style.removeProperty(t) : e.style[t] = "";
		}
		setProperty(e, t, n) {
			e != null && (e[t] = n);
		}
		setValue(e, t) {
			e.nodeValue = t;
		}
		listen(e, t, n, r) {
			if (typeof e == "string" && (e = fy().getGlobalEventTarget(this.doc, e), !e)) throw new Sn(-5102, !1);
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
	function Uy(e) {
		return e.tagName === "TEMPLATE" && e.content !== void 0;
	}
	var Wy = class extends Hy {
		hostEl;
		sharedStylesHost;
		shadowRoot;
		constructor(e, t, n, r, i, a, o, s, c) {
			super(e, r, i, o, s), this.hostEl = t, this.sharedStylesHost = c, this.shadowRoot = t.attachShadow({ mode: "open" }), this.sharedStylesHost && this.sharedStylesHost.addHost(this.shadowRoot);
			let l = n.styles;
			l = By(n.id, l).map((e) => e.replace(/%NS%/g, s));
			for (let e of l) {
				let t = document.createElement("style");
				a && t.setAttribute("nonce", a), t.textContent = e, this.shadowRoot.appendChild(t);
			}
			let u = n.getExternalStyles?.();
			if (u) for (let e of u) {
				let t = Oy(e, r);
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
	}, Gy = class extends Hy {
		sharedStylesHost;
		removeStylesOnCompDestroy;
		styles;
		styleUrls;
		constructor(e, t, n, r, i, a, o, s, c) {
			super(e, i, a, o, s), this.sharedStylesHost = t, this.removeStylesOnCompDestroy = r;
			let l = n.styles, u = c ? By(c, l) : l;
			this.styles = u.map((e) => e.replace(/%NS%/g, s)), this.styleUrls = n.getExternalStyles?.(c);
		}
		applyStyles() {
			this.sharedStylesHost.addStyles(this.styles, this.styleUrls);
		}
		destroy() {
			this.removeStylesOnCompDestroy && nd.size === 0 && this.sharedStylesHost.removeStyles(this.styles, this.styleUrls);
		}
	}, Ky = class extends Gy {
		contentAttr;
		hostAttr;
		constructor(e, t, n, r, i, a, o, s, c) {
			let l = r + "-" + n.id;
			super(e, t, n, i, a, o, s, c, l), this.contentAttr = Ry(l), this.hostAttr = zy(l);
		}
		applyToHost(e) {
			this.applyStyles(), this.setAttribute(e, this.hostAttr, "");
		}
		createElement(e, t) {
			let n = super.createElement(e, t);
			return super.setAttribute(n, this.contentAttr, ""), n;
		}
	}, qy = class e extends my {
		supportsDOMEvents = !0;
		static makeCurrent() {
			py(new e());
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
			return t ||= this.getDefaultDocument(), t.createElement(e);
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
			let t = Yy();
			return t == null ? null : Xy(t);
		}
		resetBaseElement() {
			Jy = null;
		}
		getUserAgent() {
			return window.navigator.userAgent;
		}
		getCookie(e) {
			return _y(document.cookie, e);
		}
	}, Jy = null;
	function Yy() {
		return Jy ||= document.head.querySelector("base"), Jy ? Jy.getAttribute("href") : null;
	}
	function Xy(e) {
		return new URL(e, document.baseURI).pathname;
	}
	var Zy = [
		"alt",
		"control",
		"meta",
		"shift"
	], Qy = {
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
	}, $y = {
		alt: (e) => e.altKey,
		control: (e) => e.ctrlKey,
		meta: (e) => e.metaKey,
		shift: (e) => e.shiftKey
	}, eb = (() => {
		class e extends by {
			constructor(e) {
				super(e);
			}
			supports(t) {
				return e.parseEventName(t) != null;
			}
			addEventListener(t, n, r, i) {
				let a = e.parseEventName(n), o = e.eventCallback(a.fullKey, r, this.manager.getZone());
				return this.manager.getZone().runOutsideAngular(() => fy().onAndCancel(t, a.domEventName, o, i));
			}
			static parseEventName(t) {
				let n = t.toLowerCase().split("."), r = n.shift();
				if (n.length === 0 || r !== "keydown" && r !== "keyup") return null;
				let i = e._normalizeKey(n.pop()), a = "", o = n.indexOf("code");
				if (o > -1 && (n.splice(o, 1), a = "code."), Zy.forEach((e) => {
					let t = n.indexOf(e);
					t > -1 && (n.splice(t, 1), a += e + ".");
				}), a += i, n.length != 0 || i.length === 0) return null;
				let s = {};
				return s.domEventName = r, s.fullKey = a, s;
			}
			static matchEventFullKeyCode(e, t) {
				let n = Qy[e.key] || e.key, r = "";
				return t.indexOf("code.") > -1 && (n = e.code, r = "code."), n == null || !n ? !1 : (n = n.toLowerCase(), n === " " ? n = "space" : n === "." && (n = "dot"), Zy.forEach((t) => {
					if (t !== n) {
						let n = $y[t];
						n(e) && (r += t + ".");
					}
				}), r += n, r === t);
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
				return new (t || e)(hr(Mo));
			};
			static ɵprov = Mn({
				token: e,
				factory: e.ɵfac
			});
		}
		return e;
	})();
	function tb(e, t, n) {
		return u(this, null, function* () {
			return oy(s({ rootComponent: e }, rb(t, n)));
		});
	}
	function nb(e, t) {
		return u(this, null, function* () {
			return oy(rb(e, t));
		});
	}
	function rb(e, t) {
		return {
			platformRef: t?.platformRef,
			appProviders: [...cb, ...e?.providers ?? []],
			platformProviders: sb
		};
	}
	function ib() {
		qy.makeCurrent();
	}
	function ab() {
		return new ts();
	}
	function ob() {
		return il(document), document;
	}
	var sb = [
		{
			provide: fs,
			useValue: vy
		},
		{
			provide: ds,
			useValue: ib,
			multi: !0
		},
		{
			provide: Mo,
			useFactory: ob
		}
	], cb = [
		{
			provide: Xr,
			useValue: "root"
		},
		{
			provide: ts,
			useFactory: ab
		},
		{
			provide: Sy,
			useClass: xy,
			multi: !0
		},
		{
			provide: Sy,
			useClass: eb,
			multi: !0
		},
		Vy,
		{
			provide: Gm,
			useClass: ky
		},
		{
			provide: ky,
			useExisting: Gm
		},
		Cy,
		{
			provide: Tm,
			useExisting: Vy
		},
		[]
	], lb = class e {
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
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
					e & 1 && (z(0, "div", 0)(1, "h1", 1), X(2, "DGUV Angular Elements"), B(), z(3, "p", 2), X(4, "Component demos moved to Storybook."), B()());
				},
				dependencies: [gy],
				styles: [".shell[_ngcontent-%COMP%]{height:100dvh;display:flex;align-items:center;justify-content:center;padding:2rem;text-align:center}.title[_ngcontent-%COMP%]{margin:0;font-size:2rem}.subtitle[_ngcontent-%COMP%]{margin:.75rem 0 0}"],
				changeDetection: 1
			});
		}
	}, ub = { schedule(e, t) {
		let n = setTimeout(e, t);
		return () => clearTimeout(n);
	} };
	function db(e) {
		return e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
	}
	function fb(e) {
		return !!e && e.nodeType === Node.ELEMENT_NODE;
	}
	var pb;
	function mb(e, t) {
		if (!pb) {
			let e = Element.prototype;
			pb = e.matches || e.matchesSelector || e.mozMatchesSelector || e.msMatchesSelector || e.oMatchesSelector || e.webkitMatchesSelector;
		}
		return e.nodeType === Node.ELEMENT_NODE && pb.call(e, t);
	}
	function hb(e) {
		let t = {};
		return e.forEach(({ propName: e, templateName: n, transform: r }) => {
			t[db(n)] = [e, r];
		}), t;
	}
	function gb(e, t) {
		return ly(e).inputs;
	}
	function _b(e, t) {
		let n = e.childNodes, r = t.map(() => []), i = -1;
		t.some((e, t) => e === "*" && (i = t, !0));
		for (let e = 0, a = n.length; e < a; ++e) {
			let a = n[e], o = vb(a, t, i);
			o !== -1 && r[o].push(a);
		}
		return r;
	}
	function vb(e, t, n) {
		let r = n;
		return fb(e) && t.some((t, n) => t !== "*" && mb(e, t) ? (r = n, !0) : !1), r;
	}
	var yb = 10, bb = class {
		component;
		componentMirror;
		inputMap = /* @__PURE__ */ new Map();
		constructor(e) {
			this.component = e, this.componentMirror = ly(e);
			for (let e of this.componentMirror.inputs) this.inputMap.set(e.propName, e.templateName);
		}
		create(e) {
			return new xb(this.component, e, this.inputMap);
		}
	}, xb = class {
		component;
		injector;
		inputMap;
		eventEmitters = new Ot(1);
		events = this.eventEmitters.pipe(bn((e) => yn(...e)));
		componentRef = null;
		scheduledDestroyFn = null;
		initialInputValues = /* @__PURE__ */ new Map();
		ngZone;
		elementZone;
		appRef;
		cdScheduler;
		constructor(e, t, n) {
			this.component = e, this.injector = t, this.inputMap = n, this.ngZone = this.injector.get(Uo), this.appRef = this.injector.get(Fg), this.cdScheduler = t.get(gs), this.elementZone = typeof Zone > "u" ? null : this.ngZone.run(() => Zone.current);
		}
		connect(e) {
			this.runInZone(() => {
				this.scheduledDestroyFn === null ? this.componentRef === null && this.initializeComponent(e) : (this.scheduledDestroyFn(), this.scheduledDestroyFn = null);
			});
		}
		disconnect() {
			this.runInZone(() => {
				this.componentRef === null || this.scheduledDestroyFn !== null || (this.scheduledDestroyFn = ub.schedule(() => {
					this.componentRef !== null && (this.componentRef.destroy(), this.componentRef = null);
				}, yb));
			});
		}
		getInputValue(e) {
			return this.runInZone(() => this.componentRef === null ? this.initialInputValues.get(e) : this.componentRef.instance[e]);
		}
		setInputValue(e, t) {
			this.componentRef === null ? this.initialInputValues.set(e, t) : this.runInZone(() => {
				this.componentRef.setInput(this.inputMap.get(e) ?? e, t), lm(this.componentRef.hostView) && (um(this.componentRef.changeDetectorRef), this.cdScheduler.notify(6));
			});
		}
		initializeComponent(e) {
			let t = jo.create({
				providers: [],
				parent: this.injector
			}), n = _b(e, ly(this.component).ngContentSelectors);
			this.componentRef = cy(this.component, {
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
			let t = ly(this.component).outputs.map(({ propName: t, templateName: n }) => {
				let r = e.instance[t];
				return new ht((e) => {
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
	}, Sb = class extends HTMLElement {
		ngElementEventsSubscription = null;
	};
	function Cb(e, t) {
		let n = gb(e), r = t.strategyFactory || new bb(e), i = hb(n);
		class a extends Sb {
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
					return n && xs(t) ? t() : t;
				},
				set(n) {
					this.ngElementStrategy.setInputValue(e, n, t);
				},
				configurable: !0,
				enumerable: !0
			});
		}), a;
	}
	var wb = ["*"], Tb = class e {
		constructor() {
			this.hostClass = "accordion";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-accordion"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 2 && Y(t.hostClass);
				},
				ngContentSelectors: wb,
				decls: 1,
				vars: 0,
				template: function(e, t) {
					e & 1 && (b_(), q(0));
				},
				styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column;width:100%}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	}, Eb = ["*"];
	function Db(e, t) {
		e & 1 && V(0, "i", 2);
	}
	function Ob(e, t) {
		e & 1 && V(0, "i", 2);
	}
	var kb = class e {
		constructor() {
			this.title = "", this.open = !1, this.iconPosition = "trailing", this.surface = "default", this.openChange = new D();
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
			this.ɵcmp = k({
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
				ngContentSelectors: Eb,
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
					e & 1 && (b_(), z(0, "details", 0), G("toggle", function(e) {
						return t.onToggle(e);
					}), z(1, "summary", 1), j(2, Db, 1, 0, "i", 2), z(3, "span", 3), X(4), B(), j(5, Ob, 1, 0, "i", 2), B(), z(6, "div", 4), q(7), B()()), e & 2 && (Y(t.itemClass), U("open", t.open), O(2), M(t.iconPosition === "leading" ? 2 : -1), O(2), Z(t.title), O(), M(t.iconPosition === "leading" ? -1 : 5));
				},
				styles: ["[_nghost-%COMP%]{display:block}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	};
	function Ab(e, t) {
		e & 1 && V(0, "i", 4), e & 2 && Y("ph ph-" + K().leadingIcon + " action-card-leading-icon");
	}
	function jb(e, t) {
		if (e & 1 && (z(0, "span", 3), X(1), B()), e & 2) {
			let e = K();
			O(), Z(e.subline);
		}
	}
	function Mb(e, t) {
		e & 1 && V(0, "i", 4), e & 2 && Y("ph ph-" + K().trailingIcon + " action-card-trailing-icon");
	}
	var Nb = class e {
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
			this.ɵcmp = k({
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
					e & 1 && (z(0, "a"), j(1, Ab, 1, 2, "i", 0), z(2, "span", 1)(3, "span", 2), X(4), B(), j(5, jb, 2, 1, "span", 3), B(), j(6, Mb, 1, 2, "i", 0), B()), e & 2 && (Y(t.cardClasses), A("href", t.disabled ? null : t.href, bu)("aria-disabled", t.disabled ? "true" : null), O(), M(t.leadingIcon ? 1 : -1), O(3), Z(t.title), O(), M(t.subline ? 5 : -1), O(), M(t.trailingIcon ? 6 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block;height:100%}"],
				changeDetection: 1
			});
		}
	}, Pb = class e {
		constructor() {
			this.href = "#", this.logoSrc = "", this.label = "";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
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
					e & 1 && (z(0, "a", 0), V(1, "img", 1)(2, "i", 2), B()), e & 2 && (A("href", t.href, bu), O(), U("src", t.logoSrc)("alt", t.label));
				},
				styles: ["[_nghost-%COMP%]{display:block;height:100%}"]
			});
		}
	}, Fb = ["*"], Ib = class e {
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
			this.ɵcmp = k({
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
				ngContentSelectors: Fb,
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
					e & 1 && (b_(), z(0, "button", 0), q(1), B()), e & 2 && (q_("--%NS%icon-interactive-icon-size", t.iconSizeStyle), U("type", t.type)("disabled", t.disabled), A("aria-label", t.label || null));
				},
				styles: ["[_nghost-%COMP%]{display:inline-flex}"],
				changeDetection: 1
			});
		}
	}, Lb = ["*"];
	function Rb(e, t) {
		if (e & 1 && (I(0, "p", 2), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.headline);
		}
	}
	function zb(e, t) {
		if (e & 1 && (I(0, "p", 3), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.text);
		}
	}
	function Bb(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-interactive-icon", 5), W("click", function() {
				return T(e), E(K().onClose());
			}), R(1, "i", 6), L();
		}
		e & 2 && F("label", K().closeLabel);
	}
	var Vb = {
		success: "color-uv-green",
		danger: "color-uv-red",
		info: "color-uv-teal",
		warning: "color-uv-orange",
		neutral: "color-neutral"
	}, Hb = {
		success: "ph-check-circle",
		danger: "ph-x-square",
		info: "ph-info",
		warning: "ph-warning",
		neutral: "ph-cloud-slash"
	}, Ub = class e {
		constructor() {
			this.intent = "info", this.headline = "", this.text = "", this.dismissible = !1, this.borderless = !1, this.elevated = !1, this.closeLabel = "Alert schließen", this.close = new D(), this.role = "alert";
		}
		get hostClasses() {
			let e = [
				"alert",
				"bg-highlight",
				Vb[this.intent]
			];
			return this.borderless && e.push("borderless"), this.elevated && e.push("elevated"), e.join(" ");
		}
		get resolvedIcon() {
			return Hb[this.intent];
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-alert"]],
				hostVars: 3,
				hostBindings: function(e, t) {
					e & 2 && (A("role", t.role), Y(t.hostClasses));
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
				ngContentSelectors: Lb,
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
					e & 1 && (b_(), R(0, "i", 0), I(1, "div", 1), j(2, Rb, 2, 1, "p", 2), j(3, zb, 2, 1, "p", 3), q(4), L(), j(5, Bb, 2, 1, "dguv-interactive-icon", 4)), e & 2 && (Y(bv("alert-icon ph-fill ", t.resolvedIcon)), O(2), M(t.headline ? 2 : -1), O(), M(t.text ? 3 : -1), O(2), M(t.dismissible ? 5 : -1));
				},
				dependencies: [gy, Ib],
				styles: ["[_nghost-%COMP%]{display:flex}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	}, Wb = new Bn(""), Gb = new Bn("");
	function Kb(e, t) {
		if (e & 1 && (z(0, "label", 0), X(1), B()), e & 2) {
			let e = K();
			A("for", e.inputId), O(), Z(e.label);
		}
	}
	function qb(e, t) {
		e & 1 && V(0, "i", 5), e & 2 && Y("ph ph-" + K().icon);
	}
	function Jb(e, t) {
		e & 1 && (Co(), z(0, "svg", 4), V(1, "path", 6), B());
	}
	function Yb(e, t) {
		e & 1 && X(0), e & 2 && Q(" ", K().label, " ");
	}
	var Xb = class e {
		constructor() {
			this.cdr = b(Vv), this.variant = "button-side", this.placeholder = "Suchbegriff eingeben", this.label = "Suchen", this.value = "", this.disabled = !1, this.formDisabled = !1, this.inputId = "dguv-search-input", this.ariaExpanded = null, this.valueChange = new D(), this.search = new D(), this.role = "search", this.onChange = () => {}, this.onTouched = () => {};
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-search"]],
				hostVars: 3,
				hostBindings: function(e, t) {
					e & 2 && (A("role", t.role), Y(t.hostClasses));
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (j(0, Kb, 2, 2, "label", 0), z(1, "input", 1), G("input", function(e) {
						return t.onInput(e);
					})("blur", function() {
						return t.onTouched();
					})("keydown.enter", function() {
						return t.submit();
					})("search", function(e) {
						return t.onNativeSearch(e);
					}), B(), z(2, "button", 2), G("click", function() {
						return t.submit();
					}), j(3, qb, 1, 2, "i", 3)(4, Jb, 2, 0, "svg", 4), j(5, Yb, 1, 1), B()), e & 2 && (M(t.label ? 0 : -1), O(), U("id", t.inputId)("value", t.value)("placeholder", t.placeholder)("disabled", t.isDisabled), A("role", t.inputRole ?? null)("aria-autocomplete", t.ariaAutocomplete ?? null)("aria-expanded", t.ariaExpanded)("aria-controls", t.ariaControls ?? null), O(), Y(t.buttonClasses), U("disabled", t.isDisabled), A("aria-label", t.iconOnly ? t.label : null), O(), M(t.icon ? 3 : 4), O(2), M(t.iconOnly ? -1 : 5));
				},
				styles: ["[_nghost-%COMP%]{display:flex}"],
				changeDetection: 1
			});
		}
	};
	function Zb(e, t) {
		if (e & 1 && R(0, "i", 7), e & 2) {
			let e = K(2).$implicit;
			Y("ph ph-" + e.categoryIcon);
		}
	}
	function Qb(e, t) {
		if (e & 1 && (I(0, "div", 3), j(1, Zb, 1, 2, "i", 6), X(2), L()), e & 2) {
			let e = K().$implicit;
			O(), M(e.categoryIcon ? 1 : -1), O(), Q(" ", e.category, " ");
		}
	}
	function $b(e, t) {
		if (e & 1 && R(0, "i", 9), e & 2) {
			let e = K().$implicit;
			A("aria-label", e.lockedLabel ?? "Gesperrt");
		}
	}
	function ex(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "a", 8), W("click", function() {
				let t = T(e).$implicit;
				return E(K(2).itemClick.emit(t));
			}), X(1), j(2, $b, 1, 1, "i", 9), L();
		}
		if (e & 2) {
			let e = t.$implicit;
			A("href", e.href ?? "#", bu), O(), Q(" ", e.label, " "), O(), M(e.locked ? 2 : -1);
		}
	}
	function tx(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "div", 10)(1, "button", 12), W("click", function() {
				T(e);
				let t = K(2).$implicit;
				return E(K().moreClick.emit(t));
			}), X(2), L()();
		}
		if (e & 2) {
			let e = K(2).$implicit;
			O(2), Q(" ", e.moreLabel, " ");
		}
	}
	function nx(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "div", 11)(1, "a", 13), W("click", function() {
				T(e);
				let t = K(2).$implicit;
				return E(K().moreClick.emit(t));
			}), R(2, "i", 14), X(3), L()();
		}
		if (e & 2) {
			let e = K(2).$implicit;
			O(), A("href", e.moreHref ?? "#", bu), O(2), Q(" ", e.moreLabel, " ");
		}
	}
	function rx(e, t) {
		if (e & 1 && j(0, tx, 3, 1, "div", 10)(1, nx, 4, 2, "div", 11), e & 2) {
			let e = K().$implicit;
			M(e.moreVariant === "button" ? 0 : 1);
		}
	}
	function ix(e, t) {
		if (e & 1 && (I(0, "div", 2), j(1, Qb, 3, 2, "div", 3), I(2, "div", 4), N(3, ex, 3, 3, "a", 5, t_), L(), j(5, rx, 2, 1), L()), e & 2) {
			let e = t.$implicit;
			O(), M(e.category ? 1 : -1), O(2), P(e.items), O(2), M(e.moreLabel ? 5 : -1);
		}
	}
	var ax = class e {
		constructor() {
			this.host = b(Nc), this.cdr = b(Vv), this.sections = [], this.placeholder = "Suchbegriff eingeben", this.label = "Die Intelligente Suche", this.value = "", this.inputId = "dguv-autosuggest-input", this.disabled = !1, this.formDisabled = !1, this.search = new D(), this.searchValueChange = new D(), this.itemClick = new D(), this.moreClick = new D(), this.hostClass = "autosuggest", this.isOpen = !1, this.onChange = () => {}, this.onTouched = () => {};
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-autosuggest"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 1 && W("keydown.escape", function() {
						return t.onEscape();
					})("click", function(e) {
						return t.onDocumentClick(e);
					}, wu), e & 2 && Y(t.hostClass);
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (I(0, "dguv-search", 0), W("valueChange", function(e) {
						return t.onValueChange(e);
					})("search", function(e) {
						return t.onSearch(e);
					})("focusout", function() {
						return t.onTouched();
					}), L(), I(1, "div", 1), N(2, ix, 6, 2, "div", 2, t_), L()), e & 2 && (F("inputId", t.inputId)("placeholder", t.placeholder)("label", t.label)("value", t.value)("disabled", t.isDisabled)("ariaExpanded", t.isOpen)("ariaControls", t.resultsId), O(), F("id", t.resultsId)("hidden", !t.isOpen), A("aria-label", t.label), O(), P(t.sections));
				},
				dependencies: [gy, Xb],
				styles: ["[_nghost-%COMP%]{display:block;position:relative;width:100%}"],
				changeDetection: 1
			});
		}
	};
	function ox(e, t) {
		if (e & 1 && (z(0, "span", 0), X(1), B()), e & 2) {
			let e = K();
			O(), Z(e.count);
		}
	}
	function sx(e, t) {
		e & 1 && V(0, "span", 1);
	}
	var cx = class e {
		constructor() {
			this.type = "dot", this.count = "";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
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
					e & 1 && j(0, ox, 2, 1, "span", 0)(1, sx, 1, 0, "span", 1), e & 2 && M(t.type === "count" ? 0 : 1);
				},
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	};
	function lx(e, t) {
		if (e & 1 && (z(0, "span", 1), X(1), B()), e & 2) {
			let e = K().$implicit;
			O(), Z(e.label);
		}
	}
	function ux(e, t) {
		if (e & 1 && (z(0, "a", 2), X(1), B()), e & 2) {
			let e = K().$implicit;
			A("href", e.href || null, bu), O(), Z(e.label);
		}
	}
	function dx(e, t) {
		if (e & 1 && (z(0, "li"), j(1, lx, 2, 1, "span", 1)(2, ux, 2, 2, "a", 2), B()), e & 2) {
			let e = t.$index, n = t.$count;
			O(), M(e === n - 1 ? 1 : 2);
		}
	}
	var fx = class e {
		constructor() {
			this.items = [], this.ariaLabel = "Breadcrumb";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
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
					e & 1 && (z(0, "nav", 0)(1, "ol"), N(2, dx, 3, 1, "li", null, t_), B()()), e & 2 && (A("aria-label", t.ariaLabel), O(2), P(t.items));
				},
				dependencies: [gy],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, px = "(prefers-reduced-motion: reduce)";
	function mx(e, t = {}) {
		if (!e || e.dataset.inpageNavSpyReady === "true") return null;
		e.dataset.inpageNavSpyReady = "true";
		let n = e.ownerDocument, r = n.defaultView, i = typeof t.onChange == "function" ? t.onChange : null, a = Array.from(e.querySelectorAll("a.inpage-nav-link")).map((e) => {
			let t = e.getAttribute("href") ?? "";
			if (!t.startsWith("#") || t.length < 2) return null;
			let r;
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
			let a = !r.matchMedia(px).matches;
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
			d = 0, e.isConnected ? (f = !0, !l && _(m())) : f && ae();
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
		function re(e) {
			let t = e.target.closest?.("a.inpage-nav-link"), n = t && a.find((e) => e.link === t);
			n && (l = !0, _(n), te());
		}
		r.addEventListener("scroll", ne, { passive: !0 }), r.addEventListener("resize", ee, { passive: !0 }), e.addEventListener("click", re);
		let ie = typeof r.ResizeObserver == "function" ? new r.ResizeObserver(h) : null;
		ie?.observe(e), v(), r.requestAnimationFrame(() => e.classList.add("inpage-nav-spy-ready"));
		function ae() {
			r.removeEventListener("scroll", ne), r.removeEventListener("resize", ee), e.removeEventListener("click", re), ie?.disconnect(), d && r.cancelAnimationFrame(d), r.clearTimeout(u), d = 0, c?.link.removeAttribute("aria-current"), c = null, s && o.remove(), e.classList.remove("inpage-nav-spy", "inpage-nav-spy-ready"), delete e.dataset.inpageNavSpyReady;
		}
		return {
			update: v,
			setCurrent: _,
			destroy: ae
		};
	}
	typeof document < "u" && document.addEventListener("DOMContentLoaded", () => {
		document.querySelectorAll(".inpage-nav[data-inpage-nav-spy]").forEach((e) => mx(e));
	});
	var hx = ["nav"], gx = (e) => ({ $implicit: e });
	function _x(e, t) {
		e & 1 && R(0, "span", 2);
	}
	function vx(e, t) {
		if (e & 1 && (I(0, "p", 3), X(1), L()), e & 2) {
			let e = K();
			F("id", e.titleId), O(), Z(e.heading);
		}
	}
	function yx(e, t) {
		e & 1 && g_(0);
	}
	function bx(e, t) {
		e & 1 && g_(0);
	}
	function xx(e, t) {
		if (e & 1 && Og(0, bx, 1, 0, "ng-container", 4), e & 2) {
			let e = K().$implicit;
			K(2), F("ngTemplateOutlet", E_(6))("ngTemplateOutletContext", Mv(2, gx, e.children));
		}
	}
	function Sx(e, t) {
		if (e & 1 && (I(0, "li")(1, "a", 6), X(2), L(), j(3, xx, 1, 4, "ng-container"), L()), e & 2) {
			let e = t.$implicit;
			O(), A("href", e.href, bu)("aria-current", e.current ? "location" : null), O(), Z(e.label), O(), M(e.children?.length ? 3 : -1);
		}
	}
	function Cx(e, t) {
		if (e & 1 && (I(0, "ul", 5), N(1, Sx, 4, 4, "li", null, t_), L()), e & 2) {
			let e = t.$implicit;
			O(), P(e);
		}
	}
	var wx = 0, Tx = class e {
		constructor() {
			this.zone = b(Uo), this.injector = b(jo), this.spy = null, this.viewReady = !1, this.items = [], this.heading = "", this.direction = "column", this.sticky = !1, this.showIcon = !0, this.scrollSpy = !1, this.currentChange = new D(), this.ariaLabel = "Auf dieser Seite", this.titleId = `dguv-inpage-nav-title-${wx++}`;
		}
		get navClasses() {
			let e = ["inpage-nav"];
			return this.direction === "row" && e.push("inpage-nav-row"), this.sticky && e.push("inpage-nav-sticky"), this.showIcon || e.push("inpage-nav-no-icon"), this.scrollSpy && e.push("inpage-nav-spy"), e.join(" ");
		}
		ngOnChanges(e) {
			!this.viewReady || !(e.items || e.scrollSpy) || (this.stopSpy(), Rd(() => this.startSpy(), { injector: this.injector }));
		}
		ngAfterViewInit() {
			this.viewReady = !0, Rd(() => this.startSpy(), { injector: this.injector });
		}
		ngOnDestroy() {
			this.stopSpy();
		}
		startSpy() {
			!this.scrollSpy || this.spy || (this.spy = this.zone.runOutsideAngular(() => mx(this.navRef.nativeElement, { onChange: (e) => this.zone.run(() => this.currentChange.emit(e)) })));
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-inpage-nav"]],
				viewQuery: function(e, t) {
					if (e & 1 && C_(hx, 7), e & 2) {
						let e;
						w_(e = T_()) && (t.navRef = e.first);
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
				features: [Ds],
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
					if (e & 1 && (I(0, "nav", null, 0), j(2, _x, 1, 0, "span", 2), j(3, vx, 2, 2, "p", 3), Og(4, yx, 1, 0, "ng-container", 4), L(), Og(5, Cx, 3, 0, "ng-template", null, 1, Lv)), e & 2) {
						let e = E_(6);
						Y(t.navClasses), A("aria-labelledby", t.heading ? t.titleId : null)("aria-label", t.heading ? null : t.ariaLabel), O(2), M(t.scrollSpy ? 2 : -1), O(), M(t.heading ? 3 : -1), O(), F("ngTemplateOutlet", e)("ngTemplateOutletContext", Mv(8, gx, t.items));
					}
				},
				dependencies: [hy],
				styles: ["[_nghost-%COMP%]{display:block}.is-sticky[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	};
	function Ex(e, t) {
		if (e & 1 && (I(0, "span", 4), X(1), L()), e & 2) {
			let e = K(2);
			O(), Z(e.label);
		}
	}
	function Dx(e, t) {
		if (e & 1 && (R(0, "i", 3), j(1, Ex, 2, 1, "span", 4)), e & 2) {
			let e = K();
			Y("ph ph-" + e.icon), O(), M(e.showLabel ? 1 : -1);
		}
	}
	function Ox(e, t) {
		e & 1 && g_(0);
	}
	function kx(e, t) {
		if (e & 1 && (I(0, "a"), Og(1, Ox, 1, 0, "ng-container", 5), L()), e & 2) {
			let e = K(), t = E_(1);
			Y(e.classes), A("href", e.href, bu)("aria-label", e.accessibleLabel)("aria-describedby", e.ariaDescribedby || null), O(), F("ngTemplateOutlet", t);
		}
	}
	function Ax(e, t) {
		e & 1 && g_(0);
	}
	function jx(e, t) {
		if (e & 1 && (I(0, "button", 6), Og(1, Ax, 1, 0, "ng-container", 5), L()), e & 2) {
			let e = K(), t = E_(1);
			Y(e.classes), A("aria-label", e.accessibleLabel)("aria-describedby", e.ariaDescribedby || null), O(), F("ngTemplateOutlet", t);
		}
	}
	var Mx = class e {
		constructor() {
			this.document = b(Mo), this.isBrowser = yy(b(fs)), this.stopReveal = null, this.concealed = ss(!1), this.label = "Zum Anfang", this.ariaLabel = "", this.ariaDescribedby = "", this.showLabel = !1, this.layout = "row", this.icon = "caret-up", this.href = "", this.fixed = !1, this.revealOnScroll = !1;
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
			this.ɵcmp = k({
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
				features: [Ds],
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
					e & 1 && (Og(0, Dx, 2, 3, "ng-template", null, 0, Lv), j(2, kx, 2, 6, "a", 1)(3, jx, 2, 5, "button", 2)), e & 2 && (O(2), M(t.href ? 2 : 3));
				},
				dependencies: [hy],
				styles: ["[_nghost-%COMP%]{display:inline-flex}"],
				changeDetection: 1
			});
		}
	}, Nx = [[[
		"",
		"dguvbuttonicon",
		""
	]], [[
		"",
		"dguvbuttoniconright",
		""
	]]], Px = ["[dguvbuttonicon]", "[dguvbuttoniconright]"], Fx = class e {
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
			this.ɵcmp = k({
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
				ngContentSelectors: Px,
				decls: 4,
				vars: 7,
				consts: [[
					3,
					"disabled",
					"type"
				]],
				template: function(e, t) {
					e & 1 && (b_(Nx), z(0, "button", 0), q(1), X(2), q(3, 1), B()), e & 2 && (Y(t.buttonClasses), U("disabled", t.disabled)("type", t.type), A("aria-label", t.accessibleLabel)("aria-describedby", t.ariaDescribedby || null), O(2), Q(" ", t.layout === "icon-only" ? "" : t.label, " "));
				},
				styles: ["@charset \"UTF-8\";[_nghost-%COMP%]{display:inline-flex}button[_ngcontent-%COMP%]{flex:1 1 auto}"],
				changeDetection: 1
			});
		}
	}, Ix = ["*"], Lx = class e {
		constructor() {
			this.label = "";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-button-group"]],
				inputs: { label: "label" },
				ngContentSelectors: Ix,
				decls: 2,
				vars: 1,
				consts: [[
					"role",
					"group",
					1,
					"button-group"
				]],
				template: function(e, t) {
					e & 1 && (b_(), z(0, "div", 0), q(1), B()), e & 2 && A("aria-label", t.label || null);
				},
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	};
	function Rx(e, t) {
		e & 1 && (z(0, "div", 0), V(1, "span", 2)(2, "span", 2), B()), e & 2 && A("aria-label", K().resolvedLabel());
	}
	function zx(e, t) {
		if (e & 1 && (z(0, "div", 3), V(1, "span", 4)(2, "span", 5), B()), e & 2) {
			let e = K();
			J("loading-indicator--pulsing", e.variant === "pulsing")("loading-indicator--swing-flip", e.variant === "swing-flip"), A("aria-label", e.resolvedLabel());
		}
	}
	var Bx = class e {
		constructor() {
			this.variantSignal = ss("typing"), this.labelSignal = ss(""), this.resolvedLabel = Bv(() => this.labelSignal() || (this.variantSignal() === "typing" ? "Text wird generiert" : "Lädt"));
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
			this.ɵcmp = k({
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
					e & 1 && j(0, Rx, 3, 1, "div", 0)(1, zx, 3, 5, "div", 1), e & 2 && M(t.variant === "typing" ? 0 : 1);
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}.dguv-loading-typing[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, Vx = ((e) => (e.ASSISTANT = "ASSISTANT", e.HUMAN = "HUMAN", e.CUSTOM = "CUSTOM", e))(Vx || {}), Hx = ["scrollContainer"], Ux = [[[
		"",
		"slot",
		"upload"
	]]], Wx = ["[slot=upload]"], Gx = (e, t) => t.id;
	function Kx(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-interactive-icon", 13), W("click", function() {
				return T(e), E(K(2).minimize.emit());
			}), R(1, "i", 14), L();
		}
		e & 2 && F("label", K(2).minimizeLabel);
	}
	function qx(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-interactive-icon", 13), W("click", function() {
				return T(e), E(K(2).closeChat.emit());
			}), R(1, "i", 15), L();
		}
		e & 2 && F("label", K(2).closeLabel);
	}
	function Jx(e, t) {
		if (e & 1 && (I(0, "div", 3), j(1, Kx, 2, 1, "dguv-interactive-icon", 12), j(2, qx, 2, 1, "dguv-interactive-icon", 12), L()), e & 2) {
			let e = K();
			O(), M(e.showMinimize ? 1 : -1), O(), M(e.showClose ? 2 : -1);
		}
	}
	function Yx(e, t) {
		if (e & 1 && (I(0, "div", 16)(1, "div", 18)(2, "p"), X(3), L()()()), e & 2) {
			let e = K().$implicit;
			A("data-message-id", e.id), O(3), Z(e.message);
		}
	}
	function Xx(e, t) {
		if (e & 1 && (I(0, "p", 20), X(1), L()), e & 2) {
			let e = K(2).$implicit;
			O(), Z(e.headline);
		}
	}
	function Zx(e, t) {
		if (e & 1 && R(0, "div", 26), e & 2) {
			let e = K(2).$implicit;
			Y(e.messageClass), F("innerHTML", e.messageHtml, vu);
		}
	}
	function Qx(e, t) {
		if (e & 1 && (I(0, "p", 27), X(1), L()), e & 2) {
			let e = K(2).$implicit;
			Y(e.messageClass), O(), Q(" ", e.message, " ");
		}
	}
	function $x(e, t) {
		if (e & 1 && (I(0, "div"), R(1, "dguv-action-card", 29), L()), e & 2) {
			let e = t.$implicit;
			Y(e.size ?? ""), O(), F("type", e.type ?? "contrasting")("title", e.title)("subline", e.subline ?? "")("href", e.href ?? "#")("leadingIcon", e.leadingIcon ?? "")("trailingIcon", e.trailingIcon ?? "")("disabled", e.disabled ?? !1);
		}
	}
	function eS(e, t) {
		if (e & 1 && (I(0, "div", 23), N(1, $x, 2, 9, "div", 28, Gx), L()), e & 2) {
			let e = K(2).$implicit;
			O(), P(e.actionCards);
		}
	}
	function tS(e, t) {
		if (e & 1 && R(0, "i", 33), e & 2) {
			let e = K().$implicit;
			Y(K(4).iconClass(e.icon.type));
		}
	}
	function nS(e, t) {
		if (e & 1 && R(0, "i", 33), e & 2) {
			let e = K().$implicit;
			Y(K(4).iconClass(e.icon.type));
		}
	}
	function rS(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 31), W("click", function() {
				let t = T(e).$implicit;
				return E(K(4).onButtonClick(t));
			}), j(1, tS, 1, 2, "i", 32), X(2), j(3, nS, 1, 2, "i", 32), L();
		}
		if (e & 2) {
			let e = t.$implicit;
			Y(K(4).buttonClasses(e)), F("disabled", e.disabled), O(), M(e.icon && e.icon.position !== "right" ? 1 : -1), O(), Q(" ", e.label, " "), O(), M(e.icon && e.icon.position === "right" ? 3 : -1);
		}
	}
	function iS(e, t) {
		if (e & 1 && (I(0, "div", 24), N(1, rS, 4, 6, "button", 30, Gx), L()), e & 2) {
			let e = K(2).$implicit;
			O(), P(e.buttons);
		}
	}
	function aS(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "div", 25)(1, "span", 34), X(2), L(), I(3, "div", 35)(4, "dguv-interactive-icon", 36), W("click", function() {
				T(e);
				let t = K(2).$implicit;
				return E(K().onFeedback(t.id, 1));
			}), R(5, "i", 37), L(), I(6, "dguv-interactive-icon", 38), W("click", function() {
				T(e);
				let t = K(2).$implicit;
				return E(K().onFeedback(t.id, -1));
			}), R(7, "i", 39), L()()();
		}
		if (e & 2) {
			let e = K(3);
			O(2), Z(e.feedbackLabel);
		}
	}
	function oS(e, t) {
		if (e & 1 && (I(0, "div", 17)(1, "div", 19), j(2, Xx, 2, 1, "p", 20), j(3, Zx, 1, 3, "div", 21)(4, Qx, 2, 3, "p", 22), L(), j(5, eS, 3, 0, "div", 23), j(6, iS, 3, 0, "div", 24), j(7, aS, 8, 1, "div", 25), L()), e & 2) {
			let e = K().$implicit;
			A("data-message-id", e.id), O(2), M(e.headline ? 2 : -1), O(), M(e.messageHtml ? 3 : 4), O(2), M(e.actionCards && e.actionCards.length ? 5 : -1), O(), M(e.buttons && e.buttons.length ? 6 : -1), O(), M(e.showFeedback ? 7 : -1);
		}
	}
	function sS(e, t) {
		if (e & 1 && j(0, Yx, 4, 2, "div", 16)(1, oS, 8, 6, "div", 17), e & 2) {
			let e = t.$implicit;
			M(+!K().isUser(e));
		}
	}
	function cS(e, t) {
		if (e & 1 && (I(0, "strong", 42), X(1), L()), e & 2) {
			let e = K(2);
			O(), Z(e.loadingLabel);
		}
	}
	function lS(e, t) {
		if (e & 1 && (I(0, "div", 40), R(1, "dguv-loading-indicator", 41), j(2, cS, 2, 1, "strong", 42), L()), e & 2) {
			let e = K();
			J("chat-loading--typing", e.loadingVariant === "typing"), O(), F("variant", e.loadingVariant)("label", e.loadingLabel), O(), M(e.loadingLabel ? 2 : -1);
		}
	}
	var uS = 8, dS = class e {
		constructor() {
			this.chatHistory = [], this.loading = !1, this.loadingVariant = "typing", this.loadingLabel = "Denke nach …", this.scrollMode = "follow", this.chatStyle = "padded", this.inputDisabled = !1, this.headerLabel = "KI-Assistenz", this.placeholder = "Stellen Sie eine Frage ...", this.sendLabel = "Senden", this.minimizeLabel = "Chat minimieren", this.caption = "Unsere KI-Assistenz unterstützt Sie bestmöglich. Bitte überprüfen Sie alle Angaben.", this.feedbackLabel = "War diese Antwort hilfreich?", this.closeLabel = "Chat schließen", this.showClose = !0, this.showMinimize = !0, this.autofocus = !1, this.sendMessage = new D(), this.sendFeedback = new D(), this.buttonClick = new D(), this.closeChat = new D(), this.minimize = new D(), this.host = b(Nc), this.zone = b(Uo), this.injector = b(jo), this.Sender = Vx, this.composerValue = "", this.pinned = !0, this.anchorId = null, this.programmaticTop = -1, this.lastScrollHeight = 0, this.lastMessageCount = 0, this.lastLoading = !1;
		}
		get hostClasses() {
			return this.chatStyle === "rimless" ? "dguv-chat chat-style-rimless" : "dguv-chat chat-style-padded";
		}
		ngAfterViewInit() {
			this.autofocus && Rd(() => this.focusComposer({ preventScroll: !0 }), { injector: this.injector });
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
			Math.abs(e.scrollTop - this.programmaticTop) <= 1 || (this.programmaticTop = -1, this.pinned = this.scrollMode === "follow" && e.scrollHeight - e.clientHeight - e.scrollTop <= uS);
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-chat"]],
				viewQuery: function(e, t) {
					if (e & 1 && C_(Hx, 5), e & 2) {
						let e;
						w_(e = T_()) && (t.scrollContainer = e.first);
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
				ngContentSelectors: Wx,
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
					e & 1 && (b_(Ux), I(0, "header", 1)(1, "p", 2), X(2), L(), j(3, Jx, 3, 2, "div", 3), L(), I(4, "div", 4)(5, "div", 5)(6, "div", 6, 0), N(8, sS, 2, 1, null, null, Gx), j(10, lS, 3, 5, "div", 7), I(11, "div", 8), q(12), L()(), I(13, "div", 9)(14, "dguv-search", 10), W("valueChange", function(e) {
						return t.composerValue = e;
					})("search", function() {
						return t.onComposerSubmit();
					}), L(), I(15, "p", 11), X(16), L()()()()), e & 2 && (O(2), Z(t.headerLabel), O(), M(t.showMinimize || t.showClose ? 3 : -1), O(5), P(t.chatHistory), O(2), M(t.loading ? 10 : -1), O(4), F("label", t.sendLabel)("placeholder", t.placeholder)("value", t.composerValue)("disabled", t.inputDisabled), O(2), Z(t.caption));
				},
				dependencies: [
					Nb,
					Xb,
					Ib,
					Bx
				],
				styles: ["@charset \"UTF-8\";[_nghost-%COMP%]{display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden;background:var(--%NS%surface-fill);border:var(--%NS%sys-border-size-s) solid var(--%NS%surface-border);box-shadow:var(--%NS%sys-shadow-level-3)}.chat-header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:var(--%NS%sys-spacing-2);min-height:var(--%NS%ref-size-56);padding:var(--%NS%sys-spacing-2) var(--%NS%sys-spacing-2) var(--%NS%sys-spacing-2) var(--%NS%sys-spacing-4);background:var(--%NS%surface-fill)}.chat-style-rimless[_nghost-%COMP%]   .chat-header[_ngcontent-%COMP%]{border-bottom:var(--%NS%sys-border-size-s) solid var(--%NS%surface-border)}.chat-content[_ngcontent-%COMP%]{flex:1 1 auto;min-height:0;display:flex;padding:0}.chat-core[_ngcontent-%COMP%]{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.chat-style-padded[_nghost-%COMP%]   .chat-content[_ngcontent-%COMP%]{--%NS%chat-core-border-color: var(--%NS%surface-border);padding:0 var(--%NS%sys-spacing-4) var(--%NS%sys-spacing-4)}.chat-style-padded[_nghost-%COMP%]   .chat-core[_ngcontent-%COMP%]{border:var(--%NS%sys-border-size-s) solid var(--%NS%chat-core-border-color)}.chat-title[_ngcontent-%COMP%]{flex:1 0 0;margin:0;color:var(--%NS%surface-accent);font-size:var(--%NS%sys-static-typography-xlarge-font-size);line-height:var(--%NS%sys-static-typography-xlarge-line-height);font-weight:var(--%NS%sys-typography-body-strong-font-weight)}.chat-header-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%sys-spacing-2);flex-shrink:0}.chat-body[_ngcontent-%COMP%]{flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-5);padding:var(--%NS%sys-spacing-4)}.chat-bot-message[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-4);width:100%}.chat-bot-text[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-1);color:var(--%NS%surface-fg)}.chat-headline[_ngcontent-%COMP%]{margin:0;font-size:var(--%NS%sys-static-typography-xlarge-font-size);line-height:var(--%NS%sys-static-typography-xlarge-line-height);font-weight:var(--%NS%sys-typography-body-strong-font-weight)}.chat-text[_ngcontent-%COMP%]{margin:0;font-size:var(--%NS%sys-static-typography-medium-font-size);line-height:var(--%NS%sys-static-typography-medium-line-height);font-weight:var(--%NS%font-weight)}.chat-options[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--%NS%sys-spacing-3);padding-block:var(--%NS%sys-spacing-2)}.chat-action-cards[_ngcontent-%COMP%]{display:grid;gap:var(--%NS%sys-spacing-3)}.chat-loading[_ngcontent-%COMP%]{flex-direction:row;align-items:center;gap:var(--%NS%sys-spacing-3);padding-bottom:var(--%NS%sys-spacing-2)}.chat-loading--typing[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;padding-bottom:0}.chat-loading-label[_ngcontent-%COMP%]{color:var(--%NS%surface-fg);font-size:var(--%NS%sys-static-typography-medium-font-size);line-height:var(--%NS%sys-static-typography-medium-line-height);font-weight:var(--%NS%comp-text-strong-font-weight)}.chat-feedback[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:var(--%NS%sys-spacing-2)}.chat-feedback[_ngcontent-%COMP%]   .chat-feedback-label[_ngcontent-%COMP%]{font-size:var(--%NS%sys-typography-caption-font-size);line-height:var(--%NS%sys-typography-caption-line-height);opacity:.85}.chat-feedback[_ngcontent-%COMP%]   .chat-feedback-actions[_ngcontent-%COMP%]{display:flex;gap:var(--%NS%sys-spacing-1)}.chat-upload[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-3);width:100%}.chat-upload[_ngcontent-%COMP%]:not(:has(>:not([hidden]))){display:none}.chat-composer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%sys-spacing-2);padding:var(--%NS%sys-spacing-2) var(--%NS%sys-spacing-4)}.chat-caption[_ngcontent-%COMP%]{margin:0;text-align:center;color:var(--%NS%surface-fg);font-size:var(--%NS%sys-typography-caption-font-size);line-height:var(--%NS%sys-typography-caption-line-height)}"],
				changeDetection: 1
			});
		}
	};
	function fS(e, t) {
		if (e & 1 && (z(0, "span", 2), X(1), B()), e & 2) {
			let e = K();
			O(), Z(e.label);
		}
	}
	var pS = class e {
		constructor() {
			this.icon = "chat-circle-dots", this.label = "", this.ariaLabel = "Chat öffnen", this.ariaControls = "", this.disabled = !1;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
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
					e & 1 && (z(0, "button", 0), V(1, "i", 1), j(2, fS, 2, 1, "span", 2), B()), e & 2 && (U("disabled", t.disabled), A("aria-label", t.label ? null : t.ariaLabel)("aria-controls", t.ariaControls || null), O(), Y("ph ph-" + t.icon + " chat-trigger-icon"), O(), M(t.label ? 2 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	}, mS = class e {
		constructor() {
			this.message = "", this.surface = "bg-highlight";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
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
					e & 1 && (z(0, "div", 0)(1, "div", 1)(2, "p"), X(3), B()()()), e & 2 && (O(), Y(t.surface), O(2), Z(t.message));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, hS = 0, gS = class e {
		constructor() {
			this.cdr = b(Vv), this.generatedId = `dguv-checkbox-${hS++}`, this.id = "", this.name = "", this.value = "on", this.label = "Checkbox label", this.checked = !1, this.disabled = !1, this.formDisabled = !1, this.required = !1, this.checkedChange = new D(), this.onChange = () => {}, this.onTouched = () => {};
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
			this.ɵcmp = k({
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (z(0, "label", 0)(1, "input", 1), G("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), B(), z(2, "span", 2), X(3), B()()), e & 2 && (A("for", t.inputId), O(), U("id", t.inputId)("name", t.name || null)("value", t.value)("checked", t.checked)("disabled", t.isDisabled)("required", t.required), O(2), Z(t.label));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	};
	function _S(e, t) {
		e & 1 && V(0, "i", 3), e & 2 && Y(bv("ph ", K().iconGlyph, " chip-icon"));
	}
	function vS(e, t) {
		e & 1 && V(0, "i", 3), e & 2 && Y(bv("ph ", K().iconGlyph, " chip-icon"));
	}
	var yS = class e {
		constructor() {
			this._selected = !1, this.layout = "text-only", this.disabled = !1, this.label = "", this.ariaLabel = "", this.ariaDescribedby = "", this.selectedChange = new D();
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
			this.ɵcmp = k({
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
					e & 1 && (z(0, "button", 0), G("click", function() {
						return t.toggle();
					}), j(1, _S, 1, 3, "i", 1), z(2, "span", 2), X(3), B(), j(4, vS, 1, 3, "i", 1), B()), e & 2 && (Y(t.chipClasses), U("disabled", t.disabled), A("aria-pressed", t.selected)("aria-label", t.ariaLabel || null)("aria-describedby", t.ariaDescribedby || null), O(), M(t.layout === "icon-left" ? 1 : -1), O(2), Z(t.label), O(), M(t.layout === "icon-right" ? 4 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	}, bS = ["*"], xS = class e {
		constructor() {
			this.label = "", this.type = "button", this.disabled = !1;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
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
				ngContentSelectors: bS,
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
					e & 1 && (b_(), z(0, "button", 0), q(1), B()), e & 2 && (U("type", t.type)("disabled", t.disabled), A("aria-label", t.label || null));
				},
				styles: ["[_nghost-%COMP%]{display:inline-flex}"],
				changeDetection: 1
			});
		}
	}, SS = [
		"Mo",
		"Di",
		"Mi",
		"Do",
		"Fr",
		"Sa",
		"So"
	], CS = [
		"Montag",
		"Dienstag",
		"Mittwoch",
		"Donnerstag",
		"Freitag",
		"Samstag",
		"Sonntag"
	], wS = [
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
	], TS = [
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
	], ES = (e) => String(e).padStart(2, "0");
	function DS(e) {
		return (e.getDay() + 6) % 7;
	}
	function OS(e, t) {
		return e != null && t != null && e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
	}
	function kS(e = /* @__PURE__ */ new Date()) {
		return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	}
	function AS(e, t, n) {
		let r = new Date(n, t - 1, e);
		return r.getFullYear() === n && r.getMonth() === t - 1 && r.getDate() === e ? r : null;
	}
	function jS(e) {
		let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e ?? "").trim());
		return t ? AS(Number(t[3]), Number(t[2]), Number(t[1])) : null;
	}
	function MS(e) {
		return `${e.getFullYear()}-${ES(e.getMonth() + 1)}-${ES(e.getDate())}`;
	}
	function NS(e) {
		return `${ES(e.getDate())}.${ES(e.getMonth() + 1)}.${e.getFullYear()}`;
	}
	function PS(e) {
		return `${CS[DS(e)]}, ${e.getDate()}. ${wS[e.getMonth()]} ${e.getFullYear()}`;
	}
	function FS(e, t = kS().getFullYear()) {
		let n = String(e);
		if (n.length === 4) return Number(n);
		let r = Math.floor(t / 100) * 100 + Number(n);
		return r > t ? r - 100 : r;
	}
	var IS = /* @__PURE__ */ new Set([
		".",
		":",
		",",
		" ",
		"/",
		"-"
	]), LS = [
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
	function RS(e, t, n) {
		let r = [], i = "", a = 0, o = !1, s = (e) => {
			let n = t[a], o = e;
			n.size === 2 && (o.length === 1 && (o = `0${o}`), n.max != null && Number(o) > n.max && (o = String(n.max).padStart(2, "0"))), r.push(o), i = "", a += 1;
		};
		for (let n of String(e ?? "")) {
			if (a >= t.length) break;
			let e = t[a];
			n >= "0" && n <= "9" ? (o = !1, i === "" && e.padAbove != null && Number(n) > e.padAbove ? s(`0${n}`) : (i += n, i.length === e.size && s(i))) : IS.has(n) && (i === "" ? r.length > 0 && a < t.length && (o = !0) : (s(i), o = a < t.length));
		}
		let c = r[0] ?? "";
		for (let e = 1; e < r.length; e++) c += n[e - 1] + r[e];
		return i === "" ? o && r.length > 0 && r.length <= n.length && (c += n[r.length - 1]) : (r.length > 0 && (c += n[r.length - 1]), c += i), c;
	}
	function zS(e) {
		return RS(e, LS, [".", "."]);
	}
	function BS(e = {}) {
		let t = kS(e.today), n = new Date(t.getFullYear() - 100, 0, 1), r = new Date(t.getFullYear() + 10, 11, 31), i = e.minDate instanceof Date ? e.minDate : jS(e.minDate), a = e.maxDate instanceof Date ? e.maxDate : jS(e.maxDate), o = i ? new Date(i) : n, s = a ? new Date(a) : r;
		return o <= s ? {
			min: o,
			max: s
		} : {
			min: n,
			max: r
		};
	}
	function VS(e, t) {
		return e >= t.min && e <= t.max;
	}
	function HS(e, t, n) {
		let r = new Date(e, t, 1);
		return new Date(e, t + 1, 0) >= n.min && r <= n.max;
	}
	function US(e, t) {
		return e < t.min ? new Date(t.min) : e > t.max ? new Date(t.max) : new Date(e);
	}
	function WS(e, t, n) {
		let r = new Date(e, t, 1), i = new Date(n.min.getFullYear(), n.min.getMonth(), 1), a = new Date(n.max.getFullYear(), n.max.getMonth(), 1);
		return r < i ? i : r > a ? a : r;
	}
	function GS(e, t) {
		return new Date(e.getFullYear(), e.getMonth(), e.getDate() + t);
	}
	function KS(e, t) {
		return new Date(e, t + 1, 0).getDate();
	}
	function qS(e, t) {
		let n = e.getFullYear(), r = e.getMonth() + t, i = (r % 12 + 12) % 12;
		return new Date(n, r, Math.min(e.getDate(), KS(n, i)));
	}
	function JS(e, t) {
		let n = new Date(e, t, 1), r = new Date(e, t, 1 - DS(n)), i = [];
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
	function YS(e) {
		return Array.from({ length: e.max.getFullYear() - e.min.getFullYear() + 1 }, (t, n) => e.min.getFullYear() + n);
	}
	function XS(e, t) {
		return {
			code: "dateRange",
			message: `Bitte w\xE4hlen Sie ein Datum zwischen dem ${NS(t.min)} und dem ${NS(t.max)} aus.`,
			value: MS(e),
			minDate: MS(t.min),
			maxDate: MS(t.max)
		};
	}
	var ZS = (e) => String(e).padStart(2, "0");
	function QS(e) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? Math.max(1, Math.floor(t)) : 15;
	}
	function $S(e) {
		return `${ZS(Math.floor(e / 60))}:${ZS(e % 60)}`;
	}
	function eC(e) {
		let t = /^(\d{1,2}):(\d{2})$/.exec(String(e ?? "").trim());
		if (!t) return null;
		let n = Number(t[1]), r = Number(t[2]);
		return n <= 23 && r <= 59 ? n * 60 + r : null;
	}
	var tC = /* @__PURE__ */ new Set([
		".",
		":",
		",",
		" ",
		"/",
		"-"
	]), nC = [{
		size: 2,
		padAbove: 2,
		max: 23
	}, {
		size: 2,
		max: 59
	}];
	function rC(e) {
		let t = [], n = "", r = 0, i = !1, a = (e) => {
			let i = nC[r], a = e;
			a.length === 1 && (a = `0${a}`), Number(a) > i.max && (a = String(i.max).padStart(2, "0")), t.push(a), n = "", r += 1;
		};
		for (let o of String(e ?? "")) {
			if (r >= nC.length) break;
			let e = nC[r];
			o >= "0" && o <= "9" ? (i = !1, n === "" && e.padAbove != null && Number(o) > e.padAbove ? a(`0${o}`) : (n += o, n.length === e.size && a(n))) : tC.has(o) && (n === "" ? t.length > 0 && r < nC.length && (i = !0) : (a(n), i = r < nC.length));
		}
		let o = t[0] ?? "";
		return t.length > 1 && (o += `:${t[1]}`), n === "" ? i && t.length === 1 && (o += ":") : (t.length > 0 && (o += ":"), o += n), o;
	}
	function iC(e = 15) {
		let t = QS(e), n = [];
		for (let e = 0; e < 1440; e += t) n.push(e);
		return n;
	}
	var aC = /* @__PURE__ */ new Set([
		".",
		":",
		",",
		" ",
		"/",
		"-"
	]), oC = [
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
	], sC = [{
		size: 2,
		padAbove: 2,
		max: 23
	}, {
		size: 2,
		max: 59
	}];
	function cC(e, t, n) {
		let r = [], i = "", a = 0, o = !1, s = (e) => {
			let n = t[a], o = e;
			n.size === 2 && (o.length === 1 && (o = `0${o}`), n.max != null && Number(o) > n.max && (o = String(n.max).padStart(2, "0"))), r.push(o), i = "", a += 1;
		};
		for (let n of e) {
			if (a >= t.length) break;
			let e = t[a];
			n >= "0" && n <= "9" ? (o = !1, i === "" && e.padAbove != null && Number(n) > e.padAbove ? s(`0${n}`) : (i += n, i.length === e.size && s(i))) : aC.has(n) && (i === "" ? r.length > 0 && a < t.length && (o = !0) : (s(i), o = a < t.length));
		}
		let c = r[0] ?? "";
		for (let e = 1; e < r.length; e++) c += n[e - 1] + r[e];
		return i === "" ? o && r.length > 0 && r.length <= n.length && (c += n[r.length - 1]) : (r.length > 0 && (c += n[r.length - 1]), c += i), c;
	}
	function lC(e) {
		return cC(e, [...oC, ...sC], [
			".",
			".",
			", ",
			":"
		]);
	}
	var uC = (e, t) => t.index, dC = (e, t) => t.date.getTime();
	function fC(e, t) {
		if (e & 1 && (z(0, "span", 3), V(1, "i"), B()), e & 2) {
			let e = K();
			O(), Y(e.visualState === "success" ? "ph ph-check" : "ph ph-warning-circle");
		}
	}
	function pC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 8), G("click", function() {
				return T(e), E(K().clear());
			}), V(1, "i", 9), B();
		}
	}
	function mC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 31), G("click", function() {
				let t = T(e).$implicit;
				return E(K(4).selectMonth(t.index));
			}), V(1, "i", 32), z(2, "span"), X(3), B()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = K(4);
			J("selected", e.index === r.viewMonth), A("aria-selected", e.index === r.viewMonth)("tabindex", n === r.flyoutActiveIndex ? 0 : -1), O(3), Z(e.label);
		}
	}
	function hC(e, t) {
		e & 1 && N(0, mC, 4, 5, "button", 30, uC), e & 2 && P(K(3).availableMonths);
	}
	function gC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 31), G("click", function() {
				let t = T(e).$implicit;
				return E(K(4).selectYear(t));
			}), V(1, "i", 32), z(2, "span"), X(3), B()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = K(4);
			J("selected", e === r.viewYear), A("aria-selected", e === r.viewYear)("tabindex", n === r.flyoutActiveIndex ? 0 : -1), O(3), Z(e);
		}
	}
	function _C(e, t) {
		e & 1 && N(0, gC, 4, 5, "button", 30, n_), e & 2 && P(K(3).years);
	}
	function vC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "div", 29), G("keydown", function(t) {
				return T(e), E(K(2).onFlyoutKeydown(t));
			}), j(1, hC, 2, 0)(2, _C, 2, 0), B();
		}
		if (e & 2) {
			let e = K(2);
			U("id", e.flyoutId), A("aria-label", e.flyout === "month" ? "Monat wählen" : "Jahr wählen"), O(), M(e.flyout === "month" ? 1 : 2);
		}
	}
	function yC(e, t) {
		if (e & 1 && (z(0, "th", 35), X(1), B()), e & 2) {
			let e = t.$implicit, n = t.$index;
			A("aria-label", K(3).weekdaysLong[n]), O(), Q(" ", e, " ");
		}
	}
	function bC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "td", 36)(1, "button", 37), G("click", function() {
				let t = T(e).$implicit;
				return E(K(4).onDayClick(t.date));
			}), X(2), B()();
		}
		if (e & 2) {
			let e = t.$implicit;
			A("aria-selected", e.isSelected), O(), J("outside", e.outside), U("disabled", e.disabled), A("tabindex", e.isFocusTarget ? 0 : -1)("aria-label", e.label)("aria-current", e.isToday ? "date" : null)("aria-pressed", e.isSelected)("aria-disabled", e.disabled), O(), Q(" ", e.day, " ");
		}
	}
	function xC(e, t) {
		if (e & 1 && (z(0, "tr", 34), N(1, bC, 3, 10, "td", 36, dC), B()), e & 2) {
			let e = t.$implicit;
			O(), P(e);
		}
	}
	function SC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "table", 33), G("keydown", function(t) {
				return T(e), E(K(2).onGridKeydown(t));
			}), z(1, "thead")(2, "tr", 34), N(3, yC, 2, 2, "th", 35, t_), B()(), z(5, "tbody"), N(6, xC, 3, 0, "tr", 34, t_), B()();
		}
		if (e & 2) {
			let e = K(2);
			A("aria-label", e.monthYearLabel), O(3), P(e.weekdaysShort), O(3), P(e.weeks);
		}
	}
	function CC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 31), G("click", function() {
				let t = T(e).$implicit;
				return E(K(3).selectTime(t));
			}), V(1, "i", 32), z(2, "span"), X(3), B()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = K(3);
			J("selected", e === r.draftTime), A("aria-selected", e === r.draftTime)("tabindex", n === r.timeActiveIndex ? 0 : -1), O(3), Z(r.formatTime(e));
		}
	}
	function wC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "div", 26)(1, "div", 38), G("keydown", function(t) {
				return T(e), E(K(2).onTimeKeydown(t));
			}), N(2, CC, 4, 5, "button", 30, n_), B()();
		}
		if (e & 2) {
			let e = K(2);
			O(), U("id", e.timeListId), O(), P(e.timeOptions);
		}
	}
	function TC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "div", 27)(1, "button", 39), G("click", function() {
				return T(e), E(K(2).cancel());
			}), X(2, " Abbrechen "), B(), z(3, "button", 39), G("click", function() {
				return T(e), E(K(2).confirm());
			}), X(4, " Bestätigen "), B()();
		}
	}
	function EC(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "div", 10), G("keydown", function(t) {
				return T(e), E(K().onDialogKeydown(t));
			}), z(1, "div", 11)(2, "div", 12)(3, "div", 13)(4, "div", 14)(5, "button", 15), G("click", function() {
				return T(e), E(K().shiftMonth(-1));
			}), V(6, "i", 16), B(), z(7, "button", 17), G("click", function() {
				return T(e), E(K().toggleFlyout("month"));
			}), X(8), V(9, "i", 18), B(), z(10, "button", 19), G("click", function() {
				return T(e), E(K().shiftMonth(1));
			}), V(11, "i", 20), B()(), z(12, "div", 14)(13, "button", 21), G("click", function() {
				return T(e), E(K().shiftYear(-1));
			}), V(14, "i", 16), B(), z(15, "button", 22), G("click", function() {
				return T(e), E(K().toggleFlyout("year"));
			}), X(16), V(17, "i", 18), B(), z(18, "button", 23), G("click", function() {
				return T(e), E(K().shiftYear(1));
			}), V(19, "i", 20), B()()(), j(20, vC, 3, 3, "div", 24)(21, SC, 8, 1, "table", 25), B(), j(22, wC, 4, 1, "div", 26), B(), j(23, TC, 5, 0, "div", 27), z(24, "div", 28), X(25), B()();
		}
		if (e & 2) {
			let e = K();
			J("with-time", e.withTime), U("id", e.dialogId), A("aria-label", e.dialogLabel), O(5), U("disabled", e.flyout === "year" || !e.canShiftMonth(-1)), O(2), J("active", e.flyout === "month"), U("disabled", e.flyout === "year"), A("aria-expanded", e.flyout === "month")("aria-controls", e.flyout === "month" ? e.flyoutId : null)("aria-label", "Monat wählen, " + e.monthsLong[e.viewMonth]), O(), Q(" ", e.monthsShort[e.viewMonth], " "), O(), J("ph-caret-up", e.flyout === "month")("ph-caret-down", e.flyout !== "month"), O(), U("disabled", e.flyout === "year" || !e.canShiftMonth(1)), O(3), U("disabled", e.flyout === "month" || !e.canShiftYear(-1)), O(2), J("active", e.flyout === "year"), U("disabled", e.flyout === "month"), A("aria-expanded", e.flyout === "year")("aria-controls", e.flyout === "year" ? e.flyoutId : null)("aria-label", "Jahr wählen, " + e.viewYear), O(), Q(" ", e.viewYear, " "), O(), J("ph-caret-up", e.flyout === "year")("ph-caret-down", e.flyout !== "year"), O(), U("disabled", e.flyout === "month" || !e.canShiftYear(1)), O(2), M(e.flyout === "none" ? 21 : 20), O(2), M(e.withTime ? 22 : -1), O(), M(e.flyout === "none" || e.withTime ? 23 : -1), O(2), Z(e.liveMessage);
		}
	}
	var DC = /^(\d{4}-\d{2}-\d{2})(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/, OC = 0, kC = class e {
		constructor() {
			this.cdr = b(Vv), this.hostRef = b(Nc), this.uid = OC++, this.name = "", this.placeholder = "tt.mm.jjjj", this.state = "default", this.required = !1, this.disabled = !1, this.formDisabled = !1, this.readonly = !1, this.withTimeMode = !1, this.minuteStep = 15, this.valueChange = new D(), this.validationErrorChange = new D(), this.weekdaysShort = SS, this.weekdaysLong = CS, this.monthsShort = TS, this.monthsLong = wS, this.open = !1, this.inputText = "", this.liveMessage = "", this.validationError = null, this.flyout = "none", this.flyoutActiveIndex = 0, this.draftTime = null, this.timeActiveIndex = 0, this.selected = null, this.selectedTime = null, this.draft = null, this.focused = this.startOfToday(), this.viewYear = this.focused.getFullYear(), this.viewMonth = this.focused.getMonth(), this.today = this.startOfToday(), this.customMinDate = "", this.customMaxDate = "", this.rawValue = "", this.rangeStart = new Date(this.today.getFullYear() - 100, 0, 1), this.rangeEnd = new Date(this.today.getFullYear() + 10, 11, 31), this.years = this.buildYears(), this.cachedTimeOptions = [], this.cachedTimeStep = 0, this.onChange = () => {}, this.onTouched = () => {}, this.onValidatorChange = () => {}, this.formatTime = $S;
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
			return `${wS[this.viewMonth]} ${this.viewYear}`;
		}
		get dialogLabel() {
			return (this.withTime ? "Datum und Uhrzeit wählen, " : "Datum wählen, ") + this.monthYearLabel;
		}
		get effectivePlaceholder() {
			return this.withTime && this.placeholder === "tt.mm.jjjj" ? "tt.mm.jjjj, hh:mm" : this.placeholder;
		}
		get timeOptions() {
			return this.cachedTimeStep !== this.minuteStep && (this.cachedTimeOptions = iC(this.minuteStep), this.cachedTimeStep = this.minuteStep), this.cachedTimeOptions;
		}
		get availableMonths() {
			return wS.map((e, t) => ({
				index: t,
				label: e
			})).filter((e) => this.isMonthInRange(this.viewYear, e.index));
		}
		get weeks() {
			return JS(this.viewYear, this.viewMonth).map((e) => e.map((e) => {
				let t = e.date;
				return {
					date: t,
					day: e.day,
					outside: e.outside,
					isToday: OS(t, this.today),
					isSelected: OS(t, this.draft),
					disabled: !this.isDateInRange(t),
					isFocusTarget: OS(t, this.focused),
					label: this.longLabel(t)
				};
			}));
		}
		onInput(e) {
			let t = e.target, n = this.withTime ? lC(t.value) : zS(t.value);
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
			return YS(this.range);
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
					t = this.addDays(this.focused, -DS(this.focused));
					break;
				case "End":
					t = this.addDays(this.focused, 6 - DS(this.focused));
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
			if (e instanceof Date) return Number.isNaN(e.getTime()) ? (this.warnInvalidDateInput(t, e), "") : MS(e);
			let n = String(e).trim();
			if (!n) return "";
			let r = DC.exec(n), i = r ? jS(r[1]) : null;
			return i ? MS(i) : (this.warnInvalidDateInput(t, n), "");
		}
		normalizeValue(e) {
			if (e == null) return "";
			if (e instanceof Date) {
				if (Number.isNaN(e.getTime())) return this.warnInvalidDateInput("value", e), "";
				let t = e.getHours() * 60 + e.getMinutes();
				return `${MS(e)}T${this.formatTime(t)}`;
			}
			let t = String(e).trim();
			return t ? DC.test(t) ? t : (this.warnInvalidDateInput("value", t), "") : "";
		}
		warnInvalidDateInput(e, t) {
			if (!uy()) return;
			let n = t instanceof Date ? "Invalid Date" : `"${t}"`;
			console.warn(`[dguv-datepicker] ${e}: ${n} ist kein g\xFCltiges Datum. Erwartet wird ISO (\`yyyy-mm-dd\`, im DateTime-Modus \`yyyy-mm-ddThh:mm\`) oder ein Date-Objekt. Der Wert wird ignoriert.`);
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
			return kS();
		}
		updateRange() {
			let e = BS({
				minDate: this.customMinDate,
				maxDate: this.customMaxDate,
				today: this.today
			});
			this.rangeStart = e.min, this.rangeEnd = e.max, this.years = this.buildYears(), this.applyValue(this.rawValue);
			let t = this.clampDate(this.selected ?? this.focused ?? this.today);
			this.focused = t, this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth();
		}
		buildDateRangeError(e) {
			return XS(e, this.range);
		}
		setValidationError(e) {
			this.validationError = e, this.validationErrorChange.emit(e), this.onValidatorChange(), this.cdr.markForCheck();
		}
		clearValidationError() {
			this.validationError && (this.validationError = null, this.validationErrorChange.emit(null), this.onValidatorChange(), this.cdr.markForCheck());
		}
		isDateInRange(e) {
			return VS(e, this.range);
		}
		isMonthInRange(e, t) {
			return HS(e, t, this.range);
		}
		clampDate(e) {
			return US(e, this.range);
		}
		clampView(e, t) {
			return WS(e, t, this.range);
		}
		addDays(e, t) {
			return GS(e, t);
		}
		addMonths(e, t) {
			return qS(e, t);
		}
		daysInMonth(e, t) {
			return KS(e, t);
		}
		toISO(e) {
			return MS(e);
		}
		formatDE(e) {
			return NS(e);
		}
		serialize(e, t) {
			return e ? this.withTime ? `${this.toISO(e)}T${this.formatTime(t ?? 0)}` : this.toISO(e) : "";
		}
		formatField(e, t) {
			return e ? this.withTime ? `${this.formatDE(e)}, ${this.formatTime(t ?? 0)}` : this.formatDE(e) : "";
		}
		longLabel(e) {
			return PS(e);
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
			return FS(e, this.today.getFullYear());
		}
		toMinutes(e, t) {
			if (e == null || t == null) return null;
			let n = Number(e), r = Number(t);
			return n <= 23 && r <= 59 ? n * 60 + r : null;
		}
		buildDate(e, t, n) {
			return AS(e, t, n);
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
			let t = this.validationError, { code: n } = t, r = l(t, ["code"]);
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-datepicker"]],
				hostBindings: function(e, t) {
					e & 1 && W("keydown.escape", function() {
						return t.onEscape();
					})("pointerdown", function(e) {
						return t.onDocumentPointerDown(e);
					}, wu);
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
						sy
					],
					minDate: "minDate",
					maxDate: "maxDate",
					value: "value"
				},
				outputs: {
					valueChange: "valueChange",
					validationErrorChange: "validationErrorChange"
				},
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
					multi: !0
				}, {
					provide: Gb,
					useExisting: kn(() => e),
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
					e & 1 && (z(0, "div", 0)(1, "div", 1)(2, "input", 2), G("input", function(e) {
						return t.onInput(e);
					})("blur", function() {
						return t.onInputBlur();
					}), B(), j(3, fC, 2, 2, "span", 3), j(4, pC, 2, 0, "button", 4), z(5, "button", 5), G("click", function() {
						return t.toggle();
					}), V(6, "i", 6), B()(), j(7, EC, 26, 34, "div", 7), B()), e & 2 && (J("open", t.open), O(), A("data-state", t.visualState === "default" ? null : t.visualState), O(), U("name", t.name || null)("value", t.inputText)("placeholder", t.effectivePlaceholder)("disabled", t.isDisabled)("required", t.required), A("maxlength", t.withTime ? 17 : 10)("readonly", t.isReadonly ? "" : null)("aria-invalid", t.visualState === "error" ? "true" : null), O(), M(t.visualState === "success" || t.visualState === "error" ? 3 : -1), O(), M(t.inputText && !t.isDisabled && !t.readonly ? 4 : -1), O(), U("disabled", t.isDisabled || t.readonly), A("aria-label", t.open ? "Kalender schließen" : "Kalender öffnen")("aria-expanded", t.open)("aria-controls", t.open ? t.dialogId : null), O(2), M(t.open ? 7 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, AC = class e {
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-divider"]],
				hostVars: 3,
				hostBindings: function(e, t) {
					e & 2 && (A("role", t.role), Y(t.hostClasses));
				},
				inputs: { color: "color" },
				decls: 0,
				vars: 0,
				template: function(e, t) {},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, jC = ["*"];
	function MC(e, t) {
		e & 1 && (z(0, "span", 1), X(1, " *"), B());
	}
	function NC(e, t) {
		if (e & 1 && (z(0, "p", 4), X(1), B()), e & 2) {
			let e = K(2);
			U("id", e.errorMessageId), O(), Z(e.errorMessages[0]);
		}
	}
	function PC(e, t) {
		if (e & 1 && (z(0, "li"), X(1), B()), e & 2) {
			let e = t.$implicit;
			O(), Z(e);
		}
	}
	function FC(e, t) {
		if (e & 1 && (z(0, "ul", 5), N(1, PC, 2, 1, "li", null, t_), B()), e & 2) {
			let e = K(2);
			U("id", e.errorMessageId), O(), P(e.errorMessages);
		}
	}
	function IC(e, t) {
		if (e & 1 && j(0, NC, 2, 2, "p", 4)(1, FC, 3, 1, "ul", 5), e & 2) {
			let e = K();
			M(e.errorMessages.length === 1 ? 0 : e.errorMessages.length > 1 ? 1 : -1);
		}
	}
	function LC(e, t) {
		if (e & 1 && (z(0, "p", 2), X(1), B()), e & 2) {
			let e = K();
			U("id", e.inputMessageId), O(), Z(e.inputMessages[0]);
		}
	}
	function RC(e, t) {
		if (e & 1 && (z(0, "li"), X(1), B()), e & 2) {
			let e = t.$implicit;
			O(), Z(e);
		}
	}
	function zC(e, t) {
		if (e & 1 && (z(0, "ul", 3), N(1, RC, 2, 1, "li", null, t_), B()), e & 2) {
			let e = K();
			U("id", e.inputMessageId), O(), P(e.inputMessages);
		}
	}
	var BC = 0, VC = class e {
		constructor() {
			this.generatedId = `dguv-fieldset-${BC++}`, this.legend = "", this.state = "default", this.inputMessage = "", this.errorMessage = "", this.required = !1, this.disabled = !1;
		}
		get inputMessages() {
			return HC(this.inputMessage);
		}
		get errorMessages() {
			return this.state === "error" ? HC(this.errorMessage) : [];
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
			this.ɵcmp = k({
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
				ngContentSelectors: jC,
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
					e & 1 && (b_(), z(0, "fieldset", 0)(1, "legend"), X(2), j(3, MC, 2, 0, "span", 1), B(), q(4), j(5, IC, 2, 1), j(6, LC, 2, 2, "p", 2)(7, zC, 3, 1, "ul", 3), B()), e & 2 && (J("error", t.state === "error")("disabled", t.disabled), U("disabled", t.disabled), A("aria-describedby", t.describedBy), O(2), Q(" ", t.legend, " "), O(), M(t.required ? 3 : -1), O(2), M(t.state === "error" ? 5 : -1), O(), M(t.inputMessages.length === 1 ? 6 : t.inputMessages.length > 1 ? 7 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function HC(e) {
		return (Array.isArray(e) ? e : [e]).filter((e) => !!e);
	}
	var UC = ["tip"], WC = ["*"];
	function GC(e, t) {
		e & 1 && V(0, "span", 2), e & 2 && U("innerHTML", K().textHtml, vu);
	}
	function KC(e, t) {
		e & 1 && X(0), e & 2 && Q(" ", K().text, " ");
	}
	var qC = 0, JC = class e {
		constructor(e, t) {
			this.host = e, this.renderer = t, this.text = "", this.textHtml = "", this.align = "center", this.tooltipId = `dguv-tooltip-${qC++}`, this.visible = !1, this.placement = "top", this.dismissed = !1;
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
				return new (t || e)(qm(Nc), qm(Em));
			};
		}
		static {
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-tooltip"]],
				viewQuery: function(e, t) {
					if (e & 1 && C_(UC, 7), e & 2) {
						let e;
						w_(e = T_()) && (t.tip = e.first);
					}
				},
				hostBindings: function(e, t) {
					e & 1 && W("mouseenter", function() {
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
				ngContentSelectors: WC,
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
					e & 1 && (b_(), q(0), z(1, "span", 1, 0), j(3, GC, 1, 1, "span", 2)(4, KC, 1, 1), B()), e & 2 && (O(), J("align-left", t.align === "left")("align-center", t.align === "center")("align-right", t.align === "right")("is-visible", t.visible)("is-below", t.placement === "bottom"), U("id", t.tooltipId), O(2), M(t.textHtml ? 3 : 4));
				},
				styles: ["[_nghost-%COMP%]{position:relative;display:inline-flex}[_nghost-%COMP%]   .tooltip[_ngcontent-%COMP%]{position:absolute;bottom:calc(100% + var(--%NS%ref-size-08));opacity:0;visibility:hidden;transition:opacity .15s ease,visibility .15s ease}[_nghost-%COMP%]   .tooltip.is-visible[_ngcontent-%COMP%]{opacity:1;visibility:visible}[_nghost-%COMP%]   .tooltip.align-center[_ngcontent-%COMP%]{left:50%;transform:translate(-50%)}[_nghost-%COMP%]   .tooltip.align-left[_ngcontent-%COMP%]{left:0}[_nghost-%COMP%]   .tooltip.align-right[_ngcontent-%COMP%]{right:0}[_nghost-%COMP%]   .tooltip.is-below[_ngcontent-%COMP%]{top:calc(100% + var(--%NS%ref-size-08));bottom:auto}[_nghost-%COMP%]   .tooltip.is-below[_ngcontent-%COMP%]:after{top:auto;bottom:100%;border-top:0;border-bottom:var(--%NS%ref-size-08) solid var(--%NS%sys-color-surface-inverted-neutral-fill)}"],
				changeDetection: 1
			});
		}
	}, YC = [[
		["input"],
		["textarea"],
		["select"],
		["dguv-select"],
		["dguv-multi-select"],
		["dguv-datepicker"],
		["dguv-timepicker"]
	]], XC = ["input, textarea, select, dguv-select, dguv-multi-select, dguv-datepicker, dguv-timepicker"];
	function ZC(e, t) {
		e & 1 && (I(0, "span", 11), X(1, " *"), L());
	}
	function QC(e, t) {
		if (e & 1 && (I(0, "div", 1)(1, "label", 10)(2, "span"), X(3), j(4, ZC, 2, 0, "span", 11), L()(), I(5, "dguv-tooltip", 12)(6, "dguv-interactive-icon", 13), Co(), I(7, "svg", 14), R(8, "path", 15), L()()()()), e & 2) {
			let e = K();
			O(), J("sr-only", e.srOnly), F("id", e.labelId), A("for", e.controlId), O(2), Q("", e.label, " "), O(), M(e.required ? 4 : -1), O(), F("text", e.infoTooltip)("textHtml", e.infoTooltipHtml), O(), F("label", e.infoLabel)("disabled", e.disabled);
		}
	}
	function $C(e, t) {
		e & 1 && (I(0, "span", 11), X(1, " *"), L());
	}
	function ew(e, t) {
		if (e & 1 && (I(0, "label"), X(1), j(2, $C, 2, 0, "span", 11), L()), e & 2) {
			let e = K();
			J("sr-only", e.srOnly), A("for", e.controlId), O(), Q(" ", e.label, " "), O(), M(e.required ? 2 : -1);
		}
	}
	function tw(e, t) {
		if (e & 1 && (I(0, "span", 3), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.unit);
		}
	}
	function nw(e, t) {
		e & 1 && (Co(), I(0, "svg", 16), R(1, "path", 17), L());
	}
	function rw(e, t) {
		e & 1 && (Co(), I(0, "svg", 16), R(1, "path", 18), L());
	}
	function iw(e, t) {
		if (e & 1 && (I(0, "span", 4), j(1, nw, 2, 0, "svg", 16), j(2, rw, 2, 0, "svg", 16), L()), e & 2) {
			let e = K();
			O(), M(e.state === "success" ? 1 : -1), O(), M(e.state === "error" ? 2 : -1);
		}
	}
	function aw(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-interactive-icon", 19), W("click", function() {
				return T(e), E(K().togglePasswordVisibility());
			}), R(1, "i", 11), L();
		}
		if (e & 2) {
			let e = K();
			F("label", e.passwordVisible ? e.passwordHideLabel : e.passwordShowLabel)("disabled", e.disabled), O(), Y(e.passwordVisible ? "ph ph-eye-slash" : "ph ph-eye");
		}
	}
	function ow(e, t) {
		if (e & 1 && (I(0, "p", 6), X(1), L()), e & 2) {
			let e = K();
			F("id", e.errorMessageId), O(), Z(e.errorMessages[0]);
		}
	}
	function sw(e, t) {
		if (e & 1 && (I(0, "li"), X(1), L()), e & 2) {
			let e = t.$implicit;
			O(), Z(e);
		}
	}
	function cw(e, t) {
		if (e & 1 && (I(0, "ul", 7), N(1, sw, 2, 1, "li", null, t_), L()), e & 2) {
			let e = K();
			F("id", e.errorMessageId), O(), P(e.errorMessages);
		}
	}
	function lw(e, t) {
		if (e & 1 && (I(0, "p", 8), X(1), L()), e & 2) {
			let e = K();
			F("id", e.inputMessageId), O(), Z(e.inputMessages[0]);
		}
	}
	function uw(e, t) {
		if (e & 1 && (I(0, "li"), X(1), L()), e & 2) {
			let e = t.$implicit;
			O(), Z(e);
		}
	}
	function dw(e, t) {
		if (e & 1 && (I(0, "ul", 9), N(1, uw, 2, 1, "li", null, t_), L()), e & 2) {
			let e = K();
			F("id", e.inputMessageId), O(), P(e.inputMessages);
		}
	}
	var fw = class e {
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
				return new (t || e)(qm(Em), qm(Nc));
			};
		}
		static {
			this.ɵcmp = k({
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
				features: [Ds],
				ngContentSelectors: XC,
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
					e & 1 && (b_(YC), I(0, "div", 0), j(1, QC, 9, 10, "div", 1)(2, ew, 3, 5, "label", 2), I(3, "div"), q(4), j(5, tw, 2, 1, "span", 3), j(6, iw, 3, 2, "span", 4), j(7, aw, 2, 4, "dguv-interactive-icon", 5), L(), j(8, ow, 2, 2, "p", 6)(9, cw, 3, 1, "ul", 7), j(10, lw, 2, 2, "p", 8)(11, dw, 3, 1, "ul", 9), L()), e & 2 && (J("error", t.state === "error")("success", t.state === "success")("disabled", t.disabled), O(), M(t.info ? 1 : 2), O(2), J("field-with-icon", t.showIcon)("field-with-unit", t.showUnit)("field-with-toggle", t.passwordToggle), A("style", t.unitWrapperStyle, yu), O(2), M(t.showUnit ? 5 : -1), O(), M(t.showIcon ? 6 : -1), O(), M(t.passwordToggle ? 7 : -1), O(), M(t.errorMessages.length === 1 ? 8 : t.errorMessages.length > 1 ? 9 : -1), O(2), M(t.inputMessages.length === 1 ? 10 : t.inputMessages.length > 1 ? 11 : -1));
				},
				dependencies: [Ib, JC],
				styles: ["[_nghost-%COMP%]{display:block}.label-row[_ngcontent-%COMP%]   dguv-tooltip[_ngcontent-%COMP%]{margin-block:calc((var(--%NS%comp-label-line-height) - var(--%NS%icon-interactive-hit-area)) / 2)}"],
				changeDetection: 1
			});
		}
	}, pw = ["*"];
	function mw(e, t) {
		e & 1 && g_(0);
	}
	function hw(e, t) {
		e & 1 && g_(0);
	}
	function gw(e, t) {
		if (e & 1 && (I(0, "fieldset")(1, "legend"), X(2), L(), Og(3, mw, 1, 0, "ng-container", 3)(4, hw, 1, 0, "ng-container", 3), L()), e & 2) {
			let e = K(), t = E_(3), n = E_(5);
			Y(e.sectionClasses), O(2), Z(e.heading), O(), F("ngTemplateOutlet", t), O(), F("ngTemplateOutlet", n);
		}
	}
	function _w(e, t) {
		if (e & 1 && (I(0, "h3", 4), X(1), L()), e & 2) {
			let e = K(2);
			F("id", e.headingId), O(), Z(e.heading);
		}
	}
	function vw(e, t) {
		if (e & 1 && (I(0, "h4", 4), X(1), L()), e & 2) {
			let e = K(2);
			F("id", e.headingId), O(), Z(e.heading);
		}
	}
	function yw(e, t) {
		if (e & 1 && (I(0, "h5", 4), X(1), L()), e & 2) {
			let e = K(2);
			F("id", e.headingId), O(), Z(e.heading);
		}
	}
	function bw(e, t) {
		if (e & 1 && (I(0, "h6", 4), X(1), L()), e & 2) {
			let e = K(2);
			F("id", e.headingId), O(), Z(e.heading);
		}
	}
	function xw(e, t) {
		if (e & 1 && (I(0, "h2", 4), X(1), L()), e & 2) {
			let e = K(2);
			F("id", e.headingId), O(), Z(e.heading);
		}
	}
	function Sw(e, t) {
		e & 1 && g_(0);
	}
	function Cw(e, t) {
		e & 1 && g_(0);
	}
	function ww(e, t) {
		if (e & 1 && (I(0, "section"), j(1, _w, 2, 2, "h3", 4)(2, vw, 2, 2, "h4", 4)(3, yw, 2, 2, "h5", 4)(4, bw, 2, 2, "h6", 4)(5, xw, 2, 2, "h2", 4), Og(6, Sw, 1, 0, "ng-container", 3)(7, Cw, 1, 0, "ng-container", 3), L()), e & 2) {
			let e, t = K(), n = E_(3), r = E_(5);
			Y(t.sectionClasses), A("aria-labelledby", t.headingId), O(), M((e = t.headingLevel) === 3 ? 1 : e === 4 ? 2 : e === 5 ? 3 : e === 6 ? 4 : 5), O(5), F("ngTemplateOutlet", n), O(), F("ngTemplateOutlet", r);
		}
	}
	function Tw(e, t) {
		if (e & 1 && (I(0, "p", 5), X(1), L()), e & 2) {
			let e = K(2);
			O(), Z(e.description);
		}
	}
	function Ew(e, t) {
		e & 1 && j(0, Tw, 2, 1, "p", 5), e & 2 && M(K().description ? 0 : -1);
	}
	function Dw(e, t) {
		e & 1 && q(0);
	}
	var Ow = 0, kw = class e {
		constructor() {
			this.headingId = `dguv-form-section-${Ow++}-title`, this.heading = "", this.element = "section", this.headingLevel = 2, this.description = "", this.indented = !1;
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-form-section"]],
				inputs: {
					heading: "heading",
					element: "element",
					headingLevel: [
						2,
						"headingLevel",
						"headingLevel",
						sy
					],
					description: "description",
					indented: [
						2,
						"indented",
						"indented",
						$
					]
				},
				ngContentSelectors: pw,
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
					e & 1 && (b_(), j(0, gw, 5, 5, "fieldset", 2)(1, ww, 8, 6, "section", 2), Og(2, Ew, 1, 1, "ng-template", null, 0, Lv)(4, Dw, 1, 0, "ng-template", null, 1, Lv)), e & 2 && M(t.element === "fieldset" ? 0 : 1);
				},
				dependencies: [hy],
				styles: ["[_nghost-%COMP%]{display:block}[_nghost-%COMP%]:not(:first-child){margin-top:var(--%NS%responsive-spacing-xxl)}.form-section[_nghost-%COMP%], .form-section   [_nghost-%COMP%]{margin-top:0}"],
				changeDetection: 1
			});
		}
	};
	function Aw(e, t) {
		if (e & 1 && (z(0, "span", 4), X(1), B()), e & 2) {
			let e = K();
			O(), Z(e.wordmark);
		}
	}
	function jw(e, t) {
		if (e & 1 && (z(0, "span", 6), X(1), B()), e & 2) {
			let e = K(2);
			O(), Z(e.sublineA);
		}
	}
	function Mw(e, t) {
		if (e & 1 && (z(0, "span", 6), X(1), B()), e & 2) {
			let e = K(2);
			O(), Z(e.sublineB);
		}
	}
	function Nw(e, t) {
		if (e & 1 && (z(0, "span", 5), j(1, jw, 2, 1, "span", 6), j(2, Mw, 2, 1, "span", 6), B()), e & 2) {
			let e = K();
			O(), M(e.sublineA ? 1 : -1), O(), M(e.sublineB ? 2 : -1);
		}
	}
	var Pw = class e {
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-logo"]],
				hostVars: 3,
				hostBindings: function(e, t) {
					e & 2 && (A("style", t.hostStyle, yu), Y(t.hostClass));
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
					e & 1 && (z(0, "span", 0), Co(), z(1, "svg", 1), V(2, "path", 2)(3, "path", 3), B(), j(4, Aw, 2, 1, "span", 4), B(), j(5, Nw, 3, 2, "span", 5)), e & 2 && (O(), A("role", t.showWordmark ? null : "img")("aria-hidden", t.showWordmark ? "true" : null)("aria-label", t.showWordmark ? null : t.wordmark || "Logo"), O(3), M(t.showWordmark ? 4 : -1), O(), M(t.showSublines ? 5 : -1));
				},
				encapsulation: 2,
				changeDetection: 1
			});
		}
	}, Fw = [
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
	], Iw = [
		"[search]",
		"[meta]",
		"[brand]"
	];
	function Lw(e, t) {
		if (e & 1 && (I(0, "a", 2), g_(1, 7), L()), e & 2) {
			let e = K(), t = E_(4);
			F("href", e.logo.href, bu), O(), F("ngTemplateOutlet", t);
		}
	}
	function Rw(e, t) {
		if (e & 1 && (I(0, "span", 3), g_(1, 7), L()), e & 2) {
			K();
			let e = E_(4);
			O(), F("ngTemplateOutlet", e);
		}
	}
	function zw(e, t) {
		if (e & 1 && R(0, "img", 8), e & 2) {
			let e = K(3);
			F("src", e.logo.src)("alt", e.logo.alt ?? e.logo.wordmark ?? "");
		}
	}
	function Bw(e, t) {
		if (e & 1 && R(0, "dguv-logo", 9), e & 2) {
			let e = K(3);
			F("variant", e.logo.variant ?? "full")("wordmark", e.logo.wordmark ?? "LOGO")("sublineA", e.logo.sublineA ?? "")("sublineB", e.logo.sublineB ?? "")("base", e.logo.base ?? "");
		}
	}
	function Vw(e, t) {
		e & 1 && j(0, zw, 1, 2, "img", 8)(1, Bw, 1, 5, "dguv-logo", 9), e & 2 && M(+!K(2).logo.src);
	}
	function Hw(e, t) {
		e & 1 && q(0, 2, null, Vw, 2, 1);
	}
	function Uw(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 12), W("click", function() {
				return T(e), E(K(2).toggleSearch());
			}), R(1, "i", 13)(2, "i", 14), L();
		}
		if (e & 2) {
			let e = K(2);
			A("aria-label", e.searchLabel)("aria-expanded", e.searchOpen)("aria-controls", e.searchId);
		}
	}
	function Ww(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 15), W("click", function() {
				return T(e), E(K(2).toggleMenu());
			}), R(1, "i", 16)(2, "i", 14), L();
		}
		if (e & 2) {
			let e = K(2);
			A("aria-label", e.menuLabel)("aria-expanded", e.menuOpen)("aria-controls", e.menuControls || null);
		}
	}
	function Gw(e, t) {
		if (e & 1 && (I(0, "div", 6), j(1, Uw, 3, 3, "button", 10), j(2, Ww, 3, 3, "button", 11), L()), e & 2) {
			let e = K();
			O(), M(e.showSearchToggle ? 1 : -1), O(), M(e.showMenuToggle ? 2 : -1);
		}
	}
	var Kw = 0, qw = class e {
		constructor() {
			this.host = b(Nc), this.injector = b(jo), this.searchId = `dguv-header-search-${Kw++}`, this.logo = {}, this.showSearchToggle = !1, this.showMenuToggle = !1, this.searchOpen = !1, this.searchOpenChange = new D(), this.menuOpen = !1, this.menuOpenChange = new D(), this.menuControls = "", this.searchLabel = "Suche", this.menuLabel = "Menü", this.hostClass = "header", this.role = "banner";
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
			this.searchOpen = e, this.searchOpenChange.emit(e), e && (this.menuOpen && this.setMenuOpen(!1), Rd(() => this.host.nativeElement.querySelector(".header-search input")?.focus(), { injector: this.injector }));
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-header"]],
				hostVars: 5,
				hostBindings: function(e, t) {
					e & 2 && (A("role", t.role), Y(t.hostClass), J("search-open", t.searchOpenClass));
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
				ngContentSelectors: Iw,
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
					e & 1 && (b_(Fw), I(0, "div", 1), j(1, Lw, 2, 2, "a", 2)(2, Rw, 2, 1, "span", 3), Og(3, Hw, 2, 0, "ng-template", null, 0, Lv), I(5, "div", 4), q(6), L(), I(7, "div", 5), q(8, 1), L(), j(9, Gw, 3, 2, "div", 6), L()), e & 2 && (O(), M(t.logo.href ? 1 : 2), O(4), F("id", t.searchId), O(4), M(t.showSearchToggle || t.showMenuToggle ? 9 : -1));
				},
				dependencies: [Pw, hy],
				encapsulation: 2,
				changeDetection: 1
			});
		}
	}, Jw = [[[
		"",
		"dguvheromedia",
		""
	]], [[
		"",
		"dguvheroactions",
		""
	]]], Yw = ["[dguvheromedia]", "[dguvheroactions]"];
	function Xw(e, t) {
		if (e & 1 && (z(0, "span", 4), X(1), B()), e & 2) {
			let e = t.$implicit;
			Y(K(2).sloganLineClasses), O(), Z(e);
		}
	}
	function Zw(e, t) {
		if (e & 1 && (z(0, "div", 1), N(1, Xw, 2, 3, "span", 3, t_), B()), e & 2) {
			let e = K();
			O(), P(e.sloganLines);
		}
	}
	function Qw(e, t) {
		e & 1 && V(0, "div", 7), e & 2 && U("innerHTML", K(2).textHtml, vu);
	}
	function $w(e, t) {
		if (e & 1 && (z(0, "p", 8), X(1), B()), e & 2) {
			let e = K(2);
			O(), Z(e.text);
		}
	}
	function eT(e, t) {
		e & 1 && (z(0, "div", 9), q(1, 1), B());
	}
	function tT(e, t) {
		if (e & 1 && (z(0, "div")(1, "div", 5)(2, "h1", 6), X(3), B(), j(4, Qw, 1, 1, "div", 7)(5, $w, 2, 1, "p", 8), B(), j(6, eT, 2, 0, "div", 9), B()), e & 2) {
			let e = K();
			Y(e.contentClasses), O(3), Z(e.title), O(), M(e.textHtml ? 4 : e.text ? 5 : -1), O(2), M(e.showActions ? 6 : -1);
		}
	}
	var nT = class e {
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
			this.ɵcmp = k({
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
				ngContentSelectors: Yw,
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
					e & 1 && (b_(Jw), z(0, "article")(1, "div", 0), q(2), B(), j(3, Zw, 3, 0, "div", 1)(4, tT, 7, 5, "div", 2), B()), e & 2 && (Y(t.heroClasses), O(3), M(t.image === "slogan" ? 3 : 4));
				},
				dependencies: [gy],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, rT = ["*"], iT = class e {
		constructor() {
			this.label = "", this.type = "button", this.disabled = !1;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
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
				ngContentSelectors: rT,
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
					e & 1 && (b_(), z(0, "button", 0), q(1), B()), e & 2 && (U("type", t.type)("disabled", t.disabled), A("aria-label", t.label || null));
				},
				styles: ["[_nghost-%COMP%]{display:inline-flex}"],
				changeDetection: 1
			});
		}
	}, aT = [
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
	], oT = [
		"[dguvinfocardbadge]",
		"[dguvinfocardcategory]",
		"[dguvinfocardmedia]",
		"[dguvinfocardicon]",
		"[dguvinfocardsubline]",
		"[dguvinfocardbottomslot]",
		"[dguvinfocardactions]"
	];
	function sT(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 14), W("click", function() {
				return T(e), E(K().cardClick.emit());
			}), L();
		}
		e & 2 && A("aria-labelledby", K().headlineId);
	}
	function cT(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-interactive-icon", 15), W("click", function() {
				return T(e), E(K().dismiss.emit());
			}), R(1, "i", 16), L();
		}
		if (e & 2) {
			let e = K();
			F("label", e.headline + " " + e.dismissLabel);
		}
	}
	function lT(e, t) {
		e & 1 && (I(0, "div", 2), q(1), L());
	}
	function uT(e, t) {
		e & 1 && (I(0, "div", 3), q(1, 1), L());
	}
	function dT(e, t) {
		e & 1 && (I(0, "div", 4), q(1, 2), L());
	}
	function fT(e, t) {
		e & 1 && (I(0, "span", 7), q(1, 3), L());
	}
	function pT(e, t) {
		e & 1 && (I(0, "div", 10), q(1, 4), L());
	}
	function mT(e, t) {
		if (e & 1 && (I(0, "p", 11), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.text);
		}
	}
	function hT(e, t) {
		e & 1 && (I(0, "div", 12), q(1, 5), L());
	}
	function gT(e, t) {
		e & 1 && (I(0, "div"), q(1, 6), L()), e & 2 && Y(K().actionsClasses);
	}
	var _T = 0, vT = class e {
		constructor() {
			this.headline = "", this.text = "", this.direction = "column", this.rimless = !1, this.showBorder = !0, this.showMedia = !0, this.showCategory = !1, this.showActions = !1, this.actionsAlign = "start", this.showIcon = !1, this.showSubline = !1, this.showBottomSlot = !1, this.showBadge = !1, this.interactive = !1, this.cardClick = new D(), this.dismissible = !1, this.dismissLabel = "entfernen", this.dismiss = new D(), this.headlineId = `dguv-info-card-${_T++}-headline`;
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
			this.ɵcmp = k({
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
				ngContentSelectors: oT,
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
					e & 1 && (b_(aT), I(0, "article"), j(1, sT, 1, 1, "button", 0), j(2, cT, 2, 1, "dguv-interactive-icon", 1), j(3, lT, 2, 0, "div", 2), j(4, uT, 2, 0, "div", 3), j(5, dT, 2, 0, "div", 4), I(6, "div", 5)(7, "div", 6), j(8, fT, 2, 0, "span", 7), I(9, "div", 8)(10, "h3", 9), X(11), L(), j(12, pT, 2, 0, "div", 10), L()(), j(13, mT, 2, 1, "p", 11), j(14, hT, 2, 0, "div", 12), j(15, gT, 2, 2, "div", 13), L()()), e & 2 && (Y(t.cardClasses), O(), M(t.interactive ? 1 : -1), O(), M(t.dismissible ? 2 : -1), O(), M(t.showBadge ? 3 : -1), O(), M(t.showCategory ? 4 : -1), O(), M(t.showMedia ? 5 : -1), O(3), M(t.showIcon ? 8 : -1), O(2), F("id", t.headlineId), O(), Z(t.headline), O(), M(t.showSubline ? 12 : -1), O(), M(t.text ? 13 : -1), O(), M(t.showBottomSlot ? 14 : -1), O(), M(t.showActions ? 15 : -1));
				},
				dependencies: [Ib],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, yT = /* @__PURE__ */ new WeakMap();
	function bT(e) {
		let t = yT.get(e);
		t || (t = {
			count: 0,
			previousOverflow: ""
		}, yT.set(e, t));
		let n = t;
		n.count === 0 && (n.previousOverflow = e.body.style.overflow, e.body.style.overflow = "hidden"), n.count += 1;
		let r = !1;
		return () => {
			r || (r = !0, --n.count, n.count === 0 && (e.body.style.overflow = n.previousOverflow));
		};
	}
	var xT = ["dialog"], ST = ["*"];
	function CT(e, t) {
		if (e & 1 && (z(0, "h2", 3), X(1), B()), e & 2) {
			let e = K();
			U("id", e.titleId), O(), Z(e.title);
		}
	}
	function wT(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "div", 7)(1, "button", 8), G("click", function() {
				return T(e), E(K().onCancel());
			}), X(2), B(), z(3, "button", 9), G("click", function() {
				return T(e), E(K().onConfirm());
			}), X(4), B()();
		}
		if (e & 2) {
			let e = K();
			O(2), Q(" ", e.cancelLabel, " "), O(2), Q(" ", e.confirmLabel, " ");
		}
	}
	var TT = 0, ET = class e {
		constructor() {
			this.doc = b(Mo), this.uid = TT++, this.titleId = `dguv-modal-title-${this.uid}`, this.bodyId = `dguv-modal-body-${this.uid}`, this.title = "", this.ariaLabel = "", this.describeContent = !1, this.closeLabel = "Dialog schließen", this.cancelLabel = "Abbrechen", this.confirmLabel = "Bestätigen", this.showFooter = !0, this.closeOnBackdrop = !0, this.opened = new D(), this.closed = new D(), this.cancelled = new D(), this.confirmed = new D(), this.isOpen = !1, this.lastFocused = null, this.releaseScrollLock = null;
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
			this.lastFocused = e instanceof HTMLElement && e !== this.doc.body ? e : null, this.isOpen = !0, this.releaseScrollLock ??= bT(this.doc), this.dialogRef && this.showDialog(), this.opened.emit();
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-modal"]],
				viewQuery: function(e, t) {
					if (e & 1 && C_(xT, 5), e & 2) {
						let e;
						w_(e = T_()) && (t.dialogRef = e.first);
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
				ngContentSelectors: ST,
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
					e & 1 && (b_(), z(0, "dialog", 1, 0), G("click", function(e) {
						return t.onDialogClick(e);
					})("close", function() {
						return t.onNativeClose();
					}), z(2, "div", 2), j(3, CT, 2, 2, "h2", 3), z(4, "button", 4), G("click", function() {
						return t.close();
					}), V(5, "i", 5), B()(), z(6, "div", 6), q(7), B(), j(8, wT, 5, 2, "div", 7), B()), e & 2 && (A("aria-labelledby", t.title ? t.titleId : null)("aria-label", t.title ? null : t.ariaLabel || null)("aria-describedby", t.describeContent ? t.bodyId : null), O(3), M(t.title ? 3 : -1), O(), A("aria-label", t.closeLabel), O(2), U("id", t.bodyId), O(2), M(t.showFooter ? 8 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	}, DT = "dguv:flyout-open";
	function OT(e) {
		typeof document > "u" || document.dispatchEvent(new CustomEvent(DT, { detail: { owner: e } }));
	}
	function kT(e, t) {
		if (typeof document > "u") return () => {};
		let n = (n) => {
			n.detail?.owner !== e && t();
		};
		return document.addEventListener(DT, n), () => document.removeEventListener(DT, n);
	}
	function AT(e) {
		return !!e.unterpunkte && e.unterpunkte.length > 0;
	}
	function jT(e) {
		return !!(e.loginBeschraenkung || e.userBeschraenkung);
	}
	function MT(e) {
		return !!e.externerLink;
	}
	function NT(e, t) {
		return e.serviceUrl ? MT(e) || !t ? e.serviceUrl : t.replace(/\/+$/, "") + "/" + e.serviceUrl.replace(/^\/+/, "") : "#";
	}
	function PT(e) {
		return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
	}
	var FT = [[[
		"",
		"utility",
		""
	]]], IT = ["[utility]"], LT = (e, t) => ({
		$implicit: e,
		level: 2,
		active: t
	}), RT = (e, t) => ({
		$implicit: e,
		level: 3,
		active: t
	}), zT = (e) => ({
		$implicit: e,
		level: 4,
		active: null
	});
	function BT(e, t) {
		e & 1 && R(0, "i", 9);
	}
	function VT(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 7), W("click", function() {
				T(e);
				let t = K(), n = t.$implicit, r = t.level;
				return E(K().selectColumn(n, r));
			}), I(1, "span", 8), X(2), L(), j(3, BT, 1, 0, "i", 9), R(4, "i", 10), L();
		}
		if (e & 2) {
			let e = K(), t = e.$implicit, n = e.active, r = K();
			J("selected", t === n), A("aria-expanded", t === n)("title", t.beschreibung || null), O(2), Z(t.name), O(), M(r.isLocked(t) ? 3 : -1);
		}
	}
	function HT(e, t) {
		e & 1 && R(0, "i", 9);
	}
	function UT(e, t) {
		if (e & 1 && (R(0, "i", 12), I(1, "span", 13), X(2), L()), e & 2) {
			let e = K(3);
			O(2), Z(e.externalLinkHint);
		}
	}
	function WT(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "a", 11), W("click", function(t) {
				T(e);
				let n = K().$implicit;
				return E(K().onLeafClick(n, t));
			}), I(1, "span", 8), X(2), L(), j(3, HT, 1, 0, "i", 9), j(4, UT, 3, 1), L();
		}
		if (e & 2) {
			let e = K().$implicit, t = K();
			A("href", t.serviceHref(e), bu)("target", t.isExternal(e) ? "_blank" : null)("rel", t.isExternal(e) ? "noopener noreferrer" : null)("title", e.beschreibung || null), O(2), Z(e.name), O(), M(t.isLocked(e) ? 3 : -1), O(), M(t.isExternal(e) ? 4 : -1);
		}
	}
	function GT(e, t) {
		if (e & 1 && j(0, VT, 5, 6, "button", 5)(1, WT, 5, 7, "a", 6), e & 2) {
			let e = t.$implicit;
			M(+!K().hasChildren(e));
		}
	}
	function KT(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 16), W("click", function() {
				T(e);
				let t = K().$implicit;
				return E(K().toggleFlyout(t));
			}), X(1), R(2, "i", 17), L();
		}
		if (e & 2) {
			let e = K().$implicit, t = K();
			J("selected", t.activeTop === e), A("aria-expanded", t.activeTop === e), O(), Q(" ", e.name, " ");
		}
	}
	function qT(e, t) {
		if (e & 1 && (R(0, "i", 19), I(1, "span", 13), X(2), L()), e & 2) {
			let e = K(3);
			O(2), Z(e.externalLinkHint);
		}
	}
	function JT(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "a", 18), W("click", function(t) {
				T(e);
				let n = K().$implicit;
				return E(K().onLeafClick(n, t));
			}), X(1), j(2, qT, 3, 1), L();
		}
		if (e & 2) {
			let e = K().$implicit, t = K();
			A("href", t.serviceHref(e), bu)("target", t.isExternal(e) ? "_blank" : null)("rel", t.isExternal(e) ? "noopener noreferrer" : null), O(), Q(" ", e.name, " "), O(), M(t.isExternal(e) ? 2 : -1);
		}
	}
	function YT(e, t) {
		if (e & 1 && (I(0, "li"), j(1, KT, 3, 4, "button", 14)(2, JT, 3, 5, "a", 15), L()), e & 2) {
			let e = t.$implicit, n = K();
			O(), M(n.hasChildren(e) ? 1 : 2);
		}
	}
	function XT(e, t) {
		e & 1 && g_(0);
	}
	function ZT(e, t) {
		if (e & 1 && (I(0, "li"), Og(1, XT, 1, 0, "ng-container", 25), L()), e & 2) {
			let e = t.$implicit, n = K(2), r = E_(1);
			O(), F("ngTemplateOutlet", r)("ngTemplateOutletContext", Nv(2, LT, e, n.activeL2));
		}
	}
	function QT(e, t) {
		e & 1 && g_(0);
	}
	function $T(e, t) {
		if (e & 1 && (I(0, "li"), Og(1, QT, 1, 0, "ng-container", 25), L()), e & 2) {
			let e = t.$implicit, n = K(3), r = E_(1);
			O(), F("ngTemplateOutlet", r)("ngTemplateOutletContext", Nv(2, RT, e, n.activeL3));
		}
	}
	function eE(e, t) {
		e & 1 && g_(0);
	}
	function tE(e, t) {
		if (e & 1 && (I(0, "li"), Og(1, eE, 1, 0, "ng-container", 25), L()), e & 2) {
			let e = t.$implicit;
			K(4);
			let n = E_(1);
			O(), F("ngTemplateOutlet", n)("ngTemplateOutletContext", Mv(2, zT, e));
		}
	}
	function nE(e, t) {
		if (e & 1 && (I(0, "ul", 27), N(1, tE, 2, 4, "li", null, t_), L()), e & 2) {
			let e = K(3);
			O(), P(e.level4Items);
		}
	}
	function rE(e, t) {
		if (e & 1 && (I(0, "div", 24)(1, "ul", 26), N(2, $T, 2, 5, "li", null, t_), L(), j(4, nE, 3, 0, "ul", 27), L()), e & 2) {
			let e = K(2);
			O(2), P(e.level3Items), O(2), M(e.activeL3 ? 4 : -1);
		}
	}
	function iE(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "div", 4)(1, "div", 20)(2, "dguv-interactive-icon", 21), W("click", function() {
				return T(e), E(K().close());
			}), R(3, "i", 22), L(), I(4, "ul", 23), N(5, ZT, 2, 5, "li", null, t_), L(), j(7, rE, 5, 1, "div", 24), L()();
		}
		if (e & 2) {
			let e = K();
			O(2), F("label", e.closeLabel), O(3), P(e.level2Items), O(2), M(e.activeL2 ? 7 : -1);
		}
	}
	var aE = class e {
		constructor() {
			this.host = b(Nc), this.doc = b(Mo), this.zone = b(Uo), this.cdr = b(Vv), this.stopExclusive = kT(this.host.nativeElement, () => {
				this.activeTop && (this.close(), this.cdr.markForCheck());
			}), this.trackingFlyoutTop = !1, this.measureFrame = 0, this.menuItems = [], this.relativeServiceUrl = "", this.ariaLabel = "Hauptnavigation", this.hasNavSheet = !1, this.closeLabel = "Menü schließen", this.externalLinkHint = "Öffnet in neuem Tab", this.itemSelect = new D(), this.activeTop = null, this.activeL2 = null, this.activeL3 = null, this.onViewportChange = () => {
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
			return AT(e);
		}
		isLocked(e) {
			return jT(e);
		}
		isExternal(e) {
			return MT(e);
		}
		serviceHref(e) {
			return NT(e, this.relativeServiceUrl);
		}
		onLeafClick(e, t) {
			this.isExternal(e) ? this.close() : PT(t) && (t.preventDefault(), this.itemSelect.emit(e), this.close());
		}
		toggleFlyout(e) {
			this.activeTop === e ? this.close() : (this.activeTop = e, this.activeL2 = null, this.activeL3 = null, this.trackFlyoutTop(!0), OT(this.host.nativeElement));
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-navbar"]],
				hostBindings: function(e, t) {
					e & 1 && W("click", function(e) {
						return t.onDocumentClick(e);
					}, wu)("keydown.escape", function() {
						return t.onEscape();
					}, wu);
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
				ngContentSelectors: IT,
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
					e & 1 && (b_(FT), Og(0, GT, 2, 1, "ng-template", null, 0, Lv), I(2, "nav", 1)(3, "div", 2)(4, "ul", 3), N(5, YT, 3, 1, "li", null, t_), L(), q(7), L(), j(8, iE, 8, 2, "div", 4), L()), e & 2 && (O(2), J("has-nav-sheet", t.hasNavSheet), A("aria-label", t.ariaLabel), O(3), P(t.menuItems), O(3), M(t.activeTop ? 8 : -1));
				},
				dependencies: [
					gy,
					hy,
					Ib
				],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, oE = [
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
	], sE = [
		"[utility-top]",
		"[utility-bottom]",
		"[meta]"
	], cE = () => [], lE = (e) => ({ $implicit: e });
	function uE(e, t) {
		if (e & 1 && (I(0, "span", 12), X(1), L()), e & 2) {
			let e = K(2).$implicit;
			O(), Z(e.beschreibung);
		}
	}
	function dE(e, t) {
		e & 1 && R(0, "i", 13);
	}
	function fE(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 9), W("click", function() {
				T(e);
				let t = K().$implicit;
				return E(K().openPanel(t));
			}), I(1, "span", 10)(2, "span", 11), X(3), L(), j(4, uE, 2, 1, "span", 12), L(), j(5, dE, 1, 0, "i", 13), R(6, "i", 14), L();
		}
		if (e & 2) {
			let e = K().$implicit, t = K();
			O(3), Z(e.name), O(), M(e.beschreibung ? 4 : -1), O(), M(t.isLocked(e) ? 5 : -1);
		}
	}
	function pE(e, t) {
		if (e & 1 && (I(0, "span", 12), X(1), L()), e & 2) {
			let e = K(2).$implicit;
			O(), Z(e.beschreibung);
		}
	}
	function mE(e, t) {
		e & 1 && R(0, "i", 13);
	}
	function hE(e, t) {
		if (e & 1 && (R(0, "i", 16), I(1, "span", 17), X(2), L()), e & 2) {
			let e = K(3);
			O(2), Z(e.externalLinkHint);
		}
	}
	function gE(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "a", 15), W("click", function(t) {
				T(e);
				let n = K().$implicit;
				return E(K().onLeafClick(n, t));
			}), I(1, "span", 10)(2, "span", 11), X(3), L(), j(4, pE, 2, 1, "span", 12), L(), j(5, mE, 1, 0, "i", 13), j(6, hE, 3, 1), L();
		}
		if (e & 2) {
			let e = K().$implicit, t = K();
			A("href", t.serviceHref(e), bu)("target", t.isExternal(e) ? "_blank" : null)("rel", t.isExternal(e) ? "noopener noreferrer" : null), O(3), Z(e.name), O(), M(e.beschreibung ? 4 : -1), O(), M(t.isLocked(e) ? 5 : -1), O(), M(t.isExternal(e) ? 6 : -1);
		}
	}
	function _E(e, t) {
		if (e & 1 && j(0, fE, 7, 3, "button", 7)(1, gE, 7, 7, "a", 8), e & 2) {
			let e = t.$implicit;
			M(+!K().hasChildren(e));
		}
	}
	function vE(e, t) {
		e & 1 && g_(0);
	}
	function yE(e, t) {
		if (e & 1 && (I(0, "li"), Og(1, vE, 1, 0, "ng-container", 22), L()), e & 2) {
			let e = t.$implicit;
			K(2);
			let n = E_(1);
			O(), F("ngTemplateOutlet", n)("ngTemplateOutletContext", Mv(2, lE, e));
		}
	}
	function bE(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 18), W("click", function() {
				return T(e), E(K().back());
			}), R(1, "i", 19), I(2, "span", 10)(3, "span", 11), X(4), L()()(), I(5, "h2", 20), X(6), L(), I(7, "ul", 21), N(8, yE, 2, 4, "li", null, t_), L();
		}
		if (e & 2) {
			let e = t.$implicit, n = K();
			O(4), Z(n.backLabel), O(), F("id", n.headlineId), O(), Q(" ", e.name, " "), O(2), P(e.unterpunkte ?? jv(3, cE));
		}
	}
	function xE(e, t) {
		e & 1 && g_(0);
	}
	function SE(e, t) {
		if (e & 1 && (I(0, "li"), Og(1, xE, 1, 0, "ng-container", 22), L()), e & 2) {
			let e = t.$implicit;
			K(2);
			let n = E_(1);
			O(), F("ngTemplateOutlet", n)("ngTemplateOutletContext", Mv(2, lE, e));
		}
	}
	function CE(e, t) {
		if (e & 1 && (I(0, "div", 5), Hg("nav-sheet-leaving"), zg("nav-sheet-entering"), I(1, "ul", 23), N(2, SE, 2, 4, "li", null, t_), L(), I(4, "div", 24), q(5, 1), L(), I(6, "div", 25), q(7, 2), L()()), e & 2) {
			let e = K();
			A("data-sheet-view", e.viewToken), O(2), P(e.menuItems);
		}
	}
	function wE(e, t) {
		e & 1 && g_(0);
	}
	function TE(e, t) {
		if (e & 1 && (I(0, "section", 6), Hg("nav-sheet-leaving"), zg("nav-sheet-entering"), Og(1, wE, 1, 0, "ng-container", 22), L()), e & 2) {
			let e = K(), n = E_(3);
			A("aria-labelledby", e.headlineId)("data-sheet-view", e.viewToken), O(), F("ngTemplateOutlet", n)("ngTemplateOutletContext", Mv(4, lE, t));
		}
	}
	function EE(e, t) {
		e & 1 && g_(0);
	}
	function DE(e, t) {
		if (e & 1 && (I(0, "section", 6), Hg("nav-sheet-leaving"), zg("nav-sheet-entering"), Og(1, EE, 1, 0, "ng-container", 22), L()), e & 2) {
			let e = K(), n = E_(3);
			A("aria-labelledby", e.headlineId)("data-sheet-view", e.viewToken), O(), F("ngTemplateOutlet", n)("ngTemplateOutletContext", Mv(4, lE, t));
		}
	}
	var OE = "not all and (min-width: 64rem)", kE = 0, AE = class e {
		constructor() {
			this.host = b(Nc), this.injector = b(jo), this.doc = b(Mo), this.sheetVisible = this.doc.defaultView?.matchMedia?.(OE) ?? null, this.releaseScrollLock = null, this.uid = `dguv-nav-sheet-${kE++}`, this.menuItems = [], this.relativeServiceUrl = "", this.open = !1, this.openChange = new D(), this.path = [], this.pathChange = new D(), this.ariaLabel = "Hauptnavigation", this.backToRootLabel = "Zurück zur Hauptnavigation", this.backLabelPrefix = "Zurück zu", this.externalLinkHint = "Öffnet in neuem Tab", this.itemSelect = new D(), this.direction = "none", this.panelSlot = 0, this.viewToken = 0, this.emittedPath = null, this.syncScrollLock = () => {
				let e = this.open && (this.sheetVisible?.matches ?? !0);
				e && !this.releaseScrollLock ? this.releaseScrollLock = bT(this.doc) : !e && this.releaseScrollLock && (this.releaseScrollLock(), this.releaseScrollLock = null);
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
			return AT(e);
		}
		isLocked(e) {
			return jT(e);
		}
		isExternal(e) {
			return MT(e);
		}
		serviceHref(e) {
			return NT(e, this.relativeServiceUrl);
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
			this.isExternal(e) ? this.close() : PT(t) && (t.preventDefault(), this.itemSelect.emit(e), this.close());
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
			Rd(() => {
				let r = this.viewElement(t), i = r?.querySelector(e);
				if (!r || !i || (i.focus({ preventScroll: n }), !n)) return;
				let a = (e) => {
					e.target === r && (r.removeEventListener("animationend", a), i.scrollIntoView({ block: "nearest" }));
				};
				r.addEventListener("animationend", a);
			}, { injector: this.injector });
		}
		focusFirstItem() {
			Rd(() => {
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
			this.ɵcmp = k({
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
				features: [Ds],
				ngContentSelectors: sE,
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
					if (e & 1 && (b_(oE), Og(0, _E, 2, 1, "ng-template", null, 0, Lv)(2, bE, 10, 4, "ng-template", null, 1, Lv), I(4, "nav", 2), W("keydown.escape", function(e) {
						return t.onEscape(e);
					}), I(5, "div", 3), q(6), L(), I(7, "div", 4), j(8, CE, 8, 1, "div", 5), j(9, TE, 2, 6, "section", 6), j(10, DE, 2, 6, "section", 6), L()()), e & 2) {
						let e, n;
						O(4), F("hidden", !t.open), A("aria-label", t.ariaLabel), O(3), J("dir-forward", t.direction === "forward")("dir-back", t.direction === "back"), O(), M(t.current ? -1 : 8), O(), M((e = t.panelSlot === 0 && t.current) ? 9 : -1, e), O(), M((n = t.panelSlot === 1 && t.current) ? 10 : -1, n);
					}
				},
				dependencies: [hy],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function jE(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 10), G("click", function() {
				let t = T(e).$implicit;
				return E(K().goTo(t));
			}), X(1), B();
		}
		if (e & 2) {
			let e = t.$implicit, n = K();
			Y(e === n.currentPage ? "btn bg-inverted" : "btn outlined"), A("aria-current", e === n.currentPage ? "page" : null)("aria-label", "Seite " + e), O(), Q(" ", e, " ");
		}
	}
	var ME = class e {
		constructor() {
			this.totalPages = 1, this.currentPage = 1, this.pageChange = new D(), this.pages = [];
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-pagination"]],
				inputs: {
					totalPages: "totalPages",
					currentPage: "currentPage"
				},
				outputs: { pageChange: "pageChange" },
				features: [Ds],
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
					e & 1 && (z(0, "nav", 0)(1, "button", 1), G("click", function() {
						return t.goTo(1);
					}), V(2, "i", 2), B(), z(3, "button", 3), G("click", function() {
						return t.goTo(t.currentPage - 1);
					}), V(4, "i", 4), B(), N(5, jE, 2, 5, "button", 5, n_), z(7, "button", 6), G("click", function() {
						return t.goTo(t.currentPage + 1);
					}), V(8, "i", 7), B(), z(9, "button", 8), G("click", function() {
						return t.goTo(t.totalPages);
					}), V(10, "i", 9), B()()), e & 2 && (O(), U("disabled", t.currentPage <= 1), O(2), U("disabled", t.currentPage <= 1), O(2), P(t.pages), O(2), U("disabled", t.currentPage >= t.totalPages), O(2), U("disabled", t.currentPage >= t.totalPages));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	};
	function NE(e, t, n = e.dataset.menuAlign || "auto") {
		if (n === "start" || n === "end") {
			e.classList.toggle("menu-start", n === "start");
			return;
		}
		e.classList.remove("menu-start");
		let r = FE(e), i = t.getBoundingClientRect(), a = e.getBoundingClientRect().left, o = PE(i.left, i.right, r);
		PE(a, a + i.width, r) < o && e.classList.add("menu-start");
	}
	function PE(e, t, n) {
		return Math.max(0, n.left - e) + Math.max(0, t - n.right);
	}
	function FE(e) {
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
	function IE(e, t) {
		if (e & 1 && (V(0, "br"), X(1)), e & 2) {
			let e = K().$implicit;
			O(), Q("", e.fachlicheReferenz.zusatz, " ");
		}
	}
	function LE(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "a", 7), G("click", function(t) {
				let n = T(e).$implicit;
				return E(K(2).onRolleClick(n, t));
			}), V(1, "i", 8), z(2, "span", 9), X(3), j(4, IE, 2, 1), B()();
		}
		if (e & 2) {
			let e = t.$implicit, n = K(2);
			A("aria-current", n.isAktiv(e) ? "true" : null)("title", e.fachlicheReferenz.zusatz || null), O(), J("ph-check-circle", n.isAktiv(e))("ph-circle", !n.isAktiv(e)), O(2), Q("", e.fachlicheReferenz.bezeichnung, " "), O(), M(e.fachlicheReferenz.zusatz ? 4 : -1);
		}
	}
	function RE(e, t) {
		if (e & 1 && (z(0, "div", 5), N(1, LE, 5, 8, "a", 6, t_), B()), e & 2) {
			let e = K();
			O(), P(e.rollen);
		}
	}
	function zE(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "a", 11), G("click", function(t) {
				let n = T(e).$implicit;
				return E(K(2).onAktionClick(n, t));
			}), V(1, "i", 12), X(2), B();
		}
		if (e & 2) {
			let e = t.$implicit;
			A("href", K(2).serviceHref(e), bu)("title", e.beschreibung || null), O(), Y("ph ph-" + e.icon), O(), Q(" ", e.name, " ");
		}
	}
	function BE(e, t) {
		if (e & 1 && (z(0, "div", 5), N(1, zE, 3, 5, "a", 10, t_), B()), e & 2) {
			let e = K();
			O(), P(e.aktionen);
		}
	}
	function VE(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "div", 5)(1, "a", 13), G("click", function(t) {
				return T(e), E(K().onAbmeldenClick(t));
			}), V(2, "i", 12), X(3), B()();
		}
		if (e & 2) {
			let e = K();
			O(), A("title", e.abmelden.beschreibung || null), O(), Y("ph ph-" + e.abmelden.icon), O(), Q(" ", e.abmelden.name, " ");
		}
	}
	var HE = class e {
		constructor() {
			this.host = b(Nc), this.cdr = b(Vv), this.injector = b(jo), this.hostClass = "profile-dropdown large spacious", this.benutzerName = "", this.rollen = [], this.aktiveRolle = null, this.aktionen = [], this.abmelden = null, this.relativeServiceUrl = "", this.menuId = "dguv-profile-menu", this.ariaLabel = "Profilmenü", this.menuAlign = "auto", this.rolleSelect = new D(), this.aktionSelect = new D(), this.abmeldenSelect = new D(), this.isOpen = !1, Rd(() => {
				this.isOpen && this.placeMenu();
			});
			let e = kT(this.host.nativeElement, () => {
				this.isOpen && (this.close(), this.cdr.markForCheck());
			});
			b(No).onDestroy(e);
		}
		set open(e) {
			this.isOpen = e;
		}
		isAktiv(e) {
			return this.aktiveRolle === e;
		}
		toggle() {
			this.isOpen = !this.isOpen, this.isOpen && (Rd(() => this.placeMenu(), { injector: this.injector }), OT(this.host.nativeElement));
		}
		placeMenu() {
			let e = this.host.nativeElement.querySelector(".profile-menu");
			e && !e.hidden && NE(this.host.nativeElement, e, this.menuAlign);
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-profile-dropdown"]],
				hostVars: 2,
				hostBindings: function(e, t) {
					e & 1 && W("click", function(e) {
						return t.onDocumentClick(e);
					}, wu)("keydown.escape", function() {
						return t.onEscape();
					}, wu), e & 2 && Y(t.hostClass);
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
					e & 1 && (z(0, "button", 0), G("click", function() {
						return t.toggle();
					}), V(1, "i", 1), z(2, "span", 2), X(3), B(), V(4, "i", 3), B(), z(5, "div", 4), j(6, RE, 3, 0, "div", 5), j(7, BE, 3, 0, "div", 5), j(8, VE, 4, 4, "div", 5), B()), e & 2 && (A("aria-expanded", t.isOpen)("aria-controls", t.menuId)("title", t.benutzerName || null), O(3), Z(t.benutzerName), O(2), U("id", t.menuId)("hidden", !t.isOpen), A("aria-label", t.ariaLabel), O(), M(t.rollen.length ? 6 : -1), O(), M(t.aktionen.length ? 7 : -1), O(), M(t.abmelden ? 8 : -1));
				},
				dependencies: [gy],
				styles: ["[_nghost-%COMP%]{display:inline-flex;position:relative}"],
				changeDetection: 1
			});
		}
	}, UE = ["*"];
	function WE(e, t) {
		if (e & 1 && V(0, "img", 0), e & 2) {
			let e = K();
			U("src", e.src)("alt", e.alt);
		}
	}
	function GE(e, t) {
		e & 1 && q(0);
	}
	function KE(e, t) {
		if (e & 1 && (z(0, "p", 2), X(1), B()), e & 2) {
			let e = K(2);
			O(), Z(e.description);
		}
	}
	function qE(e, t) {
		if (e & 1 && (z(0, "p", 3), X(1), B()), e & 2) {
			let e = K(2);
			O(), Z(e.copyright);
		}
	}
	function JE(e, t) {
		if (e & 1 && (z(0, "figcaption", 1), j(1, KE, 2, 1, "p", 2), j(2, qE, 2, 1, "p", 3), B()), e & 2) {
			let e = K();
			O(), M(e.showDescription ? 1 : -1), O(), M(e.showCopyright ? 2 : -1);
		}
	}
	var YE = class e {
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
			this.ɵcmp = k({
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
				ngContentSelectors: UE,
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
					e & 1 && (b_(), z(0, "figure")(1, "div"), j(2, WE, 1, 2, "img", 0)(3, GE, 1, 0), B(), j(4, JE, 3, 2, "figcaption", 1), B()), e & 2 && (Y(t.figureClass), O(), Y(t.mediaClass), O(), M(t.src ? 2 : 3), O(2), M(t.showDescription || t.showCopyright ? 4 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, XE = [[[
		"",
		8,
		"footer-claim"
	]]], ZE = [".footer-claim"];
	function QE(e, t) {
		e & 1 && V(0, "i", 12), e & 2 && Y("ph ph-" + K().icon);
	}
	function $E(e, t) {
		if (e & 1 && (z(0, "span", 11), X(1), B()), e & 2) {
			let e = K(5);
			O(), Z(e.externalLinkHint);
		}
	}
	function eD(e, t) {
		if (e & 1 && (z(0, "a", 9), j(1, QE, 1, 2, "i", 10), X(2), j(3, $E, 2, 1, "span", 11), B()), e & 2) {
			let e = t;
			J("outlined", e.variant === "outlined")("icon-left", !!e.icon), U("href", e.href, bu), A("target", e.external ? "_blank" : null)("rel", e.external ? "noopener noreferrer" : null), O(), M(e.icon ? 1 : -1), O(), Q(" ", e.label, " "), O(), M(e.external ? 3 : -1);
		}
	}
	function tD(e, t) {
		if (e & 1 && (z(0, "div", 4)(1, "p", 7), X(2), B(), z(3, "p"), X(4), B(), j(5, eD, 4, 10, "a", 8), B()), e & 2) {
			let e, t = K().$implicit;
			O(2), Z(t.headline), O(2), Z(t.text), O(), M((e = t.action) ? 5 : -1, e);
		}
	}
	function nD(e, t) {
		if (e & 1 && (z(0, "h3", 13), X(1), B()), e & 2) {
			let e = K(2), t = e.$implicit, n = e.$index;
			U("id", K(2).headingId(n)), O(), Q(" ", t.headline, " ");
		}
	}
	function rD(e, t) {
		if (e & 1 && (z(0, "h4", 13), X(1), B()), e & 2) {
			let e = K(2), t = e.$implicit, n = e.$index;
			U("id", K(2).headingId(n)), O(), Q(" ", t.headline, " ");
		}
	}
	function iD(e, t) {
		if (e & 1 && (z(0, "h2", 13), X(1), B()), e & 2) {
			let e = K(2), t = e.$implicit, n = e.$index;
			U("id", K(2).headingId(n)), O(), Q(" ", t.headline, " ");
		}
	}
	function aD(e, t) {
		if (e & 1 && (V(0, "i", 16), z(1, "span", 11), X(2), B()), e & 2) {
			let e = K(5);
			O(2), Z(e.externalLinkHint);
		}
	}
	function oD(e, t) {
		if (e & 1 && (z(0, "li")(1, "a", 15), X(2), j(3, aD, 3, 1), B()()), e & 2) {
			let e = t.$implicit;
			O(), U("href", e.href, bu), A("target", e.external ? "_blank" : null)("rel", e.external ? "noopener noreferrer" : null), O(), Q(" ", e.label, " "), O(), M(e.external ? 3 : -1);
		}
	}
	function sD(e, t) {
		if (e & 1 && (z(0, "nav", 5), j(1, nD, 2, 2, "h3", 13)(2, rD, 2, 2, "h4", 13)(3, iD, 2, 2, "h2", 13), z(4, "ul", 14), N(5, oD, 4, 5, "li", null, t_), B()()), e & 2) {
			let e, t = K(), n = t.$implicit, r = t.$index, i = K(2);
			A("aria-labelledby", i.headingId(r)), O(), M((e = i.headingLevel) === 3 ? 1 : e === 4 ? 2 : 3), O(4), P(n.links);
		}
	}
	function cD(e, t) {
		if (e & 1 && (z(0, "span", 11), X(1), B()), e & 2) {
			let e = K(5);
			O(), Z(e.externalLinkHint);
		}
	}
	function lD(e, t) {
		if (e & 1 && (z(0, "li")(1, "a", 18), V(2, "i", 12), z(3, "span"), X(4), B(), j(5, cD, 2, 1, "span", 11), B()()), e & 2) {
			let e = t.$implicit;
			O(), U("href", e.href, bu), A("target", e.external ? "_blank" : null)("rel", e.external ? "noopener noreferrer" : null), O(), Y("ph-bold ph-" + e.icon), O(2), Z(e.label), O(), M(e.external ? 5 : -1);
		}
	}
	function uD(e, t) {
		if (e & 1 && (z(0, "div", 6)(1, "ul", 17), N(2, lD, 6, 7, "li", null, t_), B()()), e & 2) {
			let e = K().$implicit;
			O(2), P(e.links);
		}
	}
	function dD(e, t) {
		if (e & 1 && j(0, tD, 6, 3, "div", 4)(1, sD, 7, 2, "nav", 5)(2, uD, 4, 0, "div", 6), e & 2) {
			let e, n = t.$implicit;
			M((e = n.typ) === "text" ? 0 : e === "nav" ? 1 : e === "social" ? 2 : -1);
		}
	}
	function fD(e, t) {
		if (e & 1 && (z(0, "div", 1), N(1, dD, 3, 1, null, null, t_), B()), e & 2) {
			let e = K();
			O(), P(e.columns);
		}
	}
	function pD(e, t) {
		if (e & 1 && (z(0, "h3", 19), X(1), B()), e & 2) {
			let e = K(2);
			U("id", e.legalHeadingId), O(), Q(" ", e.legalHeadline, " ");
		}
	}
	function mD(e, t) {
		if (e & 1 && (z(0, "h4", 19), X(1), B()), e & 2) {
			let e = K(2);
			U("id", e.legalHeadingId), O(), Q(" ", e.legalHeadline, " ");
		}
	}
	function hD(e, t) {
		if (e & 1 && (z(0, "h2", 19), X(1), B()), e & 2) {
			let e = K(2);
			U("id", e.legalHeadingId), O(), Q(" ", e.legalHeadline, " ");
		}
	}
	function gD(e, t) {
		if (e & 1 && (V(0, "i", 16), z(1, "span", 11), X(2), B()), e & 2) {
			let e = K(3);
			O(2), Z(e.externalLinkHint);
		}
	}
	function _D(e, t) {
		if (e & 1 && (z(0, "li")(1, "a", 15), X(2), j(3, gD, 3, 1), B()()), e & 2) {
			let e = t.$implicit;
			O(), U("href", e.href, bu), A("target", e.external ? "_blank" : null)("rel", e.external ? "noopener noreferrer" : null), O(), Q(" ", e.label, " "), O(), M(e.external ? 3 : -1);
		}
	}
	function vD(e, t) {
		if (e & 1 && (z(0, "nav", 3), j(1, pD, 2, 2, "h3", 19)(2, mD, 2, 2, "h4", 19)(3, hD, 2, 2, "h2", 19), z(4, "ul", 20), N(5, _D, 4, 5, "li", null, t_), B()()), e & 2) {
			let e, t = K();
			A("aria-labelledby", t.legalHeadingId), O(), M((e = t.headingLevel) === 3 ? 1 : e === 4 ? 2 : 3), O(4), P(t.legalLinks);
		}
	}
	var yD = 0, bD = class e {
		constructor() {
			this.columns = [], this.legalLinks = [], this.legalHeadline = "Rechtliches", this.ariaLabel = "Fußbereich", this.externalLinkHint = "Öffnet in neuem Tab", this.headingLevel = 2, this.idPrefix = `dguv-footer-${yD++}`, this.legalHeadingId = `${this.idPrefix}-legal`;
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
			this.ɵcmp = k({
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
				ngContentSelectors: ZE,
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
					e & 1 && (b_(XE), z(0, "footer", 0), j(1, fD, 3, 0, "div", 1), z(2, "div", 2), j(3, vD, 7, 2, "nav", 3), q(4), B()()), e & 2 && (A("aria-label", t.ariaLabel), O(), M(t.columns.length ? 1 : -1), O(2), M(t.legalLinks.length ? 3 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, xD = ["track"];
	function SD(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "div", 3)(1, "dguv-info-card", 10), W("dismiss", function() {
				let t = T(e).$implicit;
				return E(K().cardDismiss.emit(t));
			}), I(2, "span", 11), X(3), L(), R(4, "img", 12), I(5, "a", 13), X(6), L()()();
		}
		if (e & 2) {
			let e = t.$implicit, n = K();
			O(), F("headline", e.headline)("text", e.text || "")("showMedia", !!e.image)("showCategory", !!e.category)("showActions", !!e.action)("dismissible", n.dismissible)("dismissLabel", n.dismissLabel), O(2), Z(e.category), O(), A("src", e.image?.src || null)("alt", e.image?.alt || ""), O(), A("href", e.action?.href || null, bu), O(), Z(e.action?.label);
		}
	}
	function CD(e, t) {
		if (e & 1 && (I(0, "p", 19), X(1), L()), e & 2) {
			let e = K(2).$implicit;
			O(), Z(e.description);
		}
	}
	function wD(e, t) {
		if (e & 1 && (I(0, "p", 20), X(1), L()), e & 2) {
			let e = K(2).$implicit;
			O(), Z(e.copyright);
		}
	}
	function TD(e, t) {
		if (e & 1 && (I(0, "figure", 14)(1, "div", 16), R(2, "img", 17), L(), I(3, "figcaption", 18), j(4, CD, 2, 1, "p", 19), j(5, wD, 2, 1, "p", 20), L()()), e & 2) {
			let e = K().$implicit;
			O(2), F("src", e.src)("alt", e.alt), O(2), M(e.description ? 4 : -1), O(), M(e.copyright ? 5 : -1);
		}
	}
	function ED(e, t) {
		if (e & 1 && (I(0, "figure", 15), R(1, "img", 17), L()), e & 2) {
			let e = K().$implicit;
			O(), F("src", e.src)("alt", e.alt);
		}
	}
	function DD(e, t) {
		if (e & 1 && (I(0, "div", 3), j(1, TD, 6, 4, "figure", 14)(2, ED, 2, 2, "figure", 15), L()), e & 2) {
			let e = t.$implicit;
			O(), M(e.description || e.copyright ? 1 : 2);
		}
	}
	function OD(e, t) {
		e & 1 && N(0, DD, 3, 1, "div", 3, t_), e & 2 && P(K().slides);
	}
	var kD = class e {
		constructor() {
			this.slides = [], this.cards = [], this.dismissible = !1, this.dismissLabel = "entfernen", this.cardDismiss = new D(), this.triple = !1, this.label = "Bild", this.labelPlural = "Bilder", this.ariaLabel = "Bildergalerie", this.prevLabel = "Vorheriges Bild", this.nextLabel = "Nächstes Bild", this.activeIndex = 0, this.rangeEnd = 0, this.atStart = !0, this.atEnd = !1, this.zone = b(Uo), this.frame = 0, this.fadeFrame = 0, this.pending = null, this.trackWidth = 0, this.onScroll = () => {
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-carousel"]],
				viewQuery: function(e, t) {
					if (e & 1 && C_(xD, 5), e & 2) {
						let e;
						w_(e = T_()) && (t.trackRef = e.first);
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
				features: [Ds],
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
					e & 1 && (I(0, "div", 1)(1, "div", 2, 0), W("keydown", function(e) {
						return t.onKeydown(e);
					}), N(3, SD, 7, 12, "div", 3, t_), j(5, OD, 2, 0), L(), I(6, "div", 4)(7, "p", 5)(8, "span"), X(9), L(), I(10, "span"), X(11), L()(), I(12, "div", 6)(13, "button", 7), W("click", function() {
						return t.step(-1);
					}), R(14, "i", 8), L(), I(15, "button", 7), W("click", function() {
						return t.step(1);
					}), R(16, "i", 9), L()()()()), e & 2 && (J("dguv-carousel--triple", t.triple), A("aria-label", t.ariaLabel), O(3), P(t.cards), O(2), M(t.cards.length ? -1 : 5), O(4), Z(t.rangeEnd > t.activeIndex ? t.labelPlural : t.label), O(2), vv("", t.slideCount ? t.activeIndex + 1 : 0, "", t.rangeEnd > t.activeIndex ? "–" + (t.rangeEnd + 1) : "", " von ", t.slideCount), O(2), F("disabled", t.atStart), A("aria-label", t.prevLabel), O(2), F("disabled", t.atEnd), A("aria-label", t.nextLabel));
				},
				dependencies: [vT],
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, AD = class e {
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-progressbar"]],
				inputs: {
					value: [
						2,
						"value",
						"value",
						sy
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
					e & 1 && (z(0, "div", 0)(1, "div", 1), V(2, "div", 2), B(), z(3, "span", 3), X(4), B()()), e & 2 && (q_("--%NS%progressbar-value", t.clampedValue), J("label-inside", t.variant === "inside")("no-label", t.variant === "no-label"), A("aria-valuenow", t.clampedValue)("aria-label", t.label || null), O(4), Q("", t.clampedValue, " %"));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function jD(e, t) {
		e & 1 && (I(0, "span", 2), R(1, "i", 10), L());
	}
	function MD(e, t) {
		e & 1 && (I(0, "span", 2), R(1, "i", 11), L());
	}
	function ND(e, t) {
		if (e & 1 && (I(0, "span", 5), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.message);
		}
	}
	function PD(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-interactive-icon", 12), W("click", function() {
				return T(e), E(K().retry.emit());
			}), R(1, "i", 13), L();
		}
		e & 2 && F("label", K().retryAriaLabel);
	}
	function FD(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-interactive-icon", 14), W("click", function() {
				return T(e), E(K().remove.emit());
			}), R(1, "i", 15), L();
		}
		e & 2 && F("label", K().removeAriaLabel);
	}
	function ID(e, t) {
		if (e & 1 && (I(0, "div", 16)(1, "div", 17), R(2, "div", 18), L()()), e & 2) {
			let e = K();
			q_("--%NS%progressbar-value", e.clampedProgress), A("aria-valuenow", e.clampedProgress)("aria-label", e.progressLabel + " " + e.name);
		}
	}
	var LD = class e {
		constructor() {
			this.name = "", this.state = "default", this.message = "", this.progress = 0, this.removable = !0, this.removeLabel = "entfernen", this.retryable = !1, this.retryLabel = "erneut hochladen", this.successLabel = "Hochgeladen", this.progressLabel = "Upload-Fortschritt", this.remove = new D(), this.retry = new D();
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
			this.ɵcmp = k({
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
						sy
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
					e & 1 && (I(0, "span", 0), R(1, "i", 1), j(2, jD, 2, 0, "span", 2)(3, MD, 2, 0, "span", 2), L(), I(4, "span", 3)(5, "span", 4), X(6), L(), j(7, ND, 2, 1, "span", 5), I(8, "span", 6), X(9), L()(), j(10, PD, 2, 1, "dguv-interactive-icon", 7), j(11, FD, 2, 1, "dguv-interactive-icon", 8), j(12, ID, 3, 4, "div", 9)), e & 2 && (O(2), M(t.state === "error" ? 2 : t.state === "success" ? 3 : -1), O(4), Z(t.name), O(), M(t.state === "error" && t.message ? 7 : -1), O(2), Z(t.state === "success" ? t.successLabel : ""), O(), M(t.state === "error" && t.retryable ? 10 : -1), O(), M(t.removable ? 11 : -1), O(), M(t.state === "uploading" ? 12 : -1));
				},
				dependencies: [Ib],
				encapsulation: 2,
				changeDetection: 1
			});
		}
	}, RD = (e, t) => t.id;
	function zD(e, t) {
		if (e & 1 && (I(0, "div", 2)(1, "label", 4), X(2), L(), g_(3, 3), L()), e & 2) {
			let e = K(), t = E_(3);
			O(), F("for", e.resolvedInputId), O(), Z(e.label), O(), F("ngTemplateOutlet", t);
		}
	}
	function BD(e, t) {
		e & 1 && g_(0, 3), e & 2 && (K(), F("ngTemplateOutlet", E_(3)));
	}
	function VD(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-upload-item", 16), W("remove", function() {
				let t = T(e).$implicit;
				return E(K(3).remove.emit(t));
			})("retry", function() {
				let t = T(e).$implicit;
				return E(K(3).retry.emit(t));
			}), L();
		}
		if (e & 2) {
			let e = t.$implicit, n = K(3);
			F("name", e.name)("state", e.state ?? "default")("progress", e.progress ?? 0)("message", e.message ?? "")("retryable", e.retryable ?? !1)("removeLabel", n.removeLabel)("retryLabel", n.retryLabel);
		}
	}
	function HD(e, t) {
		if (e & 1 && (I(0, "div", 8), N(1, VD, 1, 7, "dguv-upload-item", 15, RD), L()), e & 2) {
			let e = K(2);
			O(), P(e.files);
		}
	}
	function UD(e, t) {
		if (e & 1 && (I(0, "p", 10), X(1), L()), e & 2) {
			let e = K(2);
			O(), Z(e.hint);
		}
	}
	function WD(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 19), W("click", function() {
				return T(e), E(K(3).retryAll.emit());
			}), R(1, "i", 20), X(2), L();
		}
		if (e & 2) {
			let e = K(3);
			O(2), Q("", e.retryAllLabel, " ");
		}
	}
	function GD(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "button", 21), W("click", function() {
				return T(e), E(K(3).confirmUpload.emit());
			}), X(1), L();
		}
		if (e & 2) {
			let e = K(3);
			F("disabled", e.confirmDisabled), O(), Q(" ", e.confirmLabel, " ");
		}
	}
	function KD(e, t) {
		if (e & 1 && (I(0, "div", 14), j(1, WD, 3, 1, "button", 17), j(2, GD, 2, 2, "button", 18), L()), e & 2) {
			let e = K(2);
			O(), M(e.showRetryAll ? 1 : -1), O(), M(e.confirmLabel ? 2 : -1);
		}
	}
	function qD(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "div", 5)(1, "div", 6), W("dragover", function(t) {
				return T(e), E(K().onDragOver(t));
			})("drop", function(t) {
				return T(e), E(K().onDrop(t));
			}), I(2, "p", 7), X(3), L(), j(4, HD, 3, 0, "div", 8), L(), I(5, "div", 9), j(6, UD, 2, 1, "p", 10), I(7, "input", 11, 1), W("change", function() {
				T(e);
				let t = E_(8);
				return E(K().onInputChange(t));
			}), L(), I(9, "label", 12), R(10, "i", 13), X(11), L()(), j(12, KD, 3, 2, "div", 14), L();
		}
		if (e & 2) {
			let e = K();
			J("single", e.single), O(3), Z(e.dropzoneText), O(), M(e.files.length ? 4 : -1), O(2), M(e.hint ? 6 : -1), O(), F("id", e.resolvedInputId)("multiple", !e.single)("disabled", e.triggerDisabled), A("name", e.name || null)("accept", e.accept || null)("aria-label", e.label ? null : e.ariaLabel || e.triggerLabel), O(2), J("disabled", e.triggerDisabled), F("for", e.resolvedInputId), A("aria-disabled", e.triggerDisabled || null), O(2), Q("", e.triggerLabel, " "), O(), M(e.showRetryAll || e.confirmLabel ? 12 : -1);
		}
	}
	var JD = 0;
	function YD(e, t) {
		let n = t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
		if (!n.length) return !0;
		let r = e.name.toLowerCase(), i = e.type.toLowerCase();
		return n.some((e) => e.startsWith(".") ? r.endsWith(e) : e.endsWith("/*") ? i.startsWith(e.slice(0, -1)) : i === e);
	}
	function XD(e) {
		let t = (e) => e.toLocaleString("de-DE", { maximumFractionDigits: 1 });
		return e >= 1048576 ? `${t(e / 1048576)} MB` : e >= 1024 ? `${t(e / 1024)} KB` : `${e} B`;
	}
	var ZD = class e {
		constructor() {
			this.files = [], this.single = !1, this.label = "", this.ariaLabel = "", this.inputId = "", this.name = "", this.accept = "", this.dropzoneText = "Datei auf diese Fläche ziehen.", this.hint = "", this.triggerLabel = "Datei hinzufügen", this.triggerDisabled = !1, this.confirmLabel = "", this.confirmDisabled = !1, this.showRetryAll = !1, this.retryAllLabel = "Alle erneut hochladen", this.removeLabel = "entfernen", this.retryLabel = "erneut hochladen", this.maxFileSize = 0, this.maxFiles = 0, this.maxTotalSize = 0, this.acceptMessage = "Dieses Dateiformat ist nicht zulässig.", this.maxFileSizeMessage = "Die Datei ist größer als {size}.", this.maxFilesMessage = "Es sind höchstens {max} Dateien möglich.", this.maxTotalSizeMessage = "Alle Dateien zusammen dürfen höchstens {size} groß sein.", this.allowDuplicateFileNames = !0, this.duplicateFileNameMessage = "Eine Datei mit diesem Namen ist bereits vorhanden.", this.filesSelected = new D(), this.remove = new D(), this.retry = new D(), this.filesRejected = new D(), this.confirmUpload = new D(), this.retryAll = new D(), this.generatedId = `dguv-file-upload-${++JD}`;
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
			return YD(e, this.accept) ? this.maxFileSize > 0 && e.size > this.maxFileSize ? {
				file: e,
				reason: "size",
				message: this.maxFileSizeMessage.replace("{size}", XD(this.maxFileSize))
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
				message: this.maxTotalSizeMessage.replace("{size}", XD(this.maxTotalSize))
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
			this.ɵcmp = k({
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
						sy
					],
					maxFiles: [
						2,
						"maxFiles",
						"maxFiles",
						sy
					],
					maxTotalSize: [
						2,
						"maxTotalSize",
						"maxTotalSize",
						sy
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
					e & 1 && (j(0, zD, 4, 3, "div", 2)(1, BD, 1, 1, "ng-container", 3), Og(2, qD, 13, 17, "ng-template", null, 0, Lv)), e & 2 && M(+!t.label);
				},
				dependencies: [hy, LD],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function QD(e, t) {
		if (e & 1 && (z(0, "li", 1)(1, "span", 3), X(2), B(), z(3, "span", 4), X(4), B()()), e & 2) {
			let e = K().$implicit;
			O(2), Q("+ ", e.step.overflowCount), O(2), Z(e.step.label);
		}
	}
	function $D(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 7), G("click", function() {
				T(e);
				let t = K(2).$implicit;
				return E(K().stepSelect.emit(t.index));
			}), z(1, "span", 8), V(2, "i", 9), B(), z(3, "span", 4), X(4), B()();
		}
		if (e & 2) {
			let e = K(2).$implicit;
			O(4), Z(e.step.label);
		}
	}
	function eO(e, t) {
		e & 1 && V(0, "i", 9);
	}
	function tO(e, t) {
		if (e & 1 && X(0), e & 2) {
			let e = K(3).$implicit;
			Q(" ", e.stepNumber, " ");
		}
	}
	function nO(e, t) {
		if (e & 1 && (z(0, "span", 8), j(1, eO, 1, 0, "i", 9)(2, tO, 1, 1), B(), z(3, "span", 4), X(4), B()), e & 2) {
			let e = K(2).$implicit;
			O(), M(e.state === "completed" ? 1 : 2), O(3), Z(e.step.label);
		}
	}
	function rO(e, t) {
		if (e & 1 && (z(0, "li", 5), j(1, $D, 5, 1, "button", 6)(2, nO, 5, 2), B()), e & 2) {
			let e = K().$implicit, t = K();
			J("step-completed", e.state === "completed")("step-current", e.state === "current")("step-upcoming", e.state === "upcoming"), A("aria-current", e.state === "current" ? "step" : null), O(), M(t.isNavigable(e) ? 1 : 2);
		}
	}
	function iO(e, t) {
		if (e & 1 && j(0, QD, 5, 2, "li", 1)(1, rO, 3, 8, "li", 2), e & 2) {
			let e = t.$implicit;
			M(e.state === "overflow" ? 0 : 1);
		}
	}
	var aO = class e {
		constructor() {
			this.steps = [], this.activeIndex = 0, this.layout = "horizontal", this.ariaLabel = "Fortschritt", this.interactive = !1, this.stepSelect = new D();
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-progress-indicator"]],
				inputs: {
					steps: "steps",
					activeIndex: [
						2,
						"activeIndex",
						"activeIndex",
						sy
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
					e & 1 && (z(0, "ol", 0), N(1, iO, 2, 1, null, null, t_), B()), e & 2 && (J("vertical", t.layout === "vertical")("interactive", t.interactive), A("aria-label", t.ariaLabel), O(), P(t.displaySteps));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, oO = class e {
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-progress-indicator-mobile"]],
				inputs: {
					steps: "steps",
					activeIndex: [
						2,
						"activeIndex",
						"activeIndex",
						sy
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
					e & 1 && (z(0, "div", 0)(1, "div", 1)(2, "span", 2), X(3), B(), z(4, "span", 3), X(5), B()(), z(6, "div", 4), V(7, "div", 5), B()()), e & 2 && (q_("--%NS%progress-indicator-mobile-value", t.progressValue), A("aria-valuenow", t.currentStep)("aria-valuemax", t.total)("aria-label", "Schritt " + t.currentStep + " von " + t.total + ": " + t.currentLabel), O(3), _v("Schritt ", t.currentStep, " von ", t.total), O(2), Z(t.currentLabel));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, sO = [[[
		"",
		"dguvquoteimage",
		""
	]]], cO = ["[dguvquoteimage]"];
	function lO(e, t) {
		e & 1 && (z(0, "div", 2), q(1), B());
	}
	function uO(e, t) {
		if (e & 1 && (z(0, "figcaption", 1), j(1, lO, 2, 0, "div", 2), z(2, "p", 3), X(3), B()()), e & 2) {
			let e = K();
			O(), M(e.showAuthorImage ? 1 : -1), O(2), Z(e.source);
		}
	}
	var dO = class e {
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
			this.ɵcmp = k({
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
				ngContentSelectors: cO,
				decls: 4,
				vars: 4,
				consts: [
					[1, "quote-text"],
					[1, "quote-author"],
					[1, "quote-author-image"],
					[1, "quote-source"]
				],
				template: function(e, t) {
					e & 1 && (b_(sO), z(0, "figure")(1, "blockquote", 0), X(2), B(), j(3, uO, 4, 2, "figcaption", 1), B()), e & 2 && (Y(t.quoteClasses), O(2), Z(t.quote), O(), M(t.type === "default" ? 3 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, fO = 0, pO = class e {
		constructor() {
			this.cdr = b(Vv), this.generatedId = `dguv-radiobutton-${fO++}`, this.id = "", this.name = "", this.value = "on", this.label = "Radiobutton label", this.checked = !1, this.disabled = !1, this.formDisabled = !1, this.required = !1, this.checkedChange = new D(), this.onChange = () => {}, this.onTouched = () => {};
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
			this.ɵcmp = k({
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (z(0, "label", 0)(1, "input", 1), G("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), B(), z(2, "span", 2), X(3), B()()), e & 2 && (A("for", t.inputId), O(), U("id", t.inputId)("name", t.name || null)("value", t.value)("checked", t.checked)("disabled", t.isDisabled)("required", t.required), O(2), Z(t.label));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	};
	function mO(e, t) {
		e & 1 && V(0, "i", 9), e & 2 && Y("ph ph-" + K().icon + " radio-option-list-item-icon");
	}
	function hO(e, t) {
		if (e & 1 && (z(0, "span", 7), X(1), B()), e & 2) {
			let e = K();
			O(), Z(e.subline);
		}
	}
	function gO(e, t) {
		if (e & 1 && (z(0, "span", 8)(1, "span", 10), X(2), B()()), e & 2) {
			let e = K();
			O(2), Z(e.tag);
		}
	}
	var _O = 0, vO = class e {
		constructor() {
			this.cdr = b(Vv), this.generatedId = `dguv-radio-option-list-item-${_O++}`, this.id = "", this.name = "", this.value = "", this.label = "", this.subline = "", this.icon = "", this.tag = "", this.checked = !1, this.disabled = !1, this.formDisabled = !1, this.required = !1, this.checkedChange = new D(), this.onChange = () => {}, this.onTouched = () => {};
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
			this.ɵcmp = k({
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (z(0, "label", 0)(1, "input", 1), G("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), B(), z(2, "span", 2)(3, "span", 3), j(4, mO, 1, 2, "i", 4), z(5, "span", 5)(6, "span", 6), X(7), B(), j(8, hO, 2, 1, "span", 7), B()(), j(9, gO, 3, 1, "span", 8), B()()), e & 2 && (A("for", t.inputId), O(), U("id", t.inputId)("name", t.name || null)("value", t.value)("checked", t.checked)("disabled", t.isDisabled)("required", t.required), O(3), M(t.icon ? 4 : -1), O(3), Z(t.label), O(), M(t.subline ? 8 : -1), O(), M(t.tag ? 9 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, yO = (e, t) => t.value;
	function bO(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-radio-option-list-item", 2), W("checkedChange", function(t) {
				let n = T(e).$implicit;
				return E(K().onItemChecked(n, t));
			}), L();
		}
		if (e & 2) {
			let e = t.$implicit, n = K();
			F("name", n.groupName)("value", e.value)("label", e.label)("subline", e.subline ?? "")("icon", e.icon ?? "")("tag", e.tag ?? "")("checked", e.value === n.value)("disabled", n.isDisabled || !!e.disabled);
		}
	}
	var xO = 0, SO = class e {
		constructor() {
			this.cdr = b(Vv), this.generatedName = `dguv-radio-option-list-${xO++}`, this.options = [], this.name = "", this.value = null, this.ariaLabel = "", this.ariaLabelledby = "", this.disabled = !1, this.formDisabled = !1, this.valueChange = new D(), this.onChange = () => {}, this.onTouched = () => {};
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
			this.ɵcmp = k({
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (I(0, "div", 0), W("focusout", function(e) {
						return t.onGroupFocusout(e);
					}), N(1, bO, 1, 8, "dguv-radio-option-list-item", 1, yO), L()), e & 2 && (A("aria-label", t.ariaLabel || null)("aria-labelledby", t.ariaLabelledby || null), O(), P(t.options));
				},
				dependencies: [vO],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, CO = (e, t) => t.value;
	function wO(e, t) {
		if (e & 1 && (z(0, "option", 2), X(1), B()), e & 2) {
			let e = t.$implicit, n = K();
			U("value", e.value)("disabled", e.disabled || null)("selected", e.value === n.value), O(), Q(" ", e.label, " ");
		}
	}
	var TO = 0, EO = /* @__PURE__ */ new Set([
		"ArrowUp",
		"ArrowDown",
		"ArrowLeft",
		"ArrowRight",
		"Home",
		"End",
		"PageUp",
		"PageDown",
		"Enter"
	]), DO = class e {
		constructor() {
			this.cdr = b(Vv), this.generatedId = `dguv-select-${TO++}`, this.id = "", this.name = "", this.value = "", this.placeholder = "", this.inputId = "", this.ariaLabel = "", this.options = [], this.state = "default", this.disabled = !1, this.readonly = !1, this.required = !1, this.valueChange = new D(), this.formDisabled = !1, this.onChange = () => {}, this.onTouched = () => {};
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
			!this.isReadonly || e.ctrlKey || e.metaKey || (EO.has(e.key) || e.key.length === 1 && !e.altKey) && e.preventDefault();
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
			this.ɵcmp = k({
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (z(0, "select", 0), G("mousedown", function(e) {
						return t.onMouseDown(e);
					})("keydown", function(e) {
						return t.onKeyDown(e);
					})("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), z(1, "button"), X(2), B(), z(3, "option", 1), X(4), B(), N(5, wO, 2, 4, "option", 2, CO), B()), e & 2 && (U("id", t.controlId)("name", t.name || null)("disabled", t.isDisabled)("required", t.required), A("aria-invalid", t.state === "error" ? "true" : null)("aria-readonly", t.isReadonly ? "true" : null)("aria-label", t.ariaLabel || null)("data-state", t.state === "default" ? null : t.state), O(2), Z(t.displayText), O(), U("selected", !t.value), O(), Z(t.placeholder), O(), P(t.options));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, OO = (e, t) => t.value;
	function kO(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "span", 4)(1, "span", 16), X(2), B(), z(3, "button", 17), G("mousedown", function(e) {
				return e.preventDefault();
			})("click", function(t) {
				let n = T(e).$index;
				return E(K().removeChip(n, t));
			}), V(4, "i", 18), B()();
		}
		if (e & 2) {
			let e = t.$implicit, n = K();
			O(2), Z(e.label), O(), U("disabled", n.isDisabled), A("aria-label", e.label + " " + n.removeLabel);
		}
	}
	function AO(e, t) {
		if (e & 1 && (z(0, "span", 5), X(1), B()), e & 2) {
			let e = K();
			O(), Z(e.placeholder);
		}
	}
	function jO(e, t) {
		e & 1 && V(0, "span", 8), e & 2 && A("data-state", K().state);
	}
	function MO(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "li", 19), G("click", function() {
				let t = T(e).$index;
				return E(K().onOptionClick(t + 1));
			}), V(1, "span", 12), z(2, "span", 13), X(3), B()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = K();
			U("id", r.optionId(n + 1)), A("aria-selected", r.isSelected(e))("aria-disabled", e.disabled ? "true" : null)("tabindex", r.activeIndex === n + 1 ? 0 : -1), O(), J("checked", r.isSelected(e)), O(2), Z(e.label);
		}
	}
	var NO = 0, PO = class e {
		constructor() {
			this.host = b(Nc), this.cdr = b(Vv), this.generatedId = `dguv-multi-select-${NO++}`, this.id = "", this.name = "", this.placeholder = "Bitte auswählen", this.options = [], this.state = "default", this.ariaLabel = "", this.labelledby = "", this.describedby = "", this.inputId = "", this.removeLabel = "entfernen", this.moreLabel = "weitere", this.selectAllLabel = "Alle auswählen", this.maxChips = 5, this.disabled = !1, this.required = !1, this.valueChange = new D(), this.open = !1, this.activeIndex = 0, this.liveMessage = "", this.selected = /* @__PURE__ */ new Set(), this.typeaheadBuffer = "", this.typeaheadTimer = null, this.visibleChips = 0, this.activeChip = 0, this.lastChipSignature = "", this.formDisabled = !1, this.onChange = () => {}, this.onTouched = () => {};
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
			e.disabled || (this.selected.has(e.value) ? this.selected.delete(e.value) : this.selected.add(e.value), this.emit(), this.announce(`${e.label} ${this.selected.has(e.value) ? "ausgewählt" : "nicht ausgewählt"}, ${this.selected.size} von ${this.options.length} gew\xE4hlt`));
		}
		toggleAll() {
			this.allSelected ? (this.enabledOptions.forEach((e) => this.selected.delete(e.value)), this.announce("Alle abgewählt")) : (this.enabledOptions.forEach((e) => this.selected.add(e.value)), this.announce(`Alle ausgew\xE4hlt, ${this.selected.size} von ${this.options.length}`)), this.emit();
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-multi-select"]],
				hostBindings: function(e, t) {
					e & 1 && W("keydown.escape", function(e) {
						return t.onEscape(e);
					})("pointerdown", function(e) {
						return t.onDocumentPointerDown(e);
					}, wu);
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
						sy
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (z(0, "div", 0)(1, "div", 1)(2, "button", 2), G("click", function() {
						return t.toggleOpen();
					})("keydown", function(e) {
						return t.onTriggerKeydown(e);
					})("blur", function() {
						return t.onTriggerBlur();
					}), B(), z(3, "span", 3), G("keydown", function(e) {
						return t.onChipsKeydown(e);
					}), N(4, kO, 5, 3, "span", 4, OO), j(6, AO, 2, 1, "span", 5), V(7, "span", 6), z(8, "span", 7), X(9), B()(), j(10, jO, 1, 1, "span", 8), V(11, "span", 9), B(), z(12, "ul", 10), G("keydown", function(e) {
						return t.onListboxKeydown(e);
					}), z(13, "li", 11), G("click", function() {
						return t.onOptionClick(0);
					}), V(14, "span", 12), z(15, "span", 13), X(16), B()(), N(17, MO, 4, 7, "li", 14, OO), B(), z(19, "span", 15), X(20), B()()), e & 2 && (J("open", t.open)("disabled", t.isDisabled), A("data-state", t.dataState), O(2), U("id", t.controlId)("disabled", t.isDisabled), A("aria-expanded", t.open)("aria-controls", t.open ? t.listboxId : null)("aria-labelledby", t.triggerLabelledby)("aria-label", !t.labelledby && t.ariaLabel ? t.ariaLabel : null)("aria-describedby", t.describedby || null)("aria-invalid", t.state === "error" ? "true" : null), O(2), P(t.chipOptions), O(2), M(t.value.length ? -1 : 6), O(2), U("id", t.valueId), O(), Z(t.accessibleValue), O(), M(t.state === "error" || t.state === "success" ? 10 : -1), O(2), U("id", t.listboxId)("hidden", !t.open), A("aria-label", t.labelledby ? null : t.ariaLabel || null)("aria-labelledby", t.labelledby || null), O(), U("id", t.optionId(0)), A("aria-selected", t.allSelected)("tabindex", t.activeIndex === 0 ? 0 : -1), O(), J("checked", t.allSelected)("indeterminate", t.someSelected), O(2), Z(t.selectAllLabel), O(), P(t.options), O(3), Z(t.liveMessage));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	};
	function FO(e, t) {
		if (e & 1 && (I(0, "a", 2), X(1), R(2, "i", 7), L()), e & 2) {
			let e = K();
			A("href", e.resolvedTitleHref, bu), O(), Z(e.title), O(), A("aria-label", e.lockedLabel);
		}
	}
	function IO(e, t) {
		if (e & 1 && (I(0, "span", 2), X(1), R(2, "i", 7), L()), e & 2) {
			let e = K();
			O(), Z(e.title), O(), A("aria-label", e.lockedLabel);
		}
	}
	function LO(e, t) {
		if (e & 1 && (I(0, "span", 3)(1, "span", 8), X(2), L()()), e & 2) {
			let e = K();
			O(2), Z(e.tag);
		}
	}
	function RO(e, t) {
		if (e & 1 && (I(0, "p", 4), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.url);
		}
	}
	function zO(e, t) {
		if (e & 1 && (I(0, "p", 5), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.description);
		}
	}
	function BO(e, t) {
		if (e & 1 && (I(0, "a", 6), X(1), R(2, "i", 9), L()), e & 2) {
			let e = K();
			A("href", e.href || "#", bu), O(), Q(" ", e.linkLabel, " ");
		}
	}
	function VO(e, t) {
		e & 1 && R(0, "dguv-divider");
	}
	var HO = class e {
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
			this.ɵcmp = k({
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
					e & 1 && (I(0, "div", 0)(1, "div", 1), j(2, FO, 3, 3, "a", 2)(3, IO, 3, 2, "span", 2), j(4, LO, 3, 1, "span", 3), L(), j(5, RO, 2, 1, "p", 4), j(6, zO, 2, 1, "p", 5), j(7, BO, 3, 2, "a", 6), L(), j(8, VO, 1, 0, "dguv-divider")), e & 2 && (O(2), M(t.linkTitle ? 2 : 3), O(2), M(t.tag ? 4 : -1), O(), M(t.showUrl && t.url ? 5 : -1), O(), M(t.description ? 6 : -1), O(), M(t.showLink ? 7 : -1), O(), M(t.showDivider ? 8 : -1));
				},
				dependencies: [gy, AC],
				styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column}"],
				changeDetection: 1
			});
		}
	};
	function UO(e, t) {
		if (e & 1 && (I(0, "p", 5), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.hint);
		}
	}
	function WO(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-search-result", 9), W("click", function() {
				let t = T(e).$implicit;
				return E(K(2).resultClick.emit(t));
			}), L();
		}
		if (e & 2) {
			let e = t.$implicit;
			F("title", e.title)("tag", e.tag ?? "")("url", e.url ?? "")("description", e.description ?? "")("linkLabel", e.linkLabel ?? "Link")("href", e.href ?? "#")("linkTitle", e.linkTitle ?? !1)("titleHref", e.titleHref ?? "")("locked", e.locked ?? !1)("lockedLabel", e.lockedLabel ?? "Gesperrt");
		}
	}
	function GO(e, t) {
		e & 1 && N(0, WO, 1, 10, "dguv-search-result", 8, t_), e & 2 && P(K().results);
	}
	function KO(e, t) {
		if (e & 1 && (I(0, "p", 7), X(1), L()), e & 2) {
			let e = K();
			O(), Z(e.emptyText);
		}
	}
	var qO = class e {
		constructor() {
			this.cdr = b(Vv), this.heading = "Suchergebnisse", this.results = [], this.searchValue = "", this.searchPlaceholder = "Suchbegriff eingeben", this.searchLabel = "Suchen", this.searchVariant = "button-inset", this.hint = "", this.emptyText = "Keine Ergebnisse gefunden.", this.disabled = !1, this.formDisabled = !1, this.search = new D(), this.searchValueChange = new D(), this.resultClick = new D(), this.hostClass = "search-results", this.onChange = () => {}, this.onTouched = () => {};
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
			this.ɵcmp = k({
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (I(0, "div", 0)(1, "div", 1)(2, "h1", 2), X(3), L(), I(4, "div", 3)(5, "dguv-search", 4), W("valueChange", function(e) {
						return t.onSearchValueChange(e);
					})("search", function(e) {
						return t.search.emit(e);
					})("focusout", function() {
						return t.onTouched();
					}), L(), j(6, UO, 2, 1, "p", 5), L()()(), I(7, "div", 6), j(8, GO, 2, 0)(9, KO, 2, 1, "p", 7), L()), e & 2 && (O(3), Z(t.heading), O(2), F("variant", t.searchVariant)("placeholder", t.searchPlaceholder)("label", t.searchLabel)("icon", t.searchIcon)("value", t.searchValue)("disabled", t.isDisabled), O(), M(t.hint ? 6 : -1), O(2), M(t.results.length ? 8 : 9));
				},
				dependencies: [
					gy,
					Xb,
					HO
				],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, JO = class e {
		constructor() {
			this.label = "", this.variant = "contained", this.disabled = !1, this.triggerLabel = "Weitere Optionen", this.ariaLabel = "", this.ariaDescribedby = "", this.actionClick = new D(), this.triggerClick = new D();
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
			this.ɵcmp = k({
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
					e & 1 && (z(0, "div", 0)(1, "button", 1), G("click", function(e) {
						return t.actionClick.emit(e);
					}), X(2), B(), z(3, "button", 1), G("click", function(e) {
						return t.triggerClick.emit(e);
					}), V(4, "i", 2), B()()), e & 2 && (O(), Y(t.actionClasses), U("disabled", t.disabled), A("aria-label", t.ariaLabel || null)("aria-describedby", t.ariaDescribedby || null), O(), Q(" ", t.label, " "), O(), Y(t.triggerClasses), U("disabled", t.disabled), A("aria-label", t.triggerLabel));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	}, YO = [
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
	], XO = [
		"[dguvTagIconLeft]",
		"*",
		"[dguvTagIconRight]"
	];
	function ZO(e, t) {
		e & 1 && (q(0), I(1, "span", 3), q(2, 1), L(), q(3, 2));
	}
	function QO(e, t) {
		if (e & 1 && (I(0, "button", 4), g_(1, 5), L()), e & 2) {
			let e = K(), t = E_(1);
			J("borderless", !e.showBorder), O(), F("ngTemplateOutlet", t);
		}
	}
	function $O(e, t) {
		if (e & 1 && (I(0, "span", 6), g_(1, 5), L()), e & 2) {
			let e = K(), t = E_(1);
			J("borderless", !e.showBorder), O(), F("ngTemplateOutlet", t);
		}
	}
	var ek = class e {
		constructor() {
			this.interactive = !1, this.showBorder = !0;
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-tag"]],
				inputs: {
					interactive: "interactive",
					showBorder: "showBorder"
				},
				ngContentSelectors: XO,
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
					e & 1 && (b_(YO), Og(0, ZO, 4, 0, "ng-template", null, 0, Lv), j(2, QO, 2, 3, "button", 1)(3, $O, 2, 3, "span", 2)), e & 2 && (O(2), M(t.interactive ? 2 : 3));
				},
				dependencies: [hy],
				styles: ["[_nghost-%COMP%]{display:contents}"],
				changeDetection: 1
			});
		}
	}, tk = class e {
		constructor() {
			this.dguvTableFilter = "", this.template = b(dm);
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
			this.ɵdir = vg({
				type: e,
				selectors: [[
					"ng-template",
					"dguvTableFilter",
					""
				]],
				inputs: { dguvTableFilter: "dguvTableFilter" }
			});
		}
	}, nk = class e {
		constructor() {
			this.dguvTableCell = "", this.template = b(dm);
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
			this.ɵdir = vg({
				type: e,
				selectors: [[
					"ng-template",
					"dguvTableCell",
					""
				]],
				inputs: { dguvTableCell: "dguvTableCell" }
			});
		}
	}, rk = (e, t) => ({
		$implicit: e,
		column: t
	}), ik = (e, t) => t.key;
	function ak(e, t) {
		if (e & 1 && R(0, "col"), e & 2) {
			let e = t.$implicit;
			q_("width", e.width || null);
		}
	}
	function ok(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "th", 9)(1, "div", 10)(2, "span", 11), X(3), L(), I(4, "dguv-interactive-icon", 12), W("click", function() {
				T(e);
				let t = K().$implicit;
				return E(K(2).toggleSort(t));
			}), R(5, "i", 13), L()()();
		}
		if (e & 2) {
			let e = K().$implicit, t = K(2);
			J("table-cell--action", e.align === "end"), A("aria-sort", t.ariaSort(e)), O(3), Z(e.label), O(), F("iconSize", 16)("label", "Nach " + e.label + " sortieren"), O(), Y(t.sortIconClass(e));
		}
	}
	function sk(e, t) {
		if (e & 1 && (I(0, "th", 14), X(1), L()), e & 2) {
			let e = K().$implicit;
			J("table-cell--action", e.align === "end"), O(), Q(" ", e.label, " ");
		}
	}
	function ck(e, t) {
		if (e & 1 && j(0, ok, 6, 8, "th", 7)(1, sk, 2, 3, "th", 8), e & 2) {
			let e = t.$implicit;
			M(+!K(2).isSortable(e));
		}
	}
	function lk(e, t) {
		if (e & 1 && (I(0, "div", 16), g_(1, 17), L()), e & 2) {
			let e = K().$implicit;
			O(), F("ngTemplateOutlet", t)("ngTemplateOutletContext", Nv(2, rk, e, e));
		}
	}
	function uk(e, t) {
		if (e & 1 && (I(0, "td"), j(1, lk, 2, 5, "div", 16), L()), e & 2) {
			let e, n = t.$implicit, r = K(3);
			J("table-cell--action", n.align === "end"), O(), M((e = r.filterTemplate(n)) ? 1 : -1, e);
		}
	}
	function dk(e, t) {
		if (e & 1 && (I(0, "tr", 5), N(1, uk, 2, 3, "td", 15, ik), L()), e & 2) {
			let e = K(2);
			O(), P(e.columns);
		}
	}
	function fk(e, t) {
		if (e & 1 && (I(0, "td")(1, "div", 18), g_(2, 17), L()()), e & 2) {
			let e = K().$implicit, n = K(), r = n.$implicit, i = n.$index, a = K(2);
			J("table-cell--action", e.align === "end"), O(2), F("ngTemplateOutlet", t)("ngTemplateOutletContext", a.cellContext(r, e, i, "table"));
		}
	}
	function pk(e, t) {
		if (e & 1 && (I(0, "td")(1, "dguv-tag", 21), X(2), L()()), e & 2) {
			let e = K(2).$implicit, t = K().$implicit, n = K(2);
			Y("color-" + (n.statusOf(t, e)?.color ?? "neutral")), O(), F("showBorder", !1), O(), Z(n.statusOf(t, e)?.label);
		}
	}
	function mk(e, t) {
		if (e & 1 && (I(0, "td", 20)(1, "a", 22), X(2), R(3, "i", 23), L()()), e & 2) {
			let e = K(2).$implicit, t = K().$implicit, n = K(2);
			O(), F("href", n.actionOf(t, e)?.href, bu), O(), Q(" ", n.actionOf(t, e)?.label, " ");
		}
	}
	function hk(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "a", 25), W("click", function(t) {
				T(e);
				let n = K(4).$implicit;
				return E(K(2).activateRow(n, t));
			}), X(1), L();
		}
		if (e & 2) {
			let e = K(3).$implicit, t = K().$implicit, n = K(2);
			F("href", n.rowHref(t), bu), A("aria-label", n.rowLinkLabel(t)), O(), Z(n.text(t, e));
		}
	}
	function gk(e, t) {
		if (e & 1 && X(0), e & 2) {
			let e = K(3).$implicit, t = K().$implicit;
			Q(" ", K(2).text(t, e), " ");
		}
	}
	function _k(e, t) {
		if (e & 1 && (I(0, "td"), j(1, hk, 2, 3, "a", 24)(2, gk, 1, 1), L()), e & 2) {
			let e = K(2).$index, t = K().$implicit, n = K(2);
			O(), M(e === 0 && n.isInteractiveRow(t) ? 1 : 2);
		}
	}
	function vk(e, t) {
		if (e & 1 && j(0, pk, 3, 4, "td", 19)(1, mk, 4, 2, "td", 20)(2, _k, 3, 1, "td"), e & 2) {
			let e, t = K().$implicit;
			M((e = K(3).cellType(t)) === "status" ? 0 : e === "action" ? 1 : 2);
		}
	}
	function yk(e, t) {
		if (e & 1 && j(0, fk, 3, 4, "td", 15)(1, vk, 3, 1), e & 2) {
			let e, n = t.$implicit;
			M((e = K(3).cellTemplate(n)) ? 0 : 1, e);
		}
	}
	function bk(e, t) {
		if (e & 1 && (I(0, "tr"), N(1, yk, 2, 1, null, null, ik), L()), e & 2) {
			let e = t.$implicit, n = K(2);
			J("table-row--interactive", n.isInteractiveRow(e)), O(), P(n.columns);
		}
	}
	function xk(e, t) {
		if (e & 1 && (I(0, "div", 0)(1, "table", 2)(2, "colgroup"), N(3, ak, 1, 2, "col", 3, ik), L(), I(5, "thead")(6, "tr", 4), N(7, ck, 2, 1, null, null, ik), L(), j(9, dk, 3, 0, "tr", 5), L(), I(10, "tbody"), N(11, bk, 3, 2, "tr", 6, n_), L()()()), e & 2) {
			let e = K();
			O(3), P(e.columns), O(4), P(e.columns), O(2), M(e.hasFilters ? 9 : -1), O(2), P(e.displayRows);
		}
	}
	function Sk(e, t) {
		if (e & 1 && g_(0, 17), e & 2) {
			let e = K().$implicit, n = K(), r = n.$implicit, i = n.$index, a = K(2);
			F("ngTemplateOutlet", t)("ngTemplateOutletContext", a.cellContext(r, e, i, "accordion"));
		}
	}
	function Ck(e, t) {
		if (e & 1 && (I(0, "span")(1, "dguv-tag", 21), X(2), L()()), e & 2) {
			let e = K(2).$implicit, t = K().$implicit, n = K(2);
			Y("color-" + (n.statusOf(t, e)?.color ?? "neutral")), O(), F("showBorder", !1), O(), Z(n.statusOf(t, e)?.label);
		}
	}
	function wk(e, t) {
		if (e & 1 && (I(0, "a", 22), X(1), R(2, "i", 23), L()), e & 2) {
			let e = K(2).$implicit, t = K().$implicit, n = K(2);
			F("href", n.actionOf(t, e)?.href, bu), O(), Q(" ", n.actionOf(t, e)?.label, " ");
		}
	}
	function Tk(e, t) {
		if (e & 1 && (I(0, "span", 29), X(1), L()), e & 2) {
			let e = K(2).$implicit, t = K().$implicit, n = K(2);
			O(), Z(n.text(t, e));
		}
	}
	function Ek(e, t) {
		if (e & 1 && j(0, Ck, 3, 4, "span", 19)(1, wk, 3, 2, "a", 22)(2, Tk, 2, 1, "span", 29), e & 2) {
			let e, t = K().$implicit;
			M((e = K(3).cellType(t)) === "status" ? 0 : e === "action" ? 1 : 2);
		}
	}
	function Dk(e, t) {
		if (e & 1 && (I(0, "div", 32)(1, "span", 33), X(2), L(), j(3, Sk, 1, 2, "ng-container", 17)(4, Ek, 3, 1), L()), e & 2) {
			let e, n = t.$implicit, r = K(3);
			O(2), Z(n.label), O(), M((e = r.cellTemplate(n)) ? 3 : 4, e);
		}
	}
	function Ok(e, t) {
		if (e & 1 && (I(0, "details", 26)(1, "summary", 27)(2, "span", 28), X(3), I(4, "span", 29), X(5), L()(), R(6, "i", 30), L(), I(7, "div", 31), N(8, Dk, 5, 2, "div", 32, ik), L()()), e & 2) {
			let e = t.$implicit, n = t.$index, r = K(2);
			F("open", n === 0), O(3), Q("", r.keyColumn?.label, " "), O(2), Z(r.keyText(e)), O(3), P(r.restColumns);
		}
	}
	function kk(e, t) {
		if (e & 1 && (I(0, "div", 1), N(1, Ok, 10, 3, "details", 26, n_), L()), e & 2) {
			let e = K();
			O(), P(e.displayRows);
		}
	}
	var Ak = class e {
		constructor() {
			this.columns = [], this.rows = [], this.layout = "auto", this.interactiveRows = !1, this.sortChange = new D(), this.rowActivate = new D(), this.sortKey = null, this.sortDirection = "ascending", this.displayRows = [];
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
			return typeof e.rowLinkLabel == "string" && e.rowLinkLabel.length > 0 ? e.rowLinkLabel : `Details zu ${this.keyText(e) || "dieser Zeile"} \xF6ffnen`;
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-table"]],
				contentQueries: function(e, t, n) {
					if (e & 1 && S_(n, tk, 5)(n, nk, 5), e & 2) {
						let e;
						w_(e = T_()) && (t.filterDefs = e), w_(e = T_()) && (t.cellDefs = e);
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
				features: [Ds],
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
					e & 1 && (I(0, "div"), j(1, xk, 13, 1, "div", 0), j(2, kk, 3, 0, "div", 1), L()), e & 2 && (J("table-responsive", t.layout === "auto"), O(), M(t.layout === "accordion" ? -1 : 1), O(), M(t.layout === "table" ? -1 : 2));
				},
				dependencies: [
					ek,
					Ib,
					hy
				],
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	}, jk = ["*"], Mk = class e {
		constructor() {
			this.label = "", this.active = !1, this.panelId = "", this.tabId = "";
		}
		static {
			this.ɵfac = function(t) {
				return new (t || e)();
			};
		}
		static {
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-tab-panel"]],
				hostVars: 1,
				hostBindings: function(e, t) {
					e & 2 && U("hidden", !t.active);
				},
				inputs: { label: "label" },
				ngContentSelectors: jk,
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
					e & 1 && (b_(), z(0, "div", 0), q(1), B()), e & 2 && (U("id", t.panelId), A("aria-labelledby", t.tabId || null));
				},
				styles: ["[_nghost-%COMP%]{display:block}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	}, Nk = ["tabBar"], Pk = ["tabBarWrapper"], Fk = ["*"], Ik = (e, t) => t.label;
	function Lk(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 6), G("click", function() {
				let t = T(e).$index;
				return E(K().select(t));
			}), X(1), B();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = K();
			J("bg-default", n === r.activeIndex), U("id", r.tabId(n)), A("aria-controls", r.panelId(n))("aria-selected", n === r.activeIndex), O(), Q(" ", e.label, " ");
		}
	}
	var Rk = 0, zk = class e {
		constructor() {
			this.activeIndex = 0, this.tabChange = new D(), this.panelList = [], this.baseId = `dguv-tabs-${Rk++}`;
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-tabs"]],
				contentQueries: function(e, t, n) {
					if (e & 1 && S_(n, Mk, 4), e & 2) {
						let e;
						w_(e = T_()) && (t.panels = e);
					}
				},
				viewQuery: function(e, t) {
					if (e & 1 && C_(Nk, 5)(Pk, 5), e & 2) {
						let e;
						w_(e = T_()) && (t.tabBarRef = e.first), w_(e = T_()) && (t.tabBarWrapperRef = e.first);
					}
				},
				inputs: { activeIndex: "activeIndex" },
				outputs: { tabChange: "tabChange" },
				features: [Ds],
				ngContentSelectors: Fk,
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
					e & 1 && (b_(), z(0, "div", 2)(1, "div", 3, 0)(3, "div", 4, 1), N(5, Lk, 2, 6, "button", 5, Ik), B()(), q(7), B()), e & 2 && (O(5), P(t.panelList));
				},
				styles: ["[_nghost-%COMP%]{display:block}"],
				changeDetection: 1
			});
		}
	};
	function Bk(e, t) {
		if (e & 1 && V(0, "img", 9), e & 2) {
			let e = K(2);
			U("src", e.imageSrc)("alt", e.imageAlt);
		}
	}
	function Vk(e, t) {
		if (e & 1 && (z(0, "div", 1)(1, "div", 8), j(2, Bk, 1, 2, "img", 9), B()()), e & 2) {
			let e = K();
			O(), J("teaser-media-placeholder", !e.imageSrc), O(), M(e.imageSrc ? 2 : -1);
		}
	}
	function Hk(e, t) {
		if (e & 1 && (z(0, "span")(1, "span", 10), X(2), B()()), e & 2) {
			let e = K();
			Y(e.tagClasses), O(2), Z(e.tagLabel);
		}
	}
	function Uk(e, t) {
		if (e & 1 && (z(0, "p", 6), X(1), B()), e & 2) {
			let e = K();
			O(), Z(e.text);
		}
	}
	function Wk(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "a", 11), G("click", function(t) {
				return T(e), E(K().onLinkClick(t));
			}), X(1), V(2, "i", 12), B();
		}
		if (e & 2) {
			let e = K();
			U("href", e.linkHref, bu), O(), Q(" ", e.linkLabel, " ");
		}
	}
	var Gk = class e {
		constructor() {
			this.title = "", this.text = "", this.imageSrc = "", this.imageAlt = "", this.linkLabel = "Weiterlesen", this.linkHref = "#", this.tagLabel = "", this.tagColor = "color-primary", this.showImage = !0, this.showTag = !1, this.showLink = !0, this.linkClick = new D();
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
			this.ɵcmp = k({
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
					e & 1 && (z(0, "article", 0), j(1, Vk, 3, 3, "div", 1), z(2, "div", 2)(3, "div", 3)(4, "p", 4), X(5), B(), j(6, Hk, 3, 3, "span", 5), B(), j(7, Uk, 2, 1, "p", 6), j(8, Wk, 3, 2, "a", 7), B()()), e & 2 && (O(), M(t.showImage ? 1 : -1), O(4), Z(t.title), O(), M(t.showTag ? 6 : -1), O(), M(t.text ? 7 : -1), O(), M(t.showLink ? 8 : -1));
				},
				styles: ["[_nghost-%COMP%]{display:block}.teaser-media-placeholder[_ngcontent-%COMP%]{background:var(--%NS%sys-color-surface-neutral-fill)}"],
				changeDetection: 1
			});
		}
	}, Kk = [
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
	], qk = [
		"[dguvTagLegacyIcon]",
		"*",
		"[dguvTagLegacyDeleteIcon]"
	];
	function Jk(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "span", 3), G("click", function(t) {
				return T(e), E(K().onDelete(t));
			})("keydown.enter", function(t) {
				return T(e), E(K().onDelete(t));
			}), q(1, 2), B();
		}
	}
	var Yk = class e {
		constructor() {
			this.deletable = !1, this.deleteTag = new D(), this.hostClasses = "tag-legacy";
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
			this.ɵcmp = k({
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
				ngContentSelectors: qk,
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
					e & 1 && (b_(Kk), V(0, "div", 0), q(1), z(2, "span", 1), q(3, 1), B(), j(4, Jk, 2, 0, "span", 2)), e & 2 && (q_("width", t.progress ?? 0, "%"), O(4), M(t.deletable ? 4 : -1));
				},
				dependencies: [gy],
				styles: [".tag-legacy-delete-trigger[_ngcontent-%COMP%]{display:contents}  [dguvTagLegacyDeleteIcon]{cursor:pointer}"],
				changeDetection: 1
			});
		}
	};
	function Xk(e, t) {
		if (e & 1 && (z(0, "span", 3), V(1, "i"), B()), e & 2) {
			let e = K();
			O(), Y(e.state === "success" ? "ph ph-check" : "ph ph-warning-circle");
		}
	}
	function Zk(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 9), G("click", function() {
				return T(e), E(K().clear());
			}), V(1, "i", 10), B();
		}
	}
	function Qk(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "button", 13), G("click", function() {
				let t = T(e).$implicit;
				return E(K(2).selectTime(t));
			}), V(1, "i", 14), z(2, "span"), X(3), B()();
		}
		if (e & 2) {
			let e = t.$implicit, n = t.$index, r = K(2);
			J("selected", e === r.selectedMinutes), A("aria-selected", e === r.selectedMinutes)("tabindex", n === r.activeIndex ? 0 : -1), O(3), Z(r.formatTime(e));
		}
	}
	function $k(e, t) {
		if (e & 1) {
			let e = H();
			z(0, "div", 11), G("keydown", function(t) {
				return T(e), E(K().onListKeydown(t));
			}), N(1, Qk, 4, 5, "button", 12, n_), B();
		}
		if (e & 2) {
			let e = K();
			U("id", e.listId), O(), P(e.timeOptions);
		}
	}
	var eA = 0, tA = class e {
		constructor() {
			this.cdr = b(Vv), this.hostRef = b(Nc), this.uid = eA++, this.name = "", this.placeholder = "HH:MM", this.state = "default", this.required = !1, this.disabled = !1, this.formDisabled = !1, this.readonly = !1, this.minuteStep = 15, this.valueChange = new D(), this.formatTime = $S, this.open = !1, this.inputText = "", this.liveMessage = "", this.selectedMinutes = null, this.activeIndex = 0, this.cachedTimeOptions = [], this.cachedTimeStep = 0, this.onChange = () => {}, this.onTouched = () => {};
		}
		get isDisabled() {
			return this.disabled || this.formDisabled;
		}
		set value(e) {
			this.applyValue(e);
		}
		get value() {
			return this.selectedMinutes == null ? "" : $S(this.selectedMinutes);
		}
		get listId() {
			return `dguv-timepicker-${this.uid}-list`;
		}
		get isReadonly() {
			return this.readonly && !this.isDisabled;
		}
		get timeOptions() {
			return this.cachedTimeStep !== this.minuteStep && (this.cachedTimeOptions = iC(this.minuteStep), this.cachedTimeStep = this.minuteStep), this.cachedTimeOptions;
		}
		onInput(e) {
			let t = e.target, n = rC(t.value);
			t.value !== n && (t.value = n), this.inputText = n;
		}
		onInputBlur() {
			this.onTouched();
			let e = this.inputText.trim();
			if (!e) {
				this.commit(null);
				return;
			}
			let t = eC(e);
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
			this.selectedMinutes = e, this.inputText = e == null ? "" : $S(e);
			let t = e == null ? "" : $S(e);
			this.valueChange.emit(t), this.onChange(t);
		}
		applyValue(e) {
			let t = eC((e ?? "").trim());
			this.selectedMinutes = t, this.inputText = t == null ? "" : $S(t);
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-timepicker"]],
				hostBindings: function(e, t) {
					e & 1 && W("keydown.escape", function() {
						return t.onEscape();
					})("pointerdown", function(e) {
						return t.onDocumentPointerDown(e);
					}, wu);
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
						sy
					],
					value: "value"
				},
				outputs: { valueChange: "valueChange" },
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (z(0, "div", 0)(1, "div", 1)(2, "input", 2), G("input", function(e) {
						return t.onInput(e);
					})("blur", function() {
						return t.onInputBlur();
					}), B(), j(3, Xk, 2, 2, "span", 3), j(4, Zk, 2, 0, "button", 4), z(5, "button", 5), G("click", function() {
						return t.toggle();
					}), V(6, "i", 6), B()(), j(7, $k, 3, 1, "div", 7), z(8, "div", 8), X(9), B()()), e & 2 && (J("open", t.open), O(), A("data-state", t.state === "default" ? null : t.state), O(), U("name", t.name || null)("value", t.inputText)("placeholder", t.placeholder)("disabled", t.isDisabled)("required", t.required), A("readonly", t.isReadonly ? "" : null)("aria-invalid", t.state === "error" ? "true" : null), O(), M(t.state === "success" || t.state === "error" ? 3 : -1), O(), M(t.inputText && !t.isDisabled && !t.readonly ? 4 : -1), O(), U("disabled", t.isDisabled || t.readonly), A("aria-label", t.open ? "Uhrzeitliste schließen" : "Uhrzeit wählen")("aria-expanded", t.open)("aria-controls", t.open ? t.listId : null), O(2), M(t.open ? 7 : -1), O(2), Z(t.liveMessage));
				},
				styles: ["[_nghost-%COMP%]{display:block;width:100%}"],
				changeDetection: 1
			});
		}
	}, nA = ["*"];
	function rA(e, t) {
		e & 1 && R(0, "i", 4), e & 2 && Y(bv("dguv-toast-icon ph-fill ", K().icon));
	}
	function iA(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "dguv-interactive-icon", 5), W("click", function() {
				return T(e), E(K().onClose());
			}), R(1, "i", 6), L();
		}
		e & 2 && F("label", K().closeLabel);
	}
	function aA(e, t) {
		if (e & 1) {
			let e = H();
			I(0, "div", 3)(1, "button", 7), W("click", function() {
				return T(e), E(K().onAction());
			}), X(2), L()();
		}
		if (e & 2) {
			let e = K();
			O(2), Q(" ", e.actionLabel, " ");
		}
	}
	var oA = class e {
		constructor() {
			this.message = "", this.showIcon = !0, this.icon = "ph-check-circle", this.actionLabel = "", this.dismissible = !0, this.closeLabel = "Toast schließen", this.action = new D(), this.close = new D(), this.hostClass = "dguv-toast", this.role = "status", this.ariaLive = "polite";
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
			this.ɵcmp = k({
				type: e,
				selectors: [["dguv-toast"]],
				hostVars: 4,
				hostBindings: function(e, t) {
					e & 2 && (A("role", t.role)("aria-live", t.ariaLive), Y(t.hostClass));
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
				ngContentSelectors: nA,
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
					e & 1 && (b_(), j(0, rA, 1, 3, "i", 0), I(1, "p", 1), X(2), q(3), L(), j(4, iA, 2, 1, "dguv-interactive-icon", 2), j(5, aA, 3, 1, "div", 3)), e & 2 && (M(t.showIcon ? 0 : -1), O(2), Z(t.message), O(2), M(t.dismissible ? 4 : -1), O(), M(t.actionLabel ? 5 : -1));
				},
				dependencies: [gy, Ib],
				styles: ["[_nghost-%COMP%]{display:flex}[hidden][_nghost-%COMP%]{display:none}"],
				changeDetection: 1
			});
		}
	}, sA = 0, cA = class e {
		constructor() {
			this.cdr = b(Vv), this.generatedId = `dguv-toggle-${sA++}`, this.id = "", this.name = "", this.value = "on", this.label = "Toggle label", this.checked = !1, this.disabled = !1, this.formDisabled = !1, this.required = !1, this.checkedChange = new D(), this.onChange = () => {}, this.onTouched = () => {};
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
			this.ɵcmp = k({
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
				features: [Av([{
					provide: Wb,
					useExisting: kn(() => e),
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
					e & 1 && (z(0, "label", 0)(1, "input", 1), G("change", function(e) {
						return t.onNativeChange(e);
					})("blur", function() {
						return t.onTouched();
					}), B(), z(2, "span", 2), X(3), B()()), e & 2 && (A("for", t.inputId), O(), U("id", t.inputId)("name", t.name || null)("value", t.value)("checked", t.checked)("disabled", t.isDisabled)("required", t.required), O(2), Z(t.label));
				},
				styles: ["[_nghost-%COMP%]{display:inline-block}"],
				changeDetection: 1
			});
		}
	};
	function lA(e) {
		[
			{
				name: "dguv-accordion",
				component: Tb
			},
			{
				name: "dguv-accordion-item",
				component: kb
			},
			{
				name: "dguv-action-card",
				component: Nb
			},
			{
				name: "dguv-uk-button",
				component: Pb
			},
			{
				name: "dguv-alert",
				component: Ub
			},
			{
				name: "dguv-autosuggest",
				component: ax
			},
			{
				name: "dguv-badge",
				component: cx
			},
			{
				name: "dguv-breadcrumb",
				component: fx
			},
			{
				name: "dguv-button",
				component: Fx
			},
			{
				name: "dguv-button-group",
				component: Lx
			},
			{
				name: "dguv-chat",
				component: dS
			},
			{
				name: "dguv-chat-trigger",
				component: pS
			},
			{
				name: "dguv-chat-user-message",
				component: mS
			},
			{
				name: "dguv-checkbox",
				component: gS
			},
			{
				name: "dguv-chip",
				component: yS
			},
			{
				name: "dguv-control-button",
				component: xS
			},
			{
				name: "dguv-datepicker",
				component: kC
			},
			{
				name: "dguv-divider",
				component: AC
			},
			{
				name: "dguv-fab",
				component: Mx
			},
			{
				name: "dguv-fieldset",
				component: VC
			},
			{
				name: "dguv-form-group",
				component: fw
			},
			{
				name: "dguv-form-section",
				component: kw
			},
			{
				name: "dguv-header",
				component: qw
			},
			{
				name: "dguv-hero",
				component: nT
			},
			{
				name: "dguv-icon-button",
				component: iT
			},
			{
				name: "dguv-info-card",
				component: vT
			},
			{
				name: "dguv-inpage-nav",
				component: Tx
			},
			{
				name: "dguv-modal",
				component: ET
			},
			{
				name: "dguv-navbar",
				component: aE
			},
			{
				name: "dguv-nav-sheet",
				component: AE
			},
			{
				name: "dguv-pagination",
				component: ME
			},
			{
				name: "dguv-profile-dropdown",
				component: HE
			},
			{
				name: "dguv-image",
				component: YE
			},
			{
				name: "dguv-footer",
				component: bD
			},
			{
				name: "dguv-carousel",
				component: kD
			},
			{
				name: "dguv-interactive-icon",
				component: Ib
			},
			{
				name: "dguv-loading-indicator",
				component: Bx
			},
			{
				name: "dguv-logo",
				component: Pw
			},
			{
				name: "dguv-progressbar",
				component: AD
			},
			{
				name: "dguv-upload-item",
				component: LD
			},
			{
				name: "dguv-file-upload",
				component: ZD
			},
			{
				name: "dguv-progress-indicator",
				component: aO
			},
			{
				name: "dguv-progress-indicator-mobile",
				component: oO
			},
			{
				name: "dguv-quote",
				component: dO
			},
			{
				name: "dguv-radiobutton",
				component: pO
			},
			{
				name: "dguv-radio-option-list-item",
				component: vO
			},
			{
				name: "dguv-radio-option-list",
				component: SO
			},
			{
				name: "dguv-select",
				component: DO
			},
			{
				name: "dguv-multi-select",
				component: PO
			},
			{
				name: "dguv-search",
				component: Xb
			},
			{
				name: "dguv-search-result",
				component: HO
			},
			{
				name: "dguv-search-results",
				component: qO
			},
			{
				name: "dguv-split-button",
				component: JO
			},
			{
				name: "dguv-tag",
				component: ek
			},
			{
				name: "dguv-table",
				component: Ak
			},
			{
				name: "dguv-tabs",
				component: zk
			},
			{
				name: "dguv-tab-panel",
				component: Mk
			},
			{
				name: "dguv-teaser",
				component: Gk
			},
			{
				name: "dguv-tooltip",
				component: JC
			},
			{
				name: "dguv-tag-legacy",
				component: Yk
			},
			{
				name: "dguv-timepicker",
				component: tA
			},
			{
				name: "dguv-toast",
				component: oA
			},
			{
				name: "dguv-toggle",
				component: cA
			}
		].forEach(({ name: t, component: n }) => {
			if (!customElements.get(t)) {
				let r = Cb(n, { injector: e });
				customElements.define(t, r);
			}
		});
	}
	function uA() {
		return () => {
			lA(b(jo));
		};
	}
	var dA = { providers: [qv({ eventCoalescing: !0 }), {
		provide: Cg,
		useFactory: uA,
		multi: !0
	}] };
	document.querySelector("dguv-root") ? tb(lb, dA).catch((e) => console.error(e)) : nb(dA).then((e) => {
		lA(e.injector);
	}).catch((e) => console.error(e));
})();
