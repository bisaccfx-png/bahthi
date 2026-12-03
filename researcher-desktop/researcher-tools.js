/*! Kokonut UI Command Palette
MIT License

Copyright (c) 2025 kokonutUI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function O(e, t) {
		return D(e.type, t, e.props);
	}
	function k(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function A(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var j = /\/+/g;
	function ee(e, t) {
		return typeof e == "object" && e && e.key != null ? A("" + e.key) : t.toString(36);
	}
	function te(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(w, w) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function ne(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ne(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ee(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), ne(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ee(a, u), c += ne(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ee(a, u++), c += ne(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ne(te(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function M(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ne(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function N(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var re = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function ie(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, re);
		} catch (e) {
			re(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function ae(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ie(ae.bind(null, e));
	}
	var oe = {
		map: M,
		forEach: function(e, t, n) {
			M(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return M(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return M(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = oe, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = ae, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !E.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) E.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = k, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: N
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ie, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && j(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = d(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var x = null, S = null;
	function C(e, t, n) {
		return e === n || e === t && (x = e, !0);
	}
	function w(e, t, n) {
		return e === n ? (S = e, !1) : e === t && (S !== null && (x = e), !0);
	}
	function T(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function E(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var D = Object.assign, O = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), ee = Symbol.for("react.strict_mode"), te = Symbol.for("react.profiler"), ne = Symbol.for("react.consumer"), M = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), re = Symbol.for("react.suspense"), ie = Symbol.for("react.suspense_list"), ae = Symbol.for("react.memo"), oe = Symbol.for("react.lazy"), se = Symbol.for("react.activity"), ce = Symbol.for("react.legacy_hidden"), le = Symbol.for("react.memo_cache_sentinel"), ue = Symbol.for("react.view_transition"), de = Symbol.for("react.recoverable"), fe = Symbol.iterator;
	function pe(e) {
		return typeof e != "object" || !e ? null : (e = fe && e[fe] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var me = Symbol.for("react.client.reference");
	function he(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === me ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case j: return "Fragment";
			case te: return "Profiler";
			case ee: return "StrictMode";
			case re: return "Suspense";
			case ie: return "SuspenseList";
			case se: return "Activity";
			case ue: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case A: return "Portal";
			case M: return e.displayName || "Context";
			case ne: return (e._context.displayName || "Context") + ".Consumer";
			case N:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case ae: return t = e.displayName || null, t === null ? he(e.type) || "Memo" : t;
			case oe:
				t = e._payload, e = e._init;
				try {
					return he(e(t));
				} catch {}
		}
		return null;
	}
	var ge = Array.isArray, P = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _e = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ve = [], ye = -1;
	function be(e) {
		return { current: e };
	}
	function xe(e) {
		0 > ye || (e.current = ve[ye], ve[ye] = null, ye--);
	}
	function Se(e, t) {
		ye++, ve[ye] = e.current, e.current = t;
	}
	var Ce = be(null), we = be(null), Te = be(null), Ee = be(null);
	function De(e, t) {
		switch (Se(Te, t), Se(we, e), Se(Ce, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? mp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = mp(t), e = hp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		xe(Ce), Se(Ce, e);
	}
	function Oe() {
		xe(Ce), xe(we), xe(Te);
	}
	function ke(e) {
		var t = e.memoizedState;
		t !== null && (ch._currentValue = t.memoizedState, Se(Ee, e)), t = Ce.current;
		var n = hp(t, e.type);
		t !== n && (Se(we, e), Se(Ce, n));
	}
	function Ae(e) {
		we.current === e && (xe(Ce), xe(we)), Ee.current === e && (xe(Ee), ch._currentValue = _e);
	}
	var je, Me;
	function Ne(e) {
		if (je === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			je = t && t[1] || "", Me = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + je + e + Me;
	}
	var Pe = !1;
	function Fe(e, t) {
		if (!e || Pe) return "";
		Pe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Pe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ne(n) : "";
	}
	function Ie(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ne(e.type);
			case 16: return Ne("Lazy");
			case 13: return e.child !== t && t !== null ? Ne("Suspense Fallback") : Ne("Suspense");
			case 19: return Ne("SuspenseList");
			case 0:
			case 15: return Fe(e.type, !1);
			case 11: return Fe(e.type.render, !1);
			case 1: return Fe(e.type, !0);
			case 31: return Ne("Activity");
			case 30: return Ne("ViewTransition");
			default: return "";
		}
	}
	function Le(e) {
		try {
			var t = "", n = null;
			do
				t += Ie(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Re = Object.prototype.hasOwnProperty, ze = t.unstable_scheduleCallback, Be = t.unstable_cancelCallback, Ve = t.unstable_shouldYield, He = t.unstable_requestPaint, Ue = t.unstable_now, We = t.unstable_getCurrentPriorityLevel, Ge = t.unstable_ImmediatePriority, Ke = t.unstable_UserBlockingPriority, qe = t.unstable_NormalPriority, Je = t.unstable_LowPriority, Ye = t.unstable_IdlePriority, Xe = t.log, Ze = t.unstable_setDisableYieldValue, Qe = null, $e = null;
	function et(e) {
		if (typeof Xe == "function" && Ze(e), $e && typeof $e.setStrictMode == "function") try {
			$e.setStrictMode(Qe, e);
		} catch {}
	}
	var tt = Math.clz32 ? Math.clz32 : it, nt = Math.log, rt = Math.LN2;
	function it(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (nt(e) / rt | 0) | 0;
	}
	var at = 256, ot = 262144, st = 4194304;
	function ct(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function lt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = ct(n))) : i = ct(o) : i = ct(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = ct(n))) : i = ct(o)) : i = ct(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function ut(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function dt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - tt(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function ft(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function pt() {
		var e = st;
		return st <<= 1, !(st & 62914560) && (st = 4194304), e;
	}
	function mt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ht(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function gt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - tt(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && _t(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function _t(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - tt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function vt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - tt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function yt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : bt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function bt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function xt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function St() {
		var e = F.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : wh(e.type)) : e;
	}
	function I(e, t) {
		var n = F.p;
		try {
			return F.p = e, t();
		} finally {
			F.p = n;
		}
	}
	var Ct = Math.random().toString(36).slice(2), wt = "__reactFiber$" + Ct, Tt = "__reactProps$" + Ct, Et = "__reactContainer$" + Ct, Dt = "__reactEvents$" + Ct, Ot = "__reactListeners$" + Ct, kt = "__reactHandles$" + Ct, At = "__reactResources$" + Ct, jt = "__reactMarker$" + Ct, Mt = "__reactLoad$" + Ct;
	function Nt(e) {
		delete e[wt], delete e[Tt], delete e[Ot], delete e[kt];
	}
	function Pt(e) {
		var t;
		if (t = e[wt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Et] || n[wt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = gm(e); e !== null;) {
					if (n = e[wt]) return n;
					e = gm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ft(e) {
		if (e = e[wt] || e[Et]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function It(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Lt(e) {
		var t = e[At];
		return t ||= e[At] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Rt(e) {
		e[jt] = !0;
	}
	function zt(e) {
		e[Mt] = void 0;
	}
	var Bt = /* @__PURE__ */ new Set(), Vt = {};
	function Ht(e, t) {
		Ut(e, t), Ut(e + "Capture", t);
	}
	function Ut(e, t) {
		for (Vt[e] = t, e = 0; e < t.length; e++) Bt.add(t[e]);
	}
	var Wt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Gt = {}, Kt = {};
	function L(e) {
		return Re.call(Kt, e) ? !0 : Re.call(Gt, e) ? !1 : Wt.test(e) ? Kt[e] = !0 : (Gt[e] = !0, !1);
	}
	var R = !1;
	function qt() {
		var e = R;
		return R = !1, e;
	}
	function Jt(e, t, n) {
		if (L(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Yt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Xt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Zt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function Qt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function $t(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function en(e) {
		if (!e._valueTracker) {
			var t = Qt(e) ? "checked" : "value";
			e._valueTracker = $t(e, t, "" + e[t]);
		}
	}
	function tn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Qt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var nn = /[\n"\\]/g;
	function rn(e) {
		return e.replace(nn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function an(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Zt(t)) : e.value !== "" + Zt(t) && (e.value = "" + Zt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : sn(e, Zt(n)) : o === "number" && e.value == t ? sn(e, Zt(e.value)) : sn(e, Zt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Zt(s) : e.removeAttribute("name");
	}
	function on(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				en(e);
				return;
			}
			n = n == null ? "" : "" + Zt(n), t = t == null ? n : "" + Zt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), en(e);
	}
	function sn(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function cn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Zt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function ln(e, t, n) {
		t != null && (t = "" + Zt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Zt(n);
	}
	function un(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ge(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Zt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), en(e);
	}
	function dn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var fn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function pn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || fn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function mn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", R = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (pn(e, a, r), R = !0);
		} else for (var o in t) t.hasOwnProperty(o) && pn(e, o, t[o]);
	}
	function hn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var gn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), _n = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function vn(e) {
		return _n.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function yn() {}
	var z = null;
	function bn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var xn = null, Sn = null;
	function Cn(e) {
		var t = Ft(e);
		if (t && (e = t.stateNode)) {
			var n = e[Tt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (an(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + rn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Tt] || null;
								if (!a) throw Error(i(90));
								an(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && tn(r);
					}
					break;
				case "textarea":
					ln(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && cn(e, !!n.multiple, t, !1);
			}
		}
	}
	var wn = !1;
	function Tn(e, t, n) {
		if (wn) return e(t, n);
		wn = !0;
		try {
			return e(t);
		} finally {
			if (wn = !1, (xn !== null || Sn !== null) && (Vd(), xn && (t = xn, e = Sn, Sn = xn = null, Cn(t), e))) for (t = 0; t < e.length; t++) Cn(e[t]);
		}
	}
	function En(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Tt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Dn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, On = !1;
	if (Dn) try {
		var kn = {};
		Object.defineProperty(kn, "passive", { get: function() {
			On = !0;
		} }), window.addEventListener("test", kn, kn), window.removeEventListener("test", kn, kn);
	} catch {
		On = !1;
	}
	var An = null, jn = null, Mn = null;
	function Nn() {
		if (Mn) return Mn;
		var e, t = jn, n = t.length, r, i = "value" in An ? An.value : An.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Mn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Pn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Fn() {
		return !0;
	}
	function In() {
		return !1;
	}
	function Ln(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Fn : In, this.isPropagationStopped = In, this;
		}
		return D(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Fn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Fn);
			},
			persist: function() {},
			isPersistent: Fn
		}), t;
	}
	var Rn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, zn = Ln(Rn), B = D({}, Rn, {
		view: 0,
		detail: 0
	}), Bn = Ln(B), Vn, Hn, Un, Wn = D({}, B, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: tr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Un && (Un && e.type === "mousemove" ? (Vn = e.screenX - Un.screenX, Hn = e.screenY - Un.screenY) : Hn = Vn = 0, Un = e), Vn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Hn;
		}
	}), Gn = Ln(Wn), Kn = Ln(D({}, Wn, { dataTransfer: 0 })), qn = Ln(D({}, B, { relatedTarget: 0 })), Jn = Ln(D({}, Rn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Yn = Ln(D({}, Rn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Xn = Ln(D({}, Rn, { data: 0 })), Zn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Qn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, $n = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function er(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = $n[e]) ? !!t[e] : !1;
	}
	function tr() {
		return er;
	}
	var nr = Ln(D({}, B, {
		key: function(e) {
			if (e.key) {
				var t = Zn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Pn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Qn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: tr,
		charCode: function(e) {
			return e.type === "keypress" ? Pn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Pn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), rr = Ln(D({}, Wn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), ir = Ln(D({}, Rn, { submitter: 0 })), ar = Ln(D({}, B, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: tr
	})), or = Ln(D({}, Rn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), sr = Ln(D({}, Wn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), cr = Ln(D({}, Rn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), lr = [
		9,
		13,
		27,
		32
	], ur = Dn && "CompositionEvent" in window, dr = null;
	Dn && "documentMode" in document && (dr = document.documentMode);
	var fr = Dn && "TextEvent" in window && !dr, pr = Dn && (!ur || dr && 8 < dr && 11 >= dr), mr = " ", hr = !1;
	function gr(e, t) {
		switch (e) {
			case "keyup": return lr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function _r(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var vr = !1;
	function yr(e, t) {
		switch (e) {
			case "compositionend": return _r(t);
			case "keypress": return t.which === 32 ? (hr = !0, mr) : null;
			case "textInput": return e = t.data, e === mr && hr ? null : e;
			default: return null;
		}
	}
	function br(e, t) {
		if (vr) return e === "compositionend" || !ur && gr(e, t) ? (e = Nn(), Mn = jn = An = null, vr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return pr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var xr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Sr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!xr[e.type] : t === "textarea";
	}
	function Cr(e, t, n, r) {
		xn ? Sn ? Sn.push(r) : Sn = [r] : xn = r, t = Zf(t, "onChange"), 0 < t.length && (n = new zn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var wr = null, Tr = null;
	function Er(e) {
		Wf(e, 0);
	}
	function Dr(e) {
		if (tn(It(e))) return e;
	}
	function Or(e, t) {
		if (e === "change") return t;
	}
	var kr = !1;
	if (Dn) {
		var Ar;
		if (Dn) {
			var jr = "oninput" in document;
			if (!jr) {
				var Mr = document.createElement("div");
				Mr.setAttribute("oninput", "return;"), jr = typeof Mr.oninput == "function";
			}
			Ar = jr;
		} else Ar = !1;
		kr = Ar && (!document.documentMode || 9 < document.documentMode);
	}
	function Nr() {
		wr && (wr.detachEvent("onpropertychange", Pr), Tr = wr = null);
	}
	function Pr(e) {
		if (e.propertyName === "value" && Dr(Tr)) {
			var t = [];
			Cr(t, Tr, e, bn(e)), Tn(Er, t);
		}
	}
	function Fr(e, t, n) {
		e === "focusin" ? (Nr(), wr = t, Tr = n, wr.attachEvent("onpropertychange", Pr)) : e === "focusout" && Nr();
	}
	function Ir(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Dr(Tr);
	}
	function Lr(e, t) {
		if (e === "click") return Dr(t);
	}
	function Rr(e, t) {
		if (e === "input" || e === "change") return Dr(t);
	}
	function zr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Br = typeof Object.is == "function" ? Object.is : zr;
	function Vr(e, t) {
		if (Br(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Re.call(t, i) || !Br(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Hr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Ur(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Wr(e, t) {
		var n = Ur(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Ur(n);
		}
	}
	function Gr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Gr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Kr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Hr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Hr(e.document);
		}
		return t;
	}
	function qr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Jr = Dn && "documentMode" in document && 11 >= document.documentMode, Yr = null, Xr = null, Zr = null, Qr = !1;
	function $r(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Qr || Yr == null || Yr !== Hr(r) || (r = Yr, "selectionStart" in r && qr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Zr && Vr(Zr, r) || (Zr = r, r = Zf(Xr, "onSelect"), 0 < r.length && (t = new zn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Yr)));
	}
	function ei(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ti = {
		animationend: ei("Animation", "AnimationEnd"),
		animationiteration: ei("Animation", "AnimationIteration"),
		animationstart: ei("Animation", "AnimationStart"),
		transitionrun: ei("Transition", "TransitionRun"),
		transitionstart: ei("Transition", "TransitionStart"),
		transitioncancel: ei("Transition", "TransitionCancel"),
		transitionend: ei("Transition", "TransitionEnd")
	}, ni = {}, ri = {};
	Dn && (ri = document.createElement("div").style, "AnimationEvent" in window || (delete ti.animationend.animation, delete ti.animationiteration.animation, delete ti.animationstart.animation), "TransitionEvent" in window || delete ti.transitionend.transition);
	function ii(e) {
		if (ni[e]) return ni[e];
		if (!ti[e]) return e;
		var t = ti[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ri) return ni[e] = t[n];
		return e;
	}
	var ai = ii("animationend"), oi = ii("animationiteration"), si = ii("animationstart"), ci = ii("transitionrun"), li = ii("transitionstart"), ui = ii("transitioncancel"), di = ii("transitionend"), fi = /* @__PURE__ */ new Map(), pi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	pi.push("scrollEnd");
	function mi(e, t) {
		fi.set(e, t), Ht(t, [e]);
	}
	var hi = 0;
	function gi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = Cd.identifierPrefix;
		var n = hi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function _i(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = jd;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function vi(e, t) {
		return e = _i(e), t = _i(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var yi = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, bi = [], xi = 0, Si = 0;
	function Ci() {
		for (var e = xi, t = Si = xi = 0; t < e;) {
			var n = bi[t];
			bi[t++] = null;
			var r = bi[t];
			bi[t++] = null;
			var i = bi[t];
			bi[t++] = null;
			var a = bi[t];
			if (bi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Di(n, i, a);
		}
	}
	function wi(e, t, n, r) {
		bi[xi++] = e, bi[xi++] = t, bi[xi++] = n, bi[xi++] = r, Si |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Ti(e, t, n, r) {
		return wi(e, t, n, r), Oi(e);
	}
	function Ei(e, t) {
		return wi(e, null, null, t), Oi(e);
	}
	function Di(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - tt(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Oi(e) {
		if (50 < Md) throw Md = 0, Nd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ki = {};
	function Ai(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ji(e, t, n, r) {
		return new Ai(e, t, n, r);
	}
	function Mi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Ni(e, t) {
		var n = e.alternate;
		return n === null ? (n = ji(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Pi(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Fi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Mi(r) && (s = 1);
		else if (typeof r == "string") s = Xm(e, n, Ce.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case se: return e = ji(31, n, t, a), e.elementType = se, e.lanes = o, e;
			case j: return Ii(n.children, a, o, t);
			case ee:
				s = 8, a |= 24;
				break;
			case te: return e = ji(12, n, t, a | 2), e.elementType = te, e.lanes = o, e;
			case re: return e = ji(13, n, t, a), e.elementType = re, e.lanes = o, e;
			case ie: return e = ji(19, n, t, a), e.elementType = ie, e.lanes = o, e;
			case ce:
			case ue: return e = a | 32, e = ji(30, n, t, e), e.elementType = ue, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case M:
						s = 10;
						break e;
					case ne:
						s = 9;
						break e;
					case N:
						s = 11;
						break e;
					case ae:
						s = 14;
						break e;
					case oe:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ji(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Ii(e, t, n, r) {
		return e = ji(7, e, r, t), e.lanes = n, e;
	}
	function Li(e, t, n) {
		return e = ji(6, e, null, t), e.lanes = n, e;
	}
	function Ri(e) {
		var t = ji(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function zi(e, t, n) {
		return t = ji(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Bi = /* @__PURE__ */ new WeakMap();
	function Vi(e, t) {
		if (typeof e == "object" && e) {
			var n = Bi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Le(t)
			}, Bi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Le(t)
		};
	}
	var Hi = [], Ui = 0, Wi = null, Gi = 0, Ki = [], qi = 0, Ji = null, Yi = 1, Xi = "";
	function Zi(e, t) {
		Hi[Ui++] = Gi, Hi[Ui++] = Wi, Wi = e, Gi = t;
	}
	function Qi(e, t, n) {
		Ki[qi++] = Yi, Ki[qi++] = Xi, Ki[qi++] = Ji, Ji = e;
		var r = Yi;
		e = Xi;
		var i = 32 - tt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - tt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Yi = 1 << 32 - tt(t) + i | n << i | r, Xi = a + e;
		} else Yi = 1 << a | n << i | r, Xi = e;
	}
	function $i(e) {
		e.return !== null && (Zi(e, 1), Qi(e, 1, 0));
	}
	function ea(e) {
		for (; e === Wi;) Wi = Hi[--Ui], Hi[Ui] = null, Gi = Hi[--Ui], Hi[Ui] = null;
		for (; e === Ji;) Ji = Ki[--qi], Ki[qi] = null, Xi = Ki[--qi], Ki[qi] = null, Yi = Ki[--qi], Ki[qi] = null;
	}
	function ta(e, t) {
		Ki[qi++] = Yi, Ki[qi++] = Xi, Ki[qi++] = Ji, Yi = t.id, Xi = t.overflow, Ji = e;
	}
	var na = null, ra = null, V = !1, ia = null, aa = !1, oa = Error(i(519));
	function sa(e) {
		throw pa(Vi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), oa;
	}
	function ca(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[wt] = e, t[Tt] = r, n) {
			case "dialog":
				Y("cancel", t), Y("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Y("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Hf.length; n++) Y(Hf[n], t);
				break;
			case "source":
				Y("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Y("error", t), Y("load", t);
				break;
			case "details":
				Y("toggle", t);
				break;
			case "input":
				Y("invalid", t), on(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Y("invalid", t);
				break;
			case "textarea": Y("invalid", t), un(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || rp(t.textContent, n) ? (r.popover != null && (Y("beforetoggle", t), Y("toggle", t)), r.onScroll != null && Y("scroll", t), r.onScrollEnd != null && Y("scrollend", t), r.onClick != null && (t.onclick = yn), t = !0) : t = !1, t || sa(e, !0);
	}
	function la(e) {
		for (na = e.return; na;) switch (na.tag) {
			case 5:
			case 31:
			case 13:
				aa = !1;
				return;
			case 27:
			case 3:
				aa = !0;
				return;
			default: na = na.return;
		}
	}
	function ua(e) {
		if (e !== na) return !1;
		if (!V) return la(e), V = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || _p(e.type, e.memoizedProps)), n = !n), n && ra && sa(e), la(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ra = hm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ra = hm(e);
		} else t === 27 ? (t = ra, Ep(e.type) ? (e = mm, mm = null, ra = e) : ra = t) : ra = na ? pm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function da() {
		ra = na = null, V = !1;
	}
	function fa() {
		var e = ia;
		return e !== null && (gd === null ? gd = e : gd.push.apply(gd, e), ia = null), e;
	}
	function pa(e) {
		ia === null ? ia = [e] : ia.push(e);
	}
	var ma = be(null), ha = null, ga = null;
	function _a(e, t, n) {
		Se(ma, t._currentValue), t._currentValue = n;
	}
	function va(e) {
		e._currentValue = ma.current, xe(ma);
	}
	function ya(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ba(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ya(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ya(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ya(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function xa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Br(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ee.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [ch] : e.push(ch));
			}
			a = a.return;
		}
		return e !== null && ba(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Sa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Br(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Ca(e) {
		ha = e, ga = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function wa(e) {
		return Ea(ha, e);
	}
	function Ta(e, t) {
		return ha === null && Ca(e), Ea(e, t);
	}
	function Ea(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ga === null) {
			if (e === null) throw Error(i(308));
			ga = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ga = ga.next = t;
		return n;
	}
	var Da = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Oa = t.unstable_scheduleCallback, ka = t.unstable_NormalPriority, Aa = {
		$$typeof: M,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ja() {
		return {
			controller: new Da(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ma(e) {
		e.refCount--, e.refCount === 0 && Oa(ka, function() {
			e.controller.abort();
		});
	}
	function Na(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Pa = null;
	function Fa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ia = null, La = 0, Ra = 0, za = null;
	function Ba(e, t) {
		if (Ia === null) {
			var n = Ia = [];
			La = 0, Ra = Lf(), za = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return La++, t.then(Va, Va), t;
	}
	function Va() {
		if (--La === 0 && (Pa = null, Ia !== null)) {
			za !== null && (za.status = "fulfilled");
			var e = Ia;
			Ia = null, Ra = 0, za = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ha(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ua = P.S;
	P.S = function(e, t) {
		if (yd = Ue(), typeof t == "object" && t && typeof t.then == "function" && Ba(e, t), Pa !== null) for (var n = Cf; n !== null;) Na(n, Pa), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = Cf; r !== null;) Na(r, n), r = r.next;
			if (Ra !== 0) {
				r = Pa, r === null && (r = Pa = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ua !== null && Ua(e, t);
	};
	var Wa = be(null);
	function Ga() {
		var e = Wa.current;
		return e === null ? nd.pooledCache : e;
	}
	function Ka(e, t) {
		t === null ? Se(Wa, Wa.current) : Se(Wa, t.pool);
	}
	function qa() {
		var e = Ga();
		return e === null ? null : {
			parent: Aa._currentValue,
			pool: e
		};
	}
	var Ja = Error(i(460)), Ya = Error(i(474)), Xa = Error(i(542)), Za = { then: function() {} };
	function Qa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function $a(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(yn, yn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, ro(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(yn, yn);
				else {
					if (e = nd, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ro(e), e;
				}
				throw to = t, Ja;
		}
	}
	function eo(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (to = e, Ja) : e;
		}
	}
	var to = null;
	function no() {
		if (to === null) throw Error(i(459));
		var e = to;
		return to = null, e;
	}
	function ro(e) {
		if (e === Ja || e === Xa) throw Error(i(483));
	}
	var io = null, ao = 0;
	function oo(e) {
		var t = ao;
		return ao += 1, io === null && (io = []), $a(io, e, t);
	}
	function so(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function co(e, t) {
		throw t.$$typeof === O ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function lo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Ni(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Li(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === j ? (e = d(e, t, n.props.children, r, n.key), so(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === oe && eo(i) === t.type) ? (t = a(t, n.props), so(t, n), t.return = e, t) : (t = Fi(n.type, n.key, n.props, null, e.mode, r), so(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = zi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Ii(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Li("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case k: return n = Fi(t.type, t.key, t.props, null, e.mode, n), so(n, t), n.return = e, n;
					case A: return t = zi(t, e.mode, n), t.return = e, t;
					case oe: return t = eo(t), f(e, t, n);
				}
				if (ge(t) || pe(t)) return t = Ii(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, oo(t), n);
				if (t.$$typeof === M) return f(e, Ta(e, t), n);
				co(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case k: return n.key === i ? l(e, t, n, r) : null;
					case A: return n.key === i ? u(e, t, n, r) : null;
					case oe: return n = eo(n), p(e, t, n, r);
				}
				if (ge(n) || pe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, oo(n), r);
				if (n.$$typeof === M) return p(e, t, Ta(e, n), r);
				co(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case k: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case A: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case oe: return r = eo(r), m(e, t, n, r, i);
				}
				if (ge(r) || pe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, oo(r), i);
				if (r.$$typeof === M) return m(e, t, n, Ta(t, r), i);
				co(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), V && Zi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return V && Zi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), V && Zi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), V && Zi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return V && Zi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), V && Zi(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === j && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case k:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === j) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), so(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === oe && eo(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), so(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === j ? (c = Ii(o.props.children, e.mode, c, o.key), so(c, o), c.return = e, e = c) : (c = Fi(o.type, o.key, o.props, null, e.mode, c), so(c, o), c.return = e, e = c);
						}
						return s(e);
					case A:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = zi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case oe: return o = eo(o), _(e, r, o, c);
				}
				if (ge(o)) return h(e, r, o, c);
				if (pe(o)) {
					if (l = pe(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, oo(o), c);
				if (o.$$typeof === M) return _(e, r, Ta(e, o), c);
				co(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Li(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				ao = 0;
				var i = _(e, t, n, r);
				return io = null, i;
			} catch (t) {
				if (t === Ja || t === Xa) throw t;
				var a = ji(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var uo = lo(!0), fo = lo(!1), po = !1;
	function mo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ho(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function go(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function _o(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, W & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Oi(e), Di(e, null, n), t;
		}
		return wi(e, r, t, n), Oi(e);
	}
	function vo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, vt(e, n);
		}
	}
	function yo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var bo = !1;
	function xo() {
		if (bo) {
			var e = za;
			if (e !== null) throw e;
		}
	}
	function So(e, t, n, r) {
		bo = !1;
		var i = e.updateQueue;
		po = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (K & f) === f : (r & f) === f) {
					f !== 0 && f === Ra && (bo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = D({}, d, f);
								break e;
							case 2: po = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), ud |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Co(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function wo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Co(n[e], t);
	}
	var To = be(null), Eo = be(0);
	function Do(e, t) {
		e = cd, Se(Eo, e), Se(To, t), cd = e | t.baseLanes;
	}
	function Oo() {
		Se(Eo, cd), Se(To, To.current);
	}
	function ko() {
		cd = Eo.current, xe(To), xe(Eo);
	}
	var Ao = be(null), jo = null;
	function Mo(e) {
		var t = e.alternate;
		Se(Lo, Lo.current & 1), Se(Ao, e), jo === null && (t === null || To.current !== null || t.memoizedState !== null) && (jo = e);
	}
	function No(e) {
		Se(Lo, Lo.current), Se(Ao, e), jo === null && (jo = e);
	}
	function Po(e) {
		e.tag === 22 ? (Se(Lo, Lo.current), Se(Ao, e), jo === null && (jo = e)) : Fo();
	}
	function Fo() {
		Se(Lo, Lo.current), Se(Ao, Ao.current);
	}
	function Io(e) {
		xe(Ao), jo === e && (jo = null), xe(Lo);
	}
	var Lo = be(0);
	function Ro(e, t) {
		Se(Ao, Ao.current), Se(Lo, t);
	}
	function zo(e) {
		xe(Lo), xe(Ao), jo === e && (jo = null);
	}
	function Bo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || um(n) || dm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Vo = 0, H = null, Ho = null, Uo = null, Wo = !1, Go = !1, Ko = !1, qo = 0, Jo = 0, Yo = null, Xo = 0;
	function Zo() {
		throw Error(i(321));
	}
	function Qo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Br(e[n], t[n])) return !1;
		return !0;
	}
	function $o(e, t, n, r, i, a) {
		return Vo = a, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, P.H = e === null || e.memoizedState === null ? gc : _c, Ko = !1, a = n(r, i), Ko = !1, Go && (a = ts(t, n, r, i)), es(e), a;
	}
	function es(e) {
		P.H = hc;
		var t = Ho !== null && Ho.next !== null;
		if (Vo = 0, Uo = Ho = H = null, Wo = !1, Jo = 0, Yo = null, t) throw Error(i(300));
		e === null || Pc || (e = e.dependencies, e !== null && Sa(e) && (Pc = !0));
	}
	function ts(e, t, n, r) {
		H = e;
		var a = 0;
		do {
			if (Go && (Yo = null), Jo = 0, Go = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Uo = Ho = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			P.H = vc, o = t(n, r);
		} while (Go);
		return o;
	}
	function ns() {
		var e = P.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ls(t) : t, e = e.useState()[0], (Ho === null ? null : Ho.memoizedState) !== e && (H.flags |= 1024), t;
	}
	function rs() {
		var e = qo !== 0;
		return qo = 0, e;
	}
	function is(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function as(e) {
		if (Wo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Wo = !1;
		}
		Vo = 0, Uo = Ho = H = null, Go = !1, Jo = qo = 0, Yo = null;
	}
	function os() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Uo === null ? H.memoizedState = Uo = e : Uo = Uo.next = e, Uo;
	}
	function ss() {
		if (Ho === null) {
			var e = H.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Ho.next;
		var t = Uo === null ? H.memoizedState : Uo.next;
		if (t !== null) Uo = t, Ho = e;
		else {
			if (e === null) throw H.alternate === null ? Error(i(467)) : Error(i(310));
			Ho = e, e = {
				memoizedState: Ho.memoizedState,
				baseState: Ho.baseState,
				baseQueue: Ho.baseQueue,
				queue: Ho.queue,
				next: null
			}, Uo === null ? H.memoizedState = Uo = e : Uo = Uo.next = e;
		}
		return Uo;
	}
	function cs() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ls(e) {
		var t = Jo;
		return Jo += 1, Yo === null && (Yo = []), e = $a(Yo, e, t), t = H, (Uo === null ? t.memoizedState : Uo.next) === null && (t = t.alternate, P.H = t === null || t.memoizedState === null ? gc : _c), e;
	}
	function us(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ls(e);
			if (e.$$typeof === de) return;
			if (e.$$typeof === M) return wa(e);
		}
		throw Error(i(438, String(e)));
	}
	function ds(e) {
		var t = null, n = H.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = H.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = cs(), H.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = le;
		return t.index++, n;
	}
	function fs(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ps(e) {
		return ms(ss(), Ho, e);
	}
	function ms(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Vo & f) === f : (K & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ra && (d = !0);
					else if ((Vo & p) === p) {
						u = u.next, p === Ra && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, H.lanes |= p, ud |= p;
					f = u.action, Ko && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, H.lanes |= f, ud |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Br(o, e.memoizedState) && (Pc = !0, d && (n = za, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function hs(e) {
		var t = ss(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Br(o, t.memoizedState) || (Pc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function gs(e, t, n) {
		var r = H, a = ss(), o = V;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Br((Ho || a).memoizedState, n);
		if (s && (a.memoizedState = n, Pc = !0), a = a.queue, Vs(ys.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Uo !== null && !!(Uo.memoizedState.tag & 1), Is(e ? 9 : 8, { destroy: void 0 }, vs.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, nd === null) throw Error(i(349));
			o || Vo & 127 || _s(r, t, n);
		}
		return n;
	}
	function _s(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = H.updateQueue, t === null ? (t = cs(), H.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function vs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, bs(t) && xs(e);
	}
	function ys(e, t, n) {
		return n(function() {
			bs(t) && xs(e);
		});
	}
	function bs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Br(e, n);
		} catch {
			return !0;
		}
	}
	function xs(e) {
		var t = Ei(e, 2);
		t !== null && Ld(t, e, 2);
	}
	function Ss(e) {
		var t = os();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Ko) {
				et(!0);
				try {
					n();
				} finally {
					et(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: fs,
			lastRenderedState: e
		}, t;
	}
	function Cs(e, t, n, r) {
		return e.baseState = n, ms(e, Ho, typeof r == "function" ? r : fs);
	}
	function ws(e, t, n, r, a) {
		if (fc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			P.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Ts(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Ts(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = P.T, o = {};
			o.types = a === null ? null : a.types, P.T = o;
			try {
				var s = n(i, r), c = P.S;
				c !== null && c(o, s), Es(e, t, s);
			} catch (n) {
				Os(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), P.T = a;
			}
		} else try {
			a = n(i, r), Es(e, t, a);
		} catch (n) {
			Os(e, t, n);
		}
	}
	function Es(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Ds(e, t, n);
		}, function(n) {
			return Os(e, t, n);
		}) : Ds(e, t, n);
	}
	function Ds(e, t, n) {
		t.status = "fulfilled", t.value = n, ks(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ts(e, n)));
	}
	function Os(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, ks(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function ks(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function As(e, t) {
		return t;
	}
	function js(e, t) {
		if (V) {
			var n = nd.formState;
			if (n !== null) {
				e: {
					var r = H;
					if (V) {
						if (ra) {
							t: {
								for (var i = ra, a = aa; i.nodeType !== 8;) if (!a || (i = pm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ra = pm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						sa(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = os(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: As,
			lastRenderedState: t
		}, n.queue = r, n = lc.bind(null, H, r), r.dispatch = n, r = Ss(!1), a = dc.bind(null, H, !1, r.queue), r = os(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ws.bind(null, H, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ms(e) {
		return Ns(ss(), Ho, e);
	}
	function Ns(e, t, n) {
		if (t = ms(e, t, As)[0], e = ps(fs)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ls(t);
		} catch (e) {
			throw e === Ja ? Xa : e;
		}
		else r = t;
		t = ss();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (H.flags |= 2048, Is(9, { destroy: void 0 }, Ps.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ps(e, t) {
		e.action = t;
	}
	function Fs(e) {
		var t = ss(), n = Ho;
		if (n !== null) return Ns(t, n, e);
		ss(), t = t.memoizedState, n = ss();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Is(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = H.updateQueue, t === null && (t = cs(), H.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Ls() {
		return ss().memoizedState;
	}
	function Rs(e, t, n, r) {
		var i = os();
		H.flags |= e, i.memoizedState = Is(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function zs(e, t, n, r) {
		var i = ss();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Ho !== null && r !== null && Qo(r, Ho.memoizedState.deps) ? i.memoizedState = Is(t, a, n, r) : (H.flags |= e, i.memoizedState = Is(1 | t, a, n, r));
	}
	function Bs(e, t) {
		Rs(8390656, 8, e, t);
	}
	function Vs(e, t) {
		zs(2048, 8, e, t);
	}
	function Hs(e) {
		H.flags |= 4;
		var t = H.updateQueue;
		if (t === null) t = cs(), H.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Us(e) {
		var t = ss().memoizedState;
		return Hs({
			ref: t,
			nextImpl: e
		}), function() {
			if (W & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Ws(e, t) {
		return zs(4, 2, e, t);
	}
	function Gs(e, t) {
		return zs(4, 4, e, t);
	}
	function Ks(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function qs(e, t, n) {
		n = n == null ? null : n.concat([e]), zs(4, 4, Ks.bind(null, t, e), n);
	}
	function Js() {}
	function Ys(e, t) {
		var n = ss();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Qo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Xs(e, t) {
		var n = ss();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Qo(t, r[1])) return r[0];
		if (r = e(), Ko) {
			et(!0);
			try {
				e();
			} finally {
				et(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Zs(e, t, n) {
		return n === void 0 || Vo & 0x40000000 && !(K & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Fd(), H.lanes |= e, ud |= e, n);
	}
	function Qs(e, t, n, r) {
		return Br(n, t) ? n : To.current === null ? !(Vo & 106) || Vo & 0x40000000 && !(K & 261930) ? (Pc = !0, e.memoizedState = n) : (e = Fd(), H.lanes |= e, ud |= e, t) : (e = Zs(e, n, r), Br(e, t) || (Pc = !0), e);
	}
	function $s(e, t, n, r, i) {
		var a = F.p;
		F.p = a !== 0 && 8 > a ? a : 8;
		var o = P.T, s = {};
		s.types = o === null ? null : o.types, P.T = s, dc(e, !1, t, n);
		try {
			var c = i(), l = P.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? uc(e, t, Ha(c, r), Pd(e)) : uc(e, t, r, Pd(e));
		} catch (n) {
			uc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Pd());
		} finally {
			F.p = a, o !== null && s.types !== null && (o.types = s.types), P.T = o;
		}
	}
	function ec() {}
	function tc(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		$s(e, nc(e).queue, t, _e, n === null ? ec : function() {
			return rc(e), n(r);
		});
	}
	function nc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: _e,
			baseState: _e,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: fs,
				lastRenderedState: _e
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: fs,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function rc(e) {
		var t = nc(e);
		t.next === null && (t = e.alternate.memoizedState), uc(e, t.next.queue, {}, Pd());
	}
	function ic() {
		return wa(ch);
	}
	function ac() {
		return ss().memoizedState;
	}
	function oc() {
		return ss().memoizedState;
	}
	function sc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Pd();
					e = go(n);
					var r = _o(t, e, n);
					r !== null && (Ld(r, t, n), vo(r, t, n)), t = { cache: ja() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function cc(e, t, n) {
		var r = Pd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, fc(e) ? pc(t, n) : (n = Ti(e, t, n, r), n !== null && (Ld(n, e, r), mc(n, t, r)));
	}
	function lc(e, t, n) {
		uc(e, t, n, Pd());
	}
	function uc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (fc(e)) pc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Br(s, o)) return wi(e, t, i, 0), nd === null && Ci(), !1;
			} catch {}
			if (n = Ti(e, t, i, r), n !== null) return Ld(n, e, r), mc(n, t, r), !0;
		}
		return !1;
	}
	function dc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Lf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, fc(e)) {
			if (t) throw Error(i(479));
		} else t = Ti(e, n, r, 2), t !== null && Ld(t, e, 2);
	}
	function fc(e) {
		var t = e.alternate;
		return e === H || t !== null && t === H;
	}
	function pc(e, t) {
		Go = Wo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function mc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, vt(e, n);
		}
	}
	var hc = {
		readContext: wa,
		use: us,
		useCallback: Zo,
		useContext: Zo,
		useEffect: Zo,
		useImperativeHandle: Zo,
		useLayoutEffect: Zo,
		useInsertionEffect: Zo,
		useMemo: Zo,
		useReducer: Zo,
		useRef: Zo,
		useState: Zo,
		useDebugValue: Zo,
		useDeferredValue: Zo,
		useTransition: Zo,
		useSyncExternalStore: Zo,
		useId: Zo,
		useHostTransitionStatus: Zo,
		useFormState: Zo,
		useActionState: Zo,
		useOptimistic: Zo,
		useMemoCache: Zo,
		useCacheRefresh: Zo,
		useEffectEvent: Zo
	}, gc = {
		readContext: wa,
		use: us,
		useCallback: function(e, t) {
			return os().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: wa,
		useEffect: Bs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Rs(4194308, 4, Ks.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Rs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Rs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = os();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ko) {
				et(!0);
				try {
					e();
				} finally {
					et(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = os();
			if (n !== void 0) {
				var i = n(t);
				if (Ko) {
					et(!0);
					try {
						n(t);
					} finally {
						et(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = cc.bind(null, H, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = os();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ss(e);
			var t = e.queue, n = lc.bind(null, H, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Js,
		useDeferredValue: function(e, t) {
			return Zs(os(), e, t);
		},
		useTransition: function() {
			var e = Ss(!1);
			return e = $s.bind(null, H, e.queue, !0, !1), os().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = H, a = os();
			if (V) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), nd === null) throw Error(i(349));
				K & 127 || _s(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Bs(ys.bind(null, r, o, e), [e]), r.flags |= 2048, Is(9, { destroy: void 0 }, vs.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = os(), t = nd.identifierPrefix;
			if (V) {
				var n = Xi, r = Yi;
				n = (r & ~(1 << 32 - tt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = qo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Xo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: ic,
		useFormState: js,
		useActionState: js,
		useOptimistic: function(e) {
			var t = os();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = dc.bind(null, H, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: ds,
		useCacheRefresh: function() {
			return os().memoizedState = sc.bind(null, H);
		},
		useEffectEvent: function(e) {
			var t = os(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (W & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, _c = {
		readContext: wa,
		use: us,
		useCallback: Ys,
		useContext: wa,
		useEffect: Vs,
		useImperativeHandle: qs,
		useInsertionEffect: Ws,
		useLayoutEffect: Gs,
		useMemo: Xs,
		useReducer: ps,
		useRef: Ls,
		useState: function() {
			return ps(fs);
		},
		useDebugValue: Js,
		useDeferredValue: function(e, t) {
			return Qs(ss(), Ho.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ps(fs)[0], t = ss().memoizedState;
			return [typeof e == "boolean" ? e : ls(e), t];
		},
		useSyncExternalStore: gs,
		useId: ac,
		useHostTransitionStatus: ic,
		useFormState: Ms,
		useActionState: Ms,
		useOptimistic: function(e, t) {
			return Cs(ss(), Ho, e, t);
		},
		useMemoCache: ds,
		useCacheRefresh: oc,
		useEffectEvent: Us
	}, vc = {
		readContext: wa,
		use: us,
		useCallback: Ys,
		useContext: wa,
		useEffect: Vs,
		useImperativeHandle: qs,
		useInsertionEffect: Ws,
		useLayoutEffect: Gs,
		useMemo: Xs,
		useReducer: hs,
		useRef: Ls,
		useState: function() {
			return hs(fs);
		},
		useDebugValue: Js,
		useDeferredValue: function(e, t) {
			var n = ss();
			return Ho === null ? Zs(n, e, t) : Qs(n, Ho.memoizedState, e, t);
		},
		useTransition: function() {
			var e = hs(fs)[0], t = ss().memoizedState;
			return [typeof e == "boolean" ? e : ls(e), t];
		},
		useSyncExternalStore: gs,
		useId: ac,
		useHostTransitionStatus: ic,
		useFormState: Fs,
		useActionState: Fs,
		useOptimistic: function(e, t) {
			var n = ss();
			return Ho === null ? (n.baseState = e, [e, n.queue.dispatch]) : Cs(n, Ho, e, t);
		},
		useMemoCache: ds,
		useCacheRefresh: oc,
		useEffectEvent: Us
	};
	function yc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var bc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Pd(), i = go(r);
			i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Ld(t, e, r), vo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Pd(), i = go(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Ld(t, e, r), vo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Pd(), r = go(n);
			r.tag = 2, t != null && (r.callback = t), t = _o(e, r, n), t !== null && (Ld(t, e, n), vo(t, e, n));
		}
	};
	function xc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Vr(n, r) || !Vr(i, a) : !0;
	}
	function Sc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && bc.enqueueReplaceState(t, t.state, null);
	}
	function Cc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = D({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function wc(e) {
		yi(e);
	}
	function Tc(e) {
		console.error(e);
	}
	function Ec(e) {
		yi(e);
	}
	function Dc(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Oc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function kc(e, t, n) {
		return n = go(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Dc(e, t);
		}, n;
	}
	function Ac(e) {
		return e = go(e), e.tag = 3, e;
	}
	function jc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Oc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Oc(t, n, r), typeof i != "function" && (Sd === null ? Sd = /* @__PURE__ */ new Set([this]) : Sd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Mc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && xa(t, n, a, !0), n = Ao.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return jo === null ? Jd() : n.alternate === null && ld === 0 && (ld = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Za ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), _f(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Za ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), _f(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return _f(e, r, a), Jd(), !1;
		}
		if (V) return t = Ao.current, t === null ? (r !== oa && (t = Error(i(423), { cause: r }), pa(Vi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Vi(r, n), a = kc(e.stateNode, r, a), yo(e, a), ld !== 4 && (ld = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== oa && (e = Error(i(422), { cause: r }), pa(Vi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Vi(o, n), hd === null ? hd = [o] : hd.push(o), ld !== 4 && (ld = 2), t === null) return !0;
		r = Vi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = kc(n.stateNode, r, e), yo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Sd === null || !Sd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Ac(a), jc(a, e, n, r), yo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Nc = Error(i(461)), Pc = !1;
	function Fc(e, t, n, r) {
		t.child = e === null ? fo(t, null, n, r) : uo(t, e.child, n, r);
	}
	function Ic(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Ca(t), r = $o(e, t, n, o, a, i), s = rs(), e !== null && !Pc ? (is(e, t, i), ul(e, t, i)) : (V && s && $i(t), t.flags |= 1, Fc(e, t, r, i), t.child);
	}
	function Lc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Mi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Rc(e, t, a, r, i)) : (e = Fi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !dl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Vr : n, n(o, r) && e.ref === t.ref) return ul(e, t, i);
		}
		return t.flags |= 1, e = Ni(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Rc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Vr(a, r) && e.ref === t.ref) {
				if (Pc = !1, t.pendingProps = r = a, dl(e, i)) e.flags & 131072 && (Pc = !0);
				else return t.lanes = e.lanes, ul(e, t, i);
			}
		}
		return Kc(e, t, n, r, i);
	}
	function zc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Vc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ka(t, a === null ? null : a.cachePool), a === null ? Oo() : Do(t, a), Po(t);
			else return r = t.lanes = 536870912, Vc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ka(t, null), Oo(), Fo()) : (Ka(t, a.cachePool), Do(t, a), Fo(), t.memoizedState = null);
		return Fc(e, t, i, n), t.child;
	}
	function Bc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Vc(e, t, n, r, i) {
		var a = Ga();
		return a = a === null ? null : {
			parent: Aa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ka(t, null), Oo(), Po(t), e !== null && xa(e, t, r, !0), t.childLanes = i, null;
	}
	function Hc(e, t) {
		return t = tl({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Uc(e, t, n) {
		return uo(t, e.child, null, n), e = Hc(t, t.pendingProps), e.flags |= 2, Io(t), t.memoizedState = null, e;
	}
	function Wc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (V) {
				if (r.mode === "hidden") return e = Hc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Bc(null, e);
				if (No(t), (e = ra) ? (e = lm(e, aa), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ji === null ? null : {
						id: Yi,
						overflow: Xi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ri(e), n.return = t, t.child = n, na = t, ra = null)) : e = null, e === null) throw sa(t);
				return t.lanes = 536870912, null;
			}
			return Hc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (No(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Uc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Pc || xa(e, t, n, !1), a = (n & e.childLanes) !== 0, Pc || a) {
				if (To.current === null) {
					if (r = nd, r !== null && (s = yt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Ei(e, s), Ld(r, e, s), Nc;
					Jd();
				}
				t = Uc(e, t, n);
			} else e = o.treeContext, ra = pm(s.nextSibling), na = t, V = !0, ia = null, aa = !1, e !== null && ta(t, e), t = Hc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Ni(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Gc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Kc(e, t, n, r, i) {
		return Ca(t), n = $o(e, t, n, r, void 0, i), r = rs(), e !== null && !Pc ? (is(e, t, i), ul(e, t, i)) : (V && r && $i(t), t.flags |= 1, Fc(e, t, n, i), t.child);
	}
	function qc(e, t, n, r, i, a) {
		return Ca(t), t.updateQueue = null, n = ts(t, r, n, i), es(e), r = rs(), e !== null && !Pc ? (is(e, t, a), ul(e, t, a)) : (V && r && $i(t), t.flags |= 1, Fc(e, t, n, a), t.child);
	}
	function Jc(e, t, n, r, i) {
		if (Ca(t), t.stateNode === null) {
			var a = ki, o = n.contextType;
			typeof o == "object" && o && (a = wa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = bc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, mo(t), o = n.contextType, a.context = typeof o == "object" && o ? wa(o) : ki, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (yc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && bc.enqueueReplaceState(a, a.state, null), So(t, r, a, i), xo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Cc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ki, typeof u == "object" && u && (o = wa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Sc(t, a, r, o), po = !1;
			var f = t.memoizedState;
			a.state = f, So(t, r, a, i), xo(), l = t.memoizedState, s || f !== l || po ? (typeof d == "function" && (yc(t, n, d, r), l = t.memoizedState), (c = po || xc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ho(e, t), o = t.memoizedProps, u = Cc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ki, typeof l == "object" && l && (c = wa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Sc(t, a, r, c), po = !1, f = t.memoizedState, a.state = f, So(t, r, a, i), xo();
			var p = t.memoizedState;
			o !== d || f !== p || po || e !== null && e.dependencies !== null && Sa(e.dependencies) ? (typeof s == "function" && (yc(t, n, s, r), p = t.memoizedState), (u = po || xc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Sa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Gc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = uo(t, e.child, null, i), t.child = uo(t, null, n, i)) : Fc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ul(e, t, i), e;
	}
	function Yc(e, t, n, r) {
		return da(), t.flags |= 256, Fc(e, t, n, r), t.child;
	}
	var Xc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Zc(e) {
		return {
			baseLanes: e,
			cachePool: qa()
		};
	}
	function Qc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= pd), e;
	}
	function $c(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Lo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (V) {
				if (i ? Mo(t) : Fo(), (e = ra) ? (e = lm(e, aa), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ji === null ? null : {
						id: Yi,
						overflow: Xi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ri(e), n.return = t, t.child = n, na = t, ra = null)) : e = null, e === null) throw sa(t);
				return t.lanes = dm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Fo(), i = t.mode, a = tl({
				mode: "hidden",
				children: a
			}, i), r = Ii(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Zc(n), r.childLanes = Qc(e, o, n), t.memoizedState = Xc, Bc(null, r)) : (Mo(t), el(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return rl(e, t, a, o, r, c, s, n);
		}
		return i ? (Fo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Ni(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Ii(i, a, n, null), i.flags |= 2) : i = Ni(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Bc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Zc(n) : (a = i.cachePool, a === null ? a = qa() : (s = Aa._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Qc(e, o, n), t.memoizedState = Xc, Bc(e.child, r)) : (Mo(t), n = e.child, e = n.sibling, n = Ni(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function el(e, t) {
		return t = tl({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function tl(e, t) {
		return e = ji(22, e, null, t), e.lanes = 0, e;
	}
	function nl(e, t, n) {
		return uo(t, e.child, null, n), e = el(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function rl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Mo(t), t.flags &= -257, nl(e, t, c)) : t.memoizedState === null ? (Fo(), o = a.fallback, s = t.mode, a = tl({
			mode: "visible",
			children: a.children
		}, s), o = Ii(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, uo(t, e.child, null, c), a = t.child, a.memoizedState = Zc(c), a.childLanes = Qc(e, r, c), t.memoizedState = Xc, Bc(null, a)) : (Fo(), t.child = e.child, t.flags |= 128, null);
		if (Mo(t), dm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, pa({
				value: a,
				source: null,
				stack: null
			})), nl(e, t, c);
		}
		if (Pc || xa(e, t, c, !1), r = (c & e.childLanes) !== 0, Pc || r) {
			if (To.current !== null) return nl(e, t, c);
			if (r = nd, r !== null && (a = yt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Ei(e, a), Ld(r, e, a), Nc;
			return um(o) || Jd(), nl(e, t, c);
		}
		return um(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, ra = pm(o.nextSibling), na = t, V = !0, ia = null, aa = !1, e !== null && ta(t, e), t = el(t, a.children), t.flags |= 0x8001000, t);
	}
	function il(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ya(e.return, t, n);
	}
	function al(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Bo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function ol(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function sl(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function cl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Lo.current;
		if (t.flags & 128) return Ro(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Ro(t, o), i === "backwards" && e !== null ? (sl(e), Fc(e, t, r, n), sl(e)) : Fc(e, t, r, n), r = V ? Gi : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && il(e, n, t);
			else if (e.tag === 19) il(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = al(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, sl(t)), ol(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Bo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				ol(t, !0, n, null, a, r);
				break;
			case "together":
				ol(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = al(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ol(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function ll(e, t, n) {
		var r = t.pendingProps;
		return _a(t, t.type, r.value), Fc(e, t, r.children, n), t.child;
	}
	function ul(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), ud |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (xa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Ni(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ni(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function dl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Sa(e)));
	}
	function fl(e, t, n) {
		switch (t.tag) {
			case 3:
				De(t, t.stateNode.containerInfo), _a(t, Aa, e.memoizedState.cache), da();
				break;
			case 27:
			case 5:
				ke(t);
				break;
			case 4:
				De(t, t.stateNode.containerInfo);
				break;
			case 10:
				_a(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, No(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Mo(t), t.flags |= 128, null;
					r = xa(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? $c(e, t, n) : (Mo(t), e = ul(e, t, n), e === null ? null : e.sibling);
				}
				Mo(t);
				break;
			case 19:
				if (t.flags & 128) return cl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (xa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return cl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ro(t, Lo.current), r) break;
				return null;
			case 22: return t.lanes = 0, zc(e, t, n, t.pendingProps);
			case 24: _a(t, Aa, e.memoizedState.cache);
		}
		return ul(e, t, n);
	}
	function pl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Pc = !0;
			else {
				if (!dl(e, n) && !(t.flags & 128)) return Pc = !1, fl(e, t, n);
				Pc = !!(e.flags & 131072);
			}
		} else Pc = !1, V && t.flags & 1048576 && Qi(t, Gi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = eo(t.elementType), t.type = e, typeof e == "function") Mi(e) ? (r = Cc(e, r), t.tag = 1, t = Jc(null, t, e, r, n)) : (t.tag = 0, t = Kc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === N) {
								t.tag = 11, t = Ic(null, t, e, r, n);
								break e;
							}
							if (a === ae) {
								t.tag = 14, t = Lc(null, t, e, r, n);
								break e;
							}
							if (a === M) {
								t.tag = 10, t.type = e, t = ll(null, t, n);
								break e;
							}
						}
						throw t = he(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Kc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Cc(r, t.pendingProps), Jc(e, t, r, a, n);
			case 3:
				e: {
					if (De(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, ho(e, t), So(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, _a(t, Aa, r), r !== o.cache && ba(t, [Aa], n, !0), xo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Yc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Vi(Error(i(424)), t), pa(a), t = Yc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, ra = pm(e.firstChild), na = t, V = !0, ia = null, aa = !0, n = fo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (da(), r === a) {
							t = ul(e, t, n);
							break e;
						}
						Fc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Gc(e, t), e === null ? (n = Lm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : V || (t.stateNode = gp(t.type, t.pendingProps, Te.current, t)) : t.memoizedState = Lm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ke(t), e === null && V && (r = t.stateNode = ym(t.type, t.pendingProps, Te.current), na = t, aa = !0, a = ra, Ep(t.type) ? (mm = a, ra = pm(r.firstChild)) : ra = a), Fc(e, t, t.pendingProps.children, n), Gc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && V && ((a = r = ra) && (r = sm(r, t.type, t.pendingProps, aa), r === null ? a = !1 : (t.stateNode = r, na = t, ra = pm(r.firstChild), aa = !1, a = !0)), a || sa(t)), ke(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, _p(a, o) ? r = null : s !== null && _p(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = $o(e, t, ns, null, null, n), ch._currentValue = a), Gc(e, t), Fc(e, t, r, n), t.child;
			case 6: return e === null && V && ((e = n = ra) && (n = cm(n, t.pendingProps, aa), n === null ? e = !1 : (t.stateNode = n, na = t, ra = null, e = !0)), e || sa(t)), null;
			case 13: return $c(e, t, n);
			case 4: return De(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = uo(t, null, r, n) : Fc(e, t, r, n), t.child;
			case 11: return Ic(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Gc(e, t), Fc(e, t, r, n), t.child;
			case 8:
			case 12: return Fc(e, t, t.pendingProps.children, n), t.child;
			case 10: return ll(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Ca(t), a = wa(a), r = r(a), t.flags |= 1, Fc(e, t, r, n), t.child;
			case 14: return Lc(e, t, t.type, t.pendingProps, n);
			case 15: return Rc(e, t, t.type, t.pendingProps, n);
			case 19: return cl(e, t, n);
			case 31: return Wc(e, t, n);
			case 22: return zc(e, t, n, t.pendingProps);
			case 24: return Ca(t), r = wa(Aa), e === null ? (a = Ga(), a === null && (a = nd, o = ja(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, mo(t), _a(t, Aa, a)) : ((e.lanes & n) !== 0 && (ho(e, t), So(t, null, null, n), xo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, _a(t, Aa, r), r !== a.cache && ba(t, [Aa], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), _a(t, Aa, r))), Fc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : V && $i(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Gc(e, t), Fc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function ml(e) {
		e.flags |= 4;
	}
	function hl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Zm(t, r) : Zm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Gd()) e.flags |= 8192;
				else throw to = Za, Ya;
			}
		} else e.flags &= -16777217;
	}
	function gl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Qm(t)) {
			if (Gd()) e.flags |= 8192;
			else throw to = Za, Ya;
		}
	}
	function _l(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : pt(), e.lanes |= t, md |= t);
	}
	function vl(e, t) {
		if (!V) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function yl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function bl(e, t, n) {
		var r = t.pendingProps;
		switch (ea(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return yl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), va(Aa), Oe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ua(t) ? ml(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, fa())), yl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (ml(t), o === null ? (yl(t), hl(t, a, null, r, n)) : (yl(t), gl(t, o))) : o ? o === e.memoizedState ? (yl(t), t.flags &= -16777217) : (ml(t), yl(t), gl(t, o)) : (e = e.memoizedProps, e !== r && ml(t), yl(t), hl(t, a, e, r, n)), null;
			case 27:
				if (Ae(t), n = Te.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && ml(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return yl(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ce.current, ua(t) ? ca(t, e) : (e = ym(a, r, n), t.stateNode = e, ml(t));
				}
				return yl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Ae(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && ml(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return yl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Ce.current, ua(t)) ca(t, o);
					else {
						var s = pp(Te.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[wt] = t, o[Tt] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, op(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && ml(t);
					}
				}
				return yl(t), t.subtreeFlags &= -33554433, hl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && ml(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Te.current, ua(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = na, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[wt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || rp(e.nodeValue, n)), e || sa(t, !0);
					} else e = pp(e).createTextNode(r), e[wt] = t, t.stateNode = e;
				}
				return yl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ua(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[wt] = t;
						} else da(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						yl(t), e = !1;
					} else n = fa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return yl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ua(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[wt] = t;
						} else da(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						yl(t), a = !1;
					} else a = fa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
				}
				return Io(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), _l(t, t.updateQueue), yl(t), null);
			case 4: return Oe(), e === null && qf(t.stateNode.containerInfo), t.flags |= 67108864, yl(t), null;
			case 10: return va(t.type), yl(t), null;
			case 19:
				if (zo(t), r = t.memoizedState, r === null) return yl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) vl(r, !1);
					else {
						if (ld !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Bo(e), o !== null) {
								for (t.flags |= 128, vl(r, !1), e = o.updateQueue, t.updateQueue = e, _l(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Pi(n, e), n = n.sibling;
								return Ro(t, Lo.current & 1 | 2), V && Zi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ue() > bd && (t.flags |= 128, a = !0, vl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Bo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, _l(t, e), vl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !V) return yl(t), null;
						} else 2 * Ue() - r.renderingStartTime > bd && n !== 536870912 && (t.flags |= 128, a = !0, vl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ue(), e.sibling = null, o = Lo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || V ? Ro(t, o) : (n = o, Se(Ao, t), Se(Lo, n), jo === null && (jo = t)), V && Zi(t, r.treeForkCount), e;
				}
				return yl(t), null;
			case 22:
			case 23: return Io(t), ko(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (yl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : yl(t), n = t.updateQueue, n !== null && _l(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && xe(Wa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), va(Aa), yl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, yl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function xl(e, t) {
		switch (ea(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return va(Aa), Oe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ae(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Io(t), t.alternate === null) throw Error(i(340));
					da();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Io(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					da();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return zo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Oe(), null;
			case 10: return va(t.type), null;
			case 22:
			case 23: return Io(t), ko(), e !== null && xe(Wa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return va(Aa), null;
			default: return null;
		}
	}
	function Sl(e, t) {
		switch (ea(t), t.tag) {
			case 3:
				va(Aa), Oe();
				break;
			case 26:
			case 27:
			case 5:
				Ae(t);
				break;
			case 4:
				Oe();
				break;
			case 31:
				t.memoizedState !== null && Io(t);
				break;
			case 13:
				Io(t);
				break;
			case 19:
				zo(t);
				break;
			case 10:
				va(t.type);
				break;
			case 22:
			case 23:
				Io(t), ko(), e !== null && xe(Wa);
				break;
			case 24: va(Aa);
		}
	}
	function Cl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			gf(t, t.return, e);
		}
	}
	function wl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								gf(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			gf(t, t.return, e);
		}
	}
	function Tl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				wo(t, n);
			} catch (t) {
				gf(e, e.return, t);
			}
		}
	}
	function El(e, t, n) {
		n.props = Cc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			gf(e, t, n);
		}
	}
	function Dl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = gi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Rp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new zp(e);
							h(e.child, !1, nm, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			gf(e, t, n);
		}
	}
	function Ol(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				gf(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				gf(e, t, n);
			}
			else n.current = null;
		}
	}
	function kl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) im(e.stateNode, t[n]);
	}
	function Al(e) {
		for (var t = e.return; t !== null && (Nl(t) && im(e.stateNode, t.stateNode), !Ml(t));) t = t.return;
	}
	function jl(e) {
		for (var t = e.return; t !== null && (Nl(t) && am(e.stateNode, t.stateNode), !Ml(t));) t = t.return;
	}
	function Ml(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Nl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Pl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			gf(e, e.return, t);
		}
	}
	function Fl(e, t, n) {
		try {
			var r = e.stateNode;
			cp(r, e.type, n, t), r[Tt] = t;
		} catch (t) {
			gf(e, e.return, t);
		}
	}
	function Il(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ep(e.type) || e.tag === 4;
	}
	function Ll(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Il(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Ep(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Rl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = yn)), kl(e, r), R = !0;
		else if (i !== 4 && (i === 27 && (kl(e, r), r = null, Ep(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Rl(e, t, n, r), e = e.sibling; e !== null;) Rl(e, t, n, r), e = e.sibling;
	}
	function zl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), kl(e, r), R = !0;
		else if (i !== 4 && (i === 27 && (kl(e, r), r = null, Ep(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (zl(e, t, n, r), e = e.sibling; e !== null;) zl(e, t, n, r), e = e.sibling;
	}
	function Bl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			op(t, r, n), t[wt] = e, t[Tt] = n;
		} catch (t) {
			gf(e, e.return, t);
		}
	}
	var Vl = !1, Hl = null;
	function Ul(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Vl = !0);
	}
	var Wl = null;
	function Gl() {
		var e = Wl;
		return Wl = null, e;
	}
	var Kl = 0;
	function ql(e, t, n, r, i) {
		return Kl = 0, Jl(e.child, t, n, r, i);
	}
	function Jl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Mp(o);
					r.push(s), s.view && (a = !0);
				} else a || Mp(o).view && (a = !0);
				Vl = !0, kp(o, Kl === 0 ? t : t + "_" + Kl, n), Kl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Jl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Yl(e, t) {
		for (; e !== null;) e.tag === 5 ? Ap(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Yl(e.child, t), e = e.sibling;
	}
	function Xl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Xl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = vi(t.default, t.share), t !== "none" && (ql(e, n, t, null, !1) || Yl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Zl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = gi(r, n), a = vi(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Xl(e) : ql(e, i, a, null, !1) ? (Xl(e), n.paired || t || Id(e, r.onEnter)) : Yl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Zl(e, t), e = e.sibling;
		else Xl(e);
	}
	function Ql(e) {
		if (Hl !== null && Hl.size !== 0) {
			var t = Hl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = vi(n.default, n.share);
								if (a !== "none" && (ql(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Id(e, n.onShare)) : Yl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Ql(e);
				}
				e = e.sibling;
			}
		}
	}
	function $l(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = gi(t, e.stateNode), r = Hl === null ? void 0 : Hl.get(n), i = vi(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (ql(e, n, i, null, !1) ? r === void 0 ? Id(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Hl.delete(n), Id(e, t.onShare)) : Yl(e.child, !1)), Hl !== null && Ql(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) $l(e), e = e.sibling;
		else Hl !== null && Ql(e);
	}
	function eu(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = gi(t, e.stateNode);
				t = vi(t.default, t.update), e.flags &= -5, t !== "none" && ql(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && eu(e);
			e = e.sibling;
		}
	}
	function tu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Yl(e.child, !1));
				}
				tu(e);
			}
			e = e.sibling;
		}
	}
	function nu(e) {
		if (e.tag === 30) e.stateNode.paired = null, Yl(e.child, !1), tu(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) nu(e), e = e.sibling;
		else tu(e);
	}
	function ru(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Yl(e.child, !1) : e.subtreeFlags & 33554432 && ru(e), e = e.sibling;
	}
	function iu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Kl < a.length) {
					var l = a[Kl], u = Mp(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && kp(c, Kl === 0 ? n : n + "_" + Kl, i), s && e.flags & 4 || (Wl === null && (Wl = []), Wl.push(c, Kl === 0 ? r : r + "_" + Kl, t.memoizedProps)), Kl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : iu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function au(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = gi(n, r), a = vi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Np);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Kl = 0, i = iu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Id(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && au(e, t);
			e = e.sibling;
		}
	}
	var ou = !1, U = !1, su = !1, cu = !1, lu = typeof WeakSet == "function" ? WeakSet : Set, uu = null, du = !1, fu = !1, pu = !1, mu = !1;
	function hu(e, t, n) {
		if (e = e.containerInfo, dp = _h, e = Kr(e), qr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (fp = {
			focusedElem: e,
			selectionRange: r
		}, _h = !1, n = (n & 335544064) === n, uu = t, t = n ? 9270 : 1024; uu !== null;) {
			if (e = uu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && $l(r[a]);
			if (e.alternate === null && e.flags & 2) n && Ul(e), gu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && $l(r), gu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Ul(e), gu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, uu = r) : (n && eu(e), gu(n));
			}
		}
		Hl = null;
	}
	function gu(e) {
		for (; uu !== null;) {
			var t = uu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Cc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							gf(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) om(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								om(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = gi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = vi(a.default, a.update), a !== "none" && ql(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, uu = r;
				break;
			}
			uu = t.return;
		}
	}
	function _u(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Lu(e, n), r & 4 && Cl(5, n);
				break;
			case 1:
				if (Lu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						gf(n, n.return, e);
					}
					else {
						var i = Cc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							gf(n, n.return, e);
						}
					}
				}
				r & 64 && Tl(n), r & 512 && Dl(n, n.return);
				break;
			case 3:
				if (Lu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						wo(e, t);
					} catch (e) {
						gf(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Bl(n);
			case 26:
			case 5:
				Lu(e, n), t === null && r & 4 && Pl(n), r & 512 && Dl(n, n.return);
				break;
			case 12:
				Lu(e, n);
				break;
			case 31:
				Lu(e, n), r & 4 && Eu(e, n);
				break;
			case 13:
				Lu(e, n), r & 4 && Du(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = bf.bind(null, n), fm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || ou, !r) {
					var a = t !== null && t.memoizedState !== null || U;
					t = ou, i = U, ou = r, (U = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), zu(e, n, r)) : Lu(e, n), ou = t, U = i;
				}
				break;
			case 30:
				Lu(e, n), r & 512 && Dl(n, n.return);
				break;
			case 7: r & 512 && Dl(n, n.return);
			default: Lu(e, n);
		}
	}
	function vu(e, t) {
		for (e = e.child; e !== null;) yu(e, t), e = e.sibling;
	}
	function yu(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					gf(e, e.return, t);
				}
				bu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, R = !0;
				} catch (t) {
					gf(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? Op(s, !0) : Op(e.stateNode, !1);
				} catch (t) {
					gf(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && vu(e, t);
				break;
			default: vu(e, t);
		}
	}
	function bu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						yu(n, r);
						break e;
					case 22:
						n.memoizedState === null && bu(n, r);
						break e;
					default: bu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function xu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, xu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Nt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var Su = null, Cu = !1;
	function wu(e, t, n) {
		for (n = n.child; n !== null;) Tu(e, t, n), n = n.sibling;
	}
	function Tu(e, t, n) {
		if ($e && typeof $e.onCommitFiberUnmount == "function") try {
			$e.onCommitFiberUnmount(Qe, n);
		} catch {}
		switch (n.tag) {
			case 26:
				U || Ol(n, t), wu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !U && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				U || Ol(n, t), jl(n);
				var r = Su, i = Cu;
				Ep(n.type) && (Su = n.stateNode, Cu = !1), wu(e, t, n), bm(n.stateNode, n.type, n.memoizedProps), Su = r, Cu = i;
				break;
			case 5: U || Ol(n, t), jl(n);
			case 6:
				if (n.tag === 6 && jl(n), r = Su, i = Cu, Su = null, wu(e, t, n), Su = r, Cu = i, Su !== null) {
					if (Cu) try {
						(Su.nodeType === 9 ? Su.body : Su.nodeName === "HTML" ? Su.ownerDocument.body : Su).removeChild(n.stateNode), R = !0;
					} catch (e) {
						gf(n, t, e);
					}
					else try {
						Su.removeChild(n.stateNode), R = !0;
					} catch (e) {
						gf(n, t, e);
					}
				}
				break;
			case 18:
				Su !== null && (Cu ? (e = Su, Dp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Dp(Su, n.stateNode));
				break;
			case 4:
				r = Su, i = Cu, Su = n.stateNode.containerInfo, Cu = !0, wu(e, t, n), Su = r, Cu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				wl(2, n, t), U || wl(4, n, t), wu(e, t, n);
				break;
			case 1:
				U || (Ol(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && El(n, t, r)), wu(e, t, n);
				break;
			case 21:
				wu(e, t, n);
				break;
			case 22:
				U = (r = U) || n.memoizedState !== null, wu(e, t, n), U = r;
				break;
			case 30:
				Ol(n, t), wu(e, t, n);
				break;
			case 7:
				U || Ol(n, t), wu(e, t, n);
				break;
			default: wu(e, t, n);
		}
	}
	function Eu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				gf(t, t.return, e);
			}
		}
	}
	function Du(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			gf(t, t.return, e);
		}
	}
	function Ou(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new lu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new lu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function ku(e, t) {
		var n = Ou(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = xf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Au(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Ep(l.type)) {
							Su = l.stateNode, Cu = !1;
							break e;
						}
						break;
					case 5:
						Su = l.stateNode, Cu = !1;
						break e;
					case 3:
					case 4:
						Su = l.stateNode.containerInfo, Cu = !0;
						break e;
				}
				l = l.return;
			}
			if (Su === null) throw Error(i(160));
			Tu(s, c, o), Su = null, Cu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Mu(t, e, n), t = t.sibling;
	}
	var ju = null;
	function Mu(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				Au(t, e, n), Nu(e), a & 4 && (wl(3, e, e.return), Cl(3, e), wl(5, e, e.return));
				break;
			case 1:
				Au(t, e, n), Nu(e), a & 512 && (U || r === null || Ol(r, r.return)), a & 64 && ou && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = ju, Au(t, e, n), Nu(e), a & 512 && (U || r === null || Ol(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (ou) e.stateNode = gp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[jt] || r[wt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), op(r, t, n), r[wt] = e, Rt(r), t = r;
												break e;
											case "link":
												if (o = Jm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), op(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Jm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), op(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[wt] = e, Rt(r), t = r;
									}
									e.stateNode = t;
								}
							} else ou || Ym(o, e.type, e.stateNode);
						} else e.stateNode = Um(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Fl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || U || t.parentNode.removeChild(t)) : a.count--, n === null ? ou || Ym(o, e.type, e.stateNode) : Um(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Au(t, e, n), Nu(e), a & 512 && (U || r === null || Ol(r, r.return)), r !== null && a & 4 && Fl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = su, su = !1, Au(t, e, n), su = o, Nu(e), a & 512 && (U || r === null || Ol(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						dn(t, ""), R = !0;
					} catch (t) {
						gf(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Fl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (cu = !0);
				break;
			case 6:
				if (Au(t, e, n), Nu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, R = !0;
					} catch (t) {
						gf(e, e.return, t);
					}
				}
				break;
			case 3:
				if (R = !1, qm = null, o = ju, ju = wm(t.containerInfo), Au(t, e, n), ju = o, Nu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					gf(e, e.return, t);
				}
				cu && (cu = !1, Pu(e)), R = !1;
				break;
			case 4:
				a = su, su = ou, r = qt(), o = ju, ju = wm(e.stateNode.containerInfo), Au(t, e, n), Nu(e), ju = o, R && fu && (pu = !0), R = r, su = a;
				break;
			case 12:
				Au(t, e, n), Nu(e);
				break;
			case 31:
				Au(t, e, n), Nu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 13:
				Au(t, e, n), Nu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (vd = Ue()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = ou, l = U, u = su;
				ou = c || o, su = u || o, U = l || s, Au(t, e, n), U = l, su = u, ou = c, Nu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || ou || U || (t = s || U, n = ou, r = U, ou = o || ou, U = t, Ru(e, 2), ou = n, U = r), !o && su || vu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, ku(e, n))));
				break;
			case 19:
				Au(t, e, n), Nu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 30:
				a & 512 && (U || r === null || Ol(r, r.return)), a = qt(), o = fu, s = (n & 335544064) === n, c = e.memoizedProps, fu = s && vi(c.default, c.update) !== "none", Au(t, e, n), Nu(e), s && r !== null && R && (e.flags |= 4), fu = o, R = a;
				break;
			case 21: break;
			case 7: a & 512 && (U || r === null || Ol(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Au(t, e, n), Nu(e);
		}
	}
	function Nu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Il(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Nl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Ml(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						zl(e, Ll(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (dn(l, ""), n.flags &= -33), zl(e, Ll(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Rl(e, Ll(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				gf(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Pu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Pu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, _h = !0, t.reset(), _h = !1), e = e.sibling;
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Iu(t, e), t = t.sibling;
		else au(t, !1);
	}
	function Iu(e, t) {
		var n = e.alternate;
		if (n === null) Zl(e, !1);
		else switch (e.tag) {
			case 3:
				if (mu = du = !1, Gl(), Fu(t, e), !du && !pu) {
					if (e = Wl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ap(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), mu = !0;
				}
				Wl = null;
				break;
			case 5:
				Fu(t, e);
				break;
			case 4:
				r = du, du = !1, Fu(t, e), du && (pu = !0), du = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Fu(t, e) : Zl(e, !1));
				break;
			case 30:
				r = du, i = Gl(), du = !1, Fu(t, e), du && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = gi(a, o), o = gi(n.memoizedProps, o);
				var s = vi(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Kl = 0, t = iu(e, n, t, o, s, a, !0), Kl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Id(e, e.memoizedProps.onUpdate), Wl = i) : i !== null && (i.push.apply(i, Wl), Wl = i), du = e.flags & 32 ? !0 : r;
				break;
			default: Fu(t, e);
		}
	}
	function Lu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) _u(e, t.alternate, t), t = t.sibling;
	}
	function Ru(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					wl(4, n, n.return), Ru(n, r);
					break;
				case 1:
					Ol(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && El(n, n.return, i), Ru(n, r);
					break;
				case 27: r & 2 && bm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					Ol(n, n.return), n.tag !== 5 && n.tag !== 27 || jl(n), Ru(n, r);
					break;
				case 6:
					jl(n);
					break;
				case 26:
					Ol(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || U || i.parentNode.removeChild(i), Ru(n, r);
					break;
				case 22:
					n.memoizedState === null && Ru(n, r);
					break;
				case 30:
					Ol(n, n.return), Ru(n, r);
					break;
				case 7: Ol(n, n.return);
				default: Ru(n, r);
			}
			e = e.sibling;
		}
	}
	function zu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					zu(i, a, n), Cl(4, a);
					break;
				case 1:
					if (zu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						gf(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Co(l[i], c);
						} catch (e) {
							gf(r, r.return, e);
						}
					}
					s && o & 64 && Tl(a), Dl(a, a.return);
					break;
				case 27: n & 2 && Bl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Al(a), zu(i, a, n), s && r === null && o & 4 && Pl(a), Dl(a, a.return);
					break;
				case 6:
					Al(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || ou || Ym(wm(c.ownerDocument), a.type, c), zu(i, a, n), s && r === null && o & 4 && Pl(a), Dl(a, a.return);
					break;
				case 12:
					zu(i, a, n);
					break;
				case 31:
					zu(i, a, n), s && o & 4 && Eu(i, a);
					break;
				case 13:
					zu(i, a, n), s && o & 4 && Du(i, a);
					break;
				case 22:
					a.memoizedState === null && zu(i, a, n), Dl(a, a.return);
					break;
				case 30:
					zu(i, a, n), Dl(a, a.return);
					break;
				case 7: Dl(a, a.return);
				default: zu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Bu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ma(n));
	}
	function Vu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ma(e));
	}
	function Hu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Uu(e, t, n, r), t = t.sibling;
		else i && ru(t);
	}
	function Uu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && nu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Hu(e, t, n, r), a & 2048 && Cl(9, t);
				break;
			case 1:
				Hu(e, t, n, r);
				break;
			case 3:
				Hu(e, t, n, r), i && mu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ma(a)));
				break;
			case 12:
				if (a & 2048) {
					Hu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						gf(t, t.return, e);
					}
				} else Hu(e, t, n, r);
				break;
			case 31:
			case 13:
				Hu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && nu(t), o._visibility & 2 ? Hu(e, t, n, r) : (o._visibility |= 2, Wu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && nu(s), o._visibility & 2 ? Hu(e, t, n, r) : Gu(e, t)), a & 2048 && Bu(s, t);
				break;
			case 24:
				Hu(e, t, n, r), a & 2048 && Vu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Yl(a.child, !0), Yl(t.child, !0))), Hu(e, t, n, r);
				break;
			default: Hu(e, t, n, r);
		}
	}
	function Wu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Wu(a, o, s, c, i), Cl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Wu(a, o, s, c, i)) : u._visibility & 2 ? Wu(a, o, s, c, i) : Gu(a, o), i && l & 2048 && Bu(o.alternate, o);
					break;
				case 24:
					Wu(a, o, s, c, i), i && l & 2048 && Vu(o.alternate, o);
					break;
				default: Wu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Gu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Gu(n, r), i & 2048 && Bu(r.alternate, r);
					break;
				case 24:
					Gu(n, r), i & 2048 && Vu(r.alternate, r);
					break;
				default: Gu(n, r);
			}
			t = t.sibling;
		}
	}
	var Ku = 8192;
	function qu(e, t, n) {
		if (e.subtreeFlags & Ku) for (e = e.child; e !== null;) Ju(e, t, n), e = e.sibling;
	}
	function Ju(e, t, n) {
		switch (e.tag) {
			case 26:
				qu(e, t, n), e.flags & Ku && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Z(n, e)) : eh(n, ju, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				qu(e, t, n), e.flags & Ku && (e = e.stateNode, (t & 335544128) === t && Z(n, e));
				break;
			case 3:
			case 4:
				var r = ju;
				ju = wm(e.stateNode.containerInfo), qu(e, t, n), ju = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ku, Ku = 16777216, qu(e, t, n), Ku = r) : qu(e, t, n));
				break;
			case 30:
				if ((e.flags & Ku) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Hl === null && (Hl = /* @__PURE__ */ new Map()), Hl.set(r, i);
				}
				qu(e, t, n);
				break;
			default: qu(e, t, n);
		}
	}
	function Yu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Xu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				uu = r, $u(r, e);
			}
			Yu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Zu(e), e = e.sibling;
	}
	function Zu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Xu(e), e.flags & 2048 && wl(9, e, e.return);
				break;
			case 3:
			case 12:
				Xu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Qu(e)) : Xu(e);
				break;
			default: Xu(e);
		}
	}
	function Qu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				uu = r, $u(r, e);
			}
			Yu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					wl(8, t, t.return), Qu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Qu(t));
					break;
				default: Qu(t);
			}
			e = e.sibling;
		}
	}
	function $u(e, t) {
		for (; uu !== null;) {
			var n = uu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					wl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ma(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, uu = r;
			else for (n = e; uu !== null;) {
				r = uu;
				var i = r.sibling, a = r.return;
				if (xu(r), r === n) {
					uu = null;
					break;
				}
				if (i !== null) {
					i.return = a, uu = i;
					break;
				}
				uu = a;
			}
		}
	}
	var ed = {
		getCacheForType: function(e) {
			var t = wa(Aa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return wa(Aa).controller.signal;
		}
	}, td = typeof WeakMap == "function" ? WeakMap : Map, W = 0, nd = null, G = null, K = 0, rd = 0, id = null, ad = !1, od = !1, sd = !1, cd = 0, ld = 0, ud = 0, dd = 0, fd = 0, pd = 0, md = 0, hd = null, gd = null, _d = !1, vd = 0, yd = 0, bd = 1e400, xd = null, Sd = null, q = 0, Cd = null, wd = null, Td = 0, Ed = 0, Dd = null, Od = null, kd = null, Ad = null, jd = null, Md = 0, Nd = null;
	function Pd() {
		return W & 2 && K !== 0 ? K & -K : P.T === null ? St() : Lf();
	}
	function Fd() {
		if (pd === 0) {
			if (!(K & 536870912) || V) {
				var e = ot;
				ot <<= 1, !(ot & 3932160) && (ot = 262144), pd = e;
			} else pd = 536870912;
		}
		return e = Ao.current, e !== null && (e.flags |= 32), pd;
	}
	function Id(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Rp(gi(e.memoizedProps, n))), Ad === null && (Ad = []), Ad.push(t.bind(null, r));
		}
	}
	function Ld(e, t, n) {
		(e === nd && (rd === 2 || rd === 9) || e.cancelPendingCommit !== null) && (Ud(e, 0), Bd(e, K, pd, !1)), ht(e, n), W & 2 && e === nd || (e === nd && (!(W & 2) && (dd |= n), ld === 4 && Bd(e, K, pd, !1)), kf(e));
	}
	function J(e, t, n) {
		if (W & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || ut(e, t), a = r ? Zd(e, t) : Yd(e, t, !0), o = r;
		do {
			if (a === 0) {
				od && !r && Bd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !zd(n)) a = Yd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = hd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Ud(c, s).flags |= 256), s = Yd(c, s, !1), s !== 2 && s !== 6) {
								if (sd && !l) {
									c.errorRecoveryDisabledLanes |= o, dd |= o, a = 4;
									break e;
								}
								o = gd, gd = a, o !== null && (gd === null ? gd = o : gd.push.apply(gd, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Ud(e, 0), Bd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Bd(r, t, pd, !ad);
							break e;
						case 2:
							gd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = vd + 300 - Ue(), 10 < a)) {
						if (Bd(r, t, pd, !ad), lt(r, 0, !0) !== 0) break e;
						Td = t, r.timeoutHandle = bp(Rd.bind(null, r, n, gd, xd, _d, t, pd, dd, md, ad, o, "Throttled", -0, 0), a);
						break e;
					}
					Rd(r, n, gd, xd, _d, t, pd, dd, md, ad, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		kf(e);
	}
	function Rd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: yn
		}, Hl = null, Ju(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = ih.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? vd - Ue() : (a & 4194048) === a ? yd - Ue() : 0, m = nh(d, m), m !== null) ? (Td = a, e.cancelPendingCommit = m(af.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Bd(e, a, o, !l)) : af(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function zd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Br(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Bd(e, t, n, r) {
		t = dt(e, t), t &= ~fd, t &= ~dd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - tt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && _t(e, n, t);
	}
	function Vd() {
		return W & 6 ? !0 : (Af(0, !1), !1);
	}
	function Hd() {
		if (G !== null) {
			if (rd === 0) var e = G.return;
			else e = G, ga = ha = null, as(e), io = null, ao = 0, e = G;
			for (; e !== null;) Sl(e.alternate, e), e = e.return;
			G = null;
		}
	}
	function Ud(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, xp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Td = 0, Hd(), nd = e, G = n = Ni(e.current, null), K = t, rd = 0, id = null, ad = !1, od = ut(e, t), sd = !1, md = pd = fd = dd = ud = ld = 0, gd = hd = null, _d = !1, cd = dt(e, t), Ci(), n;
	}
	function Wd(e, t) {
		H = null, P.H = hc, t === Ja || t === Xa ? (t = no(), rd = 3) : t === Ya ? (t = no(), rd = 4) : rd = t === Nc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, id = t, G === null && (ld = 1, Dc(e, Vi(t, e.current)));
	}
	function Gd() {
		var e = Ao.current;
		return e === null ? !0 : (K & 4194048) === K ? jo === null : (K & 62914560) === K || K & 536870912 ? e === jo : !1;
	}
	function Kd() {
		var e = P.H;
		return P.H = hc, e === null ? hc : e;
	}
	function qd() {
		var e = P.A;
		return P.A = ed, e;
	}
	function Jd() {
		ld = 4, ad || (K & 4194048) !== K && Ao.current !== null || (od = !0), !(ud & 0x7ffffff) && !(dd & 0x7ffffff) || nd === null || Bd(nd, K, pd, !1);
	}
	function Yd(e, t, n) {
		var r = W;
		W |= 2;
		var i = Kd(), a = qd();
		(nd !== e || K !== t) && (xd = null, Ud(e, t)), t = !1;
		var o = ld;
		e: do
			try {
				if (rd !== 0 && G !== null) {
					var s = G, c = id;
					switch (rd) {
						case 8:
							Hd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Ao.current === null && (t = !0);
							var l = rd;
							if (rd = 0, id = null, tf(e, s, c, l), n && od) {
								o = 0;
								break e;
							}
							break;
						default: l = rd, rd = 0, id = null, tf(e, s, c, l);
					}
				}
				Xd(), o = ld;
				break;
			} catch (t) {
				Wd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ga = ha = null, W = r, P.H = i, P.A = a, G === null && (nd = null, K = 0, Ci()), o;
	}
	function Xd() {
		for (; G !== null;) $d(G);
	}
	function Zd(e, t) {
		var n = W;
		W |= 2;
		var r = Kd(), a = qd();
		nd !== e || K !== t ? (xd = null, bd = Ue() + 500, Ud(e, t)) : od = ut(e, t);
		e: do
			try {
				if (rd !== 0 && G !== null) {
					t = G;
					var o = id;
					t: switch (rd) {
						case 1:
							rd = 0, id = null, tf(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Qa(o)) {
								rd = 0, id = null, ef(t);
								break;
							}
							t = function() {
								rd !== 2 && rd !== 9 || nd !== e || (rd = 7), kf(e);
							}, o.then(t, t);
							break e;
						case 3:
							rd = 7;
							break e;
						case 4:
							rd = 5;
							break e;
						case 7:
							Qa(o) ? (rd = 0, id = null, ef(t)) : (rd = 0, id = null, tf(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (G.tag) {
								case 26: s = G.memoizedState;
								case 5:
								case 27:
									var c = G;
									if (s ? Qm(s) : c.stateNode.complete) {
										rd = 0, id = null;
										var l = c.sibling;
										if (l !== null) G = l;
										else {
											var u = c.return;
											u === null ? G = null : (G = u, nf(u));
										}
										break t;
									}
							}
							rd = 0, id = null, tf(e, t, o, 5);
							break;
						case 6:
							rd = 0, id = null, tf(e, t, o, 6);
							break;
						case 8:
							Hd(), ld = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				Qd();
				break;
			} catch (t) {
				Wd(e, t);
			}
		while (1);
		return ga = ha = null, P.H = r, P.A = a, W = n, G === null ? (nd = null, K = 0, Ci(), ld) : 0;
	}
	function Qd() {
		for (; G !== null && !Ve();) $d(G);
	}
	function $d(e) {
		var t = pl(e.alternate, e, cd);
		e.memoizedProps = e.pendingProps, t === null ? nf(e) : G = t;
	}
	function ef(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = qc(n, t, t.pendingProps, t.type, void 0, K);
				break;
			case 11:
				t = qc(n, t, t.pendingProps, t.type.render, t.ref, K);
				break;
			case 5:
				as(t);
				var r = t;
				r === na && (V ? (la(r), r.tag === 5 && r.stateNode != null && (ra = r.stateNode)) : (la(r), V = !0));
			default: Sl(n, t), t = G = Pi(t, cd), t = pl(n, t, cd);
		}
		e.memoizedProps = e.pendingProps, t === null ? nf(e) : G = t;
	}
	function tf(e, t, n, r) {
		ga = ha = null, as(t), io = null, ao = 0;
		var i = t.return;
		try {
			if (Mc(e, i, t, n, K)) {
				ld = 1, Dc(e, Vi(n, e.current)), G = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw G = i, t;
			ld = 1, Dc(e, Vi(n, e.current)), G = null;
			return;
		}
		t.flags & 32768 ? (V || r === 1 ? e = !0 : od || K & 536870912 ? e = !1 : (ad = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ao.current, r !== null && r.tag === 13 && (r.flags |= 16384))), rf(t, e)) : nf(t);
	}
	function nf(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				rf(t, ad);
				return;
			}
			e = t.return;
			var n = bl(t.alternate, t, cd);
			if (n !== null) {
				G = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				G = t;
				return;
			}
			G = t = e;
		} while (t !== null);
		ld === 0 && (ld = 5);
	}
	function rf(e, t) {
		do {
			var n = xl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, G = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				G = e;
				return;
			}
			G = e = n;
		} while (e !== null);
		ld = 6, G = null;
	}
	function af(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			pf();
		while (q !== 0);
		if (W & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === nd && (G = nd = null, K = 0), wd = t, Cd = e, Td = n, Dd = a, Od = r, of(e, t, n, s, c, l, f);
		}
	}
	function of(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Ed = s, s |= Si, gt(e, n, s, r, i, a), Ad = null, (n & 335544064) === n ? (jd = Fa(e), r = 10262) : (jd = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Sf(qe, function() {
			return mf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Vl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = P.T, P.T = null, i = F.p, F.p = 2, a = W, W |= 4;
			try {
				hu(e, t, n);
			} finally {
				W = a, F.p = i, P.T = r;
			}
		}
		q = 1, Vl ? kd = Ip(o, e.containerInfo, jd, lf, uf, cf, df, mf, sf, null, null) : (lf(), uf(), df());
	}
	function sf(e) {
		q !== 0 && (0, Cd.onRecoverableError)(e, { componentStack: null });
	}
	function cf() {
		q === 3 && (q = 0, Iu(wd, Cd), q = 4);
	}
	function lf() {
		if (q === 1) {
			q = 0;
			var e = Cd, t = wd, n = Td, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = P.T, P.T = null;
				var i = F.p;
				F.p = 2;
				var a = W;
				W |= 4;
				try {
					fu = pu = !1, Mu(t, e, n), n = fp;
					var o = Kr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Gr(s.ownerDocument.documentElement, s)) {
						if (c !== null && qr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Wr(s, h), v = Wr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					_h = !!dp, fp = dp = null;
				} finally {
					W = a, F.p = i, P.T = r;
				}
			}
			e.current = t, q = 2;
		}
	}
	function uf() {
		if (q === 2) {
			q = 0;
			var e = Cd, t = wd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = P.T, P.T = null;
				var r = F.p;
				F.p = 2;
				var i = W;
				W |= 4;
				try {
					_u(e, t.alternate, t);
				} finally {
					W = i, F.p = r, P.T = n;
				}
			}
			q = 3;
		}
	}
	function df() {
		if (q === 4 || q === 3) {
			q = 0;
			var e = kd;
			kd = null, He();
			var t = Cd, n = wd, r = Td, i = Od, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? q = 5 : (q = 0, wd = Cd = null, ff(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (Sd = null), xt(r), n = n.stateNode, $e && typeof $e.onCommitFiberRoot == "function") try {
				$e.onCommitFiberRoot(Qe, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = P.T, a = F.p, F.p = 2, P.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					P.T = n, F.p = a;
				}
			}
			if (i = Ad, o = jd, jd = null, i !== null && (Ad = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Td & 3 && pf(), kf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Nd ? Md++ : (Md = 0, Nd = t) : (Md = 0, Nd = null), Af(0, !1);
		}
	}
	function ff(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ma(t)));
	}
	function pf() {
		return kd !== null && (kd.skipTransition(), kd = null), lf(), uf(), df(), mf();
	}
	function mf() {
		if (q !== 5) return !1;
		var e = Cd, t = Ed;
		Ed = 0;
		var n = xt(Td), r = P.T, a = F.p;
		try {
			F.p = 32 > n ? 32 : n, P.T = null, n = Dd, Dd = null;
			var o = Cd, s = Td;
			if (q = 0, wd = Cd = null, Td = 0, W & 6) throw Error(i(331));
			var c = W;
			if (W |= 4, Zu(o.current), Uu(o, o.current, s, n), W = c, Af(0, !1), $e && typeof $e.onPostCommitFiberRoot == "function") try {
				$e.onPostCommitFiberRoot(Qe, o);
			} catch {}
			return !0;
		} finally {
			F.p = a, P.T = r, ff(e, t);
		}
	}
	function hf(e, t, n) {
		t = Vi(n, t), t = kc(e.stateNode, t, 2), e = _o(e, t, 2), e !== null && (ht(e, 2), kf(e));
	}
	function gf(e, t, n) {
		if (e.tag === 3) hf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				hf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Sd === null || !Sd.has(r))) {
					e = Vi(n, e), n = Ac(2), r = _o(t, n, 2), r !== null && (jc(n, r, t, e), ht(r, 2), kf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function _f(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new td();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (sd = !0, i.add(n), e = vf.bind(null, e, t, n), t.then(e, e));
	}
	function vf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, nd === e && (K & n) === n && (ld === 4 || ld === 3 && (K & 62914560) === K && 300 > Ue() - vd ? W & 2 ? fd |= n : Ud(e, 0) : fd |= n, md === K && (md = 0)), kf(e);
	}
	function yf(e, t) {
		t === 0 && (t = pt()), e = Ei(e, t), e !== null && (ht(e, t), kf(e));
	}
	function bf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), yf(e, n);
	}
	function xf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), yf(e, n);
	}
	function Sf(e, t) {
		return ze(e, t);
	}
	var Cf = null, wf = null, Tf = !1, Ef = !1, Df = !1, Of = 0;
	function kf(e) {
		e !== wf && e.next === null && (wf === null ? Cf = wf = e : wf = wf.next = e), Ef = !0, Tf || (Tf = !0, If());
	}
	function Af(e, t) {
		if (!Df && Ef) {
			Df = !0;
			do
				for (var n = !1, r = Cf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - tt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Ff(r, a));
						} else a = K, a = lt(r, r === nd ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || ut(r, a) || (n = !0, Ff(r, a));
					}
					r = r.next;
				}
			while (n);
			Df = !1;
		}
	}
	function jf() {
		Mf();
	}
	function Mf() {
		Ef = Tf = !1;
		var e = 0;
		Of !== 0 && yp() && (e = Of);
		for (var t = Ue(), n = null, r = Cf; r !== null;) {
			var i = r.next, a = Nf(r, t);
			a === 0 ? (r.next = null, n === null ? Cf = i : n.next = i, i === null && (wf = n)) : (n = r, (e !== 0 || a & 3) && (Ef = !0)), r = i;
		}
		q !== 0 && q !== 5 || Af(e, !1), Of !== 0 && (Of = 0);
	}
	function Nf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - tt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ft(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = nd, n = K, n = lt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (rd === 2 || rd === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Be(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || ut(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Be(r), xt(n)) {
				case 2:
				case 8:
					n = Ke;
					break;
				case 32:
					n = qe;
					break;
				case 268435456:
					n = Ye;
					break;
				default: n = qe;
			}
			return r = Pf.bind(null, e), n = ze(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Be(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Pf(e, t) {
		if (q !== 0 && q !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (pf() && e.callbackNode !== n) return null;
		var r = K;
		return r = lt(e, e === nd ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (J(e, r, t), Nf(e, Ue()), e.callbackNode != null && e.callbackNode === n ? Pf.bind(null, e) : null);
	}
	function Ff(e, t) {
		if (pf()) return null;
		J(e, t, !0);
	}
	function If() {
		wp(function() {
			W & 6 ? ze(Ge, jf) : Mf();
		});
	}
	function Lf() {
		if (Of === 0) {
			var e = Ra;
			e === 0 && (e = at, at <<= 1, !(at & 261888) && (at = 256)), Of = e;
		}
		return Of;
	}
	function Rf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : vn(e);
	}
	function zf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Rf((i[Tt] || null).action), o = r.submitter;
			o && (t = (t = o[Tt] || null) ? Rf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new zn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Of !== 0) {
								var e = new FormData(i, o);
								tc(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), tc(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Bf = 0; Bf < pi.length; Bf++) {
		var Vf = pi[Bf];
		mi(Vf.toLowerCase(), "on" + (Vf[0].toUpperCase() + Vf.slice(1)));
	}
	mi(ai, "onAnimationEnd"), mi(oi, "onAnimationIteration"), mi(si, "onAnimationStart"), mi("dblclick", "onDoubleClick"), mi("focusin", "onFocus"), mi("focusout", "onBlur"), mi(ci, "onTransitionRun"), mi(li, "onTransitionStart"), mi(ui, "onTransitionCancel"), mi(di, "onTransitionEnd"), Ut("onMouseEnter", ["mouseout", "mouseover"]), Ut("onMouseLeave", ["mouseout", "mouseover"]), Ut("onPointerEnter", ["pointerout", "pointerover"]), Ut("onPointerLeave", ["pointerout", "pointerover"]), Ht("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Ht("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Ht("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Ht("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Ht("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Ht("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Hf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Uf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hf));
	function Wf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						yi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						yi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Y(e, t) {
		var n = t[Dt];
		n === void 0 && (n = t[Dt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Jf(t, e, 2, !1), n.add(r));
	}
	function Gf(e, t, n) {
		var r = 0;
		t && (r |= 4), Jf(n, e, r, t);
	}
	var Kf = "_reactListening" + Math.random().toString(36).slice(2);
	function qf(e) {
		if (!e[Kf]) {
			e[Kf] = !0, Bt.forEach(function(t) {
				t !== "selectionchange" && (Uf.has(t) || Gf(t, !1, e), Gf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Kf] || (t[Kf] = !0, Gf("selectionchange", !1, t));
		}
	}
	function Jf(e, t, n, r) {
		switch (wh(t)) {
			case 2:
				var i = vh;
				break;
			case 8:
				i = yh;
				break;
			default: i = bh;
		}
		n = i.bind(null, t, n, e), i = void 0, !On || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Yf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Pt(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		Tn(function() {
			var r = a, i = bn(n), s = [];
			e: {
				var c = fi.get(e);
				if (c !== void 0) {
					var l = zn, u = e;
					switch (e) {
						case "keypress": if (Pn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = nr;
							break;
						case "focusin":
							u = "focus", l = qn;
							break;
						case "focusout":
							u = "blur", l = qn;
							break;
						case "beforeblur":
						case "afterblur":
							l = qn;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Gn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Kn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = ar;
							break;
						case ai:
						case oi:
						case si:
							l = Jn;
							break;
						case di:
							l = or;
							break;
						case "scroll":
						case "scrollend":
							l = Bn;
							break;
						case "wheel":
							l = sr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Yn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = rr;
							break;
						case "submit":
							l = ir;
							break;
						case "toggle":
						case "beforetoggle": l = cr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = En(m, p), g != null && d.push(Xf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== z && (u = n.relatedTarget || n.fromElement) && (Pt(u) || u[Et])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Pt(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Gn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = rr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : It(c), h = l == null ? u : It(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Pt(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? E(c, l, Qf) : null, c !== null && $f(s, u, c, d, !1), l !== null && f !== null && $f(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? It(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Or;
					else if (Sr(c)) {
						if (kr) _ = Rr;
						else {
							_ = Ir;
							var v = Fr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && hn(r.elementType) && (_ = Or) : _ = Lr;
					if (_ &&= _(e, r)) {
						Cr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? It(r) : window, e) {
					case "focusin":
						(Sr(v) || v.contentEditable === "true") && (Yr = v, Xr = r, Zr = null);
						break;
					case "focusout":
						Zr = Xr = Yr = null;
						break;
					case "mousedown":
						Qr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Qr = !1, $r(s, n, i);
						break;
					case "selectionchange": if (Jr) break;
					case "keydown":
					case "keyup": $r(s, n, i);
				}
				var y;
				if (ur) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else vr ? gr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (pr && n.locale !== "ko" && (vr || b !== "onCompositionStart" ? b === "onCompositionEnd" && vr && (y = Nn()) : (An = i, jn = "value" in An ? An.value : An.textContent, vr = !0)), v = Zf(r, b), 0 < v.length && (b = new Xn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = _r(n), y !== null && (b.data = y)))), (y = fr ? yr(e, n) : br(e, n)) && (b = Zf(r, "onBeforeInput"), 0 < b.length && (v = new Xn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), zf(s, e, r, n, i);
			}
			Wf(s, t);
		});
	}
	function Xf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Zf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = En(e, n), i != null && r.unshift(Xf(e, i, a)), i = En(e, t), i != null && r.push(Xf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Qf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function $f(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = En(n, a), l != null && o.unshift(Xf(n, l, c))) : i || (l = En(n, a), l != null && o.push(Xf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var ep = /\r\n?/g, tp = /\u0000|\uFFFD/g;
	function np(e) {
		return (typeof e == "string" ? e : "" + e).replace(ep, "\n").replace(tp, "");
	}
	function rp(e, t) {
		return t = np(t), np(e) === t;
	}
	function ip(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || dn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && dn(e, "" + r);
				else return;
				break;
			case "className":
				Yt(e, "class", r);
				break;
			case "tabIndex":
				Yt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Yt(e, n, r);
				break;
			case "style":
				mn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Yt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = vn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && ip(e, t, "name", a.name, a, null), ip(e, t, "formEncType", a.formEncType, a, null), ip(e, t, "formMethod", a.formMethod, a, null), ip(e, t, "formTarget", a.formTarget, a, null)) : (ip(e, t, "encType", a.encType, a, null), ip(e, t, "method", a.method, a, null), ip(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = vn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = yn);
				return;
			case "onScroll":
				r != null && Y("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Y("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = vn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Y("beforetoggle", e), Y("toggle", e), Jt(e, "popover", r);
				break;
			case "xlinkActuate":
				Xt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Xt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Xt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Xt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Xt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Xt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Jt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = gn.get(n) || n, Jt(e, n, r);
			else return;
		}
		R = !0;
	}
	function ap(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				mn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") dn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") dn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Y("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Y("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = yn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Vt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Tt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					R = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Jt(e, n, r);
				}
				return;
		}
		R = !0;
	}
	function op(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Y("error", e), Y("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: ip(e, t, o, s, n, null);
					}
				}
				a && ip(e, t, "srcSet", n.srcSet, n, null), r && ip(e, t, "src", n.src, n, null);
				return;
			case "input":
				Y("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: ip(e, t, r, d, n, null);
					}
				}
				on(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Y("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: ip(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && cn(e, !!r, n, !0) : cn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Y("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: ip(e, t, s, c, n, null);
				}
				un(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : ip(e, t, l, r, n, null));
				return;
			case "dialog":
				Y("beforetoggle", e), Y("toggle", e), Y("cancel", e), Y("close", e);
				break;
			case "iframe":
			case "object":
				Y("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Hf.length; r++) Y(Hf[r], e);
				break;
			case "image":
				Y("error", e), Y("load", e);
				break;
			case "details":
				Y("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Y("error", e), Y("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: ip(e, t, u, r, n, null);
				}
				return;
			default: if (hn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && ap(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ip(e, t, c, r, n, null));
	}
	var sp = {};
	function cp(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || ip(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (R = !0), o = m;
							break;
						case "name":
							m !== f && (R = !0), a = m;
							break;
						case "checked":
							m !== f && (R = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (R = !0), d = m;
							break;
						case "value":
							m !== f && (R = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (R = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && ip(e, t, p, m, r, f);
					}
				}
				an(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || ip(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (R = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (R = !0), c = o;
						break;
					case "multiple": o !== l && (R = !0), s = o;
					default: o !== l && ip(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? cn(e, !!n, n ? [] : "", !1) : cn(e, !!n, t, !0)) : cn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: ip(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (R = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (R = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && ip(e, t, s, a, r, o);
				}
				ln(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : ip(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (R = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : ip(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ip(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: ip(e, t, u, p, r, m);
				}
				return;
			default: if (hn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && ap(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || ap(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ip(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ip(e, t, f, p, r, m);
	}
	function lp(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function up() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && lp(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && lp(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var dp = null, fp = null;
	function pp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function mp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function hp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function gp(e, t, n, r) {
		return n = pp(n).createElement(e), n[wt] = r, n[Tt] = t, op(n, e, t), Rt(n), n;
	}
	function _p(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var vp = null;
	function yp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== vp && (vp = e, !0) : (vp = null, !1);
	}
	var bp = typeof setTimeout == "function" ? setTimeout : void 0, xp = typeof clearTimeout == "function" ? clearTimeout : void 0, Sp = typeof Promise == "function" ? Promise : void 0, Cp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : bp, wp = typeof queueMicrotask == "function" ? queueMicrotask : Sp === void 0 ? bp : function(e) {
		return Sp.resolve(null).then(e).catch(Tp);
	};
	function Tp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Ep(e) {
		return e === "head";
	}
	function Dp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") xm(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, xm(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[jt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && xm(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function Op(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function kp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ap(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function jp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Mp(e) {
		return jp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Np(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return jp(t, n, e);
	}
	function Pp(e) {
		return e.documentElement.clientHeight;
	}
	function Fp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Ip(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Pp(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += $m(f), u > th) {
									s.length = o;
									break;
								}
								f = new Promise(Fp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Lp(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Lp.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Lp.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Lp.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Rp(e) {
		return {
			name: e,
			group: new Lp("group", e),
			imagePair: new Lp("image-pair", e),
			old: new Lp("old", e),
			new: new Lp("new", e)
		};
	}
	function zp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	zp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Wp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Hp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Bp, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Bp(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	zp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Wp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Hp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Vp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Vp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Hp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function Up(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Wp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = Up(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && Up(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	zp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Hp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Hp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, zp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Gp, e, void 0, void 0);
	};
	function Gp(e, t) {
		return e.tag !== 6 && (e = b(e), _m(e, t));
	}
	zp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, Kp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Gp(t[n], e); n--);
	};
	function Kp(e, t) {
		return t.push(e), !1;
	}
	zp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = pp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, qp, e, void 0, void 0));
	};
	function qp(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	zp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Jp, e, void 0, void 0);
	};
	function Jp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	zp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0);
			for (var n = t = 0; n < Xp.length; n++) {
				var r = Xp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Xp[t++] = r;
			}
			Xp.length = t;
		}
	};
	function Yp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Xp = [], Zp = !1;
	function Qp(e, t, n) {
		Xp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), Zp || (Zp = !0, vm(function() {
			Zp = !1;
			var e = Xp;
			Xp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	zp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, $p, e, void 0, void 0), e;
	};
	function $p(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	zp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, zp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, Kp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || em(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function em(e, t, n, r, i) {
		var a = Pt(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = g(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = E(n, a, T), t === null ? t = !1 : (h(t, !0, C, a, n), a = x, x = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = E(r, a, T), t === null ? t = !1 : (h(t, !0, w, a, r), a = x, S = x = null, t = a !== null)), t) : !1;
	}
	function tm(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	zp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		h(this._fragmentFiber.child, !1, Kp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), tm(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = b(a), tm(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function nm(e, t) {
		return e = b(e), rm(e, t), !1;
	}
	function rm(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function im(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Hp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Xp.length; i++) {
				var a = Xp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Xp[r++] = a);
			}
			Xp.length = r, n.observe(e);
		}), rm(e, t));
	}
	function am(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Hp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Qp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function om(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					om(n), Nt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function sm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[jt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = pm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function cm(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = pm(e.nextSibling), e === null)) return null;
		return e;
	}
	function lm(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = pm(e.nextSibling), e === null)) return null;
		return e;
	}
	function um(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function dm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function fm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function pm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var mm = null;
	function hm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return pm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function gm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function _m(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function vm(e) {
		Cp(function() {
			Cp(function(t) {
				return e(t);
			});
		});
	}
	function ym(e, t, n) {
		switch (t = pp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function bm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ip(e, t, r, null, sp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === yn && (e.onclick = null), Nt(e);
	}
	function xm(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Nt(e);
	}
	var Sm = /* @__PURE__ */ new Map(), Cm = /* @__PURE__ */ new Set();
	function wm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Tm = F.d;
	F.d = {
		f: Em,
		r: Dm,
		D: Am,
		C: jm,
		L: Mm,
		m: Nm,
		X: Fm,
		S: Pm,
		M: Im
	};
	function Em() {
		var e = Tm.f(), t = Vd();
		return e || t;
	}
	function Dm(e) {
		var t = Ft(e);
		t !== null && t.tag === 5 && t.type === "form" ? rc(t) : Tm.r(e);
	}
	var Om = typeof document > "u" ? null : document;
	function km(e, t, n) {
		var r = Om;
		if (r && typeof t == "string" && t) {
			var i = rn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), Cm.has(i) || (Cm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), op(t, "link", e), Rt(t), r.head.appendChild(t)));
		}
	}
	function Am(e) {
		Tm.D(e), km("dns-prefetch", e, null);
	}
	function jm(e, t) {
		Tm.C(e, t), km("preconnect", e, t);
	}
	function Mm(e, t, n) {
		Tm.L(e, t, n);
		var r = Om;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + rn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + rn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + rn(n.imageSizes) + "\"]")) : i += "[href=\"" + rn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Rm(e);
					break;
				case "script": a = X(e);
			}
			if (!(Sm.has(a) || (e = D({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), Sm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(zm(a)) || t === "script" && r.querySelector(Hm(a))))) {
				var o = r.createElement("link");
				op(o, "link", e), t === "style" && (o[Mt] = !0, o.onload = o.onerror = function() {
					zt(o);
				}), Rt(o), r.head.appendChild(o);
			}
		}
	}
	function Nm(e, t) {
		Tm.m(e, t);
		var n = Om;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + rn(r) + "\"][href=\"" + rn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = X(e);
			}
			if (!Sm.has(a) && (e = D({
				rel: "modulepreload",
				href: e
			}, t), Sm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Hm(a))) return;
				}
				r = n.createElement("link"), op(r, "link", e), Rt(r), n.head.appendChild(r);
			}
		}
	}
	function Pm(e, t, n) {
		Tm.S(e, t, n);
		var r = Om;
		if (r && e) {
			var i = Lt(r).hoistableStyles, a = Rm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(zm(a))) s.loading = 5;
				else {
					e = D({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = Sm.get(a)) && Gm(e, n);
					var c = o = r.createElement("link");
					Rt(c), op(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Wm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Fm(e, t) {
		Tm.X(e, t);
		var n = Om;
		if (n && e) {
			var r = Lt(n).hoistableScripts, i = X(e), a = r.get(i);
			a || (a = n.querySelector(Hm(i)), a || (e = D({
				src: e,
				async: !0
			}, t), (t = Sm.get(i)) && Km(e, t), a = n.createElement("script"), Rt(a), op(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Im(e, t) {
		Tm.M(e, t);
		var n = Om;
		if (n && e) {
			var r = Lt(n).hoistableScripts, i = X(e), a = r.get(i);
			a || (a = n.querySelector(Hm(i)), a || (e = D({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = Sm.get(i)) && Km(e, t), a = n.createElement("script"), Rt(a), op(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Lm(e, t, n, r) {
		var a = (a = Te.current) ? wm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Rm(n.href), t = Lt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Rm(n.href);
					var o = Lt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(zm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = Sm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, Sm.set(e, o)), Vm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = X(n), t = Lt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Rm(e) {
		return "href=\"" + rn(e) + "\"";
	}
	function zm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Bm(e) {
		return D({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Vm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Mt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Mt] = !0, t.onload = t.onerror = zt.bind(null, t), op(t, "link", n), Rt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function X(e) {
		return "[src=\"" + rn(e) + "\"]";
	}
	function Hm(e) {
		return "script[async]" + e;
	}
	function Um(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + rn(n.href) + "\"]");
				if (r) return t.instance = r, Rt(r), r;
				var a = D({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Rt(r), op(r, "style", a), Wm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Rm(n.href);
				var o = e.querySelector(zm(a));
				if (o) return t.state.loading |= 4, t.instance = o, Rt(o), o;
				r = Bm(n), (a = Sm.get(a)) && Gm(r, a), o = (e.ownerDocument || e).createElement("link"), Rt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), op(o, "link", r), t.state.loading |= 4, Wm(o, n.precedence, e), t.instance = o;
			case "script": return o = X(n.src), (a = e.querySelector(Hm(o))) ? (t.instance = a, Rt(a), a) : (r = n, (a = Sm.get(o)) && (r = D({}, n), Km(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Rt(a), op(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Wm(r, n.precedence, e));
		return t.instance;
	}
	function Wm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Gm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Km(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var qm = null;
	function Jm(e, t, n) {
		if (qm === null) {
			var r = /* @__PURE__ */ new Map(), i = qm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = qm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[jt] || a[wt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Ym(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Xm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Zm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Qm(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function $m(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Z(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += $m(t), e.suspenseyImages.push(t)), e = ah.bind(e), t.decode().then(e, e));
	}
	function eh(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Rm(r.href), a = t.querySelector(zm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = ih.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Rt(a);
					return;
				}
				a = t.ownerDocument || t, r = Bm(r), (i = Sm.get(i)) && Gm(r, i), a = a.createElement("link"), Rt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), op(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = ih.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var th = 0;
	function nh(e, t) {
		return e.stylesheets && e.count === 0 && sh(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && sh(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && th === 0 && (th = 62500 * up());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && sh(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > th ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function rh(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) sh(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function ih() {
		this.count--, rh(this);
	}
	function ah() {
		this.imgCount--, rh(this);
	}
	var oh = null;
	function sh(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, oh = /* @__PURE__ */ new Map(), t.forEach(Q, e), oh = null, ih.call(e));
	}
	function Q(e, t) {
		if (!(t.state.loading & 4)) {
			var n = oh.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), oh.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = ih.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var ch = {
		$$typeof: M,
		Provider: null,
		Consumer: null,
		_currentValue: _e,
		_currentValue2: _e,
		_threadCount: 0
	};
	function lh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = mt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mt(0), this.hiddenUpdates = mt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function uh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new lh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ji(3, null, null, t), e.current = a, a.stateNode = e, t = ja(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, mo(a), e;
	}
	function dh(e) {
		return e ? (e = ki, e) : ki;
	}
	function fh(e, t, n, r, i, a) {
		i = dh(i), r.context === null ? r.context = i : r.pendingContext = i, r = go(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = _o(e, r, t), n !== null && (Ld(n, e, t), vo(n, e, t));
	}
	function ph(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function mh(e, t) {
		ph(e, t), (e = e.alternate) && ph(e, t);
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ei(e, 67108864);
			t !== null && Ld(t, e, 67108864), mh(e, 67108864);
		}
	}
	function gh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Pd();
			t = bt(t);
			var n = Ei(e, t);
			n !== null && Ld(n, e, t), mh(e, t);
		}
	}
	var _h = !0;
	function vh(e, t, n, r) {
		var i = P.T;
		P.T = null;
		var a = F.p;
		try {
			F.p = 2, bh(e, t, n, r);
		} finally {
			F.p = a, P.T = i;
		}
	}
	function yh(e, t, n, r) {
		var i = P.T;
		P.T = null;
		var a = F.p;
		try {
			F.p = 8, bh(e, t, n, r);
		} finally {
			F.p = a, P.T = i;
		}
	}
	function bh(e, t, n, r) {
		if (_h) {
			var i = xh(r);
			if (i === null) Yf(e, t, r, Sh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Ft(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = ct(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - tt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									kf(a), !(W & 6) && (bd = Ue() + 500, Af(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ei(a, 2), s !== null && Ld(s, a, 2), Vd(), mh(a, 2);
					}
					if (a = xh(r), a === null && Yf(e, t, r, Sh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Yf(e, t, r, null, n);
		}
	}
	function xh(e) {
		return e = bn(e), Ch(e);
	}
	var Sh = null;
	function Ch(e) {
		if (Sh = null, e = Pt(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return Sh = e, null;
	}
	function wh(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (We()) {
				case Ge: return 2;
				case Ke: return 8;
				case qe:
				case Je: return 32;
				case Ye: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Th = !1, Eh = null, Dh = null, $ = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Eh = null;
				break;
			case "dragenter":
			case "dragleave":
				Dh = null;
				break;
			case "mouseover":
			case "mouseout":
				$ = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Ft(t), t !== null && hh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "dragenter": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "mouseover": return $ = Nh($, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Pt(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, I(e.priority, function() {
							gh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, I(e.priority, function() {
							gh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = xh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				z = r, n.target.dispatchEvent(r), z = null;
			} else return t = Ft(n), t !== null && hh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		Th = !1, Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), $ !== null && Ih($) && ($ = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Th || (Th = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Ch(r || n) === null) continue;
					break;
				}
				var a = Ft(n);
				a !== null && (e.splice(t, 3), t -= 3, tc(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), $ !== null && zh($, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Tt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Tt] || null) s = o.formAction;
					else if (Ch(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		fh(t.current, Pd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			fh(e.current, 2, null, e, null, null), Vd(), t[Et] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = St();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	F.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: P,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			Qe = Jh.inject(qh), $e = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = wc, s = Tc, c = Ec;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = uh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[Et] = t.current, qf(e), new Wh(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
// node_modules/.pnpm/lucide-react@1.86.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function v(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: _(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/.pnpm/lucide-react@1.86.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var y = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, b = (e) => {
	let t = y(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, x = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
}, S = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/.pnpm/lucide-react@1.86.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function C(e) {
	return e != null;
}
function w(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? S.width, a = e.size ?? e.height ?? S.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? x(...c) : x("lucide", ...s, ...c), u = t.strokeWidth ?? S["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? S.width) / Number(t.size ?? t.width ?? S.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(S).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && C(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && C(t.width) && { [r("width")]: t.width },
			..."height" in t && C(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/.pnpm/lucide-react@1.86.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function T(e, t = {}) {
	return w(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/.pnpm/lucide-react@1.86.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var E = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, D = /* @__PURE__ */ c(u(), 1), O = (0, D.createContext)({}), k = () => (0, D.useContext)(O), A = (0, D.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = k() ?? {}, y = E(d), [b, S, C = []] = T(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: x(v, s),
		hasA11yProp: y,
		attributes: d
	});
	return (0, D.createElement)(b, {
		ref: f,
		...S
	}, [...C.map(([e, t]) => (0, D.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/.pnpm/lucide-react@1.86.0_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function j(e, t = [], n = []) {
	let r = typeof e == "string" ? v(e, t, n) : e, i = (0, D.forwardRef)(({ className: e, ...t }, n) => (0, D.createElement)(A, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = b(r.name)), i;
}
// node_modules/.pnpm/lucide-react@1.86.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var ee = {
	name: "arrow-up-right",
	size: 24,
	node: [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]]
};
ee.node;
var te = j(ee), ne = {
	name: "bell-ring",
	size: 24,
	node: [
		["path", {
			d: "M10.268 21a2 2 0 0 0 3.464 0",
			key: "vwvbt9"
		}],
		["path", {
			d: "M22 8c0-2.3-.8-4.3-2-6",
			key: "5bb3ad"
		}],
		["path", {
			d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
			key: "11g9vi"
		}],
		["path", {
			d: "M4 2C2.8 3.7 2 5.7 2 8",
			key: "tap9e0"
		}]
	]
};
ne.node;
var M = j(ne), N = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
N.node;
var re = j(N), ie = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
ie.node;
var ae = j(ie), oe = {
	name: "circle-exclamation-point",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["line", {
			x1: "12",
			x2: "12",
			y1: "8",
			y2: "12",
			key: "1pkeuh"
		}],
		["line", {
			x1: "12",
			x2: "12.01",
			y1: "16",
			y2: "16",
			key: "4dfq90"
		}]
	],
	aliases: ["alert-circle", "circle-alert"]
};
oe.node;
var se = j(oe), ce = {
	name: "clipboard-check",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1",
			key: "tgr4d6"
		}],
		["path", {
			d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
			key: "116196"
		}],
		["path", {
			d: "m9 14 2 2 4-4",
			key: "df797q"
		}]
	]
};
ce.node;
var le = j(ce), ue = {
	name: "clipboard-list",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1",
			key: "tgr4d6"
		}],
		["path", {
			d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
			key: "116196"
		}],
		["path", {
			d: "M12 11h4",
			key: "1jrz19"
		}],
		["path", {
			d: "M12 16h4",
			key: "n85exb"
		}],
		["path", {
			d: "M8 11h.01",
			key: "1dfujw"
		}],
		["path", {
			d: "M8 16h.01",
			key: "18s6g9"
		}]
	]
};
ue.node;
var de = j(ue), fe = {
	name: "copy",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2",
		key: "17jyea"
	}], ["path", {
		d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
		key: "zix9uf"
	}]]
};
fe.node;
var pe = j(fe), me = {
	name: "file-text",
	size: 24,
	node: [
		["path", {
			d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
			key: "1oefj6"
		}],
		["path", {
			d: "M14 2v5a1 1 0 0 0 1 1h5",
			key: "wfsgrz"
		}],
		["path", {
			d: "M10 9H8",
			key: "b1mrlr"
		}],
		["path", {
			d: "M16 13H8",
			key: "t4e002"
		}],
		["path", {
			d: "M16 17H8",
			key: "z1uh3a"
		}]
	]
};
me.node;
var he = j(me), ge = {
	name: "folder-open",
	size: 24,
	node: [["path", {
		d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
		key: "usdka0"
	}]]
};
ge.node;
var P = j(ge), F = {
	name: "loader-circle",
	size: 24,
	node: [["path", {
		d: "M21 12a9 9 0 1 1-6.219-8.56",
		key: "13zald"
	}]],
	aliases: ["loader-2"]
};
F.node;
var _e = j(F), ve = {
	name: "message-square-text",
	size: 24,
	node: [
		["path", {
			d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
			key: "18887p"
		}],
		["path", {
			d: "M7 11h10",
			key: "1twpyw"
		}],
		["path", {
			d: "M7 15h6",
			key: "d9of3u"
		}],
		["path", {
			d: "M7 7h8",
			key: "af5zfr"
		}]
	]
};
ve.node;
var ye = j(ve), be = {
	name: "pen-line",
	size: 24,
	node: [["path", {
		d: "M13 21h8",
		key: "1jsn5i"
	}], ["path", {
		d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
		key: "1a8usu"
	}]],
	aliases: ["edit-3"]
};
be.node;
var xe = j(be), Se = {
	name: "receipt-text",
	size: 24,
	node: [
		["path", {
			d: "M13 16H8",
			key: "wsln4y"
		}],
		["path", {
			d: "M14 8H8",
			key: "1l3xfs"
		}],
		["path", {
			d: "M16 12H8",
			key: "1fr5h0"
		}],
		["path", {
			d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
			key: "ycz6yz"
		}]
	]
};
Se.node;
var Ce = j(Se), we = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
			key: "v9h5vc"
		}],
		["path", {
			d: "M21 3v5h-5",
			key: "1q7to0"
		}],
		["path", {
			d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
			key: "3uifl3"
		}],
		["path", {
			d: "M8 16H3v5",
			key: "1cv678"
		}]
	]
};
we.node;
var Te = j(we), Ee = {
	name: "search",
	size: 24,
	node: [["path", {
		d: "m21 21-4.34-4.34",
		key: "14j7rj"
	}], ["circle", {
		cx: "11",
		cy: "11",
		r: "8",
		key: "4ej97u"
	}]]
};
Ee.node;
var De = j(Ee), Oe = {
	name: "trash",
	size: 24,
	node: [
		["path", {
			d: "M10 11v6",
			key: "nco0om"
		}],
		["path", {
			d: "M14 11v6",
			key: "outv1u"
		}],
		["path", {
			d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
			key: "miytrc"
		}],
		["path", {
			d: "M3 6h18",
			key: "d0wm0j"
		}],
		["path", {
			d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
			key: "e791ji"
		}]
	],
	aliases: ["trash-2"]
};
Oe.node;
var ke = j(Oe), Ae = {
	name: "users-round",
	size: 24,
	node: [
		["path", {
			d: "M18 21a8 8 0 0 0-16 0",
			key: "3ypg7q"
		}],
		["circle", {
			cx: "10",
			cy: "8",
			r: "5",
			key: "o932ke"
		}],
		["path", {
			d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",
			key: "10s06x"
		}]
	],
	aliases: ["users-2"]
};
Ae.node;
var je = j(Ae), Me = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), Ne = /* @__PURE__ */ o(((e, t) => {
	t.exports = Me();
})), Pe = /* @__PURE__ */ (0, D.createContext)({});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-constant.mjs
function Fe(e) {
	let t = (0, D.useRef)(null);
	return t.current === null && (t.current = e()), t.current;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs
var Ie = typeof window < "u" ? D.useLayoutEffect : D.useEffect, Le = /* @__PURE__ */ (0, D.createContext)(null);
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/array.mjs
function Re(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function ze(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/clamp.mjs
var Be = (e, t, n) => n > t ? t : n < e ? e : n, Ve = {}, He = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), Ue = (e) => typeof e == "object" && !!e, We = (e) => /^0[^.\s]+$/u.test(e);
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function Ge(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/noop.mjs
var Ke = /* @__NO_SIDE_EFFECTS__ */ (e) => e, qe = (...e) => e.reduce((e, t) => (n) => t(e(n))), Je = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, Ye = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return Re(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		ze(this.subscriptions, e);
	}
	notify(e, t, n) {
		let r = this.subscriptions.length;
		if (r) {
			if (r === 1) this.subscriptions[0](e, t, n);
			else for (let i = 0; i < r; i++) {
				let r = this.subscriptions[i];
				r && r(e, t, n);
			}
		}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
}, Xe = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, Ze = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, Qe = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, $e = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, et = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function tt(e, t, n, r) {
	return e === t && n === r ? Ke : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = et(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (et(s + 1e-7, e, n) - i - r);
		}
		return et(s, t, r);
	};
}
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var nt = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, rt = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), it = /*@__PURE__*/ tt(.33, 1.53, .69, .99), at = /*@__PURE__*/ rt(it), ot = /*@__PURE__*/ nt(at), st = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * at(e) : .5 * (2 - 2 ** (-10 * (e - 1))), ct = (e) => 1 - Math.sin(Math.acos(e)), lt = /* @__PURE__ */ rt(ct), ut = /* @__PURE__ */ nt(ct), dt = /*@__PURE__*/ tt(.42, 0, 1, 1), ft = /*@__PURE__*/ tt(0, 0, .58, 1), pt = /*@__PURE__*/ tt(.42, 0, .58, 1), mt = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function ht(e, t) {
	return /* @__PURE__ */ mt(e) ? e[$e(0, e.length, t)] : e;
}
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var gt = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", _t = {
	linear: Ke,
	easeIn: dt,
	easeInOut: pt,
	easeOut: ft,
	circIn: ct,
	circInOut: ut,
	circOut: lt,
	backIn: at,
	backInOut: ot,
	backOut: it,
	anticipate: st
}, vt = (e) => typeof e == "string", yt = (e) => {
	if (/* @__PURE__ */ gt(e)) {
		let [t, n, r, i] = e;
		return /* @__PURE__ */ tt(t, n, r, i);
	}
	return vt(e) ? _t[e] : e;
}, bt = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, xt;
function St() {
	xt = void 0;
}
var I = {
	now: () => (xt === void 0 && I.set(bt.isProcessing || Ve.useManualTiming ? bt.timestamp : performance.now()), xt),
	set: (e) => {
		xt = e, queueMicrotask(St);
	}
}, Ct = (e) => Math.round(e * 1e5) / 1e5, wt = (e) => (t) => typeof t == "string" && t.startsWith(e), Tt = /*@__PURE__*/ wt("--"), Et = /*@__PURE__*/ wt("var(--"), Dt = (e) => Et(e) ? Ot.test(e.split("/*")[0].trim()) : !1, Ot = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function kt(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var At = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => e
}, jt = {
	...At,
	transform: (e) => Be(0, 1, e)
}, Mt = {
	...At,
	default: 1
}, Nt = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/is-nullish.mjs
function Pt(e) {
	return e == null;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
var Ft = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, It = (e, t) => (n) => !!(typeof n == "string" && Ft.test(n) && n.startsWith(e) || t && !Pt(n) && Object.prototype.hasOwnProperty.call(n, t)), Lt = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(Nt);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, Rt = (e) => Be(0, 255, e), zt = {
	...At,
	transform: (e) => Math.round(Rt(e))
}, Bt = {
	test: /*@__PURE__*/ It("rgb", "red"),
	parse: /*@__PURE__*/ Lt("red", "green", "blue"),
	transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + zt.transform(e) + ", " + zt.transform(t) + ", " + zt.transform(n) + ", " + Ct(jt.transform(r)) + ")"
}, Vt = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
};
function Ht(e) {
	let t = e.length > 5 ? 2 : 1, n = Vt(e, 3, t);
	return {
		red: parseInt(Vt(e, 0, t), 16),
		green: parseInt(Vt(e, 1, t), 16),
		blue: parseInt(Vt(e, 2, t), 16),
		alpha: n ? parseInt(n, 16) / 255 : 1
	};
}
var Ut = {
	test: /*@__PURE__*/ It("#"),
	parse: Ht,
	transform: Bt.transform
}, Wt = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), Gt = /*@__PURE__*/ Wt("deg"), Kt = /*@__PURE__*/ Wt("%"), L = /*@__PURE__*/ Wt("px"), R = /*@__PURE__*/ Wt("vh"), qt = /*@__PURE__*/ Wt("vw"), Jt = {
	...Kt,
	parse: (e) => Kt.parse(e) / 100,
	transform: (e) => Kt.transform(e * 100)
}, Yt = {
	test: /*@__PURE__*/ It("hsl", "hue"),
	parse: /*@__PURE__*/ Lt("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + Kt.transform(Ct(t)) + ", " + Kt.transform(Ct(n)) + ", " + Ct(jt.transform(r)) + ")"
}, Xt = {
	test: (e) => Bt.test(e) || Ut.test(e) || Yt.test(e),
	parse: (e) => Bt.test(e) ? Bt.parse(e) : Yt.test(e) ? Yt.parse(e) : Ut.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Bt.transform(e) : Yt.transform(e),
	getAnimatableNone: (e) => {
		let t = Xt.parse(e);
		return t.alpha = 0, Xt.transform(t);
	}
}, Zt = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, Qt = /*@__PURE__*/ new RegExp(Nt.source), $t = /*@__PURE__*/ new RegExp(Zt.source, "i");
function en(e) {
	return isNaN(e) && typeof e == "string" && (Qt.test(e) || $t.test(e));
}
var tn = "number", nn = "color", rn = "var", an = "var(", on = "${}", sn = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
function cn(e) {
	let t = e.toString();
	return Qt.test(t) || $t.test(t);
}
function ln(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(sn, (e) => (Xt.test(e) ? (r.color.push(a), i.push(nn), n.push(Xt.parse(e))) : e.startsWith(an) ? (r.var.push(a), i.push(rn), n.push(e)) : (r.number.push(a), i.push(tn), n.push(parseFloat(e))), ++a, on)).split(on),
		indexes: r,
		types: i
	};
}
function un(e) {
	return ln(e).values;
}
function dn({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === tn ? Ct(r[a]) : e === nn ? Xt.transform(r[a]) : r[a];
		}
		return i;
	};
}
function fn(e) {
	return dn(ln(e));
}
var pn = (e) => typeof e == "number" ? 0 : Xt.test(e) ? Xt.getAnimatableNone(e) : e, mn = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : pn(e);
function hn(e) {
	let t = ln(e);
	return dn(t)(t.values.map((e, n) => mn(e, t.split[n])));
}
var gn = {
	test: en,
	parse: un,
	createTransformer: fn,
	getAnimatableNone: hn
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function _n(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function vn({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = _n(s, r, e + 1 / 3), a = _n(s, r, e), o = _n(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function yn(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/number.mjs
var z = (e, t, n) => e + (t - e) * n, bn = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, xn = [
	Ut,
	Bt,
	Yt
], Sn = (e) => xn.find((t) => t.test(e));
function Cn(e) {
	let t = Sn(e);
	if (!t) return !1;
	let n = t.parse(e);
	return t === Yt && (n = vn(n)), n;
}
var wn = (e, t) => {
	let n = Cn(e), r = Cn(t);
	if (!n || !r) return yn(e, t);
	let i = { ...n };
	return (e) => (i.red = bn(n.red, r.red, e), i.green = bn(n.green, r.green, e), i.blue = bn(n.blue, r.blue, e), i.alpha = z(n.alpha, r.alpha, e), Bt.transform(i));
}, Tn = /* @__PURE__ */ new Set(["none", "hidden"]);
function En(e, t) {
	return Tn.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function Dn(e, t) {
	return (n) => z(e, t, n);
}
function On(e) {
	return typeof e == "number" ? Dn : typeof e == "string" ? Dt(e) ? yn : Xt.test(e) ? wn : Mn : Array.isArray(e) ? kn : typeof e == "object" ? Xt.test(e) ? wn : An : yn;
}
function kn(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => On(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function An(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = On(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function jn(e, t) {
	let n = [], r = {
		color: 0,
		var: 0,
		number: 0
	};
	for (let i = 0; i < t.values.length; i++) {
		let a = t.types[i], o = e.indexes[a][r[a]], s = e.values[o] ?? 0;
		n[i] = s, r[a]++;
	}
	return n;
}
var Mn = (e, t) => {
	let n = ln(e), r = ln(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? Tn.has(e) && !r.values.length || Tn.has(t) && !n.values.length ? En(e, t) : qe(kn(jn(n, r), r.values), dn(r)) : yn(e, t);
}, Nn = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function Pn(e, t) {
	let n = Nn.exec(e);
	if (!n) return;
	let r = Nn.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => Ct(z(a, o, e)) + i;
}
function Fn(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return z(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = Pn(e, t);
		if (n) return n;
	}
	return On(e)(e, t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/order.mjs
var In = [
	"setup",
	"read",
	"resolveKeyframes",
	"preUpdate",
	"update",
	"preRender",
	"render",
	"postRender"
];
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/render-step.mjs
function Ln(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a, o = /* @__PURE__ */ new Set(), s = {
		delta: 0,
		timestamp: 0,
		isProcessing: !1
	};
	function c(t) {
		o.has(t) && (n.add(t), e()), (a = t)(s);
	}
	let l = {
		schedule: (e, i = !1, s = !1) => {
			let c = s && r, l = c ? t : n;
			return i && o.add(e), c && e !== a && l.delete(e), l.add(e), e;
		},
		cancel: (e) => {
			n.delete(e), o.delete(e);
		},
		process: (e) => {
			if (s = e, r) {
				i = !0;
				return;
			}
			r = !0;
			let o = t;
			t = n, n = o, t.forEach(c), t.clear(), a = void 0, r = !1, i && (i = !1, l.process(e));
		}
	};
	return l;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/batcher.mjs
var Rn = 40;
function zn(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = In.reduce((e, t) => (e[t] = Ln(a), e), {}), { setup: s, read: c, resolveKeyframes: l, preUpdate: u, update: d, preRender: f, render: p, postRender: m } = o, h = () => {
		let a = Ve.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, Rn), 1)), n.timestamp = o, n.isProcessing = !0, s.process(n), c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), n.isProcessing = !1, r && t && (i = !1, e(h));
	}, g = () => {
		r = !0, i = !0, n.isProcessing || e(h);
	};
	return {
		schedule: In.reduce((e, t) => {
			let n = o[t];
			return e[t] = (e, t = !1, i = !1) => (r || g(), n.schedule(e, t, i)), e;
		}, {}),
		cancel: (e) => {
			for (let t = 0; t < In.length; t++) o[In[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/frame.mjs
var { schedule: B, cancel: Bn, steps: Vn } = /* @__PURE__ */ zn(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ke, !0, bt), Hn = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => B.update(t, e),
		stop: () => Bn(t),
		now: () => bt.isProcessing ? bt.timestamp : I.now()
	};
}, Un = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, Wn = 2e4;
function Gn(e, t = 50, n = Wn, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function Kn(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(Gn(o), Wn);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ Ze(s)
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var qn = 100, Jn = 10, Yn = 1, Xn = 800, Zn = .3, Qn = .3, $n = .01, er = 2, tr = .005, nr = .5, rr = .01, ir = 10, ar = .05, or = (e) => e < 0 ? 1 / Math.max(1 + e, ar) : Math.max(1 - e, ar);
function sr(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return ur((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function cr(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var lr = 12;
function ur(e, t, n) {
	let r = n;
	for (let n = 1; n < lr; n++) r -= e(r) / t(r);
	return r;
}
var dr = .001;
function fr({ duration: e = Xn, bounce: t = Zn }) {
	let n, r, i = or(t);
	e = Be(rr, ir, /* @__PURE__ */ Ze(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = cr(t, i), o = Math.exp(-r);
		return dr - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = cr(t * t, i);
		return (-n(t) + dr > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = ur(n, r, a), s = o * sr(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ Xe(e)
	};
}
var pr = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function mr(e, t) {
	if (pr(e, t)) return e;
}
function hr(e) {
	let t = mr(e.stiffness), n = mr(e.damping, !0), r = mr(e.mass), i = {
		...e,
		stiffness: t ?? qn,
		damping: n ?? Jn,
		mass: r ?? Yn,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = or(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * sr(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, fr(i)), i.isResolvedFromDuration = !0;
		pr(i.stiffness) && pr(i.damping, !0) || (i.stiffness = qn, i.damping = Jn);
	}
	return i;
}
function gr(e = Qn, t = Zn) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = hr({ ...n }), f = (e) => u ? 0 : -/* @__PURE__ */ Ze(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ Ze(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? $n : er), g.restDelta = n.restDelta || (e ? tr : nr);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = cr(m, p), t = {
			A: 0,
			sinC: 0,
			cosC: 0,
			t: -1,
			env: 0,
			sin: 0,
			cos: 0
		};
		b = () => {
			t.A = (g.velocity + h * g.delta) / e, t.sinC = h * t.A + g.delta * e, t.cosC = h * g.delta - t.A * e;
		};
		let n = (n) => {
			n !== t.t && (t.t = n, t.env = Math.exp(-h * n), t.sin = Math.sin(e * n), t.cos = Math.cos(e * n));
		};
		v = (e) => (n(e), g.target - t.env * (t.A * t.sin + g.delta * t.cos)), y = (e) => (n(e), t.env * (t.sinC * t.sin + t.cosC * t.cos));
	} else if (p === 1) {
		v = (e) => g.target - Math.exp(-m * e) * (g.delta + (g.velocity + m * g.delta) * e);
		let e = { C: 0 };
		b = () => {
			e.C = g.velocity + m * g.delta;
		}, y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity);
	} else {
		let e = m * Math.sqrt(p * p - 1), t = h - e, n = h + e, r = e < 1 || d ? 1e400 : 300 / e, i = (e, t) => Math.exp(t > r ? (h - e) * r - h * t : -e * t), a = {
			S: 0,
			F: 0
		};
		b = () => {
			let t = (g.velocity + h * g.delta) / e;
			a.S = (g.delta + t) / 2, a.F = (g.delta - t) / 2;
		}, v = (e) => g.target - a.S * i(t, e) - a.F * i(n, e), y = (e) => t * a.S * i(t, e) + n * a.F * i(n, e);
	}
	b();
	let x = u && l || null, S = {
		calculatedDuration: x,
		retarget: (e, t) => {
			g.target = e[e.length - 1], g.delta = g.target - e[0], g.velocity = f(t), n.restSpeed && n.restDelta || _(), S.calculatedDuration = x, a.done = !1, b();
		},
		velocity: (e) => /* @__PURE__ */ Xe(y(e)),
		next: (e) => {
			let t = v(e);
			if (u) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ Xe(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(Gn(S), Wn), t = Un((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var _r = /* @__PURE__ */ Object.assign(gr, { applyToOptions: (e) => {
	let t = Kn(e, 100, gr);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ Xe(t.duration), e.type = "keyframes", e;
} });
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function vr({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = _r({
			keyframes: [f.value, m(f.value)],
			velocity: -v(e) / r * 1e3,
			damping: i,
			stiffness: a,
			restDelta: l,
			restSpeed: u
		}));
	};
	return S(0), {
		calculatedDuration: null,
		next: (e) => {
			let t = !1;
			return !x && b === void 0 && (t = !0, y(e), S(e)), b !== void 0 && e >= b ? x.next(e - b) : (!t && y(e), f);
		}
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/interpolate.mjs
function yr(e, t, n) {
	let r = [], i = Ve.mix || Fn, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = qe(Array.isArray(t) ? t[o] || Ke : t, a)), r.push(a);
	}
	return r;
}
function br(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = yr(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ Je(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(Be(e[0], e[a - 1], t)) : l;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function xr(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ Je(0, t, r);
		e.push(z(n, 1, i));
	}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function Sr(e) {
	let t = [0];
	return xr(t, e.length - 1), t;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function Cr(e, t) {
	return e.map((e) => e * t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function wr(e, t) {
	return e.map(() => t || pt).splice(0, e.length - 1);
}
function Tr({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }) {
	let a = typeof t[0] == "number" ? void 0 : i, o = /* @__PURE__ */ mt(r) ? r.map(yt) : yt(r) || pt, s = {
		done: !1,
		value: t[0]
	}, c = -1;
	if (!a) {
		for (let e = 1; e < t.length; e++) if (t[e] !== t[e - 1]) {
			if (c >= 0) {
				c = -2;
				break;
			}
			c = e - 1;
		}
	}
	if (c >= 0) {
		let r = n && n.length === t.length ? n : Sr(t), i = r[c] * e, a = r[c + 1] * e, l = t[c], u = t[c + 1], d = Array.isArray(o) ? o[c] : o, f = (Ve.mix || Fn)(l, u), p = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (s.value = c && t < i ? f(0) : c < p && (t >= a || !e) ? typeof u == "number" ? u : f(1) : f(d(t >= a || !e ? 1 : t <= i ? 0 : (t - i) / (a - i))), s.done = t >= e, s)
		};
	}
	let l = br(Cr(n && n.length === t.length ? n : Sr(t), e), t, {
		ease: Array.isArray(o) ? o : wr(t, o),
		mixer: a
	});
	return {
		calculatedDuration: e,
		next: (t) => (s.value = l(t), s.done = t >= e, s)
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
var Er = 5;
function Dr(e, t, n) {
	let r = Math.max(t - Er, 0);
	return /* @__PURE__ */ Qe(n - e(r), t - r);
}
function Or(e, t, n = 0) {
	return t <= 0 ? n : e.velocity ? e.velocity(t) : Dr((t) => e.next(t).value, t, e.next(t).value);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function kr(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var Ar = {
	decay: vr,
	inertia: vr,
	tween: Tr,
	keyframes: Tr,
	spring: _r
};
function jr(e) {
	typeof e.type == "string" && (e.type = Ar[e.type]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var Mr = 40, Nr = (e, t) => t - e > Mr && !Ve.useManualTiming ? t : e;
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function Pr(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: I.now(),
		frameTimestamp: bt.timestamp,
		frameIsProcessing: bt.isProcessing
	};
}
function Fr(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...Pr("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
function Ir(e, t) {
	let n = globalThis.__MOTION_INSPECT__;
	if (n) try {
		n({
			...Pr("layout-animation-start", e),
			node: t
		});
	} catch {}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var Lr = class {
	constructor() {
		this.isResolved = !1;
	}
	get finished() {
		return this._finished ||= this.isResolved ? Promise.resolve() : new Promise((e) => {
			this._resolve = e;
		}), this._finished;
	}
	updateFinished() {
		this._finished = this._resolve = void 0, this.isResolved = !1;
	}
	notifyFinished() {
		this.isResolved = !0, this._resolve?.();
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
}, Rr = (e) => e / 100, zr = (e) => Math.round(e * 1e4) / 1e4, Br = class extends Lr {
	constructor(e) {
		super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
			done: !1,
			value: void 0
		}, this.stop = () => {
			let { motionValue: e } = this.options, t = I.now();
			e && e.updatedAt !== t && this.tick(e.updatedAt = t), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
		}, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), Fr(this, this.options);
	}
	initAnimation() {
		let { options: e } = this;
		jr(e);
		let { type: t = Tr, repeat: n = 0, repeatDelay: r = 0, repeatType: i, velocity: a = 0 } = e, { keyframes: o } = e, s = t || Tr;
		this.mixKeyframes = void 0, s !== Tr && typeof o[0] != "number" && (this.mixKeyframes = qe(Rr, e.mixer?.(o[0], o[1]) || Fn(o[0], o[1])), o = [0, 100]);
		let c = s(o === e.keyframes ? e : {
			...e,
			keyframes: o
		});
		i === "mirror" && (this.mirroredGenerator = s({
			...e,
			keyframes: [...o].reverse(),
			velocity: -a
		})), c.calculatedDuration === null && (c.calculatedDuration = Gn(c));
		let { calculatedDuration: l } = c;
		this.calculatedDuration = l, this.resolvedDuration = l + r, this.totalDuration = this.resolvedDuration * (n + 1) - r, this.generator = c;
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	tick(e, t = !1) {
		let { generator: n, totalDuration: r, calculatedDuration: i } = this;
		if (this.startTime === null) return n.next(0);
		let { delay: a = 0, keyframes: o, type: s, onUpdate: c, finalKeyframe: l } = this.options;
		this.startTime === this.pendingStartTime && (this.startTime = Nr(this.startTime, e)), this.pendingStartTime = void 0, this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
		let u = this.currentTime - a * (this.playbackSpeed >= 0 ? 1 : -1), d = this.playbackSpeed >= 0 ? u < 0 : u > r;
		this.currentTime = Math.max(u, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = r);
		let f = this.generate(this.currentTime, d), { done: p } = f;
		d || (p = this.playbackSpeed >= 0 ? i < 1e400 ? this.currentTime >= r : p : this.currentTime <= 0);
		let m = this.holdTime === null && (this.state === "finished" || this.state === "running" && p);
		return m && s !== vr && (f.value = kr(o, this.options, l, this.speed)), c && c(f.value), m && this.finish(), f;
	}
	at(e) {
		return this.holdTime ?? zr((e - this.startTime) * this.playbackSpeed);
	}
	sampleAt(e, t) {
		let { options: n, totalDuration: r } = this, i = this.at(e) - (n.delay || 0);
		return i >= r && n.type !== vr ? kr(n.keyframes, n, t ? void 0 : n.finalKeyframe) : this.generate(Math.max(i, 0), i < 0).value;
	}
	generate(e, t) {
		let { generator: n, totalDuration: r, mixKeyframes: i, mirroredGenerator: a, resolvedDuration: o } = this, { keyframes: s, repeat: c, repeatType: l, repeatDelay: u } = this.options, d = e, f = n;
		if (c) {
			let t = Math.min(e, r) / o, n = Math.floor(t), i = t % 1;
			!i && t >= 1 && (i = 1), i === 1 && n--, n = Math.min(n, c + 1), n % 2 && (l === "reverse" ? (i = 1 - i, u && (i -= u / o)) : l === "mirror" && (f = a)), d = Be(0, 1, i) * o;
		}
		let p;
		return t ? (this.delayState.value = s[0], p = this.delayState) : p = f.next(d), i && !t && (p.value = i(p.value)), p;
	}
	get duration() {
		return /* @__PURE__ */ Ze(this.calculatedDuration);
	}
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ Ze(this.options.delay ?? 0);
	}
	get time() {
		return /* @__PURE__ */ Ze(this.currentTime);
	}
	set time(e) {
		this.state === "finished" && this.updateFinished(), e = /* @__PURE__ */ Xe(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
	}
	getGeneratorVelocity() {
		return Or(this.generator, this.currentTime, this.options.velocity);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		let t = this.playbackSpeed !== e;
		t && this.driver && this.updateTime(I.now()), this.playbackSpeed = e, t && this.driver && (this.time = /* @__PURE__ */ Ze(this.currentTime));
	}
	play() {
		if (this.isStopped) return;
		let { driver: e = Hn, startTime: t } = this.options;
		this.driver ||= e((e) => this.tick(e)), this.options.onPlay?.();
		let n = this.driver.now();
		this.state === "finished" ? (this.updateFinished(), this.startTime = n) : this.holdTime === null ? this.startTime ||= t ?? (this.pendingStartTime = n) : this.startTime = n - this.holdTime / (this.playbackSpeed || 1), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
	}
	pause() {
		this.state = "paused", this.updateTime(I.now()), this.holdTime = this.currentTime;
	}
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
	}
	finish() {
		this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
	}
	cancel() {
		this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
	}
	teardown() {
		this.state = "idle", this.driver?.stop(), this.driver = void 0, this.startTime = this.holdTime = null;
	}
	sample(e) {
		return this.startTime = 0, this.tick(e, !0);
	}
	attachTimeline(e) {
		return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
	}
}, Vr = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function Hr(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(Nt) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!Vr.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var Ur = /\b([a-z-]*)\(.*?\)/gu, Wr = {
	...gn,
	getAnimatableNone: (e) => {
		let t = e.match(Ur);
		return t ? t.map(Hr).join(" ") : e;
	}
}, Gr = {
	...gn,
	getAnimatableNone: (e) => {
		let t = gn.parse(e);
		return gn.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
			...e,
			alpha: 1
		} : e));
	}
}, Kr = {
	...At,
	transform: Math.round
}, qr = {
	rotate: Gt,
	pathRotation: Gt,
	rotateX: Gt,
	rotateY: Gt,
	rotateZ: Gt,
	scale: Mt,
	scaleX: Mt,
	scaleY: Mt,
	scaleZ: Mt,
	skew: Gt,
	skewX: Gt,
	skewY: Gt,
	distance: L,
	translateX: L,
	translateY: L,
	translateZ: L,
	x: L,
	y: L,
	z: L,
	perspective: L,
	transformPerspective: L,
	opacity: jt,
	originX: Jt,
	originY: Jt,
	originZ: L
}, Jr = {
	borderWidth: L,
	borderTopWidth: L,
	borderRightWidth: L,
	borderBottomWidth: L,
	borderLeftWidth: L,
	borderRadius: L,
	borderTopLeftRadius: L,
	borderTopRightRadius: L,
	borderBottomRightRadius: L,
	borderBottomLeftRadius: L,
	width: L,
	maxWidth: L,
	height: L,
	maxHeight: L,
	top: L,
	right: L,
	bottom: L,
	left: L,
	inset: L,
	insetBlock: L,
	insetBlockStart: L,
	insetBlockEnd: L,
	insetInline: L,
	insetInlineStart: L,
	insetInlineEnd: L,
	padding: L,
	paddingTop: L,
	paddingRight: L,
	paddingBottom: L,
	paddingLeft: L,
	paddingBlock: L,
	paddingBlockStart: L,
	paddingBlockEnd: L,
	paddingInline: L,
	paddingInlineStart: L,
	paddingInlineEnd: L,
	margin: L,
	marginTop: L,
	marginRight: L,
	marginBottom: L,
	marginLeft: L,
	marginBlock: L,
	marginBlockStart: L,
	marginBlockEnd: L,
	marginInline: L,
	marginInlineStart: L,
	marginInlineEnd: L,
	fontSize: L,
	backgroundPositionX: L,
	backgroundPositionY: L,
	...qr,
	zIndex: Kr,
	fillOpacity: jt,
	strokeOpacity: jt,
	numOctaves: Kr
}, Yr = {
	...Jr,
	color: Xt,
	backgroundColor: Xt,
	outlineColor: Xt,
	fill: Xt,
	stroke: Xt,
	borderColor: Xt,
	borderTopColor: Xt,
	borderRightColor: Xt,
	borderBottomColor: Xt,
	borderLeftColor: Xt,
	filter: Wr,
	WebkitFilter: Wr,
	mask: Gr,
	WebkitMask: Gr
}, Xr = (e) => Yr[e], Zr = /*@__PURE__*/ new Set([Wr, Gr]), Qr, $r, ei;
function ti(e, t) {
	if (e === Qr && t === $r) return ei;
	let n = Xr(e);
	return Zr.has(n) || (n = gn), ei = n.getAnimatableNone ? n.getAnimatableNone(t) : void 0, Qr = e, $r = t, ei;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function ni(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
var ri = (e) => e * 180 / Math.PI, ii = (e) => oi(ri(Math.atan2(e[1], e[0]))), ai = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: ii,
	rotateZ: ii,
	skewX: (e) => ri(Math.atan(e[1])),
	skewY: (e) => ri(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, oi = (e) => (e %= 360, e < 0 && (e += 360), e), si = ii, ci = (e) => Math.hypot(e[0], e[1]), li = (e) => Math.hypot(e[4], e[5]), ui = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: ci,
	scaleY: li,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (ci(e) + li(e)) / 2,
	rotateX: (e) => oi(ri(Math.atan2(e[6], e[5]))),
	rotateY: (e) => oi(ri(Math.atan2(-e[2], e[0]))),
	rotateZ: si,
	rotate: si,
	skewX: (e) => ri(Math.atan(e[4])),
	skewY: (e) => ri(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function di(e) {
	return +!!e.includes("scale");
}
function fi(e, t) {
	if (!e || e === "none") return di(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return di(t);
	let r = (n[1] ? ui : ai)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var pi = (e, t) => {
	let { transform: n = "none" } = getComputedStyle(e);
	return fi(n, t);
}, mi = [
	"transformPerspective",
	"x",
	"y",
	"z",
	"translateX",
	"translateY",
	"translateZ",
	"scale",
	"scaleX",
	"scaleY",
	"scaleZ",
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skew",
	"skewX",
	"skewY"
], hi = /* @__PURE__ */ new Set([...mi, "pathRotation"]), gi = (e) => e === At || e === L, _i = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), vi = /* @__PURE__ */ mi.filter((e) => !_i.has(e));
function yi(e) {
	let t = [];
	return vi.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = +!!n.startsWith("scale");
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var bi = /* @__PURE__ */ new Set(["bottom", "right"]);
function xi(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var Si = ({ transform: e }) => fi(e, "x"), Ci = ({ transform: e }) => fi(e, "y"), wi = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => xi(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => xi(e, i, "y", t, n, r),
	top: ({ top: e }) => parseFloat(e),
	left: ({ left: e }) => parseFloat(e),
	bottom: ({ top: e }, t) => {
		let { y: n } = t();
		return parseFloat(e) + (n.max - n.min);
	},
	right: ({ left: e }, t) => {
		let { x: n } = t();
		return parseFloat(e) + (n.max - n.min);
	},
	x: Si,
	y: Ci,
	translateX: Si,
	translateY: Ci
}, Ti = /* @__PURE__ */ new Set(), Ei = !1, Di = !1, Oi = !1;
function ki() {
	if (Di) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		Ti.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), bi.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = yi(e);
			t.length && (r.set(e, t), e.render());
		}), e.forEach((e) => e.measureInitialState()), t.forEach((e) => {
			e.render();
			let t = r.get(e);
			t && t.forEach(([t, n]) => {
				e.getValue(t)?.set(n);
			});
		}), e.forEach((e) => e.measureEndState()), e.forEach((e) => {
			e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
		});
	}
	Di = !1, Ei = !1, Ti.forEach((e) => e.complete(Oi)), Ti.clear();
}
function Ai() {
	Ti.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (Di = !0);
	});
}
function ji() {
	Oi = !0, Ai(), ki(), Oi = !1;
}
function Mi(e, t, n) {
	if (typeof e == "string") {
		if (He(e) || We(e)) return parseFloat(e);
		if (!gn.test(e) && gn.test(n)) return ti(t, n);
	}
	return e ?? void 0;
}
var Ni = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (Ti.add(this), Ei || (Ei = !0, B.read(Ai), B.resolveKeyframes(ki))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = Mi(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]);
		}
		ni(e);
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Ti.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (Ti.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
}, Pi = (e) => e.startsWith("--");
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/style-set.mjs
function Fi(e, t, n) {
	Pi(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var Ii = {};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function Li(e, t) {
	let n = /* @__PURE__ */ Ge(e);
	return () => Ii[t] ?? n();
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var Ri = /* @__PURE__ */ Li(() => window.ScrollTimeline !== void 0, "scrollTimeline"), zi = /*@__PURE__*/ Li(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), Bi = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, Vi = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ Bi([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ Bi([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ Bi([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ Bi([
		.33,
		1.53,
		.69,
		.99
	])
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function Hi(e, t) {
	if (e) return typeof e == "function" ? zi() ? Un(e, t) : "ease-out" : /* @__PURE__ */ gt(e) ? Bi(e) : Array.isArray(e) ? e.map((e) => Hi(e, t) || Vi.easeOut) : Vi[e];
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function Ui(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o = "loop", ease: s = "easeOut", times: c } = {}, l = void 0) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = Hi(s, i);
	Array.isArray(d) && (u.easing = d);
	let f = {
		delay: r,
		duration: i,
		easing: Array.isArray(d) ? "linear" : d,
		fill: "both",
		iterations: a + 1,
		direction: o === "reverse" ? "alternate" : "normal"
	};
	return l && (f.pseudoElement = l), e.animate(u, f);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function Wi(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function Gi({ type: e, ...t }) {
	return Wi(e) && zi() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var Ki = class extends Lr {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a = !1, finalKeyframe: o, onComplete: s } = e;
		this.isPseudoElement = !!i, this.allowFlatten = a, this.options = e;
		let c = Gi(e);
		this.animation = Ui(t, n, r, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
			if (this.animation.onfinish = null, this.finishedTime = this.time, !i) {
				let e = kr(r, this.options, o, this.speed);
				this.updateMotionValue?.(e), Fi(t, n, e), this.animation.cancel();
			}
			s?.(), this.notifyFinished();
		}, Fr(this, e, c);
	}
	play() {
		this.isStopped || (this.manualStartTime = null, this.animation.onfinish = this.onFinish, this.animation.play(), this.state === "finished" && this.updateFinished());
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.isStopped || (this.animation.onfinish = this.onFinish), this.animation.finish?.();
	}
	cancel() {
		this.animation.onfinish = null;
		try {
			this.animation.cancel();
		} catch {}
	}
	stop() {
		this.isStopped || (this.isStopped = !0, this.state !== "idle" && this.finishedTime === null && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel()));
	}
	commitStyles() {
		let e = this.options?.element;
		!this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
	}
	get duration() {
		let e = this.animation.effect?.getComputedTiming?.().duration || 0;
		return /* @__PURE__ */ Ze(Number(e));
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ Ze(e);
	}
	get time() {
		return /* @__PURE__ */ Ze(Number(this.animation.currentTime) || 0);
	}
	set time(e) {
		let t = this.finishedTime !== null;
		this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Xe(e), t && (this.animation.pause(), this.updateFinished());
	}
	get speed() {
		return this.animation.playbackRate;
	}
	set speed(e) {
		e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
	}
	get state() {
		return this.finishedTime === null ? this.animation.playState : "finished";
	}
	get startTime() {
		return this.manualStartTime ?? Number(this.animation.startTime);
	}
	set startTime(e) {
		this.manualStartTime = this.animation.startTime = e;
	}
	attachTimeline({ timeline: e, onAttach: t, observe: n }) {
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = this.onFinish = null, e && Ri() ? (this.animation.timeline = e, t?.(this.animation), Ke) : n(this);
	}
}, qi = {
	anticipate: st,
	backInOut: ot,
	circInOut: ut
};
function Ji(e) {
	return e in qi;
}
function Yi(e) {
	typeof e.ease == "string" && Ji(e.ease) && (e.ease = qi[e.ease]);
}
var Xi = class extends Ki {
	constructor(e) {
		Yi(e), jr(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
	}
	elapsed() {
		return this.state === "running" ? (I.now() - this.startTime) * this.speed : this.time * 1e3;
	}
	sample(e) {
		if (!this.sampler) {
			let { motionValue: e, onUpdate: t, onComplete: n, onPlay: r, onStop: i, element: a, ...o } = this.options;
			this.sampler = new Br({
				...o,
				autoplay: !1
			}), this.sampler.stop();
		}
		return this.sampler.sample(Math.max(0, e)).value;
	}
	liveValue() {
		let { state: e } = this;
		if (e === "running" || e === "paused") return this.sample(this.elapsed());
	}
	updateMotionValue(e) {
		let { motionValue: t, element: n, name: r } = this.options;
		if (!t) return;
		if (e !== void 0) {
			t.set(e);
			return;
		}
		let { speed: i } = this, a = this.elapsed(), o = this.state === "running" && i ? Be(0, 10, a) : 0, s = this.sample(a);
		n && r && Fi(n, r, s), t.setWithVelocity(this.sample(a - o * Math.sign(i)), s, o / Math.abs(i || 1));
	}
}, Zi = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (gn.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function Qi(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function $i(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = Zi(i, t), s = Zi(a, t);
	return !o || !s ? !1 : Qi(e) || (n === "spring" || Wi(n)) && r;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function ea(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
var ta = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), na = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function ra(e) {
	for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && na.test(e[t])) return !0;
	return !1;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs
var V = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), ia = /* @__PURE__ */ new Set([
	"color",
	"backgroundColor",
	"outlineColor",
	"fill",
	"stroke",
	"borderColor",
	"borderTopColor",
	"borderRightColor",
	"borderBottomColor",
	"borderLeftColor"
]), aa = () => !Ve.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function oa(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o, keyframes: s } = e;
	if (!n || !(ta.has(n) || ia.has(n))) return !1;
	let c = t?.owner?.current;
	if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
	let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
	return aa() && (ta.has(n) || ia.has(n) && ra(s)) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && a !== 0 && o !== "inertia" && !V(e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
var sa = (e, t) => t && typeof e == "number" ? t.transform(e) : e, ca = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, la = mi.length, ua = {}, da = (e, t, n = sa(t, qr[e])) => (ua[e] || (ua[e] = (ca[e] || e) + "(")) + n + ")", fa = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function pa(e, t, n) {
	let r = "";
	for (let i = 0; i < la; i++) {
		let a = mi[i], o = e[a];
		if (o === void 0) continue;
		let s = n && (t[a] = sa(o, Jr[a]));
		fa(a, o) || (r += da(a, o, s || void 0) + " ");
	}
	let i = e.pathRotation;
	return i && (r += da("rotate", i)), r = r.trim(), n ? n(t, r) : r || "none";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs
var ma = /* @__PURE__ */ new WeakMap(), ha = 200, ga = .001, _a = .1, va = .001, ya = 100, ba = 100, xa = /* @__PURE__ */ new Set([
	"linear",
	"easeIn",
	"easeOut",
	"easeInOut"
]), Sa = (e) => xa.has(e), Ca = /* @__PURE__ */ new WeakMap(), wa = (e, t) => {
	let n = Ca.get(e);
	return n?.[0] !== t && (n = [t, "linear(" + Sr(Array(t + 1)).map((t) => zr(e(t)) + " " + zr(t * 100) + "%") + ")"], Ca.set(e, n)), n[1];
}, Ta = (e, t) => Math.min(ha, Math.max(2, Math.ceil((t - e) / 10))), Ea = (e, t) => Math.abs(e - t) <= ga, Da = (e, t) => e - t, Oa = (e, t, n) => Sr(Array(n + 1)).map((n) => z(e, t, n)), ka = (e) => e.motionValue.owner, Aa = (e) => ma.get(e), ja = ({ state: e }) => e === "idle" || e === "finished", Ma = (e, t) => e.latestValues ? e.latestValues[t] : e.getValue(t)?.get(), Na = ({ name: e, motionValue: t }) => e && mi.includes(e) && t?.owner?.current instanceof HTMLElement && aa() && zi();
function Pa(e) {
	let t = ka(e), { onUpdate: n, transformTemplate: r } = t.getProps();
	return !e.isHandoff && !n && !e.hasOnUpdate && !r && e.type !== "inertia" && (Ma(t, "transform") || "none") === "none" && !Ma(t, "pathRotation") && !t.projection?.isProjecting() && !V(e);
}
var Fa = class {
	constructor(e, t, n, r) {
		this.element = e, this.update = t, this.makeDriver = n, this.animation = r;
	}
	get js() {
		return this.driver ||= this.makeDriver(this.update);
	}
	now() {
		return this.driver || this.makeDriver !== Hn ? this.js.now() : bt.isProcessing ? bt.timestamp : I.now();
	}
	start(e = !0) {
		let t = Aa(this.element);
		!t || t.isJS ? this.js.start(e) : t.schedule(!1, !e);
	}
	stopJS() {
		this.driver?.stop();
	}
	stop() {
		this.stopJS();
		let e = Aa(this.element);
		e && !e.isFinishing && e.release(this.animation);
	}
}, Ia, La = class extends Br {
	constructor(e) {
		let t = ka(e).current, { driver: n = Hn } = e, r, i = Pa(e);
		e.driver = (e) => new Fa(t, e, n, r), super(e), r = this;
		let a = this.driver;
		a && (a.animation = this), this.canAccelerate = i;
		let { stop: o } = this;
		this.stop = () => {
			this.isAccelerated() && this.sync(), o();
		};
	}
	offsets() {
		let { keyframes: e, times: t } = this.options;
		return t || (this.offsetsOf !== e && (this.offsetsOf = e, this.cachedOffsets = Sr(e)), this.cachedOffsets);
	}
	get group() {
		return Aa(ka(this.options).current);
	}
	get js() {
		return this.driver?.js;
	}
	stopJS() {
		this.driver?.stopJS();
	}
	get name() {
		return this.options.name;
	}
	timing() {
		let { startTime: e, speed: t, totalDuration: n } = this, { delay: r = 0, repeatType: i } = this.options;
		return this.holdTime === null ? n === 1e400 ? [e + r / t, this.resolvedDuration * (i === "loop" ? 1 : 2) / t || 1] : [e + (r + n) / t, 0] : [1e400, 0];
	}
	isAccelerated() {
		let { group: e, state: t } = this;
		return e?.tracks.has(this) && !e.isJS && this.canAccelerate && (t === "running" || t === "paused");
	}
	liveValue() {
		return this.isAccelerated() ? this.sampleAt(I.now()) : void 0;
	}
	tween() {
		let { keyframes: e, type: t, repeat: n, delay: r = 0 } = this.options, i = -1;
		if (n || t !== Tr || this.holdTime !== null) return;
		for (let t = 1; t < e.length; t++) if (e[t] !== e[t - 1]) {
			if (i >= 0) return;
			i = t - 1;
		}
		let { ease: a } = this.options;
		/* @__PURE__ */ mt(a) && (a = a[i]);
		let o = this.offsets(), s = (e) => this.startTime + (r + o[e] * this.totalDuration) / this.speed;
		if (i >= 0) {
			let e = /* @__PURE__ */ gt(a) ? Bi(a) : Sa(a) ? Vi[a] : yt(a);
			return [
				s(i),
				s(i + 1),
				typeof e == "string" || Ea(e(0), 0) && Ea(e(1), 1) ? e : void 0
			];
		}
	}
	boundaries(e, t) {
		let { startTime: n, speed: r, resolvedDuration: i, options: a } = this, { delay: o = 0, repeat: s = 0, repeatDelay: c = 0, repeatType: l, type: u } = a, d = (u || Tr) === Tr ? this.offsets() : [0, 1], f = n + o / r, p = [];
		if (this.holdTime !== null || !(i > 0)) return p;
		for (let n = Math.max(0, Math.floor((e - f) * r / i)); n <= s; n++) {
			let a = f + n * i / r;
			if (a > t) break;
			for (let o of d) {
				let s = a + (n % 2 && l && l !== "loop" ? 1 - o : o) * (i - c) / r;
				s > e && s < t && p.push(s);
			}
		}
		return p;
	}
	numberAt(e) {
		return parseFloat(this.sampleAt(e, !0));
	}
	sync() {
		let e = I.now(), t = this.sampleAt(e, !0);
		this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(e - 10, !0) : t, t, 10);
	}
	play() {
		this.isStopped || ((this.group || Ba(ka(this.options))).tracks.add(this), super.play());
	}
	pause() {
		super.pause(), this.isAccelerated() && this.group.schedule(!1);
	}
	complete() {
		super.complete();
		let { group: e } = this;
		e && !e.isJS && this.tick(I.now());
	}
	get time() {
		return this.isAccelerated() ? /* @__PURE__ */ Ze(Be(0, this.totalDuration, this.at(I.now()) - (this.options.delay || 0))) : super.time;
	}
	set time(e) {
		(Ia ??= Object.getOwnPropertyDescriptor(Br.prototype, "time").set).call(this, e);
	}
	attachTimeline(e) {
		return this.canAccelerate = !1, this.group?.demote(!0), super.attachTimeline(e);
	}
}, Ra, za = (e) => {
	Ra || queueMicrotask(() => {
		let e = Ra;
		Ra = void 0, e.forEach((e) => e());
	}), (Ra ||= []).push(e);
};
function Ba(e) {
	let t = e.current, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = {}, a = [], o = /* @__PURE__ */ new Map(), s = [], c = !1, l = !1, u = !1, d = !1, f = -1e400, p, m = 1e400, h, g = (e) => {
		for (let t of n) if (t.name === e) return !0;
	}, _ = (t, n) => {
		let o = {};
		for (let s of t === void 0 ? mi : a) {
			let a = r.get(s), c = t === void 0 ? Ma(e, s) : a ? a.sampleAt(n > t && !a.timing()[1] ? n : t) : i[s];
			c !== void 0 && (o[s] = c);
		}
		return o;
	}, v = (e, t) => {
		let n = "";
		for (let r in e) {
			let i = e[r];
			t && fa(r, i) || (n += da(r, i) + " ");
		}
		return (t ? n.trim() : n) || "none";
	}, y = (e, t) => v(_(e, t)), b = (e = _()) => {
		t.style.transform = v(e, !0);
	}, x = (e) => {
		e.onfinish = e.oncancel = null, e.cancel();
	}, S = (e = !0) => {
		clearTimeout(p), m = 1e400, h = void 0, e && b(), s.forEach(({ animation: e }) => x(e)), s = [];
	}, C = (e, n) => new Animation(new KeyframeEffect(t, e, n)), w = (e, t, n = 1e400) => {
		let r = {
			animation: e,
			offset: t,
			end: n
		};
		e.startTime = I.now() + t, n < 1e400 && (e.onfinish = () => {
			r.isDone = !0, s.some((e) => e.end === 1e400) && (x(e), s = s.filter((e) => e !== r)), M.schedule(!1);
		}), e.oncancel = () => s.includes(r) && M.demote(), s.push(r);
	}, T = (e, t, n) => {
		let r = (t, n) => Math.abs(e(n) - e(t)), i = r(t, n);
		for (; n - t > .01;) {
			let e = (t + n) / 2;
			r(t, e) > r(e, n) ? n = e : t = e;
		}
		return r(t, n) > i / 2 ? [t, n] : [];
	}, E = (e, t, n, r) => {
		let i = Ta(t, n);
		if (r.length * 4 > i) return;
		let a;
		for (let r of e) {
			let e = r.numberAt(t), i = (r.numberAt((t + n) / 2) - e) / (r.numberAt(n) - e);
			if (i === i) {
				if (a === void 0) a = i;
				else if (!Ea(i, a)) return;
			}
		}
		let o = Oa(t, n, i).concat(r).sort(Da), s = (e) => /* @__PURE__ */ Je(t, n, e), c, l;
		for (let n of e) {
			let e = n.numberAt(t), r = o.map((t) => n.numberAt(t) - e), i = r[r.length - 1], a = r.some((e) => Math.abs(e) * ga > Math.abs(i)) ? 0 : i, s = r.map((e) => a ? e / a : e);
			if (a && !c) c = s, l = (t) => (n.numberAt(t) - e) / a;
			else if (s.some((e, t) => !Ea(e, a && c[t]))) return;
		}
		if (!c || c.every((e, t) => Ea(e, s(o[t])))) return "linear";
		let u = [], d = (e, t = l(e)) => u.push(zr(t) + " " + zr(s(e) * 100) + "%");
		return c.forEach((e, t) => {
			t && Math.abs(e - c[t - 1]) > .2 && T(l, o[t - 1], o[t]).forEach((e) => d(e)), d(o[t], e);
		}), "linear(" + u + ")";
	}, D = (e, t, n, r) => {
		let i = [t], a = [], o = n, s = t;
		for (let r of e) {
			let e = r.tween();
			if (e?.[2] !== "linear") {
				let [i, c] = r.timing(), [l, u] = e || [t, c ? n : i];
				o = Math.min(o, l), s = Math.max(s, u), a.push(r);
			}
		}
		o = Math.max(t, o), s = Math.min(n, s);
		let c = (e, t) => a.every((n) => !(Math.abs(n.numberAt((e + t) / 2) - (n.numberAt(e) + n.numberAt(t)) / 2) > (n.name.startsWith("scale") ? va : _a))), l = (t, n, r) => {
			if (n - t < 1 || c(t, n)) i.push(n);
			else if (r < 4) l(t, (t + n) / 2, r + 1), l((t + n) / 2, n, r + 1);
			else {
				for (let r of e) i.push(...T((e) => r.numberAt(e), t, n));
				i.push(n);
			}
		}, u = s > o ? Oa(o, s, Math.ceil((s - o) / 100)) : [];
		u.push(n);
		for (let e of r) u.push(e, Math.min(e + .01, n));
		let d = t;
		for (let e of u.sort(Da)) e > d && l(d, e, 0), d = e;
		return i.sort(Da);
	}, O = (e) => {
		let t;
		for (let n of e) {
			let e = n.tween();
			if (!e || t && (Math.abs(e[0] - t[0]) > 1 || Math.abs(e[1] - t[1]) > 1)) return;
			t = [
				e[0],
				e[1],
				!t || e[2] === t[2] ? e[2] : void 0
			];
		}
		return t;
	}, k = (e, t, n, r, i = { fill: "both" }, a) => {
		let o = r ? [] : e.flatMap((e) => e.boundaries(t, n)), s = r || E(e, t, n, o), c = s ? [t, n] : D(e, t, n, o), l = c.map((e) => y(e, a)), u = { transform: l };
		return s || (u.offset = c.map((e) => /* @__PURE__ */ Je(t, n, e))), l.every((e) => e === l[0]) && (b(_(t, a)), u = null), C(u, {
			...i,
			duration: n - t,
			easing: s || "linear"
		});
	}, A = (e) => {
		let t = I.now() + e;
		t < m && (clearTimeout(p), m = t, p = setTimeout(() => {
			m = 1e400, M.schedule(!1);
		}, e));
	}, j = (t) => {
		let c = t, l = 0, u = 0, d = [], f = [], p = /* @__PURE__ */ new Set();
		r.clear(), o = /* @__PURE__ */ new Map();
		for (let e of n) {
			r.set(e.name, e);
			let [n, i] = e.timing(), a = n === 1e400;
			if (o.set(e, [
				e.at(t),
				e.speed,
				a
			]), !a) {
				if (e.speed < 0) return;
				if (i) {
					if (l) {
						let e = (n - u) / i;
						if (Math.abs(i - l) > 1 || Math.abs(e - Math.round(e)) * l > 1) return;
					} else l = i, u = n;
					f.push(e);
				} else p.add(n);
				d.push(e), c = Math.max(c, n);
			}
		}
		i = {}, a = mi.filter((t) => {
			if (r.has(t)) return !0;
			let n = i[t] = Ma(e, t);
			return n !== void 0 && !fa(t, n);
		}), S(!1);
		let m = !l && O(d);
		try {
			if (c > t) {
				let e;
				if (m && m[1] > t) {
					let [n, r, i] = m;
					if (n - t > ba) return d.forEach((e) => e.sync()), A(h = n - t - ba), !0;
					e = typeof i == "string" ? i : i ? wa(i, Ta(n, r)) : E(d, n, r, []), e && w(k(d, n, r, e, {
						fill: "both",
						endDelay: c - r
					}), n - t, c - n);
				}
				e || w(k(d, t, c), 0, c - t), p.forEach((e) => e < c - 1 && w(C(null, { duration: e - t }), 0, e - t));
			}
			if (l) {
				let e = u + Math.floor((c - u) / l) * l;
				w(k(f, e, e + l, void 0, {
					iterations: 1e400,
					iterationStart: (c - e) / l,
					fill: "forwards"
				}, c), c - t);
			}
		} catch {
			return;
		}
		return s.length || S(), !0;
	}, ee = (e, t) => {
		let r, i = 0;
		for (let t of n) {
			let n = o.get(t);
			if (!n) return !1;
			let [a, c, l] = n, u = t.at(e), d = t.timing()[0] === 1e400;
			if (l) {
				if (d && (u === a || !s.length)) continue;
				return !1;
			}
			let f = (u - a) / c, p = d ? 0 : t.speed / c;
			if (r === void 0) r = f, i = p;
			else if (Math.abs(f - r) > 1 || p !== i) return !1;
		}
		if (r === void 0) return !0;
		if (!s.length) {
			if (h === void 0 || t && i) return !1;
			if (i) {
				let e = (h - r) / i;
				if (e < 1) return !1;
				A(e);
			}
			return !0;
		}
		for (let { offset: e, end: n, isDone: i } of s) {
			let a = r - e;
			if (n < 1e400 && (i ? a < n - 1 : a < 0 && (t || e <= 0) || a >= n)) return !1;
		}
		for (let { animation: t, offset: n, isDone: a } of s) {
			if (a) continue;
			let o = r - n;
			i && t.updatePlaybackRate && t.playState === "running" && Math.abs(Number(t.currentTime) - o) < 20 ? t.playbackRate !== i && t.updatePlaybackRate(i) : i ? (t.playbackRate !== i && (t.playbackRate = i), t.startTime = e - o / i) : (t.startTime = null, t.currentTime = o);
		}
		return !0;
	}, te = () => !n.size && (u = !0, Aa(t) === M && ma.delete(t), M.isJS || S(), !0), ne = () => {
		let t = I.now();
		if (M.isJS || (M.isFinishing = !0, n.forEach((n) => {
			let [r, a] = n.timing();
			n.state === "running" && n.speed > 0 && !a && r <= t + 1 && (n.complete(), i[n.name] = Ma(e, n.name), o.has(n) || (c = !0));
		}), M.isFinishing = !1), l = !1, u || (n.forEach((e) => ja(e) && n.delete(e)), te())) return;
		for (let e of n) if (!e.canAccelerate) return M.demote(!0);
		M.isJS && (M.isJS = !1, c = !0, n.forEach((e) => e.stopJS()));
		let r = c, a = d;
		if (c = d = !1, r || !ee(t, a)) {
			if (a) {
				if (t - f < ya) return M.demote();
				f = t;
			}
			if (!j(t)) return M.demote();
		} else if (h !== void 0 && !a) return;
		n.forEach((e) => e.timing()[0] === 1e400 && e.sync());
	}, M = {
		tracks: n,
		isJS: !1,
		isFinishing: !1,
		schedule(e, t) {
			u || (c ||= e, d ||= !!t, l || (l = !0, bt.isProcessing ? B.render(ne, !1, !0) : za(ne)));
		},
		release(e) {
			ja(e) && n.delete(e), te() || M.schedule(!0);
		},
		check() {
			if (!M.isJS) {
				for (let t in i) if (Ma(e, t) !== i[t] && !g(t)) return M.schedule(!0, !0);
			}
		},
		demote(e) {
			if (!(M.isJS || u)) return n.forEach((t) => {
				t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
			}), M.isJS = !0, o = /* @__PURE__ */ new Map(), S(), n.forEach((e) => e.state === "running" && e.js?.start()), !0;
		}
	};
	return ma.set(t, M), M;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
var Va = class extends Lr {
	constructor(e) {
		super(), this.stop = () => {
			this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
		}, this.createdAt = I.now();
		let { keyframes: t, name: n, motionValue: r, element: i } = e, a = e;
		a.autoplay ??= !0, a.delay ??= 0, a.type ??= "keyframes", a.repeat ??= 0, a.repeatDelay ??= 0, a.repeatType ??= "loop";
		let o = i?.KeyframeResolver || Ni;
		this.keyframeResolver = new o(t, (e, t, n) => this.onKeyframesResolved(e, t, a, !n), n, r, i), this.keyframeResolver?.scheduleResolve();
	}
	onKeyframesResolved(e, t, n, r) {
		this.keyframeResolver = void 0;
		let { name: i, type: a, velocity: o, delay: s, isHandoff: c, onUpdate: l } = n;
		this.resolvedAt = I.now();
		let u = $i(e, i, a, o);
		u || ((Ve.instantAnimations || !s) && l?.(kr(e, n, t)), e[0] = e[e.length - 1], ea(n), n.repeat = 0);
		let { onComplete: d } = n;
		n.finalKeyframe = t, n.keyframes = e, n.onComplete = () => {
			d?.(), this.notifyFinished();
		};
		let f = u && !c && oa(n), p = !f && Na(n);
		r && (f || p || this.resolvedAt !== this.createdAt) && (n.startTime ??= Nr(this.createdAt, this.resolvedAt));
		let m;
		if (f) {
			n.element = n.motionValue?.owner?.current;
			try {
				m = new Xi(n);
			} catch {
				m = new Br(n);
			}
		} else m = p ? new La(n) : new Br(n);
		this.pendingTimeline &&= (this.stopTimeline = m.attachTimeline(this.pendingTimeline), void 0), this._animation = m;
	}
	get finished() {
		return this._animation ? this._animation.finished : super.finished;
	}
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
	liveValue() {
		return this._animation?.liveValue?.();
	}
	get animation() {
		return this._animation || (this.keyframeResolver?.resume(), ji()), this._animation;
	}
	get duration() {
		return this.animation.duration;
	}
	get iterationDuration() {
		return this.animation.iterationDuration;
	}
	get time() {
		return this.animation.time;
	}
	set time(e) {
		this.animation.time = e;
	}
	get speed() {
		return this.animation.speed;
	}
	get state() {
		return this.animation.state;
	}
	set speed(e) {
		this.animation.speed = e;
	}
	get startTime() {
		return this.animation.startTime;
	}
	attachTimeline(e) {
		return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
	}
	play() {
		this.animation.play();
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.animation.complete();
	}
	cancel() {
		this._animation?.cancel(), this.keyframeResolver?.cancel();
	}
}, Ha = class {
	constructor(e) {
		this.stop = () => {
			for (let e of this.animations) e.stop();
		}, this.animations = e.filter(Boolean);
	}
	get finished() {
		return Promise.all(this.animations.map((e) => e.finished));
	}
	getAll(e) {
		return this.animations[0][e];
	}
	attachTimeline(e) {
		let t = this.animations.map((t) => t.attachTimeline(e));
		return () => {
			t.forEach((e, t) => {
				e && e(), this.animations[t].stop();
			});
		};
	}
	get time() {
		return this.getAll("time");
	}
	set time(e) {
		for (let t of this.animations) t.time = e;
	}
	get speed() {
		return this.getAll("speed");
	}
	set speed(e) {
		for (let t of this.animations) t.speed = e;
	}
	get state() {
		return this.getAll("state");
	}
	get startTime() {
		return this.getAll("startTime");
	}
	get duration() {
		return Ua(this.animations, "duration");
	}
	get iterationDuration() {
		return Ua(this.animations, "iterationDuration");
	}
	play() {
		for (let e of this.animations) e.play();
	}
	pause() {
		for (let e of this.animations) e.pause();
	}
	cancel() {
		for (let e of this.animations) e.cancel();
	}
	complete() {
		for (let e of this.animations) e.complete();
	}
};
function Ua(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var Wa = class extends Ha {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs
function Ga(e, t, n, r = 0, i = 1) {
	let a = Array.from(e).sort((e, t) => e.sortNodePosition(t)).indexOf(t), o = e.size, s = (o - 1) * r;
	return typeof n == "function" ? n(a, o) : i === 1 ? a * r : s - a * r;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/index.mjs
var Ka = 30, qa = (e) => !isNaN(parseFloat(e)), Ja = { current: void 0 }, Ya = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e) => {
			let t = I.now();
			if (this.updatedAt !== t && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
		}, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = I.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = qa(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? this.onChangeSubscribe(t) : ((n = this.events)[e] || (n[e] = new Ye())).add(t);
	}
	onChangeSubscribe(e) {
		let { events: t } = this;
		return !t.change && !this.changeSubscriber ? this.changeSubscriber = e : (t.change || (t.change = new Ye(), t.change.add(this.changeSubscriber), this.changeSubscriber = void 0), t.change.add(e)), () => {
			this.changeSubscriber === e ? this.changeSubscriber = void 0 : t.change?.remove(e), this.stopIfUnobserved();
		};
	}
	stopIfUnobserved() {
		B.read(() => {
			!this.changeSubscriber && !this.events.change?.getSize() && this.stop();
		});
	}
	clearListeners() {
		this.changeSubscriber = void 0;
		for (let e in this.events) this.events[e].clear();
	}
	attach(e, t) {
		this.passiveEffect = e, this.stopPassiveEffect = t;
	}
	set(e) {
		this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
	}
	setWithVelocity(e, t, n) {
		this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
	}
	jump(e, t = !0) {
		t && (this.updatedAt = I.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
	}
	dirty() {
		let { current: e, changeSubscriber: t } = this;
		t ? t(e) : this.events.change?.notify(e);
	}
	addDependent(e) {
		(this.dependents ||= /* @__PURE__ */ new Set()).add(e);
	}
	removeDependent(e) {
		this.dependents?.delete(e);
	}
	get() {
		Ja.current?.push(this);
		let e = this.animation?.liveValue?.();
		return e === void 0 ? this.current : e;
	}
	getCurrent() {
		return this.current;
	}
	getPrevious() {
		return this.prev;
	}
	getVelocity() {
		let e = I.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Ka) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, Ka);
		return /* @__PURE__ */ Qe(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
	}
	start(e) {
		return new Promise((t) => this.run(e, t));
	}
	run(e, t) {
		this.stop(), this.hasAnimated = !0;
		let n = !1, r;
		r = e(() => {
			n = !0, this.events.animationComplete?.notify(), this.animation === r && (this.animation = void 0), t?.();
		}), n || (this.animation = r), this.events.animationStart?.notify();
	}
	stop() {
		this.animation && (this.animation.stop(), this.events.animationCancel?.notify()), this.animation = void 0;
	}
	isAnimating() {
		return !!this.animation;
	}
	destroy() {
		this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect?.();
	}
};
function Xa(e, t) {
	return new Ya(e, t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function Za(e, t) {
	if (e?.inherit && t) {
		let { inherit: n, ...r } = e;
		return {
			...t,
			...r
		};
	}
	return e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function Qa(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : Za(n, e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var $a = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, eo = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), to = {
	type: "keyframes",
	duration: .8
}, no = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, ro = (e, { keyframes: t }) => t.length > 2 ? to : hi.has(e) ? e.startsWith("scale") ? eo(t[1]) : $a : no, io = /* @__PURE__ */ new Set([
	"when",
	"delay",
	"delayChildren",
	"staggerChildren",
	"staggerDirection",
	"repeat",
	"repeatType",
	"repeatDelay",
	"from",
	"elapsed",
	"out",
	"mixer"
]);
function ao(e) {
	for (let t in e) if (!io.has(t)) return !0;
	return !1;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
var oo = (e, t, n, r = {}, i, a) => (o) => {
	let s = Qa(r, e) || {}, c = s.delay || r.delay || 0, { elapsed: l = 0 } = r;
	l -= /* @__PURE__ */ Xe(c);
	let u = {
		keyframes: Array.isArray(n) ? n : [null, n],
		ease: "easeOut",
		velocity: t.getVelocity(),
		...s,
		delay: -l,
		onUpdate: (e) => {
			t.set(e), s.onUpdate && s.onUpdate(e);
		},
		onComplete: () => {
			o(), s.onComplete && s.onComplete();
		},
		name: e,
		motionValue: t,
		element: a ? void 0 : i,
		hasOnUpdate: !!s.onUpdate
	};
	ao(s) || Object.assign(u, ro(e, u)), u.duration &&= /* @__PURE__ */ Xe(u.duration), u.repeatDelay &&= /* @__PURE__ */ Xe(u.repeatDelay), u.from !== void 0 && (u.keyframes[0] = u.from);
	let d = !1;
	if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (ea(u), u.delay === 0 && (d = !0)), (Ve.instantAnimations || Ve.skipAnimations || i?.shouldSkipAnimations || s.skipAnimations) && (d = !0, ea(u), u.delay = 0), u.allowFlatten = !s.type && !s.ease, d && !a && t.get() !== void 0) {
		let e = kr(u.keyframes, s);
		if (e !== void 0) {
			B.update(() => {
				u.onUpdate(e), u.onComplete();
			});
			return;
		}
	}
	return s.isSync ? new Br(u) : new Va(u);
}, so = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function co(e) {
	let t = so.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
function lo(e, t, n = 1) {
	let [r, i] = co(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return He(e) ? parseFloat(e) : e;
	}
	return Dt(i) ? lo(i, t, n + 1) : i;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs
function uo(e) {
	let t = [{}, {}];
	return e?.values.forEach((e, n) => {
		t[0][n] = e.get(), t[1][n] = e.getVelocity();
	}), t;
}
function fo(e, t, n, r) {
	let i = (t) => typeof t == "function" ? t(n === void 0 ? e.custom : n, ...uo(r)) : t;
	return t = i(t), typeof t == "string" && (t = e.variants && e.variants[t]), i(t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs
function po(e, t, n) {
	return fo(e.getProps(), t, n, e);
}
var mo = (e, t) => t === "exit" ? e.presenceContext?.custom : void 0, ho = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...mi
]), go = (e) => Array.isArray(e);
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/setters.mjs
function _o(e, t, n) {
	e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Xa(n));
}
function vo(e) {
	return go(e) ? e[e.length - 1] || 0 : e;
}
function yo(e, t) {
	let { transitionEnd: n = {}, transition: r = {}, ...i } = po(e, t) || {};
	i = {
		...i,
		...n
	};
	for (let t in i) _o(e, t, vo(i[t]));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
var bo = (e) => !!(e && e.getVelocity);
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/will-change/is.mjs
function xo(e) {
	return !!(bo(e) && e.add);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs
function So(e, t) {
	let n = e.getValue("willChange");
	if (xo(n)) return n.add(t);
	if (!n && Ve.WillChange) {
		let n = new Ve.WillChange("auto");
		e.addValue("willChange", n), n.add(t);
	}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/optimized-appear/data-id.mjs
var Co = "data-framer-appear-id";
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs
function wo(e) {
	return e.props[Co];
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs
var To = typeof window < "u";
function Eo({ protectedKeys: e, needsAnimating: t }, n) {
	let r = n in e && !t[n];
	return t[n] = !1, r;
}
function Do(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
	let { transition: a, transitionEnd: o, ...s } = t, c = e.getDefaultTransition();
	a = a ? Za(a, c) : c;
	let l = a?.reduceMotion, u = a?.skipAnimations;
	r && (a = r);
	let d = [], f = i && e.animationState?.getState()[i], p = a?.path;
	p && (p.animateValues ? p.animateValues((t) => e.getValue(t, e.latestValues[t] ?? 0), s, a, n, d) : p.animateVisualElement?.(e, s, a, n, d));
	for (let t in s) {
		let r = e.getValue(t, e.latestValues[t] ?? null), i = s[t];
		if (i === void 0 || f && Eo(f, t)) continue;
		let o = {
			delay: n,
			...Qa(f?.out[t] || a || {}, t)
		};
		u && (o.skipAnimations = !0);
		let c = r.get();
		if (c !== void 0 && !r.isAnimating() && !Array.isArray(i) && i === c && !o.velocity) {
			B.update(() => r.set(i));
			continue;
		}
		let p = !1;
		if (To && window.MotionHandoffAnimation) {
			let n = wo(e);
			if (n) {
				let e = window.MotionHandoffAnimation(n, t, B);
				e !== null && (o.startTime = e, p = !0);
			}
		}
		So(e, t);
		let m = l ?? e.shouldReduceMotion;
		r.run(oo(t, r, i, m && ho.has(t) ? { type: !1 } : o, e, p));
		let h = r.animation;
		h && d.push(h);
	}
	if (o) {
		let t = () => B.update(() => {
			o && yo(e, o);
		});
		d.length ? Promise.all(d).then(t) : t();
	}
	return d;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs
function Oo(e, t, n = {}) {
	let r = po(e, t, mo(e, n.type)), i = n.transitionOverride || (r?.transition ?? (e.getDefaultTransition() || {})), a = () => Promise.all(r ? Do(e, r, n) : []), o = (r = 0) => {
		let { variantChildren: a } = e, { delayChildren: o = 0, staggerChildren: s, staggerDirection: c } = i, l = [];
		return a?.forEach((e) => {
			e.notify("AnimationStart", t), l.push(Oo(e, t, {
				...n,
				delay: r + (typeof o == "function" ? 0 : o) + Ga(a, e, o, s, c)
			}).then(() => e.notify("AnimationComplete", t)));
		}), Promise.all(l);
	}, { when: s } = i;
	return s ? s === "beforeChildren" ? a().then(() => o()) : o().then(a) : Promise.all([a(), o(n.delay)]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs
function ko(e, t, n = {}) {
	return e.notify("AnimationStart", t), (Array.isArray(t) ? Promise.all(t.map((t) => Oo(e, t, n))) : typeof t == "string" ? Oo(e, t, n) : Promise.all(Do(e, po(e, t, n.custom), n))).then(() => {
		e.notify("AnimationComplete", t);
	});
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/auto.mjs
var Ao = {
	test: (e) => e === "auto",
	parse: (e) => e
}, jo = (e) => (t) => t.test(e), Mo = [
	At,
	L,
	Kt,
	Gt,
	qt,
	R,
	Ao
], No = (e) => Mo.find(jo(e));
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function Po(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || We(e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var Fo = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function Io(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !Fo.has(t) && cn(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = ti(n, i));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var Lo = class extends Ni {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i, !0);
	}
	scheduleResolve() {
		if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement)) return this.complete();
		super.scheduleResolve();
	}
	canReadNow() {
		let { unresolvedKeyframes: e, element: t, motionValue: n } = this, r = e[0] ?? n?.get();
		if (!t?.current || r === void 0) return !1;
		for (let t = 0; t < e.length; t++) if (kt(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), Dt(r))) {
				let i = lo(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !ho.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = No(r), o = No(i);
		if (kt(r) !== kt(i) && wi[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (gi(a) && gi(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else wi[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || Po(e[t])) && n.push(t);
		n.length && Io(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return wi[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
	}
	measureInitialState() {
		let { element: e, unresolvedKeyframes: t, name: n } = this;
		if (!e?.current) return;
		n === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), t[0] = this.measuredOrigin;
		let r = t[t.length - 1];
		r !== void 0 && this.motionValue?.jump(r, !1);
	}
	measureEndState() {
		let { element: e, unresolvedKeyframes: t } = this;
		if (!e?.current) return;
		this.motionValue?.jump(this.measuredOrigin, !1);
		let n = t.length - 1, r = t[n];
		t[n] = this.measure(), r !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = r), this.resolveNoneKeyframes();
	}
}, Ro = [
	"borderTopLeftRadius",
	"borderTopRightRadius",
	"borderBottomRightRadius",
	"borderBottomLeftRadius"
], zo = [];
function Bo(e) {
	Vo(e), zo.unshift(e);
}
function Vo(e) {
	ze(zo, e);
}
function H(e) {
	return zo.find((t) => t.test(e));
}
function Ho(e, t, n = {}, r) {
	let i = [], { velocity: a, path: o } = n, s = n.reduceMotion ?? r?.shouldReduceMotion;
	o?.animateValues && r && (t = { ...t }, o.animateValues(e, t, n, 0, i));
	for (let o in t) {
		if (o === "transition" || o === "transitionEnd") continue;
		let c = t[o];
		if (c === void 0) continue;
		let l = e(o), u = l.get();
		u !== void 0 && !l.isAnimating() && !Array.isArray(c) && c === u && !a ? B.update(() => l.set(c)) : (l.run(oo(o, l, c, s && ho.has(o) ? { type: !1 } : n, r)), l.animation && i.push(l.animation));
	}
	let { transitionEnd: c } = t;
	if (c) {
		let t = () => B.update(() => {
			for (let t in c) e(t).set(c[t]);
		});
		i.length ? Promise.all(i).then(t) : t();
	}
	return i;
}
function Uo(e, t, n, r, i) {
	let a, o = !1, s = Ho((r) => {
		let s = a?.[r] ?? e.get(t, r);
		if (!s) {
			let c;
			if (!i) {
				let i = n[r];
				c = Wo(i) ?? e.read(t, r, i);
			}
			s = Xa(c, { owner: i }), o ? e(t, { [r]: s }) : (a ||= {})[r] = s;
		}
		return s;
	}, n, r, i);
	return o = !0, a && e(t, a), s;
}
function Wo(e) {
	let t = Array.isArray(e) ? e[0] : void 0;
	return t === null ? void 0 : t;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function Go(e) {
	return Ue(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function Ko(e) {
	return Ue(e) && "ownerSVGElement" in e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/scope/active.mjs
var qo = {};
function Jo(e) {
	return qo.current?.add(e), e;
}
var Yo = (e) => qo.current ? qo.current.bind(e) : e;
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function Xo(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : qo.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/MotionValueState.mjs
var Zo = class {
	constructor(e = B.render) {
		this.step = e, this.values = /* @__PURE__ */ new Map(), this.pending = [], this.numPending = 0, this.flush = () => {
			let { pending: e, numPending: t } = this;
			this.numPending = 0;
			for (let n = 0; n < t; n++) e[n]();
		};
	}
	set(e, t, n, r) {
		if (this.values.get(e)?.onRemove(), r) for (let e of this.values.values()) e.value === r && (n = e.render);
		let i = () => n && this.schedule(n);
		t.get() !== void 0 && i();
		let a = t.on("change", i), o = () => {
			a(), n && !r && this.cancel(n), this.values.get(e)?.onRemove === o && this.values.delete(e);
		};
		return this.values.set(e, {
			value: t,
			render: r ? void 0 : n,
			onRemove: o
		}), o;
	}
	get(e) {
		return this.values.get(e)?.value;
	}
	release() {
		let e = /* @__PURE__ */ new Map();
		return this.values.forEach((t, n) => {
			e.set(n, t.value), t.onRemove();
		}), this.transformKeys = this.transformValues = void 0, e;
	}
	schedule(e) {
		let { pending: t, numPending: n } = this;
		for (let r = 0; r < n; r++) if (t[r] === e) return;
		n || this.step(this.flush), t[this.numPending++] = e;
	}
	cancel(e) {
		let { pending: t } = this;
		for (let n = 0; n < this.numPending; n++) if (t[n] === e) {
			t[n] = t[--this.numPending];
			return;
		}
	}
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function Qo(e, { step: t, ...n } = {}) {
	let r = /* @__PURE__ */ new WeakMap();
	return Object.assign((n, i) => {
		let a = r.get(n) ?? new Zo(t);
		r.set(n, a);
		let o = [];
		for (let t in i) {
			let r = e(n, a, t, i[t]);
			o.push(r);
		}
		return () => {
			for (let e of o) e();
		};
	}, n, {
		get: (e, t) => r.get(e)?.get(t),
		flush: (e) => r.get(e)?.flush(),
		state: (e) => r.get(e)
	});
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/style/transform.mjs
function $o(e) {
	let t = "", { transformKeys: n = [], transformValues: r = {} } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e], a = r[i].getCurrent();
		a !== void 0 && (fa(i, a) || (t += (t && " ") + da(i, a)));
	}
	let i = e.get("pathRotation")?.get();
	return i && (t += (t && " ") + da("rotate", i)), t || "none";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/style/index.mjs
var es = /* @__PURE__ */ new Set([
	"originX",
	"originY",
	"originZ"
]), ts = (e, t) => sa(e.get(t)?.get(), Jr[t]), ns = (e, t, n, r) => {
	let i, a;
	if (hi.has(n)) {
		if (n !== "pathRotation") {
			let e = t.transformKeys ??= [];
			(t.transformValues ??= {})[n] = r, e.includes(n) || (e.push(n), e.sort((e, t) => mi.indexOf(e) - mi.indexOf(t)));
		}
		t.get("transform") || (!Go(e) && !t.get("transformBox") && ns(e, t, "transformBox", new Ya("fill-box")), t.set("transform", new Ya("none"), () => {
			ma.get(e)?.check(), e.style.transform = $o(t);
		})), a = t.get("transform");
	} else es.has(n) ? (t.get("transformOrigin") || t.set("transformOrigin", new Ya(""), () => {
		let n = ts(t, "originX") ?? "50%", r = ts(t, "originY") ?? "50%", i = ts(t, "originZ") ?? 0;
		e.style.transformOrigin = `${n} ${r} ${i}`;
	}), a = t.get("transformOrigin")) : i = Pi(n) ? () => {
		e.style.setProperty(n, r.getCurrent());
	} : () => {
		e.style[n] = sa(r.getCurrent(), Jr[n]);
	};
	return t.set(n, r, i, a);
}, rs = (e) => Go(e) || Ko(e), is = (e, t) => {
	if (hi.has(t)) return pi(e, t);
	let n = getComputedStyle(e), r = Pi(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, as = /*@__PURE__*/ Qo(ns, {
	test: rs,
	read: is
});
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function os(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs
function ss(e, t, n) {
	let { style: r, vars: i, transformOrigin: a } = e, o = !1, s = !1;
	for (let e in t) {
		let n = t[e];
		if (hi.has(e)) o = !0;
		else if (Tt(e)) i[e] = n;
		else {
			let t = sa(n, Jr[e]);
			e.startsWith("origin") ? (s = !0, a[e] = t) : r[e] = t;
		}
	}
	if (t.transform || (o || n ? r.transform = pa(t, e.transform, n) : r.transform &&= "none"), s) {
		let { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = a;
		r.transformOrigin = `${e} ${t} ${n}`;
	}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/path.mjs
var cs = {
	offset: "stroke-dashoffset",
	array: "stroke-dasharray"
}, ls = {
	offset: "strokeDashoffset",
	array: "strokeDasharray"
};
function us(e, t, n = 1, r = 0, i = !0) {
	e.pathLength = 1;
	let a = i ? cs : ls;
	e[a.offset] = `${-r}`, e[a.array] = `${t} ${n}`;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var ds = [
	"transform",
	"opacity",
	"clipPath",
	"filter",
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
function fs(e, { attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: a = 1, pathOffset: o = 0, ...s }, c, l, u) {
	if (ss(e, s, l), c) {
		e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
		return;
	}
	e.attrs = e.style, e.style = {};
	let { attrs: d, style: f } = e;
	for (let e of ds) d[e] !== void 0 && (f[e] = d[e], delete d[e]);
	(f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), f.transform && (f.transformBox = u?.transformBox ?? "fill-box", delete d.transformBox), t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), i !== void 0 && us(d, i, a, o, !1);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/attr/index.mjs
function ps(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var ms = (e, t, n, r, i = n) => {
	let a = ps(e, i);
	!a && (i.startsWith("data") || i.startsWith("aria")) && (i = os(i));
	let o = Jr[n] || Jr[i], s = a ? () => {
		e[i] = sa(r.get(), Jr[n]);
	} : () => {
		let t = sa(r.get(), o);
		t == null ? e.removeAttribute(i) : e.setAttribute(i, String(t));
	};
	return t.set(n, r, s);
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/svg/index.mjs
function hs(e, t, n, r) {
	return B.render(() => e.setAttribute("pathLength", "1")), n === "pathOffset" ? t.set(n, r, () => {
		let t = r.get();
		e.setAttribute("stroke-dashoffset", `${-t}`);
	}) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new Ya("1 1"), () => {
		let n = t.get("pathLength")?.get() ?? 1, r = t.get("pathSpacing")?.get();
		e.setAttribute("stroke-dasharray", `${n} ${r ?? 1 - Number(n)}`);
	}), t.set(n, r, void 0, t.get("stroke-dasharray")));
}
var gs = /*@__PURE__*/ Qo((e, t, n, r) => n.startsWith("path") && !hi.has(n) ? hs(e, t, n, r) : n.startsWith("attr") ? ms(e, t, n, r, _s(n)) : n === "d" ? t.set(n, r, () => {
	let t = r.get()?.replace(/path\(|["')]/g, "");
	t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
}) : (hi.has(n) || es.has(n) || Pi(n) || n in e.style ? ns : ms)(e, t, n, r), {
	test: Ko,
	read: (e, t) => hi.has(t) ? Jr[t]?.default || 0 : Pi(t) || ds.includes(t) ? is(e, t) || e.getAttribute(os(t)) || 0 : (t = _s(t), e.getAttribute(os(t)) ?? e.getAttribute(t) ?? void 0)
});
function _s(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function vs({ top: e, left: t, right: n, bottom: r }) {
	return {
		x: {
			min: t,
			max: n
		},
		y: {
			min: e,
			max: r
		}
	};
}
function ys({ x: e, y: t }) {
	return {
		top: t.min,
		right: e.max,
		bottom: t.max,
		left: e.min
	};
}
function bs(e, t) {
	if (!t) return e;
	let n = t({
		x: e.left,
		y: e.top
	}), r = t({
		x: e.right,
		y: e.bottom
	});
	return {
		top: n.y,
		left: n.x,
		bottom: r.y,
		right: r.x
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/has-transform.mjs
function xs(e) {
	return e === void 0 || e === 1;
}
function Ss({ scale: e, scaleX: t, scaleY: n }) {
	return !xs(e) || !xs(t) || !xs(n);
}
var Cs = [
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skewX",
	"skewY"
];
function ws(e) {
	return Ss(e) || Es(e) || Ts(e);
}
function Ts(e) {
	return e.z || e.rotate || e.rotateX || e.rotateY || e.rotateZ || e.skewX || e.skewY;
}
function Es(e) {
	return Ds(e.x) || Ds(e.y);
}
function Ds(e) {
	return e && e !== "0%";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-apply.mjs
function Os(e, t, n) {
	return n + t * (e - n);
}
function ks(e, t, n, r, i) {
	return i !== void 0 && (e = Os(e, i, r)), Os(e, n, r) + t;
}
function As(e, t = 0, n = 1, r, i) {
	e.min = ks(e.min, t, n, r, i), e.max = ks(e.max, t, n, r, i);
}
function js(e, { x: t, y: n }) {
	As(e.x, t.translate, t.scale, t.originPoint), As(e.y, n.translate, n.scale, n.originPoint);
}
var Ms = .999999999999, Ns = 1.0000000000001;
function Ps(e, t, n, r = !1) {
	let i = n.length;
	if (!i) return;
	t.x = t.y = 1;
	let a, o;
	for (let s = 0; s < i; s++) a = n[s], o = a.projectionDelta, a.options.visualElement?.props.style?.display !== "contents" && (r === !0 && a.options.layoutScroll && a.scroll && a !== a.root && (Fs(e.x, -a.scroll.offset.x), Fs(e.y, -a.scroll.offset.y)), o && (t.x *= o.x.scale, t.y *= o.y.scale, js(e, o)), r && (r.path?.[s] || r) !== a && ws(a.latestValues) && Rs(e, a.latestValues, a.layout?.layoutBox));
	t.x < Ns && t.x > Ms && (t.x = 1), t.y < Ns && t.y > Ms && (t.y = 1);
}
function Fs(e, t) {
	e.min += t, e.max += t;
}
function Is(e, t, n, r, i = .5) {
	As(e, t, n, z(e.min, e.max, i), r);
}
function Ls(e, t) {
	return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
function Rs(e, t, n) {
	let r = n ?? e;
	Is(e.x, Ls(t.x, r.x), t.scaleX, t.scale, t.originX), Is(e.y, Ls(t.y, r.y), t.scaleY, t.scale, t.originY);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function zs(e, t) {
	return vs(bs(e.getBoundingClientRect(), t));
}
function Bs(e, t, n) {
	let r = zs(e, n), { scroll: i } = t;
	return i && (Fs(r.x, i.offset.x), Fs(r.y, i.offset.y)), r;
}
var Vs = () => ({
	x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
	y: document.documentElement.scrollTop || document.body?.scrollTop || 0
}), Hs = {}, Us = (e) => Ko(e) ? gs : as, Ws = class {
	constructor(e, t) {
		this.effect = e, this.current = t, this.KeyframeResolver = Lo;
	}
	getValue(e) {
		return this.effect.get(this.current, e);
	}
	readValue(e, t) {
		return this.effect.read(this.current, e, t);
	}
	render() {
		this.effect.flush(this.current);
	}
	measureViewportBox() {
		return zs(this.current);
	}
	getProps() {
		return Hs;
	}
};
function Gs(e, t, n, r) {
	if (qo.current?.track(e), r) return Ho((e) => r.getValue(e, null), t, n, r);
	let i = Us(e);
	return Uo(i, e, t, n, new Ws(i, e));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/prop/index.mjs
var Ks = /*@__PURE__*/ Qo((e, t, n, r) => t.set(n, r, () => {
	e[n] = r.get();
}), {
	test: (e) => Ue(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	}
}), { schedule: qs, cancel: Js } = /* @__PURE__ */ zn(queueMicrotask, !1);
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function Ys(e, t, n) {
	let r = bo(e) ? e : Xa(e);
	return r.run(oo("", r, t, n)), r.animation;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs
var Xs = {}, Zs = {
	value: null,
	addProjectionMetrics: null,
	countProjection: void 0
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/delay.mjs
function Qs(e, t) {
	let n = I.now();
	e = Yo(e);
	let r = ({ timestamp: i }) => {
		let a = i - n;
		a >= t && (Bn(r), e(a - t));
	};
	return B.setup(r, !0), Jo(() => Bn(r));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-ref-object.mjs
function $s(e) {
	return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-svg-svg-element.mjs
function ec(e) {
	return Ko(e) && e.tagName === "svg";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/resolve-motion-value.mjs
function tc(e) {
	return bo(e) ? e.get() : e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/as-number.mjs
var nc = (e) => typeof e == "number" ? e : parseFloat(e), rc = Ro.length, ic = (e) => typeof e == "number" || L.test(e);
function ac(e, t, n, r, i, a) {
	i ? (e.opacity = z(0, n.opacity ?? 1, sc(r)), e.opacityExit = z(t.opacity ?? 1, 0, cc(r))) : a && (e.opacity = z(t.opacity ?? 1, n.opacity ?? 1, r));
	for (let i = 0; i < rc; i++) {
		let a = Ro[i], o = oc(t, a), s = oc(n, a);
		(o !== void 0 || s !== void 0) && (o ||= 0, s ||= 0, o === 0 || s === 0 || ic(o) === ic(s) ? (e[a] = Math.max(z(nc(o), nc(s), r), 0), (Kt.test(s) || Kt.test(o)) && (e[a] += "%")) : e[a] = s);
	}
	for (let i = 0; i < Cs.length; i++) {
		let a = Cs[i];
		(t[a] || n[a]) && (e[a] = z(t[a] || 0, n[a] || 0, r));
	}
}
function oc(e, t) {
	return e[t] === void 0 ? e.borderRadius : e[t];
}
var sc = /*@__PURE__*/ lc(0, .5, lt), cc = /*@__PURE__*/ lc(.5, .95, Ke);
function lc(e, t, n) {
	return (r) => r < e ? 0 : r > t ? 1 : n(/* @__PURE__ */ Je(e, t, r));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/animation/layout-velocity.mjs
var uc = (e, t, { x: n, y: r }) => {
	let i = e * e + t * t;
	return i < 1 ? 0 : -1e3 * (n * e + r * t) / i;
}, dc = (e, t = 300) => {
	let n = Be(.25, 2, t / 300), { stiffness: r, damping: i } = hr({
		...e,
		duration: e.duration && /* @__PURE__ */ Xe(e.duration)
	});
	return {
		...e,
		stiffness: r,
		damping: i * Math.sqrt(n),
		mass: n
	};
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/copy.mjs
function fc(e, t) {
	e.min = t.min, e.max = t.max;
}
function pc(e, t) {
	fc(e.x, t.x), fc(e.y, t.y);
}
function mc(e, t) {
	e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-calc.mjs
var hc = .9999, gc = 1.0001, _c = -.01, vc = .01;
function yc(e) {
	return e.max - e.min;
}
function bc(e, t, n) {
	return Math.abs(e - t) <= n;
}
function xc(e, t, n, r = .5) {
	e.origin = r, e.originPoint = z(t.min, t.max, e.origin), e.scale = yc(n) / yc(t), e.translate = z(n.min, n.max, e.origin) - e.originPoint, (e.scale >= hc && e.scale <= gc || isNaN(e.scale)) && (e.scale = 1), (e.translate >= _c && e.translate <= vc || isNaN(e.translate)) && (e.translate = 0);
}
function Sc(e, t, n, r) {
	xc(e.x, t.x, n.x, r?.originX), xc(e.y, t.y, n.y, r?.originY);
}
function Cc(e, t, n, r = 0) {
	e.min = (r ? z(n.min, n.max, r) : n.min) + t.min, e.max = e.min + yc(t);
}
function wc(e, t, n, r) {
	Cc(e.x, t.x, n.x, r?.x), Cc(e.y, t.y, n.y, r?.y);
}
function Tc(e, t, n, r = 0) {
	let i = r ? z(n.min, n.max, r) : n.min;
	e.min = t.min - i, e.max = e.min + yc(t);
}
function Ec(e, t, n, r) {
	Tc(e.x, t.x, n.x, r?.x), Tc(e.y, t.y, n.y, r?.y);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-remove.mjs
function Dc(e, t, n, r, i) {
	return e -= t, e = Os(e, 1 / n, r), i !== void 0 && (e = Os(e, 1 / i, r)), e;
}
function Oc(e, t = 0, n = 1, r = .5, i, a = e, o = e) {
	if (Kt.test(t) && (t = parseFloat(t), t = z(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
	let s = z(a.min, a.max, r);
	e === a && (s -= t), e.min = Dc(e.min, t, n, s, i), e.max = Dc(e.max, t, n, s, i);
}
function kc(e, t, [n, r, i], a, o) {
	Oc(e, t[n], t[r], t[i], t.scale, a, o);
}
var Ac = [
	"x",
	"scaleX",
	"originX"
], jc = [
	"y",
	"scaleY",
	"originY"
];
function Mc(e, t, n, r) {
	kc(e.x, t, Ac, n?.x, r?.x), kc(e.y, t, jc, n?.y, r?.y);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/round.mjs
var Nc = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), Pc = Nc("applewebkit/") && !Nc("chrome/") ? Math.round : Ke;
function Fc(e) {
	e.min = Pc(e.min), e.max = Pc(e.max);
}
function Ic(e) {
	Fc(e.x), Fc(e.y);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var Lc = () => ({
	translate: 0,
	scale: 1,
	origin: 0,
	originPoint: 0
}), Rc = () => ({
	x: Lc(),
	y: Lc()
}), zc = () => ({
	min: 0,
	max: 0
}), Bc = () => ({
	x: zc(),
	y: zc()
});
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/utils.mjs
function Vc(e) {
	return e.translate === 0 && e.scale === 1;
}
function Hc(e) {
	return Vc(e.x) && Vc(e.y);
}
function Uc(e, t) {
	return e.min === t.min && e.max === t.max;
}
function Wc(e, t) {
	return Uc(e.x, t.x) && Uc(e.y, t.y);
}
function Gc(e, t) {
	return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function Kc(e, t) {
	return Gc(e.x, t.x) && Gc(e.y, t.y);
}
function qc(e) {
	return yc(e.x) / yc(e.y);
}
function Jc(e, t) {
	return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/shared/stack.mjs
var Yc = class {
	constructor() {
		this.members = [];
	}
	add(e) {
		Re(this.members, e);
		for (let t = this.members.length - 1; t >= 0; t--) {
			let n = this.members[t];
			if (n === e || n === this.lead || n === this.prevLead) continue;
			let r = n.instance;
			r && r.isConnected !== !1 || n.snapshot || (ze(this.members, n), n.unmount());
		}
		e.scheduleRender();
	}
	remove(e) {
		if (ze(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
			let e = this.members[this.members.length - 1];
			e && this.promote(e);
		}
	}
	relegate(e) {
		for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
			let e = this.members[t];
			if (e.isPresent !== !1 && e.instance?.isConnected !== !1) return this.promote(e), !0;
		}
		return !1;
	}
	promote(e, t) {
		let n = this.lead;
		if (e !== n && (this.prevLead = n, this.lead = e, e.show(), n)) {
			n.updateSnapshot(), e.scheduleRender();
			let { layoutDependency: r } = n.options, { layoutDependency: i } = e.options;
			(r === void 0 || r !== i) && (e.resumeFrom = n, t && (n.preserveOpacity = !0), n.snapshot && (e.snapshot = n.snapshot, e.snapshot.latestValues = n.animationValues || n.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && n.hide();
		}
	}
	exitAnimationComplete() {
		this.members.forEach((e) => {
			e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
		});
	}
	scheduleRender() {
		this.members.forEach((e) => e.instance && e.scheduleRender(!1));
	}
	removeLeadSnapshot() {
		this.lead?.snapshot && (this.lead.snapshot = void 0);
	}
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/scale-border-radius.mjs
function Xc(e, t) {
	return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
var Zc = { correct: (e, t) => {
	if (!t.target) return e;
	if (typeof e == "string") {
		if (L.test(e)) e = parseFloat(e);
		else return e;
	}
	return `${Xc(e, t.target.x)}% ${Xc(e, t.target.y)}%`;
} }, Qc = {
	borderRadius: /* @__PURE__ */ Object.assign({}, Zc, { applyTo: /* @__PURE__ */ Ro.slice() }),
	borderTopLeftRadius: Zc,
	borderTopRightRadius: Zc,
	borderBottomLeftRadius: Zc,
	borderBottomRightRadius: Zc,
	boxShadow: { correct: (e, { treeScale: t, projectionDelta: n }) => {
		let r = e, i = gn.parse(e);
		if (i.length > 5) return r;
		let a = gn.createTransformer(e), o = typeof i[0] == "number" ? 0 : 1, s = n.x.scale * t.x, c = n.y.scale * t.y;
		i[0 + o] /= s, i[1 + o] /= c;
		let l = z(s, c, .5);
		return typeof i[2 + o] == "number" && (i[2 + o] /= l), typeof i[3 + o] == "number" && (i[3 + o] /= l), a(i);
	} }
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/transform.mjs
function $c(e, t, n) {
	let r = "", i = e.x.translate / t.x, a = e.y.translate / t.y, o = n?.z || 0;
	(i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `);
	let s = "";
	if (n) {
		let { transformPerspective: e } = n;
		e && (r = `perspective(${e}px) ${r}`);
		for (let e = 0; e < Cs.length; e++) {
			let t = Cs[e], r = n[t];
			r && (s += `${t}(${r}deg) `), !e && n.pathRotation && (s += `rotate(${n.pathRotation}deg) `);
		}
	}
	if (s) {
		(t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `), r += s;
		let n = e.x.scale * t.x, i = e.y.scale * t.y;
		(n !== 1 || i !== 1) && (r += `scale(${n}, ${i})`);
	} else e.x.scale !== 1 || e.y.scale !== 1 ? r += `scale(${e.x.scale}, ${e.y.scale})` : r || t.x === 1 && t.y === 1 || (r = "scale(1, 1)");
	return r || "none";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/each-axis.mjs
function el(e) {
	return [e("x"), e("y")];
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/compare-by-depth.mjs
var tl = (e, t) => e.depth - t.depth, nl = class {
	constructor() {
		this.children = [], this.isDirty = !1;
	}
	add(e) {
		Re(this.children, e), this.isDirty = !0;
	}
	remove(e) {
		ze(this.children, e), this.isDirty = !0;
	}
	forEach(e) {
		this.isDirty && this.children.sort(tl), this.isDirty = !1, this.children.forEach(e);
	}
}, rl = {
	hasAnimatedSinceResize: !0,
	hasEverUpdated: !1
}, il = [
	"z",
	"skew",
	"skewZ"
], al = 1e3, ol = 0;
function sl(e, t, n, r) {
	let { latestValues: i } = t;
	i[e] && (n[e] = i[e], t.setStaticValue(e, 0), r && (r[e] = 0));
}
var cl = (e) => e.instance && ma.get(e.instance)?.demote() && e.resetSkewAndRotation();
function ll(e) {
	if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
	let { visualElement: t } = e.options;
	if (!t) return;
	let n = wo(t);
	if (window.MotionHasOptimisedAnimation(n, "transform")) {
		let { layout: t, layoutId: r } = e.options;
		window.MotionCancelOptimisedAnimation(n, "transform", B, !(t || r));
	}
	let { parent: r } = e;
	r && !r.hasCheckedOptimisedAppear && ll(r);
}
function ul(e) {
	if (e) return e.options.allowProjection === !1 ? ul(e.parent) : e.projection;
}
function dl({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i }) {
	return Object.assign(Xs, {
		...Qc,
		...Xs
	}), class {
		static create(e, t, n) {
			let { layoutId: r, layout: i, drag: a, dragConstraints: o, layoutScroll: s, layoutRoot: c, layoutAnchor: l, layoutCrossfade: u } = t, d = e.projection = new this(e.latestValues, t["data-framer-portal-id"] ? void 0 : ul(e.parent));
			d.setOptions({
				layoutId: r,
				layout: i,
				alwaysMeasureLayout: !!a || o && $s(o),
				visualElement: e,
				animationType: typeof i == "string" ? i : "both",
				initialPromotionConfig: n,
				crossfade: u,
				layoutScroll: s,
				layoutRoot: c,
				layoutAnchor: l
			});
			let f = d.getStack()?.lead;
			f && !d.root.isUpdateBlocked() && (f.willUpdate(), f.scheduleCheckAfterUnmount());
		}
		constructor(e = {}, n = t?.()) {
			this.id = ol++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
				x: 1,
				y: 1
			}, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
				this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
			}, this.updateProjection = () => {
				this.projectionUpdateScheduled = !1, this.nodes.forEach(ml), this.nodes.forEach(Tl), this.nodes.forEach(El), this.nodes.forEach(hl), Zs.countProjection?.();
			}, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = e, this.root = n ? n.root || n : this, this.path = n ? [...n.path, n] : [], this.parent = n, this.depth = n ? n.depth + 1 : 0;
			for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
			this.root === this && (this.nodes = new nl());
		}
		addEventListener(e, t) {
			return this.eventHandlers.has(e) || this.eventHandlers.set(e, new Ye()), this.eventHandlers.get(e).add(t);
		}
		notifyListeners(e, ...t) {
			this.eventHandlers.get(e)?.notify(...t);
		}
		hasListeners(e) {
			return this.eventHandlers.has(e);
		}
		mount(t) {
			if (this.instance) return;
			this.isSVG = Ko(t) && !ec(t), this.instance = t;
			let { layoutId: n, layout: r, visualElement: i } = this.options;
			if (i && !i.current && i.mount(t), this.root.nodes.add(this), this.parent?.children.add(this), this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0), e) {
				let n, r = 0, i = () => this.root.updateBlockedByResize = !1;
				B.read(() => {
					r = window.innerWidth;
				}), e(t, () => {
					let e = window.innerWidth;
					e !== r && (r = e, this.root.updateBlockedByResize = !0, n?.(), n = Qs(i, 250), rl.hasAnimatedSinceResize && (rl.hasAnimatedSinceResize = !1, this.nodes.forEach(wl)));
				});
			}
			n && this.root.registerSharedNode(n, this), this.addLayoutListener();
		}
		addLayoutListener() {
			let { layoutId: e, layout: t, visualElement: n, animate: r } = this.options;
			this.instance && !this.hasLayoutListener && r !== !1 && n && (e || t) && (this.hasLayoutListener = !0, this.addEventListener("didUpdate", ({ delta: e, hasLayoutChanged: t, hasRelativeLayoutChanged: r, layout: i }) => {
				if (this.isAnimationBlocked) {
					this.target = void 0, this.relativeTarget = void 0;
					return;
				}
				let a = this.options.transition || n.getDefaultTransition() || Nl, { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } = n.getProps(), c = !this.targetLayout || !Kc(this.targetLayout, i), l = !t && r;
				if (this.options.layoutRoot || this.resumeFrom || l || t && (c || !this.currentAnimation)) {
					this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
					let t = {
						...Qa(a, "layout"),
						onPlay: o,
						onComplete: s
					};
					(n.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0, t.type = !1), this.startAnimation(t), this.setAnimationOrigin(e, l, t.path);
				} else t || wl(this), this.isLead() && this.options.onExitComplete?.();
				this.targetLayout = i;
			}));
		}
		unmount() {
			this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this), this.getStack()?.remove(this), this.parent?.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), this.hasLayoutListener = !1, Bn(this.updateProjection);
		}
		blockUpdate() {
			this.updateManuallyBlocked = !0;
		}
		unblockUpdate() {
			this.updateManuallyBlocked = !1;
		}
		isUpdateBlocked() {
			return this.updateManuallyBlocked || this.updateBlockedByResize;
		}
		startUpdate() {
			this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes?.forEach(Dl), this.animationId++);
		}
		getTransformTemplate() {
			let { visualElement: e } = this.options;
			return e && e.getProps().transformTemplate;
		}
		willUpdate(e = !0) {
			if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
				this.options.onExitComplete?.();
				return;
			}
			if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && ll(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
			cl(this), this.isLayoutDirty = !0;
			for (let e = 0; e < this.path.length; e++) {
				let t = this.path[e];
				t.shouldResetTransform = !0, cl(t), (typeof t.latestValues.x == "string" || typeof t.latestValues.y == "string") && (t.isLayoutDirty = !0), t.updateScroll("snapshot"), t.options.layoutRoot && t.willUpdate(!1), t.isAnimationBlocked && (t.dragSnapshot ||= t.measure(), this.dragAncestor = t);
			}
			let { layoutId: t, layout: n } = this.options;
			if (t === void 0 && !n) return;
			let r = this.getTransformTemplate();
			this.prevTransformTemplateValue = r ? r(this.latestValues, "") : void 0, this.updateSnapshot(), e && this.notifyListeners("willUpdate");
		}
		update() {
			if (this.updateScheduled = !1, this.isUpdateBlocked()) {
				let e = this.updateBlockedByResize;
				this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), e && this.nodes.forEach(vl), this.nodes.forEach(_l);
				return;
			}
			if (this.animationId <= this.animationCommitId) {
				this.nodes.forEach(yl);
				return;
			}
			this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(xl), this.nodes.forEach(Sl), this.nodes.forEach(Cl), this.nodes.forEach(fl), this.nodes.forEach(pl)) : this.nodes.forEach(yl), this.clearAllSnapshots();
			let e = I.now();
			bt.delta = Be(0, 1e3 / 60, e - bt.timestamp), bt.timestamp = e, bt.isProcessing = !0, Vn.update.process(bt), Vn.preRender.process(bt), Vn.render.process(bt), bt.isProcessing = !1;
		}
		didUpdate() {
			this.updateScheduled || (this.updateScheduled = !0, qs.read(this.scheduleUpdate));
		}
		clearAllSnapshots() {
			this.nodes.forEach(gl), this.sharedNodes.forEach((e, t) => e.members.length ? e.removeLeadSnapshot() : this.sharedNodes.delete(t));
		}
		scheduleUpdateProjection() {
			this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, B.preRender(this.updateProjection, !1, !0));
		}
		scheduleCheckAfterUnmount() {
			B.postRender(() => {
				this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
			});
		}
		updateSnapshot() {
			if (!this.snapshot && this.instance && (this.snapshot = this.measure(), this.snapshot && !yc(this.snapshot.measuredBox.x) && !yc(this.snapshot.measuredBox.y) && (this.snapshot = void 0), this.snapshot)) {
				let { visualElement: e } = this.options, t = this.currentAnimation?.state === "running", n = t && this.animationEdges;
				t && this.relativeTarget && (this.snapshot.relativeVelocity = this.relativeVelocity?.slice() || []);
				let r = n && this.motionValue?.getVelocity() || 0, i = [
					0,
					1,
					2,
					3,
					4,
					5
				].map((t) => (t < 4 ? n && (this.edgeValues ? this.edgeVelocity(t) : -n[t] * r / 1e3) : e?.getValue(t < 5 ? "x" : "y")?.getVelocity()) || 0);
				i.some(Boolean) && (this.snapshot.velocity = i);
			}
		}
		updateLayout() {
			if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
			if (this.resumeFrom && !this.resumeFrom.instance) for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
			let e = this.layout;
			this.layout = this.measure(!1), this.layoutCorrected ||= Bc(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
			let { visualElement: t } = this.options;
			t?.notify("LayoutMeasure", this.layout.layoutBox, e?.layoutBox);
		}
		updateScroll(e = "measure") {
			let { scroll: t, instance: i } = this, { animationId: a } = this.root;
			if (this.options.layoutScroll && i && !(t && t.animationId === a && t.phase === e)) {
				let o = r(i);
				this.scroll = {
					animationId: a,
					phase: e,
					isRoot: o,
					offset: n(i),
					wasRoot: t ? t.isRoot : o
				};
			}
		}
		resetTransform() {
			if (!i) return;
			let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
			e && cl(this);
			let t = this.projectionDelta && !Hc(this.projectionDelta), n = this.getTransformTemplate(), r = n ? n(this.latestValues, "") : void 0, a = r !== this.prevTransformTemplateValue;
			e && this.instance && (t || ws(this.latestValues) || a) && (i(this.instance, r), this.shouldResetTransform = !1, this.scheduleRender());
		}
		measure(e = !0) {
			let t = this.measurePageBox(), n = this.removeElementScroll(t);
			return e && (n = this.removeTransform(n)), Ic(n), {
				animationId: this.root.animationId,
				measuredBox: t,
				layoutBox: n,
				latestValues: {},
				source: this.id
			};
		}
		measurePageBox() {
			let { visualElement: e } = this.options;
			if (!e) return Bc();
			let t = e.measureViewportBox();
			if (!(this.scroll?.wasRoot || this.path.some(Il))) {
				let { scroll: e } = this.root;
				e && (Fs(t.x, e.offset.x), Fs(t.y, e.offset.y));
			}
			return t;
		}
		removeElementScroll(e) {
			let t = Bc();
			if (pc(t, e), this.scroll?.wasRoot) return t;
			for (let n = 0; n < this.path.length; n++) {
				let r = this.path[n], { scroll: i, options: a } = r;
				r !== this.root && i && a.layoutScroll && (i.wasRoot && pc(t, e), Fs(t.x, i.offset.x), Fs(t.y, i.offset.y));
			}
			return t;
		}
		applyTransform(e, t = !1, n, r, i = 0) {
			let a = n || Bc();
			pc(a, e);
			for (let e = i; e < this.path.length; e++) {
				let n = this.path[e];
				!t && n.options.layoutScroll && n.scroll && n !== n.root && (Fs(a.x, -n.scroll.offset.x), Fs(a.y, -n.scroll.offset.y)), ws(n.latestValues) && Rs(a, n.latestValues, n.layout?.layoutBox);
			}
			return !r && ws(this.latestValues) && Rs(a, this.latestValues, this.layout?.layoutBox), a;
		}
		removeTransform(e) {
			let t = Bc();
			pc(t, e);
			for (let e = 0; e < this.path.length; e++) {
				let n = this.path[e];
				if (!ws(n.latestValues)) continue;
				let r;
				n.instance && (Ss(n.latestValues) && n.updateSnapshot(), r = Bc(), pc(r, n.measurePageBox())), Mc(t, n.latestValues, n.snapshot?.layoutBox, r);
			}
			return ws(this.latestValues) && Mc(t, this.latestValues), t;
		}
		setTargetDelta(e) {
			this.targetDelta = e, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
		}
		setOptions(e) {
			this.options = {
				...this.options,
				...e,
				crossfade: e.crossfade === void 0 || e.crossfade
			}, this.addLayoutListener();
		}
		clearMeasurements() {
			this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
		}
		forceRelativeParentToResolveTarget() {
			this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== bt.timestamp && this.relativeParent.resolveTargetDelta(!0);
		}
		resolveTargetDelta(e = !1) {
			let t = this.getLead();
			this.isProjectionDirty ||= t.isProjectionDirty, this.isTransformDirty ||= t.isTransformDirty, this.isSharedProjectionDirty ||= t.isSharedProjectionDirty;
			let n = !!this.resumingFrom || this !== t;
			if (!(e || n && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
			let { layout: r, layoutId: i } = this.options;
			if (!this.layout || !(r || i)) return;
			this.resolvedRelativeTargetAt = bt.timestamp;
			let a = this.getClosestProjectingParent();
			!this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && a && a.layout ? this.createRelativeTarget(a, this.layout.layoutBox, a.layout.layoutBox) : this.removeRelativeTarget()), (this.relativeTarget || this.targetDelta) && (this.target || (this.target = Bc(), this.targetWithTransforms = Bc()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), wc(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target, !0) : pc(this.target, this.layout.layoutBox), js(this.target, this.targetDelta)) : pc(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && a && (!a.resumingFrom == !this.resumingFrom || a.options.layoutRoot && !a.resumingFrom) && !a.options.layoutScroll && a.target && this.animationProgress !== 1 ? this.createRelativeTarget(a, this.target, a.target) : this.relativeParent = this.relativeTarget = void 0), Zs.countProjection?.(1));
		}
		getClosestProjectingParent() {
			if (!(!this.parent || Ss(this.parent.latestValues) || Es(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
		}
		isProjecting() {
			return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
		}
		createRelativeTarget(e, t, n) {
			this.relativeParent = e, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Bc(), this.relativeTargetOrigin = Bc(), Ec(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || void 0), pc(this.relativeTarget, this.relativeTargetOrigin);
		}
		removeRelativeTarget() {
			this.relativeParent = this.relativeTarget = void 0;
		}
		calcProjection() {
			let e = this.getLead(), t = !!this.resumingFrom || this !== e, n = !0;
			if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1), t && (this.isSharedProjectionDirty || this.isTransformDirty) && (n = !1), this.resolvedRelativeTargetAt === bt.timestamp && (n = !1), n) return;
			let { layout: r, layoutId: i } = this.options;
			if (this.isTreeAnimating = !!(this.parent?.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r || i)) return;
			pc(this.layoutCorrected, this.layout.layoutBox);
			let a = this.treeScale.x, o = this.treeScale.y;
			Ps(this.layoutCorrected, this.treeScale, this.path, t && (e.relativeTarget && !e.relativeParent.resumingFrom ? e.relativeParent : !0)), e.layout && !e.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (e.target = e.layout.layoutBox, e.targetWithTransforms = Bc());
			let { target: s } = e;
			s ? (!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (mc(this.prevProjectionDelta.x, this.projectionDelta.x), mc(this.prevProjectionDelta.y, this.projectionDelta.y)), Sc(this.projectionDelta, this.layoutCorrected, s, this.latestValues), this.treeScale.x === a && this.treeScale.y === o && Jc(this.projectionDelta.x, this.prevProjectionDelta.x) && Jc(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", s)), Zs.countProjection?.(2)) : this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
		}
		hide() {
			this.isVisible = !1;
		}
		show() {
			this.isVisible = !0;
		}
		scheduleRender(e = !0) {
			this.options.visualElement?.scheduleRender(), e && this.getStack()?.scheduleRender(), this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
		}
		createProjectionDeltas() {
			this.prevProjectionDelta = Rc(), this.projectionDelta = Rc(), this.projectionDeltaWithTransform = Rc();
		}
		setAnimationOrigin(e, t = !1, n) {
			let r = this.snapshot, i = r ? r.latestValues : {}, a = { ...this.latestValues }, o = Rc();
			this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t;
			let s = Bc(), c = r?.source !== this.layout?.source, l = this.getStack(), u = !l || l.members.length <= 1, d = !(!c || u || this.options.crossfade !== !0 || this.path.some(Ml));
			this.animationProgress = 0;
			let f, p = n?.interpolateProjection(e), m = this.layout?.layoutBox, h = m && [
				m.x.min,
				m.x.max,
				m.y.min,
				m.y.max
			].map((t, n) => {
				let { translate: r, scale: i, originPoint: a } = e[n < 2 ? "x" : "y"];
				return (t - a) * (i - 1) + r;
			});
			h?.every(isFinite) || (h = void 0), this.animationEdges = h, this.edgeValues = this.startVelocity = this.impulse = this.relativeVelocity = this.relativeStart = void 0;
			let g = r?.velocity, _ = r?.relativeVelocity || g;
			if (_?.slice(0, 4).some(Boolean) && this.getClosestProjectingParent() && (this.relativeStart = _), g && h) {
				let t = g.slice(0, 4).map((e, t) => e + (c ? g[4 + (t >> 1)] : 0));
				t.some(Boolean) && (this.startVelocity = p ? uc(e.x.translate, e.y.translate, {
					x: (t[0] + t[1]) / 2,
					y: (t[2] + t[3]) / 2
				}) : t);
			}
			this.mixTargetDelta = (t) => {
				let n = t / 1e3, r = p?.(n), l = this.edgeValues;
				for (let t = 0; t < 2; t++) {
					let r = t ? "y" : "x";
					l ? Ol(o[r], e[r], this.layout.layoutBox[r], l[t * 2], l[t * 2 + 1]) : kl(o[r], e[r], n);
				}
				if (r && (o.x.translate = r.x, o.y.translate = r.y), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
					Ec(s, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
					let e = this.relativeTargetOrigin, t = s;
					if (jl(this.relativeTarget, e, t, n), this.isSpringLayout) {
						let e = this.relativeTarget, t = this.impulse || 0, n = this.relativeStart, r = I.now(), i = (r - this.relativeTime) / 1e3;
						this.relativeTime = r;
						let a = this.relativeVelocity ||= [
							0,
							0,
							0,
							0
						];
						for (let r = 0; r < 4; r++) {
							let o = r < 2 ? "x" : "y", s = r & 1 ? "max" : "min";
							n && (e[o][s] += n[r] * t), f && i > 0 && (a[r] = (e[o][s] - f[o][s]) / i);
						}
					}
					f && Wc(this.relativeTarget, f) && (this.isProjectionDirty = !1), f ||= Bc(), pc(f, this.relativeTarget);
				}
				c && (this.animationValues = a, ac(a, i, this.latestValues, n, d, u)), r?.rotate !== void 0 && (this.animationValues ||= a, this.animationValues.pathRotation = r.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n;
			}, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
		}
		startAnimation(e) {
			this.notifyListeners("animationStart");
			let t = this.isSpringLayout = e.type === "spring";
			this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.resumingFrom && (this.resumingFrom.edgeValues = void 0), this.pendingAnimation &&= (Bn(this.pendingAnimation), void 0), this.pendingAnimation = B.update(() => {
				rl.hasAnimatedSinceResize = !0, this.motionValue ||= Xa(0), this.motionValue.jump(0, !1);
				let n = this.startVelocity;
				this.startVelocity = void 0;
				let r = e, i = 0;
				if (t) {
					if (e.mass === "auto") {
						let t = this.layout?.layoutBox;
						r = dc(e, t && Math.sqrt(yc(t.x) * yc(t.y)));
					}
					let t = this.relativeStart;
					if ((n || t) && !e.repeat) {
						if (typeof n == "number") i = n;
						else {
							let e = n && this.animationEdges;
							r = {
								...r,
								type: (r) => {
									let i = [r.velocity, ...n || []].map((t, n) => _r({
										...r,
										keyframes: n ? [e[n - 1], 0] : r.keyframes,
										velocity: t
									})), a = i.length;
									t && i.push(_r({
										...r,
										keyframes: [0, 0],
										velocity: 1e3,
										restDelta: .5,
										restSpeed: 5
									}));
									let o = 0, s = [], c = {
										calculatedDuration: null,
										next: (t) => {
											o = t;
											let n = i[0].next(t), r = n.done;
											for (let e = 1; e < i.length; e++) {
												let { value: n, done: o } = i[e].next(t);
												e < a ? s[e - 1] = n : this.impulse = n / 1e3, r &&= o;
											}
											return e && (this.edgeValues = s), n.done = r, n;
										}
									};
									return c.calculatedDuration = Gn(c), c.next(0), this.edgeVelocity = (e) => i[e + 1].velocity(o), c;
								}
							};
						}
					}
				}
				let a = Ys(this.motionValue, [0, 1e3], {
					...r,
					velocity: i,
					isSync: !0,
					onUpdate: (t) => {
						this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t);
					},
					onComplete: () => {
						e.onComplete && e.onComplete(), this.completeAnimation();
					}
				});
				this.currentAnimation = a, Ir(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
			});
		}
		completeAnimation() {
			this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
			let e = this.getStack();
			e && e.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0, this.notifyListeners("animationComplete");
		}
		finishAnimation() {
			this.currentAnimation && (this.edgeValues = this.impulse = void 0, this.mixTargetDelta?.(al), this.currentAnimation.stop()), this.completeAnimation();
		}
		applyTransformsToTarget() {
			let e = this.getLead(), { targetWithTransforms: t, layout: n, latestValues: r } = e, { target: i } = e;
			if (t && i && n) {
				if (this !== e && this.layout && n && Fl(this.options.animationType, this.layout.layoutBox, n.layoutBox)) {
					let { layoutBox: e } = this.layout, t = i;
					i = this.target || Bc(), Pl(i.x, t.x, e.x), Pl(i.y, t.y, e.y);
				}
				pc(t, i), Rs(t, r), Sc(this.projectionDeltaWithTransform, this.layoutCorrected, t, r);
			}
		}
		registerSharedNode(e, t) {
			this.sharedNodes.has(e) || this.sharedNodes.set(e, new Yc()), this.sharedNodes.get(e).add(t);
			let n = t.options.initialPromotionConfig;
			t.promote({
				transition: n?.transition,
				preserveFollowOpacity: n?.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0
			});
		}
		isLead() {
			let e = this.getStack();
			return !e || e.lead === this;
		}
		getLead() {
			let { layoutId: e } = this.options;
			return e && this.getStack()?.lead || this;
		}
		getPrevLead() {
			let { layoutId: e } = this.options;
			return e ? this.getStack()?.prevLead : void 0;
		}
		getStack() {
			let { layoutId: e } = this.options;
			if (e) return this.root.sharedNodes.get(e);
		}
		promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
			this.getStack()?.promote(this, n), e && (this.projectionDelta = void 0, this.needsReset = !0), t && this.setOptions({ transition: t });
		}
		relegate() {
			return this.getStack()?.relegate(this) || !1;
		}
		resetSkewAndRotation() {
			let { visualElement: e } = this.options;
			if (!e) return;
			let { latestValues: t } = e;
			if (!Ts(t)) return;
			let n = {};
			for (let t = 0; t < il.length; t++) sl(il[t], e, n, this.animationValues);
			for (let t = 0; t < Cs.length; t++) sl(Cs[t], e, n, this.animationValues);
			e.render();
			for (let t in n) e.setStaticValue(t, n[t]), this.animationValues && (this.animationValues[t] = n[t]);
			e.scheduleRender();
		}
		applyProjectionStyles(e, t) {
			if (!this.instance || this.isSVG) return;
			let n = this.getLead();
			if (!this.isVisible && n !== this) {
				e.visibility = "hidden";
				return;
			}
			let r = this.getTransformTemplate();
			if (this.needsReset) {
				this.needsReset = !1, e.visibility = "", e.opacity = "", e.pointerEvents = tc(t?.pointerEvents) || "", e.transform = r ? r(this.latestValues, "") : "none";
				return;
			}
			if (!this.projectionDelta || !this.layout || !n.target) {
				(this.options.layoutId || this.needsShow) && (this.needsShow = !1, e.visibility = "", e.opacity = this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity, e.pointerEvents = tc(t?.pointerEvents) || ""), this.hasProjected && !ws(this.latestValues) && (e.transform = r ? r({}, "") : "none", this.hasProjected = !1);
				return;
			}
			e.visibility = "";
			let i = n.animationValues || n.latestValues;
			this.applyTransformsToTarget();
			let a = $c(this.projectionDeltaWithTransform, this.treeScale, i);
			r && (a = r(i, a)), e.transform = a;
			let { x: o, y: s } = this.projectionDelta;
			e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`, e.opacity = n.animationValues ? n === this ? i.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : i.opacityExit : n === this ? i.opacity === void 0 ? "" : i.opacity : i.opacityExit === void 0 ? 0 : i.opacityExit;
			for (let t in Xs) {
				if (i[t] === void 0) continue;
				let { correct: r, applyTo: o, isCSSVariable: s } = Xs[t], c = a === "none" ? i[t] : r(i[t], n);
				if (o) {
					let t = o.length;
					for (let n = 0; n < t; n++) e[o[n]] = c;
				} else s ? this.options.visualElement.renderState.vars[t] = c : e[t] = c;
			}
			this.options.layoutId && (e.pointerEvents = n === this ? tc(t?.pointerEvents) || "" : "none");
		}
		clearSnapshot() {
			this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
		}
		resetTree() {
			this.root.nodes.forEach((e) => e.currentAnimation?.stop()), this.root.nodes.forEach(_l), this.root.sharedNodes.clear();
		}
	};
}
function fl(e) {
	e.updateLayout(), bl(e);
}
function pl(e) {
	let t = e.resumeFrom?.snapshot || e.snapshot;
	if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
		let { layoutBox: n, measuredBox: r } = e.layout, { animationType: i } = e.options, a = t.source !== e.layout.source, o = (r, a) => {
			if (i === "size") el((e) => {
				let t = yc(r[e]);
				r[e].min = a[e].min, r[e].max = r[e].min + t;
			});
			else if (i === "x" || i === "y") {
				let e = i === "x" ? "y" : "x";
				fc(r[e], a[e]);
			} else Fl(i, t.layoutBox, n) && el((t) => {
				let n = yc(a[t]);
				r[t].max = r[t].min + n, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[t].max = e.relativeTarget[t].min + n);
			});
		}, s = a ? t.measuredBox : t.layoutBox;
		o(s, n);
		let c = Rc();
		Sc(c, n, t.layoutBox);
		let l = Rc();
		Sc(l, a ? e.applyTransform(r, !0) : n, s);
		let u = !Hc(c), d = !1, f = e.getClosestProjectingParent();
		if ((!a || f?.options.layoutRoot && e.resumeFrom?.path.includes(f)) && f && !f.resumeFrom) {
			let { snapshot: r, layout: i } = f;
			if (r && i) {
				let s = e.options.layoutAnchor || void 0, c = Bc();
				Ec(c, a ? e.resumeFrom.applyTransform(t.layoutBox, !0, void 0, !0, f.depth + 1) : t.layoutBox, r.layoutBox, s);
				let l = Bc();
				Ec(l, n, i.layoutBox, s), a && o(c, l), Kc(c, l) || (d = !0), f.options.layoutRoot && (e.relativeTarget = l, e.relativeTargetOrigin = c, e.relativeParent = f);
			}
		}
		e.notifyListeners("didUpdate", {
			layout: n,
			snapshot: t,
			delta: l,
			layoutDelta: c,
			hasLayoutChanged: u,
			hasRelativeLayoutChanged: d
		});
	} else e.isLead() && e.options.onExitComplete?.();
	e.options.transition = void 0;
}
function ml(e) {
	Zs.countProjection?.(0), e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty ||= !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty), e.isTransformDirty ||= e.parent.isTransformDirty);
}
function hl(e) {
	e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function gl(e) {
	e.clearSnapshot();
}
function _l(e) {
	e.clearMeasurements();
}
function vl(e) {
	e.isLayoutDirty = !0, e.updateLayout();
}
function yl(e) {
	e.isLayoutDirty = !1;
}
function bl(e) {
	let { snapshot: t, dragAncestor: n } = e, r = n?.isAnimationBlocked && n.layout;
	if (!t || !r || e.resumeFrom || e.isAnimationBlocked) return;
	let i = n.dragSnapshot;
	el((e) => Fs(t.layoutBox[e], r.layoutBox[e].min - i.layoutBox[e].min));
}
function xl(e) {
	e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.dragSnapshot || e.layout, e.isLayoutDirty = !0);
}
function Sl(e) {
	e.relativeTarget && e.relativeParent?.isLayoutDirty && (e.currentAnimation ? e.isLayoutDirty = !0 : (e.targetDelta = void 0, e.removeRelativeTarget()));
}
function Cl(e) {
	let { visualElement: t } = e.options;
	t?.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function wl(e) {
	e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function Tl(e) {
	e.resolveTargetDelta();
}
function El(e) {
	e.calcProjection();
}
function Dl(e) {
	e.resetSkewAndRotation();
}
function Ol(e, t, n, r, i) {
	let a = n.max - n.min, o = a ? Math.max(0, (a + i - r) / a) : 1, s = e.originPoint = t.originPoint;
	e.origin = t.origin, e.scale = o, e.translate = n.min + r - (s + (n.min - s) * o);
}
function kl(e, t, n) {
	e.translate = z(t.translate, 0, n), e.scale = z(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function Al(e, t, n, r) {
	e.min = z(t.min, n.min, r), e.max = z(t.max, n.max, r);
}
function jl(e, t, n, r) {
	Al(e.x, t.x, n.x, r), Al(e.y, t.y, n.y, r);
}
function Ml(e) {
	return e.animationValues?.opacityExit !== void 0;
}
var Nl = {
	duration: .45,
	ease: [
		.4,
		0,
		.1,
		1
	]
};
function Pl(e, t, n) {
	e.max = yc(n) + (e.min = t.min);
}
function Fl(e, t, n) {
	return e === "position" || e === "preserve-aspect" && !bc(qc(t), qc(n), .2);
}
function Il(e) {
	return e !== e.root && e.scroll?.wasRoot;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/add-dom-event.mjs
function Ll(e, t, n, r = { passive: !0 }) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/node/DocumentProjectionNode.mjs
var Rl = /* @__PURE__ */ dl({
	attachResizeListener: (e, t) => Ll(e, "resize", t),
	measureScroll: Vs,
	checkIsScrollRoot: () => !0
}), zl = { current: void 0 }, Bl = /* @__PURE__ */ dl({
	measureScroll: (e) => ({
		x: e.scrollLeft,
		y: e.scrollTop
	}),
	defaultParent: () => {
		if (!zl.current) {
			let e = new Rl({});
			e.mount(window), e.setOptions({ layoutScroll: !0 }), zl.current = e;
		}
		return zl.current;
	},
	resetTransform: (e, t) => {
		e.style.transform = t === void 0 ? "none" : t;
	},
	checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), Vl = /* @__PURE__ */ new WeakMap();
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs
function Hl(e) {
	return typeof e == "object" && !!e && typeof e.start == "function";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs
function Ul(e) {
	return typeof e == "string" || Array.isArray(e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/variant-props.mjs
var Wl = [
	"animate",
	"whileInView",
	"whileFocus",
	"whileHover",
	"whileTap",
	"whileDrag",
	"whilePinch",
	"exit"
], Gl = /* @__PURE__ */ ["initial"].concat(Wl);
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs
function Kl(e) {
	if (Hl(e.animate)) return !0;
	for (let t = 0; t < Gl.length; t++) if (Ul(e[Gl[t]])) return !0;
	return !1;
}
function ql(e) {
	return !!(Kl(e) || e.variants);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/motion-values.mjs
function Jl(e, t, n) {
	for (let r in t) {
		let i = t[r], a = n[r];
		if (bo(i)) e.addValue(r, i);
		else if (bo(a)) e.addValue(r, Xa(i, { owner: e }));
		else if (a !== i) {
			if (e.hasValue(r)) {
				let t = e.getValue(r);
				t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
			} else {
				let t = e.getStaticValue(r);
				e.addValue(r, Xa(t === void 0 ? i : t, { owner: e }));
			}
		}
	}
	for (let r in n) t[r] === void 0 && e.removeValue(r);
	return t;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs
var Yl = { current: null }, Xl = { current: !1 }, Zl = typeof window < "u";
function Ql() {
	if (Xl.current = !0, Zl) {
		if (window.matchMedia) {
			let e = window.matchMedia("(prefers-reduced-motion)"), t = () => Yl.current = e.matches;
			e.addEventListener("change", t), t();
		} else Yl.current = !1;
	}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/VisualElement.mjs
var $l = [
	"AnimationStart",
	"AnimationComplete",
	"Update",
	"BeforeLayoutMeasure",
	"LayoutMeasure",
	"LayoutAnimationStart",
	"LayoutAnimationComplete"
], eu = {};
function tu(e) {
	eu = e;
}
function nu() {
	return eu;
}
var ru = class {
	scrapeMotionValuesFromProps(e, t, n) {
		return {};
	}
	constructor({ parent: e, props: t, presenceContext: n, reducedMotionConfig: r, skipAnimations: i, blockInitialAnimation: a, visualState: o }, s = {}) {
		this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Ni, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
			this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
		}, this.renderScheduledAt = 0, this.scheduleRender = () => {
			let e = I.now();
			this.renderScheduledAt < e && (this.renderScheduledAt = e, B.render(this.render, !1, !0));
		};
		let { latestValues: c, renderState: l } = o;
		this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = t.initial ? { ...c } : {}, this.renderState = l, this.parent = e, this.props = t, this.presenceContext = n, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = r, this.skipAnimationsConfig = i, this.options = s, this.blockInitialAnimation = !!a, this.isControllingVariants = Kl(t), this.isVariantNode = ql(t), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
		let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
		for (let e in d) {
			let t = d[e];
			c[e] !== void 0 && bo(t) && t.set(c[e]);
		}
	}
	mount(e) {
		let t = this.presenceContext;
		if (this.hasBeenMounted && t?.isPresent !== !1 && !t?.keepValuesOnRemount) for (let e in this.initialValues) this.values.get(e)?.jump(this.initialValues[e]), this.latestValues[e] = this.initialValues[e];
		if (this.current = e, Vl.set(e, this), this.projection?.instance || this.projection?.mount(e), this.isVariantNode && !this.isControllingVariants) {
			let e = this;
			do
				e = e.props.inherit !== !1 && e.parent;
			while (e && !e.isVariantNode);
			if (e) {
				let { variantChildren: t } = e;
				t.add(this), this.removeFromVariantTree = () => t.delete(this);
			}
		}
		this.values.forEach((e, t) => this.bindToMotionValue(t, e)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Xl.current || Ql(), this.shouldReduceMotion = Yl.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
	}
	unmount() {
		this.projection?.unmount(), Bn(this.notifyUpdate), Bn(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree?.(), this.parent?.removeChild(this);
		for (let e in this.events) this.events[e].clear();
		for (let e in this.features) {
			let t = this.features[e];
			t && (t.unmount(), t.isMounted = !1);
		}
		this.current = null;
	}
	addChild(e) {
		this.children.add(e), (this.enteringChildren ||= /* @__PURE__ */ new Set()).add(e);
	}
	removeChild(e) {
		this.children.delete(e), this.enteringChildren?.delete(e);
	}
	bindToMotionValue(e, t) {
		if (this.valueSubscriptions.get(e)?.(), t.accelerate && ta.has(e) && this.current instanceof HTMLElement) {
			let { factory: n, keyframes: r, times: i, ease: a, duration: o } = t.accelerate, s = new Ki({
				element: this.current,
				name: e,
				keyframes: r,
				times: i,
				ease: a,
				duration: /* @__PURE__ */ Xe(o)
			}), c = n(s);
			this.valueSubscriptions.set(e, () => {
				c(), s.cancel();
			});
			return;
		}
		let n = hi.has(e);
		n && this.onBindTransform && this.onBindTransform();
		let r = t.on("change", (t) => {
			this.latestValues[e] = t, this.props.onUpdate && B.preRender(this.notifyUpdate), n && (this.projection && (this.projection.isTransformDirty = !0), ma.get(this.current)?.check()), this.scheduleRender();
		}), i;
		typeof window < "u" && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, e, t)), this.valueSubscriptions.set(e, () => {
			r(), i?.();
		});
	}
	sortNodePosition(e) {
		return !this.current || !e.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
	}
	updateFeatures() {
		let e = "animation";
		for (e in eu) {
			let t = eu[e];
			if (!t) continue;
			let { isEnabled: n, Feature: r } = t;
			if (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)), this.features[e]) {
				let t = this.features[e];
				t.isMounted ? t.update() : (t.mount(), t.isMounted = !0);
			}
		}
	}
	triggerBuild() {
		this.build(this.renderState, this.latestValues, this.props);
	}
	measureViewportBox() {
		return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Bc();
	}
	getStaticValue(e) {
		return this.latestValues[e];
	}
	setStaticValue(e, t) {
		this.latestValues[e] = t;
	}
	update(e, t) {
		let { transformTemplate: n, onUpdate: r } = this.props;
		(e.transformTemplate || n) && this.scheduleRender(), (e.transformTemplate && !n || e.onUpdate && !r) && ma.get(this.current)?.demote(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t;
		for (let t = 0; t < $l.length; t++) {
			let n = $l[t];
			this.propEventSubscriptions[n]?.(), delete this.propEventSubscriptions[n];
			let r = e["on" + n];
			r && (this.propEventSubscriptions[n] = this.on(n, r));
		}
		this.prevMotionValues = Jl(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue?.();
	}
	getProps() {
		return this.props;
	}
	getVariant(e) {
		return this.props.variants?.[e];
	}
	getDefaultTransition() {
		return this.props.transition;
	}
	getTransformPagePoint() {
		return this.props.transformPagePoint;
	}
	addValue(e, t) {
		let n = this.values.get(e);
		if (t !== n) {
			n && this.removeValue(e), this.bindToMotionValue(e, t), this.values.set(e, t);
			let r = t.get();
			r !== void 0 && (this.latestValues[e] = r);
		}
	}
	removeValue(e) {
		this.values.delete(e), this.valueSubscriptions.get(e)?.(), this.valueSubscriptions.delete(e), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
	}
	hasValue(e) {
		return this.values.has(e);
	}
	getValue(e, t) {
		let n = this.props.values?.[e];
		return n || (n = this.values.get(e), n === void 0 && t !== void 0 && (n = Xa(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n);
	}
	readValue(e, t) {
		let n = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
		return n != null && (typeof n == "string" && (He(n) || We(n)) ? n = parseFloat(n) : typeof n != "number" && !gn.test(n) && gn.test(t) && (n = ti(e, t)), this.setBaseTarget(e, bo(n) ? n.get() : n)), bo(n) ? n.get() : n;
	}
	setBaseTarget(e, t) {
		this.baseTarget[e] = t;
	}
	on(e, t) {
		return (this.events[e] || (this.events[e] = new Ye())).add(t);
	}
	notify(e, ...t) {
		this.events[e]?.notify(...t);
	}
	scheduleRenderMicrotask() {
		qs.render(this.render);
	}
}, iu = class extends ru {
	constructor() {
		super(...arguments), this.KeyframeResolver = Lo;
	}
	sortInstanceNodePosition(e, t) {
		return e.compareDocumentPosition(t) & 2 ? 1 : -1;
	}
	getBaseTargetFromProps(e, t) {
		let n = e.style;
		return n ? n[t] : void 0;
	}
	removeValueFromRenderState(e, { vars: t, style: n }) {
		delete t[e], delete n[e];
	}
	handleChildMotionValue() {
		this.childSubscription && (this.childSubscription(), delete this.childSubscription);
		let { children: e } = this.props;
		bo(e) && (this.childSubscription = e.on("change", (e) => {
			this.current && (this.current.textContent = `${e}`);
		}));
	}
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/render.mjs
function au(e, { style: t, vars: n }, r, i) {
	let a = e.style, o;
	for (o in t) a[o] = t[o];
	for (o in i?.applyProjectionStyles(a, r), n) a.setProperty(o, n[o]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs
function ou(e, { layout: t, layoutId: n }) {
	return hi.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Xs[e] || e === "opacity");
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs
function U(e, t, n) {
	let r = e.style, i = t?.style, a = {};
	if (!r) return a;
	for (let t in r) (bo(r[t]) || i && bo(i[t]) || ou(t, e) || n?.getValue(t)?.liveStyle !== void 0) && (a[t] = r[t]);
	return a;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs
function su(e) {
	return window.getComputedStyle(e);
}
var cu = class extends iu {
	constructor() {
		super(...arguments), this.type = "html", this.renderInstance = au;
	}
	mount(e) {
		super.mount(e);
	}
	readValueFromInstance(e, t) {
		if (hi.has(t)) return this.projection?.isProjecting ? di(t) : pi(e, t);
		{
			let n = su(e), r = (Tt(t) ? n.getPropertyValue(t) : n[t]) || 0;
			return typeof r == "string" ? r.trim() : r;
		}
	}
	measureInstanceViewportBox(e, { transformPagePoint: t }) {
		return zs(e, t);
	}
	build(e, t, n) {
		ss(e, t, n.transformTemplate);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return U(e, t, n);
	}
}, lu = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1;
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/event-info.mjs
function uu(e) {
	return { point: {
		x: e.pageX,
		y: e.pageY
	} };
}
var du = (e) => (t) => lu(t) && e(t, uu(t));
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/add-pointer-event.mjs
function fu(e, t, n, r) {
	return Ll(e, t, du(n), r);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/handle-element.mjs
var pu = /* @__PURE__ */ new WeakMap(), mu, hu = (e, t, n) => (r, i) => i && i[0] ? i[0][e + "Size"] : Ko(r) && "getBBox" in r ? r.getBBox()[t] : r[n], gu = /*@__PURE__*/ hu("inline", "width", "offsetWidth"), _u = /*@__PURE__*/ hu("block", "height", "offsetHeight");
function vu({ target: e, borderBoxSize: t }) {
	pu.get(e)?.forEach((n) => {
		n(e, {
			get width() {
				return gu(e, t);
			},
			get height() {
				return _u(e, t);
			}
		});
	});
}
function yu(e) {
	e.forEach(vu);
}
function bu() {
	typeof ResizeObserver < "u" && (mu = new ResizeObserver(yu));
}
function xu(e, t) {
	mu || bu();
	let n = Xo(e);
	return n.forEach((e) => {
		let n = pu.get(e);
		n || (n = /* @__PURE__ */ new Set(), pu.set(e, n)), n.add(t), mu?.observe(e);
	}), () => {
		n.forEach((e) => {
			let n = pu.get(e);
			n?.delete(t), n?.size || mu?.unobserve(e);
		});
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/handle-window.mjs
var Su = /* @__PURE__ */ new Set(), Cu;
function wu() {
	Cu = () => {
		let e = {
			get width() {
				return window.innerWidth;
			},
			get height() {
				return window.innerHeight;
			}
		};
		Su.forEach((t) => t(e));
	}, window.addEventListener("resize", Cu);
}
function Tu(e) {
	return Su.add(e), Cu || wu(), () => {
		Su.delete(e), !Su.size && typeof Cu == "function" && (window.removeEventListener("resize", Cu), Cu = void 0);
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/index.mjs
function Eu(e, t) {
	return Jo(typeof e == "function" ? Tu(e) : xu(e, t));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/distance.mjs
var Du = (e, t) => Math.abs(e - t);
function Ou(e, t) {
	let n = Du(e.x, t.x), r = Du(e.y, t.y);
	return Math.sqrt(n ** 2 + r ** 2);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/pan/PanSession.mjs
var ku = /*#__PURE__*/ new Set(["auto", "scroll"]), Au = class {
	constructor(e, t, { transformPagePoint: n, contextWindow: r = window, dragSnapToOrigin: i = !1, distanceThreshold: a = 3, element: o, immediate: s } = {}) {
		if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.onElementScroll = (e) => {
			this.handleScroll(e.target);
		}, this.onWindowScroll = () => {
			this.handleScroll(window);
		}, this.updatePoint = () => {
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Mu(this.lastRawMoveEventInfo, this.transformPagePoint));
			let e = Pu(this.lastMoveEventInfo, this.history), t = this.startEvent !== null, n = Ou(e.offset, {
				x: 0,
				y: 0
			}) >= this.distanceThreshold;
			if (!t && !n) return;
			let { point: r } = e;
			this.history.push({
				...r,
				timestamp: I.now()
			});
			let { onStart: i, onMove: a } = this.handlers;
			t || (i?.(this.lastMoveEvent, e), this.startEvent = this.lastMoveEvent), a?.(this.lastMoveEvent, e);
		}, this.handlePointerMove = (e, t) => {
			this.handleScroll(window), this.lastMoveEvent = e, this.lastRawMoveEventInfo = t, this.lastMoveEventInfo = Mu(t, this.transformPagePoint), this.hasPendingMove = !0, B.update(this.updatePoint, !0);
		}, this.handlePointerUp = (e, t) => {
			this.hasPendingMove && this.updatePoint(), this.end();
			let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
			if ((this.dragSnapToOrigin || !this.startEvent) && i?.(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			let a = Pu(e.type === "pointercancel" ? this.lastMoveEventInfo : Mu(t, this.transformPagePoint), this.history);
			this.startEvent && n?.(e, a), r?.(e, a);
		}, !lu(e)) return;
		this.dragSnapToOrigin = i, this.handlers = t, this.transformPagePoint = n, this.distanceThreshold = s ? 0 : a, this.contextWindow = r || window;
		let c = uu(e), l = Mu(c, this.transformPagePoint), { point: u } = l;
		this.history = [{
			...u,
			timestamp: I.now()
		}];
		let { onSessionStart: d } = t;
		d && d(e, Pu(l, this.history));
		let f = {
			passive: !0,
			capture: !0
		};
		this.removeListeners = qe(fu(this.contextWindow, "pointermove", this.handlePointerMove, f), fu(this.contextWindow, "pointerup", this.handlePointerUp, f), fu(this.contextWindow, "pointercancel", this.handlePointerUp, f)), o && this.startScrollTracking(o), s && (this.handlePointerMove(e, c), this.updatePoint());
	}
	startScrollTracking(e) {
		let t = e.parentElement;
		for (; t;) {
			let e = getComputedStyle(t);
			(ku.has(e.overflowX) || ku.has(e.overflowY)) && this.scrollPositions.set(t, ju(t)), t = t.parentElement;
		}
		this.scrollPositions.set(window, ju(window)), this.removeScrollListeners = qe(Ll(window, "scroll", this.onElementScroll, { capture: !0 }), Ll(window, "scroll", this.onWindowScroll, {}));
	}
	handleScroll(e) {
		let t = this.scrollPositions.get(e);
		if (!t) return;
		let n = e === window, r = ju(e), i = {
			x: r.x - t.x,
			y: r.y - t.y
		};
		(i.x !== 0 || i.y !== 0) && (n ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(e, r), B.update(this.updatePoint, !0));
	}
	updateHandlers(e) {
		this.handlers = e;
	}
	end() {
		this.removeListeners?.(), this.removeScrollListeners?.(), this.scrollPositions.clear(), Bn(this.updatePoint);
	}
}, ju = (e) => e === window ? {
	x: window.scrollX,
	y: window.scrollY
} : {
	x: e.scrollLeft,
	y: e.scrollTop
};
function Mu(e, t) {
	return t ? { point: t(e.point) } : e;
}
function Nu(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}
function Pu({ point: e }, t) {
	return {
		point: e,
		delta: Nu(e, Iu(t)),
		offset: Nu(e, Fu(t)),
		velocity: Lu(t, .1)
	};
}
function Fu(e) {
	return e[0];
}
function Iu(e) {
	return e[e.length - 1];
}
function Lu(e, t) {
	if (e.length < 2) return {
		x: 0,
		y: 0
	};
	let n = e.length - 1, r = null, i = Iu(e);
	for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > /* @__PURE__ */ Xe(t)));) n--;
	if (!r) return {
		x: 0,
		y: 0
	};
	r === e[0] && e.length > 2 && i.timestamp - r.timestamp > /* @__PURE__ */ Xe(t) * 2 && (r = e[1]);
	let a = /* @__PURE__ */ Ze(i.timestamp - r.timestamp);
	if (a === 0) return {
		x: 0,
		y: 0
	};
	let o = {
		x: (i.x - r.x) / a,
		y: (i.y - r.y) / a
	};
	return o.x === 1e400 && (o.x = 0), o.y === 1e400 && (o.y = 0), o;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/utils/is-keyboard-accessible.mjs
var Ru = /* @__PURE__ */ new Set([
	"BUTTON",
	"INPUT",
	"SELECT",
	"TEXTAREA",
	"A"
]);
function zu(e) {
	return Ru.has(e.tagName) || e.isContentEditable === !0;
}
var Bu = /* @__PURE__ */ new Set([
	"INPUT",
	"SELECT",
	"TEXTAREA"
]);
function Vu(e) {
	return Bu.has(e.tagName) || e.isContentEditable === !0;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs
var Hu = {
	x: !1,
	y: !1
};
function Uu() {
	return Hu.x || Hu.y;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/state/set-active.mjs
function Wu(e) {
	return e === "x" || e === "y" ? Hu[e] ? null : (Hu[e] = !0, () => {
		Hu[e] = !1;
	}) : Hu.x || Hu.y ? null : (Hu.x = Hu.y = !0, () => {
		Hu.x = Hu.y = !1;
	});
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/utils/constraints.mjs
function Gu(e, { min: t, max: n }, r) {
	return t !== void 0 && e < t ? e = r ? z(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? z(n, e, r.max) : Math.min(e, n)), e;
}
function Ku(e, t, n) {
	return {
		min: t === void 0 ? void 0 : e.min + t,
		max: n === void 0 ? void 0 : e.max + n - (e.max - e.min)
	};
}
function qu(e, { top: t, left: n, bottom: r, right: i }) {
	return {
		x: Ku(e.x, n, i),
		y: Ku(e.y, t, r)
	};
}
function Ju(e, t) {
	let n = t.min - e.min, r = t.max - e.max;
	return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
		min: n,
		max: r
	};
}
function Yu(e, t) {
	return {
		x: Ju(e.x, t.x),
		y: Ju(e.y, t.y)
	};
}
function Xu(e, t) {
	let n = .5, r = yc(e), i = yc(t);
	return i > r ? n = /* @__PURE__ */ Je(t.min, t.max - r, e.min) : r > i && (n = /* @__PURE__ */ Je(e.min, e.max - i, t.min)), Be(0, 1, n);
}
function Zu(e, t) {
	let n = {};
	return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
var Qu = .35;
function $u(e = Qu) {
	return e === !1 ? e = 0 : e === !0 && (e = Qu), {
		x: ed(e, "left", "right"),
		y: ed(e, "top", "bottom")
	};
}
function ed(e, t, n) {
	return {
		min: td(e, t),
		max: td(e, n)
	};
}
function td(e, t) {
	return typeof e == "number" ? e : e[t] || 0;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/VisualElementDragControls.mjs
function W(e) {
	let t = "";
	for (let n of e.path) {
		n.scroll = void 0, n.updateScroll();
		let { scroll: r } = n;
		n !== e.root && r && (t += r.offset.x + "," + r.offset.y + ",");
	}
	return t;
}
var nd = /* @__PURE__ */ new WeakMap(), G = class {
	constructor(e, t = () => e.getProps()) {
		this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
			x: 0,
			y: 0
		}, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Bc(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e, this.readProps = t;
	}
	start(e, t = {}) {
		if (this.visualElement.presenceContext?.isPresent === !1) return;
		let n = (e) => {
			t.snapToCursor && this.snapToCursor(e), this.stopAnimation();
		}, r = (e, t) => {
			let { drag: n, dragConstraints: r, dragPropagation: i, onDragStart: a } = this.getProps();
			if (n && !i && (this.openDragLock?.(), this.openDragLock = Wu(n), !this.openDragLock)) return;
			this.latestPointerEvent = e, this.latestPanInfo = t, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints();
			let { projection: o } = this.visualElement;
			o && (o.isAnimationBlocked = !0, o.target = void 0), el((e) => {
				let t = this.getAxisMotionValue(e).get() || 0;
				if (Dt(t) && (t = lo(t, this.visualElement.current) || 0), L.test(t)) t = parseFloat(t);
				else if (Kt.test(t)) {
					let n = o?.layout?.layoutBox[e];
					n && (t = yc(n) * (parseFloat(t) / 100));
				}
				this.originPoint[e] = t;
			}), this.point = typeof r == "function" && r(this), a && B.update(() => a(e, t), !1, !0), So(this.visualElement, "transform"), this.visualElement.animationState?.setActive("whileDrag", !0);
		}, i = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t;
			let { dragPropagation: n, dragDirectionLock: r, onDirectionLock: i, onDrag: a } = this.getProps();
			if (!n && !this.openDragLock) return;
			let { offset: o } = t;
			if (r && this.currentDirection === null) {
				if (this.currentDirection = sd(o), this.currentDirection === null) return;
				i && i(this.currentDirection);
			}
			this.updateAxis("x", o), this.updateAxis("y", o), this.point && this.point.move(), this.visualElement.render(), a && B.update(() => a(e, t), !1, !0);
		}, a = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t, this.stop(e, t), this.latestPointerEvent = null, this.latestPanInfo = null;
		}, o = () => {
			let { dragSnapToOrigin: e } = this.getProps();
			(e || this.constraints || this.point) && this.startAnimation({
				x: 0,
				y: 0
			});
		}, { dragSnapToOrigin: s } = this.getProps();
		this.panSession = new Au(e, {
			onSessionStart: n,
			onStart: r,
			onMove: i,
			onSessionEnd: a,
			resumeAnimation: o
		}, {
			...t,
			transformPagePoint: this.visualElement.getTransformPagePoint(),
			dragSnapToOrigin: s,
			contextWindow: this.visualElement.current?.ownerDocument.defaultView,
			element: this.visualElement.current
		});
	}
	stop(e, t, n) {
		let r = e || this.latestPointerEvent, i = t || this.latestPanInfo, a = this.isDragging;
		if (this.cancel(), !a || !i || !r) return;
		let { velocity: o } = i;
		this.startAnimation(o, n);
		let { onDragEnd: s } = this.getProps();
		s && B.postRender(() => s(r, i));
	}
	cancel() {
		this.isDragging = !1;
		let { projection: e, animationState: t } = this.visualElement;
		e && (e.isAnimationBlocked = !1), this.endPanSession(), !this.getProps().dragPropagation && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t?.setActive("whileDrag", !1);
	}
	endPanSession() {
		this.panSession?.end(), this.panSession = void 0;
	}
	updateAxis(e, t) {
		let { drag: n } = this.readProps();
		if (!t || !od(e, n, this.currentDirection)) return;
		let r = this.getAxisMotionValue(e), i = this.originPoint[e] + t[e], a = this.constraints && this.constraints[e];
		a && (i = Gu(i, a, this.elastic[e])), this.point ? this.point[e] = i : r.set(i);
	}
	resolveConstraints() {
		let { dragConstraints: e, dragElastic: t } = this.getProps(), { projection: n } = this.visualElement, r = n && (n.layout || n.measure(!1)), i = this.constraints;
		K(e) ? this.constraints && this.scroll === W(n) || (this.constraints = this.resolveRefConstraints()) : this.constraints = e && r && typeof e == "object" ? qu(r.layoutBox, e) : !1, this.elastic = $u(t), i !== this.constraints && !K(e) && r && this.constraints && !this.hasMutatedConstraints && el((e) => {
			this.constraints !== !1 && this.getAxisMotionValue(e) && (this.constraints[e] = Zu(r.layoutBox[e], this.constraints[e]));
		});
	}
	resolveRefConstraints() {
		let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
		if (!K(e)) return !1;
		let n = rd(e), { projection: r } = this.visualElement;
		if (!r || !r.layout) return !1;
		this.scroll = W(r);
		let i = Bs(n, r.root, this.visualElement.getTransformPagePoint()), a = Yu(r.layout.layoutBox, r.removeElementScroll(i));
		if (t) {
			let e = t(ys(a));
			this.hasMutatedConstraints = !!e, e && (a = vs(e));
		}
		return a;
	}
	startAnimation(e, t) {
		let { drag: n, dragMomentum: r, dragElastic: i, dragTransition: a, dragSnapToOrigin: o, onDragTransitionEnd: s } = this.getProps(), c = {
			bounceStiffness: i ? 200 : 1e6,
			bounceDamping: i ? 40 : 1e7,
			timeConstant: 750,
			restDelta: 1,
			restSpeed: 10,
			...a
		}, l = (i) => r && !(this.point && o) && od(i, t || n, this.currentDirection) ? e[i] : 0;
		if (this.point && !o) return this.point.release({
			x: l("x"),
			y: l("y")
		}, c).then(s);
		let u = this.constraints || {}, d = el((e) => {
			if (!od(e, t || n, this.currentDirection)) return;
			let r = u[e] || {};
			(o === !0 || o === e) && (r = {
				min: 0,
				max: 0
			});
			let i = {
				type: "inertia",
				velocity: l(e),
				...c,
				...r
			};
			return this.startAxisValueAnimation(e, i);
		});
		return Promise.all(d).then(s);
	}
	startAxisValueAnimation(e, t) {
		let n = this.getAxisMotionValue(e);
		return So(this.visualElement, e), n.start(oo(e, n, 0, t, this.visualElement, !1));
	}
	stopAnimation() {
		el((e) => this.getAxisMotionValue(e).stop());
	}
	getAxisMotionValue(e) {
		let t = `_drag${e.toUpperCase()}`;
		return this.readProps()[t] || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
	}
	snapToCursor({ clientX: e, clientY: t }) {
		let { drag: n } = this.getProps(), r = {
			x: e,
			y: t
		}, i = this.visualElement.getTransformPagePoint()?.(r) || r, a = this.visualElement.measureViewportBox();
		el((e) => {
			if (!od(e, n, this.currentDirection)) return;
			let t = this.getAxisMotionValue(e), { min: r, max: o } = a[e];
			t.set((t.get() || 0) + i[e] - z(r, o, .5));
		});
	}
	scalePositionWithinConstraints() {
		if (!this.visualElement.current) return;
		let { drag: e, dragConstraints: t } = this.getProps(), { projection: n } = this.visualElement;
		if (!K(t) || !n || !this.constraints) return;
		this.stopAnimation();
		let r = this.constraints, i = {
			x: 0,
			y: 0
		};
		el((e) => {
			let t = this.getAxisMotionValue(e).get();
			i[e] = Xu({
				min: t,
				max: t
			}, r[e]);
		});
		let { transformTemplate: a } = this.visualElement.getProps();
		this.visualElement.current.style.transform = a ? a({}, "") : "none", n.root?.updateScroll(), n.updateLayout(), this.constraints = !1, this.resolveConstraints(), el((t) => {
			let n = this.getAxisMotionValue(t);
			if (!od(t, e, null) || !n.get()) return;
			let { min: r, max: a } = this.constraints[t];
			n.set(z(r, a, i[t]));
		}), this.visualElement.render();
	}
	addListeners() {
		if (!this.visualElement.current) return;
		nd.set(this.visualElement, this);
		let e = this.visualElement.current, t = fu(e, "pointerdown", (t) => {
			let { drag: n, dragListener: r = !0 } = this.getProps(), i = t.target, a = i !== e && Vu(i);
			n && r && !a && this.start(t);
		}), n, r = () => {
			let { dragConstraints: t } = this.getProps(), r = K(t) && rd(t);
			r && (this.constraints = this.resolveRefConstraints(), n ||= ad(e, r, () => this.scalePositionWithinConstraints()));
		}, { projection: i } = this.visualElement, a = i.addEventListener("measure", r);
		i.layout || (i.root?.updateScroll(), i.updateLayout()), B.read(r);
		let o = Ll(window, "resize", () => this.scalePositionWithinConstraints()), s = i.addEventListener("didUpdate", (({ delta: e, hasLayoutChanged: t }) => {
			this.isDragging && t && (el((t) => {
				if (!od(t, this.getProps().drag, this.currentDirection)) return;
				let n = this.getAxisMotionValue(t);
				this.originPoint[t] += e[t].translate, n.set(n.get() + e[t].translate);
			}), this.visualElement.render());
		}));
		return () => {
			o(), t(), a(), s(), n?.();
		};
	}
	getProps() {
		let e = this.readProps(), { dragElastic: t = Qu, dragMomentum: n = !0 } = e;
		return {
			...e,
			dragElastic: t,
			dragMomentum: n
		};
	}
};
function K(e) {
	return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
}
var rd = (e) => "current" in e ? e.current : e;
function id(e) {
	let t = !0;
	return () => {
		t ? t = !1 : e();
	};
}
function ad(e, t, n) {
	let r = Eu(e, id(n)), i = Eu(t, id(n));
	return () => {
		r(), i();
	};
}
function od(e, t, n) {
	return (t === !0 || t === e) && (n === null || n === e);
}
function sd(e, t = 10) {
	let n = null;
	return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/utils/setup.mjs
function cd(e, t) {
	let n = Xo(e), r = new AbortController();
	return [
		n,
		{
			passive: !0,
			...t,
			signal: r.signal
		},
		Jo(() => r.abort())
	];
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/hover.mjs
function ld(e) {
	return !(e.pointerType === "touch" || Uu());
}
function ud(e, t, n = {}) {
	t = Yo(t);
	let [r, i, a] = cd(e, n);
	return r.forEach((e) => {
		let n = !1, r = !1, a, o = () => {
			e.removeEventListener("pointerleave", u);
		}, s = (e) => {
			a &&= (a(e), void 0), o();
		}, c = (e) => {
			n = !1, window.removeEventListener("pointerup", c), window.removeEventListener("pointercancel", c), r && (r = !1, s(e));
		}, l = () => {
			n = !0, window.addEventListener("pointerup", c, i), window.addEventListener("pointercancel", c, i);
		}, u = (e) => {
			e.pointerType !== "touch" && (n ? r = !0 : s(e));
		};
		e.addEventListener("pointerenter", (n) => {
			if (!ld(n)) return;
			r = !1;
			let o = t(e, n);
			typeof o == "function" && (a = o, e.addEventListener("pointerleave", u, i));
		}, i), e.addEventListener("pointerdown", l, i);
	}), a;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs
var dd = (e, t) => t ? e === t || dd(e, t.parentElement) : !1, fd = /* @__PURE__ */ new WeakSet();
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs
function pd(e) {
	return (t) => {
		t.key === "Enter" && e(t);
	};
}
function md(e, t) {
	e.dispatchEvent(new PointerEvent("pointer" + t, {
		isPrimary: !0,
		bubbles: !0
	}));
}
var hd = (e, t) => {
	let n = !1, r = pd(() => {
		n || fd.has(e) || (n = !0, md(e, "down"));
	}), i = pd(() => {
		n && (n = !1, md(e, "up"));
	});
	e.addEventListener("keydown", r, t), e.addEventListener("keyup", i, t), e.addEventListener("blur", () => {
		e.removeEventListener("keydown", r), e.removeEventListener("keyup", i), n && md(e, "cancel");
	}, {
		...t,
		once: !0
	});
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/index.mjs
function gd(e) {
	return lu(e) && !Uu();
}
var _d = /* @__PURE__ */ new WeakSet(), vd = 100, yd = 8, bd = (e, t, n) => Math.hypot(e.clientX - t.clientX, e.clientY - t.clientY) > n, xd = (e) => e.preventDefault();
function Sd(e, t, n = {}) {
	t = Yo(t);
	let [r, i, a] = cd(e, n), o = /* @__PURE__ */ new WeakMap(), s = (e) => {
		let r = e.currentTarget;
		if (!gd(e) || _d.has(e)) return;
		n.stopPropagation && _d.add(e);
		let { count: a = 1, countTimeout: s = .3, hold: c = 0, repeat: l } = n, u = I.now(), d = /* @__PURE__ */ Xe(c), f = /* @__PURE__ */ Xe(s), p = o.get(r);
		p?.expire(bd(p.event, e, vd)) ? p = void 0 : p && (Bn(p.expire), o.delete(r));
		let m = p ? p.count + 1 : 1, h = m >= a, g = h && (c || l), _ = !c, v = 0, y;
		if (fd.add(r), p) y = p.handlers;
		else {
			let n = t(r, e);
			y = typeof n == "function" ? { onComplete: n } : n || {};
		}
		h && _ && y.onActive?.();
		let b = /* @__PURE__ */ Xe(l), x = d || b, S = u + x, C = !0, w = () => {
			if (i.signal.aborted) return Bn(w);
			let e = Math.min(1 - (S - I.now()) / x, 1);
			C && e < 1 && (e = 0), C = !1, y.onHold?.(e), e < 1 || (_ ? y.onRepeat?.(++v) : (_ = !0, y.onActive?.()), l ? (C = !0, S += x = b) : Bn(w));
		}, T = {
			...i,
			capture: !0
		}, E = (t, n) => {
			if (lu(t)) {
				if (window.removeEventListener("pointerup", D, T), window.removeEventListener("pointercancel", O, T), window.removeEventListener("pointermove", k, T), r.removeEventListener("contextmenu", xd), Bn(w), fd.delete(r), Uu() && (n = !1), n && !h) {
					let n = I.now(), a = (e) => {
						let s = i.signal.aborted;
						if (s || e === !0 || I.now() - n > f) return Bn(a), o.delete(r), s || y.onComplete?.(t, { success: !1 }), !0;
					};
					o.set(r, {
						count: m,
						event: e,
						handlers: y,
						expire: a
					}), B.update(a, !0);
				} else y.onComplete?.(t, { success: n && _ });
			}
		}, D = (e) => {
			E(e, r === window || r === document || n.useGlobalTarget || dd(r, e.target));
		}, O = (e) => {
			E(e, !1);
		}, k = (t) => {
			lu(t) && ((l || !_) && bd(e, t, yd) || a > 1 && Uu()) && O(t);
		};
		window.addEventListener("pointerup", D, T), window.addEventListener("pointercancel", O, T), (g || a > 1) && window.addEventListener("pointermove", k, T), g && (B.update(w, !0), r.addEventListener("contextmenu", xd, {
			...i,
			passive: !1
		}));
	};
	return r.forEach((e) => {
		(n.useGlobalTarget ? window : e).addEventListener("pointerdown", s, i), Go(e) && (e.addEventListener("focus", () => hd(e, i), i), !zu(e) && !e.hasAttribute("tabindex") && (e.tabIndex = 0));
	}), a;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/Feature.mjs
var q = class {
	constructor(e) {
		this.isMounted = !1, this.node = e;
	}
	update() {}
}, Cd = /* @__PURE__ */ new Set([
	"baseFrequency",
	"diffuseConstant",
	"kernelMatrix",
	"kernelUnitLength",
	"keySplines",
	"keyTimes",
	"limitingConeAngle",
	"markerHeight",
	"markerWidth",
	"numOctaves",
	"targetX",
	"targetY",
	"surfaceScale",
	"specularConstant",
	"specularExponent",
	"stdDeviation",
	"tableValues",
	"viewBox",
	"gradientTransform",
	"pathLength",
	"startOffset",
	"textLength",
	"lengthAdjust"
]), wd = (e) => typeof e == "string" && e.toLowerCase() === "svg";
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/render.mjs
function Td(e, t, n, r) {
	au(e, t, void 0, r);
	for (let n in t.attrs) e.setAttribute(Cd.has(n) ? n : os(n), t.attrs[n]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs
function Ed(e, t, n) {
	let r = U(e, t, n);
	for (let n in e) if (n !== "children" && (bo(e[n]) || bo(t[n]))) {
		let t = mi.indexOf(n) === -1 ? n : "attr" + n.charAt(0).toUpperCase() + n.substring(1);
		r[t] = e[n];
	}
	return r;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs
var Dd = class extends iu {
	constructor() {
		super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Bc;
	}
	getBaseTargetFromProps(e, t) {
		return hi.has(t) ? super.getBaseTargetFromProps(e, t) ?? di(t) : e[t];
	}
	getDefaultValue(e) {
		return hi.has(e) ? this.latestValues[e] ?? di(e) : void 0;
	}
	readValueFromInstance(e, t) {
		if (hi.has(t)) {
			let e = Xr(t);
			return e && e.default || 0;
		}
		if (ds.includes(t)) {
			let n = getComputedStyle(e)[t];
			if (typeof n == "string" && n) return n.trim();
		}
		return t = Cd.has(t) ? t : os(t), e.getAttribute(t);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return Ed(e, t, n);
	}
	build(e, t, n) {
		fs(e, t, this.isSVGTag, n.transformTemplate, n.style);
	}
	renderInstance(e, t, n, r) {
		Td(e, t, n, r);
	}
	mount(e) {
		this.isSVGTag = wd(e.tagName), super.mount(e);
	}
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs
function Od(e, t) {
	if (!Array.isArray(t)) return !1;
	let n = t.length;
	if (n !== e.length) return !1;
	for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
	return !0;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/animation-state.mjs
var kd = [...Wl].reverse(), Ad = (e) => e?.out === !0 ? e : e?.out;
function jd(e) {
	let t = (t) => Promise.all(t.map(({ animation: t, options: n }) => ko(e, t, n))), n = Nd(), r = !0, i = !1;
	function a(a) {
		let { props: o, parent: s, manuallyAnimateOnMount: c } = e, { initial: l } = o, u = r || i, d = [], f = (t = l) => typeof t != "boolean" && po(e, Array.isArray(t) ? t[0] : t, e.presenceContext?.custom) || void 0, p = /* @__PURE__ */ new Map(), m = {}, h = 1e400, g = e;
		do
			g = g.props.inherit !== !1 && g.parent;
		while (g && !g.isControllingVariants);
		let _ = u && Ad(f(l ?? (g && g.props.initial))?.transition);
		if (kd.forEach((t, r) => {
			let i = n[t], l = o[t], f = g && g.props[t], v = l === void 0 ? Ul(f) || f === !1 ? f : void 0 : l, y = Ul(v), b = t === a ? i.isActive : null, x = y && l === void 0 && !(u && c);
			if (i.protectedKeys = { ...m }, !i.isActive && b === null || !v && !i.prevProp || Hl(v) || typeof v == "boolean") return;
			if (b === !1 && (h = r), t === "exit" && i.isActive && b !== !0) {
				m = {
					...m,
					...i.prevResolvedValues
				};
				return;
			}
			let S = Md(i.prevProp, v), C = S || y && (b && !x || r > h), w = !1, T = Array.isArray(v) ? v : [v], E = {}, D;
			if (b !== !1) for (let n of T) {
				let { transition: r, transitionEnd: i, ...a } = po(e, n, mo(e, t)) || {};
				E = {
					...E,
					...a,
					...i
				}, D = Ad(r) || D;
			}
			let { prevResolvedValues: O } = i;
			for (let t in {
				...O,
				...E
			}) {
				if (t in m) continue;
				let n = E[t], r = O[t], a = Array.isArray(n) && Array.isArray(r) ? !Od(n, r) || S : n !== r, o;
				if (a && n == null) p.has(t) || p.set(t, i.prevOut);
				else if (a || n !== void 0 && p.has(t)) {
					C = !0, o = p.get(t) || _, p.delete(t) && (w = !0), i.needsAnimating[t] = !0;
					let n = e.getValue(t);
					n && (n.liveStyle = !1);
				} else i.protectedKeys[t] = !0;
				i.out[t] = o;
			}
			if (i.prevProp = v, i.prevResolvedValues = E, i.prevOut = D, i.isActive && (m = {
				...m,
				...E
			}), C && (!(x && S) || w)) for (let n of T) {
				let r = { type: t };
				if (typeof n == "string" && u && c && s?.enteringChildren) {
					let t = po(s, n)?.transition?.delayChildren;
					r.delay = Ga(s.enteringChildren, e, t);
				}
				d.push({
					animation: n,
					options: r
				});
			}
		}), p.size) {
			let t = {}, n = f(), r = n?.transition;
			p.forEach((i, a) => {
				i && (r = {
					...r || e.getDefaultTransition(),
					[a]: i
				});
				let s = e.getValue(a);
				s && (s.liveStyle = !0);
				let c = n && !Array.isArray(l) ? n[a] : void 0, u = e.getBaseTargetFromProps(o, a);
				t[a] = (c === void 0 ? u !== void 0 && !bo(u) ? u : e.initialValues[a] === void 0 ? e.baseTarget[a] : void 0 : c) ?? null;
			}), r && (t.transition = r), d.push({ animation: t });
		}
		let v = u && e.blockInitialAnimation || r && !c && (o.initial === !1 || o.initial === o.animate);
		return r = i = !1, !v && d.length ? t(d) : Promise.resolve();
	}
	function o(t, r) {
		if (n[t].isActive === r) return Promise.resolve();
		e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)), n[t].isActive = r;
		let i = a(t);
		for (let e in n) n[e].protectedKeys = {};
		return i;
	}
	return {
		animateChanges: a,
		setActive: o,
		setAnimateFunction: (n) => {
			t = n(e);
		},
		getState: () => n,
		reset: () => {
			n = Nd(), i = !0;
		}
	};
}
function Md(e, t) {
	return typeof t == "string" ? t !== e : Array.isArray(t) ? !Od(t, e) : !1;
}
function Nd() {
	let e = {};
	for (let t of Wl) e[t] = {
		isActive: t === "animate",
		protectedKeys: {},
		needsAnimating: {},
		prevResolvedValues: {},
		out: {}
	};
	return e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/MotionConfigContext.mjs
var Pd = /* @__PURE__ */ (0, D.createContext)({
	transformPagePoint: (e) => e,
	isStatic: !1,
	reducedMotion: "never"
});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
function Fd(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function Id(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Fd(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Fd(e[t], null);
			}
		};
	};
}
function Ld(...e) {
	return D.useCallback(Id(...e), e);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
var J = Ne(), Rd = (e) => {
	let { width: t, height: n } = e?.getBoundingClientRect() || {};
	return [t / e?.offsetWidth || 1, n / e?.offsetHeight || 1];
}, zd = (e) => {
	let { left: t, top: n } = e.getBoundingClientRect(), r = e;
	for (; r = r.parentElement || r.parentNode?.host;) {
		let { scrollLeft: e, scrollTop: i } = r;
		if (e || i) {
			let [a, o] = Rd(r);
			t += e * a, n += i * o;
		}
		if (getComputedStyle(r).position === "fixed") break;
	}
	let [i, a] = Rd(e.offsetParent);
	return [t / i, n / a];
}, Bd = class extends D.Component {
	getSnapshotBeforeUpdate(e) {
		let t = this.props.getElement();
		if (Go(t) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
			let e = t.offsetParent, n = Go(e) && e.offsetWidth || 0, r = Go(e) && e.offsetHeight || 0, i = getComputedStyle(t), a = this.props.sizeRef.current;
			a.height = parseFloat(i.height), a.width = parseFloat(i.width), a.top = t.offsetTop, a.left = t.offsetLeft, a.right = n - a.width - a.left, a.bottom = r - a.height - a.top, a.direction = i.direction, a.point = zd(t);
		}
		return null;
	}
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
function Vd({ children: e, isPresent: t, anchorX: n, anchorY: r, root: i, pop: a, popNode: o }) {
	let s = (0, D.useId)(), c = (0, D.useRef)(null), l = (0, D.useRef)({
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		direction: "ltr"
	}), { nonce: u } = (0, D.useContext)(Pd), d = Ld(c, a === !1 ? void 0 : e.props?.ref ?? e?.ref), f = () => c.current || o?.current?.current, p = (e) => {
		let { width: t, height: i, top: a, left: o, right: c, bottom: u, direction: d } = l.current, f = d === "rtl", p = n === "left" ? f ? `right:${c}` : `left:${o}` : f ? `left:${o}` : `right:${c}`, m = r === "bottom" ? `bottom:${u}` : `top:${a}`;
		e?.insertRule(`[data-motion-pop-id="${s}"]{position:absolute!important;width:${t}px!important;height:${i}px!important;${p}px!important;${m}px!important}`);
	};
	return (0, D.useInsertionEffect)(() => {
		let { width: e, height: n } = l.current, r = f();
		if (t || a === !1 || !r || !e || !n) return;
		r.dataset.motionPopId = s;
		let o = r.ownerDocument, c = o.createElement("style");
		u && (c.nonce = u);
		let d = i ?? o.head;
		d.appendChild(c), p(c.sheet);
		let m = 0, h = 0;
		return qs.setup(() => {
			let [e, t] = zd(r);
			m = l.current.point[0] - e, h = l.current.point[1] - t;
		}), qs.read(() => {
			let { sheet: e } = c;
			if (!e || !m && !h) return;
			let t = l.current;
			t.left += m, t.right -= m, t.top += h, t.bottom -= h, e.deleteRule(0), p(e);
		}), () => {
			r.removeAttribute("data-motion-pop-id"), d.contains(c) && d.removeChild(c);
		};
	}, [t]), (0, J.jsx)(Bd, {
		isPresent: t,
		getElement: f,
		sizeRef: l,
		pop: a,
		children: a === !1 ? e : D.cloneElement(e, { ref: d })
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
var Hd = ({ children: e, initial: t, isPresent: n, onExitComplete: r, custom: i, presenceAffectsLayout: a, mode: o, anchorX: s, anchorY: c, root: l }) => {
	let u = Fe(Ud), d = (0, D.useId)(), f = (0, D.useRef)(), p = (0, D.useRef)(n), m = (0, D.useRef)(r);
	Ie(() => {
		p.current = n, m.current = r;
	});
	let h = !0, g = (0, D.useMemo)(() => (h = !1, {
		id: d,
		initial: t,
		isPresent: n,
		custom: i,
		onExitComplete: (e) => {
			u.set(e, !0);
			for (let e of u.values()) if (!e) return;
			r && r();
		},
		register: (e, t) => (u.set(e, !1), t && t.parent?.presenceContext?.id !== d && (f.current = t), () => {
			u.delete(e), !p.current && !u.size && m.current?.();
		})
	}), [
		n,
		u,
		r
	]);
	return a && h && (g = { ...g }), (0, D.useMemo)(() => {
		u.forEach((e, t) => u.set(t, !1));
	}, [n]), D.useEffect(() => {
		!n && !u.size && r && r();
	}, [n]), e = (0, J.jsx)(Vd, {
		pop: o === "popLayout",
		isPresent: n,
		anchorX: s,
		anchorY: c,
		root: l,
		popNode: f,
		children: e
	}), (0, J.jsx)(Le.Provider, {
		value: g,
		children: e
	});
};
function Ud() {
	return /* @__PURE__ */ new Map();
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs
function Wd(e = !0) {
	let t = (0, D.useContext)(Le);
	if (t === null) return [!0, null];
	let { isPresent: n, onExitComplete: r, register: i } = t, a = (0, D.useId)();
	(0, D.useEffect)(() => {
		if (e) return i(a);
	}, [e]);
	let o = (0, D.useCallback)(() => e && r && r(a), [
		a,
		r,
		e
	]);
	return !n && r ? [!1, o] : [!0];
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/utils.mjs
var Gd = (e) => e.key || "";
function Kd(e) {
	let t = [];
	return D.Children.forEach(e, (e) => {
		(0, D.isValidElement)(e) && t.push(e);
	}), t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
var qd = ({ children: e, custom: t, initial: n = !0, onExitComplete: r, presenceAffectsLayout: i = !0, mode: a = "sync", propagate: o = !1, anchorX: s = "left", anchorY: c = "top", root: l }) => {
	let [u, d] = Wd(o), f = (0, D.useMemo)(() => Kd(e), [e]), p = o && !u ? [] : f.map(Gd), m = (0, D.useRef)(!0), h = Fe(() => /* @__PURE__ */ new Map()), g = (0, D.useRef)(/* @__PURE__ */ new Set()), [_, v] = (0, D.useState)(f), [y, b] = (0, D.useState)(f);
	Ie(() => {
		o && !u && !y.length && d?.();
	}, [
		u,
		o,
		y.length,
		d
	]);
	let x = (0, D.useRef)();
	(0, D.useEffect)(() => () => {
		let e = x.current;
		x.current = void 0, e?.();
	}, [y]), Ie(() => {
		m.current = !1;
		for (let e = 0; e < y.length; e++) {
			let t = Gd(y[e]);
			p.includes(t) ? (h.delete(t), g.current.delete(t)) : h.get(t) !== !0 && h.set(t, !1);
		}
	}, [
		y,
		p.length,
		p.join("-")
	]);
	let S = [];
	if (f !== _) {
		let e = [...f], t = 0;
		for (let n of y) {
			let r = p.indexOf(Gd(n));
			r === -1 ? (e.splice(t++, 0, n), S.push(n)) : t = r + S.length + 1;
		}
		return S.every((e) => h.get(Gd(e))) ? e = f : a === "wait" && (e = S), b(Kd(e)), v(f), null;
	}
	let { forceRender: C } = (0, D.useContext)(Pe);
	return (0, J.jsx)(J.Fragment, { children: y.map((e) => {
		let _ = Gd(e), b = o && !u ? !1 : f === y || p.includes(_);
		return (0, J.jsx)(Hd, {
			isPresent: b,
			initial: !m.current || n ? void 0 : !1,
			custom: t,
			presenceAffectsLayout: i,
			mode: a,
			root: l,
			onExitComplete: b ? void 0 : () => {
				if (g.current.has(_)) return;
				if (h.has(_)) g.current.add(_), h.set(_, !0);
				else return;
				let e = !0;
				h.forEach((t) => {
					t || (e = !1);
				}), e && (C?.(), v([]), o && d?.(), x.current = r);
			},
			anchorX: s,
			anchorY: c,
			children: e
		}, _);
	}) });
}, Jd = /* @__PURE__ */ (0, D.createContext)({ strict: !1 }), Yd = {
	animation: ["variants", ...Wl],
	exit: ["exit"],
	drag: ["drag", "dragControls"],
	focus: ["whileFocus"],
	hover: [
		"whileHover",
		"onHoverStart",
		"onHoverEnd"
	],
	tap: [
		"whileTap",
		"onTap",
		"onTapStart",
		"onTapCancel"
	],
	pan: [
		"onPan",
		"onPanStart",
		"onPanSessionStart",
		"onPanEnd"
	],
	inView: [
		"whileInView",
		"onViewportEnter",
		"onViewportLeave"
	],
	layout: ["layout", "layoutId"]
}, Xd = !1;
function Zd() {
	if (Xd) return;
	let e = {};
	for (let t in Yd) e[t] = { isEnabled: (e) => Yd[t].some((t) => !!e[t]) };
	tu(e), Xd = !0;
}
function Qd() {
	return Zd(), nu();
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/features/load-features.mjs
function $d(e) {
	let t = Qd();
	for (let n in e) t[n] = {
		...t[n],
		...e[n]
	};
	tu(t);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs
function ef({ children: e, ...t }) {
	let n = (0, D.useContext)(Pd);
	t = {
		...n,
		...t
	}, t.transition = Za(t.transition, n.transition), t.isStatic = Fe(() => t.isStatic);
	let r = (0, D.useMemo)(() => t, [
		JSON.stringify(t.transition),
		t.transformPagePoint,
		t.reducedMotion,
		t.skipAnimations,
		t.isValidProp
	]);
	return (0, J.jsx)(Pd.Provider, {
		value: r,
		children: e
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/MotionContext/index.mjs
var tf = /* @__PURE__ */ (0, D.createContext)({});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/MotionContext/utils.mjs
function nf(e, t) {
	if (Kl(e)) {
		let { initial: t, animate: n } = e;
		return {
			initial: t === !1 || Ul(t) ? t : void 0,
			animate: Ul(n) ? n : void 0
		};
	}
	return e.inherit === !1 ? {} : t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/MotionContext/create.mjs
function rf(e) {
	let { initial: t, animate: n } = nf(e, (0, D.useContext)(tf));
	return (0, D.useMemo)(() => ({
		initial: t,
		animate: n
	}), [af(t), af(n)]);
}
function af(e) {
	return Array.isArray(e) ? e.join(" ") : e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/html/utils/create-render-state.mjs
var of = () => ({
	style: {},
	transform: {},
	transformOrigin: {},
	vars: {}
});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/html/use-props.mjs
function sf(e, t, n) {
	for (let r in t) !bo(t[r]) && !ou(r, n) && (e[r] = t[r]);
}
function cf({ transformTemplate: e }, t) {
	return (0, D.useMemo)(() => {
		let n = of();
		return ss(n, t, e), Object.assign({}, n.vars, n.style);
	}, [t]);
}
function lf(e, t) {
	let n = e.style || {}, r = {};
	return sf(r, n, e), Object.assign(r, cf(e, t)), r;
}
function uf(e, t) {
	let n = {}, r = lf(e, t);
	return e.drag && e.dragListener !== !1 && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/svg/utils/create-render-state.mjs
var df = () => ({
	...of(),
	attrs: {}
});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/svg/use-props.mjs
function ff(e, t, n, r) {
	let i = (0, D.useMemo)(() => {
		let n = df();
		return fs(n, t, wd(r), e.transformTemplate, e.style), {
			...n.attrs,
			style: { ...n.style }
		};
	}, [t]);
	if (e.style) {
		let t = {};
		return sf(t, e.style, e), {
			...i,
			style: {
				...t,
				...i.style
			}
		};
	}
	return i;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/utils/valid-prop.mjs
var pf = /* @__PURE__ */ new Set(/* @__PURE__ */ "animate.exit.variants.initial.style.values.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.tap.propagate.ignoreStrict.viewport.pinch".split("."));
function mf(e) {
	return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || pf.has(e);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs
function hf(e, t) {
	return e.startsWith("on") ? !mf(e) : t?.(e) ?? !mf(e);
}
function gf(e, t, n, r) {
	let i = {};
	for (let a in e) a === "values" && typeof e.values == "object" || bo(e[a]) || (a === "fx" ? e.fx && (i.fx = "") : (hf(a, r) || n === !0 && mf(a) || !t && !mf(a) || e.draggable && a.startsWith("onDrag")) && (i[a] = e[a]));
	return i;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/svg/lowercase-elements.mjs
var _f = [
	"animate",
	"circle",
	"defs",
	"desc",
	"ellipse",
	"g",
	"image",
	"line",
	"filter",
	"marker",
	"mask",
	"metadata",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"rect",
	"stop",
	"switch",
	"symbol",
	"svg",
	"text",
	"tspan",
	"use",
	"view"
];
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/utils/is-svg-component.mjs
function vf(e) {
	return typeof e != "string" || e.includes("-") ? !1 : !!(_f.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/use-render.mjs
function yf(e, t, n, { latestValues: r }, i, a = !1, o, s) {
	let c = (o ?? vf(e) ? ff : uf)(t, r, i, e), l = gf(t, typeof e == "string", a, s), u = e === D.Fragment ? {} : {
		...l,
		...c,
		ref: n
	}, { children: d } = t, f = (0, D.useMemo)(() => bo(d) ? d.get() : d, [d]);
	return (0, D.createElement)(e, {
		...u,
		children: f
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/utils/use-visual-state.mjs
function bf({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
	return {
		latestValues: xf(n, r, i, e),
		renderState: t()
	};
}
function xf(e, t, n, r) {
	let i = {}, a = r(e, {});
	for (let e in a) i[e] = tc(a[e]);
	let { initial: o, animate: s } = e, c = Kl(e), l = ql(e);
	t && l && !c && e.inherit !== !1 && (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
	let u = n ? n.initial === !1 : !1;
	u ||= o === !1;
	let d = u ? s : o;
	if (d && typeof d != "boolean" && !Hl(d)) {
		let t = Array.isArray(d) ? d : [d];
		for (let n = 0; n < t.length; n++) {
			let r = fo(e, t[n]);
			if (r) {
				let { transitionEnd: e, transition: t, ...n } = r;
				for (let e in n) {
					let t = n[e];
					if (Array.isArray(t)) {
						let e = u ? t.length - 1 : 0;
						t = t[e];
					}
					t !== null && (i[e] = t);
				}
				for (let t in e) i[t] = e[t];
			}
		}
	}
	return i;
}
var Sf = (e) => (t, n) => {
	let r = (0, D.useContext)(tf), i = (0, D.useContext)(Le), a = () => bf(e, t, r, i);
	return n ? a() : Fe(a);
}, Cf = /*@__PURE__*/ Sf({
	scrapeMotionValuesFromProps: U,
	createRenderState: of
}), wf = /*@__PURE__*/ Sf({
	scrapeMotionValuesFromProps: Ed,
	createRenderState: df
}), Tf = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/utils/use-motion-ref.mjs
function Ef(e, t, n) {
	let r = (0, D.useRef)(n);
	(0, D.useInsertionEffect)(() => {
		r.current = n;
	});
	let i = (0, D.useRef)(null);
	return (0, D.useCallback)((n) => {
		n && e.onMount?.(n), t && (n ? t.mount(n) : t.unmount());
		let a = r.current;
		if (typeof a == "function") {
			if (n) {
				let e = a(n);
				typeof e == "function" && (i.current = e);
			} else i.current ? (i.current(), i.current = null) : a(n);
		} else a && (a.current = n);
	}, [t]);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/SwitchLayoutGroupContext.mjs
var Df = /* @__PURE__ */ (0, D.createContext)({});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs
function Of(e, t, n, r, i, a) {
	let { visualElement: o } = (0, D.useContext)(tf), s = (0, D.useContext)(Jd), c = (0, D.useContext)(Le), l = (0, D.useContext)(Pd), u = l.reducedMotion, d = l.skipAnimations, f = (0, D.useRef)(null), p = (0, D.useRef)(!1);
	r ||= s.renderer, !f.current && r && (f.current = r(e, {
		visualState: t,
		parent: o,
		props: n,
		presenceContext: c,
		blockInitialAnimation: c ? c.initial === !1 : !1,
		reducedMotionConfig: u,
		skipAnimations: d,
		isSVG: a
	}), p.current && f.current && (f.current.manuallyAnimateOnMount = !0));
	let m = f.current, h = (0, D.useContext)(Df);
	m && !m.projection && i && (m.type === "html" || m.type === "svg") && i.create(m, n, h), (0, D.useInsertionEffect)(() => {
		m && m.props !== n && m.update(n, c);
	});
	let g = n[Co], _ = (0, D.useRef)(!!g && typeof window < "u" && !window.MotionHandoffIsComplete?.(g) && window.MotionHasOptimisedAnimation?.(g));
	return Ie(() => {
		p.current && m && (m.animationState?.animateChanges(), m.enteringChildren = void 0);
	}, []), Ie(() => {
		p.current = !0, m && (window.MotionIsMounted = !0, m.updateFeatures(), m.scheduleRenderMicrotask(), _.current && m.animationState && m.animationState.animateChanges());
	}), (0, D.useEffect)(() => {
		m && (!_.current && m.animationState && m.animationState.animateChanges(), _.current &&= (queueMicrotask(() => {
			window.MotionHandoffMarkAsComplete?.(g);
		}), !1), m.enteringChildren = void 0);
	}), m;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/index.mjs
function kf(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
	r && $d(r);
	let a = n ? n === "svg" : vf(e), o = a ? wf : Cf;
	function s(n, s) {
		let c, l = Af(n);
		Fe(() => !!zl.current?.sharedNodes.get(l)?.lead && n.initial) && (n = {
			...n,
			initial: !1
		});
		let u = {
			...(0, D.useContext)(Pd),
			...n,
			layoutId: l
		}, { isStatic: d, isValidProp: f } = u, p = rf(n), m = o(n, d);
		if (!d && typeof window < "u") {
			jf(u, r);
			let t = Mf(u);
			p.visualElement = Of(e, m, u, i, t.ProjectionNode, a), (t.isEnabled || p.visualElement?.projection?.options.layoutId) && (c = t.MeasureLayout);
		}
		return (0, J.jsxs)(tf.Provider, {
			value: p,
			children: [c && p.visualElement ? (0, J.jsx)(c, {
				visualElement: p.visualElement,
				...u
			}) : null, yf(e, n, Ef(m, p.visualElement, s), m, d, t, a, f)]
		});
	}
	s.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
	let c = (0, D.forwardRef)(s);
	return c[Tf] = e, c;
}
function Af({ layoutId: e }) {
	let t = (0, D.useContext)(Pe).id;
	return t && e !== void 0 ? t + "-" + e : e;
}
function jf(e, t) {
	(0, D.useContext)(Jd).strict;
}
function Mf(e) {
	let { drag: t, layout: n } = Qd();
	if (!t && !n) return {};
	let r = {
		...t,
		...n
	};
	return {
		MeasureLayout: r.MeasureLayout,
		isEnabled: t?.isEnabled(e) || n?.isEnabled(e),
		ProjectionNode: r.ProjectionNode
	};
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/components/create-proxy.mjs
function Nf(e, t) {
	if (typeof Proxy > "u") return kf;
	let n = /* @__PURE__ */ new Map(), r = (n, r) => kf(n, r, e, t);
	return new Proxy((e, t) => r(e, t), { get: (i, a) => a === "create" ? r : (n.has(a) || n.set(a, kf(a, void 0, e, t)), n.get(a)) });
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/create-visual-element.mjs
var Pf = (e, t) => t.isSVG ?? vf(e) ? new Dd(t) : new cu(t, { allowProjection: e !== D.Fragment }), Ff = class extends q {
	constructor(e) {
		super(e), e.animationState ||= jd(e);
	}
	updateAnimationControlsSubscription() {
		let { animate: e } = this.node.getProps();
		Hl(e) && (this.unmountControls = e.subscribe(this.node));
	}
	mount() {
		this.updateAnimationControlsSubscription();
	}
	update() {
		this.node.getProps().animate !== this.node.prevProps?.animate && this.updateAnimationControlsSubscription();
	}
	unmount() {
		this.node.animationState.reset(), this.unmountControls?.();
	}
}, If = 0, Lf = {
	animation: { Feature: Ff },
	exit: { Feature: class extends q {
		constructor() {
			super(...arguments), this.id = If++;
		}
		update() {
			let { presenceContext: e, animationState: t } = this.node;
			if (!e || !t) return;
			let { isPresent: n, onExitComplete: r } = e;
			if (n === !this.exit) return;
			if (n) {
				if (this.exit === !0) {
					let { initial: e } = this.node.getProps();
					if (e && !Array.isArray(e)) {
						let { transition: t, transitionEnd: n, ...r } = po(this.node, e) || {};
						for (let e in r) this.node.getValue(e)?.jump(r[e]);
					}
					this.node.blockInitialAnimation = !1, t.reset(), t.animateChanges();
				} else t.setActive("exit", !1);
				this.exit = void 0;
				return;
			}
			let i = this.exit = t.setActive("exit", !0);
			r && i.then(() => {
				this.exit === i && (this.exit = !0, r(this.id));
			});
		}
		mount() {
			let { register: e } = this.node.presenceContext || {};
			e && (this.unmount = e(this.id, this.node)), this.update();
		}
		unmount() {}
	} }
}, Rf = class extends q {
	constructor(e) {
		super(e), this.removeGroupControls = Ke, this.removeListeners = Ke, this.controls = new G(e);
	}
	mount() {
		let { dragControls: e } = this.node.getProps();
		e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Ke;
	}
	update() {
		let { dragControls: e, drag: t } = this.node.getProps(), { dragControls: n, drag: r } = this.node.prevProps || {};
		e !== n && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls))), r && !t && this.controls.stop(void 0, void 0, r);
	}
	unmount() {
		this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
	}
}, zf = (e) => (t, n) => {
	e && B.update(() => e(t, n), !1, !0);
}, Bf = class extends q {
	constructor() {
		super(...arguments), this.removePointerDownListener = Ke;
	}
	onPointerDown(e) {
		this.session = new Au(e, this.createPanHandlers(), {
			transformPagePoint: this.node.getTransformPagePoint(),
			contextWindow: this.node.current?.ownerDocument.defaultView
		});
	}
	createPanHandlers() {
		let { onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r } = this.node.getProps();
		return {
			onSessionStart: zf(e),
			onStart: zf(t),
			onMove: zf(n),
			onEnd: (e, t) => {
				delete this.session, r && B.postRender(() => r(e, t));
			}
		};
	}
	mount() {
		this.removePointerDownListener = fu(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
	}
	update() {
		this.session?.updateHandlers(this.createPanHandlers());
	}
	unmount() {
		this.removePointerDownListener(), this.session?.end();
	}
}, Vf = !1, Hf = ({ layout: e, layoutDependency: t, layoutAnchor: n }) => ({
	layout: e,
	layoutDependency: t,
	layoutAnchor: n,
	animationType: typeof e == "string" ? e : "both"
}), Uf = (e, t) => {
	let { snapshot: n } = e, r = e.getStack();
	r?.remove(e);
	let i = r?.lead;
	if (r?.prevLead === e && i.resumeFrom === e && (i.resumeFrom = i.currentAnimation = e.resumingFrom = void 0), e.options.layoutId = t, !t) e.needsShow = !0;
	else return e.root.registerSharedNode(t, e), () => {
		let { resumeFrom: t } = e;
		t?.isPresent !== !1 && e.getStack().members.includes(t) && (t.hide(), e.resumeFrom = void 0, e.snapshot = n);
	};
}, Wf = class extends D.Component {
	componentDidMount() {
		let { visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r } = this.props, { projection: i } = e;
		i && (t.group?.add(i), r && n?.register?.(i), Vf && i.root.didUpdate(), i.options.layoutId !== r && Uf(i, r)?.(), i.addEventListener("animationComplete", () => this.safeToRemove()), i.setOptions({
			...i.options,
			...Hf(this.props),
			onExitComplete: () => this.safeToRemove()
		})), rl.hasEverUpdated = !0;
	}
	getSnapshotBeforeUpdate(e) {
		let { layoutDependency: t, layoutId: n, visualElement: r, drag: i, isPresent: a } = this.props, { projection: o } = r;
		return o && (o.isPresent = a, this.takeOver = e.layoutId === n ? void 0 : (o.willUpdate(), Uf(o, n)), o.setOptions({
			...o.options,
			...Hf(this.props)
		}), Vf = !0, i || e.layoutDependency !== t || t === void 0 || e.isPresent !== a ? o.willUpdate() : this.safeToRemove(), e.isPresent !== a && (a ? o.promote() : o.relegate() || B.postRender(() => {
			o.getStack()?.members.length || this.safeToRemove();
		}))), null;
	}
	componentDidUpdate() {
		let { projection: e } = this.props.visualElement;
		e && (this.takeOver?.(), e.root.didUpdate(), qs.postRender(() => {
			!e.currentAnimation && e.isLead() && this.safeToRemove();
		}));
	}
	componentWillUnmount() {
		let { visualElement: e, layoutGroup: t, switchLayoutGroup: n } = this.props, { projection: r } = e;
		Vf = !0, r && (r.scheduleCheckAfterUnmount(), t.group?.remove(r), n?.deregister?.(r));
	}
	safeToRemove() {
		this.props.safeToRemove?.();
	}
	render() {
		return null;
	}
};
function Y(e) {
	let [t, n] = Wd(), r = (0, D.useContext)(Pe);
	return (0, J.jsx)(Wf, {
		...e,
		layoutGroup: r,
		switchLayoutGroup: (0, D.useContext)(Df),
		isPresent: t,
		safeToRemove: n
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/features/drag.mjs
var Gf = {
	pan: { Feature: Bf },
	drag: {
		Feature: Rf,
		ProjectionNode: Bl,
		MeasureLayout: Y
	}
};
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/gestures/hover.mjs
function Kf(e, t, n, r, i) {
	let { props: a } = e, o = "while" + n;
	!i && e.animationState && a[o] && e.animationState.setActive(o, r === "Start");
	let s = a["on" + n + r];
	s && B.postRender(() => s(t, uu(t)));
}
var qf = class extends q {
	mount() {
		let { current: e } = this.node;
		e && (this.unmount = ud(e, (e, t) => (Kf(this.node, t, "Hover", "Start"), (e) => Kf(this.node, e, "Hover", "End"))));
	}
	unmount() {}
}, Jf = class extends q {
	constructor() {
		super(...arguments), this.isActive = !1;
	}
	onFocus() {
		let e = !1;
		try {
			e = this.node.current.matches(":focus-visible");
		} catch {
			e = !0;
		}
		e && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
	}
	onBlur() {
		this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
	}
	mount() {
		this.unmount = qe(Ll(this.node.current, "focus", () => this.onFocus()), Ll(this.node.current, "blur", () => this.onBlur()));
	}
	unmount() {}
};
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/gestures/press.mjs
function Yf(e, t, n, r) {
	e.current instanceof HTMLButtonElement && e.current.disabled || Kf(e, t, "Tap", n, r);
}
var Xf = class extends q {
	constructor() {
		super(...arguments), this.options = {};
	}
	mount() {
		let { current: e } = this.node;
		e && (this.update(), this.unmount = Sd(e, (e, t) => (Yf(this.node, t, "Start"), {
			onComplete: (e, { success: t }) => Yf(this.node, e, t ? "" : "Cancel"),
			onRepeat: () => Yf(this.node, t, "", !0)
		}), this.options));
	}
	update() {
		let { options: e, node: t } = this, { globalTapTarget: n, propagate: r, tap: i } = t.props;
		for (let t in e) delete e[t];
		Object.assign(e, i, {
			useGlobalTarget: n,
			stopPropagation: r?.tap === !1
		});
	}
	unmount() {}
}, Zf = /* @__PURE__ */ new WeakMap(), Qf = /* @__PURE__ */ new WeakMap(), $f = (e) => {
	let t = Zf.get(e.target);
	t && t(e);
}, ep = (e) => {
	e.forEach($f);
};
function tp({ root: e, ...t }) {
	let n = e || document;
	Qf.has(n) || Qf.set(n, {});
	let r = Qf.get(n), i = JSON.stringify(t);
	return r[i] || (r[i] = new IntersectionObserver(ep, {
		root: e,
		...t
	})), r[i];
}
function np(e, t, n) {
	let r = tp(t);
	return Zf.set(e, n), r.observe(e), () => {
		Zf.delete(e), r.unobserve(e);
	};
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/features/viewport/index.mjs
var rp = {
	some: 0,
	all: 1
}, ip = class extends q {
	constructor() {
		super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
	}
	startObserver() {
		this.stopObserver?.();
		let { viewport: e = {} } = this.node.getProps(), { root: t, margin: n, amount: r = "some", once: i } = e, a = {
			root: t ? t.current : void 0,
			rootMargin: n,
			threshold: typeof r == "number" ? r : rp[r]
		}, o = (e) => {
			let { isIntersecting: t } = e;
			if (this.isInView === t || (this.isInView = t, i && !t && this.hasEnteredView)) return;
			t && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", t);
			let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(), a = t ? n : r;
			a && a(e);
		};
		this.stopObserver = np(this.node.current, a, o);
	}
	mount() {
		this.startObserver();
	}
	update() {
		if (typeof IntersectionObserver > "u") return;
		let { props: e, prevProps: t } = this.node;
		[
			"amount",
			"margin",
			"root"
		].some(ap(e, t)) && this.startObserver();
	}
	unmount() {
		this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
	}
};
function ap({ viewport: e = {} }, { viewport: t = {} } = {}) {
	return (n) => e[n] !== t[n];
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs
var op = /*@__PURE__*/ Nf(/* @__PURE__ */ Object.assign({}, Lf, {
	inView: { Feature: ip },
	tap: { Feature: Xf },
	focus: { Feature: Jf },
	hover: { Feature: qf }
}, Gf, { layout: {
	ProjectionNode: Bl,
	MeasureLayout: Y
} }), Pf);
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/value/use-motion-value.mjs
function sp(e) {
	let t = Fe(() => Xa(e)), { isStatic: n } = (0, D.useContext)(Pd);
	if (n) {
		let [, n] = (0, D.useState)(e);
		(0, D.useEffect)(() => t.on("change", n), []);
	}
	return t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs
function cp() {
	!Xl.current && Ql();
	let [e] = (0, D.useState)(Yl.current);
	return e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/hooks/animation-controls.mjs
function lp(e) {
	e.values.forEach((e) => e.stop());
}
function up(e, t) {
	[...t].reverse().forEach((n) => {
		let r = e.getVariant(n);
		r && yo(e, r), e.variantChildren && e.variantChildren.forEach((e) => {
			up(e, t);
		});
	});
}
function dp(e, t) {
	if (Array.isArray(t)) return up(e, t);
	if (typeof t == "string") return up(e, [t]);
	yo(e, t);
}
function fp() {
	let e = /* @__PURE__ */ new Set(), t = {
		subscribe(t) {
			return e.add(t), () => void e.delete(t);
		},
		start(t, n) {
			let r = [];
			return e.forEach((e) => {
				r.push(ko(e, t, { transitionOverride: n }));
			}), Promise.all(r);
		},
		set(t) {
			return e.forEach((e) => {
				dp(e, t);
			});
		},
		stop() {
			e.forEach((e) => {
				lp(e);
			});
		},
		mount() {
			return () => {
				t.stop();
			};
		}
	};
	return t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function pp(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function mp(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && pp(t) ? Xo(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function hp(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function gp(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function _p(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : gp(t, r) ?? e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function vp(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (ze(e, i), r--);
	}
}
function yp(e, t, n, r, i, a) {
	vp(e, i, a);
	for (let o = 0; o < t.length; o++) e.push({
		value: t[o],
		at: z(i, a, r[o]),
		easing: /* @__PURE__ */ ht(n, o)
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function bp(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function xp(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var Sp = "easeInOut", Cp = 20;
function wp(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, m = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : _p(f, e, d, u);
		for (let n = 0; n < e.length; n++) {
			let h = e[n];
			if (typeof h == "string") {
				u.set(h, f);
				continue;
			}
			if (!Array.isArray(h)) {
				let e = h.at === void 0 ? f : s(h.at);
				"sequence" in h ? (d = f = e, f = m(h.sequence, e), d = e, a = Math.max(a, f)) : u.set(h.name, e);
				continue;
			}
			let [g, _, v = {}] = h;
			v.at !== void 0 && (f = s(v.at));
			let y = 0, b = (e, n, r, a = 0, s = 0) => {
				let c = Dp(e), { delay: l = 0, times: u = Sr(c), type: d = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: g = 0, ..._ } = n, { ease: v = t.ease || "easeOut", duration: b } = n;
				r.mixer ||= n.mixer;
				let x = typeof l == "function" ? l(a, s) : l, S = c.length, C = Wi(d) ? d : i?.[d || "keyframes"];
				if (S <= 2 && C) {
					let e = 100;
					if (S === 2 && Ap(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						..._
					};
					b !== void 0 && (n.duration = /* @__PURE__ */ Xe(b));
					let r = Kn(n, e, C);
					v = r.ease, b = r.duration;
				}
				b ??= o;
				let w = f + x;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let T = u.length - c.length;
				if (T > 0 && xr(u, T), c.length === 1 && c.unshift(null), m && m < Cp) {
					let e = b > 0 ? g / b : 0;
					b = hp(b, m, g);
					let t = [...c], n = [...u];
					v = Array.isArray(v) ? [...v] : [v];
					let r = [...v], i = h === "reverse" || h === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ rt(e) : e)));
					for (let s = 0; s < m; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), v.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), v.push(e === 0 ? "linear" : /* @__PURE__ */ ht(f, e - 1));
					}
					bp(u, m, e);
				}
				let E = w + b;
				yp(r, c, v, u, w, E), y = Math.max(x + b, y), p = Math.max(E, p);
			};
			if (bo(g)) {
				let e = Tp(g, c);
				b(_, v, Ep("default", e));
			} else {
				let e = mp(g, _, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					_ = _, v = v;
					let r = Tp(e[n], c);
					for (let e in _) b(_[e], Op(v, e), Ep(e, r), n, t);
				}
			}
			d = f, f += y, a = Math.max(a, f);
		}
		return a;
	};
	m(e, 0), a && (a.duration = p, a.labels = u);
	let { type: h, ...g } = t;
	return c.forEach((e, r) => {
		for (let i in e) {
			let a = e[i];
			a.sort(xp);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ Je(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(Sp)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
				keyframes: {},
				transition: {}
			});
			let u = s.get(r);
			u.keyframes[i] = o, u.transition[i] = {
				...g,
				duration: p,
				ease: l,
				times: c,
				mixer: a.mixer || t.mixer,
				...n
			};
		}
	}), s;
}
function Tp(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function Ep(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function Dp(e) {
	return Array.isArray(e) ? e : [e];
}
function Op(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var kp = (e) => typeof e == "number", Ap = (e) => e.every(kp);
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/animate/subject.mjs
function jp(e, t) {
	return bo(e) || typeof e == "number" || typeof e == "string" && !pp(t);
}
function Mp(e, t, n, r) {
	let i = [];
	if (jp(e, t)) i.push(Ys(e, pp(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return i;
		let a = mp(e, t, r), o = a.length;
		for (let e = 0; e < o; e++) {
			let r = a[e], s = { ...n };
			"delay" in s && typeof s.delay == "function" && (s.delay = s.delay(e, o)), r instanceof Element ? i.push(...Gs(r, t, s, Vl.get(r))) : i.push(...Uo(H(r) ?? Ks, r, t, s));
		}
	}
	return i;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function Np(e, t, n, r) {
	let i = [], a = wp(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = Xa(0);
			return n.on("change", t), e.length === 1 ? [n, [0, 1]] : e.length === 2 ? [
				n,
				[0, 1],
				e[1]
			] : [
				n,
				e[1],
				e[2]
			];
		}
		return e;
	}), t, n, { spring: _r }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion;
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...Mp(n, e, {
			...t,
			reduceMotion: o
		}));
	}), i;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var Pp = 0;
function Fp({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function Ip(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var Lp = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function Rp(e) {
	e.pause(), e.time = 0, e.stop();
}
var zp = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = qo.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new Wa(n), this.watch()) : (this.invalidate(), this.flush());
	}
	add(t, n) {
		return t instanceof e && t.adopt(this), this.push({
			item: t,
			at: n
		});
	}
	call(e, t) {
		return this.push({
			item: e,
			at: t,
			marker: {
				name: "_m" + Pp++,
				time: 0,
				callback: e
			}
		});
	}
	addPause(e, t) {
		return this.push({
			item: t || {},
			at: e,
			marker: {
				name: "_m" + Pp++,
				time: 0,
				callback: t,
				pause: !0
			}
		});
	}
	move(e, t) {
		return this.entries.forEach((n) => {
			n.item === e && (n.at = t);
		}), this.invalidate();
	}
	remove(t) {
		return t instanceof e && (t.parent = void 0), this.entries = this.entries.filter((e) => e.item !== t), this.invalidate();
	}
	clear() {
		return this.entries = [], this.invalidate();
	}
	getLabelTime(e) {
		return this.flush(), this.labels.get(e);
	}
	seek(e) {
		return this.time = this.resolve(e), this;
	}
	playTo(e) {
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = Fp(this.options, n, r), a = Fp(this.options, n, t, i)[1], o = Math.abs(this.speed);
		return this.speed = a < r ? -o : o, this.stopAt = t, this.clock || this.invalidate(), this.play(), this;
	}
	reverse() {
		return this.speed = -this.speed, this.play(), this;
	}
	get progress() {
		return this.duration ? this.time / this.duration : 0;
	}
	set progress(e) {
		this.time = e * this.duration;
	}
	get time() {
		return this.active()?.time ?? 0;
	}
	set time(e) {
		this.flush(), this.prevTime = e, this.group && (this.group.time = e), this.repeatIndex = this.currentRepeat();
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		this.playbackSpeed = e, this.group && (this.group.speed = e);
	}
	get duration() {
		return this.flush(), this.isWrapped ? this.group.duration : this.totalDuration;
	}
	get iterationDuration() {
		return this.flush(), this.isWrapped ? this.group.iterationDuration : this.totalDuration;
	}
	get state() {
		return this.active()?.state ?? "idle";
	}
	get startTime() {
		return this.active()?.startTime ?? null;
	}
	play() {
		this.flush(), this.isPaused = !1, this.group?.play(), this.isDone && (this.newFinished(), this.watch());
	}
	pause() {
		this.flush(), this.isPaused = !0, this.group?.pause();
	}
	cancel() {
		this.flush(), this.group?.cancel();
	}
	complete() {
		this.flush(), this.group?.complete();
	}
	attachTimeline(e) {
		return this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
			this.scrollTimeline = void 0, this.detachScroll?.();
		};
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
	active() {
		return this.flush(), this.group?.animations.length ? this.group : void 0;
	}
	push(e) {
		return this.entries.push(e), this.invalidate();
	}
	invalidate() {
		return this.parent ? this.parent.invalidate() : this.isDirty || (this.isDirty = !0, queueMicrotask(() => this.flush())), this;
	}
	flush() {
		this.isDirty && !this.parent && !this.isKilled && this.build();
	}
	adopt(e) {
		this.group &&= (Rp(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, Rp(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, d = {};
		l?.reduceMotion !== void 0 && (d.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (d.skipAnimations = l.skipAnimations), Object.assign(d, u);
		let f = /* @__PURE__ */ new Map(), p = {}, m = qo.current;
		qo.current = this.motionScope;
		let h;
		try {
			h = Np(this.toSequence(f), {
				defaultTransition: r,
				...d
			}, l, p);
		} finally {
			qo.current = m;
		}
		let g = p.labels, _ = d.duration ?? p.duration, v = p.duration ? _ / p.duration : 1;
		if (g.forEach((e, t) => g.set(t, e * v)), this.markers = [], f.forEach((e, t) => {
			e.time = g.get(t), g.delete(t), _ = Math.max(_, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = g, this.totalDuration = _, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = Xa(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), h.unshift(this.clockAnimation = Ys(e, [0, _], {
				...d,
				duration: _,
				ease: "linear"
			}));
		}
		let y = this.group = new Wa(h), { delay: b = 0, repeat: x = 0, repeatDelay: S = 0 } = this.options, [C, w] = Fp(this.options, e, n);
		n > b && (n = Fp(this.options, _, Math.min(w, _), C)[1]), this.isDone && n < b + (x + 1) * (_ + S) - S && this.newFinished(), this.scrollTimeline ? this.detachScroll = y.attachTimeline(this.scrollTimeline) : (y.speed = this.playbackSpeed, this.isPaused && y.pause(), n && (y.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), Lp(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? Lp(n, r) : r === void 0 ? n : Array.isArray(n) ? Ip(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : gp(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return Fp(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
	}
	onClock(e) {
		let t = this.prevTime;
		if (this.prevTime = e, this.isRebuilding) return;
		let { onUpdate: n, onRepeat: r, repeatType: i = "loop" } = this.options;
		n?.(e);
		let a = this.currentRepeat(), o = a > this.repeatIndex ? 1 : -1;
		for (; a !== this.repeatIndex;) {
			let e = this.speed > 0 == (i === "loop" || !(this.repeatIndex % 2)), n = e ? this.totalDuration : 0;
			if (this.cross(t, n)) return;
			this.repeatIndex += o, r?.(), t = i === "loop" ? e ? -1 : 1e400 : n;
		}
		this.cross(t, e);
	}
	cross(e, t) {
		if (e === t) return;
		let n = t > e, r = (r) => n ? r > e && r <= t : r < e && r >= t, i = n ? this.markers : [...this.markers].reverse();
		for (let e of i) if (r(e.time) && (e.callback?.(n ? 1 : -1), e.pause)) return this.pauseAt(e.time);
		if (this.stopAt !== void 0 && r(this.stopAt)) return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
	}
	pauseAt(e) {
		return this.pause(), this.time = Fp(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
	}
	watch() {
		let e = this.group;
		e.finished.then(() => {
			if (e !== this.group || this.isDone) return;
			this.isDone = !0;
			let { onComplete: t, onReverseComplete: n } = this.options, r = this.speed < 0 && n || t, i = this.resolveFinished;
			r?.(), i();
		});
	}
	newFinished() {
		this.isDone = !1, this.finished = new Promise((e) => {
			this.resolveFinished = e;
		});
		let { scope: e } = this.options, t = this.motionScope?.add(() => {
			this.isKilled = !0, this.stop();
		});
		e?.animations.push(this), this.finished.then(() => {
			t?.(), e && ze(e.animations, this);
		});
	}
};
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/animate/index.mjs
function Bp(e) {
	return Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence);
}
function Vp(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	function i(e, i, a) {
		let o = qo.current?.transition, s = {};
		n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r);
		let c;
		if (Bp(e)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new zp(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new zp([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
				u || (() => {}),
				Array.isArray(i) ? i : [e, i],
				{
					...l,
					onUpdate: void 0
				}
			] : [
				e,
				i,
				l
			]], {
				...s,
				onComplete: n,
				scope: t
			}, Mp(e, i, l, t));
		}
		return c;
	}
	return i;
}
var Hp = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Vp(), {
	addEffect: Bo,
	removeEffect: Vo
});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/hooks/use-animation.mjs
function Up() {
	let e = Fe(fp);
	return Ie(e.mount, []), e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/viewport/index.mjs
var Wp = {
	some: 0,
	all: 1
};
function Gp(e, t, { root: n, margin: r, amount: i = "some" } = {}) {
	let a = Xo(e);
	t = Yo(t);
	let o = /* @__PURE__ */ new WeakMap(), s = new IntersectionObserver((e) => {
		e.forEach((e) => {
			let n = o.get(e.target);
			if (e.isIntersecting !== !!n) {
				if (e.isIntersecting) {
					let n = t(e.target, e);
					typeof n == "function" ? o.set(e.target, n) : s.unobserve(e.target);
				} else typeof n == "function" && (n(e), o.delete(e.target));
			}
		});
	}, {
		root: n,
		rootMargin: r,
		threshold: typeof i == "number" ? i : Wp[i]
	});
	return a.forEach((e) => s.observe(e)), Jo(() => s.disconnect());
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-in-view.mjs
function Kp(e, { root: t, margin: n, amount: r, once: i = !1, initial: a = !1 } = {}) {
	let [o, s] = (0, D.useState)(a), [c, l] = (0, D.useState)({});
	return (0, D.useEffect)(() => {
		let a = c.current = e.current;
		return !a || i && o ? void 0 : Gp(a, () => (s(!0), i ? void 0 : () => s(!1)), {
			root: t && t.current || void 0,
			margin: n,
			amount: r
		});
	}, [
		t,
		e,
		n,
		i,
		r,
		c
	]), (0, D.useEffect)(() => {
		e.current !== c.current && (i || s(!1), l({}));
	}), o;
}
// node_modules/.pnpm/motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/motion/dist/es/react.mjs
var qp = g(), Jp = op;
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Yp(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Yp(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Xp() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Yp(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Zp = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Qp = (e, t) => ({
	classGroupId: e,
	validator: t
}), $p = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), em = "-", tm = [], nm = "arbitrary..", rm = (e) => {
	let t = om(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return am(e);
			let n = e.split(em);
			return im(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Zp(i, t) : t : i || tm;
			}
			return n[e] || tm;
		}
	};
}, im = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = im(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(em) : e.slice(t).join(em), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, am = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? nm + r : void 0;
})(), om = (e) => {
	let { theme: t, classGroups: n } = e;
	return sm(n, t);
}, sm = (e, t) => {
	let n = $p();
	for (let r in e) cm(e[r], n, r, t);
	return n;
}, cm = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) lm(e[a], t, n, r);
}, lm = (e, t, n, r) => {
	typeof e == "string" ? um(e, t, n) : typeof e == "function" ? dm(e, t, n, r) : fm(e, t, n, r);
}, um = (e, t, n) => {
	let r = e === "" ? t : pm(t, e);
	r.classGroupId = n;
}, dm = (e, t, n, r) => {
	mm(e) ? cm(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Qp(n, e)));
}, fm = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		cm(o, pm(t, a), n, r);
	}
}, pm = (e, t) => {
	let n = e, r = t.split(em), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = $p(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, mm = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, hm = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, gm = "!", _m = ":", vm = [], ym = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), bm = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === _m) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (c === "/") {
					a = s;
					continue;
				}
			}
			if (c === "[") n++;
			else if (c === "]") n--;
			else if (c === "(") r++;
			else if (c === ")") r--;
			else if (c === "\\") s++;
			else if (c === "\"" || c === "'") for (; ++s < o;) {
				let t = e[s];
				if (t === "\\") s++;
				else if (t === c) break;
			}
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(gm) ? (c = s.slice(0, -1), l = !0) : s.startsWith(gm) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(gm) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return ym(t, l, c, d);
	};
	if (t) {
		let e = t + _m, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : ym(vm, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, xm = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, Sm = (e) => ({
	cache: hm(e.cacheSize),
	parseClassName: bm(e),
	sortModifiers: xm(e),
	postfixLookupClassGroupIds: Cm(e),
	...rm(e)
}), Cm = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, wm = /\s+/, Tm = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(wm), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || (g = r(p), !g)) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + gm : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, Em = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Dm(n)) && (i && (i += " "), i += r);
	return i;
}, Dm = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Dm(e[r])) && (n && (n += " "), n += t);
	return n;
}, Om = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Sm(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Tm(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Em(...e));
}, km = [], Am = (e) => {
	let t = (t) => t[e] || km;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, jm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Mm = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Nm = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Pm = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Fm = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Im = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, Lm = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Rm = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, zm = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Bm = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Vm = (e) => Nm.test(e), X = (e) => !!e && !Number.isNaN(Number(e)), Hm = (e) => !!e && Number.isInteger(Number(e)), Um = (e) => e.endsWith("%") && X(e.slice(0, -1)), Wm = (e) => Pm.test(e), Gm = () => !0, Km = (e) => (Fm.test(e) || Im.test(e)) && !Lm.test(e), qm = (e) => Rm.test(e) && !Lm.test(e), Jm = () => !1, Ym = (e) => zm.test(e), Xm = (e) => Bm.test(e), Zm = (e) => !Z(e) && !Q(e), Qm = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), $m = (e) => gh(e, bh, Jm), Z = (e) => jm.test(e), eh = (e) => gh(e, xh, Km), th = (e) => gh(e, Sh, qm), nh = (e) => gh(e, Ch, X), rh = (e) => gh(e, Th, Gm), ih = (e) => gh(e, wh, Jm), ah = (e) => gh(e, vh, Jm), oh = (e) => gh(e, yh, Xm), sh = (e) => gh(e, Eh, Ym), Q = (e) => Mm.test(e), ch = (e) => _h(e, xh), lh = (e) => _h(e, Sh, !0), uh = (e) => _h(e, wh), dh = (e) => _h(e, vh), fh = (e) => _h(e, bh), ph = (e) => _h(e, yh), mh = (e) => _h(e, Eh, !0), hh = (e) => _h(e, Th, !0), gh = (e, t, n) => {
	let r = jm.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, _h = (e, t, n = !1) => {
	let r = Mm.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, vh = (e) => e === "position" || e === "percentage", yh = (e) => e === "image" || e === "url", bh = (e) => e === "length" || e === "size" || e === "bg-size", xh = (e) => e === "length", Sh = (e) => e !== "color", Ch = (e) => e === "number", wh = (e) => e === "family-name", Th = (e) => e === "number" || e === "weight", Eh = (e) => e === "shadow", Dh = /*#__PURE__*/ Om(() => {
	let e = Am("color"), t = Am("font"), n = Am("text"), r = Am("font-weight"), i = Am("tracking"), a = Am("leading"), o = Am("breakpoint"), s = Am("container"), c = Am("spacing"), l = Am("radius"), u = Am("shadow"), d = Am("inset-shadow"), f = Am("text-shadow"), p = Am("drop-shadow"), m = Am("blur"), h = Am("perspective"), g = Am("aspect"), _ = Am("ease"), v = Am("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		Q,
		Z
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		Q,
		Z,
		c
	], T = () => [
		Vm,
		"full",
		"auto",
		...w()
	], E = () => [
		Hm,
		"none",
		"subgrid",
		Q,
		Z
	], D = () => [
		"auto",
		{ span: [
			"full",
			Hm,
			Q,
			Z
		] },
		Hm,
		Q,
		Z
	], O = () => [
		Hm,
		"auto",
		Q,
		Z
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		X,
		Q,
		Z
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], ee = () => ["auto", ...w()], te = () => [
		Vm,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], ne = () => [
		s,
		Vm,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], M = () => [
		Vm,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], N = () => [
		e,
		Q,
		Z
	], re = () => [
		...b(),
		dh,
		ah,
		{ position: [Q, Z] }
	], ie = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ae = () => [
		"auto",
		"cover",
		"contain",
		fh,
		$m,
		{ size: [Q, Z] }
	], oe = () => [
		Um,
		ch,
		eh
	], se = () => [
		"",
		"none",
		"full",
		l,
		Q,
		Z
	], ce = () => [
		"",
		X,
		ch,
		eh
	], le = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ue = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], de = () => [
		X,
		Um,
		lh,
		th
	], fe = () => [
		"",
		"none",
		m,
		Q,
		Z
	], pe = () => [
		"none",
		X,
		Q,
		Z
	], me = () => [
		"none",
		X,
		Q,
		Z
	], he = () => [
		X,
		Q,
		Z
	], ge = () => [
		Vm,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Wm],
			breakpoint: [Wm],
			color: [Gm],
			container: [Wm],
			"drop-shadow": [Wm],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Zm],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Wm],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Wm],
			shadow: [Wm],
			spacing: ["px", X],
			text: [Wm],
			"text-shadow": [Wm],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Vm,
				Z,
				Q,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				Q,
				Z
			] }],
			"container-named": [Qm],
			columns: [{ columns: [
				X,
				"auto",
				Z,
				Q,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only"],
			"not-sr": ["not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			contain: [{ contain: [
				"none",
				"content",
				"strict",
				Q,
				Z
			] }],
			"contain-size": [{ contain: ["size", "inline-size"] }],
			"contain-layout": ["contain-layout"],
			"contain-paint": ["contain-paint"],
			"contain-style": ["contain-style"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Hm,
				"auto",
				Q,
				Z
			] }],
			basis: [{ basis: [
				Vm,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				X,
				Vm,
				"auto",
				"initial",
				"none",
				Q,
				Z
			] }],
			grow: [{ grow: [
				"",
				X,
				Q,
				Z
			] }],
			shrink: [{ shrink: [
				"",
				X,
				Q,
				Z
			] }],
			order: [{ order: [
				Hm,
				"first",
				"last",
				"none",
				Q,
				Z
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: ee() }],
			mx: [{ mx: ee() }],
			my: [{ my: ee() }],
			ms: [{ ms: ee() }],
			me: [{ me: ee() }],
			mbs: [{ mbs: ee() }],
			mbe: [{ mbe: ee() }],
			mt: [{ mt: ee() }],
			mr: [{ mr: ee() }],
			mb: [{ mb: ee() }],
			ml: [{ ml: ee() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: te() }],
			"inline-size": [{ inline: ["auto", ...ne()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ne()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ne()] }],
			"block-size": [{ block: ["auto", ...M()] }],
			"min-block-size": [{ "min-block": ["auto", ...M()] }],
			"max-block-size": [{ "max-block": ["none", ...M()] }],
			w: [{ w: [
				s,
				"screen",
				...te()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...te()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...te()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...te()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...te()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...te()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				ch,
				eh
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				hh,
				rh
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				Um,
				Q,
				Z
			] }],
			"font-family": [{ font: [
				uh,
				ih,
				t
			] }],
			"font-features": [{ "font-features": [Q, Z] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				Q,
				Z
			] }],
			"line-clamp": [{ "line-clamp": [
				X,
				"none",
				Q,
				Z
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				Q,
				Z
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				Q,
				Z
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: N() }],
			"text-color": [{ text: N() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...le(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				X,
				"from-font",
				"auto",
				ch,
				dh,
				eh
			] }],
			"text-decoration-color": [{ decoration: N() }],
			"underline-offset": [{ "underline-offset": [
				X,
				"auto",
				Q,
				Z
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": ["text-ellipsis", "text-clip"],
			truncate: ["truncate"],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				Hm,
				Q,
				Z
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				Q,
				Z
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				Q,
				Z
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: re() }],
			"bg-repeat": [{ bg: ie() }],
			"bg-size": [{ bg: ae() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Hm,
						Q,
						Z
					],
					radial: [
						"",
						Q,
						Z
					],
					conic: [
						"",
						Hm,
						Q,
						Z
					]
				},
				ph,
				oh
			] }],
			"bg-color": [{ bg: N() }],
			"gradient-from-pos": [{ from: oe() }],
			"gradient-via-pos": [{ via: oe() }],
			"gradient-to-pos": [{ to: oe() }],
			"gradient-from": [{ from: N() }],
			"gradient-via": [{ via: N() }],
			"gradient-to": [{ to: N() }],
			rounded: [{ rounded: se() }],
			"rounded-s": [{ "rounded-s": se() }],
			"rounded-e": [{ "rounded-e": se() }],
			"rounded-t": [{ "rounded-t": se() }],
			"rounded-r": [{ "rounded-r": se() }],
			"rounded-b": [{ "rounded-b": se() }],
			"rounded-l": [{ "rounded-l": se() }],
			"rounded-ss": [{ "rounded-ss": se() }],
			"rounded-se": [{ "rounded-se": se() }],
			"rounded-ee": [{ "rounded-ee": se() }],
			"rounded-es": [{ "rounded-es": se() }],
			"rounded-tl": [{ "rounded-tl": se() }],
			"rounded-tr": [{ "rounded-tr": se() }],
			"rounded-br": [{ "rounded-br": se() }],
			"rounded-bl": [{ "rounded-bl": se() }],
			"border-w": [{ border: ce() }],
			"border-w-x": [{ "border-x": ce() }],
			"border-w-y": [{ "border-y": ce() }],
			"border-w-s": [{ "border-s": ce() }],
			"border-w-e": [{ "border-e": ce() }],
			"border-w-bs": [{ "border-bs": ce() }],
			"border-w-be": [{ "border-be": ce() }],
			"border-w-t": [{ "border-t": ce() }],
			"border-w-r": [{ "border-r": ce() }],
			"border-w-b": [{ "border-b": ce() }],
			"border-w-l": [{ "border-l": ce() }],
			"divide-x": [{ "divide-x": ce() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": ce() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...le(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...le(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: N() }],
			"border-color-x": [{ "border-x": N() }],
			"border-color-y": [{ "border-y": N() }],
			"border-color-s": [{ "border-s": N() }],
			"border-color-e": [{ "border-e": N() }],
			"border-color-bs": [{ "border-bs": N() }],
			"border-color-be": [{ "border-be": N() }],
			"border-color-t": [{ "border-t": N() }],
			"border-color-r": [{ "border-r": N() }],
			"border-color-b": [{ "border-b": N() }],
			"border-color-l": [{ "border-l": N() }],
			"divide-color": [{ divide: N() }],
			"outline-style": [{ outline: [
				...le(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				X,
				Q,
				Z
			] }],
			"outline-w": [{ outline: [
				"",
				X,
				ch,
				eh
			] }],
			"outline-color": [{ outline: N() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				mh,
				sh
			] }],
			"shadow-color": [{ shadow: N() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				mh,
				sh
			] }],
			"inset-shadow-color": [{ "inset-shadow": N() }],
			"ring-w": [{ ring: ce() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: N() }],
			"ring-offset-w": [{ "ring-offset": [X, eh] }],
			"ring-offset-color": [{ "ring-offset": N() }],
			"inset-ring-w": [{ "inset-ring": ce() }],
			"inset-ring-color": [{ "inset-ring": N() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				mh,
				sh
			] }],
			"text-shadow-color": [{ "text-shadow": N() }],
			opacity: [{ opacity: [
				X,
				Q,
				Z
			] }],
			"mix-blend": [{ "mix-blend": [
				...ue(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ue() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [
				X,
				Q,
				Z
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": de() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": de() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": N() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": N() }],
			"mask-image-t-from-pos": [{ "mask-t-from": de() }],
			"mask-image-t-to-pos": [{ "mask-t-to": de() }],
			"mask-image-t-from-color": [{ "mask-t-from": N() }],
			"mask-image-t-to-color": [{ "mask-t-to": N() }],
			"mask-image-r-from-pos": [{ "mask-r-from": de() }],
			"mask-image-r-to-pos": [{ "mask-r-to": de() }],
			"mask-image-r-from-color": [{ "mask-r-from": N() }],
			"mask-image-r-to-color": [{ "mask-r-to": N() }],
			"mask-image-b-from-pos": [{ "mask-b-from": de() }],
			"mask-image-b-to-pos": [{ "mask-b-to": de() }],
			"mask-image-b-from-color": [{ "mask-b-from": N() }],
			"mask-image-b-to-color": [{ "mask-b-to": N() }],
			"mask-image-l-from-pos": [{ "mask-l-from": de() }],
			"mask-image-l-to-pos": [{ "mask-l-to": de() }],
			"mask-image-l-from-color": [{ "mask-l-from": N() }],
			"mask-image-l-to-color": [{ "mask-l-to": N() }],
			"mask-image-x-from-pos": [{ "mask-x-from": de() }],
			"mask-image-x-to-pos": [{ "mask-x-to": de() }],
			"mask-image-x-from-color": [{ "mask-x-from": N() }],
			"mask-image-x-to-color": [{ "mask-x-to": N() }],
			"mask-image-y-from-pos": [{ "mask-y-from": de() }],
			"mask-image-y-to-pos": [{ "mask-y-to": de() }],
			"mask-image-y-from-color": [{ "mask-y-from": N() }],
			"mask-image-y-to-color": [{ "mask-y-to": N() }],
			"mask-image-radial": [{ "mask-radial": [Q, Z] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": de() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": de() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": N() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": N() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": x() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				X,
				Q,
				Z
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": de() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": de() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": N() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": N() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: re() }],
			"mask-repeat": [{ mask: ie() }],
			"mask-size": [{ mask: ae() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				Q,
				Z
			] }],
			filter: [{ filter: [
				"",
				"none",
				Q,
				Z
			] }],
			blur: [{ blur: fe() }],
			brightness: [{ brightness: [
				X,
				Q,
				Z
			] }],
			contrast: [{ contrast: [
				X,
				Q,
				Z
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				mh,
				sh
			] }],
			"drop-shadow-color": [{ "drop-shadow": N() }],
			grayscale: [{ grayscale: [
				"",
				X,
				Q,
				Z
			] }],
			"hue-rotate": [{ "hue-rotate": [
				X,
				Q,
				Z
			] }],
			invert: [{ invert: [
				"",
				X,
				Q,
				Z
			] }],
			saturate: [{ saturate: [
				X,
				Q,
				Z
			] }],
			sepia: [{ sepia: [
				"",
				X,
				Q,
				Z
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Q,
				Z
			] }],
			"backdrop-blur": [{ "backdrop-blur": fe() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				X,
				Q,
				Z
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				X,
				Q,
				Z
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				X,
				Q,
				Z
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				X,
				Q,
				Z
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				X,
				Q,
				Z
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				X,
				Q,
				Z
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				X,
				Q,
				Z
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				X,
				Q,
				Z
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				Q,
				Z
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				X,
				"initial",
				Q,
				Z
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				Q,
				Z
			] }],
			delay: [{ delay: [
				X,
				Q,
				Z
			] }],
			animate: [{ animate: [
				"none",
				v,
				Q,
				Z
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				Q,
				Z
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: pe() }],
			"rotate-x": [{ "rotate-x": pe() }],
			"rotate-y": [{ "rotate-y": pe() }],
			"rotate-z": [{ "rotate-z": pe() }],
			scale: [{ scale: me() }],
			"scale-x": [{ "scale-x": me() }],
			"scale-y": [{ "scale-y": me() }],
			"scale-z": [{ "scale-z": me() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: he() }],
			"skew-x": [{ "skew-x": he() }],
			"skew-y": [{ "skew-y": he() }],
			transform: [{ transform: [
				Q,
				Z,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			"transform-box": [{ transform: [
				"content",
				"border",
				"fill",
				"stroke",
				"view"
			] }],
			translate: [{ translate: ge() }],
			"translate-x": [{ "translate-x": ge() }],
			"translate-y": [{ "translate-y": ge() }],
			"translate-z": [{ "translate-z": ge() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				Hm,
				Q,
				Z
			] }],
			accent: [{ accent: N() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: N() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				Q,
				Z
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": N() }],
			"scrollbar-track-color": [{ "scrollbar-track": N() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				Q,
				Z
			] }],
			fill: [{ fill: ["none", ...N()] }],
			"stroke-w": [{ stroke: [
				X,
				ch,
				eh,
				nh
			] }],
			stroke: [{ stroke: ["none", ...N()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			"place-content": ["align-content", "justify-content"],
			"place-items": ["align-items", "justify-items"],
			"place-self": ["align-self", "justify-self"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			truncate: [
				"text-overflow",
				"overflow",
				"overflow-x",
				"overflow-y",
				"whitespace"
			],
			sr: /* @__PURE__ */ "not-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace".split("."),
			"not-sr": ["sr"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			"mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
			"mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
			"mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
			"mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
			"mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
			"mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
			"mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
			"mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z",
				"translate-3d"
			],
			"translate-x": ["translate-none"],
			"translate-y": ["translate-none"],
			"translate-z": ["translate-none"],
			"translate-3d": ["translate-none"],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			contain: [
				"contain-size",
				"contain-layout",
				"contain-paint",
				"contain-style"
			],
			"contain-size": ["contain"],
			"contain-layout": ["contain"],
			"contain-paint": ["contain"],
			"contain-style": ["contain"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
// utils.ts
function $(...e) {
	return Dh(Xp(e));
}
// action-search-bar.tsx
var Oh = "cubic-bezier(0.23, 1, 0.32, 1)", kh = 400, Ah = 3, jh = /[\s\-_/.]/, Mh = /\s+/g, Nh = /mac|iphone|ipad/i, Ph = (e, t) => t === 0 || jh.test(e[t - 1] ?? "");
function Fh(e, t, n) {
	for (let r = n; r < e.length; r++) if (e[r] === t && Ph(e, r)) return r;
	return n;
}
function Ih(e, t, n) {
	let r = [], i = 0, a = 0;
	for (let o of t) {
		let t = e.indexOf(o, a);
		if (t < 0) return null;
		let s = r.at(-1);
		n && (s === void 0 || t !== s + 1) && (t = Fh(e, o, t)), i += s !== void 0 && t === s + 1 ? 6 : 1, i += Ph(e, t) ? 8 : 0, i -= s === void 0 ? t * .5 : (t - s - 1) * .2, r.push(t), a = t + 1;
	}
	return {
		score: i,
		matches: r
	};
}
function Lh(e) {
	return e.toLowerCase().replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي");
}
function Rh(e, t) {
	let n = Lh(e), r = Lh(t).replace(Mh, "");
	if (!r) return {
		score: 0,
		matches: []
	};
	let i = n.indexOf(r);
	if (i >= 0) {
		let e = Array.from({ length: r.length }, (e, t) => i + t);
		return {
			score: 100 - i + (Ph(n, i) ? 30 : 0),
			matches: e
		};
	}
	return Ih(n, r, !0) ?? Ih(n, r, !1);
}
function zh(e, t) {
	let n = Rh(e.item.label, t);
	if (n) return n;
	let r = [...e.path.map((e) => e.label), ...e.item.keywords ?? []], i = null;
	for (let e of r) {
		let n = Rh(e, t);
		n && (i === null || n.score > i) && (i = n.score);
	}
	return i === null ? null : {
		score: i / 2,
		matches: []
	};
}
function Bh(e, t = []) {
	let n = [];
	for (let r of e) n.push({
		item: r,
		path: t
	}), r.children && n.push(...Bh(r.children, [...t, r]));
	return n;
}
function Vh(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = r.path[0]?.group ?? r.item.group ?? t ?? "", i = n.get(e) ?? [];
		i.push(r), n.set(e, i);
	}
	return [...n].map(([e, t]) => ({
		key: e || "items",
		label: e || void 0,
		rows: t
	}));
}
function Hh(e, t, n, r, i) {
	let a = e?.children ?? t, o = e?.label;
	if (!n.trim()) {
		let t = Vh(a.filter((e) => !e.searchOnly).map((e) => ({
			item: e,
			path: [],
			key: e.id,
			matches: [],
			score: 0
		})), o);
		return !e && r.length > 0 && t.unshift({
			key: "recent",
			label: "الأخيرة",
			rows: r.map((e) => ({
				...e,
				key: `recent-${e.item.id}`,
				matches: [],
				score: 0
			}))
		}), t;
	}
	let s = [];
	for (let e of Bh(a)) {
		let t = zh(e, n);
		t && s.push({
			...e,
			key: e.item.id,
			...t
		});
	}
	let c = Vh(s, o);
	for (let e of c) e.rows.sort((e, t) => t.score - e.score);
	if (!e && i) {
		let e = i(n);
		c.push({
			key: e.id,
			label: e.group,
			rows: [{
				item: e,
				path: [],
				key: e.id,
				matches: [],
				score: 0
			}]
		});
	}
	return c;
}
function Uh(e, t) {
	return Bh(e).find((e) => e.item.id === t);
}
function Wh({ text: e, matches: t }) {
	if (t.length === 0) return /* @__PURE__ */ (0, J.jsx)(J.Fragment, { children: e });
	let n = new Set(t), r = [];
	for (let t = 0; t < e.length; t++) {
		let i = n.has(t), a = r.at(-1);
		a && a.on === i ? a.text += e[t] : r.push({
			start: t,
			text: e[t] ?? "",
			on: i
		});
	}
	return /* @__PURE__ */ (0, J.jsx)(J.Fragment, { children: r.map((e) => e.on ? /* @__PURE__ */ (0, J.jsx)("b", {
		className: "font-semibold text-zinc-950 dark:text-white",
		children: e.text
	}, e.start) : /* @__PURE__ */ (0, J.jsx)("span", { children: e.text }, e.start)) });
}
function Gh({ children: e }) {
	return /* @__PURE__ */ (0, J.jsx)("kbd", {
		className: "inline-flex h-5 min-w-5 items-center justify-center rounded border border-zinc-200 bg-zinc-50 px-1 font-sans text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400",
		children: e
	});
}
function Kh({ item: e, status: t }) {
	return t === "pending" ? /* @__PURE__ */ (0, J.jsx)(_e, {
		"aria-hidden": "true",
		className: "size-4 animate-spin text-zinc-500 dark:text-zinc-400"
	}) : t === "done" ? /* @__PURE__ */ (0, J.jsx)(re, {
		"aria-hidden": "true",
		className: "size-4 text-zinc-900 dark:text-zinc-100"
	}) : e.children ? /* @__PURE__ */ (0, J.jsx)(ae, {
		"aria-hidden": "true",
		className: "rtl-direction size-4 text-zinc-400"
	}) : e.href ? /* @__PURE__ */ (0, J.jsx)(te, {
		"aria-hidden": "true",
		className: "size-4 text-zinc-400"
	}) : e.shortcut ? /* @__PURE__ */ (0, J.jsx)("span", {
		"aria-hidden": "true",
		className: "flex gap-0.5",
		children: e.shortcut.map((e) => /* @__PURE__ */ (0, J.jsx)(Gh, { children: e }, e))
	}) : null;
}
function qh(e) {
	return (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (e.code === "KeyK" || e.key.toLowerCase() === "k");
}
function Jh(e, t) {
	let n = document.querySelector("#modal-root:not(.hidden), dialog[open]") ?? e?.closest("[aria-modal=\"true\"]");
	return !(!n || n.contains(t));
}
function Yh() {
	let [e, t] = (0, D.useState)(!0);
	return (0, D.useEffect)(() => {
		t(Nh.test(navigator.userAgent));
	}, []), e;
}
function Xh({ items: e = [], defaultRecent: t = [], onSelect: n, queryAction: r, onOpenChange: i, defaultOpen: a = !1, shortcut: o = !1, label: s = "البحث في الأوامر", placeholder: c = "ابحث أو انتقل إلى…", className: l }) {
	let u = (0, D.useId)(), d = `${u}-input`, f = `${u}-listbox`, p = (e) => `${u}-option-${e}`, m = cp(), h = Yh(), [g, _] = (0, D.useState)(a), [v, y] = (0, D.useState)(""), [b, x] = (0, D.useState)([]), [S, C] = (0, D.useState)(0), [w, T] = (0, D.useState)(null), [E, O] = (0, D.useState)(t), [k, A] = (0, D.useState)(""), j = (0, D.useRef)(null), ee = (0, D.useRef)(null), te = (0, D.useRef)(null), ne = (0, D.useRef)(null), M = (0, D.useRef)(null), N = (0, D.useRef)(null), re = (0, D.useRef)(!0), ie = (0, D.useRef)(!1), ae = (0, D.useRef)(!1), oe = (0, D.useRef)(0), se = (0, D.useRef)(0), ce = (0, D.useRef)(null), le = (0, D.useRef)(void 0), ue = (0, D.useRef)(0), de = b.at(-1), fe = (0, D.useMemo)(() => E.map((t) => Uh(e, t)).filter((e) => e !== void 0 && !e.item.children).slice(0, Ah), [E, e]), pe = (0, D.useMemo)(() => Hh(de, e, v, fe, r), [
		de,
		e,
		v,
		fe,
		r
	]), me = (0, D.useMemo)(() => pe.flatMap((e) => e.rows), [pe]), he = Math.min(S, me.length - 1), ge = g ? me[he] : void 0, P = (0, D.useCallback)((e) => {
		_(e), i?.(e);
	}, [i]), F = (0, D.useCallback)((e) => {
		g || (ae.current = e === "pointer", C(0), P(!0));
	}, [g, P]), _e = (0, D.useCallback)((e) => {
		window.clearTimeout(le.current), ue.current += 1, T(null), P(!1), y(""), x([]), C(0);
		let t = ce.current;
		ce.current = null, e && t?.isConnected && t.focus();
	}, [P]);
	(0, D.useEffect)(() => () => window.clearTimeout(le.current), []), (0, D.useEffect)(() => {
		let e = j.current;
		if (!e) return;
		let t = new IntersectionObserver(([e]) => {
			re.current = e?.isIntersecting ?? !0;
		});
		return t.observe(e), () => t.disconnect();
	}, []);
	let ve = (0, D.useRef)({
		open: g,
		openPalette: F,
		closePalette: _e
	});
	(0, D.useEffect)(() => {
		ve.current = {
			open: g,
			openPalette: F,
			closePalette: _e
		};
	}), (0, D.useEffect)(() => {
		let e = (e) => {
			let t = j.current;
			if (!(qh(e) && t && re.current) || e.defaultPrevented) return;
			let n = document.activeElement, r = n instanceof Node && t.contains(n);
			if (!(o || r || ie.current) || Jh(n, t)) return;
			e.preventDefault(), e.stopPropagation();
			let i = ve.current;
			i.open ? i.closePalette(!0) : (n instanceof HTMLElement && !r && (ce.current = n), ee.current?.focus(), ee.current?.select(), i.openPalette("keyboard"));
		};
		return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
	}, [o]), (0, D.useLayoutEffect)(() => {
		let e = te.current;
		g && e && ae.current && (ae.current = !1, e.animate([{ opacity: 0 }, { opacity: 1 }], {
			duration: 120,
			easing: Oh
		}));
	}, [g]), (0, D.useLayoutEffect)(() => {
		let e = ne.current, t = M.current;
		if (!(g && e && t)) return;
		let n, r = () => {
			let r = `${t.offsetHeight}px`;
			n?.stop(), !m && performance.now() < se.current ? n = Hp(e, { height: r }, {
				type: "spring",
				bounce: 0,
				duration: .32
			}) : e.style.height = r;
		};
		r();
		let i = new ResizeObserver(r);
		return i.observe(t), () => {
			i.disconnect(), n?.stop();
		};
	}, [g, m]), (0, D.useLayoutEffect)(() => {
		let e = N.current, t = oe.current;
		oe.current = 0, e && t !== 0 && e.animate([{
			transform: m ? "none" : `translateX(${t * 14}px)`,
			opacity: 0
		}, {
			transform: "none",
			opacity: 1
		}], {
			duration: 200,
			easing: Oh
		});
	}, [b.length]), (0, D.useLayoutEffect)(() => {
		let e = N.current, t = document.getElementById(p(he));
		if (!(g && e && t)) return;
		let n = t.offsetTop, r = n + t.offsetHeight;
		n < e.scrollTop + 6 ? e.scrollTop = n - 30 : r > e.scrollTop + e.clientHeight - 6 && (e.scrollTop = r - e.clientHeight + 6);
	}, [
		g,
		he,
		pe
	]);
	let ye = (e, t) => {
		t === "pointer" && (oe.current = 1, se.current = performance.now() + 150), x((t) => [...t, e]), y(""), C(0), A(`${e.label}, ${e.children?.length ?? 0} خيارات`);
	}, be = (t) => {
		let n = b.at(-1);
		if (!n) return;
		t === "pointer" && (oe.current = -1, se.current = performance.now() + 150);
		let r = b.slice(0, -1);
		x(r), y("");
		let i = Hh(r.at(-1), e, "", fe).flatMap((e) => e.rows).findIndex((e) => e.key === n.id);
		C(Math.max(0, i)), A(r.at(-1)?.label ?? "كل الأوامر"), ee.current?.focus();
	}, xe = (e, t) => {
		t === ue.current && (T({
			key: e.key,
			phase: "done"
		}), A(`تم تنفيذ ${e.item.label}`), le.current = window.setTimeout(() => {
			t === ue.current && (O((t) => [e.item.id, ...t.filter((t) => t !== e.item.id)].slice(0, Ah)), _e(ce.current !== null));
		}, kh));
	}, Se = (e) => {
		ue.current += 1;
		let t = ue.current, r = n?.(e.item, [...b, ...e.path], v);
		r instanceof Promise ? (T({
			key: e.key,
			phase: "pending"
		}), A(`جارٍ تنفيذ ${e.item.label}`), r.then(() => xe(e, t), () => {
			t === ue.current && (T(null), A(`تعذّر تنفيذ ${e.item.label}`));
		})) : xe(e, t);
	}, Ce = (e, t) => {
		w || (e.item.children ? ye(e.item, t) : Se(e));
	}, we = (e) => {
		let t = me.length;
		t > 0 && C((Math.max(he, 0) + e + t) % t);
	}, Te = (e) => {
		g ? me.length !== 0 && (e.preventDefault(), e.key === "Home" || e.key === "End" ? C(e.key === "Home" ? 0 : me.length - 1) : we(e.key === "ArrowDown" ? 1 : -1)) : (e.preventDefault(), F("keyboard"));
	}, Ee = (e) => {
		e.preventDefault(), g ? ge && Ce(ge, "keyboard") : F("keyboard");
	}, Oe = (e) => {
		g ? (e.preventDefault(), _e(!0)) : v && y("");
	}, ke = (e) => {
		if (w && e.key !== "Tab") e.preventDefault();
		else switch (e.key) {
			case "ArrowDown":
			case "ArrowUp":
			case "Home":
			case "End":
				Te(e);
				break;
			case "Enter":
				Ee(e);
				break;
			case "Backspace":
				g && v === "" && b.length > 0 && (e.preventDefault(), be("keyboard"));
				break;
			case "Escape": Oe(e);
		}
	}, Ae = (e) => {
		y(e.target.value), C(0), F("keyboard");
	}, je = (e) => {
		e.button === 0 && F("pointer");
	}, Me = (e) => {
		let t = e.relatedTarget;
		g && !(t instanceof Node && e.currentTarget.contains(t)) && (ce.current = null, _e(!1));
	}, Ne = de ? de.placeholder ?? `بحث في ${de.label}…` : c, Pe = -1;
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: $("relative h-9 w-full max-w-md", l),
		dir: "rtl",
		onBlur: Me,
		onPointerEnter: (e) => {
			ie.current = e.pointerType === "mouse";
		},
		onPointerLeave: () => {
			ie.current = !1;
		},
		ref: j,
		children: [/* @__PURE__ */ (0, J.jsxs)("div", {
			className: $("@container/palette search-surface absolute inset-x-0 top-0 z-30 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950", g ? "shadow-[0_16px_40px_-16px_rgb(0_0_0/0.2)] dark:shadow-[0_16px_40px_-16px_rgb(0_0_0/0.7)]" : "shadow-xs"),
			children: [/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "flex h-[34px] items-center gap-2 px-2.5",
				children: [
					/* @__PURE__ */ (0, J.jsx)(De, {
						"aria-hidden": "true",
						className: "size-4 shrink-0 text-zinc-400 dark:text-zinc-500"
					}),
					b.map((e, t) => /* @__PURE__ */ (0, J.jsx)("button", {
						"aria-label": `رجوع من ${e.label}`,
						className: "inline-flex h-6 shrink-0 items-center rounded-md bg-zinc-100 px-2 font-medium text-xs text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700",
						onClick: () => {
							t === b.length - 1 && !w && be("pointer");
						},
						onPointerDown: (e) => e.preventDefault(),
						tabIndex: -1,
						type: "button",
						children: e.label
					}, e.id)),
					/* @__PURE__ */ (0, J.jsx)("label", {
						className: "sr-only",
						htmlFor: d,
						children: s
					}),
					/* @__PURE__ */ (0, J.jsx)("input", {
						"aria-activedescendant": ge ? p(he) : void 0,
						"aria-autocomplete": "list",
						"aria-controls": g ? f : void 0,
						"aria-expanded": g,
						autoComplete: "off",
						className: "h-full min-w-0 flex-1 bg-transparent text-[13px] text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500",
						id: d,
						onChange: Ae,
						onKeyDown: ke,
						onPointerDown: je,
						placeholder: Ne,
						readOnly: w !== null,
						ref: ee,
						role: "combobox",
						spellCheck: !1,
						type: "text",
						value: v
					}),
					!g && /* @__PURE__ */ (0, J.jsxs)("span", {
						"aria-hidden": "true",
						dir: "ltr",
						className: "flex shrink-0 gap-0.5",
						children: [/* @__PURE__ */ (0, J.jsx)(Gh, { children: h ? "⌘" : "Ctrl" }), /* @__PURE__ */ (0, J.jsx)(Gh, { children: "K" })]
					})
				]
			}), g && /* @__PURE__ */ (0, J.jsxs)("div", {
				onPointerDown: (e) => e.preventDefault(),
				ref: te,
				children: [
					/* @__PURE__ */ (0, J.jsx)("div", { className: "border-zinc-100 border-t dark:border-zinc-800/80" }),
					/* @__PURE__ */ (0, J.jsx)("div", {
						className: "overflow-hidden",
						ref: ne,
						children: /* @__PURE__ */ (0, J.jsxs)("div", {
							ref: M,
							children: [/* @__PURE__ */ (0, J.jsx)("div", {
								"aria-busy": w?.phase === "pending",
								"aria-label": de ? de.label : "أوامر الباحث",
								className: "relative max-h-64 overflow-y-auto overscroll-contain p-1.5",
								id: f,
								ref: N,
								role: "listbox",
								children: pe.map((e) => /* @__PURE__ */ (0, J.jsxs)("div", {
									"aria-labelledby": e.label ? `${u}-${e.key}` : void 0,
									role: "group",
									children: [e.label && /* @__PURE__ */ (0, J.jsx)("div", {
										className: "px-2 pt-2 pb-1 font-medium text-[11px] text-zinc-500 dark:text-zinc-400",
										id: `${u}-${e.key}`,
										role: "presentation",
										children: e.label
									}), e.rows.map((e) => {
										Pe += 1;
										let t = Pe, n = w?.key === e.key ? w.phase : void 0;
										return /* @__PURE__ */ (0, J.jsxs)("div", {
											"aria-disabled": w !== null && !n,
											"aria-selected": t === he,
											className: "group/row flex h-9 cursor-default items-center gap-2.5 rounded-md px-2 text-sm text-zinc-700 aria-disabled:opacity-50 aria-selected:bg-zinc-100 dark:text-zinc-300 dark:aria-selected:bg-zinc-800/70",
											id: p(t),
											onClick: () => Ce(e, "pointer"),
											onPointerMove: (e) => {
												e.pointerType === "mouse" && !w && t !== he && C(t);
											},
											role: "option",
											children: [
												/* @__PURE__ */ (0, J.jsx)("span", {
													"aria-hidden": "true",
													className: "flex size-4 shrink-0 items-center justify-center text-zinc-400 group-aria-selected/row:text-zinc-700 dark:text-zinc-500 dark:group-aria-selected/row:text-zinc-200",
													children: e.item.icon
												}),
												/* @__PURE__ */ (0, J.jsxs)("span", {
													className: "min-w-0 flex-1 truncate",
													children: [
														e.path.map((e) => /* @__PURE__ */ (0, J.jsxs)("span", {
															className: "text-zinc-400 dark:text-zinc-500",
															children: [e.label, /* @__PURE__ */ (0, J.jsx)("span", {
																"aria-hidden": "true",
																children: " › "
															})]
														}, e.id)),
														/* @__PURE__ */ (0, J.jsx)(Wh, {
															matches: e.matches,
															text: e.item.label
														}),
														e.item.children && /* @__PURE__ */ (0, J.jsx)("span", {
															className: "sr-only",
															children: "، يفتح قائمة"
														})
													]
												}),
												/* @__PURE__ */ (0, J.jsx)("span", {
													className: "flex shrink-0 items-center",
													children: /* @__PURE__ */ (0, J.jsx)(Kh, {
														item: e.item,
														status: n
													})
												})
											]
										}, e.key);
									})]
								}, e.key))
							}), me.length === 0 && /* @__PURE__ */ (0, J.jsxs)("p", {
								className: "px-3 pt-1 pb-6 text-center text-sm text-zinc-500 dark:text-zinc-400",
								children: [
									"لا توجد نتائج عن “",
									v.trim(),
									"”"
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, J.jsxs)("div", {
						className: "flex items-center justify-between gap-3 border-zinc-100 border-t px-3 py-2 text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400",
						children: [/* @__PURE__ */ (0, J.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, J.jsxs)("span", {
									className: "palette-arrow-help items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, J.jsx)(Gh, { children: "↑" }),
										/* @__PURE__ */ (0, J.jsx)(Gh, { children: "↓" }),
										/* @__PURE__ */ (0, J.jsx)("span", {
											className: "mr-1.5",
											children: "تنقّل"
										})
									]
								}),
								/* @__PURE__ */ (0, J.jsx)(Gh, { children: "↵" }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: ge?.item.children ? "فتح" : "اختيار" })
							]
						}), /* @__PURE__ */ (0, J.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [
								b.length > 0 && /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Gh, { children: "⌫" }), /* @__PURE__ */ (0, J.jsx)("span", {
									className: "mr-1.5",
									children: "رجوع"
								})] }),
								/* @__PURE__ */ (0, J.jsx)(Gh, { children: "esc" }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: "إغلاق" })
							]
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, J.jsx)("span", {
			"aria-live": "polite",
			className: "sr-only",
			children: k
		})]
	});
}
// vendor/apple-activity-card.tsx
var Zh = [
	.23,
	1,
	.32,
	1
], Qh = 16, $h = .18, eg = 1.2, tg = .6, ng = 3, rg = [
	{
		label: "MOVE",
		color: "#FF2D55",
		colorEnd: "#FF6B8B",
		size: 200,
		current: 479,
		target: 800,
		unit: "CAL"
	},
	{
		label: "EXERCISE",
		color: "#A3F900",
		colorEnd: "#C5FF4D",
		size: 160,
		current: 42,
		target: 30,
		unit: "MIN"
	},
	{
		label: "STAND",
		color: "#04C7DD",
		colorEnd: "#4DDFED",
		size: 120,
		current: 6,
		target: 12,
		unit: "HR"
	}
], ig = (e) => e.target > 0 ? Math.min(Math.max(e.current / e.target, 0), ng) : 0, ag = (e) => eg + tg * Math.min(Math.max(e - 1, 0), 1);
function og(e, t, n, r) {
	let i = (t.size - Qh) / 2 * 2 * Math.PI;
	e.base?.setAttribute("stroke-dashoffset", `${(1 - Math.min(n, 1)) * i}`);
	let a = n > 1, o = a ? n - Math.floor(n) || 1 : 0;
	e.lap && (e.lap.setAttribute("stroke-dashoffset", `${(1 - o) * i}`), e.lap.style.opacity = a ? "1" : "0"), e.cap && (e.cap.style.transform = `rotate(${o * 360}deg)`, e.cap.style.opacity = a ? "1" : "0"), e.count && (e.count.textContent = n >= r ? `${t.current}` : `${Math.round(n / r * t.current)}`);
}
function sg({ data: e, index: t, inView: n, reduceMotion: r, dimmed: i, onActive: a, countRef: o }) {
	let s = (e.size - Qh) / 2, c = s * 2 * Math.PI, l = e.size / 2, u = ig(e), d = `${e.label}، ${e.current} من ${e.target} ${e.unit}، ${Math.round(u * 100)}%`, f = (0, D.useId)(), p = (0, D.useId)(), m = (0, D.useRef)({
		base: null,
		lap: null,
		cap: null,
		pulse: null,
		count: null
	}), h = (0, D.useRef)(null), { size: g, current: _ } = e;
	return (0, D.useEffect)(() => {
		if (!n) return;
		let e = {
			...m.current,
			count: o.current
		}, i = {
			size: g,
			current: _
		};
		if (r || u === 0) {
			og(e, i, u, u), h.current = u;
			return;
		}
		let a = h.current;
		a === null && og(e, i, 0, u);
		let s = (a ?? 0) >= 1, c = Hp(a ?? 0, u, {
			duration: ag(u),
			delay: a === null ? t * $h : 0,
			ease: Zh,
			onUpdate: (t) => {
				h.current = t, og(e, i, t, u), !s && t >= 1 && (s = !0, e.pulse?.animate([{
					transform: "scale(1)",
					opacity: .6
				}, {
					transform: "scale(2.4)",
					opacity: 0
				}], {
					duration: 560,
					easing: "cubic-bezier(0.23, 1, 0.32, 1)"
				}));
			}
		});
		return () => c.stop();
	}, [
		n,
		r,
		g,
		_,
		u,
		t,
		o
	]), /* @__PURE__ */ (0, J.jsx)(Jp.div, {
		animate: n ? {
			opacity: 1,
			transform: "scale(1)"
		} : void 0,
		className: "pointer-events-none absolute inset-0 flex items-center justify-center",
		initial: !r && {
			opacity: 0,
			transform: "scale(0.96)"
		},
		transition: {
			duration: .3,
			delay: t * $h,
			ease: Zh
		},
		children: /* @__PURE__ */ (0, J.jsxs)("svg", {
			"aria-label": d,
			className: $("-rotate-90 overflow-visible rounded-full outline-none transition-opacity duration-200 ease-out focus-visible:ring-2 focus-visible:ring-zinc-400", "[--ring-from:oklch(from_var(--ring)_min(l,0.8)_c_h)] [--ring-to:oklch(from_var(--ring)_min(l,0.7)_c_h)]", "dark:[--ring-from:var(--ring)] dark:[--ring-to:var(--ring-end)]", i && "opacity-25"),
			height: e.size,
			onBlur: () => a(!1),
			onFocus: () => a(!0),
			role: "img",
			style: {
				"--ring": e.color,
				"--ring-end": e.colorEnd
			},
			tabIndex: 0,
			viewBox: `0 0 ${e.size} ${e.size}`,
			width: e.size,
			children: [
				/* @__PURE__ */ (0, J.jsx)("title", { children: d }),
				/* @__PURE__ */ (0, J.jsxs)("defs", { children: [/* @__PURE__ */ (0, J.jsxs)("linearGradient", {
					id: f,
					x1: "0%",
					x2: "100%",
					y1: "0%",
					y2: "100%",
					children: [/* @__PURE__ */ (0, J.jsx)("stop", {
						offset: "0%",
						style: { stopColor: "var(--ring-from)" }
					}), /* @__PURE__ */ (0, J.jsx)("stop", {
						offset: "100%",
						style: { stopColor: "var(--ring-to)" }
					})]
				}), /* @__PURE__ */ (0, J.jsx)("filter", {
					height: "300%",
					id: p,
					width: "300%",
					x: "-100%",
					y: "-100%",
					children: /* @__PURE__ */ (0, J.jsx)("feDropShadow", {
						dx: "0",
						dy: "-2.5",
						floodColor: "#000",
						floodOpacity: "0.5",
						stdDeviation: "2"
					})
				})] }),
				/* @__PURE__ */ (0, J.jsx)("circle", {
					className: "text-zinc-200/60 dark:text-zinc-800/60",
					cx: l,
					cy: l,
					fill: "none",
					onPointerEnter: (e) => {
						e.pointerType === "mouse" && a(!0);
					},
					onPointerLeave: () => a(!1),
					pointerEvents: "stroke",
					r: s,
					stroke: "currentColor",
					strokeWidth: Qh
				}),
				/* @__PURE__ */ (0, J.jsx)("circle", {
					cx: l,
					cy: l,
					fill: "none",
					pointerEvents: "none",
					r: s,
					ref: (e) => {
						m.current.base = e;
					},
					stroke: `url(#${f})`,
					strokeDasharray: c,
					strokeDashoffset: c,
					strokeLinecap: "round",
					strokeWidth: Qh
				}),
				/* @__PURE__ */ (0, J.jsx)("circle", {
					cx: l,
					cy: l,
					fill: "none",
					pointerEvents: "none",
					r: s,
					ref: (e) => {
						m.current.lap = e;
					},
					strokeDasharray: c,
					strokeDashoffset: c,
					strokeLinecap: "round",
					strokeWidth: Qh,
					style: {
						opacity: 0,
						stroke: "var(--ring-to)"
					}
				}),
				/* @__PURE__ */ (0, J.jsx)("g", {
					pointerEvents: "none",
					ref: (e) => {
						m.current.cap = e;
					},
					style: {
						opacity: 0,
						transformBox: "view-box",
						transformOrigin: "center"
					},
					children: /* @__PURE__ */ (0, J.jsx)("circle", {
						cx: l + s,
						cy: l,
						filter: `url(#${p})`,
						r: Qh / 2,
						style: { fill: "var(--ring-to)" }
					})
				}),
				/* @__PURE__ */ (0, J.jsx)("circle", {
					cx: l + s,
					cy: l,
					fill: "none",
					pointerEvents: "none",
					r: Qh / 2,
					ref: (e) => {
						m.current.pulse = e;
					},
					strokeWidth: 2,
					style: {
						opacity: 0,
						stroke: "var(--ring-to)",
						transformBox: "fill-box",
						transformOrigin: "center"
					}
				})
			]
		})
	});
}
function cg({ activities: e, active: t, onActive: n, countRefs: r }) {
	return /* @__PURE__ */ (0, J.jsx)("ul", {
		className: "activity-legend",
		children: e.map((e, i) => /* @__PURE__ */ (0, J.jsxs)("li", {
			className: $("flex flex-col transition-opacity duration-200 ease-out", t !== null && t !== i && "opacity-40"),
			onPointerEnter: (e) => {
				e.pointerType === "mouse" && n(i);
			},
			onPointerLeave: () => n(null),
			children: [/* @__PURE__ */ (0, J.jsx)("span", {
				className: "font-medium text-sm text-zinc-600 dark:text-zinc-400",
				children: e.label
			}), /* @__PURE__ */ (0, J.jsxs)("span", {
				className: "font-semibold text-2xl text-[oklch(from_var(--activity-color)_0.6_c_h)] tabular-nums dark:text-(--activity-color)",
				style: { "--activity-color": e.color },
				children: [/* @__PURE__ */ (0, J.jsxs)("span", {
					className: "sr-only",
					children: [
						e.current,
						" من ",
						e.target,
						" ",
						e.unit
					]
				}), /* @__PURE__ */ (0, J.jsxs)("span", {
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, J.jsxs)("bdi", {
							dir: "ltr",
							children: [
								/* @__PURE__ */ (0, J.jsx)("span", {
									ref: (e) => {
										let t = r[i];
										t && (t.current = e);
									},
									children: e.current
								}),
								"/",
								e.target
							]
						}),
						" ",
						/* @__PURE__ */ (0, J.jsx)("span", {
							className: "text-base text-zinc-600 dark:text-zinc-400",
							children: e.unit
						})
					]
				})]
			})]
		}, e.label))
	});
}
function lg({ title: e = "Activity Rings", titleAs: t = "h2", activities: n = rg, className: r }) {
	let i = (0, D.useRef)(null), a = t, o = n.length ? Math.max(...n.map((e) => e.size)) : 0, s = Kp(i, {
		once: !0,
		margin: "-40px"
	}), c = cp() ?? !1, [l, u] = (0, D.useState)(null), d = (0, D.useRef)([]);
	return d.current = n.map((e, t) => d.current[t] ?? { current: null }), /* @__PURE__ */ (0, J.jsx)("div", {
		className: $("@container relative mx-auto w-full max-w-3xl rounded-3xl p-8", "text-zinc-900 dark:text-white", r),
		ref: i,
		children: /* @__PURE__ */ (0, J.jsx)(ef, {
			reducedMotion: "user",
			children: /* @__PURE__ */ (0, J.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, J.jsx)(a, {
					className: "h2",
					children: e
				}), /* @__PURE__ */ (0, J.jsxs)("div", {
					className: "activity-content",
					children: [/* @__PURE__ */ (0, J.jsx)("div", {
						className: "relative shrink-0",
						style: {
							width: o,
							height: o
						},
						children: n.map((e, t) => /* @__PURE__ */ (0, J.jsx)(sg, {
							countRef: d.current[t],
							data: e,
							dimmed: l !== null && l !== t,
							index: t,
							inView: s,
							onActive: (e) => u((n) => e ? t : n === t ? null : n),
							reduceMotion: c
						}, e.label))
					}), /* @__PURE__ */ (0, J.jsx)(cg, {
						active: l,
						activities: n,
						countRefs: d.current,
						onActive: u
					})]
				})]
			})
		})
	});
}
// vendor/particle-button.tsx
var ug = [
	.23,
	1,
	.32,
	1
], dg = {
	duration: .2,
	ease: ug
}, fg = {
	type: "spring",
	duration: .35,
	bounce: 0
}, pg = { x: [
	0,
	-5,
	5,
	-3,
	3,
	0
] }, mg = /(,|\/)\s*0\)$/, hg = 18, gg = .0016, _g = .0022, vg = 650, yg = 64;
function bg(e, t) {
	return Array.from({ length: hg }, (n, r) => {
		let i = (Math.random() - .5) * Math.min(t, 120), a = Math.min(Math.max(e + i, 4), t - 4), o = a < t / 2 ? -1 : 1, s = .18 + Math.random() * .22, c = -Math.PI / 2 + o * Math.random() * .9, l = r % 3 == 0;
		return {
			x: a,
			y: 0,
			vx: Math.cos(c) * s,
			vy: Math.sin(c) * s,
			angle: Math.random() * Math.PI,
			spin: (Math.random() - .5) * .02,
			w: l ? 5 : 3,
			h: l ? 2 : 3
		};
	});
}
function xg({ originX: e, color: t, onDone: n }) {
	let r = (0, D.useRef)(null), i = (0, D.useRef)(n);
	return i.current = n, (0, D.useEffect)(() => {
		let n = r.current, a = n?.getContext("2d"), o = n?.parentElement?.parentElement;
		if (!(n && a && o)) return;
		let s = window.devicePixelRatio || 1, c = o.offsetWidth, l = c + 128, u = o.offsetHeight + 128;
		n.width = l * s, n.height = u * s, a.scale(s, s);
		let d = bg(e, c), f = performance.now(), p = f, m = 0, h = (e) => {
			let n = Math.min(e - p, 32);
			p = e;
			let r = (e - f) / vg;
			if (a.clearRect(0, 0, l, u), r >= 1) i.current();
			else {
				a.fillStyle = t, a.globalAlpha = 1 - r * r;
				for (let e of d) e.vx *= 1 - _g * n, e.vy = e.vy * (1 - _g * n) + gg * n, e.x += e.vx * n, e.y += e.vy * n, e.angle += e.spin * n, a.save(), a.translate(e.x + yg, e.y + yg), a.rotate(e.angle), a.fillRect(-e.w / 2, -e.h / 2, e.w, e.h), a.restore();
				m = requestAnimationFrame(h);
			}
		};
		return m = requestAnimationFrame(h), () => cancelAnimationFrame(m);
	}, [e, t]), /* @__PURE__ */ (0, J.jsx)("span", {
		"aria-hidden": "true",
		className: "pointer-events-none absolute",
		style: {
			top: -64,
			left: -64,
			width: "calc(100% + 128px)",
			height: "calc(100% + 128px)"
		},
		children: /* @__PURE__ */ (0, J.jsx)("canvas", {
			className: "block h-full w-full",
			ref: r
		})
	});
}
function Sg() {
	return /* @__PURE__ */ (0, J.jsxs)("svg", {
		"aria-hidden": "true",
		className: "animate-spin [animation-duration:700ms]",
		fill: "none",
		viewBox: "0 0 16 16",
		children: [/* @__PURE__ */ (0, J.jsx)("circle", {
			cx: "8",
			cy: "8",
			opacity: "0.25",
			r: "6",
			stroke: "currentColor",
			strokeWidth: "2"
		}), /* @__PURE__ */ (0, J.jsx)("path", {
			d: "M14 8a6 6 0 0 0-6-6",
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeWidth: "2"
		})]
	});
}
function Cg() {
	return /* @__PURE__ */ (0, J.jsx)("svg", {
		"aria-hidden": "true",
		fill: "none",
		viewBox: "0 0 16 16",
		children: /* @__PURE__ */ (0, J.jsx)(Jp.path, {
			animate: { pathLength: 1 },
			d: "M3.5 8.5 6.5 11.5 12.5 4.5",
			initial: { pathLength: 0 },
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			strokeWidth: "2",
			transition: {
				duration: .3,
				delay: .08,
				ease: ug
			}
		})
	});
}
function wg(e) {
	let t = getComputedStyle(e), n = t.backgroundColor;
	return n === "transparent" || mg.test(n) ? t.color : n;
}
function Tg(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function Eg({ children: e = "Save changes", onClick: t, onSuccess: n, onError: r, status: i, successDuration: a = 1600, errorDuration: o = 3200, pendingLabel: s = "Saving", successLabel: c = "Saved", errorLabel: l = "Try again", icon: u, particles: d = !0, className: f, disabled: p, ...m }) {
	let [h, g] = (0, D.useState)("idle"), _ = i ?? h, [v, y] = (0, D.useState)(null), [b, x] = (0, D.useState)(), S = (0, D.useRef)(null), C = (0, D.useRef)(null), w = (0, D.useRef)(null), T = (0, D.useRef)(null), E = (0, D.useRef)(0), O = (0, D.useRef)(_), k = Up(), A = cp();
	(0, D.useEffect)(() => () => {
		T.current && clearTimeout(T.current);
	}, []), (0, D.useLayoutEffect)(() => {
		let e = S.current, t = C.current;
		if (!(e && t)) return;
		let n = () => {
			let n = t.querySelectorAll(`[data-label="${_}"]`), r = n.item(n.length - 1);
			if (!r) return;
			let i = getComputedStyle(e), a = Number.parseFloat(i.paddingLeft) + Number.parseFloat(i.paddingRight) + Number.parseFloat(i.borderLeftWidth) + Number.parseFloat(i.borderRightWidth);
			x(Math.ceil(r.scrollWidth + a));
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(t), () => r.disconnect();
	}, [_]), (0, D.useEffect)(() => {
		let e = O.current;
		if (O.current = _, e === _) return;
		let t = S.current;
		if (_ === "success" && d && !A && t) {
			let e = w.current ?? t.offsetWidth / 2;
			y({
				id: Date.now(),
				originX: e,
				color: wg(t)
			});
		}
		_ === "error" && !A && k.start(pg, {
			duration: .32,
			ease: "easeOut"
		});
	}, [
		_,
		d,
		A,
		k
	]);
	let j = (e) => {
		g(e), T.current = setTimeout(() => {
			g("idle"), T.current = null;
		}, e === "success" ? a : o);
	}, ee = (e) => {
		if (_ === "pending") return;
		let a = e.currentTarget.getBoundingClientRect();
		w.current = e.clientX === 0 && e.clientY === 0 ? null : e.clientX - a.left, T.current &&= (clearTimeout(T.current), null);
		let o = t?.(e);
		if (e.defaultPrevented || i !== void 0) return;
		if (!Tg(o)) {
			j("success"), n?.();
			return;
		}
		E.current += 1;
		let s = E.current;
		g("pending"), Promise.resolve(o).then(() => {
			s === E.current && (j("success"), n?.());
		}, (e) => {
			s === E.current && (j("error"), r?.(e));
		});
	}, te = (() => {
		switch (_) {
			case "pending": return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Sg, {}), s] });
			case "success": return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Cg, {}), c] });
			case "error": return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(se, { "aria-hidden": "true" }), l] });
			default: return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [e, u] });
		}
	})();
	return /* @__PURE__ */ (0, J.jsxs)(ef, {
		reducedMotion: "user",
		children: [/* @__PURE__ */ (0, J.jsxs)("span", {
			"aria-live": "polite",
			className: "sr-only",
			children: [
				_ === "pending" && s,
				_ === "success" && c,
				_ === "error" && l
			]
		}), /* @__PURE__ */ (0, J.jsxs)(Jp.button, {
			animate: b === void 0 ? void 0 : { width: b },
			"aria-busy": _ === "pending" || void 0,
			"aria-disabled": _ === "pending" || void 0,
			className: $("group/status relative overflow-visible", "transition-[background-color,color,opacity] duration-200 ease-out", _ === "error" && "bg-red-600 text-white hover:bg-red-600/90 dark:bg-red-500 dark:text-white dark:hover:bg-red-500/90", f),
			"data-status": _,
			disabled: p,
			onClick: ee,
			ref: S,
			transition: A ? { duration: 0 } : fg,
			type: "button",
			...m,
			children: [v && /* @__PURE__ */ (0, J.jsx)(xg, {
				color: v.color,
				onDone: () => y(null),
				originX: v.originX
			}, v.id), /* @__PURE__ */ (0, J.jsx)(Jp.span, {
				animate: k,
				className: "relative -my-2 flex items-center justify-center self-stretch overflow-hidden py-2",
				ref: C,
				children: /* @__PURE__ */ (0, J.jsx)(qd, {
					initial: !1,
					mode: "popLayout",
					children: /* @__PURE__ */ (0, J.jsx)(Jp.span, {
						animate: {
							opacity: 1,
							y: 0,
							filter: "blur(0px)"
						},
						className: "inline-flex shrink-0 items-center gap-2 whitespace-nowrap",
						"data-label": _,
						exit: {
							opacity: 0,
							y: -8,
							filter: "blur(2px)"
						},
						initial: {
							opacity: 0,
							y: 8,
							filter: "blur(2px)"
						},
						transition: dg,
						children: te
					}, _)
				})
			})]
		})]
	});
}
// vendor/stacked-empty-state.tsx
var Dg = "absolute top-4 h-[78px] w-[128px] rounded-xl border border-black/[0.06] bg-zinc-100/80 motion-safe:transition-[rotate,translate] motion-safe:duration-300 motion-safe:ease-out dark:border-white/[0.08] dark:bg-zinc-800/60", Og = "size-4 rounded-full bg-zinc-200 ring-2 ring-white dark:bg-zinc-700 dark:ring-zinc-950", kg = "h-2 rounded-full bg-zinc-100 dark:bg-zinc-800";
function Ag({ icon: e }) {
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		"aria-hidden": "true",
		className: "relative h-[104px] w-[208px]",
		children: [
			/* @__PURE__ */ (0, J.jsx)("div", { className: $(Dg, "left-1 -rotate-6 group-hover/empty:-translate-x-1 group-hover/empty:-rotate-9") }),
			/* @__PURE__ */ (0, J.jsx)("div", { className: $(Dg, "right-1 rotate-6 group-hover/empty:translate-x-1 group-hover/empty:rotate-9") }),
			/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "absolute top-0 left-1/2 flex h-[96px] w-[144px] -translate-x-1/2 flex-col justify-between rounded-xl border border-zinc-300 border-dashed bg-white p-3 group-hover/empty:-translate-y-0.5 motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:ease-out dark:border-zinc-700 dark:bg-zinc-950",
				children: [/* @__PURE__ */ (0, J.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, J.jsx)("span", {
						className: "flex size-8 items-center justify-center rounded-lg bg-blue-600 text-white dark:bg-blue-500",
						children: /* @__PURE__ */ (0, J.jsx)(e, {
							className: "size-4",
							strokeWidth: 2.5
						})
					}), /* @__PURE__ */ (0, J.jsxs)("span", {
						className: "flex -space-x-1.5",
						children: [
							/* @__PURE__ */ (0, J.jsx)("span", { className: Og }),
							/* @__PURE__ */ (0, J.jsx)("span", { className: Og }),
							/* @__PURE__ */ (0, J.jsx)("span", { className: Og })
						]
					})]
				}), /* @__PURE__ */ (0, J.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, J.jsx)("span", { className: $(kg, "w-20") }), /* @__PURE__ */ (0, J.jsx)("span", { className: $(kg, "w-12") })]
				})]
			})
		]
	});
}
function jg({ icon: e = xe, title: t = "ماكو عناصر بهالقائمة", description: n, actions: r, className: i }) {
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: $("group/empty flex flex-col items-center justify-center px-4 text-center", i),
		children: [
			/* @__PURE__ */ (0, J.jsx)(Ag, { icon: e }),
			/* @__PURE__ */ (0, J.jsx)("p", {
				className: "mt-5 font-medium text-[15px] text-zinc-900 dark:text-zinc-100",
				children: t
			}),
			/* @__PURE__ */ (0, J.jsx)("p", {
				className: "mt-1 max-w-sm text-balance text-[13.5px] text-zinc-500 dark:text-zinc-400",
				children: n
			}),
			r ? /* @__PURE__ */ (0, J.jsx)("div", {
				className: "mt-5 flex items-center gap-2",
				children: r
			}) : null
		]
	});
}
// vendor/status-island.tsx
var Mg = {
	type: "spring",
	duration: .45,
	bounce: .18
}, Ng = {
	duration: .22,
	ease: [
		.23,
		1,
		.32,
		1
	]
}, Pg = "cubic-bezier(0.23, 1, 0.32, 1)", Fg = 2;
function Ig({ value: e }) {
	let t = String(e);
	return /* @__PURE__ */ (0, J.jsx)("span", {
		"aria-hidden": "true",
		className: "inline-flex tabular-nums",
		children: t.split("").map((e, n) => {
			let r = t.length - n, i = Number(e);
			return /* @__PURE__ */ (0, J.jsx)("span", {
				className: "relative inline-block h-4 overflow-hidden",
				children: /* @__PURE__ */ (0, J.jsx)("span", {
					className: "flex flex-col transition-transform duration-200 motion-reduce:transition-none",
					style: {
						transform: `translateY(${-i * 10}%)`,
						transitionTimingFunction: Pg
					},
					children: "0123456789".split("").map((e) => /* @__PURE__ */ (0, J.jsx)("span", {
						className: "h-4 leading-4",
						children: e
					}, e))
				})
			}, r);
		})
	});
}
function Lg({ task: e }) {
	if (e.status === "done") return /* @__PURE__ */ (0, J.jsxs)("svg", {
		"aria-hidden": "true",
		className: "size-4 shrink-0 text-emerald-400",
		fill: "none",
		viewBox: "0 0 16 16",
		children: [/* @__PURE__ */ (0, J.jsx)("circle", {
			cx: "8",
			cy: "8",
			fill: "currentColor",
			opacity: "0.18",
			r: "8"
		}), /* @__PURE__ */ (0, J.jsx)(Jp.path, {
			animate: { pathLength: 1 },
			d: "M4.75 8.25 7 10.5l4.25-4.75",
			initial: { pathLength: 0 },
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			strokeWidth: "1.75",
			transition: {
				duration: .3,
				ease: [
					.23,
					1,
					.32,
					1
				],
				delay: .08
			}
		})]
	});
	if (e.status === "error") return /* @__PURE__ */ (0, J.jsxs)("svg", {
		"aria-hidden": "true",
		className: "size-4 shrink-0 text-red-400",
		fill: "none",
		viewBox: "0 0 16 16",
		children: [
			/* @__PURE__ */ (0, J.jsx)("circle", {
				cx: "8",
				cy: "8",
				fill: "currentColor",
				opacity: "0.18",
				r: "8"
			}),
			/* @__PURE__ */ (0, J.jsx)("path", {
				d: "M8 4.5v4",
				stroke: "currentColor",
				strokeLinecap: "round",
				strokeWidth: "1.75"
			}),
			/* @__PURE__ */ (0, J.jsx)("circle", {
				cx: "8",
				cy: "11.25",
				fill: "currentColor",
				r: "1"
			})
		]
	});
	let t = typeof e.progress == "number", n = 2 * Math.PI * 6, r = t ? Math.min(1, Math.max(0, e.progress ?? 0)) : .25;
	return /* @__PURE__ */ (0, J.jsxs)("svg", {
		"aria-hidden": "true",
		className: $("size-4 shrink-0 -rotate-90", !t && "animate-spin motion-reduce:animate-none"),
		fill: "none",
		viewBox: "0 0 16 16",
		children: [/* @__PURE__ */ (0, J.jsx)("circle", {
			cx: "8",
			cy: "8",
			r: "6",
			stroke: "currentColor",
			strokeOpacity: "0.18",
			strokeWidth: "2"
		}), /* @__PURE__ */ (0, J.jsx)("circle", {
			cx: "8",
			cy: "8",
			r: "6",
			stroke: "currentColor",
			strokeDasharray: n,
			strokeDashoffset: n * (1 - r),
			strokeLinecap: "round",
			strokeWidth: "2",
			style: { transition: `stroke-dashoffset 250ms ${Pg}` }
		})]
	});
}
function Rg({ task: e }) {
	if (e.action) {
		let { label: t, onClick: n } = e.action;
		return /* @__PURE__ */ (0, J.jsx)("button", {
			className: "-my-1 shrink-0 rounded-full bg-white/12 px-2.5 py-1 font-medium text-white text-xs transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white/60",
			onClick: (e) => {
				e.stopPropagation(), n();
			},
			type: "button",
			children: t
		});
	}
	if (e.status === "running" && typeof e.progress == "number") {
		let t = Math.round(Math.min(1, Math.max(0, e.progress)) * 100);
		return /* @__PURE__ */ (0, J.jsxs)("span", {
			className: "flex shrink-0 items-center text-white/55 text-xs",
			children: [/* @__PURE__ */ (0, J.jsx)(Ig, { value: t }), "%"]
		});
	}
	return null;
}
function zg({ task: e }) {
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "flex min-w-0 items-center gap-2.5",
		children: [
			/* @__PURE__ */ (0, J.jsx)(Lg, { task: e }),
			/* @__PURE__ */ (0, J.jsxs)("span", {
				className: "min-w-0 flex-1 truncate text-[13px] leading-4",
				children: [e.label, e.detail ? /* @__PURE__ */ (0, J.jsxs)("span", {
					className: "text-white/50",
					children: [" · ", e.detail]
				}) : null]
			}),
			/* @__PURE__ */ (0, J.jsx)(Rg, { task: e })
		]
	});
}
function Bg(e) {
	return [e.label, e.detail].filter(Boolean).join(", ");
}
function Vg({ tasks: e, onDismiss: t, dismissAfter: n = 4e3, className: r }) {
	let [i, a] = (0, D.useState)(!1), [o, s] = (0, D.useState)(""), c = (0, D.useRef)(/* @__PURE__ */ new Map()), l = (0, D.useRef)(/* @__PURE__ */ new Map()), u = e.at(-1), d = Math.min(e.length - 1, Fg), f = i && e.length > 0, p = (0, D.useRef)(null), m = (0, D.useRef)(null), h = (0, D.useRef)(null), g = (0, D.useRef)(!1), _ = (0, D.useRef)(!1), v = (0, D.useRef)(!1);
	(0, D.useEffect)(() => {
		f && g.current ? (g.current = !1, h.current?.focus({ preventScroll: !0 })) : !f && _.current && (_.current = !1, v.current = !0, m.current?.focus({ preventScroll: !0 }));
	}, [f]), (0, D.useEffect)(() => {
		if (!f) return;
		let e = (e) => {
			p.current?.contains(e.target) || a(!1);
		};
		return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
	}, [f]), (0, D.useEffect)(() => {
		for (let t of e) l.current.get(t.id) !== t.status && (l.current.set(t.id, t.status), s(Bg(t)));
		let t = new Set(e.map((e) => e.id));
		for (let e of l.current.keys()) t.has(e) || (l.current.delete(e), c.current.delete(e));
	}, [e]), (0, D.useEffect)(() => {
		if (!t || f) return;
		let r = Date.now(), i = [];
		for (let a of e) {
			if (a.status !== "done") continue;
			let e = c.current.get(a.id) ?? r;
			c.current.set(a.id, e);
			let o = Math.max(0, n - (r - e));
			i.push(window.setTimeout(() => t(a.id), o));
		}
		return () => {
			for (let e of i) window.clearTimeout(e);
		};
	}, [
		e,
		f,
		t,
		n
	]), (0, D.useEffect)(() => {
		if (f) {
			let e = Date.now();
			for (let t of c.current.keys()) c.current.set(t, e);
		}
	}, [f]);
	let y = (0, D.useCallback)((e) => {
		e.pointerType === "mouse" && a(!0);
	}, []), b = (0, D.useCallback)((e) => {
		e.pointerType === "mouse" && a(!1);
	}, []), x = (0, D.useCallback)((e) => {
		e.currentTarget.contains(e.relatedTarget) || a(!1);
	}, []), S = (0, D.useCallback)((e) => {
		v.current ? v.current = !1 : (e.target === m.current && (g.current = !0), a(!0));
	}, []), C = (0, D.useCallback)((e) => {
		e.key === "Escape" && (_.current = !!p.current?.contains(document.activeElement), a(!1));
	}, []);
	return /* @__PURE__ */ (0, J.jsx)(ef, {
		reducedMotion: "user",
		children: /* @__PURE__ */ (0, J.jsxs)("div", {
			className: $("relative flex flex-col items-center", r),
			children: [/* @__PURE__ */ (0, J.jsx)("output", {
				"aria-live": "polite",
				className: "sr-only",
				children: o
			}), /* @__PURE__ */ (0, J.jsx)(qd, { children: u ? /* @__PURE__ */ (0, J.jsxs)(Jp.div, {
				animate: {
					opacity: 1,
					y: 0,
					filter: "blur(0px)"
				},
				className: "relative w-full",
				exit: {
					opacity: 0,
					y: 8,
					filter: "blur(4px)"
				},
				initial: {
					opacity: 0,
					y: 8,
					filter: "blur(4px)"
				},
				transition: Ng,
				children: [Array.from({ length: d }, (e, t) => /* @__PURE__ */ (0, J.jsx)(Jp.div, {
					animate: {
						opacity: f ? 0 : 1 - (t + 1) * .3,
						y: f ? 0 : -(t + 1) * 5,
						scale: 1 - (t + 1) * .06
					},
					"aria-hidden": "true",
					className: "absolute inset-0 rounded-[20px] bg-zinc-800 ring-1 ring-white/5 dark:bg-zinc-800",
					initial: !1,
					style: { zIndex: -1 - t },
					transition: Mg
				}, t)), /* @__PURE__ */ (0, J.jsx)(Jp.div, {
					className: "island-surface relative overflow-hidden",
					layout: !0,
					onBlur: x,
					onFocus: S,
					onKeyDown: C,
					onPointerEnter: y,
					onPointerLeave: b,
					ref: p,
					style: { borderRadius: 20 },
					transition: Mg,
					children: f ? /* @__PURE__ */ (0, J.jsx)(Jp.ul, {
						animate: {
							opacity: 1,
							filter: "blur(0px)"
						},
						"aria-label": "حالة المزامنة",
						className: "flex w-full flex-col gap-3.5 px-4 py-3.5 outline-none",
						initial: {
							opacity: 0,
							filter: "blur(4px)"
						},
						layout: "position",
						ref: h,
						tabIndex: -1,
						transition: {
							...Ng,
							delay: .05
						},
						children: e.map((e) => /* @__PURE__ */ (0, J.jsx)("li", { children: /* @__PURE__ */ (0, J.jsx)(zg, { task: e }) }, e.id))
					}, "list") : /* @__PURE__ */ (0, J.jsx)("button", {
						"aria-expanded": !1,
						"aria-label": Bg(u) + ". عرض حالة المزامنة",
						className: "flex h-10 w-full items-center px-4 text-start focus-visible:outline-none",
						onClick: () => a(!0),
						ref: m,
						type: "button",
						children: /* @__PURE__ */ (0, J.jsx)(qd, {
							initial: !1,
							mode: "popLayout",
							children: /* @__PURE__ */ (0, J.jsx)(Jp.div, {
								animate: {
									opacity: 1,
									y: 0,
									filter: "blur(0px)"
								},
								className: "w-full min-w-0",
								exit: {
									opacity: 0,
									y: -6,
									filter: "blur(4px)"
								},
								initial: {
									opacity: 0,
									y: 6,
									filter: "blur(4px)"
								},
								layout: "position",
								transition: Ng,
								children: /* @__PURE__ */ (0, J.jsxs)("div", {
									className: "flex min-w-0 items-center gap-2.5",
									children: [
										/* @__PURE__ */ (0, J.jsx)(Lg, { task: u }),
										/* @__PURE__ */ (0, J.jsxs)("span", {
											className: "min-w-0 flex-1 truncate text-[13px] leading-4",
											children: [u.label, u.detail ? /* @__PURE__ */ (0, J.jsxs)("span", {
												className: "text-white/50",
												children: [
													" ",
													"· ",
													u.detail
												]
											}) : null]
										}),
										/* @__PURE__ */ (0, J.jsx)("span", {
											className: "ps-3",
											children: /* @__PURE__ */ (0, J.jsx)(Hg, { task: u })
										})
									]
								})
							}, `${u.id}-${u.status}`)
						})
					})
				})]
			}, "island") : null })]
		})
	});
}
function Hg({ task: e }) {
	return e.action ? /* @__PURE__ */ (0, J.jsx)("span", {
		className: "-my-1 inline-block rounded-full bg-white/12 px-2.5 py-1 font-medium text-xs",
		children: e.action.label
	}) : /* @__PURE__ */ (0, J.jsx)(Rg, { task: e });
}
// vendor/switch-button.tsx
var Ug = m(), Wg = {
	sm: {
		button: "h-8 gap-1.5 px-2.5 text-[13px]",
		square: "w-8",
		icon: 14
	},
	default: {
		button: "h-9 gap-2 px-3 text-sm",
		square: "w-9",
		icon: 16
	},
	lg: {
		button: "h-10 gap-2 px-3.5 text-[15px]",
		square: "w-10",
		icon: 18
	}
}, Gg = "cubic-bezier(0.23, 1, 0.32, 1)", Kg = "cubic-bezier(0.65, 0, 0.35, 1)", qg = "cubic-bezier(0.4, 0, 0.2, 1)", Jg = "data-theme-reveal", Yg = "kokonut-theme-reveal", Xg = `html[${Jg}]::view-transition-old(root),html[${Jg}]::view-transition-new(root){animation:none;mix-blend-mode:normal}`, Zg = [
	0,
	45,
	90,
	135,
	180,
	225,
	270,
	315
].map((e) => {
	let t = e * Math.PI / 180, n = (e) => ({
		x: Number((12 + e * Math.cos(t)).toFixed(2)),
		y: Number((12 + e * Math.sin(t)).toFixed(2))
	});
	return {
		deg: e,
		from: n(7.5),
		to: n(10)
	};
}), Qg = [
	"opacity",
	"scale",
	"translate",
	"filter"
];
function $g(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = getComputedStyle(n), r = { offset: 0 };
		for (let t of Qg) r[t] = e.getPropertyValue(t);
		t.set(n, r);
		for (let e of n.getAnimations()) e.cancel();
	}
	return t;
}
function e_() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function t_() {
	if (document.getElementById(Yg)) return;
	let e = document.createElement("style");
	e.id = Yg, e.textContent = Xg, document.head.appendChild(e);
}
function n_(e, t) {
	let { part: n, index: r = "0" } = e.dataset, i = Number(r);
	switch (n) {
		case "ray": return {
			delay: t ? i * 18 : 140 + i * 22,
			duration: 260,
			easing: Gg
		};
		case "bite": return {
			delay: t ? 60 : 0,
			duration: 380,
			easing: Kg
		};
		case "disc": return {
			delay: t ? 40 : 0,
			duration: 380,
			easing: Gg
		};
		default: return {
			duration: 240,
			easing: Gg
		};
	}
}
function r_(e, t) {
	if (!e_()) for (let [n, r] of e) n.animate([r, {}], {
		...n_(n, t),
		fill: "backwards"
	});
}
var i_ = !1;
function a_(e, t) {
	let n = document;
	if (typeof n.startViewTransition != "function" || e_() || i_ || n.activeViewTransition) {
		t();
		return;
	}
	let r = e.getBoundingClientRect(), i = r.left + r.width / 2, a = r.top + r.height / 2, o = Math.hypot(Math.max(i, window.innerWidth - i), Math.max(a, window.innerHeight - a)), s = document.documentElement;
	t_(), s.setAttribute(Jg, ""), i_ = !0;
	let c;
	try {
		c = n.startViewTransition(() => (0, Ug.flushSync)(t));
	} catch {
		s.removeAttribute(Jg), i_ = !1, t();
		return;
	}
	c.ready.then(() => {
		s.animate({ clipPath: [`circle(0px at ${i}px ${a}px)`, `circle(${o}px at ${i}px ${a}px)`] }, {
			duration: 500,
			easing: qg,
			pseudoElement: "::view-transition-new(root)"
		});
	}).catch(() => {}), c.finished.catch(() => {}).finally(() => {
		s.removeAttribute(Jg), i_ = !1;
	});
}
function o_({ className: e, size: t = "default", showLabel: n = !0, theme: r, onThemeChange: i, reveal: a = !0, onClick: o, ...s }) {
	let c = `${(0, D.useId)()}-moon`, l = (0, D.useRef)(null), u = (0, D.useRef)(null), [d, f] = (0, D.useState)(null);
	(0, D.useEffect)(() => {
		let e = document.documentElement, t = () => f(e.classList.contains("dark") ? "dark" : "light");
		t();
		let n = new MutationObserver(t);
		return n.observe(e, {
			attributes: !0,
			attributeFilter: ["class"]
		}), () => n.disconnect();
	}, []);
	let p = d && (r ?? d), m = Wg[t], h = (e) => {
		if (o?.(e), e.defaultPrevented) return;
		let t = document.documentElement, n = (r ?? (t.classList.contains("dark") ? "dark" : "light")) === "dark" ? "light" : "dark", s = e.currentTarget, c = () => {
			let e = $g([...l.current?.querySelectorAll("[data-part]") ?? [], ...u.current?.querySelectorAll("[data-part]") ?? []]);
			t.classList.toggle("dark", n === "dark"), t.style.colorScheme = n, i?.(n), r_(e, n === "dark");
		};
		a ? a_(s, c) : c();
	};
	return /* @__PURE__ */ (0, J.jsxs)("button", {
		"aria-label": "Dark theme",
		"aria-pressed": p ? p === "dark" : void 0,
		className: $("group/switch relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center rounded-lg font-medium", "border border-zinc-200 bg-white text-zinc-900 shadow-xs", "dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100", "hover:border-zinc-300 hover:bg-zinc-50 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/70", "active:bg-zinc-100 dark:active:bg-zinc-800", "transition-[background-color,border-color] duration-150 ease-out", "outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-500 dark:focus-visible:ring-offset-zinc-950", "disabled:pointer-events-none disabled:opacity-50", m.button, !n && $(m.square, "px-0"), e),
		type: "button",
		...s,
		onClick: h,
		children: [/* @__PURE__ */ (0, J.jsxs)("svg", {
			"aria-hidden": "true",
			className: "pointer-events-none shrink-0 overflow-visible",
			fill: "none",
			height: m.icon,
			ref: l,
			viewBox: "0 0 24 24",
			width: m.icon,
			children: [
				/* @__PURE__ */ (0, J.jsxs)("mask", {
					id: c,
					children: [/* @__PURE__ */ (0, J.jsx)("rect", {
						fill: "white",
						height: "32",
						width: "32",
						x: "-4",
						y: "-4"
					}), /* @__PURE__ */ (0, J.jsx)("circle", {
						className: "translate-x-[10px] -translate-y-[10px] dark:translate-x-0 dark:translate-y-0",
						cx: "17",
						cy: "7",
						"data-part": "bite",
						fill: "black",
						r: "7.5"
					})]
				}),
				/* @__PURE__ */ (0, J.jsx)("g", {
					mask: `url(#${c})`,
					children: /* @__PURE__ */ (0, J.jsx)("circle", {
						className: "origin-[12px_12px] [transform-box:view-box] dark:scale-[1.8]",
						cx: "12",
						cy: "12",
						"data-part": "disc",
						fill: "currentColor",
						r: "4.75"
					})
				}),
				/* @__PURE__ */ (0, J.jsx)("g", {
					stroke: "currentColor",
					strokeLinecap: "round",
					strokeWidth: "2",
					children: Zg.map((e, t) => /* @__PURE__ */ (0, J.jsx)("line", {
						className: "origin-[12px_12px] [transform-box:view-box] dark:scale-50 dark:opacity-0",
						"data-index": t,
						"data-part": "ray",
						x1: e.from.x,
						x2: e.to.x,
						y1: e.from.y,
						y2: e.to.y
					}, e.deg))
				})
			]
		}), n && /* @__PURE__ */ (0, J.jsxs)("span", {
			"aria-hidden": "true",
			className: "grid leading-none",
			ref: u,
			children: [/* @__PURE__ */ (0, J.jsx)("span", {
				className: "col-start-1 row-start-1 dark:opacity-0 dark:blur-[3px]",
				"data-part": "label",
				children: "فاتح"
			}), /* @__PURE__ */ (0, J.jsx)("span", {
				className: "col-start-1 row-start-1 opacity-0 blur-[3px] dark:opacity-100 dark:blur-none",
				"data-part": "label",
				children: "داكن"
			})]
		})]
	});
}
// vendor/command-button.tsx
var s_ = /mac|iphone|ipad|ipod/i, c_ = /* @__PURE__ */ new Set([
	"mod",
	"ctrl",
	"alt",
	"shift"
]), l_ = (e) => {
	let t = e.toLowerCase().split("+").map((e) => e.trim()).filter(Boolean);
	return {
		modifiers: t.filter((e) => c_.has(e)),
		key: t.find((e) => !c_.has(e)) ?? "k"
	};
}, u_ = {
	mod: "⌘",
	ctrl: "⌃",
	alt: "⌥",
	shift: "⇧"
}, d_ = {
	mod: "Ctrl",
	ctrl: "Ctrl",
	alt: "Alt",
	shift: "Shift"
}, f_ = {
	mod: ["Meta", "Control"],
	ctrl: ["Control", "Control"],
	alt: ["Alt", "Alt"],
	shift: ["Shift", "Shift"]
}, p_ = (e) => e === "enter" ? "Enter" : e === "space" ? "Space" : e.length === 1 ? e.toUpperCase() : e, m_ = (e) => e === "enter" ? "↵" : e === "space" ? "Space" : e.length === 1 ? e.toUpperCase() : e, h_ = (e, t) => {
	let n = e.key.toLowerCase();
	return t === "space" ? e.code === "Space" : n === t || e.code === `Key${t.toUpperCase()}` || e.code === `Digit${t}`;
}, g_ = (e, t, n) => {
	switch (e) {
		case "mod": return n ? t.metaKey : t.ctrlKey;
		case "ctrl": return t.ctrlKey;
		case "alt": return t.altKey;
		case "shift": return t.shiftKey;
		default: return !1;
	}
}, __ = (e, { modifiers: t, key: n }, r) => {
	if (!h_(e, n)) return !1;
	let i = {
		meta: t.includes("mod") && r,
		ctrl: t.includes("ctrl") || t.includes("mod") && !r,
		alt: t.includes("alt"),
		shift: t.includes("shift")
	};
	return e.metaKey === i.meta && e.ctrlKey === i.ctrl && e.altKey === i.alt && e.shiftKey === i.shift;
}, v_ = (e) => e instanceof HTMLElement && (e.isContentEditable || e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT");
function y_({ label: e, pressed: t }) {
	return /* @__PURE__ */ (0, J.jsx)("kbd", {
		className: $("inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 font-medium font-sans text-[11px] leading-none", "border border-zinc-200 bg-white text-zinc-600", "dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-300", "shadow-[0_2px_0_0_var(--color-zinc-200)] dark:shadow-[0_2px_0_0_var(--color-zinc-950)]", "transition-[translate,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]", "group-active/command:translate-y-0.5 group-active/command:shadow-none group-active/command:duration-75", t && "translate-y-0.5 shadow-none duration-75"),
		"data-pressed": t || void 0,
		children: e
	});
}
function b_({ className: e, children: t = "Search", shortcut: n = "mod+k", global: r = !0, ...i }) {
	let a = (0, D.useRef)(null), [o, s] = (0, D.useState)(!0), [c, l] = (0, D.useState)(!1), [u, d] = (0, D.useState)({
		modifiers: [],
		key: !1
	}), f = l_(n), p = (0, D.useRef)(f);
	p.current = f, (0, D.useEffect)(() => {
		let e = navigator.userAgentData?.platform ?? navigator.platform;
		s(s_.test(e)), l(!0);
	}, []), (0, D.useEffect)(() => {
		if (!r) return;
		let e = (e, t) => {
			let { modifiers: n, key: r } = p.current, i = {
				modifiers: n.filter((t) => g_(t, e, o)),
				key: t && h_(e, r)
			};
			d((e) => e.key === i.key && e.modifiers.join() === i.modifiers.join() ? e : i);
		}, t = (t) => {
			if (t.defaultPrevented || v_(t.target) || document.querySelector("#modal-root:not(.hidden), dialog[open]")) return;
			let n = p.current;
			e(t, !0), !t.repeat && __(t, n, o) && !a.current?.disabled && (t.preventDefault(), a.current?.click());
		}, n = (t) => e(t, !1), i = () => d((e) => e.key || e.modifiers.length > 0 ? {
			modifiers: [],
			key: !1
		} : e);
		return window.addEventListener("keydown", t), window.addEventListener("keyup", n), window.addEventListener("blur", i), () => {
			window.removeEventListener("keydown", t), window.removeEventListener("keyup", n), window.removeEventListener("blur", i);
		};
	}, [r, o]);
	let m = o ? u_ : d_, h = [...f.modifiers.map((e) => f_[e][+!o]), p_(f.key)].join("+");
	return /* @__PURE__ */ (0, J.jsxs)("button", {
		"aria-keyshortcuts": h,
		className: $("group/command inline-flex h-10 cursor-pointer items-center gap-3 rounded-xl py-1 pr-2 pl-3.5 font-medium text-sm", "border border-zinc-200 bg-white text-zinc-700", "dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200", "transition-[background-color,border-color] duration-150 ease-out", "hover:border-zinc-300 hover:bg-zinc-50 dark:hover:border-white/15 dark:hover:bg-zinc-800/70", "active:bg-zinc-100 dark:active:bg-zinc-800", "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-zinc-400/50 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950", "disabled:pointer-events-none disabled:opacity-50", e),
		ref: a,
		type: "button",
		...i,
		children: [t, /* @__PURE__ */ (0, J.jsxs)("span", {
			"aria-hidden": "true",
			dir: "ltr",
			className: $("flex items-center gap-1 pb-0.5 transition-opacity duration-150 ease-out", !c && "opacity-0"),
			children: [f.modifiers.map((e) => /* @__PURE__ */ (0, J.jsx)(y_, {
				label: m[e],
				pressed: u.modifiers.includes(e)
			}, e)), /* @__PURE__ */ (0, J.jsx)(y_, {
				label: m_(f.key),
				pressed: u.key
			})]
		})]
	});
}
// vendor/gradient-button.tsx
var x_ = {
	emerald: {
		ring: "focus-visible:ring-emerald-500/60 dark:focus-visible:ring-[#87F6B7]/50",
		border: "from-emerald-400 via-emerald-300 to-emerald-200 dark:from-[#336C4F] dark:via-[#0C1F21] dark:to-[#0D6437]",
		surface: "dark:bg-[#0C1F21]",
		base: "from-emerald-50 via-emerald-50/80 to-emerald-50/90",
		overlay: "from-emerald-300/30 via-emerald-200/20 to-emerald-400/20 dark:from-[#347B52]/40 dark:via-[#0C1F21] dark:to-[#0D6437]/30",
		accent: "from-emerald-400/20 via-emerald-300/10 to-emerald-200/30 dark:from-[#87F6B7]/10 dark:via-[#0C1F21] dark:to-[#17362A]/50",
		glow: "shadow-[inset_0_0_10px_rgba(52,211,153,0.2)] dark:shadow-[inset_0_0_10px_rgba(135,246,183,0.1)]",
		text: "from-emerald-700 to-emerald-800 dark:from-[#8AEECA] dark:to-[#73F8A8] dark:drop-shadow-[0_0_12px_rgba(135,246,183,0.4)]",
		icon: "text-emerald-600 dark:text-[#73F8A8]",
		hover: "from-emerald-300/30 via-emerald-200/20 to-emerald-300/30 dark:from-[#17362A]/20 dark:via-[#87F6B7]/10 dark:to-[#17362A]/20"
	},
	purple: {
		ring: "focus-visible:ring-purple-500/60 dark:focus-visible:ring-[#D6BCFA]/50",
		border: "from-purple-400 via-purple-300 to-purple-200 dark:from-[#6B46C1] dark:via-[#150D21] dark:to-[#553C9A]",
		surface: "dark:bg-[#150D21]",
		base: "from-purple-50 via-purple-50/80 to-purple-50/90",
		overlay: "from-purple-300/30 via-purple-200/20 to-purple-400/20 dark:from-[#7E22CE]/40 dark:via-[#150D21] dark:to-[#6B46C1]/30",
		accent: "from-purple-400/20 via-purple-300/10 to-purple-200/30 dark:from-[#E9D8FD]/10 dark:via-[#150D21] dark:to-[#44337A]/50",
		glow: "shadow-[inset_0_0_10px_rgba(159,122,234,0.2)] dark:shadow-[inset_0_0_10px_rgba(159,122,234,0.1)]",
		text: "from-purple-700 to-purple-800 dark:from-[#E9D8FD] dark:to-[#D6BCFA] dark:drop-shadow-[0_0_12px_rgba(159,122,234,0.4)]",
		icon: "text-purple-600 dark:text-[#D6BCFA]",
		hover: "from-purple-300/30 via-purple-200/20 to-purple-300/30 dark:from-[#44337A]/20 dark:via-[#B794F4]/10 dark:to-[#44337A]/20"
	},
	orange: {
		ring: "focus-visible:ring-orange-500/60 dark:focus-visible:ring-[#FBD38D]/50",
		border: "from-orange-400 via-orange-300 to-orange-200 dark:from-[#C05621] dark:via-[#1F120A] dark:to-[#9C4221]",
		surface: "dark:bg-[#1F120A]",
		base: "from-orange-50 via-orange-50/80 to-orange-50/90",
		overlay: "from-orange-300/30 via-orange-200/20 to-orange-400/20 dark:from-[#DD6B20]/40 dark:via-[#1F120A] dark:to-[#C05621]/30",
		accent: "from-orange-400/20 via-orange-300/10 to-orange-200/30 dark:from-[#FED7AA]/10 dark:via-[#1F120A] dark:to-[#7B341E]/50",
		glow: "shadow-[inset_0_0_10px_rgba(237,137,54,0.2)] dark:shadow-[inset_0_0_10px_rgba(237,137,54,0.1)]",
		text: "from-orange-700 to-orange-800 dark:from-[#FED7AA] dark:to-[#FBD38D] dark:drop-shadow-[0_0_12px_rgba(237,137,54,0.4)]",
		icon: "text-orange-600 dark:text-[#FBD38D]",
		hover: "from-orange-300/30 via-orange-200/20 to-orange-300/30 dark:from-[#7B341E]/20 dark:via-[#ED8936]/10 dark:to-[#7B341E]/20"
	}
}, S_ = "pointer-events-none absolute inset-0";
function C_(e) {
	return typeof e == "string" || typeof e == "number" || Array.isArray(e) && e.every(C_);
}
function w_({ children: e, label: t = "Welcome", icon: n, className: r, variant: i = "emerald", ...a }) {
	let o = x_[i], s = e ?? t;
	return /* @__PURE__ */ (0, J.jsxs)("button", {
		className: $("group relative h-12 overflow-hidden rounded-lg border-2 border-transparent bg-linear-to-b bg-origin-border px-3.5", o.border, "hover:bg-transparent dark:hover:bg-transparent", "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]", "motion-reduce:transition-none motion-reduce:active:scale-100", o.ring, r),
		type: "button",
		...a,
		children: [
			/* @__PURE__ */ (0, J.jsx)("span", {
				"aria-hidden": "true",
				className: $(S_, "bg-white", o.surface)
			}),
			/* @__PURE__ */ (0, J.jsx)("span", {
				"aria-hidden": "true",
				className: $(S_, "bg-linear-to-r opacity-90 dark:hidden", o.base)
			}),
			/* @__PURE__ */ (0, J.jsx)("span", {
				"aria-hidden": "true",
				className: $(S_, "bg-linear-to-b opacity-80", o.overlay)
			}),
			/* @__PURE__ */ (0, J.jsx)("span", {
				"aria-hidden": "true",
				className: $(S_, "bg-linear-to-br", o.accent)
			}),
			/* @__PURE__ */ (0, J.jsx)("span", {
				"aria-hidden": "true",
				className: $(S_, o.glow)
			}),
			/* @__PURE__ */ (0, J.jsx)("span", {
				"aria-hidden": "true",
				className: $(S_, "bg-linear-to-r opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 motion-reduce:transition-none", o.hover)
			}),
			/* @__PURE__ */ (0, J.jsxs)("span", {
				className: "relative flex items-center justify-center gap-2",
				children: [n ? /* @__PURE__ */ (0, J.jsx)("span", {
					"aria-hidden": "true",
					className: $("flex shrink-0 items-center", o.icon),
					children: n
				}) : null, C_(s) ? /* @__PURE__ */ (0, J.jsx)("span", {
					className: $("bg-linear-to-b bg-clip-text font-light text-lg text-transparent tracking-tighter", o.text),
					children: s
				}) : /* @__PURE__ */ (0, J.jsx)("span", {
					className: $("flex items-center gap-2 font-light text-lg tracking-tighter", o.icon),
					children: s
				})]
			})
		]
	});
}
// vendor/loader.tsx
var T_ = {
	sm: {
		container: "size-20",
		titleClass: "text-sm font-medium",
		subtitleClass: "text-xs",
		spacing: "space-y-2",
		maxWidth: "max-w-48"
	},
	md: {
		container: "size-32",
		titleClass: "text-base font-medium",
		subtitleClass: "text-sm",
		spacing: "space-y-3",
		maxWidth: "max-w-56"
	},
	lg: {
		container: "size-40",
		titleClass: "text-lg font-semibold",
		subtitleClass: "text-base",
		spacing: "space-y-4",
		maxWidth: "max-w-64"
	}
}, E_ = (e) => `radial-gradient(circle at 50% 50%, ${e})`, D_ = [
	{
		id: "outer",
		style: {
			background: "conic-gradient(from 0deg, transparent 0deg, currentColor 90deg, transparent 180deg)",
			mask: E_("transparent 35%, black 37%, black 39%, transparent 41%"),
			WebkitMask: E_("transparent 35%, black 37%, black 39%, transparent 41%"),
			opacity: .8,
			animationDuration: "3s"
		}
	},
	{
		id: "primary",
		style: {
			background: "conic-gradient(from 0deg, transparent 0deg, currentColor 120deg, color-mix(in srgb, currentColor 50%, transparent) 240deg, transparent 360deg)",
			mask: E_("transparent 42%, black 44%, black 48%, transparent 50%"),
			WebkitMask: E_("transparent 42%, black 44%, black 48%, transparent 50%"),
			opacity: .9,
			animationDuration: "1.2s"
		}
	},
	{
		id: "counter",
		style: {
			background: "conic-gradient(from 180deg, transparent 0deg, color-mix(in srgb, currentColor 60%, transparent) 45deg, transparent 90deg)",
			mask: E_("transparent 52%, black 54%, black 56%, transparent 58%"),
			WebkitMask: E_("transparent 52%, black 54%, black 56%, transparent 58%"),
			opacity: .35,
			animationDuration: "4s",
			animationDirection: "reverse"
		}
	},
	{
		id: "accent",
		style: {
			background: "conic-gradient(from 270deg, transparent 0deg, color-mix(in srgb, currentColor 40%, transparent) 20deg, transparent 40deg)",
			mask: E_("transparent 61%, black 62%, black 63%, transparent 64%"),
			WebkitMask: E_("transparent 61%, black 62%, black 63%, transparent 64%"),
			opacity: .5,
			animationDuration: "3.5s"
		}
	}
];
function O_({ title: e = "Configuring your account...", subtitle: t = "Please wait while we prepare everything for you", size: n = "md", className: r, ...i }) {
	let a = T_[n];
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: $("flex flex-col items-center justify-center gap-8 p-8", r),
		...i,
		children: [/* @__PURE__ */ (0, J.jsx)("div", {
			"aria-hidden": "true",
			className: $("relative text-black dark:text-white", a.container),
			children: D_.map((e) => /* @__PURE__ */ (0, J.jsx)("div", {
				className: "absolute inset-0 rounded-full motion-safe:animate-spin",
				style: e.style
			}, e.id))
		}), /* @__PURE__ */ (0, J.jsxs)("output", {
			"aria-live": "polite",
			className: $("block text-center starting:opacity-0 transition-opacity duration-200 ease-out", a.spacing, a.maxWidth),
			children: [/* @__PURE__ */ (0, J.jsx)("span", {
				className: $(a.titleClass, "block text-black/90 leading-[1.15] tracking-[-0.02em] antialiased dark:text-white/90"),
				children: e
			}), t && /* @__PURE__ */ (0, J.jsx)("span", {
				className: $(a.subtitleClass, "block font-normal text-black/60 leading-[1.45] tracking-[-0.01em] antialiased dark:text-white/60"),
				children: t
			})]
		})]
	});
}
// vendor/scroll-index.tsx
function k_(e, t, n) {
	e.forEach((e, r) => {
		if (!e) return;
		let i = "ahead";
		r === t ? i = "current" : r < t && (i = "passed"), e.dataset.state = i, e.tabIndex = n || r === Math.max(t, 0) ? 0 : -1, r === t ? e.setAttribute("aria-current", "location") : e.removeAttribute("aria-current");
	});
}
var A_ = 280, j_ = 16, M_ = 1.6, N_ = 18, P_ = 900;
function F_(e) {
	return e < .5 ? 8 * e ** 4 : 1 - (-2 * e + 2) ** 4 / 2;
}
function I_({ children: e, selector: t = "h2, h3", scroller: n = "self", className: r, externalContentId: i }) {
	let a = (0, D.useRef)(null), o = (0, D.useRef)(null), s = (0, D.useRef)(null), c = (0, D.useRef)(null), l = (0, D.useRef)(null), u = (0, D.useRef)([]), [d, f] = (0, D.useState)([]), p = (0, D.useRef)({
		jump: () => void 0,
		show: () => void 0
	});
	(0, D.useEffect)(() => {
		let e = i ? document.getElementById(i) : o.current, r = a.current ?? e, d = s.current, m = c.current, h = l.current;
		if (!(r && e && d && m && h)) return;
		let g = n === "window" || !!i, _ = i ? 86 : j_, v = window.matchMedia("(prefers-reduced-motion: reduce)").matches, y = [], b = 0, x = 1, S = -1, C = A_, w = 0, T = 0, E = 0, D = !1, O = null, k = null, A = [], j = () => g ? window.scrollY : r.scrollTop, ee = (e) => {
			g ? window.scrollTo(0, e) : r.scrollTop = e;
		}, te = () => {
			let n = j();
			if (g) {
				let t = e.getBoundingClientRect().top + n;
				b = i ? 0 : Math.max(t - _, 0);
				let r = i ? document.documentElement.scrollHeight : t + e.offsetHeight;
				x = Math.max(r - window.innerHeight, b + 1);
			} else b = 0, x = Math.max(r.scrollHeight - r.clientHeight, 1);
			let a = g ? 0 : r.getBoundingClientRect().top - n;
			y = Array.from(e.querySelectorAll(t)).map((e) => {
				let t = Math.min(Math.max(e.getBoundingClientRect().top + n - a - _, b), x);
				return {
					el: e,
					text: e.textContent?.trim() ?? "",
					level: Number(e.tagName.slice(1)) || 2,
					at: t,
					pos: (t - b) / (x - b)
				};
			}), C = d.clientHeight || A_, f(y.map(({ text: e, level: t, pos: n }) => ({
				text: e,
				level: t,
				pos: n
			})));
		}, ne = () => Math.min(Math.max((j() - b) / (x - b), 0), 1), M = (e) => {
			let t = -1, n = 1e400;
			return y.forEach((r, i) => {
				let a = Math.abs(r.pos * C - e);
				a < n && (n = a, t = i);
			}), {
				index: t,
				distance: n
			};
		}, N = (e, t) => {
			let n = y[e];
			n ? (h.textContent !== n.text && (h.textContent = n.text), h.style.transform = `translate3d(0, ${(n.pos * C).toFixed(1)}px, 0) translateY(-50%)`, h.style.opacity = t ? "1" : "0") : h.style.opacity = "0";
		}, re = () => {
			let e = j() + 1, t = -1;
			for (let n = 0; n < y.length; n++) y[n].at <= e && (t = n);
			return t;
		}, ie = () => {
			w = 0, m.style.transform = `translate3d(0, ${(ne() * C).toFixed(1)}px, 0)`;
			let e = i ? y.findIndex(({ el: e }) => e === document.activeElement) : -1, t = e >= 0 ? e : re();
			t !== S && (S = t, k_(u.current, S, !!i), !i && D && O === null && !k && S >= 0 && (N(S, !0), window.clearTimeout(E), E = window.setTimeout(() => {
				O === null && !k && (h.style.opacity = "0");
			}, P_)));
			let n = !1;
			u.current.forEach((e, t) => {
				if (!e) return;
				let r = (y[t]?.pos ?? 0) * C, i = O === null || v ? 1 : 1 + M_ * Math.exp(-((O - r) ** 2) / 1352), a = (A[t] ?? 1) + (i - (A[t] ?? 1)) * .35;
				A[t] = Math.abs(a - i) < .005 ? i : a, n ||= A[t] !== i, e.style.setProperty("--swell", A[t].toFixed(3));
			}), D = !0, n && ae();
		};
		function ae() {
			w ||= requestAnimationFrame(ie);
		}
		let oe = () => {
			cancelAnimationFrame(T), T = 0;
		}, se = (e) => {
			oe();
			let t = j(), n = Math.min(Math.max(e, 0), g ? 1e9 : x);
			if (v || Math.abs(n - t) < 2) {
				ee(n);
				return;
			}
			let r = Math.min(Math.max(260 + Math.abs(n - t) * .12, 300), 650), i = performance.now(), a = (e) => {
				let o = Math.min((e - i) / r, 1);
				ee(t + (n - t) * F_(o)), T = o < 1 ? requestAnimationFrame(a) : 0;
			};
			T = requestAnimationFrame(a);
		};
		p.current = {
			jump: (e) => {
				let t = y[e];
				t && (i && t.el.focus({ preventScroll: !0 }), se(t.at), ae());
			},
			show: (e) => {
				O = (y[e]?.pos ?? 0) * C, N(e, !0), ae();
			}
		};
		let ce = (e) => Math.min(Math.max(e.clientY - d.getBoundingClientRect().top, 0), C), le = (e) => ee(b + e / C * (x - b)), ue = (e) => {
			if (k || e.button !== 0) return;
			e.preventDefault(), d.setPointerCapture(e.pointerId), oe();
			let t = ce(e);
			k = {
				id: e.pointerId,
				moved: !1,
				y: t,
				t: e.timeStamp,
				v: 0
			}, O = t, d.dataset.dragging = "", N(M(t).index, !0), ae();
		}, de = (e) => {
			let t = ce(e);
			if (k && e.pointerId === k.id) {
				let n = Math.max(e.timeStamp - k.t, 1);
				k.v = k.v * .4 + (t - k.y) / n * .6, k.moved ||= Math.abs(t - k.y) > 3, k.y = t, k.t = e.timeStamp, k.moved && le(t);
			} else if (e.pointerType !== "mouse") return;
			O = t, N(M(t).index, !0), ae();
		}, fe = (e) => {
			if (!k || e.pointerId !== k.id) return;
			let { moved: t, y: n, v: r } = k;
			k = null, delete d.dataset.dragging, e.pointerType !== "mouse" && (O = null, N(-1, !1));
			let i = t ? n + r * 120 : n, a = M(i);
			a.index >= 0 && (!t || a.distance < N_) && p.current.jump(a.index), ae();
		}, pe = () => {
			k || (O = null, N(-1, !1), ae());
		}, me = g ? window : r, he = () => ae(), ge = () => oe();
		te(), ie();
		let P = new ResizeObserver(() => {
			te(), ae();
		});
		return P.observe(e), P.observe(r), me.addEventListener("scroll", he, { passive: !0 }), me.addEventListener("wheel", ge, { passive: !0 }), me.addEventListener("touchstart", ge, { passive: !0 }), i || (d.addEventListener("pointerdown", ue), d.addEventListener("pointermove", de), d.addEventListener("pointerup", fe), d.addEventListener("pointercancel", fe), d.addEventListener("pointerleave", pe)), () => {
			cancelAnimationFrame(w), oe(), window.clearTimeout(E), P.disconnect(), me.removeEventListener("scroll", he), me.removeEventListener("wheel", ge), me.removeEventListener("touchstart", ge), d.removeEventListener("pointerdown", ue), d.removeEventListener("pointermove", de), d.removeEventListener("pointerup", fe), d.removeEventListener("pointercancel", fe), d.removeEventListener("pointerleave", pe);
		};
	}, [
		t,
		n,
		i
	]);
	let m = (e, t) => {
		if (t.key !== "ArrowDown" && t.key !== "ArrowUp") return;
		t.preventDefault();
		let n = Math.min(Math.max(e + (t.key === "ArrowDown" ? 1 : -1), 0), d.length - 1);
		u.current[n]?.focus();
	}, h = n === "self";
	return i ? /* @__PURE__ */ (0, J.jsxs)("nav", {
		"aria-label": "أقسام الطلب",
		className: $("order-section-index", r),
		ref: s,
		children: [
			d.map((e, t) => /* @__PURE__ */ (0, J.jsxs)("button", {
				onClick: () => p.current.jump(t),
				ref: (e) => {
					u.current[t] = e;
				},
				type: "button",
				children: [/* @__PURE__ */ (0, J.jsx)("span", { "aria-hidden": "true" }), e.text]
			}, e.text)),
			/* @__PURE__ */ (0, J.jsx)("span", {
				"aria-hidden": "true",
				className: "sr-only",
				ref: c
			}),
			/* @__PURE__ */ (0, J.jsx)("span", {
				"aria-hidden": "true",
				className: "sr-only",
				ref: l
			})
		]
	}) : /* @__PURE__ */ (0, J.jsxs)("div", {
		className: $("relative w-full", h && "h-[520px] overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950", !h && "grid grid-cols-[minmax(0,1fr)_3rem] gap-6", r),
		children: [/* @__PURE__ */ (0, J.jsx)("div", {
			className: $(h && "h-full overflow-y-auto overscroll-contain outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-inset"),
			ref: a,
			...h && {
				"aria-label": "Article",
				role: "region",
				tabIndex: 0
			},
			children: /* @__PURE__ */ (0, J.jsx)("div", {
				className: $(h && "py-8 pr-16 pl-6 sm:pl-10"),
				ref: o,
				children: e
			})
		}), /* @__PURE__ */ (0, J.jsx)("nav", {
			"aria-label": "Sections",
			className: $("z-10 flex w-12 justify-end", h ? "absolute top-1/2 right-3 -translate-y-1/2" : "sticky top-[calc(50vh-140px)] h-fit self-start"),
			children: /* @__PURE__ */ (0, J.jsxs)("div", {
				className: "relative w-full cursor-pointer touch-none select-none data-[dragging]:cursor-grabbing",
				ref: s,
				style: { height: A_ },
				children: [
					d.map((e, t) => /* @__PURE__ */ (0, J.jsx)("button", {
						"aria-label": e.text,
						className: $("absolute right-0 h-4 -translate-y-1/2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-400", e.level <= 2 ? "w-3.5" : "w-2"),
						"data-state": "ahead",
						onBlur: () => l.current?.style.setProperty("opacity", "0"),
						onClick: (e) => {
							e.detail === 0 && p.current.jump(t);
						},
						onFocus: () => p.current.show(t),
						onKeyDown: (e) => m(t, e),
						ref: (e) => {
							u.current[t] = e;
						},
						style: { top: `${(e.pos * 100).toFixed(3)}%` },
						tabIndex: t === 0 ? 0 : -1,
						type: "button",
						children: /* @__PURE__ */ (0, J.jsx)("span", { className: "absolute top-1/2 right-0 h-[1.5px] w-full origin-right -translate-y-1/2 scale-x-[var(--swell,1)] rounded-full bg-zinc-300 in-data-[state=current]:bg-blue-500 in-data-[state=passed]:bg-zinc-900 transition-colors duration-200 ease-out dark:bg-zinc-700 dark:in-data-[state=current]:bg-blue-400 dark:in-data-[state=passed]:bg-zinc-100" })
					}, `${t}-${e.text}`)),
					/* @__PURE__ */ (0, J.jsx)("span", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute top-0 right-0 h-[2px] w-6 -translate-y-1/2 rounded-full bg-zinc-900 will-change-transform dark:bg-zinc-100",
						ref: c
					}),
					/* @__PURE__ */ (0, J.jsx)("span", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute top-0 right-9 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 py-1 font-medium text-xs text-zinc-700 opacity-0 shadow-sm transition-[opacity,transform] duration-150 ease-out dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200",
						ref: l
					})
				]
			})
		})]
	});
}
// vendor/smooth-tab.tsx
var L_ = .35, R_ = .11, z_ = 6, B_ = 100, V_ = .35, H_ = {
	type: "spring",
	stiffness: 420,
	damping: 38
}, U_ = [
	.23,
	1,
	.32,
	1
], W_ = (e, t, n) => e + (t - e) * n, G_ = (e, t, n) => Math.min(Math.max(e, t), n);
function K_(e, t) {
	let n = e.length - 1;
	if (n < 0) return null;
	let r = G_(t, 0, n), i = Math.min(Math.floor(r), Math.max(n - 1, 0)), a = e[i], o = e[Math.min(i + 1, n)], s = r - i, c = W_(a.left, o.left, s), l = W_(a.width, o.width, s), u = t < 0 ? -t : t - n;
	if (u > 0) {
		let e = l * Math.min(u, .5) * .4;
		l -= e, t > n && (c += e);
	}
	return {
		left: c,
		width: l,
		top: a.top,
		height: a.height
	};
}
function q_(e, t) {
	return e < 0 ? e * L_ : e > t ? t + (e - t) * L_ : e;
}
function J_({ items: e, defaultTabId: t, value: n, onChange: r, className: i, activeColor: a = "bg-zinc-900 dark:bg-zinc-100", activeTextColor: o = "text-white dark:text-zinc-900", label: s = "Sections", externalPanelId: c, direction: l = "ltr" }) {
	let u = e.length, d = l === "rtl" ? -1 : 1, f = (t) => Math.max(e.findIndex((e) => e.id === t), 0), [p, m] = (0, D.useState)(() => f(t)), h = n === void 0 ? G_(p, 0, Math.max(u - 1, 0)) : f(n), [g] = (0, D.useState)(h), _ = sp(h), v = (0, D.useId)(), y = (0, D.useRef)(null), b = (0, D.useRef)(null), x = (0, D.useRef)(null), S = (0, D.useRef)([]), C = (0, D.useRef)([]), w = (0, D.useRef)([]), T = (0, D.useRef)({
		width: 0,
		height: 0
	}), E = (0, D.useRef)(null), O = (0, D.useRef)(h), k = (0, D.useRef)(null), A = (0, D.useRef)(!1), j = (0, D.useRef)(!1), ee = (0, D.useRef)({
		count: u,
		items: e,
		selected: h,
		onChange: r
	});
	ee.current = {
		count: u,
		items: e,
		selected: h,
		onChange: r
	};
	let te = (0, D.useCallback)((e) => {
		let t = x.current;
		t && (t.style.transform = `translate3d(${-e * 100 * d / u}%, 0, 0)`), C.current.forEach((t, n) => {
			if (t) {
				let r = Math.min(Math.abs(e - n), 1);
				t.style.opacity = String(1 - r * .65);
			}
		});
		let n = b.current, r = K_(w.current, e);
		if (n && r) {
			let e = T.current.width - r.left - r.width, t = T.current.height - r.top - r.height;
			n.style.clipPath = `inset(${r.top}px ${e}px ${t}px ${r.left}px round ${r.height / 2}px)`;
		}
	}, [u, d]);
	(0, D.useLayoutEffect)(() => {
		let e = y.current;
		if (!e) return;
		let t = !0, n = () => {
			if (!t) return;
			let n = e.getBoundingClientRect(), r = n.width / (e.offsetWidth || 1), i = Math.abs(r - 1) < .01 ? 1 : r;
			T.current = {
				width: n.width / i,
				height: n.height / i
			}, w.current = S.current.slice(0, u).map((e) => {
				let t = e?.getBoundingClientRect();
				return t ? {
					left: (t.left - n.left) / i,
					width: t.width / i,
					top: (t.top - n.top) / i,
					height: t.height / i
				} : {
					left: 0,
					width: 0,
					top: 0,
					height: 0
				};
			}), te(_.get());
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), document.fonts.ready.then(n).catch(() => void 0), () => {
			t = !1, r.disconnect();
		};
	}, [
		u,
		te,
		_
	]), (0, D.useEffect)(() => {
		let e = _.on("change", te), t = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => {
			j.current = t.matches;
		};
		return n(), t.addEventListener("change", n), () => {
			e(), t.removeEventListener("change", n), E.current?.stop();
		};
	}, [te, _]);
	let ne = (0, D.useCallback)((e, t = {}) => {
		O.current = e, E.current?.stop(), E.current = null, t.instant ? _.jump(e) : E.current = j.current ? Hp(_, e, {
			duration: .15,
			ease: U_
		}) : Hp(_, e, {
			...H_,
			velocity: t.velocity ?? 0
		});
	}, [_]), M = (0, D.useCallback)((e, t) => {
		let { count: n, items: r, selected: i } = ee.current, a = G_(e, 0, n - 1);
		ne(a, t), a !== i && (m(a), ee.current.onChange?.(r[a].id));
	}, [ne]);
	(0, D.useEffect)(() => {
		h !== O.current && !k.current && ne(h);
	}, [h, ne]);
	let N = (e, t) => {
		let n = {
			ArrowRight: (t + d + u) % u,
			ArrowLeft: (t - d + u) % u,
			Home: 0,
			End: u - 1
		}[e.key];
		n !== void 0 && (e.preventDefault(), S.current[n]?.focus(), M(n, { instant: e.repeat }));
	}, re = (e) => {
		u < 2 || e.pointerType === "mouse" && e.button !== 0 || (k.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			startProgress: _.get(),
			axis: null,
			width: e.currentTarget.clientWidth || 1,
			samples: [{
				x: e.clientX,
				t: e.timeStamp
			}]
		});
	}, ie = (e, t) => {
		let n = t.clientX - e.startX, r = t.clientY - e.startY;
		Math.max(Math.abs(n), Math.abs(r)) < z_ || (e.axis = Math.abs(n) > Math.abs(r) ? "x" : "y", e.axis === "x" && (E.current?.stop(), e.startProgress = _.get(), e.startX = t.clientX, e.samples = [{
			x: t.clientX,
			t: t.timeStamp
		}], t.currentTarget.setPointerCapture(t.pointerId), t.currentTarget.dataset.dragging = ""));
	}, ae = (e) => {
		let t = k.current;
		if (!t || t.pointerId !== e.pointerId || (t.axis === null && ie(t, e), t.axis !== "x")) return;
		for (t.samples.push({
			x: e.clientX,
			t: e.timeStamp
		}); t.samples.length > 2 && e.timeStamp - t.samples[0].t > B_;) t.samples.shift();
		let n = t.startProgress - d * (e.clientX - t.startX) / t.width;
		_.set(q_(n, u - 1));
	}, oe = (e, t) => {
		let n = k.current;
		if (!n || n.pointerId !== e.pointerId || (k.current = null, delete e.currentTarget.dataset.dragging, n.axis !== "x")) return;
		t || (A.current = !0, window.setTimeout(() => {
			A.current = !1;
		}, 0));
		let r = n.samples[0], i = d * (e.clientX - r.x) / Math.max(e.timeStamp - r.t, 1), a = _.get(), o = Math.round(a);
		!t && Math.abs(i) > R_ && (o = i < 0 ? Math.floor(a) + 1 : Math.ceil(a) - 1), M(o, { velocity: -i * 1e3 / n.width });
	}, se = (e) => `${v}-tab-${e}`, ce = (e) => `${v}-panel-${e}`;
	return (0, D.useLayoutEffect)(() => {
		c && document.getElementById(c)?.setAttribute("aria-labelledby", `${v}-tab-${h}`);
	}, [
		c,
		v,
		h
	]), /* @__PURE__ */ (0, J.jsxs)("div", {
		className: $("flex w-full max-w-md flex-col gap-3", i),
		dir: l,
		children: [/* @__PURE__ */ (0, J.jsx)("div", {
			className: "flex justify-center",
			children: /* @__PURE__ */ (0, J.jsxs)("div", {
				"aria-label": s,
				className: "relative inline-flex max-w-full touch-pan-y rounded-full bg-zinc-100 p-1 dark:bg-zinc-900",
				onClickCapture: c ? (e) => {
					A.current && (e.preventDefault(), e.stopPropagation());
				} : void 0,
				onPointerDown: c ? re : void 0,
				onPointerMove: c ? ae : void 0,
				onPointerCancel: c ? (e) => oe(e, !0) : void 0,
				onPointerUp: c ? (e) => oe(e, !1) : void 0,
				onLostPointerCapture: c ? (e) => oe(e, !0) : void 0,
				ref: y,
				role: "tablist",
				children: [e.map((e, t) => {
					let n = e.icon, r = t === h;
					return /* @__PURE__ */ (0, J.jsxs)("button", {
						"aria-controls": c || ce(t),
						"aria-selected": r,
						className: $("relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium text-sm", "text-zinc-500 transition-colors duration-150 ease-out hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100", "outline-none focus-visible:outline-2 focus-visible:outline-zinc-400 focus-visible:outline-offset-2"),
						id: se(t),
						onClick: () => M(t),
						onKeyDown: (e) => N(e, t),
						ref: (e) => {
							S.current[t] = e;
						},
						role: "tab",
						tabIndex: r ? 0 : -1,
						type: "button",
						children: [n && /* @__PURE__ */ (0, J.jsx)(n, {
							"aria-hidden": "true",
							className: "size-4"
						}), /* @__PURE__ */ (0, J.jsx)("span", {
							className: "whitespace-nowrap",
							children: e.title
						})]
					}, e.id);
				}), /* @__PURE__ */ (0, J.jsx)("div", {
					"aria-hidden": "true",
					className: $("pointer-events-none absolute inset-0 flex p-1", a),
					ref: b,
					style: { clipPath: "inset(0 100% 0 0)" },
					children: e.map((e) => {
						let t = e.icon;
						return /* @__PURE__ */ (0, J.jsxs)("span", {
							className: $("flex shrink-0 items-center gap-1.5 px-3.5 py-1.5 font-medium text-sm", o),
							children: [t && /* @__PURE__ */ (0, J.jsx)(t, { className: "size-4" }), /* @__PURE__ */ (0, J.jsx)("span", {
								className: "whitespace-nowrap",
								children: e.title
							})]
						}, e.id);
					})
				})]
			})
		}), !c && /* @__PURE__ */ (0, J.jsx)("div", {
			className: "relative touch-pan-y select-none overflow-hidden rounded-2xl border border-zinc-200 bg-white data-dragging:cursor-grabbing dark:border-zinc-800 dark:bg-zinc-950",
			onClickCapture: (e) => {
				A.current && (A.current = !1, e.preventDefault(), e.stopPropagation());
			},
			onLostPointerCapture: (e) => oe(e, !1),
			onPointerCancel: (e) => oe(e, !0),
			onPointerDown: re,
			onPointerMove: ae,
			onPointerUp: (e) => oe(e, !1),
			children: /* @__PURE__ */ (0, J.jsx)("div", {
				className: "flex will-change-transform",
				ref: x,
				style: {
					width: `${u * 100}%`,
					transform: `translate3d(${-g * 100 * d / u}%, 0, 0)`
				},
				children: e.map((e, t) => /* @__PURE__ */ (0, J.jsx)("div", {
					"aria-labelledby": se(t),
					className: "min-h-[220px] p-5 outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-inset",
					id: ce(t),
					inert: t !== h,
					ref: (e) => {
						C.current[t] = e;
					},
					role: "tabpanel",
					style: {
						width: `${100 / u}%`,
						opacity: t === g ? 1 : V_
					},
					tabIndex: t === h ? 0 : -1,
					children: e.content
				}, e.id))
			})
		})]
	});
}
// workspace-actions.tsx
function Y_(e, t, n) {
	let r = e.querySelector("#researcher-order-index");
	r && t(r)?.render(/* @__PURE__ */ (0, J.jsx)(I_, {
		externalContentId: "researcher-order-sections",
		selector: "[data-order-section]"
	}));
	let i = e.querySelector("[data-copy-order-code]");
	if (i && n) {
		let e = i.dataset.copyOrderCode ?? "";
		t(i)?.render(/* @__PURE__ */ (0, J.jsxs)(b_, {
			id: "copy-order-code",
			shortcut: "alt+c",
			className: "researcher-copy-command",
			"aria-label": `انسخ رقم الطلب ${e}`,
			onClick: (t) => n.copyCode(t.currentTarget, e),
			children: [/* @__PURE__ */ (0, J.jsx)(pe, {
				size: 14,
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, J.jsx)("bdi", {
				dir: "ltr",
				children: e
			})]
		}));
	}
	let a = e.querySelector("#researcher-notify");
	a && n && t(a)?.render(/* @__PURE__ */ (0, J.jsx)(w_, {
		id: "notify-ready-btn",
		className: "researcher-notify-button",
		disabled: a.dataset.disabled === "true",
		icon: /* @__PURE__ */ (0, J.jsx)(M, { size: 17 }),
		onClick: (e) => n.notify(e.currentTarget),
		children: a.dataset.notifyLabel
	}));
	let o = e.querySelector("#researcher-receipt-tabs");
	o && n && t(o)?.render(/* @__PURE__ */ (0, J.jsx)(J_, {
		items: [{
			id: "all",
			title: `الكل (${o.dataset.allCount})`,
			icon: Ce
		}, {
			id: "pending",
			title: `تحتاج مراجعة (${o.dataset.pendingCount})`,
			icon: le
		}],
		defaultTabId: n.receipts.value,
		externalPanelId: "researcher-receipt-results",
		direction: "rtl",
		label: "تصفية الوصولات",
		activeColor: "receipt-active-background",
		activeTextColor: "receipt-active-text",
		className: "receipt-tabs",
		onChange: (e) => n.receipts.show(e === "pending" ? "pending" : "all")
	}));
	let s = /* @__PURE__ */ new Map();
	for (let n of ["word", "pdf"]) {
		let r = e.querySelector(`#researcher-upload-${n}`);
		if (!r) continue;
		let i = t(r);
		i && s.set(n, {
			host: r,
			root: i
		});
	}
	return { updateUpload(t, n) {
		let r = s.get(t);
		if (!r) return;
		let i = e.querySelector(`#upload-${t}-input`);
		i && (i.disabled = n), r.host.closest(".upload-slot")?.setAttribute("aria-busy", String(n)), r.root.render(n ? /* @__PURE__ */ (0, J.jsx)(O_, {
			size: "sm",
			className: "researcher-upload-progress",
			title: t === "word" ? "دا نرفع ملف Word…" : "دا نرفع PDF للتسليم والمعاينة…",
			subtitle: ""
		}) : null);
	} };
}
// workspace-widgets.tsx
var X_ = {
	connecting: {
		id: "student",
		status: "running",
		label: "دا نربط بمنصة الطالب…"
	},
	connected: {
		id: "student",
		status: "done",
		label: "متصل بمنصة الطالب"
	},
	disconnected: {
		id: "student",
		status: "error",
		label: "انقطع الاتصال بمنصة الطالب"
	}
}, Z_ = {
	pending: {
		id: "refresh",
		status: "running",
		label: "دا نحدّث بيانات اللوحة…"
	},
	success: {
		id: "refresh",
		status: "done",
		label: "تحدّثت البيانات."
	},
	error: {
		id: "refresh",
		status: "error",
		label: "تعذّر تحديث بعض البيانات"
	}
}, Q_ = {
	orders: de,
	search: De,
	trash: ke,
	payments: Ce,
	followups: ye
};
function $_({ initialTheme: e, changeTheme: t }) {
	let [n, r] = (0, D.useState)(e);
	return /* @__PURE__ */ (0, J.jsx)(o_, {
		id: "toggle-theme-btn",
		className: "theme-btn",
		size: "sm",
		showLabel: !1,
		theme: n,
		"aria-label": "الوضع الفاتح / الداكن",
		title: "الوضع الفاتح / الداكن",
		onThemeChange: (e) => {
			r(e), t(e);
		}
	});
}
function e1({ status: e, refresh: t, restoreFocus: n }) {
	return (0, D.useEffect)(() => {
		n && document.getElementById("refresh-data-btn")?.focus({ preventScroll: !0 });
	}, [n]), /* @__PURE__ */ (0, J.jsx)(Eg, {
		id: "refresh-data-btn",
		className: "btn btn-outline researcher-refresh",
		status: e,
		onClick: t,
		icon: /* @__PURE__ */ (0, J.jsx)(Te, {
			size: 14,
			"aria-hidden": "true"
		}),
		pendingLabel: "دا نحدّث البيانات…",
		successLabel: "تحدّثت البيانات.",
		errorLabel: "تعذّر التحديث، جرّب مجددًا",
		children: "حدّث البيانات"
	});
}
function t1(e, t) {
	let n = [];
	function r(e) {
		if (!e) return;
		let t = (0, qp.createRoot)(e);
		return n.push(t), t;
	}
	r(e.querySelector("#researcher-theme"))?.render(/* @__PURE__ */ (0, J.jsx)($_, {
		initialTheme: t.theme,
		changeTheme: t.changeTheme
	}));
	let i = r(e.querySelector("#researcher-refresh")), a = e.querySelector("#researcher-sync"), o = r(a), { updateUpload: s } = Y_(e, r, t.actions);
	for (let t of e.querySelectorAll("[data-researcher-empty]")) {
		let e = t.dataset.researcherEmpty;
		r(t)?.render(/* @__PURE__ */ (0, J.jsx)(jg, {
			className: "researcher-empty",
			icon: Q_[e],
			title: t.dataset.emptyTitle,
			description: t.dataset.emptyDescription
		}));
	}
	if (t.counts) {
		let { all: n, completed: i, inProgress: a, awaitingPayment: o } = t.counts;
		r(e.querySelector("#researcher-activity"))?.render(/* @__PURE__ */ (0, J.jsx)(lg, {
			title: "حالات الطلبات",
			className: "researcher-activity-card",
			activities: [
				{
					label: "مكتملة",
					color: "#10a882",
					colorEnd: "#37d4a5",
					size: 116,
					current: i,
					target: n,
					unit: "طلب"
				},
				{
					label: "دا تنجهّز",
					color: "#367bea",
					colorEnd: "#70b8ff",
					size: 82,
					current: a,
					target: n,
					unit: "طلب"
				},
				{
					label: "بانتظار الدفع",
					color: "#d28720",
					colorEnd: "#f0b45d",
					size: 48,
					current: o,
					target: n,
					unit: "طلب"
				}
			]
		}));
	}
	return {
		updateUpload: s,
		updateStatus(e, n, r = !1) {
			t.refresh && i?.render(/* @__PURE__ */ (0, J.jsx)(e1, {
				status: n,
				refresh: t.refresh,
				restoreFocus: r
			}));
			let s = Z_[n], c = s ? [s, X_[e]] : [X_[e]];
			a && (a.dataset.connection = e), o?.render(/* @__PURE__ */ (0, J.jsx)(Vg, {
				tasks: c,
				className: "researcher-sync-island"
			}));
		},
		destroy() {
			for (let e of n) e.unmount();
		}
	};
}
// researcher-tools.tsx
function n1(e, t) {
	let n = [
		{
			id: "orders",
			label: "كل الطلبات",
			icon: /* @__PURE__ */ (0, J.jsx)(de, {}),
			run: () => t.showFolder("all")
		},
		{
			id: "payments",
			label: "الدفع والباركود",
			icon: /* @__PURE__ */ (0, J.jsx)(Ce, {}),
			run: () => t.navigate("payments")
		},
		{
			id: "partners",
			label: "الدعوات والسحب",
			icon: /* @__PURE__ */ (0, J.jsx)(je, {}),
			run: () => t.navigate("partners")
		},
		{
			id: "followups",
			label: "التعديلات والمتابعة",
			icon: /* @__PURE__ */ (0, J.jsx)(ye, {}),
			run: () => t.navigate("followups")
		},
		{
			id: "trash",
			label: "المحذوفات",
			icon: /* @__PURE__ */ (0, J.jsx)(ke, {}),
			run: () => t.showFolder("trash")
		}
	], r = new Map(n.map(({ id: e, run: t }) => [e, t])), i = [...n.map(({ id: e, label: t, icon: n }) => ({
		id: e,
		label: t,
		icon: n,
		group: "أدوات الباحث"
	})), ...t.orders.map((e) => ({
		id: "order:" + e.id,
		label: e.order_code ? e.order_code + " · " + e.title : e.title,
		icon: /* @__PURE__ */ (0, J.jsx)(he, {}),
		group: "طلبات البحث",
		keywords: [
			e.student_names,
			e.university,
			e.whatsapp_phone,
			e.referral_code_used
		].flat().filter((e) => typeof e == "string" && e.length > 0),
		searchOnly: !0
	}))], a = (0, qp.createRoot)(e);
	return a.render(/* @__PURE__ */ (0, J.jsx)(Xh, {
		className: "bahthi-tools",
		items: i,
		label: t.trash ? "البحث في المحذوفات وأدوات الباحث" : "البحث في الطلبات وأدوات الباحث",
		placeholder: t.trash ? "دوّر بالمحذوفات…" : "دوّر على طلب أو أداة…",
		shortcut: !0,
		queryAction: () => ({
			id: "filter",
			label: t.trash ? "عرض النتائج في المحذوفات" : "عرض النتائج في جدول الطلبات",
			icon: /* @__PURE__ */ (0, J.jsx)(P, {}),
			group: "جدول الطلبات"
		}),
		onSelect: (e, n, i) => {
			e.id === "filter" ? t.showFolder(t.trash ? "trash" : "all", i.trim()) : e.id.startsWith("order:") ? t.openOrder(e.id.slice(6)) : r.get(e.id)?.();
			let a = document.querySelector("#app-root h1");
			a && (a.tabIndex = -1, a.focus());
		}
	})), () => a.unmount();
}
export { n1 as mountResearcherTools, t1 as mountWorkspaceWidgets, Lh as normalizeSearch };
