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
	function M(e, t) {
		return typeof e == "object" && e && e.key != null ? A("" + e.key) : t.toString(36);
	}
	function N(e) {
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
	function ee(e, r, i, a, o) {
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
				case d: return c = e._init, ee(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + M(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), ee(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + M(a, u), c += ee(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + M(a, u++), c += ee(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ee(N(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function P(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ee(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function F(e) {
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
	var te = typeof reportError == "function" ? reportError : function(e) {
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
	function ne(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, te);
		} catch (e) {
			te(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function re(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ne(re.bind(null, e));
	}
	var I = {
		map: P,
		forEach: function(e, t, n) {
			P(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return P(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return P(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = I, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = re, e.cache = function(e) {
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
			_init: F
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ne, e.unstable_useCacheRefresh = function() {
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
	var D = Object.assign, O = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), N = Symbol.for("react.profiler"), ee = Symbol.for("react.consumer"), P = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), te = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), I = Symbol.for("react.lazy"), ie = Symbol.for("react.activity"), ae = Symbol.for("react.legacy_hidden"), oe = Symbol.for("react.memo_cache_sentinel"), se = Symbol.for("react.view_transition"), ce = Symbol.for("react.recoverable"), le = Symbol.iterator;
	function ue(e) {
		return typeof e != "object" || !e ? null : (e = le && e[le] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var de = Symbol.for("react.client.reference");
	function fe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === de ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case j: return "Fragment";
			case N: return "Profiler";
			case M: return "StrictMode";
			case te: return "Suspense";
			case ne: return "SuspenseList";
			case ie: return "Activity";
			case se: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case A: return "Portal";
			case P: return e.displayName || "Context";
			case ee: return (e._context.displayName || "Context") + ".Consumer";
			case F:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case re: return t = e.displayName || null, t === null ? fe(e.type) || "Memo" : t;
			case I:
				t = e._payload, e = e._init;
				try {
					return fe(e(t));
				} catch {}
		}
		return null;
	}
	var pe = Array.isArray, L = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, R = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, me = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, he = [], ge = -1;
	function _e(e) {
		return { current: e };
	}
	function ve(e) {
		0 > ge || (e.current = he[ge], he[ge] = null, ge--);
	}
	function ye(e, t) {
		ge++, he[ge] = e.current, e.current = t;
	}
	var be = _e(null), xe = _e(null), Se = _e(null), Ce = _e(null);
	function we(e, t) {
		switch (ye(Se, t), ye(xe, e), ye(be, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? hp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = hp(t), e = gp(t, e);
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
		ve(be), ye(be, e);
	}
	function Te() {
		ve(be), ve(xe), ve(Se);
	}
	function Ee(e) {
		var t = e.memoizedState;
		t !== null && (dh._currentValue = t.memoizedState, ye(Ce, e)), t = be.current;
		var n = gp(t, e.type);
		t !== n && (ye(xe, e), ye(be, n));
	}
	function De(e) {
		xe.current === e && (ve(be), ve(xe)), Ce.current === e && (ve(Ce), dh._currentValue = me);
	}
	var Oe, ke;
	function Ae(e) {
		if (Oe === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Oe = t && t[1] || "", ke = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Oe + e + ke;
	}
	var je = !1;
	function Me(e, t) {
		if (!e || je) return "";
		je = !0;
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
			je = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ae(n) : "";
	}
	function Ne(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ae(e.type);
			case 16: return Ae("Lazy");
			case 13: return e.child !== t && t !== null ? Ae("Suspense Fallback") : Ae("Suspense");
			case 19: return Ae("SuspenseList");
			case 0:
			case 15: return Me(e.type, !1);
			case 11: return Me(e.type.render, !1);
			case 1: return Me(e.type, !0);
			case 31: return Ae("Activity");
			case 30: return Ae("ViewTransition");
			default: return "";
		}
	}
	function Pe(e) {
		try {
			var t = "", n = null;
			do
				t += Ne(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Fe = Object.prototype.hasOwnProperty, Ie = t.unstable_scheduleCallback, Le = t.unstable_cancelCallback, Re = t.unstable_shouldYield, ze = t.unstable_requestPaint, Be = t.unstable_now, Ve = t.unstable_getCurrentPriorityLevel, He = t.unstable_ImmediatePriority, Ue = t.unstable_UserBlockingPriority, We = t.unstable_NormalPriority, Ge = t.unstable_LowPriority, Ke = t.unstable_IdlePriority, qe = t.log, Je = t.unstable_setDisableYieldValue, Ye = null, Xe = null;
	function Ze(e) {
		if (typeof qe == "function" && Je(e), Xe && typeof Xe.setStrictMode == "function") try {
			Xe.setStrictMode(Ye, e);
		} catch {}
	}
	var Qe = Math.clz32 ? Math.clz32 : tt, $e = Math.log, et = Math.LN2;
	function tt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - ($e(e) / et | 0) | 0;
	}
	var nt = 256, rt = 262144, it = 4194304;
	function at(e) {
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
	function ot(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = at(n))) : i = at(o) : i = at(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = at(n))) : i = at(o)) : i = at(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function st(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function ct(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Qe(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function lt(e, t) {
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
	function ut() {
		var e = it;
		return it <<= 1, !(it & 62914560) && (it = 4194304), e;
	}
	function dt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ft(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function pt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Qe(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && mt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function mt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Qe(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function ht(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Qe(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function gt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : _t(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function _t(e) {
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
	function vt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function yt() {
		var e = R.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Eh(e.type)) : e;
	}
	function bt(e, t) {
		var n = R.p;
		try {
			return R.p = e, t();
		} finally {
			R.p = n;
		}
	}
	var xt = Math.random().toString(36).slice(2), St = "__reactFiber$" + xt, Ct = "__reactProps$" + xt, wt = "__reactContainer$" + xt, Tt = "__reactEvents$" + xt, Et = "__reactListeners$" + xt, Dt = "__reactHandles$" + xt, Ot = "__reactResources$" + xt, kt = "__reactMarker$" + xt, At = "__reactLoad$" + xt;
	function jt(e) {
		delete e[St], delete e[Ct], delete e[Et], delete e[Dt];
	}
	function Mt(e) {
		var t;
		if (t = e[St]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[wt] || n[St]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = _m(e); e !== null;) {
					if (n = e[St]) return n;
					e = _m(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Nt(e) {
		if (e = e[St] || e[wt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function z(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Pt(e) {
		var t = e[Ot];
		return t ||= e[Ot] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Ft(e) {
		e[kt] = !0;
	}
	function It(e) {
		e[At] = void 0;
	}
	var Lt = /* @__PURE__ */ new Set(), Rt = {};
	function zt(e, t) {
		Bt(e, t), Bt(e + "Capture", t);
	}
	function Bt(e, t) {
		for (Rt[e] = t, e = 0; e < t.length; e++) Lt.add(t[e]);
	}
	var Vt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Ht = {}, Ut = {};
	function Wt(e) {
		return Fe.call(Ut, e) ? !0 : Fe.call(Ht, e) ? !1 : Vt.test(e) ? Ut[e] = !0 : (Ht[e] = !0, !1);
	}
	var Gt = !1;
	function Kt() {
		var e = Gt;
		return Gt = !1, e;
	}
	function qt(e, t, n) {
		if (Wt(t)) {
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
	function Jt(e, t, n) {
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
	function Yt(e, t, n, r) {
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
	function Xt(e) {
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
	function Zt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Qt(e, t, n) {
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
	function $t(e) {
		if (!e._valueTracker) {
			var t = Zt(e) ? "checked" : "value";
			e._valueTracker = Qt(e, t, "" + e[t]);
		}
	}
	function en(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Zt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var tn = /[\n"\\]/g;
	function nn(e) {
		return e.replace(tn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function rn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Xt(t)) : e.value !== "" + Xt(t) && (e.value = "" + Xt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : an(e, Xt(n)) : o === "number" && e.value == t ? an(e, Xt(e.value)) : an(e, Xt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Xt(s) : e.removeAttribute("name");
	}
	function B(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				$t(e);
				return;
			}
			n = n == null ? "" : "" + Xt(n), t = t == null ? n : "" + Xt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), $t(e);
	}
	function an(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function on(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Xt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function sn(e, t, n) {
		t != null && (t = "" + Xt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Xt(n);
	}
	function cn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (pe(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Xt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), $t(e);
	}
	function ln(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var un = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function dn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || un.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function fn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", Gt = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (dn(e, a, r), Gt = !0);
		} else for (var o in t) t.hasOwnProperty(o) && dn(e, o, t[o]);
	}
	function pn(e) {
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
	var mn = /* @__PURE__ */ new Map([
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
	]), hn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function gn(e) {
		return hn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function _n() {}
	var vn = null;
	function yn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var bn = null, xn = null;
	function Sn(e) {
		var t = Nt(e);
		if (t && (e = t.stateNode)) {
			var n = e[Ct] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (rn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + nn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Ct] || null;
								if (!a) throw Error(i(90));
								rn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && en(r);
					}
					break;
				case "textarea":
					sn(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && on(e, !!n.multiple, t, !1);
			}
		}
	}
	var Cn = !1;
	function wn(e, t, n) {
		if (Cn) return e(t, n);
		Cn = !0;
		try {
			return e(t);
		} finally {
			if (Cn = !1, (bn !== null || xn !== null) && (Ud(), bn && (t = bn, e = xn, xn = bn = null, Sn(t), e))) for (t = 0; t < e.length; t++) Sn(e[t]);
		}
	}
	function Tn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Ct] || null;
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
	var En = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Dn = !1;
	if (En) try {
		var On = {};
		Object.defineProperty(On, "passive", { get: function() {
			Dn = !0;
		} }), window.addEventListener("test", On, On), window.removeEventListener("test", On, On);
	} catch {
		Dn = !1;
	}
	var kn = null, An = null, jn = null;
	function Mn() {
		if (jn) return jn;
		var e, t = An, n = t.length, r, i = "value" in kn ? kn.value : kn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return jn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Nn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Pn() {
		return !0;
	}
	function Fn() {
		return !1;
	}
	function In(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Pn : Fn, this.isPropagationStopped = Fn, this;
		}
		return D(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Pn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Pn);
			},
			persist: function() {},
			isPersistent: Pn
		}), t;
	}
	var Ln = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Rn = In(Ln), zn = D({}, Ln, {
		view: 0,
		detail: 0
	}), Bn = In(zn), Vn, Hn, Un, Wn = D({}, zn, {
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
		getModifierState: er,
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
	}), Gn = In(Wn), Kn = In(D({}, Wn, { dataTransfer: 0 })), qn = In(D({}, zn, { relatedTarget: 0 })), Jn = In(D({}, Ln, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Yn = In(D({}, Ln, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Xn = In(D({}, Ln, { data: 0 })), Zn = {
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
	}, V = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function $n(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = V[e]) ? !!t[e] : !1;
	}
	function er() {
		return $n;
	}
	var tr = In(D({}, zn, {
		key: function(e) {
			if (e.key) {
				var t = Zn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Nn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Qn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: er,
		charCode: function(e) {
			return e.type === "keypress" ? Nn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Nn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), nr = In(D({}, Wn, {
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
	})), rr = In(D({}, Ln, { submitter: 0 })), ir = In(D({}, zn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: er
	})), ar = In(D({}, Ln, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), or = In(D({}, Wn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), sr = In(D({}, Ln, {
		newState: 0,
		oldState: 0,
		source: 0
	})), cr = [
		9,
		13,
		27,
		32
	], lr = En && "CompositionEvent" in window, ur = null;
	En && "documentMode" in document && (ur = document.documentMode);
	var dr = En && "TextEvent" in window && !ur, fr = En && (!lr || ur && 8 < ur && 11 >= ur), pr = " ", mr = !1;
	function hr(e, t) {
		switch (e) {
			case "keyup": return cr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function gr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var _r = !1;
	function vr(e, t) {
		switch (e) {
			case "compositionend": return gr(t);
			case "keypress": return t.which === 32 ? (mr = !0, pr) : null;
			case "textInput": return e = t.data, e === pr && mr ? null : e;
			default: return null;
		}
	}
	function yr(e, t) {
		if (_r) return e === "compositionend" || !lr && hr(e, t) ? (e = Mn(), jn = An = kn = null, _r = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return fr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var br = {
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
	function xr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!br[e.type] : t === "textarea";
	}
	function Sr(e, t, n, r) {
		bn ? xn ? xn.push(r) : xn = [r] : bn = r, t = Qf(t, "onChange"), 0 < t.length && (n = new Rn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Cr = null, wr = null;
	function Tr(e) {
		Gf(e, 0);
	}
	function Er(e) {
		if (en(z(e))) return e;
	}
	function Dr(e, t) {
		if (e === "change") return t;
	}
	var Or = !1;
	if (En) {
		var kr;
		if (En) {
			var Ar = "oninput" in document;
			if (!Ar) {
				var jr = document.createElement("div");
				jr.setAttribute("oninput", "return;"), Ar = typeof jr.oninput == "function";
			}
			kr = Ar;
		} else kr = !1;
		Or = kr && (!document.documentMode || 9 < document.documentMode);
	}
	function Mr() {
		Cr && (Cr.detachEvent("onpropertychange", Nr), wr = Cr = null);
	}
	function Nr(e) {
		if (e.propertyName === "value" && Er(wr)) {
			var t = [];
			Sr(t, wr, e, yn(e)), wn(Tr, t);
		}
	}
	function Pr(e, t, n) {
		e === "focusin" ? (Mr(), Cr = t, wr = n, Cr.attachEvent("onpropertychange", Nr)) : e === "focusout" && Mr();
	}
	function Fr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Er(wr);
	}
	function Ir(e, t) {
		if (e === "click") return Er(t);
	}
	function Lr(e, t) {
		if (e === "input" || e === "change") return Er(t);
	}
	function Rr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var zr = typeof Object.is == "function" ? Object.is : Rr;
	function Br(e, t) {
		if (zr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Fe.call(t, i) || !zr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Vr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Hr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Ur(e, t) {
		var n = Hr(e);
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
			n = Hr(n);
		}
	}
	function Wr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Wr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Gr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Vr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Vr(e.document);
		}
		return t;
	}
	function Kr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var qr = En && "documentMode" in document && 11 >= document.documentMode, Jr = null, Yr = null, Xr = null, Zr = !1;
	function Qr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Zr || Jr == null || Jr !== Vr(r) || (r = Jr, "selectionStart" in r && Kr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Xr && Br(Xr, r) || (Xr = r, r = Qf(Yr, "onSelect"), 0 < r.length && (t = new Rn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Jr)));
	}
	function $r(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ei = {
		animationend: $r("Animation", "AnimationEnd"),
		animationiteration: $r("Animation", "AnimationIteration"),
		animationstart: $r("Animation", "AnimationStart"),
		transitionrun: $r("Transition", "TransitionRun"),
		transitionstart: $r("Transition", "TransitionStart"),
		transitioncancel: $r("Transition", "TransitionCancel"),
		transitionend: $r("Transition", "TransitionEnd")
	}, ti = {}, ni = {};
	En && (ni = document.createElement("div").style, "AnimationEvent" in window || (delete ei.animationend.animation, delete ei.animationiteration.animation, delete ei.animationstart.animation), "TransitionEvent" in window || delete ei.transitionend.transition);
	function ri(e) {
		if (ti[e]) return ti[e];
		if (!ei[e]) return e;
		var t = ei[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ni) return ti[e] = t[n];
		return e;
	}
	var ii = ri("animationend"), ai = ri("animationiteration"), oi = ri("animationstart"), si = ri("transitionrun"), ci = ri("transitionstart"), li = ri("transitioncancel"), ui = ri("transitionend"), di = /* @__PURE__ */ new Map(), fi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	fi.push("scrollEnd");
	function pi(e, t) {
		di.set(e, t), zt(t, [e]);
	}
	var mi = 0;
	function hi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = wd.identifierPrefix;
		var n = mi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function gi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Md;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function _i(e, t) {
		return e = gi(e), t = gi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var vi = typeof reportError == "function" ? reportError : function(e) {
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
	}, yi = [], bi = 0, xi = 0;
	function Si() {
		for (var e = bi, t = xi = bi = 0; t < e;) {
			var n = yi[t];
			yi[t++] = null;
			var r = yi[t];
			yi[t++] = null;
			var i = yi[t];
			yi[t++] = null;
			var a = yi[t];
			if (yi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Ei(n, i, a);
		}
	}
	function Ci(e, t, n, r) {
		yi[bi++] = e, yi[bi++] = t, yi[bi++] = n, yi[bi++] = r, xi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function wi(e, t, n, r) {
		return Ci(e, t, n, r), Di(e);
	}
	function Ti(e, t) {
		return Ci(e, null, null, t), Di(e);
	}
	function Ei(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Qe(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Di(e) {
		if (50 < Nd) throw Nd = 0, Pd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Oi = {};
	function ki(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Ai(e, t, n, r) {
		return new ki(e, t, n, r);
	}
	function ji(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Mi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Ai(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ni(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Pi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") ji(r) && (s = 1);
		else if (typeof r == "string") s = Zm(e, n, be.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case ie: return e = Ai(31, n, t, a), e.elementType = ie, e.lanes = o, e;
			case j: return Fi(n.children, a, o, t);
			case M:
				s = 8, a |= 24;
				break;
			case N: return e = Ai(12, n, t, a | 2), e.elementType = N, e.lanes = o, e;
			case te: return e = Ai(13, n, t, a), e.elementType = te, e.lanes = o, e;
			case ne: return e = Ai(19, n, t, a), e.elementType = ne, e.lanes = o, e;
			case ae:
			case se: return e = a | 32, e = Ai(30, n, t, e), e.elementType = se, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case P:
						s = 10;
						break e;
					case ee:
						s = 9;
						break e;
					case F:
						s = 11;
						break e;
					case re:
						s = 14;
						break e;
					case I:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Ai(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Fi(e, t, n, r) {
		return e = Ai(7, e, r, t), e.lanes = n, e;
	}
	function Ii(e, t, n) {
		return e = Ai(6, e, null, t), e.lanes = n, e;
	}
	function Li(e) {
		var t = Ai(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ri(e, t, n) {
		return t = Ai(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var zi = /* @__PURE__ */ new WeakMap();
	function Bi(e, t) {
		if (typeof e == "object" && e) {
			var n = zi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Pe(t)
			}, zi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Pe(t)
		};
	}
	var Vi = [], Hi = 0, Ui = null, Wi = 0, Gi = [], Ki = 0, qi = null, Ji = 1, Yi = "";
	function Xi(e, t) {
		Vi[Hi++] = Wi, Vi[Hi++] = Ui, Ui = e, Wi = t;
	}
	function Zi(e, t, n) {
		Gi[Ki++] = Ji, Gi[Ki++] = Yi, Gi[Ki++] = qi, qi = e;
		var r = Ji;
		e = Yi;
		var i = 32 - Qe(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Qe(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Ji = 1 << 32 - Qe(t) + i | n << i | r, Yi = a + e;
		} else Ji = 1 << a | n << i | r, Yi = e;
	}
	function Qi(e) {
		e.return !== null && (Xi(e, 1), Zi(e, 1, 0));
	}
	function $i(e) {
		for (; e === Ui;) Ui = Vi[--Hi], Vi[Hi] = null, Wi = Vi[--Hi], Vi[Hi] = null;
		for (; e === qi;) qi = Gi[--Ki], Gi[Ki] = null, Yi = Gi[--Ki], Gi[Ki] = null, Ji = Gi[--Ki], Gi[Ki] = null;
	}
	function ea(e, t) {
		Gi[Ki++] = Ji, Gi[Ki++] = Yi, Gi[Ki++] = qi, Ji = t.id, Yi = t.overflow, qi = e;
	}
	var ta = null, na = null, H = !1, ra = null, ia = !1, aa = Error(i(519));
	function oa(e) {
		throw fa(Bi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), aa;
	}
	function sa(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[St] = e, t[Ct] = r, n) {
			case "dialog":
				J("cancel", t), J("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				J("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Uf.length; n++) J(Uf[n], t);
				break;
			case "source":
				J("error", t);
				break;
			case "img":
			case "image":
			case "link":
				J("error", t), J("load", t);
				break;
			case "details":
				J("toggle", t);
				break;
			case "input":
				J("invalid", t), B(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				J("invalid", t);
				break;
			case "textarea": J("invalid", t), cn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || ip(t.textContent, n) ? (r.popover != null && (J("beforetoggle", t), J("toggle", t)), r.onScroll != null && J("scroll", t), r.onScrollEnd != null && J("scrollend", t), r.onClick != null && (t.onclick = _n), t = !0) : t = !1, t || oa(e, !0);
	}
	function ca(e) {
		for (ta = e.return; ta;) switch (ta.tag) {
			case 5:
			case 31:
			case 13:
				ia = !1;
				return;
			case 27:
			case 3:
				ia = !0;
				return;
			default: ta = ta.return;
		}
	}
	function la(e) {
		if (e !== ta) return !1;
		if (!H) return ca(e), H = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || vp(e.type, e.memoizedProps)), n = !n), n && na && oa(e), ca(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			na = gm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			na = gm(e);
		} else t === 27 ? (t = na, Dp(e.type) ? (e = hm, hm = null, na = e) : na = t) : na = ta ? mm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ua() {
		na = ta = null, H = !1;
	}
	function da() {
		var e = ra;
		return e !== null && (gd === null ? gd = e : gd.push.apply(gd, e), ra = null), e;
	}
	function fa(e) {
		ra === null ? ra = [e] : ra.push(e);
	}
	var pa = _e(null), ma = null, ha = null;
	function ga(e, t, n) {
		ye(pa, t._currentValue), t._currentValue = n;
	}
	function _a(e) {
		e._currentValue = pa.current, ve(pa);
	}
	function va(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ya(e, t, n, r) {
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
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), va(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), va(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), va(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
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
	function ba(e, t, n, r) {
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
					zr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ce.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [dh] : e.push(dh));
			}
			a = a.return;
		}
		return e !== null && ya(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function xa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!zr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Sa(e) {
		ma = e, ha = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Ca(e) {
		return Ta(ma, e);
	}
	function wa(e, t) {
		return ma === null && Sa(e), Ta(e, t);
	}
	function Ta(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ha === null) {
			if (e === null) throw Error(i(308));
			ha = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ha = ha.next = t;
		return n;
	}
	var Ea = typeof AbortController < "u" ? AbortController : function() {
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
	}, Da = t.unstable_scheduleCallback, Oa = t.unstable_NormalPriority, ka = {
		$$typeof: P,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Aa() {
		return {
			controller: new Ea(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ja(e) {
		e.refCount--, e.refCount === 0 && Da(Oa, function() {
			e.controller.abort();
		});
	}
	function Ma(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Na = null;
	function Pa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Fa = null, Ia = 0, La = 0, Ra = null;
	function za(e, t) {
		if (Fa === null) {
			var n = Fa = [];
			Ia = 0, La = Rf(), Ra = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ia++, t.then(Ba, Ba), t;
	}
	function Ba() {
		if (--Ia === 0 && (Na = null, Fa !== null)) {
			Ra !== null && (Ra.status = "fulfilled");
			var e = Fa;
			Fa = null, La = 0, Ra = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Va(e, t) {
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
	var Ha = L.S;
	L.S = function(e, t) {
		if (yd = Be(), typeof t == "object" && t && typeof t.then == "function" && za(e, t), Na !== null) for (var n = wf; n !== null;) Ma(n, Na), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = wf; r !== null;) Ma(r, n), r = r.next;
			if (La !== 0) {
				r = Na, r === null && (r = Na = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ha !== null && Ha(e, t);
	};
	var Ua = _e(null);
	function Wa() {
		var e = Ua.current;
		return e === null ? nd.pooledCache : e;
	}
	function Ga(e, t) {
		t === null ? ye(Ua, Ua.current) : ye(Ua, t.pool);
	}
	function Ka() {
		var e = Wa();
		return e === null ? null : {
			parent: ka._currentValue,
			pool: e
		};
	}
	var qa = Error(i(460)), Ja = Error(i(474)), Ya = Error(i(542)), Xa = { then: function() {} };
	function Za(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Qa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(_n, _n), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, no(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(_n, _n);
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
					case "rejected": throw e = t.reason, no(e), e;
				}
				throw eo = t, qa;
		}
	}
	function $a(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (eo = e, qa) : e;
		}
	}
	var eo = null;
	function to() {
		if (eo === null) throw Error(i(459));
		var e = eo;
		return eo = null, e;
	}
	function no(e) {
		if (e === qa || e === Ya) throw Error(i(483));
	}
	var ro = null, io = 0;
	function ao(e) {
		var t = io;
		return io += 1, ro === null && (ro = []), Qa(ro, e, t);
	}
	function oo(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function so(e, t) {
		throw t.$$typeof === O ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function co(e) {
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
			return e = Mi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ii(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === j ? (e = d(e, t, n.props.children, r, n.key), oo(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === I && $a(i) === t.type) ? (t = a(t, n.props), oo(t, n), t.return = e, t) : (t = Pi(n.type, n.key, n.props, null, e.mode, r), oo(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Ri(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Fi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ii("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case k: return n = Pi(t.type, t.key, t.props, null, e.mode, n), oo(n, t), n.return = e, n;
					case A: return t = Ri(t, e.mode, n), t.return = e, t;
					case I: return t = $a(t), f(e, t, n);
				}
				if (pe(t) || ue(t)) return t = Fi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ao(t), n);
				if (t.$$typeof === P) return f(e, wa(e, t), n);
				so(e, t);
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
					case I: return n = $a(n), p(e, t, n, r);
				}
				if (pe(n) || ue(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ao(n), r);
				if (n.$$typeof === P) return p(e, t, wa(e, n), r);
				so(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case k: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case A: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case I: return r = $a(r), m(e, t, n, r, i);
				}
				if (pe(r) || ue(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ao(r), i);
				if (r.$$typeof === P) return m(e, t, n, wa(t, r), i);
				so(t, r);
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
			if (h === s.length) return n(i, d), H && Xi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return H && Xi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), H && Xi(i, h), l;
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
			if (v.done) return n(a, h), H && Xi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return H && Xi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), H && Xi(a, g), u;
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
											n(e, r.sibling), c = a(r, o.props.children), oo(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === I && $a(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), oo(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === j ? (c = Fi(o.props.children, e.mode, c, o.key), oo(c, o), c.return = e, e = c) : (c = Pi(o.type, o.key, o.props, null, e.mode, c), oo(c, o), c.return = e, e = c);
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
							c = Ri(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case I: return o = $a(o), _(e, r, o, c);
				}
				if (pe(o)) return h(e, r, o, c);
				if (ue(o)) {
					if (l = ue(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, ao(o), c);
				if (o.$$typeof === P) return _(e, r, wa(e, o), c);
				so(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Ii(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				io = 0;
				var i = _(e, t, n, r);
				return ro = null, i;
			} catch (t) {
				if (t === qa || t === Ya) throw t;
				var a = Ai(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var lo = co(!0), uo = co(!1), fo = !1;
	function po(e) {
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
	function mo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function ho(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function go(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, W & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Di(e), Ei(e, null, n), t;
		}
		return Ci(e, r, t, n), Di(e);
	}
	function _o(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ht(e, n);
		}
	}
	function vo(e, t) {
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
	var yo = !1;
	function bo() {
		if (yo) {
			var e = Ra;
			if (e !== null) throw e;
		}
	}
	function xo(e, t, n, r) {
		yo = !1;
		var i = e.updateQueue;
		fo = !1;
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
					f !== 0 && f === La && (yo = !0), u !== null && (u = u.next = {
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
							case 2: fo = !0;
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
	function So(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Co(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) So(n[e], t);
	}
	var wo = _e(null), To = _e(0);
	function Eo(e, t) {
		e = cd, ye(To, e), ye(wo, t), cd = e | t.baseLanes;
	}
	function Do() {
		ye(To, cd), ye(wo, wo.current);
	}
	function Oo() {
		cd = To.current, ve(wo), ve(To);
	}
	var ko = _e(null), Ao = null;
	function jo(e) {
		var t = e.alternate;
		ye(Io, Io.current & 1), ye(ko, e), Ao === null && (t === null || wo.current !== null || t.memoizedState !== null) && (Ao = e);
	}
	function Mo(e) {
		ye(Io, Io.current), ye(ko, e), Ao === null && (Ao = e);
	}
	function No(e) {
		e.tag === 22 ? (ye(Io, Io.current), ye(ko, e), Ao === null && (Ao = e)) : Po();
	}
	function Po() {
		ye(Io, Io.current), ye(ko, ko.current);
	}
	function Fo(e) {
		ve(ko), Ao === e && (Ao = null), ve(Io);
	}
	var Io = _e(0);
	function Lo(e, t) {
		ye(ko, ko.current), ye(Io, t);
	}
	function Ro(e) {
		ve(Io), ve(ko), Ao === e && (Ao = null);
	}
	function zo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || dm(n) || fm(n))) return t;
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
	var Bo = 0, U = null, Vo = null, Ho = null, Uo = !1, Wo = !1, Go = !1, Ko = 0, qo = 0, Jo = null, Yo = 0;
	function Xo() {
		throw Error(i(321));
	}
	function Zo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!zr(e[n], t[n])) return !1;
		return !0;
	}
	function Qo(e, t, n, r, i, a) {
		return Bo = a, U = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, L.H = e === null || e.memoizedState === null ? hc : gc, Go = !1, a = n(r, i), Go = !1, Wo && (a = es(t, n, r, i)), $o(e), a;
	}
	function $o(e) {
		L.H = mc;
		var t = Vo !== null && Vo.next !== null;
		if (Bo = 0, Ho = Vo = U = null, Uo = !1, qo = 0, Jo = null, t) throw Error(i(300));
		e === null || Nc || (e = e.dependencies, e !== null && xa(e) && (Nc = !0));
	}
	function es(e, t, n, r) {
		U = e;
		var a = 0;
		do {
			if (Wo && (Jo = null), qo = 0, Wo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Ho = Vo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			L.H = _c, o = t(n, r);
		} while (Wo);
		return o;
	}
	function ts() {
		var e = L.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? cs(t) : t, e = e.useState()[0], (Vo === null ? null : Vo.memoizedState) !== e && (U.flags |= 1024), t;
	}
	function ns() {
		var e = Ko !== 0;
		return Ko = 0, e;
	}
	function rs(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function is(e) {
		if (Uo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Uo = !1;
		}
		Bo = 0, Ho = Vo = U = null, Wo = !1, qo = Ko = 0, Jo = null;
	}
	function as() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Ho === null ? U.memoizedState = Ho = e : Ho = Ho.next = e, Ho;
	}
	function os() {
		if (Vo === null) {
			var e = U.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Vo.next;
		var t = Ho === null ? U.memoizedState : Ho.next;
		if (t !== null) Ho = t, Vo = e;
		else {
			if (e === null) throw U.alternate === null ? Error(i(467)) : Error(i(310));
			Vo = e, e = {
				memoizedState: Vo.memoizedState,
				baseState: Vo.baseState,
				baseQueue: Vo.baseQueue,
				queue: Vo.queue,
				next: null
			}, Ho === null ? U.memoizedState = Ho = e : Ho = Ho.next = e;
		}
		return Ho;
	}
	function ss() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function cs(e) {
		var t = qo;
		return qo += 1, Jo === null && (Jo = []), e = Qa(Jo, e, t), t = U, (Ho === null ? t.memoizedState : Ho.next) === null && (t = t.alternate, L.H = t === null || t.memoizedState === null ? hc : gc), e;
	}
	function ls(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return cs(e);
			if (e.$$typeof === ce) return;
			if (e.$$typeof === P) return Ca(e);
		}
		throw Error(i(438, String(e)));
	}
	function us(e) {
		var t = null, n = U.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = U.alternate;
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
		}, n === null && (n = ss(), U.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = oe;
		return t.index++, n;
	}
	function ds(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function fs(e) {
		return ps(os(), Vo, e);
	}
	function ps(e, t, n) {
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
				if (f === u.lane ? (Bo & f) === f : (K & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === La && (d = !0);
					else if ((Bo & p) === p) {
						u = u.next, p === La && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, U.lanes |= p, ud |= p;
					f = u.action, Go && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, U.lanes |= f, ud |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !zr(o, e.memoizedState) && (Nc = !0, d && (n = Ra, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ms(e) {
		var t = os(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			zr(o, t.memoizedState) || (Nc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function hs(e, t, n) {
		var r = U, a = os(), o = H;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !zr((Vo || a).memoizedState, n);
		if (s && (a.memoizedState = n, Nc = !0), a = a.queue, Bs(vs.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Ho !== null && !!(Ho.memoizedState.tag & 1), Fs(e ? 9 : 8, { destroy: void 0 }, _s.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, nd === null) throw Error(i(349));
			o || Bo & 127 || gs(r, t, n);
		}
		return n;
	}
	function gs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = U.updateQueue, t === null ? (t = ss(), U.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function _s(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ys(t) && bs(e);
	}
	function vs(e, t, n) {
		return n(function() {
			ys(t) && bs(e);
		});
	}
	function ys(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !zr(e, n);
		} catch {
			return !0;
		}
	}
	function bs(e) {
		var t = Ti(e, 2);
		t !== null && Rd(t, e, 2);
	}
	function xs(e) {
		var t = as();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Go) {
				Ze(!0);
				try {
					n();
				} finally {
					Ze(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ds,
			lastRenderedState: e
		}, t;
	}
	function Ss(e, t, n, r) {
		return e.baseState = n, ps(e, Vo, typeof r == "function" ? r : ds);
	}
	function Cs(e, t, n, r, a) {
		if (dc(e)) throw Error(i(485));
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
			L.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, ws(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function ws(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = L.T, o = {};
			o.types = a === null ? null : a.types, L.T = o;
			try {
				var s = n(i, r), c = L.S;
				c !== null && c(o, s), Ts(e, t, s);
			} catch (n) {
				Ds(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), L.T = a;
			}
		} else try {
			a = n(i, r), Ts(e, t, a);
		} catch (n) {
			Ds(e, t, n);
		}
	}
	function Ts(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Es(e, t, n);
		}, function(n) {
			return Ds(e, t, n);
		}) : Es(e, t, n);
	}
	function Es(e, t, n) {
		t.status = "fulfilled", t.value = n, Os(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ws(e, n)));
	}
	function Ds(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Os(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Os(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ks(e, t) {
		return t;
	}
	function As(e, t) {
		if (H) {
			var n = nd.formState;
			if (n !== null) {
				e: {
					var r = U;
					if (H) {
						if (na) {
							t: {
								for (var i = na, a = ia; i.nodeType !== 8;) if (!a || (i = mm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								na = mm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						oa(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = as(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ks,
			lastRenderedState: t
		}, n.queue = r, n = cc.bind(null, U, r), r.dispatch = n, r = xs(!1), a = uc.bind(null, U, !1, r.queue), r = as(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Cs.bind(null, U, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function js(e) {
		return Ms(os(), Vo, e);
	}
	function Ms(e, t, n) {
		if (t = ps(e, t, ks)[0], e = fs(ds)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = cs(t);
		} catch (e) {
			throw e === qa ? Ya : e;
		}
		else r = t;
		t = os();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (U.flags |= 2048, Fs(9, { destroy: void 0 }, Ns.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ns(e, t) {
		e.action = t;
	}
	function Ps(e) {
		var t = os(), n = Vo;
		if (n !== null) return Ms(t, n, e);
		os(), t = t.memoizedState, n = os();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Fs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = U.updateQueue, t === null && (t = ss(), U.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Is() {
		return os().memoizedState;
	}
	function Ls(e, t, n, r) {
		var i = as();
		U.flags |= e, i.memoizedState = Fs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Rs(e, t, n, r) {
		var i = os();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Vo !== null && r !== null && Zo(r, Vo.memoizedState.deps) ? i.memoizedState = Fs(t, a, n, r) : (U.flags |= e, i.memoizedState = Fs(1 | t, a, n, r));
	}
	function zs(e, t) {
		Ls(8390656, 8, e, t);
	}
	function Bs(e, t) {
		Rs(2048, 8, e, t);
	}
	function Vs(e) {
		U.flags |= 4;
		var t = U.updateQueue;
		if (t === null) t = ss(), U.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Hs(e) {
		var t = os().memoizedState;
		return Vs({
			ref: t,
			nextImpl: e
		}), function() {
			if (W & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Us(e, t) {
		return Rs(4, 2, e, t);
	}
	function Ws(e, t) {
		return Rs(4, 4, e, t);
	}
	function Gs(e, t) {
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
	function Ks(e, t, n) {
		n = n == null ? null : n.concat([e]), Rs(4, 4, Gs.bind(null, t, e), n);
	}
	function qs() {}
	function Js(e, t) {
		var n = os();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Zo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Ys(e, t) {
		var n = os();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Zo(t, r[1])) return r[0];
		if (r = e(), Go) {
			Ze(!0);
			try {
				e();
			} finally {
				Ze(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Xs(e, t, n) {
		return n === void 0 || Bo & 0x40000000 && !(K & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Id(), U.lanes |= e, ud |= e, n);
	}
	function Zs(e, t, n, r) {
		return zr(n, t) ? n : wo.current === null ? !(Bo & 106) || Bo & 0x40000000 && !(K & 261930) ? (Nc = !0, e.memoizedState = n) : (e = Id(), U.lanes |= e, ud |= e, t) : (e = Xs(e, n, r), zr(e, t) || (Nc = !0), e);
	}
	function Qs(e, t, n, r, i) {
		var a = R.p;
		R.p = a !== 0 && 8 > a ? a : 8;
		var o = L.T, s = {};
		s.types = o === null ? null : o.types, L.T = s, uc(e, !1, t, n);
		try {
			var c = i(), l = L.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? lc(e, t, Va(c, r), Fd(e)) : lc(e, t, r, Fd(e));
		} catch (n) {
			lc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Fd());
		} finally {
			R.p = a, o !== null && s.types !== null && (o.types = s.types), L.T = o;
		}
	}
	function $s() {}
	function ec(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		Qs(e, tc(e).queue, t, me, n === null ? $s : function() {
			return nc(e), n(r);
		});
	}
	function tc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: me,
			baseState: me,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ds,
				lastRenderedState: me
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
				lastRenderedReducer: ds,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function nc(e) {
		var t = tc(e);
		t.next === null && (t = e.alternate.memoizedState), lc(e, t.next.queue, {}, Fd());
	}
	function rc() {
		return Ca(dh);
	}
	function ic() {
		return os().memoizedState;
	}
	function ac() {
		return os().memoizedState;
	}
	function oc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Fd();
					e = ho(n);
					var r = go(t, e, n);
					r !== null && (Rd(r, t, n), _o(r, t, n)), t = { cache: Aa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function sc(e, t, n) {
		var r = Fd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, dc(e) ? fc(t, n) : (n = wi(e, t, n, r), n !== null && (Rd(n, e, r), pc(n, t, r)));
	}
	function cc(e, t, n) {
		lc(e, t, n, Fd());
	}
	function lc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (dc(e)) fc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, zr(s, o)) return Ci(e, t, i, 0), nd === null && Si(), !1;
			} catch {}
			if (n = wi(e, t, i, r), n !== null) return Rd(n, e, r), pc(n, t, r), !0;
		}
		return !1;
	}
	function uc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Rf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, dc(e)) {
			if (t) throw Error(i(479));
		} else t = wi(e, n, r, 2), t !== null && Rd(t, e, 2);
	}
	function dc(e) {
		var t = e.alternate;
		return e === U || t !== null && t === U;
	}
	function fc(e, t) {
		Wo = Uo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function pc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ht(e, n);
		}
	}
	var mc = {
		readContext: Ca,
		use: ls,
		useCallback: Xo,
		useContext: Xo,
		useEffect: Xo,
		useImperativeHandle: Xo,
		useLayoutEffect: Xo,
		useInsertionEffect: Xo,
		useMemo: Xo,
		useReducer: Xo,
		useRef: Xo,
		useState: Xo,
		useDebugValue: Xo,
		useDeferredValue: Xo,
		useTransition: Xo,
		useSyncExternalStore: Xo,
		useId: Xo,
		useHostTransitionStatus: Xo,
		useFormState: Xo,
		useActionState: Xo,
		useOptimistic: Xo,
		useMemoCache: Xo,
		useCacheRefresh: Xo,
		useEffectEvent: Xo
	}, hc = {
		readContext: Ca,
		use: ls,
		useCallback: function(e, t) {
			return as().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Ca,
		useEffect: zs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Ls(4194308, 4, Gs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Ls(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Ls(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = as();
			t = t === void 0 ? null : t;
			var r = e();
			if (Go) {
				Ze(!0);
				try {
					e();
				} finally {
					Ze(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = as();
			if (n !== void 0) {
				var i = n(t);
				if (Go) {
					Ze(!0);
					try {
						n(t);
					} finally {
						Ze(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = sc.bind(null, U, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = as();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = xs(e);
			var t = e.queue, n = cc.bind(null, U, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			return Xs(as(), e, t);
		},
		useTransition: function() {
			var e = xs(!1);
			return e = Qs.bind(null, U, e.queue, !0, !1), as().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = U, a = as();
			if (H) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), nd === null) throw Error(i(349));
				K & 127 || gs(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, zs(vs.bind(null, r, o, e), [e]), r.flags |= 2048, Fs(9, { destroy: void 0 }, _s.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = as(), t = nd.identifierPrefix;
			if (H) {
				var n = Yi, r = Ji;
				n = (r & ~(1 << 32 - Qe(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ko++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Yo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: rc,
		useFormState: As,
		useActionState: As,
		useOptimistic: function(e) {
			var t = as();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = uc.bind(null, U, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: us,
		useCacheRefresh: function() {
			return as().memoizedState = oc.bind(null, U);
		},
		useEffectEvent: function(e) {
			var t = as(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (W & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, gc = {
		readContext: Ca,
		use: ls,
		useCallback: Js,
		useContext: Ca,
		useEffect: Bs,
		useImperativeHandle: Ks,
		useInsertionEffect: Us,
		useLayoutEffect: Ws,
		useMemo: Ys,
		useReducer: fs,
		useRef: Is,
		useState: function() {
			return fs(ds);
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			return Zs(os(), Vo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = fs(ds)[0], t = os().memoizedState;
			return [typeof e == "boolean" ? e : cs(e), t];
		},
		useSyncExternalStore: hs,
		useId: ic,
		useHostTransitionStatus: rc,
		useFormState: js,
		useActionState: js,
		useOptimistic: function(e, t) {
			return Ss(os(), Vo, e, t);
		},
		useMemoCache: us,
		useCacheRefresh: ac,
		useEffectEvent: Hs
	}, _c = {
		readContext: Ca,
		use: ls,
		useCallback: Js,
		useContext: Ca,
		useEffect: Bs,
		useImperativeHandle: Ks,
		useInsertionEffect: Us,
		useLayoutEffect: Ws,
		useMemo: Ys,
		useReducer: ms,
		useRef: Is,
		useState: function() {
			return ms(ds);
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			var n = os();
			return Vo === null ? Xs(n, e, t) : Zs(n, Vo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ms(ds)[0], t = os().memoizedState;
			return [typeof e == "boolean" ? e : cs(e), t];
		},
		useSyncExternalStore: hs,
		useId: ic,
		useHostTransitionStatus: rc,
		useFormState: Ps,
		useActionState: Ps,
		useOptimistic: function(e, t) {
			var n = os();
			return Vo === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ss(n, Vo, e, t);
		},
		useMemoCache: us,
		useCacheRefresh: ac,
		useEffectEvent: Hs
	};
	function vc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var yc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Fd(), i = ho(r);
			i.payload = t, n != null && (i.callback = n), t = go(e, i, r), t !== null && (Rd(t, e, r), _o(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Fd(), i = ho(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = go(e, i, r), t !== null && (Rd(t, e, r), _o(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Fd(), r = ho(n);
			r.tag = 2, t != null && (r.callback = t), t = go(e, r, n), t !== null && (Rd(t, e, n), _o(t, e, n));
		}
	};
	function bc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Br(n, r) || !Br(i, a) : !0;
	}
	function xc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && yc.enqueueReplaceState(t, t.state, null);
	}
	function Sc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = D({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Cc(e) {
		vi(e);
	}
	function wc(e) {
		console.error(e);
	}
	function Tc(e) {
		vi(e);
	}
	function Ec(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Dc(e, t, n) {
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
	function Oc(e, t, n) {
		return n = ho(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ec(e, t);
		}, n;
	}
	function kc(e) {
		return e = ho(e), e.tag = 3, e;
	}
	function Ac(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Dc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Dc(t, n, r), typeof i != "function" && (Sd === null ? Sd = /* @__PURE__ */ new Set([this]) : Sd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function jc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ba(t, n, a, !0), n = ko.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Ao === null ? Xd() : n.alternate === null && ld === 0 && (ld = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Xa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), vf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Xa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), vf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return vf(e, r, a), Xd(), !1;
		}
		if (H) return t = ko.current, t === null ? (r !== aa && (t = Error(i(423), { cause: r }), fa(Bi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Bi(r, n), a = Oc(e.stateNode, r, a), vo(e, a), ld !== 4 && (ld = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== aa && (e = Error(i(422), { cause: r }), fa(Bi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Bi(o, n), hd === null ? hd = [o] : hd.push(o), ld !== 4 && (ld = 2), t === null) return !0;
		r = Bi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Oc(n.stateNode, r, e), vo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Sd === null || !Sd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = kc(a), Ac(a, e, n, r), vo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Mc = Error(i(461)), Nc = !1;
	function Pc(e, t, n, r) {
		t.child = e === null ? uo(t, null, n, r) : lo(t, e.child, n, r);
	}
	function Fc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Sa(t), r = Qo(e, t, n, o, a, i), s = ns(), e !== null && !Nc ? (rs(e, t, i), ll(e, t, i)) : (H && s && Qi(t), t.flags |= 1, Pc(e, t, r, i), t.child);
	}
	function Ic(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ji(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Lc(e, t, a, r, i)) : (e = Pi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ul(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Br : n, n(o, r) && e.ref === t.ref) return ll(e, t, i);
		}
		return t.flags |= 1, e = Mi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Lc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Br(a, r) && e.ref === t.ref) {
				if (Nc = !1, t.pendingProps = r = a, ul(e, i)) e.flags & 131072 && (Nc = !0);
				else return t.lanes = e.lanes, ll(e, t, i);
			}
		}
		return Gc(e, t, n, r, i);
	}
	function Rc(e, t, n, r) {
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
				return Bc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ga(t, a === null ? null : a.cachePool), a === null ? Do() : Eo(t, a), No(t);
			else return r = t.lanes = 536870912, Bc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ga(t, null), Do(), Po()) : (Ga(t, a.cachePool), Eo(t, a), Po(), t.memoizedState = null);
		return Pc(e, t, i, n), t.child;
	}
	function zc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Bc(e, t, n, r, i) {
		var a = Wa();
		return a = a === null ? null : {
			parent: ka._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ga(t, null), Do(), No(t), e !== null && ba(e, t, r, !0), t.childLanes = i, null;
	}
	function Vc(e, t) {
		return t = el({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Hc(e, t, n) {
		return lo(t, e.child, null, n), e = Vc(t, t.pendingProps), e.flags |= 2, Fo(t), t.memoizedState = null, e;
	}
	function Uc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (H) {
				if (r.mode === "hidden") return e = Vc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, zc(null, e);
				if (Mo(t), (e = na) ? (e = um(e, ia), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: qi === null ? null : {
						id: Ji,
						overflow: Yi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Li(e), n.return = t, t.child = n, ta = t, na = null)) : e = null, e === null) throw oa(t);
				return t.lanes = 536870912, null;
			}
			return Vc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Mo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Hc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Nc || ba(e, t, n, !1), a = (n & e.childLanes) !== 0, Nc || a) {
				if (wo.current === null) {
					if (r = nd, r !== null && (s = gt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Ti(e, s), Rd(r, e, s), Mc;
					Xd();
				}
				t = Hc(e, t, n);
			} else e = o.treeContext, na = mm(s.nextSibling), ta = t, H = !0, ra = null, ia = !1, e !== null && ea(t, e), t = Vc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Mi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Wc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Gc(e, t, n, r, i) {
		return Sa(t), n = Qo(e, t, n, r, void 0, i), r = ns(), e !== null && !Nc ? (rs(e, t, i), ll(e, t, i)) : (H && r && Qi(t), t.flags |= 1, Pc(e, t, n, i), t.child);
	}
	function Kc(e, t, n, r, i, a) {
		return Sa(t), t.updateQueue = null, n = es(t, r, n, i), $o(e), r = ns(), e !== null && !Nc ? (rs(e, t, a), ll(e, t, a)) : (H && r && Qi(t), t.flags |= 1, Pc(e, t, n, a), t.child);
	}
	function qc(e, t, n, r, i) {
		if (Sa(t), t.stateNode === null) {
			var a = Oi, o = n.contextType;
			typeof o == "object" && o && (a = Ca(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = yc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, po(t), o = n.contextType, a.context = typeof o == "object" && o ? Ca(o) : Oi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (vc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && yc.enqueueReplaceState(a, a.state, null), xo(t, r, a, i), bo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Sc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Oi, typeof u == "object" && u && (o = Ca(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && xc(t, a, r, o), fo = !1;
			var f = t.memoizedState;
			a.state = f, xo(t, r, a, i), bo(), l = t.memoizedState, s || f !== l || fo ? (typeof d == "function" && (vc(t, n, d, r), l = t.memoizedState), (c = fo || bc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, mo(e, t), o = t.memoizedProps, u = Sc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Oi, typeof l == "object" && l && (c = Ca(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && xc(t, a, r, c), fo = !1, f = t.memoizedState, a.state = f, xo(t, r, a, i), bo();
			var p = t.memoizedState;
			o !== d || f !== p || fo || e !== null && e.dependencies !== null && xa(e.dependencies) ? (typeof s == "function" && (vc(t, n, s, r), p = t.memoizedState), (u = fo || bc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && xa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Wc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = lo(t, e.child, null, i), t.child = lo(t, null, n, i)) : Pc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ll(e, t, i), e;
	}
	function Jc(e, t, n, r) {
		return ua(), t.flags |= 256, Pc(e, t, n, r), t.child;
	}
	var Yc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Xc(e) {
		return {
			baseLanes: e,
			cachePool: Ka()
		};
	}
	function Zc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= pd), e;
	}
	function Qc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Io.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (H) {
				if (i ? jo(t) : Po(), (e = na) ? (e = um(e, ia), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: qi === null ? null : {
						id: Ji,
						overflow: Yi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Li(e), n.return = t, t.child = n, ta = t, na = null)) : e = null, e === null) throw oa(t);
				return t.lanes = fm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Po(), i = t.mode, a = el({
				mode: "hidden",
				children: a
			}, i), r = Fi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Xc(n), r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(null, r)) : (jo(t), $c(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return nl(e, t, a, o, r, c, s, n);
		}
		return i ? (Po(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Mi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Fi(i, a, n, null), i.flags |= 2) : i = Mi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, zc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Xc(n) : (a = i.cachePool, a === null ? a = Ka() : (s = ka._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(e.child, r)) : (jo(t), n = e.child, e = n.sibling, n = Mi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function $c(e, t) {
		return t = el({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function el(e, t) {
		return e = Ai(22, e, null, t), e.lanes = 0, e;
	}
	function tl(e, t, n) {
		return lo(t, e.child, null, n), e = $c(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function nl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (jo(t), t.flags &= -257, tl(e, t, c)) : t.memoizedState === null ? (Po(), o = a.fallback, s = t.mode, a = el({
			mode: "visible",
			children: a.children
		}, s), o = Fi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, lo(t, e.child, null, c), a = t.child, a.memoizedState = Xc(c), a.childLanes = Zc(e, r, c), t.memoizedState = Yc, zc(null, a)) : (Po(), t.child = e.child, t.flags |= 128, null);
		if (jo(t), fm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, fa({
				value: a,
				source: null,
				stack: null
			})), tl(e, t, c);
		}
		if (Nc || ba(e, t, c, !1), r = (c & e.childLanes) !== 0, Nc || r) {
			if (wo.current !== null) return tl(e, t, c);
			if (r = nd, r !== null && (a = gt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Ti(e, a), Rd(r, e, a), Mc;
			return dm(o) || Xd(), tl(e, t, c);
		}
		return dm(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, na = mm(o.nextSibling), ta = t, H = !0, ra = null, ia = !1, e !== null && ea(t, e), t = $c(t, a.children), t.flags |= 0x8001000, t);
	}
	function rl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), va(e.return, t, n);
	}
	function il(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && zo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function al(e, t, n, r, i, a) {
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
	function ol(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function sl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Io.current;
		if (t.flags & 128) return Lo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Lo(t, o), i === "backwards" && e !== null ? (ol(e), Pc(e, t, r, n), ol(e)) : Pc(e, t, r, n), r = H ? Wi : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && rl(e, n, t);
			else if (e.tag === 19) rl(e, n, t);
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
				n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, ol(t)), al(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && zo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				al(t, !0, n, null, a, r);
				break;
			case "together":
				al(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), al(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function cl(e, t, n) {
		var r = t.pendingProps;
		return ga(t, t.type, r.value), Pc(e, t, r.children, n), t.child;
	}
	function ll(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), ud |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ba(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Mi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Mi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ul(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && xa(e)));
	}
	function dl(e, t, n) {
		switch (t.tag) {
			case 3:
				we(t, t.stateNode.containerInfo), ga(t, ka, e.memoizedState.cache), ua();
				break;
			case 27:
			case 5:
				Ee(t);
				break;
			case 4:
				we(t, t.stateNode.containerInfo);
				break;
			case 10:
				ga(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Mo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return jo(t), t.flags |= 128, null;
					r = ba(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Qc(e, t, n) : (jo(t), e = ll(e, t, n), e === null ? null : e.sibling);
				}
				jo(t);
				break;
			case 19:
				if (t.flags & 128) return sl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ba(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return sl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Lo(t, Io.current), r) break;
				return null;
			case 22: return t.lanes = 0, Rc(e, t, n, t.pendingProps);
			case 24: ga(t, ka, e.memoizedState.cache);
		}
		return ll(e, t, n);
	}
	function fl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Nc = !0;
			else {
				if (!ul(e, n) && !(t.flags & 128)) return Nc = !1, dl(e, t, n);
				Nc = !!(e.flags & 131072);
			}
		} else Nc = !1, H && t.flags & 1048576 && Zi(t, Wi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = $a(t.elementType), t.type = e, typeof e == "function") ji(e) ? (r = Sc(e, r), t.tag = 1, t = qc(null, t, e, r, n)) : (t.tag = 0, t = Gc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === F) {
								t.tag = 11, t = Fc(null, t, e, r, n);
								break e;
							}
							if (a === re) {
								t.tag = 14, t = Ic(null, t, e, r, n);
								break e;
							}
							if (a === P) {
								t.tag = 10, t.type = e, t = cl(null, t, n);
								break e;
							}
						}
						throw t = fe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Gc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Sc(r, t.pendingProps), qc(e, t, r, a, n);
			case 3:
				e: {
					if (we(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, mo(e, t), xo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ga(t, ka, r), r !== o.cache && ya(t, [ka], n, !0), bo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Jc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Bi(Error(i(424)), t), fa(a), t = Jc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, na = mm(e.firstChild), ta = t, H = !0, ra = null, ia = !0, n = uo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (ua(), r === a) {
							t = ll(e, t, n);
							break e;
						}
						Pc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Wc(e, t), e === null ? (n = Lm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : H || (t.stateNode = _p(t.type, t.pendingProps, Se.current, t)) : t.memoizedState = Lm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ee(t), e === null && H && (r = t.stateNode = bm(t.type, t.pendingProps, Se.current), ta = t, ia = !0, a = na, Dp(t.type) ? (hm = a, na = mm(r.firstChild)) : na = a), Pc(e, t, t.pendingProps.children, n), Wc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && H && ((a = r = na) && (r = cm(r, t.type, t.pendingProps, ia), r === null ? a = !1 : (t.stateNode = r, ta = t, na = mm(r.firstChild), ia = !1, a = !0)), a || oa(t)), Ee(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, vp(a, o) ? r = null : s !== null && vp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Qo(e, t, ts, null, null, n), dh._currentValue = a), Wc(e, t), Pc(e, t, r, n), t.child;
			case 6: return e === null && H && ((e = n = na) && (n = lm(n, t.pendingProps, ia), n === null ? e = !1 : (t.stateNode = n, ta = t, na = null, e = !0)), e || oa(t)), null;
			case 13: return Qc(e, t, n);
			case 4: return we(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = lo(t, null, r, n) : Pc(e, t, r, n), t.child;
			case 11: return Fc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Wc(e, t), Pc(e, t, r, n), t.child;
			case 8:
			case 12: return Pc(e, t, t.pendingProps.children, n), t.child;
			case 10: return cl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Sa(t), a = Ca(a), r = r(a), t.flags |= 1, Pc(e, t, r, n), t.child;
			case 14: return Ic(e, t, t.type, t.pendingProps, n);
			case 15: return Lc(e, t, t.type, t.pendingProps, n);
			case 19: return sl(e, t, n);
			case 31: return Uc(e, t, n);
			case 22: return Rc(e, t, n, t.pendingProps);
			case 24: return Sa(t), r = Ca(ka), e === null ? (a = Wa(), a === null && (a = nd, o = Aa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, po(t), ga(t, ka, a)) : ((e.lanes & n) !== 0 && (mo(e, t), xo(t, null, null, n), bo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, ga(t, ka, r), r !== a.cache && ya(t, [ka], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ga(t, ka, r))), Pc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : H && Qi(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Wc(e, t), Pc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function pl(e) {
		e.flags |= 4;
	}
	function ml(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Qm(t, r) : Qm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (qd()) e.flags |= 8192;
				else throw eo = Xa, Ja;
			}
		} else e.flags &= -16777217;
	}
	function hl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !$m(t)) {
			if (qd()) e.flags |= 8192;
			else throw eo = Xa, Ja;
		}
	}
	function gl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ut(), e.lanes |= t, md |= t);
	}
	function _l(e, t) {
		if (!H) switch (e.tailMode) {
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
	function vl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function yl(e, t, n) {
		var r = t.pendingProps;
		switch ($i(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return vl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), _a(ka), Te(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (la(t) ? pl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, da())), vl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (pl(t), o === null ? (vl(t), ml(t, a, null, r, n)) : (vl(t), hl(t, o))) : o ? o === e.memoizedState ? (vl(t), t.flags &= -16777217) : (pl(t), vl(t), hl(t, o)) : (e = e.memoizedProps, e !== r && pl(t), vl(t), ml(t, a, e, r, n)), null;
			case 27:
				if (De(t), n = Se.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return vl(t), t.subtreeFlags &= -33554433, null;
					}
					e = be.current, la(t) ? sa(t, e) : (e = bm(a, r, n), t.stateNode = e, pl(t));
				}
				return vl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (De(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return vl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = be.current, la(t)) sa(t, o);
					else {
						var s = mp(Se.current);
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
						o[St] = t, o[Ct] = r;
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
						switch (t.stateNode = o, sp(o, a, r), a) {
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
						r && pl(t);
					}
				}
				return vl(t), t.subtreeFlags &= -33554433, ml(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Se.current, la(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = ta, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[St] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || ip(e.nodeValue, n)), e || oa(t, !0);
					} else e = mp(e).createTextNode(r), e[St] = t, t.stateNode = e;
				}
				return vl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = la(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[St] = t;
						} else ua(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						vl(t), e = !1;
					} else n = da(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Fo(t), t) : (Fo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return vl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = la(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[St] = t;
						} else ua(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						vl(t), a = !1;
					} else a = da(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Fo(t), t) : (Fo(t), null);
				}
				return Fo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), gl(t, t.updateQueue), vl(t), null);
			case 4: return Te(), e === null && Jf(t.stateNode.containerInfo), t.flags |= 67108864, vl(t), null;
			case 10: return _a(t.type), vl(t), null;
			case 19:
				if (Ro(t), r = t.memoizedState, r === null) return vl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) _l(r, !1);
					else {
						if (ld !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = zo(e), o !== null) {
								for (t.flags |= 128, _l(r, !1), e = o.updateQueue, t.updateQueue = e, gl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ni(n, e), n = n.sibling;
								return Lo(t, Io.current & 1 | 2), H && Xi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Be() > bd && (t.flags |= 128, a = !0, _l(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = zo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, gl(t, e), _l(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !H) return vl(t), null;
						} else 2 * Be() - r.renderingStartTime > bd && n !== 536870912 && (t.flags |= 128, a = !0, _l(r, !1), t.lanes = 4194304);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Be(), e.sibling = null, o = Io.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || H ? Lo(t, o) : (n = o, ye(ko, t), ye(Io, n), Ao === null && (Ao = t)), H && Xi(t, r.treeForkCount), e;
				}
				return vl(t), null;
			case 22:
			case 23: return Fo(t), Oo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (vl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : vl(t), n = t.updateQueue, n !== null && gl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ve(Ua), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), _a(ka), vl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, vl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function bl(e, t) {
		switch ($i(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return _a(ka), Te(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return De(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Fo(t), t.alternate === null) throw Error(i(340));
					ua();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Fo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ua();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Ro(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Te(), null;
			case 10: return _a(t.type), null;
			case 22:
			case 23: return Fo(t), Oo(), e !== null && ve(Ua), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return _a(ka), null;
			default: return null;
		}
	}
	function xl(e, t) {
		switch ($i(t), t.tag) {
			case 3:
				_a(ka), Te();
				break;
			case 26:
			case 27:
			case 5:
				De(t);
				break;
			case 4:
				Te();
				break;
			case 31:
				t.memoizedState !== null && Fo(t);
				break;
			case 13:
				Fo(t);
				break;
			case 19:
				Ro(t);
				break;
			case 10:
				_a(t.type);
				break;
			case 22:
			case 23:
				Fo(t), Oo(), e !== null && ve(Ua);
				break;
			case 24: _a(ka);
		}
	}
	function Sl(e, t) {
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
			_f(t, t.return, e);
		}
	}
	function Cl(e, t, n) {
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
								_f(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			_f(t, t.return, e);
		}
	}
	function wl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Co(t, n);
			} catch (t) {
				_f(e, e.return, t);
			}
		}
	}
	function Tl(e, t, n) {
		n.props = Sc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			_f(e, t, n);
		}
	}
	function El(e, t) {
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
						var i = e.stateNode, a = hi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = zp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Bp(e);
							h(e.child, !1, rm, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			_f(e, t, n);
		}
	}
	function Dl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				_f(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				_f(e, t, n);
			}
			else n.current = null;
		}
	}
	function Ol(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) am(e.stateNode, t[n]);
	}
	function kl(e) {
		for (var t = e.return; t !== null && (Ml(t) && am(e.stateNode, t.stateNode), !jl(t));) t = t.return;
	}
	function Al(e) {
		for (var t = e.return; t !== null && (Ml(t) && om(e.stateNode, t.stateNode), !jl(t));) t = t.return;
	}
	function jl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Ml(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Nl(e) {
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
			_f(e, e.return, t);
		}
	}
	function Pl(e, t, n) {
		try {
			var r = e.stateNode;
			lp(r, e.type, n, t), r[Ct] = t;
		} catch (t) {
			_f(e, e.return, t);
		}
	}
	function Fl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Dp(e.type) || e.tag === 4;
	}
	function Il(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Fl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Dp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Ll(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = _n)), Ol(e, r), Gt = !0;
		else if (i !== 4 && (i === 27 && (Ol(e, r), r = null, Dp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Ll(e, t, n, r), e = e.sibling; e !== null;) Ll(e, t, n, r), e = e.sibling;
	}
	function Rl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Ol(e, r), Gt = !0;
		else if (i !== 4 && (i === 27 && (Ol(e, r), r = null, Dp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Rl(e, t, n, r), e = e.sibling; e !== null;) Rl(e, t, n, r), e = e.sibling;
	}
	function zl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			sp(t, r, n), t[St] = e, t[Ct] = n;
		} catch (t) {
			_f(e, e.return, t);
		}
	}
	var Bl = !1, Vl = null;
	function Hl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Bl = !0);
	}
	var Ul = null;
	function Wl() {
		var e = Ul;
		return Ul = null, e;
	}
	var Gl = 0;
	function Kl(e, t, n, r, i) {
		return Gl = 0, ql(e.child, t, n, r, i);
	}
	function ql(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Np(o);
					r.push(s), s.view && (a = !0);
				} else a || Np(o).view && (a = !0);
				Bl = !0, Ap(o, Gl === 0 ? t : t + "_" + Gl, n), Gl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || ql(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Jl(e, t) {
		for (; e !== null;) e.tag === 5 ? jp(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Jl(e.child, t), e = e.sibling;
	}
	function Yl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Yl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = _i(t.default, t.share), t !== "none" && (Kl(e, n, t, null, !1) || Jl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Xl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = hi(r, n), a = _i(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Yl(e) : Kl(e, i, a, null, !1) ? (Yl(e), n.paired || t || Ld(e, r.onEnter)) : Jl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Xl(e, t), e = e.sibling;
		else Yl(e);
	}
	function Zl(e) {
		if (Vl !== null && Vl.size !== 0) {
			var t = Vl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = _i(n.default, n.share);
								if (a !== "none" && (Kl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Ld(e, n.onShare)) : Jl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Zl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Ql(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = hi(t, e.stateNode), r = Vl === null ? void 0 : Vl.get(n), i = _i(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Kl(e, n, i, null, !1) ? r === void 0 ? Ld(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Vl.delete(n), Ld(e, t.onShare)) : Jl(e.child, !1)), Vl !== null && Zl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ql(e), e = e.sibling;
		else Vl !== null && Zl(e);
	}
	function $l(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = hi(t, e.stateNode);
				t = _i(t.default, t.update), e.flags &= -5, t !== "none" && Kl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && $l(e);
			e = e.sibling;
		}
	}
	function eu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Jl(e.child, !1));
				}
				eu(e);
			}
			e = e.sibling;
		}
	}
	function tu(e) {
		if (e.tag === 30) e.stateNode.paired = null, Jl(e.child, !1), eu(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) tu(e), e = e.sibling;
		else eu(e);
	}
	function nu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Jl(e.child, !1) : e.subtreeFlags & 33554432 && nu(e), e = e.sibling;
	}
	function ru(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Gl < a.length) {
					var l = a[Gl], u = Np(c);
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
				e.flags & 4 && Ap(c, Gl === 0 ? n : n + "_" + Gl, i), s && e.flags & 4 || (Ul === null && (Ul = []), Ul.push(c, Gl === 0 ? r : r + "_" + Gl, t.memoizedProps)), Gl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : ru(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function iu(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = hi(n, r), a = _i(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Pp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Gl = 0, i = ru(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Ld(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && iu(e, t);
			e = e.sibling;
		}
	}
	var au = !1, ou = !1, su = !1, cu = !1, lu = typeof WeakSet == "function" ? WeakSet : Set, uu = null, du = !1, fu = !1, pu = !1, mu = !1;
	function hu(e, t, n) {
		if (e = e.containerInfo, fp = yh, e = Gr(e), Kr(e)) {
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
		for (pp = {
			focusedElem: e,
			selectionRange: r
		}, yh = !1, n = (n & 335544064) === n, uu = t, t = n ? 9270 : 1024; uu !== null;) {
			if (e = uu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Ql(r[a]);
			if (e.alternate === null && e.flags & 2) n && Hl(e), gu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Ql(r), gu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Hl(e), gu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, uu = r) : (n && $l(e), gu(n));
			}
		}
		Vl = null;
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
							var s = Sc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							_f(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) sm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								sm(r);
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
					n && r !== null && (n = hi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = _i(a.default, a.update), a !== "none" && Kl(r, n, a, r.memoizedState = [], !0));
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
				Lu(e, n), r & 4 && Sl(5, n);
				break;
			case 1:
				if (Lu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						_f(n, n.return, e);
					}
					else {
						var i = Sc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							_f(n, n.return, e);
						}
					}
				}
				r & 64 && wl(n), r & 512 && El(n, n.return);
				break;
			case 3:
				if (Lu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						Co(e, t);
					} catch (e) {
						_f(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && zl(n);
			case 26:
			case 5:
				Lu(e, n), t === null && r & 4 && Nl(n), r & 512 && El(n, n.return);
				break;
			case 12:
				Lu(e, n);
				break;
			case 31:
				Lu(e, n), r & 4 && Eu(e, n);
				break;
			case 13:
				Lu(e, n), r & 4 && Du(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = xf.bind(null, n), pm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || au, !r) {
					var a = t !== null && t.memoizedState !== null || ou;
					t = au, i = ou, au = r, (ou = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), zu(e, n, r)) : Lu(e, n), au = t, ou = i;
				}
				break;
			case 30:
				Lu(e, n), r & 512 && El(n, n.return);
				break;
			case 7: r & 512 && El(n, n.return);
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
					_f(e, e.return, t);
				}
				bu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, Gt = !0;
				} catch (t) {
					_f(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? kp(s, !0) : kp(e.stateNode, !1);
				} catch (t) {
					_f(e, e.return, t);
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
		t !== null && (e.alternate = null, xu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && jt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var Su = null, Cu = !1;
	function wu(e, t, n) {
		for (n = n.child; n !== null;) Tu(e, t, n), n = n.sibling;
	}
	function Tu(e, t, n) {
		if (Xe && typeof Xe.onCommitFiberUnmount == "function") try {
			Xe.onCommitFiberUnmount(Ye, n);
		} catch {}
		switch (n.tag) {
			case 26:
				ou || Dl(n, t), wu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !ou && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				ou || Dl(n, t), Al(n);
				var r = Su, i = Cu;
				Dp(n.type) && (Su = n.stateNode, Cu = !1), wu(e, t, n), xm(n.stateNode, n.type, n.memoizedProps), Su = r, Cu = i;
				break;
			case 5: ou || Dl(n, t), Al(n);
			case 6:
				if (n.tag === 6 && Al(n), r = Su, i = Cu, Su = null, wu(e, t, n), Su = r, Cu = i, Su !== null) {
					if (Cu) try {
						(Su.nodeType === 9 ? Su.body : Su.nodeName === "HTML" ? Su.ownerDocument.body : Su).removeChild(n.stateNode), Gt = !0;
					} catch (e) {
						_f(n, t, e);
					}
					else try {
						Su.removeChild(n.stateNode), Gt = !0;
					} catch (e) {
						_f(n, t, e);
					}
				}
				break;
			case 18:
				Su !== null && (Cu ? (e = Su, Op(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Uh(e)) : Op(Su, n.stateNode));
				break;
			case 4:
				r = Su, i = Cu, Su = n.stateNode.containerInfo, Cu = !0, wu(e, t, n), Su = r, Cu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Cl(2, n, t), ou || Cl(4, n, t), wu(e, t, n);
				break;
			case 1:
				ou || (Dl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Tl(n, t, r)), wu(e, t, n);
				break;
			case 21:
				wu(e, t, n);
				break;
			case 22:
				ou = (r = ou) || n.memoizedState !== null, wu(e, t, n), ou = r;
				break;
			case 30:
				Dl(n, t), wu(e, t, n);
				break;
			case 7:
				ou || Dl(n, t), wu(e, t, n);
				break;
			default: wu(e, t, n);
		}
	}
	function Eu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Uh(e);
			} catch (e) {
				_f(t, t.return, e);
			}
		}
	}
	function Du(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Uh(e);
		} catch (e) {
			_f(t, t.return, e);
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
				var r = Sf.bind(null, e, t);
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
						if (Dp(l.type)) {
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
				Au(t, e, n), Nu(e), a & 4 && (Cl(3, e, e.return), Sl(3, e), Cl(5, e, e.return));
				break;
			case 1:
				Au(t, e, n), Nu(e), a & 512 && (ou || r === null || Dl(r, r.return)), a & 64 && au && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = ju, Au(t, e, n), Nu(e), a & 512 && (ou || r === null || Dl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (au) e.stateNode = _p(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[kt] || r[St] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), sp(r, t, n), r[St] = e, Ft(r), t = r;
												break e;
											case "link":
												if (o = Ym("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), sp(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Ym("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), sp(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[St] = e, Ft(r), t = r;
									}
									e.stateNode = t;
								}
							} else au || Xm(o, e.type, e.stateNode);
						} else e.stateNode = Wm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Pl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || ou || t.parentNode.removeChild(t)) : a.count--, n === null ? au || Xm(o, e.type, e.stateNode) : Wm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Au(t, e, n), Nu(e), a & 512 && (ou || r === null || Dl(r, r.return)), r !== null && a & 4 && Pl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = su, su = !1, Au(t, e, n), su = o, Nu(e), a & 512 && (ou || r === null || Dl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						ln(t, ""), Gt = !0;
					} catch (t) {
						_f(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Pl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (cu = !0);
				break;
			case 6:
				if (Au(t, e, n), Nu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, Gt = !0;
					} catch (t) {
						_f(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Gt = !1, Jm = null, o = ju, ju = wm(t.containerInfo), Au(t, e, n), ju = o, Nu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Uh(t.containerInfo);
				} catch (t) {
					_f(e, e.return, t);
				}
				cu && (cu = !1, Pu(e)), Gt = !1;
				break;
			case 4:
				a = su, su = au, r = Kt(), o = ju, ju = wm(e.stateNode.containerInfo), Au(t, e, n), Nu(e), ju = o, Gt && fu && (pu = !0), Gt = r, su = a;
				break;
			case 12:
				Au(t, e, n), Nu(e);
				break;
			case 31:
				Au(t, e, n), Nu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 13:
				Au(t, e, n), Nu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (vd = Be()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = au, l = ou, u = su;
				au = c || o, su = u || o, ou = l || s, Au(t, e, n), ou = l, su = u, au = c, Nu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || au || ou || (t = s || ou, n = au, r = ou, au = o || au, ou = t, Ru(e, 2), au = n, ou = r), !o && su || vu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, ku(e, n))));
				break;
			case 19:
				Au(t, e, n), Nu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 30:
				a & 512 && (ou || r === null || Dl(r, r.return)), a = Kt(), o = fu, s = (n & 335544064) === n, c = e.memoizedProps, fu = s && _i(c.default, c.update) !== "none", Au(t, e, n), Nu(e), s && r !== null && Gt && (e.flags |= 4), fu = o, Gt = a;
				break;
			case 21: break;
			case 7: a & 512 && (ou || r === null || Dl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Au(t, e, n), Nu(e);
		}
	}
	function Nu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Fl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Ml(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (jl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Rl(e, Il(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (ln(l, ""), n.flags &= -33), Rl(e, Il(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Ll(e, Il(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				_f(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Pu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Pu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, yh = !0, t.reset(), yh = !1), e = e.sibling;
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Iu(t, e), t = t.sibling;
		else iu(t, !1);
	}
	function Iu(e, t) {
		var n = e.alternate;
		if (n === null) Xl(e, !1);
		else switch (e.tag) {
			case 3:
				if (mu = du = !1, Wl(), Fu(t, e), !du && !pu) {
					if (e = Ul, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						jp(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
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
				Ul = null;
				break;
			case 5:
				Fu(t, e);
				break;
			case 4:
				r = du, du = !1, Fu(t, e), du && (pu = !0), du = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Fu(t, e) : Xl(e, !1));
				break;
			case 30:
				r = du, i = Wl(), du = !1, Fu(t, e), du && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = hi(a, o), o = hi(n.memoizedProps, o);
				var s = _i(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Gl = 0, t = ru(e, n, t, o, s, a, !0), Gl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Ld(e, e.memoizedProps.onUpdate), Ul = i) : i !== null && (i.push.apply(i, Ul), Ul = i), du = e.flags & 32 ? !0 : r;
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
					Cl(4, n, n.return), Ru(n, r);
					break;
				case 1:
					Dl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && Tl(n, n.return, i), Ru(n, r);
					break;
				case 27: r & 2 && xm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					Dl(n, n.return), n.tag !== 5 && n.tag !== 27 || Al(n), Ru(n, r);
					break;
				case 6:
					Al(n);
					break;
				case 26:
					Dl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || ou || i.parentNode.removeChild(i), Ru(n, r);
					break;
				case 22:
					n.memoizedState === null && Ru(n, r);
					break;
				case 30:
					Dl(n, n.return), Ru(n, r);
					break;
				case 7: Dl(n, n.return);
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
					zu(i, a, n), Sl(4, a);
					break;
				case 1:
					if (zu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						_f(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) So(l[i], c);
						} catch (e) {
							_f(r, r.return, e);
						}
					}
					s && o & 64 && wl(a), El(a, a.return);
					break;
				case 27: n & 2 && zl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || kl(a), zu(i, a, n), s && r === null && o & 4 && Nl(a), El(a, a.return);
					break;
				case 6:
					kl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || au || Xm(wm(c.ownerDocument), a.type, c), zu(i, a, n), s && r === null && o & 4 && Nl(a), El(a, a.return);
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
					a.memoizedState === null && zu(i, a, n), El(a, a.return);
					break;
				case 30:
					zu(i, a, n), El(a, a.return);
					break;
				case 7: El(a, a.return);
				default: zu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Bu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ja(n));
	}
	function Vu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ja(e));
	}
	function Hu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Uu(e, t, n, r), t = t.sibling;
		else i && nu(t);
	}
	function Uu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && tu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Hu(e, t, n, r), a & 2048 && Sl(9, t);
				break;
			case 1:
				Hu(e, t, n, r);
				break;
			case 3:
				Hu(e, t, n, r), i && mu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && ja(a)));
				break;
			case 12:
				if (a & 2048) {
					Hu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						_f(t, t.return, e);
					}
				} else Hu(e, t, n, r);
				break;
			case 31:
			case 13:
				Hu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && tu(t), o._visibility & 2 ? Hu(e, t, n, r) : (o._visibility |= 2, Wu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && tu(s), o._visibility & 2 ? Hu(e, t, n, r) : Gu(e, t)), a & 2048 && Bu(s, t);
				break;
			case 24:
				Hu(e, t, n, r), a & 2048 && Vu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Jl(a.child, !0), Jl(t.child, !0))), Hu(e, t, n, r);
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
					Wu(a, o, s, c, i), Sl(8, o);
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
				qu(e, t, n), e.flags & Ku && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && th(n, e)) : nh(n, ju, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				qu(e, t, n), e.flags & Ku && (e = e.stateNode, (t & 335544128) === t && th(n, e));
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
					i.paired = null, Vl === null && (Vl = /* @__PURE__ */ new Map()), Vl.set(r, i);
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
				Xu(e), e.flags & 2048 && Cl(9, e, e.return);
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
					Cl(8, t, t.return), Qu(t);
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
					Cl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ja(n.memoizedState.cache);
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
			var t = Ca(ka), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Ca(ka).controller.signal;
		}
	}, td = typeof WeakMap == "function" ? WeakMap : Map, W = 0, nd = null, G = null, K = 0, rd = 0, id = null, ad = !1, od = !1, sd = !1, cd = 0, ld = 0, ud = 0, dd = 0, fd = 0, pd = 0, md = 0, hd = null, gd = null, _d = !1, vd = 0, yd = 0, bd = 1e400, xd = null, Sd = null, Cd = 0, wd = null, Td = null, Ed = 0, Dd = 0, Od = null, kd = null, Ad = null, jd = null, Md = null, Nd = 0, Pd = null;
	function Fd() {
		return W & 2 && K !== 0 ? K & -K : L.T === null ? yt() : Rf();
	}
	function Id() {
		if (pd === 0) {
			if (!(K & 536870912) || H) {
				var e = rt;
				rt <<= 1, !(rt & 3932160) && (rt = 262144), pd = e;
			} else pd = 536870912;
		}
		return e = ko.current, e !== null && (e.flags |= 32), pd;
	}
	function Ld(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = zp(hi(e.memoizedProps, n))), jd === null && (jd = []), jd.push(t.bind(null, r));
		}
	}
	function Rd(e, t, n) {
		(e === nd && (rd === 2 || rd === 9) || e.cancelPendingCommit !== null) && (Gd(e, 0), Hd(e, K, pd, !1)), ft(e, n), W & 2 && e === nd || (e === nd && (!(W & 2) && (dd |= n), ld === 4 && Hd(e, K, pd, !1)), Af(e));
	}
	function zd(e, t, n) {
		if (W & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || st(e, t), a = r ? $d(e, t) : Zd(e, t, !0), o = r;
		do {
			if (a === 0) {
				od && !r && Hd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Vd(n)) a = Zd(e, t, !1), o = !1;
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
							if (l && (Gd(c, s).flags |= 256), s = Zd(c, s, !1), s !== 2 && s !== 6) {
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
					Gd(e, 0), Hd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Hd(r, t, pd, !ad);
							break e;
						case 2:
							gd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = vd + 300 - Be(), 10 < a)) {
						if (Hd(r, t, pd, !ad), ot(r, 0, !0) !== 0) break e;
						Ed = t, r.timeoutHandle = xp(Bd.bind(null, r, n, gd, xd, _d, t, pd, dd, md, ad, o, "Throttled", -0, 0), a);
						break e;
					}
					Bd(r, n, gd, xd, _d, t, pd, dd, md, ad, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Af(e);
	}
	function Bd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
			unsuspend: _n
		}, Vl = null, Ju(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = oh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? vd - Be() : (a & 4194048) === a ? yd - Be() : 0, m = ih(d, m), m !== null) ? (Ed = a, e.cancelPendingCommit = m(of.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Hd(e, a, o, !l)) : of(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Vd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!zr(a(), i)) return !1;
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
	function Hd(e, t, n, r) {
		t = ct(e, t), t &= ~fd, t &= ~dd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Qe(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && mt(e, n, t);
	}
	function Ud() {
		return W & 6 ? !0 : (jf(0, !1), !1);
	}
	function Wd() {
		if (G !== null) {
			if (rd === 0) var e = G.return;
			else e = G, ha = ma = null, is(e), ro = null, io = 0, e = G;
			for (; e !== null;) xl(e.alternate, e), e = e.return;
			G = null;
		}
	}
	function Gd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, Sp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Ed = 0, Wd(), nd = e, G = n = Mi(e.current, null), K = t, rd = 0, id = null, ad = !1, od = st(e, t), sd = !1, md = pd = fd = dd = ud = ld = 0, gd = hd = null, _d = !1, cd = ct(e, t), Si(), n;
	}
	function Kd(e, t) {
		U = null, L.H = mc, t === qa || t === Ya ? (t = to(), rd = 3) : t === Ja ? (t = to(), rd = 4) : rd = t === Mc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, id = t, G === null && (ld = 1, Ec(e, Bi(t, e.current)));
	}
	function qd() {
		var e = ko.current;
		return e === null ? !0 : (K & 4194048) === K ? Ao === null : (K & 62914560) === K || K & 536870912 ? e === Ao : !1;
	}
	function Jd() {
		var e = L.H;
		return L.H = mc, e === null ? mc : e;
	}
	function Yd() {
		var e = L.A;
		return L.A = ed, e;
	}
	function Xd() {
		ld = 4, ad || (K & 4194048) !== K && ko.current !== null || (od = !0), !(ud & 0x7ffffff) && !(dd & 0x7ffffff) || nd === null || Hd(nd, K, pd, !1);
	}
	function Zd(e, t, n) {
		var r = W;
		W |= 2;
		var i = Jd(), a = Yd();
		(nd !== e || K !== t) && (xd = null, Gd(e, t)), t = !1;
		var o = ld;
		e: do
			try {
				if (rd !== 0 && G !== null) {
					var s = G, c = id;
					switch (rd) {
						case 8:
							Wd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							ko.current === null && (t = !0);
							var l = rd;
							if (rd = 0, id = null, nf(e, s, c, l), n && od) {
								o = 0;
								break e;
							}
							break;
						default: l = rd, rd = 0, id = null, nf(e, s, c, l);
					}
				}
				Qd(), o = ld;
				break;
			} catch (t) {
				Kd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ha = ma = null, W = r, L.H = i, L.A = a, G === null && (nd = null, K = 0, Si()), o;
	}
	function Qd() {
		for (; G !== null;) tf(G);
	}
	function $d(e, t) {
		var n = W;
		W |= 2;
		var r = Jd(), a = Yd();
		nd !== e || K !== t ? (xd = null, bd = Be() + 500, Gd(e, t)) : od = st(e, t);
		e: do
			try {
				if (rd !== 0 && G !== null) {
					t = G;
					var o = id;
					t: switch (rd) {
						case 1:
							rd = 0, id = null, nf(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Za(o)) {
								rd = 0, id = null, q(t);
								break;
							}
							t = function() {
								rd !== 2 && rd !== 9 || nd !== e || (rd = 7), Af(e);
							}, o.then(t, t);
							break e;
						case 3:
							rd = 7;
							break e;
						case 4:
							rd = 5;
							break e;
						case 7:
							Za(o) ? (rd = 0, id = null, q(t)) : (rd = 0, id = null, nf(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (G.tag) {
								case 26: s = G.memoizedState;
								case 5:
								case 27:
									var c = G;
									if (s ? $m(s) : c.stateNode.complete) {
										rd = 0, id = null;
										var l = c.sibling;
										if (l !== null) G = l;
										else {
											var u = c.return;
											u === null ? G = null : (G = u, rf(u));
										}
										break t;
									}
							}
							rd = 0, id = null, nf(e, t, o, 5);
							break;
						case 6:
							rd = 0, id = null, nf(e, t, o, 6);
							break;
						case 8:
							Wd(), ld = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				ef();
				break;
			} catch (t) {
				Kd(e, t);
			}
		while (1);
		return ha = ma = null, L.H = r, L.A = a, W = n, G === null ? (nd = null, K = 0, Si(), ld) : 0;
	}
	function ef() {
		for (; G !== null && !Re();) tf(G);
	}
	function tf(e) {
		var t = fl(e.alternate, e, cd);
		e.memoizedProps = e.pendingProps, t === null ? rf(e) : G = t;
	}
	function q(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Kc(n, t, t.pendingProps, t.type, void 0, K);
				break;
			case 11:
				t = Kc(n, t, t.pendingProps, t.type.render, t.ref, K);
				break;
			case 5:
				is(t);
				var r = t;
				r === ta && (H ? (ca(r), r.tag === 5 && r.stateNode != null && (na = r.stateNode)) : (ca(r), H = !0));
			default: xl(n, t), t = G = Ni(t, cd), t = fl(n, t, cd);
		}
		e.memoizedProps = e.pendingProps, t === null ? rf(e) : G = t;
	}
	function nf(e, t, n, r) {
		ha = ma = null, is(t), ro = null, io = 0;
		var i = t.return;
		try {
			if (jc(e, i, t, n, K)) {
				ld = 1, Ec(e, Bi(n, e.current)), G = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw G = i, t;
			ld = 1, Ec(e, Bi(n, e.current)), G = null;
			return;
		}
		t.flags & 32768 ? (H || r === 1 ? e = !0 : od || K & 536870912 ? e = !1 : (ad = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = ko.current, r !== null && r.tag === 13 && (r.flags |= 16384))), af(t, e)) : rf(t);
	}
	function rf(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				af(t, ad);
				return;
			}
			e = t.return;
			var n = yl(t.alternate, t, cd);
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
	function af(e, t) {
		do {
			var n = bl(e.alternate, e);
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
	function of(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			mf();
		while (Cd !== 0);
		if (W & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === nd && (G = nd = null, K = 0), Td = t, wd = e, Ed = n, Od = a, kd = r, sf(e, t, n, s, c, l, f);
		}
	}
	function sf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Dd = s, s |= xi, pt(e, n, s, r, i, a), jd = null, (n & 335544064) === n ? (Md = Pa(e), r = 10262) : (Md = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Cf(We, function() {
			return hf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Bl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = L.T, L.T = null, i = R.p, R.p = 2, a = W, W |= 4;
			try {
				hu(e, t, n);
			} finally {
				W = a, R.p = i, L.T = r;
			}
		}
		Cd = 1, Bl ? Ad = Lp(o, e.containerInfo, Md, uf, df, lf, ff, hf, cf, null, null) : (uf(), df(), ff());
	}
	function cf(e) {
		Cd !== 0 && (0, wd.onRecoverableError)(e, { componentStack: null });
	}
	function lf() {
		Cd === 3 && (Cd = 0, Iu(Td, wd), Cd = 4);
	}
	function uf() {
		if (Cd === 1) {
			Cd = 0;
			var e = wd, t = Td, n = Ed, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = L.T, L.T = null;
				var i = R.p;
				R.p = 2;
				var a = W;
				W |= 4;
				try {
					fu = pu = !1, Mu(t, e, n), n = pp;
					var o = Gr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Wr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Kr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Ur(s, h), v = Ur(s, g);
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
					yh = !!fp, pp = fp = null;
				} finally {
					W = a, R.p = i, L.T = r;
				}
			}
			e.current = t, Cd = 2;
		}
	}
	function df() {
		if (Cd === 2) {
			Cd = 0;
			var e = wd, t = Td, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = L.T, L.T = null;
				var r = R.p;
				R.p = 2;
				var i = W;
				W |= 4;
				try {
					_u(e, t.alternate, t);
				} finally {
					W = i, R.p = r, L.T = n;
				}
			}
			Cd = 3;
		}
	}
	function ff() {
		if (Cd === 4 || Cd === 3) {
			Cd = 0;
			var e = Ad;
			Ad = null, ze();
			var t = wd, n = Td, r = Ed, i = kd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? Cd = 5 : (Cd = 0, Td = wd = null, pf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (Sd = null), vt(r), n = n.stateNode, Xe && typeof Xe.onCommitFiberRoot == "function") try {
				Xe.onCommitFiberRoot(Ye, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = L.T, a = R.p, R.p = 2, L.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					L.T = n, R.p = a;
				}
			}
			if (i = jd, o = Md, Md = null, i !== null && (jd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Ed & 3 && mf(), Af(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Pd ? Nd++ : (Nd = 0, Pd = t) : (Nd = 0, Pd = null), jf(0, !1);
		}
	}
	function pf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ja(t)));
	}
	function mf() {
		return Ad !== null && (Ad.skipTransition(), Ad = null), uf(), df(), ff(), hf();
	}
	function hf() {
		if (Cd !== 5) return !1;
		var e = wd, t = Dd;
		Dd = 0;
		var n = vt(Ed), r = L.T, a = R.p;
		try {
			R.p = 32 > n ? 32 : n, L.T = null, n = Od, Od = null;
			var o = wd, s = Ed;
			if (Cd = 0, Td = wd = null, Ed = 0, W & 6) throw Error(i(331));
			var c = W;
			if (W |= 4, Zu(o.current), Uu(o, o.current, s, n), W = c, jf(0, !1), Xe && typeof Xe.onPostCommitFiberRoot == "function") try {
				Xe.onPostCommitFiberRoot(Ye, o);
			} catch {}
			return !0;
		} finally {
			R.p = a, L.T = r, pf(e, t);
		}
	}
	function gf(e, t, n) {
		t = Bi(n, t), t = Oc(e.stateNode, t, 2), e = go(e, t, 2), e !== null && (ft(e, 2), Af(e));
	}
	function _f(e, t, n) {
		if (e.tag === 3) gf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				gf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Sd === null || !Sd.has(r))) {
					e = Bi(n, e), n = kc(2), r = go(t, n, 2), r !== null && (Ac(n, r, t, e), ft(r, 2), Af(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function vf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new td();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (sd = !0, i.add(n), e = yf.bind(null, e, t, n), t.then(e, e));
	}
	function yf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, nd === e && (K & n) === n && (ld === 4 || ld === 3 && (K & 62914560) === K && 300 > Be() - vd ? W & 2 ? fd |= n : Gd(e, 0) : fd |= n, md === K && (md = 0)), Af(e);
	}
	function bf(e, t) {
		t === 0 && (t = ut()), e = Ti(e, t), e !== null && (ft(e, t), Af(e));
	}
	function xf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), bf(e, n);
	}
	function Sf(e, t) {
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
		r !== null && r.delete(t), bf(e, n);
	}
	function Cf(e, t) {
		return Ie(e, t);
	}
	var wf = null, Tf = null, Ef = !1, Df = !1, Of = !1, kf = 0;
	function Af(e) {
		e !== Tf && e.next === null && (Tf === null ? wf = Tf = e : Tf = Tf.next = e), Df = !0, Ef || (Ef = !0, Lf());
	}
	function jf(e, t) {
		if (!Of && Df) {
			Of = !0;
			do
				for (var n = !1, r = wf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Qe(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, If(r, a));
						} else a = K, a = ot(r, r === nd ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || st(r, a) || (n = !0, If(r, a));
					}
					r = r.next;
				}
			while (n);
			Of = !1;
		}
	}
	function Mf() {
		Nf();
	}
	function Nf() {
		Df = Ef = !1;
		var e = 0;
		kf !== 0 && bp() && (e = kf);
		for (var t = Be(), n = null, r = wf; r !== null;) {
			var i = r.next, a = Pf(r, t);
			a === 0 ? (r.next = null, n === null ? wf = i : n.next = i, i === null && (Tf = n)) : (n = r, (e !== 0 || a & 3) && (Df = !0)), r = i;
		}
		Cd !== 0 && Cd !== 5 || jf(e, !1), kf !== 0 && (kf = 0);
	}
	function Pf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Qe(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = lt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = nd, n = K, n = ot(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (rd === 2 || rd === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Le(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || st(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Le(r), vt(n)) {
				case 2:
				case 8:
					n = Ue;
					break;
				case 32:
					n = We;
					break;
				case 268435456:
					n = Ke;
					break;
				default: n = We;
			}
			return r = Ff.bind(null, e), n = Ie(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Le(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Ff(e, t) {
		if (Cd !== 0 && Cd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (mf() && e.callbackNode !== n) return null;
		var r = K;
		return r = ot(e, e === nd ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (zd(e, r, t), Pf(e, Be()), e.callbackNode != null && e.callbackNode === n ? Ff.bind(null, e) : null);
	}
	function If(e, t) {
		if (mf()) return null;
		zd(e, t, !0);
	}
	function Lf() {
		Tp(function() {
			W & 6 ? Ie(He, Mf) : Nf();
		});
	}
	function Rf() {
		if (kf === 0) {
			var e = La;
			e === 0 && (e = nt, nt <<= 1, !(nt & 261888) && (nt = 256)), kf = e;
		}
		return kf;
	}
	function zf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : gn(e);
	}
	function Bf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = zf((i[Ct] || null).action), o = r.submitter;
			o && (t = (t = o[Ct] || null) ? zf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Rn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (kf !== 0) {
								var e = new FormData(i, o);
								ec(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), ec(n, {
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
	for (var Vf = 0; Vf < fi.length; Vf++) {
		var Hf = fi[Vf];
		pi(Hf.toLowerCase(), "on" + (Hf[0].toUpperCase() + Hf.slice(1)));
	}
	pi(ii, "onAnimationEnd"), pi(ai, "onAnimationIteration"), pi(oi, "onAnimationStart"), pi("dblclick", "onDoubleClick"), pi("focusin", "onFocus"), pi("focusout", "onBlur"), pi(si, "onTransitionRun"), pi(ci, "onTransitionStart"), pi(li, "onTransitionCancel"), pi(ui, "onTransitionEnd"), Bt("onMouseEnter", ["mouseout", "mouseover"]), Bt("onMouseLeave", ["mouseout", "mouseover"]), Bt("onPointerEnter", ["pointerout", "pointerover"]), Bt("onPointerLeave", ["pointerout", "pointerover"]), zt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), zt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), zt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), zt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), zt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), zt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Uf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Wf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Uf));
	function Gf(e, t) {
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
						vi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						vi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function J(e, t) {
		var n = t[Tt];
		n === void 0 && (n = t[Tt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Yf(t, e, 2, !1), n.add(r));
	}
	function Kf(e, t, n) {
		var r = 0;
		t && (r |= 4), Yf(n, e, r, t);
	}
	var qf = "_reactListening" + Math.random().toString(36).slice(2);
	function Jf(e) {
		if (!e[qf]) {
			e[qf] = !0, Lt.forEach(function(t) {
				t !== "selectionchange" && (Wf.has(t) || Kf(t, !1, e), Kf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[qf] || (t[qf] = !0, Kf("selectionchange", !1, t));
		}
	}
	function Yf(e, t, n, r) {
		switch (Eh(t)) {
			case 2:
				var i = bh;
				break;
			case 8:
				i = xh;
				break;
			default: i = Sh;
		}
		n = i.bind(null, t, n, e), i = void 0, !Dn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Xf(e, t, n, r, i) {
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
					if (s = Mt(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		wn(function() {
			var r = a, i = yn(n), s = [];
			e: {
				var c = di.get(e);
				if (c !== void 0) {
					var l = Rn, u = e;
					switch (e) {
						case "keypress": if (Nn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = tr;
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
							l = ir;
							break;
						case ii:
						case ai:
						case oi:
							l = Jn;
							break;
						case ui:
							l = ar;
							break;
						case "scroll":
						case "scrollend":
							l = Bn;
							break;
						case "wheel":
							l = or;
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
							l = nr;
							break;
						case "submit":
							l = rr;
							break;
						case "toggle":
						case "beforetoggle": l = sr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Tn(m, p), g != null && d.push(Zf(m, g, h))), f) break;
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
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== vn && (u = n.relatedTarget || n.fromElement) && (Mt(u) || u[wt])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Mt(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Gn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = nr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : z(c), h = l == null ? u : z(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Mt(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? E(c, l, $f) : null, c !== null && ep(s, u, c, d, !1), l !== null && f !== null && ep(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? z(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Dr;
					else if (xr(c)) {
						if (Or) _ = Lr;
						else {
							_ = Fr;
							var v = Pr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && pn(r.elementType) && (_ = Dr) : _ = Ir;
					if (_ &&= _(e, r)) {
						Sr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? z(r) : window, e) {
					case "focusin":
						(xr(v) || v.contentEditable === "true") && (Jr = v, Yr = r, Xr = null);
						break;
					case "focusout":
						Xr = Yr = Jr = null;
						break;
					case "mousedown":
						Zr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Zr = !1, Qr(s, n, i);
						break;
					case "selectionchange": if (qr) break;
					case "keydown":
					case "keyup": Qr(s, n, i);
				}
				var y;
				if (lr) e: {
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
				else _r ? hr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (fr && n.locale !== "ko" && (_r || b !== "onCompositionStart" ? b === "onCompositionEnd" && _r && (y = Mn()) : (kn = i, An = "value" in kn ? kn.value : kn.textContent, _r = !0)), v = Qf(r, b), 0 < v.length && (b = new Xn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = gr(n), y !== null && (b.data = y)))), (y = dr ? vr(e, n) : yr(e, n)) && (b = Qf(r, "onBeforeInput"), 0 < b.length && (v = new Xn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Bf(s, e, r, n, i);
			}
			Gf(s, t);
		});
	}
	function Zf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Qf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Tn(e, n), i != null && r.unshift(Zf(e, i, a)), i = Tn(e, t), i != null && r.push(Zf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function $f(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function ep(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Tn(n, a), l != null && o.unshift(Zf(n, l, c))) : i || (l = Tn(n, a), l != null && o.push(Zf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var tp = /\r\n?/g, np = /\u0000|\uFFFD/g;
	function rp(e) {
		return (typeof e == "string" ? e : "" + e).replace(tp, "\n").replace(np, "");
	}
	function ip(e, t) {
		return t = rp(t), rp(e) === t;
	}
	function ap(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || ln(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && ln(e, "" + r);
				else return;
				break;
			case "className":
				Jt(e, "class", r);
				break;
			case "tabIndex":
				Jt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Jt(e, n, r);
				break;
			case "style":
				fn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Jt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = gn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && ap(e, t, "name", a.name, a, null), ap(e, t, "formEncType", a.formEncType, a, null), ap(e, t, "formMethod", a.formMethod, a, null), ap(e, t, "formTarget", a.formTarget, a, null)) : (ap(e, t, "encType", a.encType, a, null), ap(e, t, "method", a.method, a, null), ap(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = gn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = _n);
				return;
			case "onScroll":
				r != null && J("scroll", e);
				return;
			case "onScrollEnd":
				r != null && J("scrollend", e);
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
				n = gn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				J("beforetoggle", e), J("toggle", e), qt(e, "popover", r);
				break;
			case "xlinkActuate":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				qt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = mn.get(n) || n, qt(e, n, r);
			else return;
		}
		Gt = !0;
	}
	function op(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				fn(e, r, o);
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
				if (typeof r == "string") ln(e, r);
				else if (typeof r == "number" || typeof r == "bigint") ln(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && J("scroll", e);
				return;
			case "onScrollEnd":
				r != null && J("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = _n);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Rt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Ct] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					Gt = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : qt(e, n, r);
				}
				return;
		}
		Gt = !0;
	}
	function sp(e, t, n) {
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
				J("error", e), J("load", e);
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
						default: ap(e, t, o, s, n, null);
					}
				}
				a && ap(e, t, "srcSet", n.srcSet, n, null), r && ap(e, t, "src", n.src, n, null);
				return;
			case "input":
				J("invalid", e);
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
						default: ap(e, t, r, d, n, null);
					}
				}
				B(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in J("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: ap(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && on(e, !!r, n, !0) : on(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in J("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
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
					default: ap(e, t, s, c, n, null);
				}
				cn(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : ap(e, t, l, r, n, null));
				return;
			case "dialog":
				J("beforetoggle", e), J("toggle", e), J("cancel", e), J("close", e);
				break;
			case "iframe":
			case "object":
				J("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Uf.length; r++) J(Uf[r], e);
				break;
			case "image":
				J("error", e), J("load", e);
				break;
			case "details":
				J("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": J("error", e), J("load", e);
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
					default: ap(e, t, u, r, n, null);
				}
				return;
			default: if (pn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && op(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ap(e, t, c, r, n, null));
	}
	var cp = {};
	function lp(e, t, n, r) {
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
						default: r.hasOwnProperty(m) || ap(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (Gt = !0), o = m;
							break;
						case "name":
							m !== f && (Gt = !0), a = m;
							break;
						case "checked":
							m !== f && (Gt = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (Gt = !0), d = m;
							break;
						case "value":
							m !== f && (Gt = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (Gt = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && ap(e, t, p, m, r, f);
					}
				}
				rn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || ap(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (Gt = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (Gt = !0), c = o;
						break;
					case "multiple": o !== l && (Gt = !0), s = o;
					default: o !== l && ap(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? on(e, !!n, n ? [] : "", !1) : on(e, !!n, t, !0)) : on(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: ap(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (Gt = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (Gt = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && ap(e, t, s, a, r, o);
				}
				sn(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : ap(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (Gt = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : ap(e, t, l, p, r, m));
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ap(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: ap(e, t, u, p, r, m);
				}
				return;
			default: if (pn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && op(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || op(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ap(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ap(e, t, f, p, r, m);
	}
	function up(e) {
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
	function dp() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && up(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && up(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var fp = null, pp = null;
	function mp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function hp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function gp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function _p(e, t, n, r) {
		return n = mp(n).createElement(e), n[St] = r, n[Ct] = t, sp(n, e, t), Ft(n), n;
	}
	function vp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var yp = null;
	function bp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== yp && (yp = e, !0) : (yp = null, !1);
	}
	var xp = typeof setTimeout == "function" ? setTimeout : void 0, Sp = typeof clearTimeout == "function" ? clearTimeout : void 0, Cp = typeof Promise == "function" ? Promise : void 0, wp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : xp, Tp = typeof queueMicrotask == "function" ? queueMicrotask : Cp === void 0 ? xp : function(e) {
		return Cp.resolve(null).then(e).catch(Ep);
	};
	function Ep(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Dp(e) {
		return e === "head";
	}
	function Op(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Uh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") Sm(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, Sm(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[kt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && Sm(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Uh(t);
	}
	function kp(e, t) {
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
	function Ap(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function jp(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Mp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Np(e) {
		return Mp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Pp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Mp(t, n, e);
	}
	function Fp(e) {
		return e.documentElement.clientHeight;
	}
	function Ip(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Lp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Fp(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += eh(f), u > rh) {
									s.length = o;
									break;
								}
								f = new Promise(Ip.bind(f)), s.push(f);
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
	function Rp(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Rp.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Rp.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Rp.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function zp(e) {
		return {
			name: e,
			group: new Rp("group", e),
			imagePair: new Rp("image-pair", e),
			old: new Rp("old", e),
			new: new Rp("new", e)
		};
	}
	function Bp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Bp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Gp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Up(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Vp, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Vp(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Bp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Gp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Up(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Hp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Hp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Up(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function Wp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Gp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = Wp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && Wp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Bp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Up(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Up(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Bp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Kp, e, void 0, void 0);
	};
	function Kp(e, t) {
		return e.tag !== 6 && (e = b(e), vm(e, t));
	}
	Bp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, qp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Kp(t[n], e); n--);
	};
	function qp(e, t) {
		return t.push(e), !1;
	}
	Bp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = mp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Jp, e, void 0, void 0));
	};
	function Jp(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Bp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0);
	};
	function Yp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Bp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Xp, e, void 0, void 0);
			for (var n = t = 0; n < Zp.length; n++) {
				var r = Zp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Zp[t++] = r;
			}
			Zp.length = t;
		}
	};
	function Xp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Zp = [], Qp = !1;
	function $p(e, t, n) {
		Zp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), Qp || (Qp = !0, ym(function() {
			Qp = !1;
			var e = Zp;
			Zp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Bp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, em, e, void 0, void 0), e;
	};
	function em(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Bp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Bp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, qp, n, void 0, void 0);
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
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || tm(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function tm(e, t, n, r, i) {
		var a = Mt(i);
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
	function nm(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Bp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		h(this._fragmentFiber.child, !1, qp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), nm(e, n);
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
			a.tag === 6 ? (a = b(a), nm(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function rm(e, t) {
		return e = b(e), im(e, t), !1;
	}
	function im(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function am(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Up(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Zp.length; i++) {
				var a = Zp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Zp[r++] = a);
			}
			Zp.length = r, n.observe(e);
		}), im(e, t));
	}
	function om(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Up(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? $p(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function sm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					sm(n), jt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function cm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[kt]) switch (t) {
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
			if (e = mm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function lm(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = mm(e.nextSibling), e === null)) return null;
		return e;
	}
	function um(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = mm(e.nextSibling), e === null)) return null;
		return e;
	}
	function dm(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function fm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function pm(e, t) {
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
	function mm(e) {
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
	var hm = null;
	function gm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return mm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function _m(e) {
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
	function vm(e, t) {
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
	function ym(e) {
		wp(function() {
			wp(function(t) {
				return e(t);
			});
		});
	}
	function bm(e, t, n) {
		switch (t = mp(n), e) {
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
	function xm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ap(e, t, r, null, cp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === _n && (e.onclick = null), jt(e);
	}
	function Sm(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		jt(e);
	}
	var Y = /* @__PURE__ */ new Map(), Cm = /* @__PURE__ */ new Set();
	function wm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Tm = R.d;
	R.d = {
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
		var e = Tm.f(), t = Ud();
		return e || t;
	}
	function Dm(e) {
		var t = Nt(e);
		t !== null && t.tag === 5 && t.type === "form" ? nc(t) : Tm.r(e);
	}
	var Om = typeof document > "u" ? null : document;
	function km(e, t, n) {
		var r = Om;
		if (r && typeof t == "string" && t) {
			var i = nn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), Cm.has(i) || (Cm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), sp(t, "link", e), Ft(t), r.head.appendChild(t)));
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
			var i = "link[rel=\"preload\"][as=\"" + nn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + nn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + nn(n.imageSizes) + "\"]")) : i += "[href=\"" + nn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Rm(e);
					break;
				case "script": a = Hm(e);
			}
			if (!(Y.has(a) || (e = D({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), Y.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(zm(a)) || t === "script" && r.querySelector(Um(a))))) {
				var o = r.createElement("link");
				sp(o, "link", e), t === "style" && (o[At] = !0, o.onload = o.onerror = function() {
					It(o);
				}), Ft(o), r.head.appendChild(o);
			}
		}
	}
	function Nm(e, t) {
		Tm.m(e, t);
		var n = Om;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + nn(r) + "\"][href=\"" + nn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Hm(e);
			}
			if (!Y.has(a) && (e = D({
				rel: "modulepreload",
				href: e
			}, t), Y.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Um(a))) return;
				}
				r = n.createElement("link"), sp(r, "link", e), Ft(r), n.head.appendChild(r);
			}
		}
	}
	function Pm(e, t, n) {
		Tm.S(e, t, n);
		var r = Om;
		if (r && e) {
			var i = Pt(r).hoistableStyles, a = Rm(e);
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
					}, n), (n = Y.get(a)) && Km(e, n);
					var c = o = r.createElement("link");
					Ft(c), sp(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Gm(o, t, r);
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
			var r = Pt(n).hoistableScripts, i = Hm(e), a = r.get(i);
			a || (a = n.querySelector(Um(i)), a || (e = D({
				src: e,
				async: !0
			}, t), (t = Y.get(i)) && qm(e, t), a = n.createElement("script"), Ft(a), sp(a, "link", e), n.head.appendChild(a)), a = {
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
			var r = Pt(n).hoistableScripts, i = Hm(e), a = r.get(i);
			a || (a = n.querySelector(Um(i)), a || (e = D({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = Y.get(i)) && qm(e, t), a = n.createElement("script"), Ft(a), sp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Lm(e, t, n, r) {
		var a = (a = Se.current) ? wm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Rm(n.href), t = Pt(a).hoistableStyles, r = t.get(n), r || (r = {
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
					var o = Pt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(zm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = Y.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, Y.set(e, o)), Vm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Hm(n), t = Pt(a).hoistableScripts, r = t.get(n), r || (r = {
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
		return "href=\"" + nn(e) + "\"";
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
			if (!0 !== t[At]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[At] = !0, t.onload = t.onerror = It.bind(null, t), sp(t, "link", n), Ft(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Hm(e) {
		return "[src=\"" + nn(e) + "\"]";
	}
	function Um(e) {
		return "script[async]" + e;
	}
	function Wm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + nn(n.href) + "\"]");
				if (r) return t.instance = r, Ft(r), r;
				var a = D({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Ft(r), sp(r, "style", a), Gm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Rm(n.href);
				var o = e.querySelector(zm(a));
				if (o) return t.state.loading |= 4, t.instance = o, Ft(o), o;
				r = Bm(n), (a = Y.get(a)) && Km(r, a), o = (e.ownerDocument || e).createElement("link"), Ft(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), sp(o, "link", r), t.state.loading |= 4, Gm(o, n.precedence, e), t.instance = o;
			case "script": return o = Hm(n.src), (a = e.querySelector(Um(o))) ? (t.instance = a, Ft(a), a) : (r = n, (a = Y.get(o)) && (r = D({}, n), qm(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Ft(a), sp(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Gm(r, n.precedence, e));
		return t.instance;
	}
	function Gm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Km(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function qm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Jm = null;
	function Ym(e, t, n) {
		if (Jm === null) {
			var r = /* @__PURE__ */ new Map(), i = Jm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Jm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[kt] || a[St] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Xm(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Zm(e, t, n) {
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
	function Qm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function $m(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function eh(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function th(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += eh(t), e.suspenseyImages.push(t)), e = sh.bind(e), t.decode().then(e, e));
	}
	function nh(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Rm(r.href), a = t.querySelector(zm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = oh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Ft(a);
					return;
				}
				a = t.ownerDocument || t, r = Bm(r), (i = Y.get(i)) && Km(r, i), a = a.createElement("link"), Ft(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), sp(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = oh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var rh = 0;
	function ih(e, t) {
		return e.stylesheets && e.count === 0 && lh(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && lh(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && rh === 0 && (rh = 62500 * dp());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && lh(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > rh ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function ah(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) lh(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function oh() {
		this.count--, ah(this);
	}
	function sh() {
		this.imgCount--, ah(this);
	}
	var ch = null;
	function lh(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ch = /* @__PURE__ */ new Map(), t.forEach(uh, e), ch = null, oh.call(e));
	}
	function uh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ch.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ch.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = oh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var dh = {
		$$typeof: P,
		Provider: null,
		Consumer: null,
		_currentValue: me,
		_currentValue2: me,
		_threadCount: 0
	};
	function fh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = dt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = dt(0), this.hiddenUpdates = dt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ph(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new fh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Ai(3, null, null, t), e.current = a, a.stateNode = e, t = Aa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, po(a), e;
	}
	function mh(e) {
		return e ? (e = Oi, e) : Oi;
	}
	function hh(e, t, n, r, i, a) {
		i = mh(i), r.context === null ? r.context = i : r.pendingContext = i, r = ho(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = go(e, r, t), n !== null && (Rd(n, e, t), _o(n, e, t));
	}
	function X(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function gh(e, t) {
		X(e, t), (e = e.alternate) && X(e, t);
	}
	function _h(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ti(e, 67108864);
			t !== null && Rd(t, e, 67108864), gh(e, 67108864);
		}
	}
	function vh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Fd();
			t = _t(t);
			var n = Ti(e, t);
			n !== null && Rd(n, e, t), gh(e, t);
		}
	}
	var yh = !0;
	function bh(e, t, n, r) {
		var i = L.T;
		L.T = null;
		var a = R.p;
		try {
			R.p = 2, Sh(e, t, n, r);
		} finally {
			R.p = a, L.T = i;
		}
	}
	function xh(e, t, n, r) {
		var i = L.T;
		L.T = null;
		var a = R.p;
		try {
			R.p = 8, Sh(e, t, n, r);
		} finally {
			R.p = a, L.T = i;
		}
	}
	function Sh(e, t, n, r) {
		if (yh) {
			var i = Ch(r);
			if (i === null) Xf(e, t, r, wh, n), Ph(e, r);
			else if (Q(i, e, t, n, r)) r.stopPropagation();
			else if (Ph(e, r), t & 4 && -1 < Nh.indexOf(e)) {
				for (; i !== null;) {
					var a = Nt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = at(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Qe(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Af(a), !(W & 6) && (bd = Be() + 500, jf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ti(a, 2), s !== null && Rd(s, a, 2), Ud(), gh(a, 2);
					}
					if (a = Ch(r), a === null && Xf(e, t, r, wh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Xf(e, t, r, null, n);
		}
	}
	function Ch(e) {
		return e = yn(e), Th(e);
	}
	var wh = null;
	function Th(e) {
		if (wh = null, e = Mt(e), e !== null) {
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
		return wh = e, null;
	}
	function Eh(e) {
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
			case "message": switch (Ve()) {
				case He: return 2;
				case Ue: return 8;
				case We:
				case Ge: return 32;
				case Ke: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Dh = !1, Z = null, Oh = null, kh = null, Ah = /* @__PURE__ */ new Map(), jh = /* @__PURE__ */ new Map(), Mh = [], Nh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Ph(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Z = null;
				break;
			case "dragenter":
			case "dragleave":
				Oh = null;
				break;
			case "mouseover":
			case "mouseout":
				kh = null;
				break;
			case "pointerover":
			case "pointerout":
				Ah.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": jh.delete(t.pointerId);
		}
	}
	function Fh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Nt(t), t !== null && _h(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Q(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Z = Fh(Z, e, t, n, r, i), !0;
			case "dragenter": return Oh = Fh(Oh, e, t, n, r, i), !0;
			case "mouseover": return kh = Fh(kh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Ah.set(a, Fh(Ah.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, jh.set(a, Fh(jh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ih(e) {
		var t = Mt(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, bt(e.priority, function() {
							vh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, bt(e.priority, function() {
							vh(n);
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
	function Lh(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = Ch(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				vn = r, n.target.dispatchEvent(r), vn = null;
			} else return t = Nt(n), t !== null && _h(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Rh(e, t, n) {
		Lh(e) && n.delete(t);
	}
	function zh() {
		Dh = !1, Z !== null && Lh(Z) && (Z = null), Oh !== null && Lh(Oh) && (Oh = null), kh !== null && Lh(kh) && (kh = null), Ah.forEach(Rh), jh.forEach(Rh);
	}
	function Bh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Dh || (Dh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, zh)));
	}
	var Vh = null;
	function Hh(e) {
		Vh !== e && (Vh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Vh === e && (Vh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Th(r || n) === null) continue;
					break;
				}
				var a = Nt(n);
				a !== null && (e.splice(t, 3), t -= 3, ec(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Uh(e) {
		function t(t) {
			return Bh(t, e);
		}
		Z !== null && Bh(Z, e), Oh !== null && Bh(Oh, e), kh !== null && Bh(kh, e), Ah.forEach(t), jh.forEach(t);
		for (var n = 0; n < Mh.length; n++) {
			var r = Mh[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Mh.length && (n = Mh[0], n.blockedOn === null);) Ih(n), n.blockedOn === null && Mh.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Ct] || null;
			if (typeof a == "function") o || Hh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Ct] || null) s = o.formAction;
					else if (Th(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Hh(n);
			}
		}
	}
	function Wh() {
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
	function Gh(e) {
		this._internalRoot = e;
	}
	Kh.prototype.render = Gh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		hh(t.current, Fd(), e, t, null, null);
	}, Kh.prototype.unmount = Gh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			hh(e.current, 2, null, e, null, null), Ud(), t[wt] = null;
		}
	};
	function Kh(e) {
		this._internalRoot = e;
	}
	Kh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = yt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Mh.length && t !== 0 && t < Mh[n].priority; n++);
			Mh.splice(n, 0, e), n === 0 && Ih(e);
		}
	};
	var qh = n.version;
	if (qh !== "19.3.1") throw Error(i(527, qh, "19.3.1"));
	R.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var Jh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: L,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Yh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Yh.isDisabled && Yh.supportsFiber) try {
			Ye = Yh.inject(Jh), Xe = Yh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Cc, s = wc, c = Tc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ph(e, 1, !1, null, null, n, r, null, o, s, c, Wh), e[wt] = t.current, Jf(e), new Gh(t);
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
// node_modules/.pnpm/lucide-react@1.86.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/archive.mjs
var M = {
	name: "archive",
	size: 24,
	node: [
		["rect", {
			width: "20",
			height: "5",
			x: "2",
			y: "3",
			rx: "1",
			key: "1wp1u1"
		}],
		["path", {
			d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",
			key: "1s80jp"
		}],
		["path", {
			d: "M10 12h4",
			key: "a56b0p"
		}]
	]
};
M.node;
var N = j(M), ee = {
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
var P = j(ee), F = {
	name: "ban",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M4.929 4.929 19.07 19.071",
		key: "196cmz"
	}]]
};
F.node;
var te = j(F), ne = {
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
var re = j(ne), I = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
I.node;
var ie = j(I), ae = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
ae.node;
var oe = j(ae), se = {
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
se.node;
var ce = j(se), le = {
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
le.node;
var ue = j(le), de = {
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
de.node;
var fe = j(de), pe = {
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
pe.node;
var L = j(pe), R = {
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
R.node;
var me = j(R), he = {
	name: "folder-open",
	size: 24,
	node: [["path", {
		d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
		key: "usdka0"
	}]]
};
he.node;
var ge = j(he), _e = {
	name: "loader-circle",
	size: 24,
	node: [["path", {
		d: "M21 12a9 9 0 1 1-6.219-8.56",
		key: "13zald"
	}]],
	aliases: ["loader-2"]
};
_e.node;
var ve = j(_e), ye = {
	name: "log-out",
	size: 24,
	node: [
		["path", {
			d: "m16 17 5-5-5-5",
			key: "1bji2h"
		}],
		["path", {
			d: "M21 12H9",
			key: "dn1m92"
		}],
		["path", {
			d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
			key: "1uf3rs"
		}]
	]
};
ye.node;
var be = j(ye), xe = {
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
xe.node;
var Se = j(xe), Ce = {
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
Ce.node;
var we = j(Ce), Te = {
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
Te.node;
var Ee = j(Te), De = {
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
De.node;
var Oe = j(De), ke = {
	name: "rotate-cw",
	size: 24,
	node: [["path", {
		d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
		key: "1p45f6"
	}], ["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}]]
};
ke.node;
var Ae = j(ke), je = {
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
je.node;
var Me = j(je), Ne = {
	name: "send",
	size: 24,
	node: [["path", {
		d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
		key: "1ffxy3"
	}], ["path", {
		d: "m21.854 2.147-10.94 10.939",
		key: "12cjpa"
	}]]
};
Ne.node;
var Pe = j(Ne), Fe = {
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
Fe.node;
var Ie = j(Fe), Le = {
	name: "upload",
	size: 24,
	node: [
		["path", {
			d: "M12 3v12",
			key: "1x0j5s"
		}],
		["path", {
			d: "m17 8-5-5-5 5",
			key: "7q97r8"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}]
	]
};
Le.node;
var Re = j(Le), ze = {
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
ze.node;
var Be = j(ze), Ve = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
Ve.node;
var He = j(Ve), Ue = /* @__PURE__ */ o(((e) => {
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
})), We = /* @__PURE__ */ o(((e, t) => {
	t.exports = Ue();
})), Ge = /* @__PURE__ */ (0, D.createContext)({});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-constant.mjs
function Ke(e) {
	let t = (0, D.useRef)(null);
	return t.current === null && (t.current = e()), t.current;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs
var qe = typeof window < "u" ? D.useLayoutEffect : D.useEffect, Je = /* @__PURE__ */ (0, D.createContext)(null);
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/array.mjs
function Ye(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function Xe(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/clamp.mjs
var Ze = (e, t, n) => n > t ? t : n < e ? e : n, Qe = {}, $e = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), et = (e) => typeof e == "object" && !!e, tt = (e) => /^0[^.\s]+$/u.test(e);
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function nt(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/noop.mjs
var rt = /* @__NO_SIDE_EFFECTS__ */ (e) => e, it = (...e) => e.reduce((e, t) => (n) => t(e(n))), at = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, ot = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return Ye(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		Xe(this.subscriptions, e);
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
}, st = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, ct = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, lt = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, ut = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, dt = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function ft(e, t, n, r) {
	return e === t && n === r ? rt : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = dt(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (dt(s + 1e-7, e, n) - i - r);
		}
		return dt(s, t, r);
	};
}
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var pt = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, mt = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), ht = /*@__PURE__*/ ft(.33, 1.53, .69, .99), gt = /*@__PURE__*/ mt(ht), _t = /*@__PURE__*/ pt(gt), vt = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * gt(e) : .5 * (2 - 2 ** (-10 * (e - 1))), yt = (e) => 1 - Math.sin(Math.acos(e)), bt = /* @__PURE__ */ mt(yt), xt = /* @__PURE__ */ pt(yt), St = /*@__PURE__*/ ft(.42, 0, 1, 1), Ct = /*@__PURE__*/ ft(0, 0, .58, 1), wt = /*@__PURE__*/ ft(.42, 0, .58, 1), Tt = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function Et(e, t) {
	return /* @__PURE__ */ Tt(e) ? e[ut(0, e.length, t)] : e;
}
// node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var Dt = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", Ot = {
	linear: rt,
	easeIn: St,
	easeInOut: wt,
	easeOut: Ct,
	circIn: yt,
	circInOut: xt,
	circOut: bt,
	backIn: gt,
	backInOut: _t,
	backOut: ht,
	anticipate: vt
}, kt = (e) => typeof e == "string", At = (e) => {
	if (/* @__PURE__ */ Dt(e)) {
		let [t, n, r, i] = e;
		return /* @__PURE__ */ ft(t, n, r, i);
	}
	return kt(e) ? Ot[e] : e;
}, jt = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, Mt;
function Nt() {
	Mt = void 0;
}
var z = {
	now: () => (Mt === void 0 && z.set(jt.isProcessing || Qe.useManualTiming ? jt.timestamp : performance.now()), Mt),
	set: (e) => {
		Mt = e, queueMicrotask(Nt);
	}
}, Pt = (e) => Math.round(e * 1e5) / 1e5, Ft = (e) => (t) => typeof t == "string" && t.startsWith(e), It = /*@__PURE__*/ Ft("--"), Lt = /*@__PURE__*/ Ft("var(--"), Rt = (e) => Lt(e) ? zt.test(e.split("/*")[0].trim()) : !1, zt = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Bt(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var Vt = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => e
}, Ht = {
	...Vt,
	transform: (e) => Ze(0, 1, e)
}, Ut = {
	...Vt,
	default: 1
}, Wt = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/is-nullish.mjs
function Gt(e) {
	return e == null;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
var Kt = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, qt = (e, t) => (n) => !!(typeof n == "string" && Kt.test(n) && n.startsWith(e) || t && !Gt(n) && Object.prototype.hasOwnProperty.call(n, t)), Jt = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(Wt);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, Yt = (e) => Ze(0, 255, e), Xt = {
	...Vt,
	transform: (e) => Math.round(Yt(e))
}, Zt = {
	test: /*@__PURE__*/ qt("rgb", "red"),
	parse: /*@__PURE__*/ Jt("red", "green", "blue"),
	transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + Xt.transform(e) + ", " + Xt.transform(t) + ", " + Xt.transform(n) + ", " + Pt(Ht.transform(r)) + ")"
}, Qt = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
};
function $t(e) {
	let t = e.length > 5 ? 2 : 1, n = Qt(e, 3, t);
	return {
		red: parseInt(Qt(e, 0, t), 16),
		green: parseInt(Qt(e, 1, t), 16),
		blue: parseInt(Qt(e, 2, t), 16),
		alpha: n ? parseInt(n, 16) / 255 : 1
	};
}
var en = {
	test: /*@__PURE__*/ qt("#"),
	parse: $t,
	transform: Zt.transform
}, tn = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), nn = /*@__PURE__*/ tn("deg"), rn = /*@__PURE__*/ tn("%"), B = /*@__PURE__*/ tn("px"), an = /*@__PURE__*/ tn("vh"), on = /*@__PURE__*/ tn("vw"), sn = {
	...rn,
	parse: (e) => rn.parse(e) / 100,
	transform: (e) => rn.transform(e * 100)
}, cn = {
	test: /*@__PURE__*/ qt("hsl", "hue"),
	parse: /*@__PURE__*/ Jt("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + rn.transform(Pt(t)) + ", " + rn.transform(Pt(n)) + ", " + Pt(Ht.transform(r)) + ")"
}, ln = {
	test: (e) => Zt.test(e) || en.test(e) || cn.test(e),
	parse: (e) => Zt.test(e) ? Zt.parse(e) : cn.test(e) ? cn.parse(e) : en.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Zt.transform(e) : cn.transform(e),
	getAnimatableNone: (e) => {
		let t = ln.parse(e);
		return t.alpha = 0, ln.transform(t);
	}
}, un = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, dn = /*@__PURE__*/ new RegExp(Wt.source), fn = /*@__PURE__*/ new RegExp(un.source, "i");
function pn(e) {
	return isNaN(e) && typeof e == "string" && (dn.test(e) || fn.test(e));
}
var mn = "number", hn = "color", gn = "var", _n = "var(", vn = "${}", yn = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
function bn(e) {
	let t = e.toString();
	return dn.test(t) || fn.test(t);
}
function xn(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(yn, (e) => (ln.test(e) ? (r.color.push(a), i.push(hn), n.push(ln.parse(e))) : e.startsWith(_n) ? (r.var.push(a), i.push(gn), n.push(e)) : (r.number.push(a), i.push(mn), n.push(parseFloat(e))), ++a, vn)).split(vn),
		indexes: r,
		types: i
	};
}
function Sn(e) {
	return xn(e).values;
}
function Cn({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === mn ? Pt(r[a]) : e === hn ? ln.transform(r[a]) : r[a];
		}
		return i;
	};
}
function wn(e) {
	return Cn(xn(e));
}
var Tn = (e) => typeof e == "number" ? 0 : ln.test(e) ? ln.getAnimatableNone(e) : e, En = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : Tn(e);
function Dn(e) {
	let t = xn(e);
	return Cn(t)(t.values.map((e, n) => En(e, t.split[n])));
}
var On = {
	test: pn,
	parse: Sn,
	createTransformer: wn,
	getAnimatableNone: Dn
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function kn(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function An({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = kn(s, r, e + 1 / 3), a = kn(s, r, e), o = kn(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function jn(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/number.mjs
var Mn = (e, t, n) => e + (t - e) * n, Nn = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, Pn = [
	en,
	Zt,
	cn
], Fn = (e) => Pn.find((t) => t.test(e));
function In(e) {
	let t = Fn(e);
	if (!t) return !1;
	let n = t.parse(e);
	return t === cn && (n = An(n)), n;
}
var Ln = (e, t) => {
	let n = In(e), r = In(t);
	if (!n || !r) return jn(e, t);
	let i = { ...n };
	return (e) => (i.red = Nn(n.red, r.red, e), i.green = Nn(n.green, r.green, e), i.blue = Nn(n.blue, r.blue, e), i.alpha = Mn(n.alpha, r.alpha, e), Zt.transform(i));
}, Rn = /* @__PURE__ */ new Set(["none", "hidden"]);
function zn(e, t) {
	return Rn.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function Bn(e, t) {
	return (n) => Mn(e, t, n);
}
function Vn(e) {
	return typeof e == "number" ? Bn : typeof e == "string" ? Rt(e) ? jn : ln.test(e) ? Ln : Gn : Array.isArray(e) ? Hn : typeof e == "object" ? ln.test(e) ? Ln : Un : jn;
}
function Hn(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => Vn(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function Un(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = Vn(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function Wn(e, t) {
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
var Gn = (e, t) => {
	let n = xn(e), r = xn(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? Rn.has(e) && !r.values.length || Rn.has(t) && !n.values.length ? zn(e, t) : it(Hn(Wn(n, r), r.values), Cn(r)) : jn(e, t);
}, Kn = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function qn(e, t) {
	let n = Kn.exec(e);
	if (!n) return;
	let r = Kn.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => Pt(Mn(a, o, e)) + i;
}
function Jn(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return Mn(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = qn(e, t);
		if (n) return n;
	}
	return Vn(e)(e, t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/order.mjs
var Yn = [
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
function Xn(e) {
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
var Zn = 40;
function Qn(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = Yn.reduce((e, t) => (e[t] = Xn(a), e), {}), { setup: s, read: c, resolveKeyframes: l, preUpdate: u, update: d, preRender: f, render: p, postRender: m } = o, h = () => {
		let a = Qe.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, Zn), 1)), n.timestamp = o, n.isProcessing = !0, s.process(n), c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), n.isProcessing = !1, r && t && (i = !1, e(h));
	}, g = () => {
		r = !0, i = !0, n.isProcessing || e(h);
	};
	return {
		schedule: Yn.reduce((e, t) => {
			let n = o[t];
			return e[t] = (e, t = !1, i = !1) => (r || g(), n.schedule(e, t, i)), e;
		}, {}),
		cancel: (e) => {
			for (let t = 0; t < Yn.length; t++) o[Yn[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/frame.mjs
var { schedule: V, cancel: $n, steps: er } = /* @__PURE__ */ Qn(typeof requestAnimationFrame < "u" ? requestAnimationFrame : rt, !0, jt), tr = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => V.update(t, e),
		stop: () => $n(t),
		now: () => jt.isProcessing ? jt.timestamp : z.now()
	};
}, nr = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, rr = 2e4;
function ir(e, t = 50, n = rr, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function ar(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(ir(o), rr);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ ct(s)
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var or = 100, sr = 10, cr = 1, lr = 800, ur = .3, dr = .3, fr = .01, pr = 2, mr = .005, hr = .5, gr = .01, _r = 10, vr = .05, yr = (e) => e < 0 ? 1 / Math.max(1 + e, vr) : Math.max(1 - e, vr);
function br(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return Cr((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function xr(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var Sr = 12;
function Cr(e, t, n) {
	let r = n;
	for (let n = 1; n < Sr; n++) r -= e(r) / t(r);
	return r;
}
var wr = .001;
function Tr({ duration: e = lr, bounce: t = ur }) {
	let n, r, i = yr(t);
	e = Ze(gr, _r, /* @__PURE__ */ ct(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = xr(t, i), o = Math.exp(-r);
		return wr - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = xr(t * t, i);
		return (-n(t) + wr > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = Cr(n, r, a), s = o * br(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ st(e)
	};
}
var Er = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function Dr(e, t) {
	if (Er(e, t)) return e;
}
function Or(e) {
	let t = Dr(e.stiffness), n = Dr(e.damping, !0), r = Dr(e.mass), i = {
		...e,
		stiffness: t ?? or,
		damping: n ?? sr,
		mass: r ?? cr,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = yr(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * br(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, Tr(i)), i.isResolvedFromDuration = !0;
		Er(i.stiffness) && Er(i.damping, !0) || (i.stiffness = or, i.damping = sr);
	}
	return i;
}
function kr(e = dr, t = ur) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = Or({ ...n }), f = (e) => u ? 0 : -/* @__PURE__ */ ct(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ ct(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? fr : pr), g.restDelta = n.restDelta || (e ? mr : hr);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = xr(m, p), t = {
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
		velocity: (e) => /* @__PURE__ */ st(y(e)),
		next: (e) => {
			let t = v(e);
			if (u) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ st(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(ir(S), rr), t = nr((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var Ar = /* @__PURE__ */ Object.assign(kr, { applyToOptions: (e) => {
	let t = ar(e, 100, kr);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ st(t.duration), e.type = "keyframes", e;
} });
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function jr({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = Ar({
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
function Mr(e, t, n) {
	let r = [], i = Qe.mix || Jn, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = it(Array.isArray(t) ? t[o] || rt : t, a)), r.push(a);
	}
	return r;
}
function Nr(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = Mr(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ at(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(Ze(e[0], e[a - 1], t)) : l;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function Pr(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ at(0, t, r);
		e.push(Mn(n, 1, i));
	}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function Fr(e) {
	let t = [0];
	return Pr(t, e.length - 1), t;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function Ir(e, t) {
	return e.map((e) => e * t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function Lr(e, t) {
	return e.map(() => t || wt).splice(0, e.length - 1);
}
function Rr({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }) {
	let a = typeof t[0] == "number" ? void 0 : i, o = /* @__PURE__ */ Tt(r) ? r.map(At) : At(r) || wt, s = {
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
		let r = n && n.length === t.length ? n : Fr(t), i = r[c] * e, a = r[c + 1] * e, l = t[c], u = t[c + 1], d = Array.isArray(o) ? o[c] : o, f = (Qe.mix || Jn)(l, u), p = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (s.value = c && t < i ? f(0) : c < p && (t >= a || !e) ? typeof u == "number" ? u : f(1) : f(d(t >= a || !e ? 1 : t <= i ? 0 : (t - i) / (a - i))), s.done = t >= e, s)
		};
	}
	let l = Nr(Ir(n && n.length === t.length ? n : Fr(t), e), t, {
		ease: Array.isArray(o) ? o : Lr(t, o),
		mixer: a
	});
	return {
		calculatedDuration: e,
		next: (t) => (s.value = l(t), s.done = t >= e, s)
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
var zr = 5;
function Br(e, t, n) {
	let r = Math.max(t - zr, 0);
	return /* @__PURE__ */ lt(n - e(r), t - r);
}
function Vr(e, t, n = 0) {
	return t <= 0 ? n : e.velocity ? e.velocity(t) : Br((t) => e.next(t).value, t, e.next(t).value);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function Hr(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var Ur = {
	decay: jr,
	inertia: jr,
	tween: Rr,
	keyframes: Rr,
	spring: Ar
};
function Wr(e) {
	typeof e.type == "string" && (e.type = Ur[e.type]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var Gr = 40, Kr = (e, t) => t - e > Gr && !Qe.useManualTiming ? t : e;
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function qr(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: z.now(),
		frameTimestamp: jt.timestamp,
		frameIsProcessing: jt.isProcessing
	};
}
function Jr(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...qr("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
function Yr(e, t) {
	let n = globalThis.__MOTION_INSPECT__;
	if (n) try {
		n({
			...qr("layout-animation-start", e),
			node: t
		});
	} catch {}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var Xr = class {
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
}, Zr = (e) => e / 100, Qr = (e) => Math.round(e * 1e4) / 1e4, $r = class extends Xr {
	constructor(e) {
		super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
			done: !1,
			value: void 0
		}, this.stop = () => {
			let { motionValue: e } = this.options, t = z.now();
			e && e.updatedAt !== t && this.tick(e.updatedAt = t), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
		}, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), Jr(this, this.options);
	}
	initAnimation() {
		let { options: e } = this;
		Wr(e);
		let { type: t = Rr, repeat: n = 0, repeatDelay: r = 0, repeatType: i, velocity: a = 0 } = e, { keyframes: o } = e, s = t || Rr;
		this.mixKeyframes = void 0, s !== Rr && typeof o[0] != "number" && (this.mixKeyframes = it(Zr, e.mixer?.(o[0], o[1]) || Jn(o[0], o[1])), o = [0, 100]);
		let c = s(o === e.keyframes ? e : {
			...e,
			keyframes: o
		});
		i === "mirror" && (this.mirroredGenerator = s({
			...e,
			keyframes: [...o].reverse(),
			velocity: -a
		})), c.calculatedDuration === null && (c.calculatedDuration = ir(c));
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
		this.startTime === this.pendingStartTime && (this.startTime = Kr(this.startTime, e)), this.pendingStartTime = void 0, this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
		let u = this.currentTime - a * (this.playbackSpeed >= 0 ? 1 : -1), d = this.playbackSpeed >= 0 ? u < 0 : u > r;
		this.currentTime = Math.max(u, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = r);
		let f = this.generate(this.currentTime, d), { done: p } = f;
		d || (p = this.playbackSpeed >= 0 ? i < 1e400 ? this.currentTime >= r : p : this.currentTime <= 0);
		let m = this.holdTime === null && (this.state === "finished" || this.state === "running" && p);
		return m && s !== jr && (f.value = Hr(o, this.options, l, this.speed)), c && c(f.value), m && this.finish(), f;
	}
	at(e) {
		return this.holdTime ?? Qr((e - this.startTime) * this.playbackSpeed);
	}
	sampleAt(e, t) {
		let { options: n, totalDuration: r } = this, i = this.at(e) - (n.delay || 0);
		return i >= r && n.type !== jr ? Hr(n.keyframes, n, t ? void 0 : n.finalKeyframe) : this.generate(Math.max(i, 0), i < 0).value;
	}
	generate(e, t) {
		let { generator: n, totalDuration: r, mixKeyframes: i, mirroredGenerator: a, resolvedDuration: o } = this, { keyframes: s, repeat: c, repeatType: l, repeatDelay: u } = this.options, d = e, f = n;
		if (c) {
			let t = Math.min(e, r) / o, n = Math.floor(t), i = t % 1;
			!i && t >= 1 && (i = 1), i === 1 && n--, n = Math.min(n, c + 1), n % 2 && (l === "reverse" ? (i = 1 - i, u && (i -= u / o)) : l === "mirror" && (f = a)), d = Ze(0, 1, i) * o;
		}
		let p;
		return t ? (this.delayState.value = s[0], p = this.delayState) : p = f.next(d), i && !t && (p.value = i(p.value)), p;
	}
	get duration() {
		return /* @__PURE__ */ ct(this.calculatedDuration);
	}
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ ct(this.options.delay ?? 0);
	}
	get time() {
		return /* @__PURE__ */ ct(this.currentTime);
	}
	set time(e) {
		this.state === "finished" && this.updateFinished(), e = /* @__PURE__ */ st(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
	}
	getGeneratorVelocity() {
		return Vr(this.generator, this.currentTime, this.options.velocity);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		let t = this.playbackSpeed !== e;
		t && this.driver && this.updateTime(z.now()), this.playbackSpeed = e, t && this.driver && (this.time = /* @__PURE__ */ ct(this.currentTime));
	}
	play() {
		if (this.isStopped) return;
		let { driver: e = tr, startTime: t } = this.options;
		this.driver ||= e((e) => this.tick(e)), this.options.onPlay?.();
		let n = this.driver.now();
		this.state === "finished" ? (this.updateFinished(), this.startTime = n) : this.holdTime === null ? this.startTime ||= t ?? (this.pendingStartTime = n) : this.startTime = n - this.holdTime / (this.playbackSpeed || 1), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
	}
	pause() {
		this.state = "paused", this.updateTime(z.now()), this.holdTime = this.currentTime;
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
}, ei = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function ti(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(Wt) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!ei.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var ni = /\b([a-z-]*)\(.*?\)/gu, ri = {
	...On,
	getAnimatableNone: (e) => {
		let t = e.match(ni);
		return t ? t.map(ti).join(" ") : e;
	}
}, ii = {
	...On,
	getAnimatableNone: (e) => {
		let t = On.parse(e);
		return On.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
			...e,
			alpha: 1
		} : e));
	}
}, ai = {
	...Vt,
	transform: Math.round
}, oi = {
	rotate: nn,
	pathRotation: nn,
	rotateX: nn,
	rotateY: nn,
	rotateZ: nn,
	scale: Ut,
	scaleX: Ut,
	scaleY: Ut,
	scaleZ: Ut,
	skew: nn,
	skewX: nn,
	skewY: nn,
	distance: B,
	translateX: B,
	translateY: B,
	translateZ: B,
	x: B,
	y: B,
	z: B,
	perspective: B,
	transformPerspective: B,
	opacity: Ht,
	originX: sn,
	originY: sn,
	originZ: B
}, si = {
	borderWidth: B,
	borderTopWidth: B,
	borderRightWidth: B,
	borderBottomWidth: B,
	borderLeftWidth: B,
	borderRadius: B,
	borderTopLeftRadius: B,
	borderTopRightRadius: B,
	borderBottomRightRadius: B,
	borderBottomLeftRadius: B,
	width: B,
	maxWidth: B,
	height: B,
	maxHeight: B,
	top: B,
	right: B,
	bottom: B,
	left: B,
	inset: B,
	insetBlock: B,
	insetBlockStart: B,
	insetBlockEnd: B,
	insetInline: B,
	insetInlineStart: B,
	insetInlineEnd: B,
	padding: B,
	paddingTop: B,
	paddingRight: B,
	paddingBottom: B,
	paddingLeft: B,
	paddingBlock: B,
	paddingBlockStart: B,
	paddingBlockEnd: B,
	paddingInline: B,
	paddingInlineStart: B,
	paddingInlineEnd: B,
	margin: B,
	marginTop: B,
	marginRight: B,
	marginBottom: B,
	marginLeft: B,
	marginBlock: B,
	marginBlockStart: B,
	marginBlockEnd: B,
	marginInline: B,
	marginInlineStart: B,
	marginInlineEnd: B,
	fontSize: B,
	backgroundPositionX: B,
	backgroundPositionY: B,
	...oi,
	zIndex: ai,
	fillOpacity: Ht,
	strokeOpacity: Ht,
	numOctaves: ai
}, ci = {
	...si,
	color: ln,
	backgroundColor: ln,
	outlineColor: ln,
	fill: ln,
	stroke: ln,
	borderColor: ln,
	borderTopColor: ln,
	borderRightColor: ln,
	borderBottomColor: ln,
	borderLeftColor: ln,
	filter: ri,
	WebkitFilter: ri,
	mask: ii,
	WebkitMask: ii
}, li = (e) => ci[e], ui = /*@__PURE__*/ new Set([ri, ii]), di, fi, pi;
function mi(e, t) {
	if (e === di && t === fi) return pi;
	let n = li(e);
	return ui.has(n) || (n = On), pi = n.getAnimatableNone ? n.getAnimatableNone(t) : void 0, di = e, fi = t, pi;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function hi(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
var gi = (e) => e * 180 / Math.PI, _i = (e) => yi(gi(Math.atan2(e[1], e[0]))), vi = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: _i,
	rotateZ: _i,
	skewX: (e) => gi(Math.atan(e[1])),
	skewY: (e) => gi(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, yi = (e) => (e %= 360, e < 0 && (e += 360), e), bi = _i, xi = (e) => Math.hypot(e[0], e[1]), Si = (e) => Math.hypot(e[4], e[5]), Ci = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: xi,
	scaleY: Si,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (xi(e) + Si(e)) / 2,
	rotateX: (e) => yi(gi(Math.atan2(e[6], e[5]))),
	rotateY: (e) => yi(gi(Math.atan2(-e[2], e[0]))),
	rotateZ: bi,
	rotate: bi,
	skewX: (e) => gi(Math.atan(e[4])),
	skewY: (e) => gi(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function wi(e) {
	return +!!e.includes("scale");
}
function Ti(e, t) {
	if (!e || e === "none") return wi(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return wi(t);
	let r = (n[1] ? Ci : vi)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var Ei = (e, t) => {
	let { transform: n = "none" } = getComputedStyle(e);
	return Ti(n, t);
}, Di = [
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
], Oi = /* @__PURE__ */ new Set([...Di, "pathRotation"]), ki = (e) => e === Vt || e === B, Ai = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), ji = /* @__PURE__ */ Di.filter((e) => !Ai.has(e));
function Mi(e) {
	let t = [];
	return ji.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = +!!n.startsWith("scale");
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var Ni = /* @__PURE__ */ new Set(["bottom", "right"]);
function Pi(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var Fi = ({ transform: e }) => Ti(e, "x"), Ii = ({ transform: e }) => Ti(e, "y"), Li = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => Pi(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => Pi(e, i, "y", t, n, r),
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
	x: Fi,
	y: Ii,
	translateX: Fi,
	translateY: Ii
}, Ri = /* @__PURE__ */ new Set(), zi = !1, Bi = !1, Vi = !1;
function Hi() {
	if (Bi) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		Ri.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), Ni.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = Mi(e);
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
	Bi = !1, zi = !1, Ri.forEach((e) => e.complete(Vi)), Ri.clear();
}
function Ui() {
	Ri.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (Bi = !0);
	});
}
function Wi() {
	Vi = !0, Ui(), Hi(), Vi = !1;
}
function Gi(e, t, n) {
	if (typeof e == "string") {
		if ($e(e) || tt(e)) return parseFloat(e);
		if (!On.test(e) && On.test(n)) return mi(t, n);
	}
	return e ?? void 0;
}
var Ki = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (Ri.add(this), zi || (zi = !0, V.read(Ui), V.resolveKeyframes(Hi))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = Gi(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]);
		}
		hi(e);
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Ri.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (Ri.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
}, qi = (e) => e.startsWith("--");
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/style-set.mjs
function Ji(e, t, n) {
	qi(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var Yi = {};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function Xi(e, t) {
	let n = /* @__PURE__ */ nt(e);
	return () => Yi[t] ?? n();
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var Zi = /* @__PURE__ */ Xi(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Qi = /*@__PURE__*/ Xi(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), $i = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, ea = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ $i([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ $i([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ $i([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ $i([
		.33,
		1.53,
		.69,
		.99
	])
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function ta(e, t) {
	if (e) return typeof e == "function" ? Qi() ? nr(e, t) : "ease-out" : /* @__PURE__ */ Dt(e) ? $i(e) : Array.isArray(e) ? e.map((e) => ta(e, t) || ea.easeOut) : ea[e];
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function na(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o = "loop", ease: s = "easeOut", times: c } = {}, l = void 0) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = ta(s, i);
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
function H(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function ra({ type: e, ...t }) {
	return H(e) && Qi() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var ia = class extends Xr {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a = !1, finalKeyframe: o, onComplete: s } = e;
		this.isPseudoElement = !!i, this.allowFlatten = a, this.options = e;
		let c = ra(e);
		this.animation = na(t, n, r, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
			if (this.animation.onfinish = null, this.finishedTime = this.time, !i) {
				let e = Hr(r, this.options, o, this.speed);
				this.updateMotionValue?.(e), Ji(t, n, e), this.animation.cancel();
			}
			s?.(), this.notifyFinished();
		}, Jr(this, e, c);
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
		return /* @__PURE__ */ ct(Number(e));
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ ct(e);
	}
	get time() {
		return /* @__PURE__ */ ct(Number(this.animation.currentTime) || 0);
	}
	set time(e) {
		let t = this.finishedTime !== null;
		this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ st(e), t && (this.animation.pause(), this.updateFinished());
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
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = this.onFinish = null, e && Zi() ? (this.animation.timeline = e, t?.(this.animation), rt) : n(this);
	}
}, aa = {
	anticipate: vt,
	backInOut: _t,
	circInOut: xt
};
function oa(e) {
	return e in aa;
}
function sa(e) {
	typeof e.ease == "string" && oa(e.ease) && (e.ease = aa[e.ease]);
}
var ca = class extends ia {
	constructor(e) {
		sa(e), Wr(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
	}
	elapsed() {
		return this.state === "running" ? (z.now() - this.startTime) * this.speed : this.time * 1e3;
	}
	sample(e) {
		if (!this.sampler) {
			let { motionValue: e, onUpdate: t, onComplete: n, onPlay: r, onStop: i, element: a, ...o } = this.options;
			this.sampler = new $r({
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
		let { speed: i } = this, a = this.elapsed(), o = this.state === "running" && i ? Ze(0, 10, a) : 0, s = this.sample(a);
		n && r && Ji(n, r, s), t.setWithVelocity(this.sample(a - o * Math.sign(i)), s, o / Math.abs(i || 1));
	}
}, la = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (On.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function ua(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function da(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = la(i, t), s = la(a, t);
	return !o || !s ? !1 : ua(e) || (n === "spring" || H(n)) && r;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function fa(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
var pa = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), ma = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function ha(e) {
	for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && ma.test(e[t])) return !0;
	return !1;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs
var ga = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), _a = /* @__PURE__ */ new Set([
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
]), va = () => !Qe.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function ya(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o, keyframes: s } = e;
	if (!n || !(pa.has(n) || _a.has(n))) return !1;
	let c = t?.owner?.current;
	if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
	let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
	return va() && (pa.has(n) || _a.has(n) && ha(s)) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && a !== 0 && o !== "inertia" && !ga(e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
var ba = (e, t) => t && typeof e == "number" ? t.transform(e) : e, xa = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, Sa = Di.length, Ca = {}, wa = (e, t, n = ba(t, oi[e])) => (Ca[e] || (Ca[e] = (xa[e] || e) + "(")) + n + ")", Ta = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function Ea(e, t, n) {
	let r = "";
	for (let i = 0; i < Sa; i++) {
		let a = Di[i], o = e[a];
		if (o === void 0) continue;
		let s = n && (t[a] = ba(o, si[a]));
		Ta(a, o) || (r += wa(a, o, s || void 0) + " ");
	}
	let i = e.pathRotation;
	return i && (r += wa("rotate", i)), r = r.trim(), n ? n(t, r) : r || "none";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs
var Da = /* @__PURE__ */ new WeakMap(), Oa = 200, ka = .001, Aa = .1, ja = .001, Ma = 100, Na = 100, Pa = /* @__PURE__ */ new Set([
	"linear",
	"easeIn",
	"easeOut",
	"easeInOut"
]), Fa = (e) => Pa.has(e), Ia = /* @__PURE__ */ new WeakMap(), La = (e, t) => {
	let n = Ia.get(e);
	return n?.[0] !== t && (n = [t, "linear(" + Fr(Array(t + 1)).map((t) => Qr(e(t)) + " " + Qr(t * 100) + "%") + ")"], Ia.set(e, n)), n[1];
}, Ra = (e, t) => Math.min(Oa, Math.max(2, Math.ceil((t - e) / 10))), za = (e, t) => Math.abs(e - t) <= ka, Ba = (e, t) => e - t, Va = (e, t, n) => Fr(Array(n + 1)).map((n) => Mn(e, t, n)), Ha = (e) => e.motionValue.owner, Ua = (e) => Da.get(e), Wa = ({ state: e }) => e === "idle" || e === "finished", Ga = (e, t) => e.latestValues ? e.latestValues[t] : e.getValue(t)?.get(), Ka = ({ name: e, motionValue: t }) => e && Di.includes(e) && t?.owner?.current instanceof HTMLElement && va() && Qi();
function qa(e) {
	let t = Ha(e), { onUpdate: n, transformTemplate: r } = t.getProps();
	return !e.isHandoff && !n && !e.hasOnUpdate && !r && e.type !== "inertia" && (Ga(t, "transform") || "none") === "none" && !Ga(t, "pathRotation") && !t.projection?.isProjecting() && !ga(e);
}
var Ja = class {
	constructor(e, t, n, r) {
		this.element = e, this.update = t, this.makeDriver = n, this.animation = r;
	}
	get js() {
		return this.driver ||= this.makeDriver(this.update);
	}
	now() {
		return this.driver || this.makeDriver !== tr ? this.js.now() : jt.isProcessing ? jt.timestamp : z.now();
	}
	start(e = !0) {
		let t = Ua(this.element);
		!t || t.isJS ? this.js.start(e) : t.schedule(!1, !e);
	}
	stopJS() {
		this.driver?.stop();
	}
	stop() {
		this.stopJS();
		let e = Ua(this.element);
		e && !e.isFinishing && e.release(this.animation);
	}
}, Ya, Xa = class extends $r {
	constructor(e) {
		let t = Ha(e).current, { driver: n = tr } = e, r, i = qa(e);
		e.driver = (e) => new Ja(t, e, n, r), super(e), r = this;
		let a = this.driver;
		a && (a.animation = this), this.canAccelerate = i;
		let { stop: o } = this;
		this.stop = () => {
			this.isAccelerated() && this.sync(), o();
		};
	}
	offsets() {
		let { keyframes: e, times: t } = this.options;
		return t || (this.offsetsOf !== e && (this.offsetsOf = e, this.cachedOffsets = Fr(e)), this.cachedOffsets);
	}
	get group() {
		return Ua(Ha(this.options).current);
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
		return this.isAccelerated() ? this.sampleAt(z.now()) : void 0;
	}
	tween() {
		let { keyframes: e, type: t, repeat: n, delay: r = 0 } = this.options, i = -1;
		if (n || t !== Rr || this.holdTime !== null) return;
		for (let t = 1; t < e.length; t++) if (e[t] !== e[t - 1]) {
			if (i >= 0) return;
			i = t - 1;
		}
		let { ease: a } = this.options;
		/* @__PURE__ */ Tt(a) && (a = a[i]);
		let o = this.offsets(), s = (e) => this.startTime + (r + o[e] * this.totalDuration) / this.speed;
		if (i >= 0) {
			let e = /* @__PURE__ */ Dt(a) ? $i(a) : Fa(a) ? ea[a] : At(a);
			return [
				s(i),
				s(i + 1),
				typeof e == "string" || za(e(0), 0) && za(e(1), 1) ? e : void 0
			];
		}
	}
	boundaries(e, t) {
		let { startTime: n, speed: r, resolvedDuration: i, options: a } = this, { delay: o = 0, repeat: s = 0, repeatDelay: c = 0, repeatType: l, type: u } = a, d = (u || Rr) === Rr ? this.offsets() : [0, 1], f = n + o / r, p = [];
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
		let e = z.now(), t = this.sampleAt(e, !0);
		this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(e - 10, !0) : t, t, 10);
	}
	play() {
		this.isStopped || ((this.group || $a(Ha(this.options))).tracks.add(this), super.play());
	}
	pause() {
		super.pause(), this.isAccelerated() && this.group.schedule(!1);
	}
	complete() {
		super.complete();
		let { group: e } = this;
		e && !e.isJS && this.tick(z.now());
	}
	get time() {
		return this.isAccelerated() ? /* @__PURE__ */ ct(Ze(0, this.totalDuration, this.at(z.now()) - (this.options.delay || 0))) : super.time;
	}
	set time(e) {
		(Ya ??= Object.getOwnPropertyDescriptor($r.prototype, "time").set).call(this, e);
	}
	attachTimeline(e) {
		return this.canAccelerate = !1, this.group?.demote(!0), super.attachTimeline(e);
	}
}, Za, Qa = (e) => {
	Za || queueMicrotask(() => {
		let e = Za;
		Za = void 0, e.forEach((e) => e());
	}), (Za ||= []).push(e);
};
function $a(e) {
	let t = e.current, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = {}, a = [], o = /* @__PURE__ */ new Map(), s = [], c = !1, l = !1, u = !1, d = !1, f = -1e400, p, m = 1e400, h, g = (e) => {
		for (let t of n) if (t.name === e) return !0;
	}, _ = (t, n) => {
		let o = {};
		for (let s of t === void 0 ? Di : a) {
			let a = r.get(s), c = t === void 0 ? Ga(e, s) : a ? a.sampleAt(n > t && !a.timing()[1] ? n : t) : i[s];
			c !== void 0 && (o[s] = c);
		}
		return o;
	}, v = (e, t) => {
		let n = "";
		for (let r in e) {
			let i = e[r];
			t && Ta(r, i) || (n += wa(r, i) + " ");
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
		e.startTime = z.now() + t, n < 1e400 && (e.onfinish = () => {
			r.isDone = !0, s.some((e) => e.end === 1e400) && (x(e), s = s.filter((e) => e !== r)), P.schedule(!1);
		}), e.oncancel = () => s.includes(r) && P.demote(), s.push(r);
	}, T = (e, t, n) => {
		let r = (t, n) => Math.abs(e(n) - e(t)), i = r(t, n);
		for (; n - t > .01;) {
			let e = (t + n) / 2;
			r(t, e) > r(e, n) ? n = e : t = e;
		}
		return r(t, n) > i / 2 ? [t, n] : [];
	}, E = (e, t, n, r) => {
		let i = Ra(t, n);
		if (r.length * 4 > i) return;
		let a;
		for (let r of e) {
			let e = r.numberAt(t), i = (r.numberAt((t + n) / 2) - e) / (r.numberAt(n) - e);
			if (i === i) {
				if (a === void 0) a = i;
				else if (!za(i, a)) return;
			}
		}
		let o = Va(t, n, i).concat(r).sort(Ba), s = (e) => /* @__PURE__ */ at(t, n, e), c, l;
		for (let n of e) {
			let e = n.numberAt(t), r = o.map((t) => n.numberAt(t) - e), i = r[r.length - 1], a = r.some((e) => Math.abs(e) * ka > Math.abs(i)) ? 0 : i, s = r.map((e) => a ? e / a : e);
			if (a && !c) c = s, l = (t) => (n.numberAt(t) - e) / a;
			else if (s.some((e, t) => !za(e, a && c[t]))) return;
		}
		if (!c || c.every((e, t) => za(e, s(o[t])))) return "linear";
		let u = [], d = (e, t = l(e)) => u.push(Qr(t) + " " + Qr(s(e) * 100) + "%");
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
		let c = (e, t) => a.every((n) => !(Math.abs(n.numberAt((e + t) / 2) - (n.numberAt(e) + n.numberAt(t)) / 2) > (n.name.startsWith("scale") ? ja : Aa))), l = (t, n, r) => {
			if (n - t < 1 || c(t, n)) i.push(n);
			else if (r < 4) l(t, (t + n) / 2, r + 1), l((t + n) / 2, n, r + 1);
			else {
				for (let r of e) i.push(...T((e) => r.numberAt(e), t, n));
				i.push(n);
			}
		}, u = s > o ? Va(o, s, Math.ceil((s - o) / 100)) : [];
		u.push(n);
		for (let e of r) u.push(e, Math.min(e + .01, n));
		let d = t;
		for (let e of u.sort(Ba)) e > d && l(d, e, 0), d = e;
		return i.sort(Ba);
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
		return s || (u.offset = c.map((e) => /* @__PURE__ */ at(t, n, e))), l.every((e) => e === l[0]) && (b(_(t, a)), u = null), C(u, {
			...i,
			duration: n - t,
			easing: s || "linear"
		});
	}, A = (e) => {
		let t = z.now() + e;
		t < m && (clearTimeout(p), m = t, p = setTimeout(() => {
			m = 1e400, P.schedule(!1);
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
		i = {}, a = Di.filter((t) => {
			if (r.has(t)) return !0;
			let n = i[t] = Ga(e, t);
			return n !== void 0 && !Ta(t, n);
		}), S(!1);
		let m = !l && O(d);
		try {
			if (c > t) {
				let e;
				if (m && m[1] > t) {
					let [n, r, i] = m;
					if (n - t > Na) return d.forEach((e) => e.sync()), A(h = n - t - Na), !0;
					e = typeof i == "string" ? i : i ? La(i, Ra(n, r)) : E(d, n, r, []), e && w(k(d, n, r, e, {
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
	}, M = (e, t) => {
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
	}, N = () => !n.size && (u = !0, Ua(t) === P && Da.delete(t), P.isJS || S(), !0), ee = () => {
		let t = z.now();
		if (P.isJS || (P.isFinishing = !0, n.forEach((n) => {
			let [r, a] = n.timing();
			n.state === "running" && n.speed > 0 && !a && r <= t + 1 && (n.complete(), i[n.name] = Ga(e, n.name), o.has(n) || (c = !0));
		}), P.isFinishing = !1), l = !1, u || (n.forEach((e) => Wa(e) && n.delete(e)), N())) return;
		for (let e of n) if (!e.canAccelerate) return P.demote(!0);
		P.isJS && (P.isJS = !1, c = !0, n.forEach((e) => e.stopJS()));
		let r = c, a = d;
		if (c = d = !1, r || !M(t, a)) {
			if (a) {
				if (t - f < Ma) return P.demote();
				f = t;
			}
			if (!j(t)) return P.demote();
		} else if (h !== void 0 && !a) return;
		n.forEach((e) => e.timing()[0] === 1e400 && e.sync());
	}, P = {
		tracks: n,
		isJS: !1,
		isFinishing: !1,
		schedule(e, t) {
			u || (c ||= e, d ||= !!t, l || (l = !0, jt.isProcessing ? V.render(ee, !1, !0) : Qa(ee)));
		},
		release(e) {
			Wa(e) && n.delete(e), N() || P.schedule(!0);
		},
		check() {
			if (!P.isJS) {
				for (let t in i) if (Ga(e, t) !== i[t] && !g(t)) return P.schedule(!0, !0);
			}
		},
		demote(e) {
			if (!(P.isJS || u)) return n.forEach((t) => {
				t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
			}), P.isJS = !0, o = /* @__PURE__ */ new Map(), S(), n.forEach((e) => e.state === "running" && e.js?.start()), !0;
		}
	};
	return Da.set(t, P), P;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
var eo = class extends Xr {
	constructor(e) {
		super(), this.stop = () => {
			this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
		}, this.createdAt = z.now();
		let { keyframes: t, name: n, motionValue: r, element: i } = e, a = e;
		a.autoplay ??= !0, a.delay ??= 0, a.type ??= "keyframes", a.repeat ??= 0, a.repeatDelay ??= 0, a.repeatType ??= "loop";
		let o = i?.KeyframeResolver || Ki;
		this.keyframeResolver = new o(t, (e, t, n) => this.onKeyframesResolved(e, t, a, !n), n, r, i), this.keyframeResolver?.scheduleResolve();
	}
	onKeyframesResolved(e, t, n, r) {
		this.keyframeResolver = void 0;
		let { name: i, type: a, velocity: o, delay: s, isHandoff: c, onUpdate: l } = n;
		this.resolvedAt = z.now();
		let u = da(e, i, a, o);
		u || ((Qe.instantAnimations || !s) && l?.(Hr(e, n, t)), e[0] = e[e.length - 1], fa(n), n.repeat = 0);
		let { onComplete: d } = n;
		n.finalKeyframe = t, n.keyframes = e, n.onComplete = () => {
			d?.(), this.notifyFinished();
		};
		let f = u && !c && ya(n), p = !f && Ka(n);
		r && (f || p || this.resolvedAt !== this.createdAt) && (n.startTime ??= Kr(this.createdAt, this.resolvedAt));
		let m;
		if (f) {
			n.element = n.motionValue?.owner?.current;
			try {
				m = new ca(n);
			} catch {
				m = new $r(n);
			}
		} else m = p ? new Xa(n) : new $r(n);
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
		return this._animation || (this.keyframeResolver?.resume(), Wi()), this._animation;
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
}, to = class {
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
		return no(this.animations, "duration");
	}
	get iterationDuration() {
		return no(this.animations, "iterationDuration");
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
function no(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var ro = class extends to {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs
function io(e, t, n, r = 0, i = 1) {
	let a = Array.from(e).sort((e, t) => e.sortNodePosition(t)).indexOf(t), o = e.size, s = (o - 1) * r;
	return typeof n == "function" ? n(a, o) : i === 1 ? a * r : s - a * r;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/index.mjs
var ao = 30, oo = (e) => !isNaN(parseFloat(e)), so = { current: void 0 }, co = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e) => {
			let t = z.now();
			if (this.updatedAt !== t && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
		}, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = z.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = oo(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? this.onChangeSubscribe(t) : ((n = this.events)[e] || (n[e] = new ot())).add(t);
	}
	onChangeSubscribe(e) {
		let { events: t } = this;
		return !t.change && !this.changeSubscriber ? this.changeSubscriber = e : (t.change || (t.change = new ot(), t.change.add(this.changeSubscriber), this.changeSubscriber = void 0), t.change.add(e)), () => {
			this.changeSubscriber === e ? this.changeSubscriber = void 0 : t.change?.remove(e), this.stopIfUnobserved();
		};
	}
	stopIfUnobserved() {
		V.read(() => {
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
		t && (this.updatedAt = z.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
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
		so.current?.push(this);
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
		let e = z.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > ao) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, ao);
		return /* @__PURE__ */ lt(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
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
function lo(e, t) {
	return new co(e, t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function uo(e, t) {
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
function fo(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : uo(n, e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var po = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, mo = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), ho = {
	type: "keyframes",
	duration: .8
}, go = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, _o = (e, { keyframes: t }) => t.length > 2 ? ho : Oi.has(e) ? e.startsWith("scale") ? mo(t[1]) : po : go, vo = /* @__PURE__ */ new Set([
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
function yo(e) {
	for (let t in e) if (!vo.has(t)) return !0;
	return !1;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
var bo = (e, t, n, r = {}, i, a) => (o) => {
	let s = fo(r, e) || {}, c = s.delay || r.delay || 0, { elapsed: l = 0 } = r;
	l -= /* @__PURE__ */ st(c);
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
	yo(s) || Object.assign(u, _o(e, u)), u.duration &&= /* @__PURE__ */ st(u.duration), u.repeatDelay &&= /* @__PURE__ */ st(u.repeatDelay), u.from !== void 0 && (u.keyframes[0] = u.from);
	let d = !1;
	if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (fa(u), u.delay === 0 && (d = !0)), (Qe.instantAnimations || Qe.skipAnimations || i?.shouldSkipAnimations || s.skipAnimations) && (d = !0, fa(u), u.delay = 0), u.allowFlatten = !s.type && !s.ease, d && !a && t.get() !== void 0) {
		let e = Hr(u.keyframes, s);
		if (e !== void 0) {
			V.update(() => {
				u.onUpdate(e), u.onComplete();
			});
			return;
		}
	}
	return s.isSync ? new $r(u) : new eo(u);
}, xo = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function So(e) {
	let t = xo.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
function Co(e, t, n = 1) {
	let [r, i] = So(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return $e(e) ? parseFloat(e) : e;
	}
	return Rt(i) ? Co(i, t, n + 1) : i;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs
function wo(e) {
	let t = [{}, {}];
	return e?.values.forEach((e, n) => {
		t[0][n] = e.get(), t[1][n] = e.getVelocity();
	}), t;
}
function To(e, t, n, r) {
	let i = (t) => typeof t == "function" ? t(n === void 0 ? e.custom : n, ...wo(r)) : t;
	return t = i(t), typeof t == "string" && (t = e.variants && e.variants[t]), i(t);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs
function Eo(e, t, n) {
	return To(e.getProps(), t, n, e);
}
var Do = (e, t) => t === "exit" ? e.presenceContext?.custom : void 0, Oo = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...Di
]), ko = (e) => Array.isArray(e);
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/setters.mjs
function Ao(e, t, n) {
	e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, lo(n));
}
function jo(e) {
	return ko(e) ? e[e.length - 1] || 0 : e;
}
function Mo(e, t) {
	let { transitionEnd: n = {}, transition: r = {}, ...i } = Eo(e, t) || {};
	i = {
		...i,
		...n
	};
	for (let t in i) Ao(e, t, jo(i[t]));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
var No = (e) => !!(e && e.getVelocity);
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/will-change/is.mjs
function Po(e) {
	return !!(No(e) && e.add);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs
function Fo(e, t) {
	let n = e.getValue("willChange");
	if (Po(n)) return n.add(t);
	if (!n && Qe.WillChange) {
		let n = new Qe.WillChange("auto");
		e.addValue("willChange", n), n.add(t);
	}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/optimized-appear/data-id.mjs
var Io = "data-framer-appear-id";
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs
function Lo(e) {
	return e.props[Io];
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs
var Ro = typeof window < "u";
function zo({ protectedKeys: e, needsAnimating: t }, n) {
	let r = n in e && !t[n];
	return t[n] = !1, r;
}
function Bo(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
	let { transition: a, transitionEnd: o, ...s } = t, c = e.getDefaultTransition();
	a = a ? uo(a, c) : c;
	let l = a?.reduceMotion, u = a?.skipAnimations;
	r && (a = r);
	let d = [], f = i && e.animationState?.getState()[i], p = a?.path;
	p && (p.animateValues ? p.animateValues((t) => e.getValue(t, e.latestValues[t] ?? 0), s, a, n, d) : p.animateVisualElement?.(e, s, a, n, d));
	for (let t in s) {
		let r = e.getValue(t, e.latestValues[t] ?? null), i = s[t];
		if (i === void 0 || f && zo(f, t)) continue;
		let o = {
			delay: n,
			...fo(f?.out[t] || a || {}, t)
		};
		u && (o.skipAnimations = !0);
		let c = r.get();
		if (c !== void 0 && !r.isAnimating() && !Array.isArray(i) && i === c && !o.velocity) {
			V.update(() => r.set(i));
			continue;
		}
		let p = !1;
		if (Ro && window.MotionHandoffAnimation) {
			let n = Lo(e);
			if (n) {
				let e = window.MotionHandoffAnimation(n, t, V);
				e !== null && (o.startTime = e, p = !0);
			}
		}
		Fo(e, t);
		let m = l ?? e.shouldReduceMotion;
		r.run(bo(t, r, i, m && Oo.has(t) ? { type: !1 } : o, e, p));
		let h = r.animation;
		h && d.push(h);
	}
	if (o) {
		let t = () => V.update(() => {
			o && Mo(e, o);
		});
		d.length ? Promise.all(d).then(t) : t();
	}
	return d;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs
function U(e, t, n = {}) {
	let r = Eo(e, t, Do(e, n.type)), i = n.transitionOverride || (r?.transition ?? (e.getDefaultTransition() || {})), a = () => Promise.all(r ? Bo(e, r, n) : []), o = (r = 0) => {
		let { variantChildren: a } = e, { delayChildren: o = 0, staggerChildren: s, staggerDirection: c } = i, l = [];
		return a?.forEach((e) => {
			e.notify("AnimationStart", t), l.push(U(e, t, {
				...n,
				delay: r + (typeof o == "function" ? 0 : o) + io(a, e, o, s, c)
			}).then(() => e.notify("AnimationComplete", t)));
		}), Promise.all(l);
	}, { when: s } = i;
	return s ? s === "beforeChildren" ? a().then(() => o()) : o().then(a) : Promise.all([a(), o(n.delay)]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs
function Vo(e, t, n = {}) {
	return e.notify("AnimationStart", t), (Array.isArray(t) ? Promise.all(t.map((t) => U(e, t, n))) : typeof t == "string" ? U(e, t, n) : Promise.all(Bo(e, Eo(e, t, n.custom), n))).then(() => {
		e.notify("AnimationComplete", t);
	});
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/auto.mjs
var Ho = {
	test: (e) => e === "auto",
	parse: (e) => e
}, Uo = (e) => (t) => t.test(e), Wo = [
	Vt,
	B,
	rn,
	nn,
	on,
	an,
	Ho
], Go = (e) => Wo.find(Uo(e));
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function Ko(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || tt(e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var qo = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function Jo(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !qo.has(t) && bn(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = mi(n, i));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var Yo = class extends Ki {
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
		for (let t = 0; t < e.length; t++) if (Bt(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), Rt(r))) {
				let i = Co(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !Oo.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = Go(r), o = Go(i);
		if (Bt(r) !== Bt(i) && Li[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (ki(a) && ki(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else Li[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || Ko(e[t])) && n.push(t);
		n.length && Jo(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return Li[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
}, Xo = [
	"borderTopLeftRadius",
	"borderTopRightRadius",
	"borderBottomRightRadius",
	"borderBottomLeftRadius"
], Zo = [];
function Qo(e) {
	$o(e), Zo.unshift(e);
}
function $o(e) {
	Xe(Zo, e);
}
function es(e) {
	return Zo.find((t) => t.test(e));
}
function ts(e, t, n = {}, r) {
	let i = [], { velocity: a, path: o } = n, s = n.reduceMotion ?? r?.shouldReduceMotion;
	o?.animateValues && r && (t = { ...t }, o.animateValues(e, t, n, 0, i));
	for (let o in t) {
		if (o === "transition" || o === "transitionEnd") continue;
		let c = t[o];
		if (c === void 0) continue;
		let l = e(o), u = l.get();
		u !== void 0 && !l.isAnimating() && !Array.isArray(c) && c === u && !a ? V.update(() => l.set(c)) : (l.run(bo(o, l, c, s && Oo.has(o) ? { type: !1 } : n, r)), l.animation && i.push(l.animation));
	}
	let { transitionEnd: c } = t;
	if (c) {
		let t = () => V.update(() => {
			for (let t in c) e(t).set(c[t]);
		});
		i.length ? Promise.all(i).then(t) : t();
	}
	return i;
}
function ns(e, t, n, r, i) {
	let a, o = !1, s = ts((r) => {
		let s = a?.[r] ?? e.get(t, r);
		if (!s) {
			let c;
			if (!i) {
				let i = n[r];
				c = rs(i) ?? e.read(t, r, i);
			}
			s = lo(c, { owner: i }), o ? e(t, { [r]: s }) : (a ||= {})[r] = s;
		}
		return s;
	}, n, r, i);
	return o = !0, a && e(t, a), s;
}
function rs(e) {
	let t = Array.isArray(e) ? e[0] : void 0;
	return t === null ? void 0 : t;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function is(e) {
	return et(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function as(e) {
	return et(e) && "ownerSVGElement" in e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/scope/active.mjs
var os = {};
function ss(e) {
	return os.current?.add(e), e;
}
var cs = (e) => os.current ? os.current.bind(e) : e;
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function ls(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : os.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/MotionValueState.mjs
var us = class {
	constructor(e = V.render) {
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
function ds(e, { step: t, ...n } = {}) {
	let r = /* @__PURE__ */ new WeakMap();
	return Object.assign((n, i) => {
		let a = r.get(n) ?? new us(t);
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
function fs(e) {
	let t = "", { transformKeys: n = [], transformValues: r = {} } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e], a = r[i].getCurrent();
		a !== void 0 && (Ta(i, a) || (t += (t && " ") + wa(i, a)));
	}
	let i = e.get("pathRotation")?.get();
	return i && (t += (t && " ") + wa("rotate", i)), t || "none";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/style/index.mjs
var ps = /* @__PURE__ */ new Set([
	"originX",
	"originY",
	"originZ"
]), ms = (e, t) => ba(e.get(t)?.get(), si[t]), hs = (e, t, n, r) => {
	let i, a;
	if (Oi.has(n)) {
		if (n !== "pathRotation") {
			let e = t.transformKeys ??= [];
			(t.transformValues ??= {})[n] = r, e.includes(n) || (e.push(n), e.sort((e, t) => Di.indexOf(e) - Di.indexOf(t)));
		}
		t.get("transform") || (!is(e) && !t.get("transformBox") && hs(e, t, "transformBox", new co("fill-box")), t.set("transform", new co("none"), () => {
			Da.get(e)?.check(), e.style.transform = fs(t);
		})), a = t.get("transform");
	} else ps.has(n) ? (t.get("transformOrigin") || t.set("transformOrigin", new co(""), () => {
		let n = ms(t, "originX") ?? "50%", r = ms(t, "originY") ?? "50%", i = ms(t, "originZ") ?? 0;
		e.style.transformOrigin = `${n} ${r} ${i}`;
	}), a = t.get("transformOrigin")) : i = qi(n) ? () => {
		e.style.setProperty(n, r.getCurrent());
	} : () => {
		e.style[n] = ba(r.getCurrent(), si[n]);
	};
	return t.set(n, r, i, a);
}, gs = (e) => is(e) || as(e), _s = (e, t) => {
	if (Oi.has(t)) return Ei(e, t);
	let n = getComputedStyle(e), r = qi(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, vs = /*@__PURE__*/ ds(hs, {
	test: gs,
	read: _s
});
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function ys(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs
function bs(e, t, n) {
	let { style: r, vars: i, transformOrigin: a } = e, o = !1, s = !1;
	for (let e in t) {
		let n = t[e];
		if (Oi.has(e)) o = !0;
		else if (It(e)) i[e] = n;
		else {
			let t = ba(n, si[e]);
			e.startsWith("origin") ? (s = !0, a[e] = t) : r[e] = t;
		}
	}
	if (t.transform || (o || n ? r.transform = Ea(t, e.transform, n) : r.transform &&= "none"), s) {
		let { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = a;
		r.transformOrigin = `${e} ${t} ${n}`;
	}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/path.mjs
var xs = {
	offset: "stroke-dashoffset",
	array: "stroke-dasharray"
}, Ss = {
	offset: "strokeDashoffset",
	array: "strokeDasharray"
};
function Cs(e, t, n = 1, r = 0, i = !0) {
	e.pathLength = 1;
	let a = i ? xs : Ss;
	e[a.offset] = `${-r}`, e[a.array] = `${t} ${n}`;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var ws = [
	"transform",
	"opacity",
	"clipPath",
	"filter",
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
function Ts(e, { attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: a = 1, pathOffset: o = 0, ...s }, c, l, u) {
	if (bs(e, s, l), c) {
		e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
		return;
	}
	e.attrs = e.style, e.style = {};
	let { attrs: d, style: f } = e;
	for (let e of ws) d[e] !== void 0 && (f[e] = d[e], delete d[e]);
	(f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), f.transform && (f.transformBox = u?.transformBox ?? "fill-box", delete d.transformBox), t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), i !== void 0 && Cs(d, i, a, o, !1);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/attr/index.mjs
function Es(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var Ds = (e, t, n, r, i = n) => {
	let a = Es(e, i);
	!a && (i.startsWith("data") || i.startsWith("aria")) && (i = ys(i));
	let o = si[n] || si[i], s = a ? () => {
		e[i] = ba(r.get(), si[n]);
	} : () => {
		let t = ba(r.get(), o);
		t == null ? e.removeAttribute(i) : e.setAttribute(i, String(t));
	};
	return t.set(n, r, s);
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/svg/index.mjs
function Os(e, t, n, r) {
	return V.render(() => e.setAttribute("pathLength", "1")), n === "pathOffset" ? t.set(n, r, () => {
		let t = r.get();
		e.setAttribute("stroke-dashoffset", `${-t}`);
	}) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new co("1 1"), () => {
		let n = t.get("pathLength")?.get() ?? 1, r = t.get("pathSpacing")?.get();
		e.setAttribute("stroke-dasharray", `${n} ${r ?? 1 - Number(n)}`);
	}), t.set(n, r, void 0, t.get("stroke-dasharray")));
}
var ks = /*@__PURE__*/ ds((e, t, n, r) => n.startsWith("path") && !Oi.has(n) ? Os(e, t, n, r) : n.startsWith("attr") ? Ds(e, t, n, r, As(n)) : n === "d" ? t.set(n, r, () => {
	let t = r.get()?.replace(/path\(|["')]/g, "");
	t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
}) : (Oi.has(n) || ps.has(n) || qi(n) || n in e.style ? hs : Ds)(e, t, n, r), {
	test: as,
	read: (e, t) => Oi.has(t) ? si[t]?.default || 0 : qi(t) || ws.includes(t) ? _s(e, t) || e.getAttribute(ys(t)) || 0 : (t = As(t), e.getAttribute(ys(t)) ?? e.getAttribute(t) ?? void 0)
});
function As(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function js({ top: e, left: t, right: n, bottom: r }) {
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
function Ms({ x: e, y: t }) {
	return {
		top: t.min,
		right: e.max,
		bottom: t.max,
		left: e.min
	};
}
function Ns(e, t) {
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
function Ps(e) {
	return e === void 0 || e === 1;
}
function Fs({ scale: e, scaleX: t, scaleY: n }) {
	return !Ps(e) || !Ps(t) || !Ps(n);
}
var Is = [
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skewX",
	"skewY"
];
function Ls(e) {
	return Fs(e) || zs(e) || Rs(e);
}
function Rs(e) {
	return e.z || e.rotate || e.rotateX || e.rotateY || e.rotateZ || e.skewX || e.skewY;
}
function zs(e) {
	return Bs(e.x) || Bs(e.y);
}
function Bs(e) {
	return e && e !== "0%";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-apply.mjs
function Vs(e, t, n) {
	return n + t * (e - n);
}
function Hs(e, t, n, r, i) {
	return i !== void 0 && (e = Vs(e, i, r)), Vs(e, n, r) + t;
}
function Us(e, t = 0, n = 1, r, i) {
	e.min = Hs(e.min, t, n, r, i), e.max = Hs(e.max, t, n, r, i);
}
function Ws(e, { x: t, y: n }) {
	Us(e.x, t.translate, t.scale, t.originPoint), Us(e.y, n.translate, n.scale, n.originPoint);
}
var Gs = .999999999999, Ks = 1.0000000000001;
function qs(e, t, n, r = !1) {
	let i = n.length;
	if (!i) return;
	t.x = t.y = 1;
	let a, o;
	for (let s = 0; s < i; s++) a = n[s], o = a.projectionDelta, a.options.visualElement?.props.style?.display !== "contents" && (r === !0 && a.options.layoutScroll && a.scroll && a !== a.root && (Js(e.x, -a.scroll.offset.x), Js(e.y, -a.scroll.offset.y)), o && (t.x *= o.x.scale, t.y *= o.y.scale, Ws(e, o)), r && (r.path?.[s] || r) !== a && Ls(a.latestValues) && Zs(e, a.latestValues, a.layout?.layoutBox));
	t.x < Ks && t.x > Gs && (t.x = 1), t.y < Ks && t.y > Gs && (t.y = 1);
}
function Js(e, t) {
	e.min += t, e.max += t;
}
function Ys(e, t, n, r, i = .5) {
	Us(e, t, n, Mn(e.min, e.max, i), r);
}
function Xs(e, t) {
	return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
function Zs(e, t, n) {
	let r = n ?? e;
	Ys(e.x, Xs(t.x, r.x), t.scaleX, t.scale, t.originX), Ys(e.y, Xs(t.y, r.y), t.scaleY, t.scale, t.originY);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function Qs(e, t) {
	return js(Ns(e.getBoundingClientRect(), t));
}
function $s(e, t, n) {
	let r = Qs(e, n), { scroll: i } = t;
	return i && (Js(r.x, i.offset.x), Js(r.y, i.offset.y)), r;
}
var ec = () => ({
	x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
	y: document.documentElement.scrollTop || document.body?.scrollTop || 0
}), tc = {}, nc = (e) => as(e) ? ks : vs, rc = class {
	constructor(e, t) {
		this.effect = e, this.current = t, this.KeyframeResolver = Yo;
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
		return Qs(this.current);
	}
	getProps() {
		return tc;
	}
};
function ic(e, t, n, r) {
	if (os.current?.track(e), r) return ts((e) => r.getValue(e, null), t, n, r);
	let i = nc(e);
	return ns(i, e, t, n, new rc(i, e));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/prop/index.mjs
var ac = /*@__PURE__*/ ds((e, t, n, r) => t.set(n, r, () => {
	e[n] = r.get();
}), {
	test: (e) => et(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	}
}), { schedule: oc, cancel: sc } = /* @__PURE__ */ Qn(queueMicrotask, !1);
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function cc(e, t, n) {
	let r = No(e) ? e : lo(e);
	return r.run(bo("", r, t, n)), r.animation;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs
var lc = {}, uc = {
	value: null,
	addProjectionMetrics: null,
	countProjection: void 0
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/delay.mjs
function dc(e, t) {
	let n = z.now();
	e = cs(e);
	let r = ({ timestamp: i }) => {
		let a = i - n;
		a >= t && ($n(r), e(a - t));
	};
	return V.setup(r, !0), ss(() => $n(r));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-ref-object.mjs
function fc(e) {
	return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-svg-svg-element.mjs
function pc(e) {
	return as(e) && e.tagName === "svg";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/resolve-motion-value.mjs
function mc(e) {
	return No(e) ? e.get() : e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/as-number.mjs
var hc = (e) => typeof e == "number" ? e : parseFloat(e), gc = Xo.length, _c = (e) => typeof e == "number" || B.test(e);
function vc(e, t, n, r, i, a) {
	i ? (e.opacity = Mn(0, n.opacity ?? 1, bc(r)), e.opacityExit = Mn(t.opacity ?? 1, 0, xc(r))) : a && (e.opacity = Mn(t.opacity ?? 1, n.opacity ?? 1, r));
	for (let i = 0; i < gc; i++) {
		let a = Xo[i], o = yc(t, a), s = yc(n, a);
		(o !== void 0 || s !== void 0) && (o ||= 0, s ||= 0, o === 0 || s === 0 || _c(o) === _c(s) ? (e[a] = Math.max(Mn(hc(o), hc(s), r), 0), (rn.test(s) || rn.test(o)) && (e[a] += "%")) : e[a] = s);
	}
	for (let i = 0; i < Is.length; i++) {
		let a = Is[i];
		(t[a] || n[a]) && (e[a] = Mn(t[a] || 0, n[a] || 0, r));
	}
}
function yc(e, t) {
	return e[t] === void 0 ? e.borderRadius : e[t];
}
var bc = /*@__PURE__*/ Sc(0, .5, bt), xc = /*@__PURE__*/ Sc(.5, .95, rt);
function Sc(e, t, n) {
	return (r) => r < e ? 0 : r > t ? 1 : n(/* @__PURE__ */ at(e, t, r));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/animation/layout-velocity.mjs
var Cc = (e, t, { x: n, y: r }) => {
	let i = e * e + t * t;
	return i < 1 ? 0 : -1e3 * (n * e + r * t) / i;
}, wc = (e, t = 300) => {
	let n = Ze(.25, 2, t / 300), { stiffness: r, damping: i } = Or({
		...e,
		duration: e.duration && /* @__PURE__ */ st(e.duration)
	});
	return {
		...e,
		stiffness: r,
		damping: i * Math.sqrt(n),
		mass: n
	};
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/copy.mjs
function Tc(e, t) {
	e.min = t.min, e.max = t.max;
}
function Ec(e, t) {
	Tc(e.x, t.x), Tc(e.y, t.y);
}
function Dc(e, t) {
	e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-calc.mjs
var Oc = .9999, kc = 1.0001, Ac = -.01, jc = .01;
function Mc(e) {
	return e.max - e.min;
}
function Nc(e, t, n) {
	return Math.abs(e - t) <= n;
}
function Pc(e, t, n, r = .5) {
	e.origin = r, e.originPoint = Mn(t.min, t.max, e.origin), e.scale = Mc(n) / Mc(t), e.translate = Mn(n.min, n.max, e.origin) - e.originPoint, (e.scale >= Oc && e.scale <= kc || isNaN(e.scale)) && (e.scale = 1), (e.translate >= Ac && e.translate <= jc || isNaN(e.translate)) && (e.translate = 0);
}
function Fc(e, t, n, r) {
	Pc(e.x, t.x, n.x, r?.originX), Pc(e.y, t.y, n.y, r?.originY);
}
function Ic(e, t, n, r = 0) {
	e.min = (r ? Mn(n.min, n.max, r) : n.min) + t.min, e.max = e.min + Mc(t);
}
function Lc(e, t, n, r) {
	Ic(e.x, t.x, n.x, r?.x), Ic(e.y, t.y, n.y, r?.y);
}
function Rc(e, t, n, r = 0) {
	let i = r ? Mn(n.min, n.max, r) : n.min;
	e.min = t.min - i, e.max = e.min + Mc(t);
}
function zc(e, t, n, r) {
	Rc(e.x, t.x, n.x, r?.x), Rc(e.y, t.y, n.y, r?.y);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-remove.mjs
function Bc(e, t, n, r, i) {
	return e -= t, e = Vs(e, 1 / n, r), i !== void 0 && (e = Vs(e, 1 / i, r)), e;
}
function Vc(e, t = 0, n = 1, r = .5, i, a = e, o = e) {
	if (rn.test(t) && (t = parseFloat(t), t = Mn(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
	let s = Mn(a.min, a.max, r);
	e === a && (s -= t), e.min = Bc(e.min, t, n, s, i), e.max = Bc(e.max, t, n, s, i);
}
function Hc(e, t, [n, r, i], a, o) {
	Vc(e, t[n], t[r], t[i], t.scale, a, o);
}
var Uc = [
	"x",
	"scaleX",
	"originX"
], Wc = [
	"y",
	"scaleY",
	"originY"
];
function Gc(e, t, n, r) {
	Hc(e.x, t, Uc, n?.x, r?.x), Hc(e.y, t, Wc, n?.y, r?.y);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/round.mjs
var Kc = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), qc = Kc("applewebkit/") && !Kc("chrome/") ? Math.round : rt;
function Jc(e) {
	e.min = qc(e.min), e.max = qc(e.max);
}
function Yc(e) {
	Jc(e.x), Jc(e.y);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var Xc = () => ({
	translate: 0,
	scale: 1,
	origin: 0,
	originPoint: 0
}), Zc = () => ({
	x: Xc(),
	y: Xc()
}), Qc = () => ({
	min: 0,
	max: 0
}), $c = () => ({
	x: Qc(),
	y: Qc()
});
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/utils.mjs
function el(e) {
	return e.translate === 0 && e.scale === 1;
}
function tl(e) {
	return el(e.x) && el(e.y);
}
function nl(e, t) {
	return e.min === t.min && e.max === t.max;
}
function rl(e, t) {
	return nl(e.x, t.x) && nl(e.y, t.y);
}
function il(e, t) {
	return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function al(e, t) {
	return il(e.x, t.x) && il(e.y, t.y);
}
function ol(e) {
	return Mc(e.x) / Mc(e.y);
}
function sl(e, t) {
	return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/shared/stack.mjs
var cl = class {
	constructor() {
		this.members = [];
	}
	add(e) {
		Ye(this.members, e);
		for (let t = this.members.length - 1; t >= 0; t--) {
			let n = this.members[t];
			if (n === e || n === this.lead || n === this.prevLead) continue;
			let r = n.instance;
			r && r.isConnected !== !1 || n.snapshot || (Xe(this.members, n), n.unmount());
		}
		e.scheduleRender();
	}
	remove(e) {
		if (Xe(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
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
function ll(e, t) {
	return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
var ul = { correct: (e, t) => {
	if (!t.target) return e;
	if (typeof e == "string") {
		if (B.test(e)) e = parseFloat(e);
		else return e;
	}
	return `${ll(e, t.target.x)}% ${ll(e, t.target.y)}%`;
} }, dl = {
	borderRadius: /* @__PURE__ */ Object.assign({}, ul, { applyTo: /* @__PURE__ */ Xo.slice() }),
	borderTopLeftRadius: ul,
	borderTopRightRadius: ul,
	borderBottomLeftRadius: ul,
	borderBottomRightRadius: ul,
	boxShadow: { correct: (e, { treeScale: t, projectionDelta: n }) => {
		let r = e, i = On.parse(e);
		if (i.length > 5) return r;
		let a = On.createTransformer(e), o = typeof i[0] == "number" ? 0 : 1, s = n.x.scale * t.x, c = n.y.scale * t.y;
		i[0 + o] /= s, i[1 + o] /= c;
		let l = Mn(s, c, .5);
		return typeof i[2 + o] == "number" && (i[2 + o] /= l), typeof i[3 + o] == "number" && (i[3 + o] /= l), a(i);
	} }
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/transform.mjs
function fl(e, t, n) {
	let r = "", i = e.x.translate / t.x, a = e.y.translate / t.y, o = n?.z || 0;
	(i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `);
	let s = "";
	if (n) {
		let { transformPerspective: e } = n;
		e && (r = `perspective(${e}px) ${r}`);
		for (let e = 0; e < Is.length; e++) {
			let t = Is[e], r = n[t];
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
function pl(e) {
	return [e("x"), e("y")];
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/compare-by-depth.mjs
var ml = (e, t) => e.depth - t.depth, hl = class {
	constructor() {
		this.children = [], this.isDirty = !1;
	}
	add(e) {
		Ye(this.children, e), this.isDirty = !0;
	}
	remove(e) {
		Xe(this.children, e), this.isDirty = !0;
	}
	forEach(e) {
		this.isDirty && this.children.sort(ml), this.isDirty = !1, this.children.forEach(e);
	}
}, gl = {
	hasAnimatedSinceResize: !0,
	hasEverUpdated: !1
}, _l = [
	"z",
	"skew",
	"skewZ"
], vl = 1e3, yl = 0;
function bl(e, t, n, r) {
	let { latestValues: i } = t;
	i[e] && (n[e] = i[e], t.setStaticValue(e, 0), r && (r[e] = 0));
}
var xl = (e) => e.instance && Da.get(e.instance)?.demote() && e.resetSkewAndRotation();
function Sl(e) {
	if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
	let { visualElement: t } = e.options;
	if (!t) return;
	let n = Lo(t);
	if (window.MotionHasOptimisedAnimation(n, "transform")) {
		let { layout: t, layoutId: r } = e.options;
		window.MotionCancelOptimisedAnimation(n, "transform", V, !(t || r));
	}
	let { parent: r } = e;
	r && !r.hasCheckedOptimisedAppear && Sl(r);
}
function Cl(e) {
	if (e) return e.options.allowProjection === !1 ? Cl(e.parent) : e.projection;
}
function wl({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i }) {
	return Object.assign(lc, {
		...dl,
		...lc
	}), class {
		static create(e, t, n) {
			let { layoutId: r, layout: i, drag: a, dragConstraints: o, layoutScroll: s, layoutRoot: c, layoutAnchor: l, layoutCrossfade: u } = t, d = e.projection = new this(e.latestValues, t["data-framer-portal-id"] ? void 0 : Cl(e.parent));
			d.setOptions({
				layoutId: r,
				layout: i,
				alwaysMeasureLayout: !!a || o && fc(o),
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
			this.id = yl++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
				x: 1,
				y: 1
			}, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
				this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
			}, this.updateProjection = () => {
				this.projectionUpdateScheduled = !1, this.nodes.forEach(Dl), this.nodes.forEach(Rl), this.nodes.forEach(zl), this.nodes.forEach(Ol), uc.countProjection?.();
			}, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = e, this.root = n ? n.root || n : this, this.path = n ? [...n.path, n] : [], this.parent = n, this.depth = n ? n.depth + 1 : 0;
			for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
			this.root === this && (this.nodes = new hl());
		}
		addEventListener(e, t) {
			return this.eventHandlers.has(e) || this.eventHandlers.set(e, new ot()), this.eventHandlers.get(e).add(t);
		}
		notifyListeners(e, ...t) {
			this.eventHandlers.get(e)?.notify(...t);
		}
		hasListeners(e) {
			return this.eventHandlers.has(e);
		}
		mount(t) {
			if (this.instance) return;
			this.isSVG = as(t) && !pc(t), this.instance = t;
			let { layoutId: n, layout: r, visualElement: i } = this.options;
			if (i && !i.current && i.mount(t), this.root.nodes.add(this), this.parent?.children.add(this), this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0), e) {
				let n, r = 0, i = () => this.root.updateBlockedByResize = !1;
				V.read(() => {
					r = window.innerWidth;
				}), e(t, () => {
					let e = window.innerWidth;
					e !== r && (r = e, this.root.updateBlockedByResize = !0, n?.(), n = dc(i, 250), gl.hasAnimatedSinceResize && (gl.hasAnimatedSinceResize = !1, this.nodes.forEach(Ll)));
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
				let a = this.options.transition || n.getDefaultTransition() || Kl, { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } = n.getProps(), c = !this.targetLayout || !al(this.targetLayout, i), l = !t && r;
				if (this.options.layoutRoot || this.resumeFrom || l || t && (c || !this.currentAnimation)) {
					this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
					let t = {
						...fo(a, "layout"),
						onPlay: o,
						onComplete: s
					};
					(n.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0, t.type = !1), this.startAnimation(t), this.setAnimationOrigin(e, l, t.path);
				} else t || Ll(this), this.isLead() && this.options.onExitComplete?.();
				this.targetLayout = i;
			}));
		}
		unmount() {
			this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this), this.getStack()?.remove(this), this.parent?.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), this.hasLayoutListener = !1, $n(this.updateProjection);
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
			this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes?.forEach(Bl), this.animationId++);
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
			if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Sl(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
			xl(this), this.isLayoutDirty = !0;
			for (let e = 0; e < this.path.length; e++) {
				let t = this.path[e];
				t.shouldResetTransform = !0, xl(t), (typeof t.latestValues.x == "string" || typeof t.latestValues.y == "string") && (t.isLayoutDirty = !0), t.updateScroll("snapshot"), t.options.layoutRoot && t.willUpdate(!1), t.isAnimationBlocked && (t.dragSnapshot ||= t.measure(), this.dragAncestor = t);
			}
			let { layoutId: t, layout: n } = this.options;
			if (t === void 0 && !n) return;
			let r = this.getTransformTemplate();
			this.prevTransformTemplateValue = r ? r(this.latestValues, "") : void 0, this.updateSnapshot(), e && this.notifyListeners("willUpdate");
		}
		update() {
			if (this.updateScheduled = !1, this.isUpdateBlocked()) {
				let e = this.updateBlockedByResize;
				this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), e && this.nodes.forEach(jl), this.nodes.forEach(Al);
				return;
			}
			if (this.animationId <= this.animationCommitId) {
				this.nodes.forEach(Ml);
				return;
			}
			this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Pl), this.nodes.forEach(Fl), this.nodes.forEach(Il), this.nodes.forEach(Tl), this.nodes.forEach(El)) : this.nodes.forEach(Ml), this.clearAllSnapshots();
			let e = z.now();
			jt.delta = Ze(0, 1e3 / 60, e - jt.timestamp), jt.timestamp = e, jt.isProcessing = !0, er.update.process(jt), er.preRender.process(jt), er.render.process(jt), jt.isProcessing = !1;
		}
		didUpdate() {
			this.updateScheduled || (this.updateScheduled = !0, oc.read(this.scheduleUpdate));
		}
		clearAllSnapshots() {
			this.nodes.forEach(kl), this.sharedNodes.forEach((e, t) => e.members.length ? e.removeLeadSnapshot() : this.sharedNodes.delete(t));
		}
		scheduleUpdateProjection() {
			this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, V.preRender(this.updateProjection, !1, !0));
		}
		scheduleCheckAfterUnmount() {
			V.postRender(() => {
				this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
			});
		}
		updateSnapshot() {
			if (!this.snapshot && this.instance && (this.snapshot = this.measure(), this.snapshot && !Mc(this.snapshot.measuredBox.x) && !Mc(this.snapshot.measuredBox.y) && (this.snapshot = void 0), this.snapshot)) {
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
			this.layout = this.measure(!1), this.layoutCorrected ||= $c(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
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
			e && xl(this);
			let t = this.projectionDelta && !tl(this.projectionDelta), n = this.getTransformTemplate(), r = n ? n(this.latestValues, "") : void 0, a = r !== this.prevTransformTemplateValue;
			e && this.instance && (t || Ls(this.latestValues) || a) && (i(this.instance, r), this.shouldResetTransform = !1, this.scheduleRender());
		}
		measure(e = !0) {
			let t = this.measurePageBox(), n = this.removeElementScroll(t);
			return e && (n = this.removeTransform(n)), Yc(n), {
				animationId: this.root.animationId,
				measuredBox: t,
				layoutBox: n,
				latestValues: {},
				source: this.id
			};
		}
		measurePageBox() {
			let { visualElement: e } = this.options;
			if (!e) return $c();
			let t = e.measureViewportBox();
			if (!(this.scroll?.wasRoot || this.path.some(Yl))) {
				let { scroll: e } = this.root;
				e && (Js(t.x, e.offset.x), Js(t.y, e.offset.y));
			}
			return t;
		}
		removeElementScroll(e) {
			let t = $c();
			if (Ec(t, e), this.scroll?.wasRoot) return t;
			for (let n = 0; n < this.path.length; n++) {
				let r = this.path[n], { scroll: i, options: a } = r;
				r !== this.root && i && a.layoutScroll && (i.wasRoot && Ec(t, e), Js(t.x, i.offset.x), Js(t.y, i.offset.y));
			}
			return t;
		}
		applyTransform(e, t = !1, n, r, i = 0) {
			let a = n || $c();
			Ec(a, e);
			for (let e = i; e < this.path.length; e++) {
				let n = this.path[e];
				!t && n.options.layoutScroll && n.scroll && n !== n.root && (Js(a.x, -n.scroll.offset.x), Js(a.y, -n.scroll.offset.y)), Ls(n.latestValues) && Zs(a, n.latestValues, n.layout?.layoutBox);
			}
			return !r && Ls(this.latestValues) && Zs(a, this.latestValues, this.layout?.layoutBox), a;
		}
		removeTransform(e) {
			let t = $c();
			Ec(t, e);
			for (let e = 0; e < this.path.length; e++) {
				let n = this.path[e];
				if (!Ls(n.latestValues)) continue;
				let r;
				n.instance && (Fs(n.latestValues) && n.updateSnapshot(), r = $c(), Ec(r, n.measurePageBox())), Gc(t, n.latestValues, n.snapshot?.layoutBox, r);
			}
			return Ls(this.latestValues) && Gc(t, this.latestValues), t;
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
			this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== jt.timestamp && this.relativeParent.resolveTargetDelta(!0);
		}
		resolveTargetDelta(e = !1) {
			let t = this.getLead();
			this.isProjectionDirty ||= t.isProjectionDirty, this.isTransformDirty ||= t.isTransformDirty, this.isSharedProjectionDirty ||= t.isSharedProjectionDirty;
			let n = !!this.resumingFrom || this !== t;
			if (!(e || n && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
			let { layout: r, layoutId: i } = this.options;
			if (!this.layout || !(r || i)) return;
			this.resolvedRelativeTargetAt = jt.timestamp;
			let a = this.getClosestProjectingParent();
			!this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && a && a.layout ? this.createRelativeTarget(a, this.layout.layoutBox, a.layout.layoutBox) : this.removeRelativeTarget()), (this.relativeTarget || this.targetDelta) && (this.target || (this.target = $c(), this.targetWithTransforms = $c()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Lc(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target, !0) : Ec(this.target, this.layout.layoutBox), Ws(this.target, this.targetDelta)) : Ec(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && a && (!a.resumingFrom == !this.resumingFrom || a.options.layoutRoot && !a.resumingFrom) && !a.options.layoutScroll && a.target && this.animationProgress !== 1 ? this.createRelativeTarget(a, this.target, a.target) : this.relativeParent = this.relativeTarget = void 0), uc.countProjection?.(1));
		}
		getClosestProjectingParent() {
			if (!(!this.parent || Fs(this.parent.latestValues) || zs(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
		}
		isProjecting() {
			return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
		}
		createRelativeTarget(e, t, n) {
			this.relativeParent = e, this.forceRelativeParentToResolveTarget(), this.relativeTarget = $c(), this.relativeTargetOrigin = $c(), zc(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || void 0), Ec(this.relativeTarget, this.relativeTargetOrigin);
		}
		removeRelativeTarget() {
			this.relativeParent = this.relativeTarget = void 0;
		}
		calcProjection() {
			let e = this.getLead(), t = !!this.resumingFrom || this !== e, n = !0;
			if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1), t && (this.isSharedProjectionDirty || this.isTransformDirty) && (n = !1), this.resolvedRelativeTargetAt === jt.timestamp && (n = !1), n) return;
			let { layout: r, layoutId: i } = this.options;
			if (this.isTreeAnimating = !!(this.parent?.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r || i)) return;
			Ec(this.layoutCorrected, this.layout.layoutBox);
			let a = this.treeScale.x, o = this.treeScale.y;
			qs(this.layoutCorrected, this.treeScale, this.path, t && (e.relativeTarget && !e.relativeParent.resumingFrom ? e.relativeParent : !0)), e.layout && !e.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (e.target = e.layout.layoutBox, e.targetWithTransforms = $c());
			let { target: s } = e;
			s ? (!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Dc(this.prevProjectionDelta.x, this.projectionDelta.x), Dc(this.prevProjectionDelta.y, this.projectionDelta.y)), Fc(this.projectionDelta, this.layoutCorrected, s, this.latestValues), this.treeScale.x === a && this.treeScale.y === o && sl(this.projectionDelta.x, this.prevProjectionDelta.x) && sl(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", s)), uc.countProjection?.(2)) : this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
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
			this.prevProjectionDelta = Zc(), this.projectionDelta = Zc(), this.projectionDeltaWithTransform = Zc();
		}
		setAnimationOrigin(e, t = !1, n) {
			let r = this.snapshot, i = r ? r.latestValues : {}, a = { ...this.latestValues }, o = Zc();
			this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t;
			let s = $c(), c = r?.source !== this.layout?.source, l = this.getStack(), u = !l || l.members.length <= 1, d = !(!c || u || this.options.crossfade !== !0 || this.path.some(Gl));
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
				t.some(Boolean) && (this.startVelocity = p ? Cc(e.x.translate, e.y.translate, {
					x: (t[0] + t[1]) / 2,
					y: (t[2] + t[3]) / 2
				}) : t);
			}
			this.mixTargetDelta = (t) => {
				let n = t / 1e3, r = p?.(n), l = this.edgeValues;
				for (let t = 0; t < 2; t++) {
					let r = t ? "y" : "x";
					l ? Vl(o[r], e[r], this.layout.layoutBox[r], l[t * 2], l[t * 2 + 1]) : Hl(o[r], e[r], n);
				}
				if (r && (o.x.translate = r.x, o.y.translate = r.y), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
					zc(s, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
					let e = this.relativeTargetOrigin, t = s;
					if (Wl(this.relativeTarget, e, t, n), this.isSpringLayout) {
						let e = this.relativeTarget, t = this.impulse || 0, n = this.relativeStart, r = z.now(), i = (r - this.relativeTime) / 1e3;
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
					f && rl(this.relativeTarget, f) && (this.isProjectionDirty = !1), f ||= $c(), Ec(f, this.relativeTarget);
				}
				c && (this.animationValues = a, vc(a, i, this.latestValues, n, d, u)), r?.rotate !== void 0 && (this.animationValues ||= a, this.animationValues.pathRotation = r.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n;
			}, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
		}
		startAnimation(e) {
			this.notifyListeners("animationStart");
			let t = this.isSpringLayout = e.type === "spring";
			this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.resumingFrom && (this.resumingFrom.edgeValues = void 0), this.pendingAnimation &&= ($n(this.pendingAnimation), void 0), this.pendingAnimation = V.update(() => {
				gl.hasAnimatedSinceResize = !0, this.motionValue ||= lo(0), this.motionValue.jump(0, !1);
				let n = this.startVelocity;
				this.startVelocity = void 0;
				let r = e, i = 0;
				if (t) {
					if (e.mass === "auto") {
						let t = this.layout?.layoutBox;
						r = wc(e, t && Math.sqrt(Mc(t.x) * Mc(t.y)));
					}
					let t = this.relativeStart;
					if ((n || t) && !e.repeat) {
						if (typeof n == "number") i = n;
						else {
							let e = n && this.animationEdges;
							r = {
								...r,
								type: (r) => {
									let i = [r.velocity, ...n || []].map((t, n) => Ar({
										...r,
										keyframes: n ? [e[n - 1], 0] : r.keyframes,
										velocity: t
									})), a = i.length;
									t && i.push(Ar({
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
									return c.calculatedDuration = ir(c), c.next(0), this.edgeVelocity = (e) => i[e + 1].velocity(o), c;
								}
							};
						}
					}
				}
				let a = cc(this.motionValue, [0, 1e3], {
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
				this.currentAnimation = a, Yr(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
			});
		}
		completeAnimation() {
			this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
			let e = this.getStack();
			e && e.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0, this.notifyListeners("animationComplete");
		}
		finishAnimation() {
			this.currentAnimation && (this.edgeValues = this.impulse = void 0, this.mixTargetDelta?.(vl), this.currentAnimation.stop()), this.completeAnimation();
		}
		applyTransformsToTarget() {
			let e = this.getLead(), { targetWithTransforms: t, layout: n, latestValues: r } = e, { target: i } = e;
			if (t && i && n) {
				if (this !== e && this.layout && n && Jl(this.options.animationType, this.layout.layoutBox, n.layoutBox)) {
					let { layoutBox: e } = this.layout, t = i;
					i = this.target || $c(), ql(i.x, t.x, e.x), ql(i.y, t.y, e.y);
				}
				Ec(t, i), Zs(t, r), Fc(this.projectionDeltaWithTransform, this.layoutCorrected, t, r);
			}
		}
		registerSharedNode(e, t) {
			this.sharedNodes.has(e) || this.sharedNodes.set(e, new cl()), this.sharedNodes.get(e).add(t);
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
			if (!Rs(t)) return;
			let n = {};
			for (let t = 0; t < _l.length; t++) bl(_l[t], e, n, this.animationValues);
			for (let t = 0; t < Is.length; t++) bl(Is[t], e, n, this.animationValues);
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
				this.needsReset = !1, e.visibility = "", e.opacity = "", e.pointerEvents = mc(t?.pointerEvents) || "", e.transform = r ? r(this.latestValues, "") : "none";
				return;
			}
			if (!this.projectionDelta || !this.layout || !n.target) {
				(this.options.layoutId || this.needsShow) && (this.needsShow = !1, e.visibility = "", e.opacity = this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity, e.pointerEvents = mc(t?.pointerEvents) || ""), this.hasProjected && !Ls(this.latestValues) && (e.transform = r ? r({}, "") : "none", this.hasProjected = !1);
				return;
			}
			e.visibility = "";
			let i = n.animationValues || n.latestValues;
			this.applyTransformsToTarget();
			let a = fl(this.projectionDeltaWithTransform, this.treeScale, i);
			r && (a = r(i, a)), e.transform = a;
			let { x: o, y: s } = this.projectionDelta;
			e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`, e.opacity = n.animationValues ? n === this ? i.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : i.opacityExit : n === this ? i.opacity === void 0 ? "" : i.opacity : i.opacityExit === void 0 ? 0 : i.opacityExit;
			for (let t in lc) {
				if (i[t] === void 0) continue;
				let { correct: r, applyTo: o, isCSSVariable: s } = lc[t], c = a === "none" ? i[t] : r(i[t], n);
				if (o) {
					let t = o.length;
					for (let n = 0; n < t; n++) e[o[n]] = c;
				} else s ? this.options.visualElement.renderState.vars[t] = c : e[t] = c;
			}
			this.options.layoutId && (e.pointerEvents = n === this ? mc(t?.pointerEvents) || "" : "none");
		}
		clearSnapshot() {
			this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
		}
		resetTree() {
			this.root.nodes.forEach((e) => e.currentAnimation?.stop()), this.root.nodes.forEach(Al), this.root.sharedNodes.clear();
		}
	};
}
function Tl(e) {
	e.updateLayout(), Nl(e);
}
function El(e) {
	let t = e.resumeFrom?.snapshot || e.snapshot;
	if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
		let { layoutBox: n, measuredBox: r } = e.layout, { animationType: i } = e.options, a = t.source !== e.layout.source, o = (r, a) => {
			if (i === "size") pl((e) => {
				let t = Mc(r[e]);
				r[e].min = a[e].min, r[e].max = r[e].min + t;
			});
			else if (i === "x" || i === "y") {
				let e = i === "x" ? "y" : "x";
				Tc(r[e], a[e]);
			} else Jl(i, t.layoutBox, n) && pl((t) => {
				let n = Mc(a[t]);
				r[t].max = r[t].min + n, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[t].max = e.relativeTarget[t].min + n);
			});
		}, s = a ? t.measuredBox : t.layoutBox;
		o(s, n);
		let c = Zc();
		Fc(c, n, t.layoutBox);
		let l = Zc();
		Fc(l, a ? e.applyTransform(r, !0) : n, s);
		let u = !tl(c), d = !1, f = e.getClosestProjectingParent();
		if ((!a || f?.options.layoutRoot && e.resumeFrom?.path.includes(f)) && f && !f.resumeFrom) {
			let { snapshot: r, layout: i } = f;
			if (r && i) {
				let s = e.options.layoutAnchor || void 0, c = $c();
				zc(c, a ? e.resumeFrom.applyTransform(t.layoutBox, !0, void 0, !0, f.depth + 1) : t.layoutBox, r.layoutBox, s);
				let l = $c();
				zc(l, n, i.layoutBox, s), a && o(c, l), al(c, l) || (d = !0), f.options.layoutRoot && (e.relativeTarget = l, e.relativeTargetOrigin = c, e.relativeParent = f);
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
function Dl(e) {
	uc.countProjection?.(0), e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty ||= !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty), e.isTransformDirty ||= e.parent.isTransformDirty);
}
function Ol(e) {
	e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function kl(e) {
	e.clearSnapshot();
}
function Al(e) {
	e.clearMeasurements();
}
function jl(e) {
	e.isLayoutDirty = !0, e.updateLayout();
}
function Ml(e) {
	e.isLayoutDirty = !1;
}
function Nl(e) {
	let { snapshot: t, dragAncestor: n } = e, r = n?.isAnimationBlocked && n.layout;
	if (!t || !r || e.resumeFrom || e.isAnimationBlocked) return;
	let i = n.dragSnapshot;
	pl((e) => Js(t.layoutBox[e], r.layoutBox[e].min - i.layoutBox[e].min));
}
function Pl(e) {
	e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.dragSnapshot || e.layout, e.isLayoutDirty = !0);
}
function Fl(e) {
	e.relativeTarget && e.relativeParent?.isLayoutDirty && (e.currentAnimation ? e.isLayoutDirty = !0 : (e.targetDelta = void 0, e.removeRelativeTarget()));
}
function Il(e) {
	let { visualElement: t } = e.options;
	t?.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Ll(e) {
	e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function Rl(e) {
	e.resolveTargetDelta();
}
function zl(e) {
	e.calcProjection();
}
function Bl(e) {
	e.resetSkewAndRotation();
}
function Vl(e, t, n, r, i) {
	let a = n.max - n.min, o = a ? Math.max(0, (a + i - r) / a) : 1, s = e.originPoint = t.originPoint;
	e.origin = t.origin, e.scale = o, e.translate = n.min + r - (s + (n.min - s) * o);
}
function Hl(e, t, n) {
	e.translate = Mn(t.translate, 0, n), e.scale = Mn(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function Ul(e, t, n, r) {
	e.min = Mn(t.min, n.min, r), e.max = Mn(t.max, n.max, r);
}
function Wl(e, t, n, r) {
	Ul(e.x, t.x, n.x, r), Ul(e.y, t.y, n.y, r);
}
function Gl(e) {
	return e.animationValues?.opacityExit !== void 0;
}
var Kl = {
	duration: .45,
	ease: [
		.4,
		0,
		.1,
		1
	]
};
function ql(e, t, n) {
	e.max = Mc(n) + (e.min = t.min);
}
function Jl(e, t, n) {
	return e === "position" || e === "preserve-aspect" && !Nc(ol(t), ol(n), .2);
}
function Yl(e) {
	return e !== e.root && e.scroll?.wasRoot;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/add-dom-event.mjs
function Xl(e, t, n, r = { passive: !0 }) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/node/DocumentProjectionNode.mjs
var Zl = /* @__PURE__ */ wl({
	attachResizeListener: (e, t) => Xl(e, "resize", t),
	measureScroll: ec,
	checkIsScrollRoot: () => !0
}), Ql = { current: void 0 }, $l = /* @__PURE__ */ wl({
	measureScroll: (e) => ({
		x: e.scrollLeft,
		y: e.scrollTop
	}),
	defaultParent: () => {
		if (!Ql.current) {
			let e = new Zl({});
			e.mount(window), e.setOptions({ layoutScroll: !0 }), Ql.current = e;
		}
		return Ql.current;
	},
	resetTransform: (e, t) => {
		e.style.transform = t === void 0 ? "none" : t;
	},
	checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), eu = /* @__PURE__ */ new WeakMap();
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs
function tu(e) {
	return typeof e == "object" && !!e && typeof e.start == "function";
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs
function nu(e) {
	return typeof e == "string" || Array.isArray(e);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/variant-props.mjs
var ru = [
	"animate",
	"whileInView",
	"whileFocus",
	"whileHover",
	"whileTap",
	"whileDrag",
	"whilePinch",
	"exit"
], iu = /* @__PURE__ */ ["initial"].concat(ru);
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs
function au(e) {
	if (tu(e.animate)) return !0;
	for (let t = 0; t < iu.length; t++) if (nu(e[iu[t]])) return !0;
	return !1;
}
function ou(e) {
	return !!(au(e) || e.variants);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/motion-values.mjs
function su(e, t, n) {
	for (let r in t) {
		let i = t[r], a = n[r];
		if (No(i)) e.addValue(r, i);
		else if (No(a)) e.addValue(r, lo(i, { owner: e }));
		else if (a !== i) {
			if (e.hasValue(r)) {
				let t = e.getValue(r);
				t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
			} else {
				let t = e.getStaticValue(r);
				e.addValue(r, lo(t === void 0 ? i : t, { owner: e }));
			}
		}
	}
	for (let r in n) t[r] === void 0 && e.removeValue(r);
	return t;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs
var cu = { current: null }, lu = { current: !1 }, uu = typeof window < "u";
function du() {
	if (lu.current = !0, uu) {
		if (window.matchMedia) {
			let e = window.matchMedia("(prefers-reduced-motion)"), t = () => cu.current = e.matches;
			e.addEventListener("change", t), t();
		} else cu.current = !1;
	}
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/VisualElement.mjs
var fu = [
	"AnimationStart",
	"AnimationComplete",
	"Update",
	"BeforeLayoutMeasure",
	"LayoutMeasure",
	"LayoutAnimationStart",
	"LayoutAnimationComplete"
], pu = {};
function mu(e) {
	pu = e;
}
function hu() {
	return pu;
}
var gu = class {
	scrapeMotionValuesFromProps(e, t, n) {
		return {};
	}
	constructor({ parent: e, props: t, presenceContext: n, reducedMotionConfig: r, skipAnimations: i, blockInitialAnimation: a, visualState: o }, s = {}) {
		this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Ki, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
			this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
		}, this.renderScheduledAt = 0, this.scheduleRender = () => {
			let e = z.now();
			this.renderScheduledAt < e && (this.renderScheduledAt = e, V.render(this.render, !1, !0));
		};
		let { latestValues: c, renderState: l } = o;
		this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = t.initial ? { ...c } : {}, this.renderState = l, this.parent = e, this.props = t, this.presenceContext = n, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = r, this.skipAnimationsConfig = i, this.options = s, this.blockInitialAnimation = !!a, this.isControllingVariants = au(t), this.isVariantNode = ou(t), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
		let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
		for (let e in d) {
			let t = d[e];
			c[e] !== void 0 && No(t) && t.set(c[e]);
		}
	}
	mount(e) {
		let t = this.presenceContext;
		if (this.hasBeenMounted && t?.isPresent !== !1 && !t?.keepValuesOnRemount) for (let e in this.initialValues) this.values.get(e)?.jump(this.initialValues[e]), this.latestValues[e] = this.initialValues[e];
		if (this.current = e, eu.set(e, this), this.projection?.instance || this.projection?.mount(e), this.isVariantNode && !this.isControllingVariants) {
			let e = this;
			do
				e = e.props.inherit !== !1 && e.parent;
			while (e && !e.isVariantNode);
			if (e) {
				let { variantChildren: t } = e;
				t.add(this), this.removeFromVariantTree = () => t.delete(this);
			}
		}
		this.values.forEach((e, t) => this.bindToMotionValue(t, e)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (lu.current || du(), this.shouldReduceMotion = cu.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
	}
	unmount() {
		this.projection?.unmount(), $n(this.notifyUpdate), $n(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree?.(), this.parent?.removeChild(this);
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
		if (this.valueSubscriptions.get(e)?.(), t.accelerate && pa.has(e) && this.current instanceof HTMLElement) {
			let { factory: n, keyframes: r, times: i, ease: a, duration: o } = t.accelerate, s = new ia({
				element: this.current,
				name: e,
				keyframes: r,
				times: i,
				ease: a,
				duration: /* @__PURE__ */ st(o)
			}), c = n(s);
			this.valueSubscriptions.set(e, () => {
				c(), s.cancel();
			});
			return;
		}
		let n = Oi.has(e);
		n && this.onBindTransform && this.onBindTransform();
		let r = t.on("change", (t) => {
			this.latestValues[e] = t, this.props.onUpdate && V.preRender(this.notifyUpdate), n && (this.projection && (this.projection.isTransformDirty = !0), Da.get(this.current)?.check()), this.scheduleRender();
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
		for (e in pu) {
			let t = pu[e];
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
		return this.current ? this.measureInstanceViewportBox(this.current, this.props) : $c();
	}
	getStaticValue(e) {
		return this.latestValues[e];
	}
	setStaticValue(e, t) {
		this.latestValues[e] = t;
	}
	update(e, t) {
		let { transformTemplate: n, onUpdate: r } = this.props;
		(e.transformTemplate || n) && this.scheduleRender(), (e.transformTemplate && !n || e.onUpdate && !r) && Da.get(this.current)?.demote(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t;
		for (let t = 0; t < fu.length; t++) {
			let n = fu[t];
			this.propEventSubscriptions[n]?.(), delete this.propEventSubscriptions[n];
			let r = e["on" + n];
			r && (this.propEventSubscriptions[n] = this.on(n, r));
		}
		this.prevMotionValues = su(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue?.();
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
		return n || (n = this.values.get(e), n === void 0 && t !== void 0 && (n = lo(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n);
	}
	readValue(e, t) {
		let n = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
		return n != null && (typeof n == "string" && ($e(n) || tt(n)) ? n = parseFloat(n) : typeof n != "number" && !On.test(n) && On.test(t) && (n = mi(e, t)), this.setBaseTarget(e, No(n) ? n.get() : n)), No(n) ? n.get() : n;
	}
	setBaseTarget(e, t) {
		this.baseTarget[e] = t;
	}
	on(e, t) {
		return (this.events[e] || (this.events[e] = new ot())).add(t);
	}
	notify(e, ...t) {
		this.events[e]?.notify(...t);
	}
	scheduleRenderMicrotask() {
		oc.render(this.render);
	}
}, _u = class extends gu {
	constructor() {
		super(...arguments), this.KeyframeResolver = Yo;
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
		No(e) && (this.childSubscription = e.on("change", (e) => {
			this.current && (this.current.textContent = `${e}`);
		}));
	}
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/render.mjs
function vu(e, { style: t, vars: n }, r, i) {
	let a = e.style, o;
	for (o in t) a[o] = t[o];
	for (o in i?.applyProjectionStyles(a, r), n) a.setProperty(o, n[o]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs
function yu(e, { layout: t, layoutId: n }) {
	return Oi.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!lc[e] || e === "opacity");
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs
function bu(e, t, n) {
	let r = e.style, i = t?.style, a = {};
	if (!r) return a;
	for (let t in r) (No(r[t]) || i && No(i[t]) || yu(t, e) || n?.getValue(t)?.liveStyle !== void 0) && (a[t] = r[t]);
	return a;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs
function xu(e) {
	return window.getComputedStyle(e);
}
var Su = class extends _u {
	constructor() {
		super(...arguments), this.type = "html", this.renderInstance = vu;
	}
	mount(e) {
		super.mount(e);
	}
	readValueFromInstance(e, t) {
		if (Oi.has(t)) return this.projection?.isProjecting ? wi(t) : Ei(e, t);
		{
			let n = xu(e), r = (It(t) ? n.getPropertyValue(t) : n[t]) || 0;
			return typeof r == "string" ? r.trim() : r;
		}
	}
	measureInstanceViewportBox(e, { transformPagePoint: t }) {
		return Qs(e, t);
	}
	build(e, t, n) {
		bs(e, t, n.transformTemplate);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return bu(e, t, n);
	}
}, Cu = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1;
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/event-info.mjs
function wu(e) {
	return { point: {
		x: e.pageX,
		y: e.pageY
	} };
}
var Tu = (e) => (t) => Cu(t) && e(t, wu(t));
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/add-pointer-event.mjs
function Eu(e, t, n, r) {
	return Xl(e, t, Tu(n), r);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/handle-element.mjs
var Du = /* @__PURE__ */ new WeakMap(), Ou, ku = (e, t, n) => (r, i) => i && i[0] ? i[0][e + "Size"] : as(r) && "getBBox" in r ? r.getBBox()[t] : r[n], Au = /*@__PURE__*/ ku("inline", "width", "offsetWidth"), ju = /*@__PURE__*/ ku("block", "height", "offsetHeight");
function Mu({ target: e, borderBoxSize: t }) {
	Du.get(e)?.forEach((n) => {
		n(e, {
			get width() {
				return Au(e, t);
			},
			get height() {
				return ju(e, t);
			}
		});
	});
}
function Nu(e) {
	e.forEach(Mu);
}
function Pu() {
	typeof ResizeObserver < "u" && (Ou = new ResizeObserver(Nu));
}
function Fu(e, t) {
	Ou || Pu();
	let n = ls(e);
	return n.forEach((e) => {
		let n = Du.get(e);
		n || (n = /* @__PURE__ */ new Set(), Du.set(e, n)), n.add(t), Ou?.observe(e);
	}), () => {
		n.forEach((e) => {
			let n = Du.get(e);
			n?.delete(t), n?.size || Ou?.unobserve(e);
		});
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/handle-window.mjs
var Iu = /* @__PURE__ */ new Set(), Lu;
function Ru() {
	Lu = () => {
		let e = {
			get width() {
				return window.innerWidth;
			},
			get height() {
				return window.innerHeight;
			}
		};
		Iu.forEach((t) => t(e));
	}, window.addEventListener("resize", Lu);
}
function zu(e) {
	return Iu.add(e), Lu || Ru(), () => {
		Iu.delete(e), !Iu.size && typeof Lu == "function" && (window.removeEventListener("resize", Lu), Lu = void 0);
	};
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/index.mjs
function Bu(e, t) {
	return ss(typeof e == "function" ? zu(e) : Fu(e, t));
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/distance.mjs
var Vu = (e, t) => Math.abs(e - t);
function Hu(e, t) {
	let n = Vu(e.x, t.x), r = Vu(e.y, t.y);
	return Math.sqrt(n ** 2 + r ** 2);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/pan/PanSession.mjs
var Uu = /*#__PURE__*/ new Set(["auto", "scroll"]), Wu = class {
	constructor(e, t, { transformPagePoint: n, contextWindow: r = window, dragSnapToOrigin: i = !1, distanceThreshold: a = 3, element: o, immediate: s } = {}) {
		if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.onElementScroll = (e) => {
			this.handleScroll(e.target);
		}, this.onWindowScroll = () => {
			this.handleScroll(window);
		}, this.updatePoint = () => {
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ku(this.lastRawMoveEventInfo, this.transformPagePoint));
			let e = Ju(this.lastMoveEventInfo, this.history), t = this.startEvent !== null, n = Hu(e.offset, {
				x: 0,
				y: 0
			}) >= this.distanceThreshold;
			if (!t && !n) return;
			let { point: r } = e;
			this.history.push({
				...r,
				timestamp: z.now()
			});
			let { onStart: i, onMove: a } = this.handlers;
			t || (i?.(this.lastMoveEvent, e), this.startEvent = this.lastMoveEvent), a?.(this.lastMoveEvent, e);
		}, this.handlePointerMove = (e, t) => {
			this.handleScroll(window), this.lastMoveEvent = e, this.lastRawMoveEventInfo = t, this.lastMoveEventInfo = Ku(t, this.transformPagePoint), this.hasPendingMove = !0, V.update(this.updatePoint, !0);
		}, this.handlePointerUp = (e, t) => {
			this.hasPendingMove && this.updatePoint(), this.end();
			let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
			if ((this.dragSnapToOrigin || !this.startEvent) && i?.(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			let a = Ju(e.type === "pointercancel" ? this.lastMoveEventInfo : Ku(t, this.transformPagePoint), this.history);
			this.startEvent && n?.(e, a), r?.(e, a);
		}, !Cu(e)) return;
		this.dragSnapToOrigin = i, this.handlers = t, this.transformPagePoint = n, this.distanceThreshold = s ? 0 : a, this.contextWindow = r || window;
		let c = wu(e), l = Ku(c, this.transformPagePoint), { point: u } = l;
		this.history = [{
			...u,
			timestamp: z.now()
		}];
		let { onSessionStart: d } = t;
		d && d(e, Ju(l, this.history));
		let f = {
			passive: !0,
			capture: !0
		};
		this.removeListeners = it(Eu(this.contextWindow, "pointermove", this.handlePointerMove, f), Eu(this.contextWindow, "pointerup", this.handlePointerUp, f), Eu(this.contextWindow, "pointercancel", this.handlePointerUp, f)), o && this.startScrollTracking(o), s && (this.handlePointerMove(e, c), this.updatePoint());
	}
	startScrollTracking(e) {
		let t = e.parentElement;
		for (; t;) {
			let e = getComputedStyle(t);
			(Uu.has(e.overflowX) || Uu.has(e.overflowY)) && this.scrollPositions.set(t, Gu(t)), t = t.parentElement;
		}
		this.scrollPositions.set(window, Gu(window)), this.removeScrollListeners = it(Xl(window, "scroll", this.onElementScroll, { capture: !0 }), Xl(window, "scroll", this.onWindowScroll, {}));
	}
	handleScroll(e) {
		let t = this.scrollPositions.get(e);
		if (!t) return;
		let n = e === window, r = Gu(e), i = {
			x: r.x - t.x,
			y: r.y - t.y
		};
		(i.x !== 0 || i.y !== 0) && (n ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(e, r), V.update(this.updatePoint, !0));
	}
	updateHandlers(e) {
		this.handlers = e;
	}
	end() {
		this.removeListeners?.(), this.removeScrollListeners?.(), this.scrollPositions.clear(), $n(this.updatePoint);
	}
}, Gu = (e) => e === window ? {
	x: window.scrollX,
	y: window.scrollY
} : {
	x: e.scrollLeft,
	y: e.scrollTop
};
function Ku(e, t) {
	return t ? { point: t(e.point) } : e;
}
function qu(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}
function Ju({ point: e }, t) {
	return {
		point: e,
		delta: qu(e, Xu(t)),
		offset: qu(e, Yu(t)),
		velocity: Zu(t, .1)
	};
}
function Yu(e) {
	return e[0];
}
function Xu(e) {
	return e[e.length - 1];
}
function Zu(e, t) {
	if (e.length < 2) return {
		x: 0,
		y: 0
	};
	let n = e.length - 1, r = null, i = Xu(e);
	for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > /* @__PURE__ */ st(t)));) n--;
	if (!r) return {
		x: 0,
		y: 0
	};
	r === e[0] && e.length > 2 && i.timestamp - r.timestamp > /* @__PURE__ */ st(t) * 2 && (r = e[1]);
	let a = /* @__PURE__ */ ct(i.timestamp - r.timestamp);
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
var Qu = /* @__PURE__ */ new Set([
	"BUTTON",
	"INPUT",
	"SELECT",
	"TEXTAREA",
	"A"
]);
function $u(e) {
	return Qu.has(e.tagName) || e.isContentEditable === !0;
}
var ed = /* @__PURE__ */ new Set([
	"INPUT",
	"SELECT",
	"TEXTAREA"
]);
function td(e) {
	return ed.has(e.tagName) || e.isContentEditable === !0;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs
var W = {
	x: !1,
	y: !1
};
function nd() {
	return W.x || W.y;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/state/set-active.mjs
function G(e) {
	return e === "x" || e === "y" ? W[e] ? null : (W[e] = !0, () => {
		W[e] = !1;
	}) : W.x || W.y ? null : (W.x = W.y = !0, () => {
		W.x = W.y = !1;
	});
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/utils/constraints.mjs
function K(e, { min: t, max: n }, r) {
	return t !== void 0 && e < t ? e = r ? Mn(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? Mn(n, e, r.max) : Math.min(e, n)), e;
}
function rd(e, t, n) {
	return {
		min: t === void 0 ? void 0 : e.min + t,
		max: n === void 0 ? void 0 : e.max + n - (e.max - e.min)
	};
}
function id(e, { top: t, left: n, bottom: r, right: i }) {
	return {
		x: rd(e.x, n, i),
		y: rd(e.y, t, r)
	};
}
function ad(e, t) {
	let n = t.min - e.min, r = t.max - e.max;
	return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
		min: n,
		max: r
	};
}
function od(e, t) {
	return {
		x: ad(e.x, t.x),
		y: ad(e.y, t.y)
	};
}
function sd(e, t) {
	let n = .5, r = Mc(e), i = Mc(t);
	return i > r ? n = /* @__PURE__ */ at(t.min, t.max - r, e.min) : r > i && (n = /* @__PURE__ */ at(e.min, e.max - i, t.min)), Ze(0, 1, n);
}
function cd(e, t) {
	let n = {};
	return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
var ld = .35;
function ud(e = ld) {
	return e === !1 ? e = 0 : e === !0 && (e = ld), {
		x: dd(e, "left", "right"),
		y: dd(e, "top", "bottom")
	};
}
function dd(e, t, n) {
	return {
		min: fd(e, t),
		max: fd(e, n)
	};
}
function fd(e, t) {
	return typeof e == "number" ? e : e[t] || 0;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/VisualElementDragControls.mjs
function pd(e) {
	let t = "";
	for (let n of e.path) {
		n.scroll = void 0, n.updateScroll();
		let { scroll: r } = n;
		n !== e.root && r && (t += r.offset.x + "," + r.offset.y + ",");
	}
	return t;
}
var md = /* @__PURE__ */ new WeakMap(), hd = class {
	constructor(e, t = () => e.getProps()) {
		this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
			x: 0,
			y: 0
		}, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = $c(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e, this.readProps = t;
	}
	start(e, t = {}) {
		if (this.visualElement.presenceContext?.isPresent === !1) return;
		let n = (e) => {
			t.snapToCursor && this.snapToCursor(e), this.stopAnimation();
		}, r = (e, t) => {
			let { drag: n, dragConstraints: r, dragPropagation: i, onDragStart: a } = this.getProps();
			if (n && !i && (this.openDragLock?.(), this.openDragLock = G(n), !this.openDragLock)) return;
			this.latestPointerEvent = e, this.latestPanInfo = t, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints();
			let { projection: o } = this.visualElement;
			o && (o.isAnimationBlocked = !0, o.target = void 0), pl((e) => {
				let t = this.getAxisMotionValue(e).get() || 0;
				if (Rt(t) && (t = Co(t, this.visualElement.current) || 0), B.test(t)) t = parseFloat(t);
				else if (rn.test(t)) {
					let n = o?.layout?.layoutBox[e];
					n && (t = Mc(n) * (parseFloat(t) / 100));
				}
				this.originPoint[e] = t;
			}), this.point = typeof r == "function" && r(this), a && V.update(() => a(e, t), !1, !0), Fo(this.visualElement, "transform"), this.visualElement.animationState?.setActive("whileDrag", !0);
		}, i = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t;
			let { dragPropagation: n, dragDirectionLock: r, onDirectionLock: i, onDrag: a } = this.getProps();
			if (!n && !this.openDragLock) return;
			let { offset: o } = t;
			if (r && this.currentDirection === null) {
				if (this.currentDirection = xd(o), this.currentDirection === null) return;
				i && i(this.currentDirection);
			}
			this.updateAxis("x", o), this.updateAxis("y", o), this.point && this.point.move(), this.visualElement.render(), a && V.update(() => a(e, t), !1, !0);
		}, a = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t, this.stop(e, t), this.latestPointerEvent = null, this.latestPanInfo = null;
		}, o = () => {
			let { dragSnapToOrigin: e } = this.getProps();
			(e || this.constraints || this.point) && this.startAnimation({
				x: 0,
				y: 0
			});
		}, { dragSnapToOrigin: s } = this.getProps();
		this.panSession = new Wu(e, {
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
		s && V.postRender(() => s(r, i));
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
		if (!t || !bd(e, n, this.currentDirection)) return;
		let r = this.getAxisMotionValue(e), i = this.originPoint[e] + t[e], a = this.constraints && this.constraints[e];
		a && (i = K(i, a, this.elastic[e])), this.point ? this.point[e] = i : r.set(i);
	}
	resolveConstraints() {
		let { dragConstraints: e, dragElastic: t } = this.getProps(), { projection: n } = this.visualElement, r = n && (n.layout || n.measure(!1)), i = this.constraints;
		gd(e) ? this.constraints && this.scroll === pd(n) || (this.constraints = this.resolveRefConstraints()) : this.constraints = e && r && typeof e == "object" ? id(r.layoutBox, e) : !1, this.elastic = ud(t), i !== this.constraints && !gd(e) && r && this.constraints && !this.hasMutatedConstraints && pl((e) => {
			this.constraints !== !1 && this.getAxisMotionValue(e) && (this.constraints[e] = cd(r.layoutBox[e], this.constraints[e]));
		});
	}
	resolveRefConstraints() {
		let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
		if (!gd(e)) return !1;
		let n = _d(e), { projection: r } = this.visualElement;
		if (!r || !r.layout) return !1;
		this.scroll = pd(r);
		let i = $s(n, r.root, this.visualElement.getTransformPagePoint()), a = od(r.layout.layoutBox, r.removeElementScroll(i));
		if (t) {
			let e = t(Ms(a));
			this.hasMutatedConstraints = !!e, e && (a = js(e));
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
		}, l = (i) => r && !(this.point && o) && bd(i, t || n, this.currentDirection) ? e[i] : 0;
		if (this.point && !o) return this.point.release({
			x: l("x"),
			y: l("y")
		}, c).then(s);
		let u = this.constraints || {}, d = pl((e) => {
			if (!bd(e, t || n, this.currentDirection)) return;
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
		return Fo(this.visualElement, e), n.start(bo(e, n, 0, t, this.visualElement, !1));
	}
	stopAnimation() {
		pl((e) => this.getAxisMotionValue(e).stop());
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
		pl((e) => {
			if (!bd(e, n, this.currentDirection)) return;
			let t = this.getAxisMotionValue(e), { min: r, max: o } = a[e];
			t.set((t.get() || 0) + i[e] - Mn(r, o, .5));
		});
	}
	scalePositionWithinConstraints() {
		if (!this.visualElement.current) return;
		let { drag: e, dragConstraints: t } = this.getProps(), { projection: n } = this.visualElement;
		if (!gd(t) || !n || !this.constraints) return;
		this.stopAnimation();
		let r = this.constraints, i = {
			x: 0,
			y: 0
		};
		pl((e) => {
			let t = this.getAxisMotionValue(e).get();
			i[e] = sd({
				min: t,
				max: t
			}, r[e]);
		});
		let { transformTemplate: a } = this.visualElement.getProps();
		this.visualElement.current.style.transform = a ? a({}, "") : "none", n.root?.updateScroll(), n.updateLayout(), this.constraints = !1, this.resolveConstraints(), pl((t) => {
			let n = this.getAxisMotionValue(t);
			if (!bd(t, e, null) || !n.get()) return;
			let { min: r, max: a } = this.constraints[t];
			n.set(Mn(r, a, i[t]));
		}), this.visualElement.render();
	}
	addListeners() {
		if (!this.visualElement.current) return;
		md.set(this.visualElement, this);
		let e = this.visualElement.current, t = Eu(e, "pointerdown", (t) => {
			let { drag: n, dragListener: r = !0 } = this.getProps(), i = t.target, a = i !== e && td(i);
			n && r && !a && this.start(t);
		}), n, r = () => {
			let { dragConstraints: t } = this.getProps(), r = gd(t) && _d(t);
			r && (this.constraints = this.resolveRefConstraints(), n ||= yd(e, r, () => this.scalePositionWithinConstraints()));
		}, { projection: i } = this.visualElement, a = i.addEventListener("measure", r);
		i.layout || (i.root?.updateScroll(), i.updateLayout()), V.read(r);
		let o = Xl(window, "resize", () => this.scalePositionWithinConstraints()), s = i.addEventListener("didUpdate", (({ delta: e, hasLayoutChanged: t }) => {
			this.isDragging && t && (pl((t) => {
				if (!bd(t, this.getProps().drag, this.currentDirection)) return;
				let n = this.getAxisMotionValue(t);
				this.originPoint[t] += e[t].translate, n.set(n.get() + e[t].translate);
			}), this.visualElement.render());
		}));
		return () => {
			o(), t(), a(), s(), n?.();
		};
	}
	getProps() {
		let e = this.readProps(), { dragElastic: t = ld, dragMomentum: n = !0 } = e;
		return {
			...e,
			dragElastic: t,
			dragMomentum: n
		};
	}
};
function gd(e) {
	return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
}
var _d = (e) => "current" in e ? e.current : e;
function vd(e) {
	let t = !0;
	return () => {
		t ? t = !1 : e();
	};
}
function yd(e, t, n) {
	let r = Bu(e, vd(n)), i = Bu(t, vd(n));
	return () => {
		r(), i();
	};
}
function bd(e, t, n) {
	return (t === !0 || t === e) && (n === null || n === e);
}
function xd(e, t = 10) {
	let n = null;
	return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/utils/setup.mjs
function Sd(e, t) {
	let n = ls(e), r = new AbortController();
	return [
		n,
		{
			passive: !0,
			...t,
			signal: r.signal
		},
		ss(() => r.abort())
	];
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/hover.mjs
function Cd(e) {
	return !(e.pointerType === "touch" || nd());
}
function wd(e, t, n = {}) {
	t = cs(t);
	let [r, i, a] = Sd(e, n);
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
			if (!Cd(n)) return;
			r = !1;
			let o = t(e, n);
			typeof o == "function" && (a = o, e.addEventListener("pointerleave", u, i));
		}, i), e.addEventListener("pointerdown", l, i);
	}), a;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs
var Td = (e, t) => t ? e === t || Td(e, t.parentElement) : !1, Ed = /* @__PURE__ */ new WeakSet();
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs
function Dd(e) {
	return (t) => {
		t.key === "Enter" && e(t);
	};
}
function Od(e, t) {
	e.dispatchEvent(new PointerEvent("pointer" + t, {
		isPrimary: !0,
		bubbles: !0
	}));
}
var kd = (e, t) => {
	let n = !1, r = Dd(() => {
		n || Ed.has(e) || (n = !0, Od(e, "down"));
	}), i = Dd(() => {
		n && (n = !1, Od(e, "up"));
	});
	e.addEventListener("keydown", r, t), e.addEventListener("keyup", i, t), e.addEventListener("blur", () => {
		e.removeEventListener("keydown", r), e.removeEventListener("keyup", i), n && Od(e, "cancel");
	}, {
		...t,
		once: !0
	});
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/index.mjs
function Ad(e) {
	return Cu(e) && !nd();
}
var jd = /* @__PURE__ */ new WeakSet(), Md = 100, Nd = 8, Pd = (e, t, n) => Math.hypot(e.clientX - t.clientX, e.clientY - t.clientY) > n, Fd = (e) => e.preventDefault();
function Id(e, t, n = {}) {
	t = cs(t);
	let [r, i, a] = Sd(e, n), o = /* @__PURE__ */ new WeakMap(), s = (e) => {
		let r = e.currentTarget;
		if (!Ad(e) || jd.has(e)) return;
		n.stopPropagation && jd.add(e);
		let { count: a = 1, countTimeout: s = .3, hold: c = 0, repeat: l } = n, u = z.now(), d = /* @__PURE__ */ st(c), f = /* @__PURE__ */ st(s), p = o.get(r);
		p?.expire(Pd(p.event, e, Md)) ? p = void 0 : p && ($n(p.expire), o.delete(r));
		let m = p ? p.count + 1 : 1, h = m >= a, g = h && (c || l), _ = !c, v = 0, y;
		if (Ed.add(r), p) y = p.handlers;
		else {
			let n = t(r, e);
			y = typeof n == "function" ? { onComplete: n } : n || {};
		}
		h && _ && y.onActive?.();
		let b = /* @__PURE__ */ st(l), x = d || b, S = u + x, C = !0, w = () => {
			if (i.signal.aborted) return $n(w);
			let e = Math.min(1 - (S - z.now()) / x, 1);
			C && e < 1 && (e = 0), C = !1, y.onHold?.(e), e < 1 || (_ ? y.onRepeat?.(++v) : (_ = !0, y.onActive?.()), l ? (C = !0, S += x = b) : $n(w));
		}, T = {
			...i,
			capture: !0
		}, E = (t, n) => {
			if (Cu(t)) {
				if (window.removeEventListener("pointerup", D, T), window.removeEventListener("pointercancel", O, T), window.removeEventListener("pointermove", k, T), r.removeEventListener("contextmenu", Fd), $n(w), Ed.delete(r), nd() && (n = !1), n && !h) {
					let n = z.now(), a = (e) => {
						let s = i.signal.aborted;
						if (s || e === !0 || z.now() - n > f) return $n(a), o.delete(r), s || y.onComplete?.(t, { success: !1 }), !0;
					};
					o.set(r, {
						count: m,
						event: e,
						handlers: y,
						expire: a
					}), V.update(a, !0);
				} else y.onComplete?.(t, { success: n && _ });
			}
		}, D = (e) => {
			E(e, r === window || r === document || n.useGlobalTarget || Td(r, e.target));
		}, O = (e) => {
			E(e, !1);
		}, k = (t) => {
			Cu(t) && ((l || !_) && Pd(e, t, Nd) || a > 1 && nd()) && O(t);
		};
		window.addEventListener("pointerup", D, T), window.addEventListener("pointercancel", O, T), (g || a > 1) && window.addEventListener("pointermove", k, T), g && (V.update(w, !0), r.addEventListener("contextmenu", Fd, {
			...i,
			passive: !1
		}));
	};
	return r.forEach((e) => {
		(n.useGlobalTarget ? window : e).addEventListener("pointerdown", s, i), is(e) && (e.addEventListener("focus", () => kd(e, i), i), !$u(e) && !e.hasAttribute("tabindex") && (e.tabIndex = 0));
	}), a;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/transform.mjs
function Ld(...e) {
	let t = !Array.isArray(e[0]), n = t ? 0 : -1, r = e[0 + n], i = Nr(e[1 + n], e[2 + n], e[3 + n]);
	return t ? i(r) : i;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/Feature.mjs
var Rd = class {
	constructor(e) {
		this.isMounted = !1, this.node = e;
	}
	update() {}
}, zd = /* @__PURE__ */ new Set([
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
]), Bd = (e) => typeof e == "string" && e.toLowerCase() === "svg";
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/render.mjs
function Vd(e, t, n, r) {
	vu(e, t, void 0, r);
	for (let n in t.attrs) e.setAttribute(zd.has(n) ? n : ys(n), t.attrs[n]);
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs
function Hd(e, t, n) {
	let r = bu(e, t, n);
	for (let n in e) if (n !== "children" && (No(e[n]) || No(t[n]))) {
		let t = Di.indexOf(n) === -1 ? n : "attr" + n.charAt(0).toUpperCase() + n.substring(1);
		r[t] = e[n];
	}
	return r;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs
var Ud = class extends _u {
	constructor() {
		super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = $c;
	}
	getBaseTargetFromProps(e, t) {
		return Oi.has(t) ? super.getBaseTargetFromProps(e, t) ?? wi(t) : e[t];
	}
	getDefaultValue(e) {
		return Oi.has(e) ? this.latestValues[e] ?? wi(e) : void 0;
	}
	readValueFromInstance(e, t) {
		if (Oi.has(t)) {
			let e = li(t);
			return e && e.default || 0;
		}
		if (ws.includes(t)) {
			let n = getComputedStyle(e)[t];
			if (typeof n == "string" && n) return n.trim();
		}
		return t = zd.has(t) ? t : ys(t), e.getAttribute(t);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return Hd(e, t, n);
	}
	build(e, t, n) {
		Ts(e, t, this.isSVGTag, n.transformTemplate, n.style);
	}
	renderInstance(e, t, n, r) {
		Vd(e, t, n, r);
	}
	mount(e) {
		this.isSVGTag = Bd(e.tagName), super.mount(e);
	}
};
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs
function Wd(e, t) {
	if (!Array.isArray(t)) return !1;
	let n = t.length;
	if (n !== e.length) return !1;
	for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
	return !0;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/animation-state.mjs
var Gd = [...ru].reverse(), Kd = (e) => e?.out === !0 ? e : e?.out;
function qd(e) {
	let t = (t) => Promise.all(t.map(({ animation: t, options: n }) => Vo(e, t, n))), n = Yd(), r = !0, i = !1;
	function a(a) {
		let { props: o, parent: s, manuallyAnimateOnMount: c } = e, { initial: l } = o, u = r || i, d = [], f = (t = l) => typeof t != "boolean" && Eo(e, Array.isArray(t) ? t[0] : t, e.presenceContext?.custom) || void 0, p = /* @__PURE__ */ new Map(), m = {}, h = 1e400, g = e;
		do
			g = g.props.inherit !== !1 && g.parent;
		while (g && !g.isControllingVariants);
		let _ = u && Kd(f(l ?? (g && g.props.initial))?.transition);
		if (Gd.forEach((t, r) => {
			let i = n[t], l = o[t], f = g && g.props[t], v = l === void 0 ? nu(f) || f === !1 ? f : void 0 : l, y = nu(v), b = t === a ? i.isActive : null, x = y && l === void 0 && !(u && c);
			if (i.protectedKeys = { ...m }, !i.isActive && b === null || !v && !i.prevProp || tu(v) || typeof v == "boolean") return;
			if (b === !1 && (h = r), t === "exit" && i.isActive && b !== !0) {
				m = {
					...m,
					...i.prevResolvedValues
				};
				return;
			}
			let S = Jd(i.prevProp, v), C = S || y && (b && !x || r > h), w = !1, T = Array.isArray(v) ? v : [v], E = {}, D;
			if (b !== !1) for (let n of T) {
				let { transition: r, transitionEnd: i, ...a } = Eo(e, n, Do(e, t)) || {};
				E = {
					...E,
					...a,
					...i
				}, D = Kd(r) || D;
			}
			let { prevResolvedValues: O } = i;
			for (let t in {
				...O,
				...E
			}) {
				if (t in m) continue;
				let n = E[t], r = O[t], a = Array.isArray(n) && Array.isArray(r) ? !Wd(n, r) || S : n !== r, o;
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
					let t = Eo(s, n)?.transition?.delayChildren;
					r.delay = io(s.enteringChildren, e, t);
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
				t[a] = (c === void 0 ? u !== void 0 && !No(u) ? u : e.initialValues[a] === void 0 ? e.baseTarget[a] : void 0 : c) ?? null;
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
			n = Yd(), i = !0;
		}
	};
}
function Jd(e, t) {
	return typeof t == "string" ? t !== e : Array.isArray(t) ? !Wd(t, e) : !1;
}
function Yd() {
	let e = {};
	for (let t of ru) e[t] = {
		isActive: t === "animate",
		protectedKeys: {},
		needsAnimating: {},
		prevResolvedValues: {},
		out: {}
	};
	return e;
}
// node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/node/group.mjs
var Xd = (e) => !e.isLayoutDirty && e.willUpdate(!1);
function Zd() {
	let e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new WeakMap(), n = () => e.forEach(Xd);
	return {
		add: (r) => {
			e.add(r), t.set(r, r.addEventListener("willUpdate", n));
		},
		remove: (r) => {
			e.delete(r);
			let i = t.get(r);
			i && (i(), t.delete(r)), n();
		},
		dirty: n
	};
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/MotionConfigContext.mjs
var Qd = /* @__PURE__ */ (0, D.createContext)({
	transformPagePoint: (e) => e,
	isStatic: !1,
	reducedMotion: "never"
});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
function $d(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function ef(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = $d(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : $d(e[t], null);
			}
		};
	};
}
function tf(...e) {
	return D.useCallback(ef(...e), e);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
var q = We(), nf = (e) => {
	let { width: t, height: n } = e?.getBoundingClientRect() || {};
	return [t / e?.offsetWidth || 1, n / e?.offsetHeight || 1];
}, rf = (e) => {
	let { left: t, top: n } = e.getBoundingClientRect(), r = e;
	for (; r = r.parentElement || r.parentNode?.host;) {
		let { scrollLeft: e, scrollTop: i } = r;
		if (e || i) {
			let [a, o] = nf(r);
			t += e * a, n += i * o;
		}
		if (getComputedStyle(r).position === "fixed") break;
	}
	let [i, a] = nf(e.offsetParent);
	return [t / i, n / a];
}, af = class extends D.Component {
	getSnapshotBeforeUpdate(e) {
		let t = this.props.getElement();
		if (is(t) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
			let e = t.offsetParent, n = is(e) && e.offsetWidth || 0, r = is(e) && e.offsetHeight || 0, i = getComputedStyle(t), a = this.props.sizeRef.current;
			a.height = parseFloat(i.height), a.width = parseFloat(i.width), a.top = t.offsetTop, a.left = t.offsetLeft, a.right = n - a.width - a.left, a.bottom = r - a.height - a.top, a.direction = i.direction, a.point = rf(t);
		}
		return null;
	}
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
function of({ children: e, isPresent: t, anchorX: n, anchorY: r, root: i, pop: a, popNode: o }) {
	let s = (0, D.useId)(), c = (0, D.useRef)(null), l = (0, D.useRef)({
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		direction: "ltr"
	}), { nonce: u } = (0, D.useContext)(Qd), d = tf(c, a === !1 ? void 0 : e.props?.ref ?? e?.ref), f = () => c.current || o?.current?.current, p = (e) => {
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
		return oc.setup(() => {
			let [e, t] = rf(r);
			m = l.current.point[0] - e, h = l.current.point[1] - t;
		}), oc.read(() => {
			let { sheet: e } = c;
			if (!e || !m && !h) return;
			let t = l.current;
			t.left += m, t.right -= m, t.top += h, t.bottom -= h, e.deleteRule(0), p(e);
		}), () => {
			r.removeAttribute("data-motion-pop-id"), d.contains(c) && d.removeChild(c);
		};
	}, [t]), (0, q.jsx)(af, {
		isPresent: t,
		getElement: f,
		sizeRef: l,
		pop: a,
		children: a === !1 ? e : D.cloneElement(e, { ref: d })
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
var sf = ({ children: e, initial: t, isPresent: n, onExitComplete: r, custom: i, presenceAffectsLayout: a, mode: o, anchorX: s, anchorY: c, root: l }) => {
	let u = Ke(cf), d = (0, D.useId)(), f = (0, D.useRef)(), p = (0, D.useRef)(n), m = (0, D.useRef)(r);
	qe(() => {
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
	}, [n]), e = (0, q.jsx)(of, {
		pop: o === "popLayout",
		isPresent: n,
		anchorX: s,
		anchorY: c,
		root: l,
		popNode: f,
		children: e
	}), (0, q.jsx)(Je.Provider, {
		value: g,
		children: e
	});
};
function cf() {
	return /* @__PURE__ */ new Map();
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs
function lf(e = !0) {
	let t = (0, D.useContext)(Je);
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
var uf = (e) => e.key || "";
function df(e) {
	let t = [];
	return D.Children.forEach(e, (e) => {
		(0, D.isValidElement)(e) && t.push(e);
	}), t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
var ff = ({ children: e, custom: t, initial: n = !0, onExitComplete: r, presenceAffectsLayout: i = !0, mode: a = "sync", propagate: o = !1, anchorX: s = "left", anchorY: c = "top", root: l }) => {
	let [u, d] = lf(o), f = (0, D.useMemo)(() => df(e), [e]), p = o && !u ? [] : f.map(uf), m = (0, D.useRef)(!0), h = Ke(() => /* @__PURE__ */ new Map()), g = (0, D.useRef)(/* @__PURE__ */ new Set()), [_, v] = (0, D.useState)(f), [y, b] = (0, D.useState)(f);
	qe(() => {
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
	}, [y]), qe(() => {
		m.current = !1;
		for (let e = 0; e < y.length; e++) {
			let t = uf(y[e]);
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
			let r = p.indexOf(uf(n));
			r === -1 ? (e.splice(t++, 0, n), S.push(n)) : t = r + S.length + 1;
		}
		return S.every((e) => h.get(uf(e))) ? e = f : a === "wait" && (e = S), b(df(e)), v(f), null;
	}
	let { forceRender: C } = (0, D.useContext)(Ge);
	return (0, q.jsx)(q.Fragment, { children: y.map((e) => {
		let _ = uf(e), b = o && !u ? !1 : f === y || p.includes(_);
		return (0, q.jsx)(sf, {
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
}, pf = /* @__PURE__ */ (0, D.createContext)(null);
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-is-mounted.mjs
function mf() {
	let e = (0, D.useRef)(!1);
	return qe(() => (e.current = !0, () => {
		e.current = !1;
	}), []), e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-force-update.mjs
function hf() {
	let e = mf(), [t, n] = (0, D.useState)(0), r = (0, D.useCallback)(() => {
		e.current && n(t + 1);
	}, [t]);
	return [(0, D.useCallback)(() => V.postRender(r), [r]), t];
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/LayoutGroup/index.mjs
var gf = (e) => e === !0, _f = (e) => gf(e === !0) || e === "id", vf = ({ children: e, id: t, inherit: n = !0 }) => {
	let r = (0, D.useContext)(Ge), i = (0, D.useContext)(pf), [a, o] = hf(), s = (0, D.useRef)(null), c = r.id || i;
	s.current === null && (_f(n) && c && (t = t ? c + "-" + t : c), s.current = {
		id: t,
		group: gf(n) && r.group || Zd()
	});
	let l = (0, D.useMemo)(() => ({
		...s.current,
		forceRender: a
	}), [o]);
	return (0, q.jsx)(Ge.Provider, {
		value: l,
		children: e
	});
}, yf = /* @__PURE__ */ (0, D.createContext)({ strict: !1 }), bf = {
	animation: ["variants", ...ru],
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
}, xf = !1;
function Sf() {
	if (xf) return;
	let e = {};
	for (let t in bf) e[t] = { isEnabled: (e) => bf[t].some((t) => !!e[t]) };
	mu(e), xf = !0;
}
function Cf() {
	return Sf(), hu();
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/features/load-features.mjs
function wf(e) {
	let t = Cf();
	for (let n in e) t[n] = {
		...t[n],
		...e[n]
	};
	mu(t);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs
function Tf({ children: e, ...t }) {
	let n = (0, D.useContext)(Qd);
	t = {
		...n,
		...t
	}, t.transition = uo(t.transition, n.transition), t.isStatic = Ke(() => t.isStatic);
	let r = (0, D.useMemo)(() => t, [
		JSON.stringify(t.transition),
		t.transformPagePoint,
		t.reducedMotion,
		t.skipAnimations,
		t.isValidProp
	]);
	return (0, q.jsx)(Qd.Provider, {
		value: r,
		children: e
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/MotionContext/index.mjs
var Ef = /* @__PURE__ */ (0, D.createContext)({});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/MotionContext/utils.mjs
function Df(e, t) {
	if (au(e)) {
		let { initial: t, animate: n } = e;
		return {
			initial: t === !1 || nu(t) ? t : void 0,
			animate: nu(n) ? n : void 0
		};
	}
	return e.inherit === !1 ? {} : t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/context/MotionContext/create.mjs
function Of(e) {
	let { initial: t, animate: n } = Df(e, (0, D.useContext)(Ef));
	return (0, D.useMemo)(() => ({
		initial: t,
		animate: n
	}), [kf(t), kf(n)]);
}
function kf(e) {
	return Array.isArray(e) ? e.join(" ") : e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/html/utils/create-render-state.mjs
var Af = () => ({
	style: {},
	transform: {},
	transformOrigin: {},
	vars: {}
});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/html/use-props.mjs
function jf(e, t, n) {
	for (let r in t) !No(t[r]) && !yu(r, n) && (e[r] = t[r]);
}
function Mf({ transformTemplate: e }, t) {
	return (0, D.useMemo)(() => {
		let n = Af();
		return bs(n, t, e), Object.assign({}, n.vars, n.style);
	}, [t]);
}
function Nf(e, t) {
	let n = e.style || {}, r = {};
	return jf(r, n, e), Object.assign(r, Mf(e, t)), r;
}
function Pf(e, t) {
	let n = {}, r = Nf(e, t);
	return e.drag && e.dragListener !== !1 && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/svg/utils/create-render-state.mjs
var Ff = () => ({
	...Af(),
	attrs: {}
});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/svg/use-props.mjs
function If(e, t, n, r) {
	let i = (0, D.useMemo)(() => {
		let n = Ff();
		return Ts(n, t, Bd(r), e.transformTemplate, e.style), {
			...n.attrs,
			style: { ...n.style }
		};
	}, [t]);
	if (e.style) {
		let t = {};
		return jf(t, e.style, e), {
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
var Lf = /* @__PURE__ */ new Set(/* @__PURE__ */ "animate.exit.variants.initial.style.values.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.tap.propagate.ignoreStrict.viewport.pinch".split("."));
function Rf(e) {
	return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || Lf.has(e);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs
function zf(e, t) {
	return e.startsWith("on") ? !Rf(e) : t?.(e) ?? !Rf(e);
}
function Bf(e, t, n, r) {
	let i = {};
	for (let a in e) a === "values" && typeof e.values == "object" || No(e[a]) || (a === "fx" ? e.fx && (i.fx = "") : (zf(a, r) || n === !0 && Rf(a) || !t && !Rf(a) || e.draggable && a.startsWith("onDrag")) && (i[a] = e[a]));
	return i;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/svg/lowercase-elements.mjs
var Vf = [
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
function Hf(e) {
	return typeof e != "string" || e.includes("-") ? !1 : !!(Vf.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/use-render.mjs
function Uf(e, t, n, { latestValues: r }, i, a = !1, o, s) {
	let c = (o ?? Hf(e) ? If : Pf)(t, r, i, e), l = Bf(t, typeof e == "string", a, s), u = e === D.Fragment ? {} : {
		...l,
		...c,
		ref: n
	}, { children: d } = t, f = (0, D.useMemo)(() => No(d) ? d.get() : d, [d]);
	return (0, D.createElement)(e, {
		...u,
		children: f
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/utils/use-visual-state.mjs
function Wf({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
	return {
		latestValues: Gf(n, r, i, e),
		renderState: t()
	};
}
function Gf(e, t, n, r) {
	let i = {}, a = r(e, {});
	for (let e in a) i[e] = mc(a[e]);
	let { initial: o, animate: s } = e, c = au(e), l = ou(e);
	t && l && !c && e.inherit !== !1 && (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
	let u = n ? n.initial === !1 : !1;
	u ||= o === !1;
	let d = u ? s : o;
	if (d && typeof d != "boolean" && !tu(d)) {
		let t = Array.isArray(d) ? d : [d];
		for (let n = 0; n < t.length; n++) {
			let r = To(e, t[n]);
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
var J = (e) => (t, n) => {
	let r = (0, D.useContext)(Ef), i = (0, D.useContext)(Je), a = () => Wf(e, t, r, i);
	return n ? a() : Ke(a);
}, Kf = /*@__PURE__*/ J({
	scrapeMotionValuesFromProps: bu,
	createRenderState: Af
}), qf = /*@__PURE__*/ J({
	scrapeMotionValuesFromProps: Hd,
	createRenderState: Ff
}), Jf = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/utils/use-motion-ref.mjs
function Yf(e, t, n) {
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
var Xf = /* @__PURE__ */ (0, D.createContext)({});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs
function Zf(e, t, n, r, i, a) {
	let { visualElement: o } = (0, D.useContext)(Ef), s = (0, D.useContext)(yf), c = (0, D.useContext)(Je), l = (0, D.useContext)(Qd), u = l.reducedMotion, d = l.skipAnimations, f = (0, D.useRef)(null), p = (0, D.useRef)(!1);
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
	let m = f.current, h = (0, D.useContext)(Xf);
	m && !m.projection && i && (m.type === "html" || m.type === "svg") && i.create(m, n, h), (0, D.useInsertionEffect)(() => {
		m && m.props !== n && m.update(n, c);
	});
	let g = n[Io], _ = (0, D.useRef)(!!g && typeof window < "u" && !window.MotionHandoffIsComplete?.(g) && window.MotionHasOptimisedAnimation?.(g));
	return qe(() => {
		p.current && m && (m.animationState?.animateChanges(), m.enteringChildren = void 0);
	}, []), qe(() => {
		p.current = !0, m && (window.MotionIsMounted = !0, m.updateFeatures(), m.scheduleRenderMicrotask(), _.current && m.animationState && m.animationState.animateChanges());
	}), (0, D.useEffect)(() => {
		m && (!_.current && m.animationState && m.animationState.animateChanges(), _.current &&= (queueMicrotask(() => {
			window.MotionHandoffMarkAsComplete?.(g);
		}), !1), m.enteringChildren = void 0);
	}), m;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/index.mjs
function Qf(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
	r && wf(r);
	let a = n ? n === "svg" : Hf(e), o = a ? qf : Kf;
	function s(n, s) {
		let c, l = $f(n);
		Ke(() => !!Ql.current?.sharedNodes.get(l)?.lead && n.initial) && (n = {
			...n,
			initial: !1
		});
		let u = {
			...(0, D.useContext)(Qd),
			...n,
			layoutId: l
		}, { isStatic: d, isValidProp: f } = u, p = Of(n), m = o(n, d);
		if (!d && typeof window < "u") {
			ep(u, r);
			let t = tp(u);
			p.visualElement = Zf(e, m, u, i, t.ProjectionNode, a), (t.isEnabled || p.visualElement?.projection?.options.layoutId) && (c = t.MeasureLayout);
		}
		return (0, q.jsxs)(Ef.Provider, {
			value: p,
			children: [c && p.visualElement ? (0, q.jsx)(c, {
				visualElement: p.visualElement,
				...u
			}) : null, Uf(e, n, Yf(m, p.visualElement, s), m, d, t, a, f)]
		});
	}
	s.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
	let c = (0, D.forwardRef)(s);
	return c[Jf] = e, c;
}
function $f({ layoutId: e }) {
	let t = (0, D.useContext)(Ge).id;
	return t && e !== void 0 ? t + "-" + e : e;
}
function ep(e, t) {
	(0, D.useContext)(yf).strict;
}
function tp(e) {
	let { drag: t, layout: n } = Cf();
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
function np(e, t) {
	if (typeof Proxy > "u") return Qf;
	let n = /* @__PURE__ */ new Map(), r = (n, r) => Qf(n, r, e, t);
	return new Proxy((e, t) => r(e, t), { get: (i, a) => a === "create" ? r : (n.has(a) || n.set(a, Qf(a, void 0, e, t)), n.get(a)) });
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/create-visual-element.mjs
var rp = (e, t) => t.isSVG ?? Hf(e) ? new Ud(t) : new Su(t, { allowProjection: e !== D.Fragment }), ip = class extends Rd {
	constructor(e) {
		super(e), e.animationState ||= qd(e);
	}
	updateAnimationControlsSubscription() {
		let { animate: e } = this.node.getProps();
		tu(e) && (this.unmountControls = e.subscribe(this.node));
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
}, ap = 0, op = {
	animation: { Feature: ip },
	exit: { Feature: class extends Rd {
		constructor() {
			super(...arguments), this.id = ap++;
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
						let { transition: t, transitionEnd: n, ...r } = Eo(this.node, e) || {};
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
}, sp = class extends Rd {
	constructor(e) {
		super(e), this.removeGroupControls = rt, this.removeListeners = rt, this.controls = new hd(e);
	}
	mount() {
		let { dragControls: e } = this.node.getProps();
		e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || rt;
	}
	update() {
		let { dragControls: e, drag: t } = this.node.getProps(), { dragControls: n, drag: r } = this.node.prevProps || {};
		e !== n && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls))), r && !t && this.controls.stop(void 0, void 0, r);
	}
	unmount() {
		this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
	}
}, cp = (e) => (t, n) => {
	e && V.update(() => e(t, n), !1, !0);
}, lp = class extends Rd {
	constructor() {
		super(...arguments), this.removePointerDownListener = rt;
	}
	onPointerDown(e) {
		this.session = new Wu(e, this.createPanHandlers(), {
			transformPagePoint: this.node.getTransformPagePoint(),
			contextWindow: this.node.current?.ownerDocument.defaultView
		});
	}
	createPanHandlers() {
		let { onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r } = this.node.getProps();
		return {
			onSessionStart: cp(e),
			onStart: cp(t),
			onMove: cp(n),
			onEnd: (e, t) => {
				delete this.session, r && V.postRender(() => r(e, t));
			}
		};
	}
	mount() {
		this.removePointerDownListener = Eu(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
	}
	update() {
		this.session?.updateHandlers(this.createPanHandlers());
	}
	unmount() {
		this.removePointerDownListener(), this.session?.end();
	}
}, up = !1, dp = ({ layout: e, layoutDependency: t, layoutAnchor: n }) => ({
	layout: e,
	layoutDependency: t,
	layoutAnchor: n,
	animationType: typeof e == "string" ? e : "both"
}), fp = (e, t) => {
	let { snapshot: n } = e, r = e.getStack();
	r?.remove(e);
	let i = r?.lead;
	if (r?.prevLead === e && i.resumeFrom === e && (i.resumeFrom = i.currentAnimation = e.resumingFrom = void 0), e.options.layoutId = t, !t) e.needsShow = !0;
	else return e.root.registerSharedNode(t, e), () => {
		let { resumeFrom: t } = e;
		t?.isPresent !== !1 && e.getStack().members.includes(t) && (t.hide(), e.resumeFrom = void 0, e.snapshot = n);
	};
}, pp = class extends D.Component {
	componentDidMount() {
		let { visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r } = this.props, { projection: i } = e;
		i && (t.group?.add(i), r && n?.register?.(i), up && i.root.didUpdate(), i.options.layoutId !== r && fp(i, r)?.(), i.addEventListener("animationComplete", () => this.safeToRemove()), i.setOptions({
			...i.options,
			...dp(this.props),
			onExitComplete: () => this.safeToRemove()
		})), gl.hasEverUpdated = !0;
	}
	getSnapshotBeforeUpdate(e) {
		let { layoutDependency: t, layoutId: n, visualElement: r, drag: i, isPresent: a } = this.props, { projection: o } = r;
		return o && (o.isPresent = a, this.takeOver = e.layoutId === n ? void 0 : (o.willUpdate(), fp(o, n)), o.setOptions({
			...o.options,
			...dp(this.props)
		}), up = !0, i || e.layoutDependency !== t || t === void 0 || e.isPresent !== a ? o.willUpdate() : this.safeToRemove(), e.isPresent !== a && (a ? o.promote() : o.relegate() || V.postRender(() => {
			o.getStack()?.members.length || this.safeToRemove();
		}))), null;
	}
	componentDidUpdate() {
		let { projection: e } = this.props.visualElement;
		e && (this.takeOver?.(), e.root.didUpdate(), oc.postRender(() => {
			!e.currentAnimation && e.isLead() && this.safeToRemove();
		}));
	}
	componentWillUnmount() {
		let { visualElement: e, layoutGroup: t, switchLayoutGroup: n } = this.props, { projection: r } = e;
		up = !0, r && (r.scheduleCheckAfterUnmount(), t.group?.remove(r), n?.deregister?.(r));
	}
	safeToRemove() {
		this.props.safeToRemove?.();
	}
	render() {
		return null;
	}
};
function mp(e) {
	let [t, n] = lf(), r = (0, D.useContext)(Ge);
	return (0, q.jsx)(pp, {
		...e,
		layoutGroup: r,
		switchLayoutGroup: (0, D.useContext)(Xf),
		isPresent: t,
		safeToRemove: n
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/features/drag.mjs
var hp = {
	pan: { Feature: lp },
	drag: {
		Feature: sp,
		ProjectionNode: $l,
		MeasureLayout: mp
	}
};
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/gestures/hover.mjs
function gp(e, t, n, r, i) {
	let { props: a } = e, o = "while" + n;
	!i && e.animationState && a[o] && e.animationState.setActive(o, r === "Start");
	let s = a["on" + n + r];
	s && V.postRender(() => s(t, wu(t)));
}
var _p = class extends Rd {
	mount() {
		let { current: e } = this.node;
		e && (this.unmount = wd(e, (e, t) => (gp(this.node, t, "Hover", "Start"), (e) => gp(this.node, e, "Hover", "End"))));
	}
	unmount() {}
}, vp = class extends Rd {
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
		this.unmount = it(Xl(this.node.current, "focus", () => this.onFocus()), Xl(this.node.current, "blur", () => this.onBlur()));
	}
	unmount() {}
};
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/gestures/press.mjs
function yp(e, t, n, r) {
	e.current instanceof HTMLButtonElement && e.current.disabled || gp(e, t, "Tap", n, r);
}
var bp = class extends Rd {
	constructor() {
		super(...arguments), this.options = {};
	}
	mount() {
		let { current: e } = this.node;
		e && (this.update(), this.unmount = Id(e, (e, t) => (yp(this.node, t, "Start"), {
			onComplete: (e, { success: t }) => yp(this.node, e, t ? "" : "Cancel"),
			onRepeat: () => yp(this.node, t, "", !0)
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
}, xp = /* @__PURE__ */ new WeakMap(), Sp = /* @__PURE__ */ new WeakMap(), Cp = (e) => {
	let t = xp.get(e.target);
	t && t(e);
}, wp = (e) => {
	e.forEach(Cp);
};
function Tp({ root: e, ...t }) {
	let n = e || document;
	Sp.has(n) || Sp.set(n, {});
	let r = Sp.get(n), i = JSON.stringify(t);
	return r[i] || (r[i] = new IntersectionObserver(wp, {
		root: e,
		...t
	})), r[i];
}
function Ep(e, t, n) {
	let r = Tp(t);
	return xp.set(e, n), r.observe(e), () => {
		xp.delete(e), r.unobserve(e);
	};
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/motion/features/viewport/index.mjs
var Dp = {
	some: 0,
	all: 1
}, Op = class extends Rd {
	constructor() {
		super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
	}
	startObserver() {
		this.stopObserver?.();
		let { viewport: e = {} } = this.node.getProps(), { root: t, margin: n, amount: r = "some", once: i } = e, a = {
			root: t ? t.current : void 0,
			rootMargin: n,
			threshold: typeof r == "number" ? r : Dp[r]
		}, o = (e) => {
			let { isIntersecting: t } = e;
			if (this.isInView === t || (this.isInView = t, i && !t && this.hasEnteredView)) return;
			t && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", t);
			let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(), a = t ? n : r;
			a && a(e);
		};
		this.stopObserver = Ep(this.node.current, a, o);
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
		].some(kp(e, t)) && this.startObserver();
	}
	unmount() {
		this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
	}
};
function kp({ viewport: e = {} }, { viewport: t = {} } = {}) {
	return (n) => e[n] !== t[n];
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs
var Ap = /*@__PURE__*/ np(/* @__PURE__ */ Object.assign({}, op, {
	inView: { Feature: Op },
	tap: { Feature: bp },
	focus: { Feature: vp },
	hover: { Feature: _p }
}, hp, { layout: {
	ProjectionNode: $l,
	MeasureLayout: mp
} }), rp);
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/value/use-motion-value.mjs
function jp(e) {
	let t = Ke(() => lo(e)), { isStatic: n } = (0, D.useContext)(Qd);
	if (n) {
		let [, n] = (0, D.useState)(e);
		(0, D.useEffect)(() => t.on("change", n), []);
	}
	return t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/value/use-combine-values.mjs
function Mp(e, t) {
	let n = jp(t()), r = () => n.set(t());
	return r(), qe(() => {
		let t = () => V.preRender(r, !1, !0), n = e.map((e) => e.on("change", t));
		return r(), () => {
			n.forEach((e) => e()), $n(r);
		};
	}), n;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/value/use-computed.mjs
function Np(e) {
	so.current = [], e();
	let t = Mp(so.current, e);
	return so.current = void 0, t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/value/use-transform.mjs
function Pp(e, t, n, r) {
	if (typeof e == "function") return Np(e);
	if (n !== void 0 && !Array.isArray(n) && typeof t != "function") return Ip(e, t, n, r);
	let i = typeof t == "function" ? t : Ld(t, n, r), a = Array.isArray(e) ? Fp(e, i) : Fp([e], ([e]) => i(e)), o = Array.isArray(e) ? void 0 : e.accelerate;
	if (o && !o.isTransformed && typeof t != "function" && Array.isArray(n) && r?.clamp !== !1 && !r?.mixer) {
		let e = r?.ease;
		a.accelerate = {
			...o,
			times: [
				0,
				...t,
				1
			],
			keyframes: [
				n[0],
				...n,
				n[n.length - 1]
			],
			isTransformed: !0,
			...e ? { ease: Array.isArray(e) ? [e[0], ...e] : e } : {}
		};
	}
	return a;
}
function Fp(e, t) {
	let n = Ke(() => []);
	return Mp(e, () => {
		n.length = 0;
		let r = e.length;
		for (let t = 0; t < r; t++) n[t] = e[t].get();
		return t(n);
	});
}
function Ip(e, t, n, r) {
	let i = Ke(() => Object.keys(n)), a = Ke(() => ({}));
	for (let o of i) a[o] = Pp(e, t, n[o], r);
	return a;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs
function Lp() {
	!lu.current && du();
	let [e] = (0, D.useState)(cu.current);
	return e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/hooks/animation-controls.mjs
function Rp(e) {
	e.values.forEach((e) => e.stop());
}
function zp(e, t) {
	[...t].reverse().forEach((n) => {
		let r = e.getVariant(n);
		r && Mo(e, r), e.variantChildren && e.variantChildren.forEach((e) => {
			zp(e, t);
		});
	});
}
function Bp(e, t) {
	if (Array.isArray(t)) return zp(e, t);
	if (typeof t == "string") return zp(e, [t]);
	Mo(e, t);
}
function Vp() {
	let e = /* @__PURE__ */ new Set(), t = {
		subscribe(t) {
			return e.add(t), () => void e.delete(t);
		},
		start(t, n) {
			let r = [];
			return e.forEach((e) => {
				r.push(Vo(e, t, { transitionOverride: n }));
			}), Promise.all(r);
		},
		set(t) {
			return e.forEach((e) => {
				Bp(e, t);
			});
		},
		stop() {
			e.forEach((e) => {
				Rp(e);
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
function Hp(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function Up(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && Hp(t) ? ls(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function Wp(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function Gp(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function Kp(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : Gp(t, r) ?? e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function qp(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (Xe(e, i), r--);
	}
}
function Jp(e, t, n, r, i, a) {
	qp(e, i, a);
	for (let o = 0; o < t.length; o++) e.push({
		value: t[o],
		at: Mn(i, a, r[o]),
		easing: /* @__PURE__ */ Et(n, o)
	});
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function Yp(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function Xp(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var Zp = "easeInOut", Qp = 20;
function $p(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, m = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : Kp(f, e, d, u);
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
				let c = nm(e), { delay: l = 0, times: u = Fr(c), type: d = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: g = 0, ..._ } = n, { ease: v = t.ease || "easeOut", duration: b } = n;
				r.mixer ||= n.mixer;
				let x = typeof l == "function" ? l(a, s) : l, S = c.length, C = H(d) ? d : i?.[d || "keyframes"];
				if (S <= 2 && C) {
					let e = 100;
					if (S === 2 && am(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						..._
					};
					b !== void 0 && (n.duration = /* @__PURE__ */ st(b));
					let r = ar(n, e, C);
					v = r.ease, b = r.duration;
				}
				b ??= o;
				let w = f + x;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let T = u.length - c.length;
				if (T > 0 && Pr(u, T), c.length === 1 && c.unshift(null), m && m < Qp) {
					let e = b > 0 ? g / b : 0;
					b = Wp(b, m, g);
					let t = [...c], n = [...u];
					v = Array.isArray(v) ? [...v] : [v];
					let r = [...v], i = h === "reverse" || h === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ mt(e) : e)));
					for (let s = 0; s < m; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), v.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), v.push(e === 0 ? "linear" : /* @__PURE__ */ Et(f, e - 1));
					}
					Yp(u, m, e);
				}
				let E = w + b;
				Jp(r, c, v, u, w, E), y = Math.max(x + b, y), p = Math.max(E, p);
			};
			if (No(g)) {
				let e = em(g, c);
				b(_, v, tm("default", e));
			} else {
				let e = Up(g, _, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					_ = _, v = v;
					let r = em(e[n], c);
					for (let e in _) b(_[e], rm(v, e), tm(e, r), n, t);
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
			a.sort(Xp);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ at(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(Zp)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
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
function em(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function tm(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function nm(e) {
	return Array.isArray(e) ? e : [e];
}
function rm(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var im = (e) => typeof e == "number", am = (e) => e.every(im);
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/animate/subject.mjs
function om(e, t) {
	return No(e) || typeof e == "number" || typeof e == "string" && !Hp(t);
}
function sm(e, t, n, r) {
	let i = [];
	if (om(e, t)) i.push(cc(e, Hp(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return i;
		let a = Up(e, t, r), o = a.length;
		for (let e = 0; e < o; e++) {
			let r = a[e], s = { ...n };
			"delay" in s && typeof s.delay == "function" && (s.delay = s.delay(e, o)), r instanceof Element ? i.push(...ic(r, t, s, eu.get(r))) : i.push(...ns(es(r) ?? ac, r, t, s));
		}
	}
	return i;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function cm(e, t, n, r) {
	let i = [], a = $p(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = lo(0);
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
	}), t, n, { spring: Ar }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion;
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...sm(n, e, {
			...t,
			reduceMotion: o
		}));
	}), i;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var lm = 0;
function um({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function dm(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var fm = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function pm(e) {
	e.pause(), e.time = 0, e.stop();
}
var mm = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = os.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new ro(n), this.watch()) : (this.invalidate(), this.flush());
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
				name: "_m" + lm++,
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
				name: "_m" + lm++,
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
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = um(this.options, n, r), a = um(this.options, n, t, i)[1], o = Math.abs(this.speed);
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
		this.group &&= (pm(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, pm(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, d = {};
		l?.reduceMotion !== void 0 && (d.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (d.skipAnimations = l.skipAnimations), Object.assign(d, u);
		let f = /* @__PURE__ */ new Map(), p = {}, m = os.current;
		os.current = this.motionScope;
		let h;
		try {
			h = cm(this.toSequence(f), {
				defaultTransition: r,
				...d
			}, l, p);
		} finally {
			os.current = m;
		}
		let g = p.labels, _ = d.duration ?? p.duration, v = p.duration ? _ / p.duration : 1;
		if (g.forEach((e, t) => g.set(t, e * v)), this.markers = [], f.forEach((e, t) => {
			e.time = g.get(t), g.delete(t), _ = Math.max(_, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = g, this.totalDuration = _, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = lo(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), h.unshift(this.clockAnimation = cc(e, [0, _], {
				...d,
				duration: _,
				ease: "linear"
			}));
		}
		let y = this.group = new ro(h), { delay: b = 0, repeat: x = 0, repeatDelay: S = 0 } = this.options, [C, w] = um(this.options, e, n);
		n > b && (n = um(this.options, _, Math.min(w, _), C)[1]), this.isDone && n < b + (x + 1) * (_ + S) - S && this.newFinished(), this.scrollTimeline ? this.detachScroll = y.attachTimeline(this.scrollTimeline) : (y.speed = this.playbackSpeed, this.isPaused && y.pause(), n && (y.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), fm(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? fm(n, r) : r === void 0 ? n : Array.isArray(n) ? dm(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : Gp(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return um(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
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
		return this.pause(), this.time = um(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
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
			t?.(), e && Xe(e.animations, this);
		});
	}
};
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/animate/index.mjs
function hm(e) {
	return Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence);
}
function gm(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	function i(e, i, a) {
		let o = os.current?.transition, s = {};
		n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r);
		let c;
		if (hm(e)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new mm(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new mm([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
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
			}, sm(e, i, l, t));
		}
		return c;
	}
	return i;
}
var _m = /* @__PURE__ */ Object.assign(/* @__PURE__ */ gm(), {
	addEffect: Qo,
	removeEffect: $o
});
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/animation/hooks/use-animation.mjs
function vm() {
	let e = Ke(Vp);
	return qe(e.mount, []), e;
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/render/dom/viewport/index.mjs
var ym = {
	some: 0,
	all: 1
};
function bm(e, t, { root: n, margin: r, amount: i = "some" } = {}) {
	let a = ls(e);
	t = cs(t);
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
		threshold: typeof i == "number" ? i : ym[i]
	});
	return a.forEach((e) => s.observe(e)), ss(() => s.disconnect());
}
// node_modules/.pnpm/framer-motion@14.14.0_react_cfaa507e7ed8d5ff86fc9a9cfc801b22/node_modules/framer-motion/dist/es/utils/use-in-view.mjs
function xm(e, { root: t, margin: n, amount: r, once: i = !1, initial: a = !1 } = {}) {
	let [o, s] = (0, D.useState)(a), [c, l] = (0, D.useState)({});
	return (0, D.useEffect)(() => {
		let a = c.current = e.current;
		return !a || i && o ? void 0 : bm(a, () => (s(!0), i ? void 0 : () => s(!1)), {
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
var Sm = g(), Y = Ap;
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Cm(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Cm(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function wm() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Cm(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Tm = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Em = (e, t) => ({
	classGroupId: e,
	validator: t
}), Dm = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Om = "-", km = [], Am = "arbitrary..", jm = (e) => {
	let t = Pm(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Nm(e);
			let n = e.split(Om);
			return Mm(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Tm(i, t) : t : i || km;
			}
			return n[e] || km;
		}
	};
}, Mm = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Mm(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Om) : e.slice(t).join(Om), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Nm = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Am + r : void 0;
})(), Pm = (e) => {
	let { theme: t, classGroups: n } = e;
	return Fm(n, t);
}, Fm = (e, t) => {
	let n = Dm();
	for (let r in e) Im(e[r], n, r, t);
	return n;
}, Im = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Lm(e[a], t, n, r);
}, Lm = (e, t, n, r) => {
	typeof e == "string" ? Rm(e, t, n) : typeof e == "function" ? zm(e, t, n, r) : Bm(e, t, n, r);
}, Rm = (e, t, n) => {
	let r = e === "" ? t : Vm(t, e);
	r.classGroupId = n;
}, zm = (e, t, n, r) => {
	Hm(e) ? Im(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Em(n, e)));
}, Bm = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Im(o, Vm(t, a), n, r);
	}
}, Vm = (e, t) => {
	let n = e, r = t.split(Om), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Dm(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Hm = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Um = (e) => {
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
}, Wm = "!", Gm = ":", Km = [], qm = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Jm = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === Gm) {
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
		s.endsWith(Wm) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Wm) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(Wm) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return qm(t, l, c, d);
	};
	if (t) {
		let e = t + Gm, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : qm(Km, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Ym = (e) => {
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
}, Xm = (e) => ({
	cache: Um(e.cacheSize),
	parseClassName: Jm(e),
	sortModifiers: Ym(e),
	postfixLookupClassGroupIds: Zm(e),
	...jm(e)
}), Zm = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Qm = /\s+/, $m = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Qm), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + Wm : _, y = v + g;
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
}, eh = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = th(n)) && (i && (i += " "), i += r);
	return i;
}, th = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = th(e[r])) && (n && (n += " "), n += t);
	return n;
}, nh = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Xm(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = $m(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(eh(...e));
}, rh = [], ih = (e) => {
	let t = (t) => t[e] || rh;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, ah = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, oh = /^\((?:(\w[\w-]*):)?(.+)\)$/i, sh = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, ch = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, lh = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, uh = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, dh = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, fh = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, ph = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, mh = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, hh = (e) => sh.test(e), X = (e) => !!e && !Number.isNaN(Number(e)), gh = (e) => !!e && Number.isInteger(Number(e)), _h = (e) => e.endsWith("%") && X(e.slice(0, -1)), vh = (e) => ch.test(e), yh = () => !0, bh = (e) => (lh.test(e) || uh.test(e)) && !dh.test(e), xh = (e) => fh.test(e) && !dh.test(e), Sh = () => !1, Ch = (e) => ph.test(e), wh = (e) => mh.test(e), Th = (e) => !Z(e) && !Q(e), Eh = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Dh = (e) => Wh(e, Jh, Sh), Z = (e) => ah.test(e), Oh = (e) => Wh(e, Yh, bh), kh = (e) => Wh(e, Xh, xh), Ah = (e) => Wh(e, Zh, X), jh = (e) => Wh(e, $h, yh), Mh = (e) => Wh(e, Qh, Sh), Nh = (e) => Wh(e, Kh, Sh), Ph = (e) => Wh(e, qh, wh), Fh = (e) => Wh(e, eg, Ch), Q = (e) => oh.test(e), Ih = (e) => Gh(e, Yh), Lh = (e) => Gh(e, Xh, !0), Rh = (e) => Gh(e, Qh), zh = (e) => Gh(e, Kh), Bh = (e) => Gh(e, Jh), Vh = (e) => Gh(e, qh), Hh = (e) => Gh(e, eg, !0), Uh = (e) => Gh(e, $h, !0), Wh = (e, t, n) => {
	let r = ah.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Gh = (e, t, n = !1) => {
	let r = oh.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Kh = (e) => e === "position" || e === "percentage", qh = (e) => e === "image" || e === "url", Jh = (e) => e === "length" || e === "size" || e === "bg-size", Yh = (e) => e === "length", Xh = (e) => e !== "color", Zh = (e) => e === "number", Qh = (e) => e === "family-name", $h = (e) => e === "number" || e === "weight", eg = (e) => e === "shadow", tg = /*#__PURE__*/ nh(() => {
	let e = ih("color"), t = ih("font"), n = ih("text"), r = ih("font-weight"), i = ih("tracking"), a = ih("leading"), o = ih("breakpoint"), s = ih("container"), c = ih("spacing"), l = ih("radius"), u = ih("shadow"), d = ih("inset-shadow"), f = ih("text-shadow"), p = ih("drop-shadow"), m = ih("blur"), h = ih("perspective"), g = ih("aspect"), _ = ih("ease"), v = ih("animate"), y = () => [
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
		hh,
		"full",
		"auto",
		...w()
	], E = () => [
		gh,
		"none",
		"subgrid",
		Q,
		Z
	], D = () => [
		"auto",
		{ span: [
			"full",
			gh,
			Q,
			Z
		] },
		gh,
		Q,
		Z
	], O = () => [
		gh,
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
	], M = () => ["auto", ...w()], N = () => [
		hh,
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
	], ee = () => [
		s,
		hh,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		hh,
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
	], F = () => [
		e,
		Q,
		Z
	], te = () => [
		...b(),
		zh,
		Nh,
		{ position: [Q, Z] }
	], ne = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], re = () => [
		"auto",
		"cover",
		"contain",
		Bh,
		Dh,
		{ size: [Q, Z] }
	], I = () => [
		_h,
		Ih,
		Oh
	], ie = () => [
		"",
		"none",
		"full",
		l,
		Q,
		Z
	], ae = () => [
		"",
		X,
		Ih,
		Oh
	], oe = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], se = () => [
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
	], ce = () => [
		X,
		_h,
		Lh,
		kh
	], le = () => [
		"",
		"none",
		m,
		Q,
		Z
	], ue = () => [
		"none",
		X,
		Q,
		Z
	], de = () => [
		"none",
		X,
		Q,
		Z
	], fe = () => [
		X,
		Q,
		Z
	], pe = () => [
		hh,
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
			blur: [vh],
			breakpoint: [vh],
			color: [yh],
			container: [vh],
			"drop-shadow": [vh],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Th],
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
			"inset-shadow": [vh],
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
			radius: [vh],
			shadow: [vh],
			spacing: ["px", X],
			text: [vh],
			"text-shadow": [vh],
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
				hh,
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
			"container-named": [Eh],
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
				gh,
				"auto",
				Q,
				Z
			] }],
			basis: [{ basis: [
				hh,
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
				hh,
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
				gh,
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
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...ee()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ee()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ee()] }],
			"block-size": [{ block: ["auto", ...P()] }],
			"min-block-size": [{ "min-block": ["auto", ...P()] }],
			"max-block-size": [{ "max-block": ["none", ...P()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Ih,
				Oh
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Uh,
				jh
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
				_h,
				Q,
				Z
			] }],
			"font-family": [{ font: [
				Rh,
				Mh,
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
			"placeholder-color": [{ placeholder: F() }],
			"text-color": [{ text: F() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...oe(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				X,
				"from-font",
				"auto",
				Ih,
				zh,
				Oh
			] }],
			"text-decoration-color": [{ decoration: F() }],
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
				gh,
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
			"bg-position": [{ bg: te() }],
			"bg-repeat": [{ bg: ne() }],
			"bg-size": [{ bg: re() }],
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
						gh,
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
						gh,
						Q,
						Z
					]
				},
				Vh,
				Ph
			] }],
			"bg-color": [{ bg: F() }],
			"gradient-from-pos": [{ from: I() }],
			"gradient-via-pos": [{ via: I() }],
			"gradient-to-pos": [{ to: I() }],
			"gradient-from": [{ from: F() }],
			"gradient-via": [{ via: F() }],
			"gradient-to": [{ to: F() }],
			rounded: [{ rounded: ie() }],
			"rounded-s": [{ "rounded-s": ie() }],
			"rounded-e": [{ "rounded-e": ie() }],
			"rounded-t": [{ "rounded-t": ie() }],
			"rounded-r": [{ "rounded-r": ie() }],
			"rounded-b": [{ "rounded-b": ie() }],
			"rounded-l": [{ "rounded-l": ie() }],
			"rounded-ss": [{ "rounded-ss": ie() }],
			"rounded-se": [{ "rounded-se": ie() }],
			"rounded-ee": [{ "rounded-ee": ie() }],
			"rounded-es": [{ "rounded-es": ie() }],
			"rounded-tl": [{ "rounded-tl": ie() }],
			"rounded-tr": [{ "rounded-tr": ie() }],
			"rounded-br": [{ "rounded-br": ie() }],
			"rounded-bl": [{ "rounded-bl": ie() }],
			"border-w": [{ border: ae() }],
			"border-w-x": [{ "border-x": ae() }],
			"border-w-y": [{ "border-y": ae() }],
			"border-w-s": [{ "border-s": ae() }],
			"border-w-e": [{ "border-e": ae() }],
			"border-w-bs": [{ "border-bs": ae() }],
			"border-w-be": [{ "border-be": ae() }],
			"border-w-t": [{ "border-t": ae() }],
			"border-w-r": [{ "border-r": ae() }],
			"border-w-b": [{ "border-b": ae() }],
			"border-w-l": [{ "border-l": ae() }],
			"divide-x": [{ "divide-x": ae() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": ae() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...oe(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...oe(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: F() }],
			"border-color-x": [{ "border-x": F() }],
			"border-color-y": [{ "border-y": F() }],
			"border-color-s": [{ "border-s": F() }],
			"border-color-e": [{ "border-e": F() }],
			"border-color-bs": [{ "border-bs": F() }],
			"border-color-be": [{ "border-be": F() }],
			"border-color-t": [{ "border-t": F() }],
			"border-color-r": [{ "border-r": F() }],
			"border-color-b": [{ "border-b": F() }],
			"border-color-l": [{ "border-l": F() }],
			"divide-color": [{ divide: F() }],
			"outline-style": [{ outline: [
				...oe(),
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
				Ih,
				Oh
			] }],
			"outline-color": [{ outline: F() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Hh,
				Fh
			] }],
			"shadow-color": [{ shadow: F() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Hh,
				Fh
			] }],
			"inset-shadow-color": [{ "inset-shadow": F() }],
			"ring-w": [{ ring: ae() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: F() }],
			"ring-offset-w": [{ "ring-offset": [X, Oh] }],
			"ring-offset-color": [{ "ring-offset": F() }],
			"inset-ring-w": [{ "inset-ring": ae() }],
			"inset-ring-color": [{ "inset-ring": F() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Hh,
				Fh
			] }],
			"text-shadow-color": [{ "text-shadow": F() }],
			opacity: [{ opacity: [
				X,
				Q,
				Z
			] }],
			"mix-blend": [{ "mix-blend": [
				...se(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": se() }],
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
			"mask-image-linear-from-pos": [{ "mask-linear-from": ce() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": ce() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": F() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": F() }],
			"mask-image-t-from-pos": [{ "mask-t-from": ce() }],
			"mask-image-t-to-pos": [{ "mask-t-to": ce() }],
			"mask-image-t-from-color": [{ "mask-t-from": F() }],
			"mask-image-t-to-color": [{ "mask-t-to": F() }],
			"mask-image-r-from-pos": [{ "mask-r-from": ce() }],
			"mask-image-r-to-pos": [{ "mask-r-to": ce() }],
			"mask-image-r-from-color": [{ "mask-r-from": F() }],
			"mask-image-r-to-color": [{ "mask-r-to": F() }],
			"mask-image-b-from-pos": [{ "mask-b-from": ce() }],
			"mask-image-b-to-pos": [{ "mask-b-to": ce() }],
			"mask-image-b-from-color": [{ "mask-b-from": F() }],
			"mask-image-b-to-color": [{ "mask-b-to": F() }],
			"mask-image-l-from-pos": [{ "mask-l-from": ce() }],
			"mask-image-l-to-pos": [{ "mask-l-to": ce() }],
			"mask-image-l-from-color": [{ "mask-l-from": F() }],
			"mask-image-l-to-color": [{ "mask-l-to": F() }],
			"mask-image-x-from-pos": [{ "mask-x-from": ce() }],
			"mask-image-x-to-pos": [{ "mask-x-to": ce() }],
			"mask-image-x-from-color": [{ "mask-x-from": F() }],
			"mask-image-x-to-color": [{ "mask-x-to": F() }],
			"mask-image-y-from-pos": [{ "mask-y-from": ce() }],
			"mask-image-y-to-pos": [{ "mask-y-to": ce() }],
			"mask-image-y-from-color": [{ "mask-y-from": F() }],
			"mask-image-y-to-color": [{ "mask-y-to": F() }],
			"mask-image-radial": [{ "mask-radial": [Q, Z] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": ce() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": ce() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": F() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": F() }],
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
			"mask-image-conic-from-pos": [{ "mask-conic-from": ce() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": ce() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": F() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": F() }],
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
			"mask-position": [{ mask: te() }],
			"mask-repeat": [{ mask: ne() }],
			"mask-size": [{ mask: re() }],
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
			blur: [{ blur: le() }],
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
				Hh,
				Fh
			] }],
			"drop-shadow-color": [{ "drop-shadow": F() }],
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
			"backdrop-blur": [{ "backdrop-blur": le() }],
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
			rotate: [{ rotate: ue() }],
			"rotate-x": [{ "rotate-x": ue() }],
			"rotate-y": [{ "rotate-y": ue() }],
			"rotate-z": [{ "rotate-z": ue() }],
			scale: [{ scale: de() }],
			"scale-x": [{ "scale-x": de() }],
			"scale-y": [{ "scale-y": de() }],
			"scale-z": [{ "scale-z": de() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: fe() }],
			"skew-x": [{ "skew-x": fe() }],
			"skew-y": [{ "skew-y": fe() }],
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
			translate: [{ translate: pe() }],
			"translate-x": [{ "translate-x": pe() }],
			"translate-y": [{ "translate-y": pe() }],
			"translate-z": [{ "translate-z": pe() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				gh,
				Q,
				Z
			] }],
			accent: [{ accent: F() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: F() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": F() }],
			"scrollbar-track-color": [{ "scrollbar-track": F() }],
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
			fill: [{ fill: ["none", ...F()] }],
			"stroke-w": [{ stroke: [
				X,
				Ih,
				Oh,
				Ah
			] }],
			stroke: [{ stroke: ["none", ...F()] }],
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
	return tg(wm(e));
}
// action-search-bar.tsx
var ng = "cubic-bezier(0.23, 1, 0.32, 1)", rg = 400, ig = 3, ag = /[\s\-_/.]/, og = /\s+/g, sg = /mac|iphone|ipad/i, cg = (e, t) => t === 0 || ag.test(e[t - 1] ?? "");
function lg(e, t, n) {
	for (let r = n; r < e.length; r++) if (e[r] === t && cg(e, r)) return r;
	return n;
}
function ug(e, t, n) {
	let r = [], i = 0, a = 0;
	for (let o of t) {
		let t = e.indexOf(o, a);
		if (t < 0) return null;
		let s = r.at(-1);
		n && (s === void 0 || t !== s + 1) && (t = lg(e, o, t)), i += s !== void 0 && t === s + 1 ? 6 : 1, i += cg(e, t) ? 8 : 0, i -= s === void 0 ? t * .5 : (t - s - 1) * .2, r.push(t), a = t + 1;
	}
	return {
		score: i,
		matches: r
	};
}
function dg(e) {
	return e.toLowerCase().replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي");
}
function fg(e, t) {
	let n = dg(e), r = dg(t).replace(og, "");
	if (!r) return {
		score: 0,
		matches: []
	};
	let i = n.indexOf(r);
	if (i >= 0) {
		let e = Array.from({ length: r.length }, (e, t) => i + t);
		return {
			score: 100 - i + (cg(n, i) ? 30 : 0),
			matches: e
		};
	}
	return ug(n, r, !0) ?? ug(n, r, !1);
}
function pg(e, t) {
	let n = fg(e.item.label, t);
	if (n) return n;
	let r = [...e.path.map((e) => e.label), ...e.item.keywords ?? []], i = null;
	for (let e of r) {
		let n = fg(e, t);
		n && (i === null || n.score > i) && (i = n.score);
	}
	return i === null ? null : {
		score: i / 2,
		matches: []
	};
}
function mg(e, t = []) {
	let n = [];
	for (let r of e) n.push({
		item: r,
		path: t
	}), r.children && n.push(...mg(r.children, [...t, r]));
	return n;
}
function hg(e, t) {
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
function gg(e, t, n, r, i) {
	let a = e?.children ?? t, o = e?.label;
	if (!n.trim()) {
		let t = hg(a.filter((e) => !e.searchOnly).map((e) => ({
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
	for (let e of mg(a)) {
		let t = pg(e, n);
		t && s.push({
			...e,
			key: e.item.id,
			...t
		});
	}
	let c = hg(s, o);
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
function _g(e, t) {
	return mg(e).find((e) => e.item.id === t);
}
function vg({ text: e, matches: t }) {
	if (t.length === 0) return /* @__PURE__ */ (0, q.jsx)(q.Fragment, { children: e });
	let n = new Set(t), r = [];
	for (let t = 0; t < e.length; t++) {
		let i = n.has(t), a = r.at(-1);
		a && a.on === i ? a.text += e[t] : r.push({
			start: t,
			text: e[t] ?? "",
			on: i
		});
	}
	return /* @__PURE__ */ (0, q.jsx)(q.Fragment, { children: r.map((e) => e.on ? /* @__PURE__ */ (0, q.jsx)("b", {
		className: "font-semibold text-zinc-950 dark:text-white",
		children: e.text
	}, e.start) : /* @__PURE__ */ (0, q.jsx)("span", { children: e.text }, e.start)) });
}
function yg({ children: e }) {
	return /* @__PURE__ */ (0, q.jsx)("kbd", {
		className: "inline-flex h-5 min-w-5 items-center justify-center rounded border border-zinc-200 bg-zinc-50 px-1 font-sans text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400",
		children: e
	});
}
function bg({ item: e, status: t }) {
	return t === "pending" ? /* @__PURE__ */ (0, q.jsx)(ve, {
		"aria-hidden": "true",
		className: "size-4 animate-spin text-zinc-500 dark:text-zinc-400"
	}) : t === "done" ? /* @__PURE__ */ (0, q.jsx)(ie, {
		"aria-hidden": "true",
		className: "size-4 text-zinc-900 dark:text-zinc-100"
	}) : e.children ? /* @__PURE__ */ (0, q.jsx)(oe, {
		"aria-hidden": "true",
		className: "rtl-direction size-4 text-zinc-400"
	}) : e.href ? /* @__PURE__ */ (0, q.jsx)(P, {
		"aria-hidden": "true",
		className: "size-4 text-zinc-400"
	}) : e.shortcut ? /* @__PURE__ */ (0, q.jsx)("span", {
		"aria-hidden": "true",
		className: "flex gap-0.5",
		children: e.shortcut.map((e) => /* @__PURE__ */ (0, q.jsx)(yg, { children: e }, e))
	}) : null;
}
function xg(e) {
	return (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (e.code === "KeyK" || e.key.toLowerCase() === "k");
}
function Sg(e, t) {
	let n = document.querySelector("#modal-root:not(.hidden), dialog[open]") ?? e?.closest("[aria-modal=\"true\"]");
	return !(!n || n.contains(t));
}
function Cg() {
	let [e, t] = (0, D.useState)(!0);
	return (0, D.useEffect)(() => {
		t(sg.test(navigator.userAgent));
	}, []), e;
}
function wg({ items: e = [], defaultRecent: t = [], onSelect: n, queryAction: r, onOpenChange: i, defaultOpen: a = !1, shortcut: o = !1, label: s = "البحث في الأوامر", placeholder: c = "ابحث أو انتقل إلى…", className: l }) {
	let u = (0, D.useId)(), d = `${u}-input`, f = `${u}-listbox`, p = (e) => `${u}-option-${e}`, m = Lp(), h = Cg(), [g, _] = (0, D.useState)(a), [v, y] = (0, D.useState)(""), [b, x] = (0, D.useState)([]), [S, C] = (0, D.useState)(0), [w, T] = (0, D.useState)(null), [E, O] = (0, D.useState)(t), [k, A] = (0, D.useState)(""), j = (0, D.useRef)(null), M = (0, D.useRef)(null), N = (0, D.useRef)(null), ee = (0, D.useRef)(null), P = (0, D.useRef)(null), F = (0, D.useRef)(null), te = (0, D.useRef)(!0), ne = (0, D.useRef)(!1), re = (0, D.useRef)(!1), I = (0, D.useRef)(0), ie = (0, D.useRef)(0), ae = (0, D.useRef)(null), oe = (0, D.useRef)(void 0), se = (0, D.useRef)(0), ce = b.at(-1), le = (0, D.useMemo)(() => E.map((t) => _g(e, t)).filter((e) => e !== void 0 && !e.item.children).slice(0, ig), [E, e]), ue = (0, D.useMemo)(() => gg(ce, e, v, le, r), [
		ce,
		e,
		v,
		le,
		r
	]), de = (0, D.useMemo)(() => ue.flatMap((e) => e.rows), [ue]), fe = Math.min(S, de.length - 1), pe = g ? de[fe] : void 0, L = (0, D.useCallback)((e) => {
		_(e), i?.(e);
	}, [i]), R = (0, D.useCallback)((e) => {
		g || (re.current = e === "pointer", C(0), L(!0));
	}, [g, L]), me = (0, D.useCallback)((e) => {
		window.clearTimeout(oe.current), se.current += 1, T(null), L(!1), y(""), x([]), C(0);
		let t = ae.current;
		ae.current = null, e && t?.isConnected && t.focus();
	}, [L]);
	(0, D.useEffect)(() => () => window.clearTimeout(oe.current), []), (0, D.useEffect)(() => {
		let e = j.current;
		if (!e) return;
		let t = new IntersectionObserver(([e]) => {
			te.current = e?.isIntersecting ?? !0;
		});
		return t.observe(e), () => t.disconnect();
	}, []);
	let he = (0, D.useRef)({
		open: g,
		openPalette: R,
		closePalette: me
	});
	(0, D.useEffect)(() => {
		he.current = {
			open: g,
			openPalette: R,
			closePalette: me
		};
	}), (0, D.useEffect)(() => {
		let e = (e) => {
			let t = j.current;
			if (!(xg(e) && t && te.current) || e.defaultPrevented) return;
			let n = document.activeElement, r = n instanceof Node && t.contains(n);
			if (!(o || r || ne.current) || Sg(n, t)) return;
			e.preventDefault(), e.stopPropagation();
			let i = he.current;
			i.open ? i.closePalette(!0) : (n instanceof HTMLElement && !r && (ae.current = n), M.current?.focus(), M.current?.select(), i.openPalette("keyboard"));
		};
		return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
	}, [o]), (0, D.useLayoutEffect)(() => {
		let e = N.current;
		g && e && re.current && (re.current = !1, e.animate([{ opacity: 0 }, { opacity: 1 }], {
			duration: 120,
			easing: ng
		}));
	}, [g]), (0, D.useLayoutEffect)(() => {
		let e = ee.current, t = P.current;
		if (!(g && e && t)) return;
		let n, r = () => {
			let r = `${t.offsetHeight}px`;
			n?.stop(), !m && performance.now() < ie.current ? n = _m(e, { height: r }, {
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
		let e = F.current, t = I.current;
		I.current = 0, e && t !== 0 && e.animate([{
			transform: m ? "none" : `translateX(${t * 14}px)`,
			opacity: 0
		}, {
			transform: "none",
			opacity: 1
		}], {
			duration: 200,
			easing: ng
		});
	}, [b.length]), (0, D.useLayoutEffect)(() => {
		let e = F.current, t = document.getElementById(p(fe));
		if (!(g && e && t)) return;
		let n = t.offsetTop, r = n + t.offsetHeight;
		n < e.scrollTop + 6 ? e.scrollTop = n - 30 : r > e.scrollTop + e.clientHeight - 6 && (e.scrollTop = r - e.clientHeight + 6);
	}, [
		g,
		fe,
		ue
	]);
	let ge = (e, t) => {
		t === "pointer" && (I.current = 1, ie.current = performance.now() + 150), x((t) => [...t, e]), y(""), C(0), A(`${e.label}, ${e.children?.length ?? 0} خيارات`);
	}, _e = (t) => {
		let n = b.at(-1);
		if (!n) return;
		t === "pointer" && (I.current = -1, ie.current = performance.now() + 150);
		let r = b.slice(0, -1);
		x(r), y("");
		let i = gg(r.at(-1), e, "", le).flatMap((e) => e.rows).findIndex((e) => e.key === n.id);
		C(Math.max(0, i)), A(r.at(-1)?.label ?? "كل الأوامر"), M.current?.focus();
	}, ve = (e, t) => {
		t === se.current && (T({
			key: e.key,
			phase: "done"
		}), A(`تم تنفيذ ${e.item.label}`), oe.current = window.setTimeout(() => {
			t === se.current && (O((t) => [e.item.id, ...t.filter((t) => t !== e.item.id)].slice(0, ig)), me(ae.current !== null));
		}, rg));
	}, ye = (e) => {
		se.current += 1;
		let t = se.current, r = n?.(e.item, [...b, ...e.path], v);
		r instanceof Promise ? (T({
			key: e.key,
			phase: "pending"
		}), A(`جارٍ تنفيذ ${e.item.label}`), r.then(() => ve(e, t), () => {
			t === se.current && (T(null), A(`تعذّر تنفيذ ${e.item.label}`));
		})) : ve(e, t);
	}, be = (e, t) => {
		w || (e.item.children ? ge(e.item, t) : ye(e));
	}, xe = (e) => {
		let t = de.length;
		t > 0 && C((Math.max(fe, 0) + e + t) % t);
	}, Se = (e) => {
		g ? de.length !== 0 && (e.preventDefault(), e.key === "Home" || e.key === "End" ? C(e.key === "Home" ? 0 : de.length - 1) : xe(e.key === "ArrowDown" ? 1 : -1)) : (e.preventDefault(), R("keyboard"));
	}, Ce = (e) => {
		e.preventDefault(), g ? pe && be(pe, "keyboard") : R("keyboard");
	}, we = (e) => {
		g ? (e.preventDefault(), me(!0)) : v && y("");
	}, Te = (e) => {
		if (w && e.key !== "Tab") e.preventDefault();
		else switch (e.key) {
			case "ArrowDown":
			case "ArrowUp":
			case "Home":
			case "End":
				Se(e);
				break;
			case "Enter":
				Ce(e);
				break;
			case "Backspace":
				g && v === "" && b.length > 0 && (e.preventDefault(), _e("keyboard"));
				break;
			case "Escape": we(e);
		}
	}, Ee = (e) => {
		y(e.target.value), C(0), R("keyboard");
	}, De = (e) => {
		e.button === 0 && R("pointer");
	}, Oe = (e) => {
		let t = e.relatedTarget;
		g && !(t instanceof Node && e.currentTarget.contains(t)) && (ae.current = null, me(!1));
	}, ke = ce ? ce.placeholder ?? `بحث في ${ce.label}…` : c, Ae = -1;
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: $("relative h-9 w-full max-w-md", l),
		dir: "rtl",
		onBlur: Oe,
		onPointerEnter: (e) => {
			ne.current = e.pointerType === "mouse";
		},
		onPointerLeave: () => {
			ne.current = !1;
		},
		ref: j,
		children: [/* @__PURE__ */ (0, q.jsxs)("div", {
			className: $("@container/palette search-surface absolute inset-x-0 top-0 z-30 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950", g ? "shadow-[0_16px_40px_-16px_rgb(0_0_0/0.2)] dark:shadow-[0_16px_40px_-16px_rgb(0_0_0/0.7)]" : "shadow-xs"),
			children: [/* @__PURE__ */ (0, q.jsxs)("div", {
				className: "flex h-[34px] items-center gap-2 px-2.5",
				children: [
					/* @__PURE__ */ (0, q.jsx)(Me, {
						"aria-hidden": "true",
						className: "size-4 shrink-0 text-zinc-400 dark:text-zinc-500"
					}),
					b.map((e, t) => /* @__PURE__ */ (0, q.jsx)("button", {
						"aria-label": `رجوع من ${e.label}`,
						className: "inline-flex h-6 shrink-0 items-center rounded-md bg-zinc-100 px-2 font-medium text-xs text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700",
						onClick: () => {
							t === b.length - 1 && !w && _e("pointer");
						},
						onPointerDown: (e) => e.preventDefault(),
						tabIndex: -1,
						type: "button",
						children: e.label
					}, e.id)),
					/* @__PURE__ */ (0, q.jsx)("label", {
						className: "sr-only",
						htmlFor: d,
						children: s
					}),
					/* @__PURE__ */ (0, q.jsx)("input", {
						"aria-activedescendant": pe ? p(fe) : void 0,
						"aria-autocomplete": "list",
						"aria-controls": g ? f : void 0,
						"aria-expanded": g,
						autoComplete: "off",
						className: "h-full min-w-0 flex-1 bg-transparent text-[13px] text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500",
						id: d,
						onChange: Ee,
						onKeyDown: Te,
						onPointerDown: De,
						placeholder: ke,
						readOnly: w !== null,
						ref: M,
						role: "combobox",
						spellCheck: !1,
						type: "text",
						value: v
					}),
					!g && /* @__PURE__ */ (0, q.jsxs)("span", {
						"aria-hidden": "true",
						dir: "ltr",
						className: "flex shrink-0 gap-0.5",
						children: [/* @__PURE__ */ (0, q.jsx)(yg, { children: h ? "⌘" : "Ctrl" }), /* @__PURE__ */ (0, q.jsx)(yg, { children: "K" })]
					})
				]
			}), g && /* @__PURE__ */ (0, q.jsxs)("div", {
				onPointerDown: (e) => e.preventDefault(),
				ref: N,
				children: [
					/* @__PURE__ */ (0, q.jsx)("div", { className: "border-zinc-100 border-t dark:border-zinc-800/80" }),
					/* @__PURE__ */ (0, q.jsx)("div", {
						className: "overflow-hidden",
						ref: ee,
						children: /* @__PURE__ */ (0, q.jsxs)("div", {
							ref: P,
							children: [/* @__PURE__ */ (0, q.jsx)("div", {
								"aria-busy": w?.phase === "pending",
								"aria-label": ce ? ce.label : "أوامر الباحث",
								className: "relative max-h-64 overflow-y-auto overscroll-contain p-1.5",
								id: f,
								ref: F,
								role: "listbox",
								children: ue.map((e) => /* @__PURE__ */ (0, q.jsxs)("div", {
									"aria-labelledby": e.label ? `${u}-${e.key}` : void 0,
									role: "group",
									children: [e.label && /* @__PURE__ */ (0, q.jsx)("div", {
										className: "px-2 pt-2 pb-1 font-medium text-[11px] text-zinc-500 dark:text-zinc-400",
										id: `${u}-${e.key}`,
										role: "presentation",
										children: e.label
									}), e.rows.map((e) => {
										Ae += 1;
										let t = Ae, n = w?.key === e.key ? w.phase : void 0;
										return /* @__PURE__ */ (0, q.jsxs)("div", {
											"aria-disabled": w !== null && !n,
											"aria-selected": t === fe,
											className: "group/row flex h-9 cursor-default items-center gap-2.5 rounded-md px-2 text-sm text-zinc-700 aria-disabled:opacity-50 aria-selected:bg-zinc-100 dark:text-zinc-300 dark:aria-selected:bg-zinc-800/70",
											id: p(t),
											onClick: () => be(e, "pointer"),
											onPointerMove: (e) => {
												e.pointerType === "mouse" && !w && t !== fe && C(t);
											},
											role: "option",
											children: [
												/* @__PURE__ */ (0, q.jsx)("span", {
													"aria-hidden": "true",
													className: "flex size-4 shrink-0 items-center justify-center text-zinc-400 group-aria-selected/row:text-zinc-700 dark:text-zinc-500 dark:group-aria-selected/row:text-zinc-200",
													children: e.item.icon
												}),
												/* @__PURE__ */ (0, q.jsxs)("span", {
													className: "min-w-0 flex-1 truncate",
													children: [
														e.path.map((e) => /* @__PURE__ */ (0, q.jsxs)("span", {
															className: "text-zinc-400 dark:text-zinc-500",
															children: [e.label, /* @__PURE__ */ (0, q.jsx)("span", {
																"aria-hidden": "true",
																children: " › "
															})]
														}, e.id)),
														/* @__PURE__ */ (0, q.jsx)(vg, {
															matches: e.matches,
															text: e.item.label
														}),
														e.item.children && /* @__PURE__ */ (0, q.jsx)("span", {
															className: "sr-only",
															children: "، يفتح قائمة"
														})
													]
												}),
												/* @__PURE__ */ (0, q.jsx)("span", {
													className: "flex shrink-0 items-center",
													children: /* @__PURE__ */ (0, q.jsx)(bg, {
														item: e.item,
														status: n
													})
												})
											]
										}, e.key);
									})]
								}, e.key))
							}), de.length === 0 && /* @__PURE__ */ (0, q.jsxs)("p", {
								className: "px-3 pt-1 pb-6 text-center text-sm text-zinc-500 dark:text-zinc-400",
								children: [
									"لا توجد نتائج عن “",
									v.trim(),
									"”"
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, q.jsxs)("div", {
						className: "flex items-center justify-between gap-3 border-zinc-100 border-t px-3 py-2 text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400",
						children: [/* @__PURE__ */ (0, q.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, q.jsxs)("span", {
									className: "palette-arrow-help items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, q.jsx)(yg, { children: "↑" }),
										/* @__PURE__ */ (0, q.jsx)(yg, { children: "↓" }),
										/* @__PURE__ */ (0, q.jsx)("span", {
											className: "mr-1.5",
											children: "تنقّل"
										})
									]
								}),
								/* @__PURE__ */ (0, q.jsx)(yg, { children: "↵" }),
								/* @__PURE__ */ (0, q.jsx)("span", { children: pe?.item.children ? "فتح" : "اختيار" })
							]
						}), /* @__PURE__ */ (0, q.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [
								b.length > 0 && /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(yg, { children: "⌫" }), /* @__PURE__ */ (0, q.jsx)("span", {
									className: "mr-1.5",
									children: "رجوع"
								})] }),
								/* @__PURE__ */ (0, q.jsx)(yg, { children: "esc" }),
								/* @__PURE__ */ (0, q.jsx)("span", { children: "إغلاق" })
							]
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, q.jsx)("span", {
			"aria-live": "polite",
			className: "sr-only",
			children: k
		})]
	});
}
// vendor/apple-activity-card.tsx
var Tg = [
	.23,
	1,
	.32,
	1
], Eg = 16, Dg = .18, Og = 1.2, kg = .6, Ag = 3, jg = [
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
], Mg = (e) => e.target > 0 ? Math.min(Math.max(e.current / e.target, 0), Ag) : 0, Ng = (e) => Og + kg * Math.min(Math.max(e - 1, 0), 1);
function Pg(e, t, n, r) {
	let i = (t.size - Eg) / 2 * 2 * Math.PI;
	e.base?.setAttribute("stroke-dashoffset", `${(1 - Math.min(n, 1)) * i}`);
	let a = n > 1, o = a ? n - Math.floor(n) || 1 : 0;
	e.lap && (e.lap.setAttribute("stroke-dashoffset", `${(1 - o) * i}`), e.lap.style.opacity = a ? "1" : "0"), e.cap && (e.cap.style.transform = `rotate(${o * 360}deg)`, e.cap.style.opacity = a ? "1" : "0"), e.count && (e.count.textContent = n >= r ? `${t.current}` : `${Math.round(n / r * t.current)}`);
}
function Fg({ data: e, index: t, inView: n, reduceMotion: r, dimmed: i, onActive: a, countRef: o }) {
	let s = (e.size - Eg) / 2, c = s * 2 * Math.PI, l = e.size / 2, u = Mg(e), d = `${e.label}، ${e.current} من ${e.target} ${e.unit}، ${Math.round(u * 100)}%`, f = (0, D.useId)(), p = (0, D.useId)(), m = (0, D.useRef)({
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
			Pg(e, i, u, u), h.current = u;
			return;
		}
		let a = h.current;
		a === null && Pg(e, i, 0, u);
		let s = (a ?? 0) >= 1, c = _m(a ?? 0, u, {
			duration: Ng(u),
			delay: a === null ? t * Dg : 0,
			ease: Tg,
			onUpdate: (t) => {
				h.current = t, Pg(e, i, t, u), !s && t >= 1 && (s = !0, e.pulse?.animate([{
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
	]), /* @__PURE__ */ (0, q.jsx)(Y.div, {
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
			delay: t * Dg,
			ease: Tg
		},
		children: /* @__PURE__ */ (0, q.jsxs)("svg", {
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
				/* @__PURE__ */ (0, q.jsx)("title", { children: d }),
				/* @__PURE__ */ (0, q.jsxs)("defs", { children: [/* @__PURE__ */ (0, q.jsxs)("linearGradient", {
					id: f,
					x1: "0%",
					x2: "100%",
					y1: "0%",
					y2: "100%",
					children: [/* @__PURE__ */ (0, q.jsx)("stop", {
						offset: "0%",
						style: { stopColor: "var(--ring-from)" }
					}), /* @__PURE__ */ (0, q.jsx)("stop", {
						offset: "100%",
						style: { stopColor: "var(--ring-to)" }
					})]
				}), /* @__PURE__ */ (0, q.jsx)("filter", {
					height: "300%",
					id: p,
					width: "300%",
					x: "-100%",
					y: "-100%",
					children: /* @__PURE__ */ (0, q.jsx)("feDropShadow", {
						dx: "0",
						dy: "-2.5",
						floodColor: "#000",
						floodOpacity: "0.5",
						stdDeviation: "2"
					})
				})] }),
				/* @__PURE__ */ (0, q.jsx)("circle", {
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
					strokeWidth: Eg
				}),
				/* @__PURE__ */ (0, q.jsx)("circle", {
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
					strokeWidth: Eg
				}),
				/* @__PURE__ */ (0, q.jsx)("circle", {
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
					strokeWidth: Eg,
					style: {
						opacity: 0,
						stroke: "var(--ring-to)"
					}
				}),
				/* @__PURE__ */ (0, q.jsx)("g", {
					pointerEvents: "none",
					ref: (e) => {
						m.current.cap = e;
					},
					style: {
						opacity: 0,
						transformBox: "view-box",
						transformOrigin: "center"
					},
					children: /* @__PURE__ */ (0, q.jsx)("circle", {
						cx: l + s,
						cy: l,
						filter: `url(#${p})`,
						r: Eg / 2,
						style: { fill: "var(--ring-to)" }
					})
				}),
				/* @__PURE__ */ (0, q.jsx)("circle", {
					cx: l + s,
					cy: l,
					fill: "none",
					pointerEvents: "none",
					r: Eg / 2,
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
function Ig({ activities: e, active: t, onActive: n, countRefs: r }) {
	return /* @__PURE__ */ (0, q.jsx)("ul", {
		className: "activity-legend",
		children: e.map((e, i) => /* @__PURE__ */ (0, q.jsxs)("li", {
			className: $("flex flex-col transition-opacity duration-200 ease-out", t !== null && t !== i && "opacity-40"),
			onPointerEnter: (e) => {
				e.pointerType === "mouse" && n(i);
			},
			onPointerLeave: () => n(null),
			children: [/* @__PURE__ */ (0, q.jsx)("span", {
				className: "font-medium text-sm text-zinc-600 dark:text-zinc-400",
				children: e.label
			}), /* @__PURE__ */ (0, q.jsxs)("span", {
				className: "font-semibold text-2xl text-[oklch(from_var(--activity-color)_0.6_c_h)] tabular-nums dark:text-(--activity-color)",
				style: { "--activity-color": e.color },
				children: [/* @__PURE__ */ (0, q.jsxs)("span", {
					className: "sr-only",
					children: [
						e.current,
						" من ",
						e.target,
						" ",
						e.unit
					]
				}), /* @__PURE__ */ (0, q.jsxs)("span", {
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, q.jsxs)("bdi", {
							dir: "ltr",
							children: [
								/* @__PURE__ */ (0, q.jsx)("span", {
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
						/* @__PURE__ */ (0, q.jsx)("span", {
							className: "text-base text-zinc-600 dark:text-zinc-400",
							children: e.unit
						})
					]
				})]
			})]
		}, e.label))
	});
}
function Lg({ title: e = "Activity Rings", titleAs: t = "h2", activities: n = jg, className: r }) {
	let i = (0, D.useRef)(null), a = t, o = n.length ? Math.max(...n.map((e) => e.size)) : 0, s = xm(i, {
		once: !0,
		margin: "-40px"
	}), c = Lp() ?? !1, [l, u] = (0, D.useState)(null), d = (0, D.useRef)([]);
	return d.current = n.map((e, t) => d.current[t] ?? { current: null }), /* @__PURE__ */ (0, q.jsx)("div", {
		className: $("@container relative mx-auto w-full max-w-3xl rounded-3xl p-8", "text-zinc-900 dark:text-white", r),
		ref: i,
		children: /* @__PURE__ */ (0, q.jsx)(Tf, {
			reducedMotion: "user",
			children: /* @__PURE__ */ (0, q.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, q.jsx)(a, {
					className: "h2",
					children: e
				}), /* @__PURE__ */ (0, q.jsxs)("div", {
					className: "activity-content",
					children: [/* @__PURE__ */ (0, q.jsx)("div", {
						className: "relative shrink-0",
						style: {
							width: o,
							height: o
						},
						children: n.map((e, t) => /* @__PURE__ */ (0, q.jsx)(Fg, {
							countRef: d.current[t],
							data: e,
							dimmed: l !== null && l !== t,
							index: t,
							inView: s,
							onActive: (e) => u((n) => e ? t : n === t ? null : n),
							reduceMotion: c
						}, e.label))
					}), /* @__PURE__ */ (0, q.jsx)(Ig, {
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
var Rg = [
	.23,
	1,
	.32,
	1
], zg = {
	duration: .2,
	ease: Rg
}, Bg = {
	type: "spring",
	duration: .35,
	bounce: 0
}, Vg = { x: [
	0,
	-5,
	5,
	-3,
	3,
	0
] }, Hg = /(,|\/)\s*0\)$/, Ug = 18, Wg = .0016, Gg = .0022, Kg = 650, qg = 64;
function Jg(e, t) {
	return Array.from({ length: Ug }, (n, r) => {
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
function Yg({ originX: e, color: t, onDone: n }) {
	let r = (0, D.useRef)(null), i = (0, D.useRef)(n);
	return i.current = n, (0, D.useEffect)(() => {
		let n = r.current, a = n?.getContext("2d"), o = n?.parentElement?.parentElement;
		if (!(n && a && o)) return;
		let s = window.devicePixelRatio || 1, c = o.offsetWidth, l = c + 128, u = o.offsetHeight + 128;
		n.width = l * s, n.height = u * s, a.scale(s, s);
		let d = Jg(e, c), f = performance.now(), p = f, m = 0, h = (e) => {
			let n = Math.min(e - p, 32);
			p = e;
			let r = (e - f) / Kg;
			if (a.clearRect(0, 0, l, u), r >= 1) i.current();
			else {
				a.fillStyle = t, a.globalAlpha = 1 - r * r;
				for (let e of d) e.vx *= 1 - Gg * n, e.vy = e.vy * (1 - Gg * n) + Wg * n, e.x += e.vx * n, e.y += e.vy * n, e.angle += e.spin * n, a.save(), a.translate(e.x + qg, e.y + qg), a.rotate(e.angle), a.fillRect(-e.w / 2, -e.h / 2, e.w, e.h), a.restore();
				m = requestAnimationFrame(h);
			}
		};
		return m = requestAnimationFrame(h), () => cancelAnimationFrame(m);
	}, [e, t]), /* @__PURE__ */ (0, q.jsx)("span", {
		"aria-hidden": "true",
		className: "pointer-events-none absolute",
		style: {
			top: -64,
			left: -64,
			width: "calc(100% + 128px)",
			height: "calc(100% + 128px)"
		},
		children: /* @__PURE__ */ (0, q.jsx)("canvas", {
			className: "block h-full w-full",
			ref: r
		})
	});
}
function Xg() {
	return /* @__PURE__ */ (0, q.jsxs)("svg", {
		"aria-hidden": "true",
		className: "animate-spin [animation-duration:700ms]",
		fill: "none",
		viewBox: "0 0 16 16",
		children: [/* @__PURE__ */ (0, q.jsx)("circle", {
			cx: "8",
			cy: "8",
			opacity: "0.25",
			r: "6",
			stroke: "currentColor",
			strokeWidth: "2"
		}), /* @__PURE__ */ (0, q.jsx)("path", {
			d: "M14 8a6 6 0 0 0-6-6",
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeWidth: "2"
		})]
	});
}
function Zg() {
	return /* @__PURE__ */ (0, q.jsx)("svg", {
		"aria-hidden": "true",
		fill: "none",
		viewBox: "0 0 16 16",
		children: /* @__PURE__ */ (0, q.jsx)(Y.path, {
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
				ease: Rg
			}
		})
	});
}
function Qg(e) {
	let t = getComputedStyle(e), n = t.backgroundColor;
	return n === "transparent" || Hg.test(n) ? t.color : n;
}
function $g(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function e_({ children: e = "Save changes", onClick: t, onSuccess: n, onError: r, status: i, successDuration: a = 1600, errorDuration: o = 3200, pendingLabel: s = "Saving", successLabel: c = "Saved", errorLabel: l = "Try again", icon: u, particles: d = !0, className: f, disabled: p, ...m }) {
	let [h, g] = (0, D.useState)("idle"), _ = i ?? h, [v, y] = (0, D.useState)(null), [b, x] = (0, D.useState)(), S = (0, D.useRef)(null), C = (0, D.useRef)(null), w = (0, D.useRef)(null), T = (0, D.useRef)(null), E = (0, D.useRef)(0), O = (0, D.useRef)(_), k = vm(), A = Lp();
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
				color: Qg(t)
			});
		}
		_ === "error" && !A && k.start(Vg, {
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
	}, M = (e) => {
		if (_ === "pending") return;
		let a = e.currentTarget.getBoundingClientRect();
		w.current = e.clientX === 0 && e.clientY === 0 ? null : e.clientX - a.left, T.current &&= (clearTimeout(T.current), null);
		let o = t?.(e);
		if (e.defaultPrevented || i !== void 0) return;
		if (!$g(o)) {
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
	}, N = (() => {
		switch (_) {
			case "pending": return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(Xg, {}), s] });
			case "success": return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(Zg, {}), c] });
			case "error": return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(ce, { "aria-hidden": "true" }), l] });
			default: return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [e, u] });
		}
	})();
	return /* @__PURE__ */ (0, q.jsxs)(Tf, {
		reducedMotion: "user",
		children: [/* @__PURE__ */ (0, q.jsxs)("span", {
			"aria-live": "polite",
			className: "sr-only",
			children: [
				_ === "pending" && s,
				_ === "success" && c,
				_ === "error" && l
			]
		}), /* @__PURE__ */ (0, q.jsxs)(Y.button, {
			animate: b === void 0 ? void 0 : { width: b },
			"aria-busy": _ === "pending" || void 0,
			"aria-disabled": _ === "pending" || void 0,
			className: $("group/status relative overflow-visible", "transition-[background-color,color,opacity] duration-200 ease-out", _ === "error" && "bg-red-600 text-white hover:bg-red-600/90 dark:bg-red-500 dark:text-white dark:hover:bg-red-500/90", f),
			"data-status": _,
			disabled: p,
			onClick: M,
			ref: S,
			transition: A ? { duration: 0 } : Bg,
			type: "button",
			...m,
			children: [v && /* @__PURE__ */ (0, q.jsx)(Yg, {
				color: v.color,
				onDone: () => y(null),
				originX: v.originX
			}, v.id), /* @__PURE__ */ (0, q.jsx)(Y.span, {
				animate: k,
				className: "relative -my-2 flex items-center justify-center self-stretch overflow-hidden py-2",
				ref: C,
				children: /* @__PURE__ */ (0, q.jsx)(ff, {
					initial: !1,
					mode: "popLayout",
					children: /* @__PURE__ */ (0, q.jsx)(Y.span, {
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
						transition: zg,
						children: N
					}, _)
				})
			})]
		})]
	});
}
// vendor/stacked-empty-state.tsx
var t_ = "absolute top-4 h-[78px] w-[128px] rounded-xl border border-black/[0.06] bg-zinc-100/80 motion-safe:transition-[rotate,translate] motion-safe:duration-300 motion-safe:ease-out dark:border-white/[0.08] dark:bg-zinc-800/60", n_ = "size-4 rounded-full bg-zinc-200 ring-2 ring-white dark:bg-zinc-700 dark:ring-zinc-950", r_ = "h-2 rounded-full bg-zinc-100 dark:bg-zinc-800";
function i_({ icon: e }) {
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		"aria-hidden": "true",
		className: "relative h-[104px] w-[208px]",
		children: [
			/* @__PURE__ */ (0, q.jsx)("div", { className: $(t_, "left-1 -rotate-6 group-hover/empty:-translate-x-1 group-hover/empty:-rotate-9") }),
			/* @__PURE__ */ (0, q.jsx)("div", { className: $(t_, "right-1 rotate-6 group-hover/empty:translate-x-1 group-hover/empty:rotate-9") }),
			/* @__PURE__ */ (0, q.jsxs)("div", {
				className: "absolute top-0 left-1/2 flex h-[96px] w-[144px] -translate-x-1/2 flex-col justify-between rounded-xl border border-zinc-300 border-dashed bg-white p-3 group-hover/empty:-translate-y-0.5 motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:ease-out dark:border-zinc-700 dark:bg-zinc-950",
				children: [/* @__PURE__ */ (0, q.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, q.jsx)("span", {
						className: "flex size-8 items-center justify-center rounded-lg bg-blue-600 text-white dark:bg-blue-500",
						children: /* @__PURE__ */ (0, q.jsx)(e, {
							className: "size-4",
							strokeWidth: 2.5
						})
					}), /* @__PURE__ */ (0, q.jsxs)("span", {
						className: "flex -space-x-1.5",
						children: [
							/* @__PURE__ */ (0, q.jsx)("span", { className: n_ }),
							/* @__PURE__ */ (0, q.jsx)("span", { className: n_ }),
							/* @__PURE__ */ (0, q.jsx)("span", { className: n_ })
						]
					})]
				}), /* @__PURE__ */ (0, q.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, q.jsx)("span", { className: $(r_, "w-20") }), /* @__PURE__ */ (0, q.jsx)("span", { className: $(r_, "w-12") })]
				})]
			})
		]
	});
}
function a_({ icon: e = we, title: t = "ماكو عناصر بهالقائمة", description: n, actions: r, className: i }) {
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: $("group/empty flex flex-col items-center justify-center px-4 text-center", i),
		children: [
			/* @__PURE__ */ (0, q.jsx)(i_, { icon: e }),
			/* @__PURE__ */ (0, q.jsx)("p", {
				className: "mt-5 font-medium text-[15px] text-zinc-900 dark:text-zinc-100",
				children: t
			}),
			/* @__PURE__ */ (0, q.jsx)("p", {
				className: "mt-1 max-w-sm text-balance text-[13.5px] text-zinc-500 dark:text-zinc-400",
				children: n
			}),
			r ? /* @__PURE__ */ (0, q.jsx)("div", {
				className: "mt-5 flex items-center gap-2",
				children: r
			}) : null
		]
	});
}
// vendor/status-island.tsx
var o_ = {
	type: "spring",
	duration: .45,
	bounce: .18
}, s_ = {
	duration: .22,
	ease: [
		.23,
		1,
		.32,
		1
	]
}, c_ = "cubic-bezier(0.23, 1, 0.32, 1)", l_ = 2;
function u_({ value: e }) {
	let t = String(e);
	return /* @__PURE__ */ (0, q.jsx)("span", {
		"aria-hidden": "true",
		className: "inline-flex tabular-nums",
		children: t.split("").map((e, n) => {
			let r = t.length - n, i = Number(e);
			return /* @__PURE__ */ (0, q.jsx)("span", {
				className: "relative inline-block h-4 overflow-hidden",
				children: /* @__PURE__ */ (0, q.jsx)("span", {
					className: "flex flex-col transition-transform duration-200 motion-reduce:transition-none",
					style: {
						transform: `translateY(${-i * 10}%)`,
						transitionTimingFunction: c_
					},
					children: "0123456789".split("").map((e) => /* @__PURE__ */ (0, q.jsx)("span", {
						className: "h-4 leading-4",
						children: e
					}, e))
				})
			}, r);
		})
	});
}
function d_({ task: e }) {
	if (e.status === "done") return /* @__PURE__ */ (0, q.jsxs)("svg", {
		"aria-hidden": "true",
		className: "size-4 shrink-0 text-emerald-400",
		fill: "none",
		viewBox: "0 0 16 16",
		children: [/* @__PURE__ */ (0, q.jsx)("circle", {
			cx: "8",
			cy: "8",
			fill: "currentColor",
			opacity: "0.18",
			r: "8"
		}), /* @__PURE__ */ (0, q.jsx)(Y.path, {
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
	if (e.status === "error") return /* @__PURE__ */ (0, q.jsxs)("svg", {
		"aria-hidden": "true",
		className: "size-4 shrink-0 text-red-400",
		fill: "none",
		viewBox: "0 0 16 16",
		children: [
			/* @__PURE__ */ (0, q.jsx)("circle", {
				cx: "8",
				cy: "8",
				fill: "currentColor",
				opacity: "0.18",
				r: "8"
			}),
			/* @__PURE__ */ (0, q.jsx)("path", {
				d: "M8 4.5v4",
				stroke: "currentColor",
				strokeLinecap: "round",
				strokeWidth: "1.75"
			}),
			/* @__PURE__ */ (0, q.jsx)("circle", {
				cx: "8",
				cy: "11.25",
				fill: "currentColor",
				r: "1"
			})
		]
	});
	let t = typeof e.progress == "number", n = 2 * Math.PI * 6, r = t ? Math.min(1, Math.max(0, e.progress ?? 0)) : .25;
	return /* @__PURE__ */ (0, q.jsxs)("svg", {
		"aria-hidden": "true",
		className: $("size-4 shrink-0 -rotate-90", !t && "animate-spin motion-reduce:animate-none"),
		fill: "none",
		viewBox: "0 0 16 16",
		children: [/* @__PURE__ */ (0, q.jsx)("circle", {
			cx: "8",
			cy: "8",
			r: "6",
			stroke: "currentColor",
			strokeOpacity: "0.18",
			strokeWidth: "2"
		}), /* @__PURE__ */ (0, q.jsx)("circle", {
			cx: "8",
			cy: "8",
			r: "6",
			stroke: "currentColor",
			strokeDasharray: n,
			strokeDashoffset: n * (1 - r),
			strokeLinecap: "round",
			strokeWidth: "2",
			style: { transition: `stroke-dashoffset 250ms ${c_}` }
		})]
	});
}
function f_({ task: e }) {
	if (e.action) {
		let { label: t, onClick: n } = e.action;
		return /* @__PURE__ */ (0, q.jsx)("button", {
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
		return /* @__PURE__ */ (0, q.jsxs)("span", {
			className: "flex shrink-0 items-center text-white/55 text-xs",
			children: [/* @__PURE__ */ (0, q.jsx)(u_, { value: t }), "%"]
		});
	}
	return null;
}
function p_({ task: e }) {
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: "flex min-w-0 items-center gap-2.5",
		children: [
			/* @__PURE__ */ (0, q.jsx)(d_, { task: e }),
			/* @__PURE__ */ (0, q.jsxs)("span", {
				className: "min-w-0 flex-1 truncate text-[13px] leading-4",
				children: [e.label, e.detail ? /* @__PURE__ */ (0, q.jsxs)("span", {
					className: "text-white/50",
					children: [" · ", e.detail]
				}) : null]
			}),
			/* @__PURE__ */ (0, q.jsx)(f_, { task: e })
		]
	});
}
function m_(e) {
	return [e.label, e.detail].filter(Boolean).join(", ");
}
function h_({ tasks: e, onDismiss: t, dismissAfter: n = 4e3, className: r }) {
	let [i, a] = (0, D.useState)(!1), [o, s] = (0, D.useState)(""), c = (0, D.useRef)(/* @__PURE__ */ new Map()), l = (0, D.useRef)(/* @__PURE__ */ new Map()), u = e.at(-1), d = Math.min(e.length - 1, l_), f = i && e.length > 0, p = (0, D.useRef)(null), m = (0, D.useRef)(null), h = (0, D.useRef)(null), g = (0, D.useRef)(!1), _ = (0, D.useRef)(!1), v = (0, D.useRef)(!1);
	(0, D.useEffect)(() => {
		f && g.current ? (g.current = !1, h.current?.focus({ preventScroll: !0 })) : !f && _.current && (_.current = !1, v.current = !0, m.current?.focus({ preventScroll: !0 }));
	}, [f]), (0, D.useEffect)(() => {
		if (!f) return;
		let e = (e) => {
			p.current?.contains(e.target) || a(!1);
		};
		return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
	}, [f]), (0, D.useEffect)(() => {
		for (let t of e) l.current.get(t.id) !== t.status && (l.current.set(t.id, t.status), s(m_(t)));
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
	return /* @__PURE__ */ (0, q.jsx)(Tf, {
		reducedMotion: "user",
		children: /* @__PURE__ */ (0, q.jsxs)("div", {
			className: $("relative flex flex-col items-center", r),
			children: [/* @__PURE__ */ (0, q.jsx)("output", {
				"aria-live": "polite",
				className: "sr-only",
				children: o
			}), /* @__PURE__ */ (0, q.jsx)(ff, { children: u ? /* @__PURE__ */ (0, q.jsxs)(Y.div, {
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
				transition: s_,
				children: [Array.from({ length: d }, (e, t) => /* @__PURE__ */ (0, q.jsx)(Y.div, {
					animate: {
						opacity: f ? 0 : 1 - (t + 1) * .3,
						y: f ? 0 : -(t + 1) * 5,
						scale: 1 - (t + 1) * .06
					},
					"aria-hidden": "true",
					className: "absolute inset-0 rounded-[20px] bg-zinc-800 ring-1 ring-white/5 dark:bg-zinc-800",
					initial: !1,
					style: { zIndex: -1 - t },
					transition: o_
				}, t)), /* @__PURE__ */ (0, q.jsx)(Y.div, {
					className: "island-surface relative overflow-hidden",
					layout: !0,
					onBlur: x,
					onFocus: S,
					onKeyDown: C,
					onPointerEnter: y,
					onPointerLeave: b,
					ref: p,
					style: { borderRadius: 20 },
					transition: o_,
					children: f ? /* @__PURE__ */ (0, q.jsx)(Y.ul, {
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
							...s_,
							delay: .05
						},
						children: e.map((e) => /* @__PURE__ */ (0, q.jsx)("li", { children: /* @__PURE__ */ (0, q.jsx)(p_, { task: e }) }, e.id))
					}, "list") : /* @__PURE__ */ (0, q.jsx)("button", {
						"aria-expanded": !1,
						"aria-label": m_(u) + ". عرض حالة المزامنة",
						className: "flex h-10 w-full items-center px-4 text-start focus-visible:outline-none",
						onClick: () => a(!0),
						ref: m,
						type: "button",
						children: /* @__PURE__ */ (0, q.jsx)(ff, {
							initial: !1,
							mode: "popLayout",
							children: /* @__PURE__ */ (0, q.jsx)(Y.div, {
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
								transition: s_,
								children: /* @__PURE__ */ (0, q.jsxs)("div", {
									className: "flex min-w-0 items-center gap-2.5",
									children: [
										/* @__PURE__ */ (0, q.jsx)(d_, { task: u }),
										/* @__PURE__ */ (0, q.jsxs)("span", {
											className: "min-w-0 flex-1 truncate text-[13px] leading-4",
											children: [u.label, u.detail ? /* @__PURE__ */ (0, q.jsxs)("span", {
												className: "text-white/50",
												children: [
													" ",
													"· ",
													u.detail
												]
											}) : null]
										}),
										/* @__PURE__ */ (0, q.jsx)("span", {
											className: "ps-3",
											children: /* @__PURE__ */ (0, q.jsx)(g_, { task: u })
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
function g_({ task: e }) {
	return e.action ? /* @__PURE__ */ (0, q.jsx)("span", {
		className: "-my-1 inline-block rounded-full bg-white/12 px-2.5 py-1 font-medium text-xs",
		children: e.action.label
	}) : /* @__PURE__ */ (0, q.jsx)(f_, { task: e });
}
// vendor/switch-button.tsx
var __ = m(), v_ = {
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
}, y_ = "cubic-bezier(0.23, 1, 0.32, 1)", b_ = "cubic-bezier(0.65, 0, 0.35, 1)", x_ = "cubic-bezier(0.4, 0, 0.2, 1)", S_ = "data-theme-reveal", C_ = "kokonut-theme-reveal", w_ = `html[${S_}]::view-transition-old(root),html[${S_}]::view-transition-new(root){animation:none;mix-blend-mode:normal}`, T_ = [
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
}), E_ = [
	"opacity",
	"scale",
	"translate",
	"filter"
];
function D_(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = getComputedStyle(n), r = { offset: 0 };
		for (let t of E_) r[t] = e.getPropertyValue(t);
		t.set(n, r);
		for (let e of n.getAnimations()) e.cancel();
	}
	return t;
}
function O_() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function k_() {
	if (document.getElementById(C_)) return;
	let e = document.createElement("style");
	e.id = C_, e.textContent = w_, document.head.appendChild(e);
}
function A_(e, t) {
	let { part: n, index: r = "0" } = e.dataset, i = Number(r);
	switch (n) {
		case "ray": return {
			delay: t ? i * 18 : 140 + i * 22,
			duration: 260,
			easing: y_
		};
		case "bite": return {
			delay: t ? 60 : 0,
			duration: 380,
			easing: b_
		};
		case "disc": return {
			delay: t ? 40 : 0,
			duration: 380,
			easing: y_
		};
		default: return {
			duration: 240,
			easing: y_
		};
	}
}
function j_(e, t) {
	if (!O_()) for (let [n, r] of e) n.animate([r, {}], {
		...A_(n, t),
		fill: "backwards"
	});
}
var M_ = !1;
function N_(e, t) {
	let n = document;
	if (typeof n.startViewTransition != "function" || O_() || M_ || n.activeViewTransition) {
		t();
		return;
	}
	let r = e.getBoundingClientRect(), i = r.left + r.width / 2, a = r.top + r.height / 2, o = Math.hypot(Math.max(i, window.innerWidth - i), Math.max(a, window.innerHeight - a)), s = document.documentElement;
	k_(), s.setAttribute(S_, ""), M_ = !0;
	let c;
	try {
		c = n.startViewTransition(() => (0, __.flushSync)(t));
	} catch {
		s.removeAttribute(S_), M_ = !1, t();
		return;
	}
	c.ready.then(() => {
		s.animate({ clipPath: [`circle(0px at ${i}px ${a}px)`, `circle(${o}px at ${i}px ${a}px)`] }, {
			duration: 500,
			easing: x_,
			pseudoElement: "::view-transition-new(root)"
		});
	}).catch(() => {}), c.finished.catch(() => {}).finally(() => {
		s.removeAttribute(S_), M_ = !1;
	});
}
function P_({ className: e, size: t = "default", showLabel: n = !0, theme: r, onThemeChange: i, reveal: a = !0, onClick: o, ...s }) {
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
	let p = d && (r ?? d), m = v_[t], h = (e) => {
		if (o?.(e), e.defaultPrevented) return;
		let t = document.documentElement, n = (r ?? (t.classList.contains("dark") ? "dark" : "light")) === "dark" ? "light" : "dark", s = e.currentTarget, c = () => {
			let e = D_([...l.current?.querySelectorAll("[data-part]") ?? [], ...u.current?.querySelectorAll("[data-part]") ?? []]);
			t.classList.toggle("dark", n === "dark"), t.style.colorScheme = n, i?.(n), j_(e, n === "dark");
		};
		a ? N_(s, c) : c();
	};
	return /* @__PURE__ */ (0, q.jsxs)("button", {
		"aria-label": "Dark theme",
		"aria-pressed": p ? p === "dark" : void 0,
		className: $("group/switch relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center rounded-lg font-medium", "border border-zinc-200 bg-white text-zinc-900 shadow-xs", "dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100", "hover:border-zinc-300 hover:bg-zinc-50 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/70", "active:bg-zinc-100 dark:active:bg-zinc-800", "transition-[background-color,border-color] duration-150 ease-out", "outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-500 dark:focus-visible:ring-offset-zinc-950", "disabled:pointer-events-none disabled:opacity-50", m.button, !n && $(m.square, "px-0"), e),
		type: "button",
		...s,
		onClick: h,
		children: [/* @__PURE__ */ (0, q.jsxs)("svg", {
			"aria-hidden": "true",
			className: "pointer-events-none shrink-0 overflow-visible",
			fill: "none",
			height: m.icon,
			ref: l,
			viewBox: "0 0 24 24",
			width: m.icon,
			children: [
				/* @__PURE__ */ (0, q.jsxs)("mask", {
					id: c,
					children: [/* @__PURE__ */ (0, q.jsx)("rect", {
						fill: "white",
						height: "32",
						width: "32",
						x: "-4",
						y: "-4"
					}), /* @__PURE__ */ (0, q.jsx)("circle", {
						className: "translate-x-[10px] -translate-y-[10px] dark:translate-x-0 dark:translate-y-0",
						cx: "17",
						cy: "7",
						"data-part": "bite",
						fill: "black",
						r: "7.5"
					})]
				}),
				/* @__PURE__ */ (0, q.jsx)("g", {
					mask: `url(#${c})`,
					children: /* @__PURE__ */ (0, q.jsx)("circle", {
						className: "origin-[12px_12px] [transform-box:view-box] dark:scale-[1.8]",
						cx: "12",
						cy: "12",
						"data-part": "disc",
						fill: "currentColor",
						r: "4.75"
					})
				}),
				/* @__PURE__ */ (0, q.jsx)("g", {
					stroke: "currentColor",
					strokeLinecap: "round",
					strokeWidth: "2",
					children: T_.map((e, t) => /* @__PURE__ */ (0, q.jsx)("line", {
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
		}), n && /* @__PURE__ */ (0, q.jsxs)("span", {
			"aria-hidden": "true",
			className: "grid leading-none",
			ref: u,
			children: [/* @__PURE__ */ (0, q.jsx)("span", {
				className: "col-start-1 row-start-1 dark:opacity-0 dark:blur-[3px]",
				"data-part": "label",
				children: "فاتح"
			}), /* @__PURE__ */ (0, q.jsx)("span", {
				className: "col-start-1 row-start-1 opacity-0 blur-[3px] dark:opacity-100 dark:blur-none",
				"data-part": "label",
				children: "داكن"
			})]
		})]
	});
}
// vendor/command-button.tsx
var F_ = /mac|iphone|ipad|ipod/i, I_ = /* @__PURE__ */ new Set([
	"mod",
	"ctrl",
	"alt",
	"shift"
]), L_ = (e) => {
	let t = e.toLowerCase().split("+").map((e) => e.trim()).filter(Boolean);
	return {
		modifiers: t.filter((e) => I_.has(e)),
		key: t.find((e) => !I_.has(e)) ?? "k"
	};
}, R_ = {
	mod: "⌘",
	ctrl: "⌃",
	alt: "⌥",
	shift: "⇧"
}, z_ = {
	mod: "Ctrl",
	ctrl: "Ctrl",
	alt: "Alt",
	shift: "Shift"
}, B_ = {
	mod: ["Meta", "Control"],
	ctrl: ["Control", "Control"],
	alt: ["Alt", "Alt"],
	shift: ["Shift", "Shift"]
}, V_ = (e) => e === "enter" ? "Enter" : e === "space" ? "Space" : e.length === 1 ? e.toUpperCase() : e, H_ = (e) => e === "enter" ? "↵" : e === "space" ? "Space" : e.length === 1 ? e.toUpperCase() : e, U_ = (e, t) => {
	let n = e.key.toLowerCase();
	return t === "space" ? e.code === "Space" : n === t || e.code === `Key${t.toUpperCase()}` || e.code === `Digit${t}`;
}, W_ = (e, t, n) => {
	switch (e) {
		case "mod": return n ? t.metaKey : t.ctrlKey;
		case "ctrl": return t.ctrlKey;
		case "alt": return t.altKey;
		case "shift": return t.shiftKey;
		default: return !1;
	}
}, G_ = (e, { modifiers: t, key: n }, r) => {
	if (!U_(e, n)) return !1;
	let i = {
		meta: t.includes("mod") && r,
		ctrl: t.includes("ctrl") || t.includes("mod") && !r,
		alt: t.includes("alt"),
		shift: t.includes("shift")
	};
	return e.metaKey === i.meta && e.ctrlKey === i.ctrl && e.altKey === i.alt && e.shiftKey === i.shift;
}, K_ = (e) => e instanceof HTMLElement && (e.isContentEditable || e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT");
function q_({ label: e, pressed: t }) {
	return /* @__PURE__ */ (0, q.jsx)("kbd", {
		className: $("inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 font-medium font-sans text-[11px] leading-none", "border border-zinc-200 bg-white text-zinc-600", "dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-300", "shadow-[0_2px_0_0_var(--color-zinc-200)] dark:shadow-[0_2px_0_0_var(--color-zinc-950)]", "transition-[translate,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]", "group-active/command:translate-y-0.5 group-active/command:shadow-none group-active/command:duration-75", t && "translate-y-0.5 shadow-none duration-75"),
		"data-pressed": t || void 0,
		children: e
	});
}
function J_({ className: e, children: t = "Search", shortcut: n = "mod+k", global: r = !0, ...i }) {
	let a = (0, D.useRef)(null), [o, s] = (0, D.useState)(!0), [c, l] = (0, D.useState)(!1), [u, d] = (0, D.useState)({
		modifiers: [],
		key: !1
	}), f = L_(n), p = (0, D.useRef)(f);
	p.current = f, (0, D.useEffect)(() => {
		let e = navigator.userAgentData?.platform ?? navigator.platform;
		s(F_.test(e)), l(!0);
	}, []), (0, D.useEffect)(() => {
		if (!r) return;
		let e = (e, t) => {
			let { modifiers: n, key: r } = p.current, i = {
				modifiers: n.filter((t) => W_(t, e, o)),
				key: t && U_(e, r)
			};
			d((e) => e.key === i.key && e.modifiers.join() === i.modifiers.join() ? e : i);
		}, t = (t) => {
			if (t.defaultPrevented || K_(t.target) || document.querySelector("#modal-root:not(.hidden), dialog[open]")) return;
			let n = p.current;
			e(t, !0), !t.repeat && G_(t, n, o) && !a.current?.disabled && (t.preventDefault(), a.current?.click());
		}, n = (t) => e(t, !1), i = () => d((e) => e.key || e.modifiers.length > 0 ? {
			modifiers: [],
			key: !1
		} : e);
		return window.addEventListener("keydown", t), window.addEventListener("keyup", n), window.addEventListener("blur", i), () => {
			window.removeEventListener("keydown", t), window.removeEventListener("keyup", n), window.removeEventListener("blur", i);
		};
	}, [r, o]);
	let m = o ? R_ : z_, h = [...f.modifiers.map((e) => B_[e][+!o]), V_(f.key)].join("+");
	return /* @__PURE__ */ (0, q.jsxs)("button", {
		"aria-keyshortcuts": h,
		className: $("group/command inline-flex h-10 cursor-pointer items-center gap-3 rounded-xl py-1 pr-2 pl-3.5 font-medium text-sm", "border border-zinc-200 bg-white text-zinc-700", "dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200", "transition-[background-color,border-color] duration-150 ease-out", "hover:border-zinc-300 hover:bg-zinc-50 dark:hover:border-white/15 dark:hover:bg-zinc-800/70", "active:bg-zinc-100 dark:active:bg-zinc-800", "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-zinc-400/50 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950", "disabled:pointer-events-none disabled:opacity-50", e),
		ref: a,
		type: "button",
		...i,
		children: [t, /* @__PURE__ */ (0, q.jsxs)("span", {
			"aria-hidden": "true",
			dir: "ltr",
			className: $("flex items-center gap-1 pb-0.5 transition-opacity duration-150 ease-out", !c && "opacity-0"),
			children: [f.modifiers.map((e) => /* @__PURE__ */ (0, q.jsx)(q_, {
				label: m[e],
				pressed: u.modifiers.includes(e)
			}, e)), /* @__PURE__ */ (0, q.jsx)(q_, {
				label: H_(f.key),
				pressed: u.key
			})]
		})]
	});
}
// vendor/gradient-button.tsx
var Y_ = {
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
}, X_ = "pointer-events-none absolute inset-0";
function Z_(e) {
	return typeof e == "string" || typeof e == "number" || Array.isArray(e) && e.every(Z_);
}
function Q_({ children: e, label: t = "Welcome", icon: n, className: r, variant: i = "emerald", ...a }) {
	let o = Y_[i], s = e ?? t;
	return /* @__PURE__ */ (0, q.jsxs)("button", {
		className: $("group relative h-12 overflow-hidden rounded-lg border-2 border-transparent bg-linear-to-b bg-origin-border px-3.5", o.border, "hover:bg-transparent dark:hover:bg-transparent", "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]", "motion-reduce:transition-none motion-reduce:active:scale-100", o.ring, r),
		type: "button",
		...a,
		children: [
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": "true",
				className: $(X_, "bg-white", o.surface)
			}),
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": "true",
				className: $(X_, "bg-linear-to-r opacity-90 dark:hidden", o.base)
			}),
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": "true",
				className: $(X_, "bg-linear-to-b opacity-80", o.overlay)
			}),
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": "true",
				className: $(X_, "bg-linear-to-br", o.accent)
			}),
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": "true",
				className: $(X_, o.glow)
			}),
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": "true",
				className: $(X_, "bg-linear-to-r opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 motion-reduce:transition-none", o.hover)
			}),
			/* @__PURE__ */ (0, q.jsxs)("span", {
				className: "relative flex items-center justify-center gap-2",
				children: [n ? /* @__PURE__ */ (0, q.jsx)("span", {
					"aria-hidden": "true",
					className: $("flex shrink-0 items-center", o.icon),
					children: n
				}) : null, Z_(s) ? /* @__PURE__ */ (0, q.jsx)("span", {
					className: $("bg-linear-to-b bg-clip-text font-light text-lg text-transparent tracking-tighter", o.text),
					children: s
				}) : /* @__PURE__ */ (0, q.jsx)("span", {
					className: $("flex items-center gap-2 font-light text-lg tracking-tighter", o.icon),
					children: s
				})]
			})
		]
	});
}
// vendor/loader.tsx
var $_ = {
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
}, e1 = (e) => `radial-gradient(circle at 50% 50%, ${e})`, t1 = [
	{
		id: "outer",
		style: {
			background: "conic-gradient(from 0deg, transparent 0deg, currentColor 90deg, transparent 180deg)",
			mask: e1("transparent 35%, black 37%, black 39%, transparent 41%"),
			WebkitMask: e1("transparent 35%, black 37%, black 39%, transparent 41%"),
			opacity: .8,
			animationDuration: "3s"
		}
	},
	{
		id: "primary",
		style: {
			background: "conic-gradient(from 0deg, transparent 0deg, currentColor 120deg, color-mix(in srgb, currentColor 50%, transparent) 240deg, transparent 360deg)",
			mask: e1("transparent 42%, black 44%, black 48%, transparent 50%"),
			WebkitMask: e1("transparent 42%, black 44%, black 48%, transparent 50%"),
			opacity: .9,
			animationDuration: "1.2s"
		}
	},
	{
		id: "counter",
		style: {
			background: "conic-gradient(from 180deg, transparent 0deg, color-mix(in srgb, currentColor 60%, transparent) 45deg, transparent 90deg)",
			mask: e1("transparent 52%, black 54%, black 56%, transparent 58%"),
			WebkitMask: e1("transparent 52%, black 54%, black 56%, transparent 58%"),
			opacity: .35,
			animationDuration: "4s",
			animationDirection: "reverse"
		}
	},
	{
		id: "accent",
		style: {
			background: "conic-gradient(from 270deg, transparent 0deg, color-mix(in srgb, currentColor 40%, transparent) 20deg, transparent 40deg)",
			mask: e1("transparent 61%, black 62%, black 63%, transparent 64%"),
			WebkitMask: e1("transparent 61%, black 62%, black 63%, transparent 64%"),
			opacity: .5,
			animationDuration: "3.5s"
		}
	}
];
function n1({ title: e = "Configuring your account...", subtitle: t = "Please wait while we prepare everything for you", size: n = "md", className: r, ...i }) {
	let a = $_[n];
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: $("flex flex-col items-center justify-center gap-8 p-8", r),
		...i,
		children: [/* @__PURE__ */ (0, q.jsx)("div", {
			"aria-hidden": "true",
			className: $("relative text-black dark:text-white", a.container),
			children: t1.map((e) => /* @__PURE__ */ (0, q.jsx)("div", {
				className: "absolute inset-0 rounded-full motion-safe:animate-spin",
				style: e.style
			}, e.id))
		}), /* @__PURE__ */ (0, q.jsxs)("output", {
			"aria-live": "polite",
			className: $("block text-center starting:opacity-0 transition-opacity duration-200 ease-out", a.spacing, a.maxWidth),
			children: [/* @__PURE__ */ (0, q.jsx)("span", {
				className: $(a.titleClass, "block text-black/90 leading-[1.15] tracking-[-0.02em] antialiased dark:text-white/90"),
				children: e
			}), t && /* @__PURE__ */ (0, q.jsx)("span", {
				className: $(a.subtitleClass, "block font-normal text-black/60 leading-[1.45] tracking-[-0.01em] antialiased dark:text-white/60"),
				children: t
			})]
		})]
	});
}
// vendor/scroll-index.tsx
function r1(e, t, n) {
	e.forEach((e, r) => {
		if (!e) return;
		let i = "ahead";
		r === t ? i = "current" : r < t && (i = "passed"), e.dataset.state = i, e.tabIndex = n || r === Math.max(t, 0) ? 0 : -1, r === t ? e.setAttribute("aria-current", "location") : e.removeAttribute("aria-current");
	});
}
var i1 = 280, a1 = 16, o1 = 1.6, s1 = 18, c1 = 900;
function l1(e) {
	return e < .5 ? 8 * e ** 4 : 1 - (-2 * e + 2) ** 4 / 2;
}
function u1({ children: e, selector: t = "h2, h3", scroller: n = "self", className: r, externalContentId: i }) {
	let a = (0, D.useRef)(null), o = (0, D.useRef)(null), s = (0, D.useRef)(null), c = (0, D.useRef)(null), l = (0, D.useRef)(null), u = (0, D.useRef)([]), [d, f] = (0, D.useState)([]), p = (0, D.useRef)({
		jump: () => void 0,
		show: () => void 0
	});
	(0, D.useEffect)(() => {
		let e = i ? document.getElementById(i) : o.current, r = a.current ?? e, d = s.current, m = c.current, h = l.current;
		if (!(r && e && d && m && h)) return;
		let g = n === "window" || !!i, _ = i ? 86 : a1, v = window.matchMedia("(prefers-reduced-motion: reduce)").matches, y = [], b = 0, x = 1, S = -1, C = i1, w = 0, T = 0, E = 0, D = !1, O = null, k = null, A = [], j = () => g ? window.scrollY : r.scrollTop, M = (e) => {
			g ? window.scrollTo(0, e) : r.scrollTop = e;
		}, N = () => {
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
			}), C = d.clientHeight || i1, f(y.map(({ text: e, level: t, pos: n }) => ({
				text: e,
				level: t,
				pos: n
			})));
		}, ee = () => Math.min(Math.max((j() - b) / (x - b), 0), 1), P = (e) => {
			let t = -1, n = 1e400;
			return y.forEach((r, i) => {
				let a = Math.abs(r.pos * C - e);
				a < n && (n = a, t = i);
			}), {
				index: t,
				distance: n
			};
		}, F = (e, t) => {
			let n = y[e];
			n ? (h.textContent !== n.text && (h.textContent = n.text), h.style.transform = `translate3d(0, ${(n.pos * C).toFixed(1)}px, 0) translateY(-50%)`, h.style.opacity = t ? "1" : "0") : h.style.opacity = "0";
		}, te = () => {
			let e = j() + 1, t = -1;
			for (let n = 0; n < y.length; n++) y[n].at <= e && (t = n);
			return t;
		}, ne = () => {
			w = 0, m.style.transform = `translate3d(0, ${(ee() * C).toFixed(1)}px, 0)`;
			let e = i ? y.findIndex(({ el: e }) => e === document.activeElement) : -1, t = e >= 0 ? e : te();
			t !== S && (S = t, r1(u.current, S, !!i), !i && D && O === null && !k && S >= 0 && (F(S, !0), window.clearTimeout(E), E = window.setTimeout(() => {
				O === null && !k && (h.style.opacity = "0");
			}, c1)));
			let n = !1;
			u.current.forEach((e, t) => {
				if (!e) return;
				let r = (y[t]?.pos ?? 0) * C, i = O === null || v ? 1 : 1 + o1 * Math.exp(-((O - r) ** 2) / 1352), a = (A[t] ?? 1) + (i - (A[t] ?? 1)) * .35;
				A[t] = Math.abs(a - i) < .005 ? i : a, n ||= A[t] !== i, e.style.setProperty("--swell", A[t].toFixed(3));
			}), D = !0, n && re();
		};
		function re() {
			w ||= requestAnimationFrame(ne);
		}
		let I = () => {
			cancelAnimationFrame(T), T = 0;
		}, ie = (e) => {
			I();
			let t = j(), n = Math.min(Math.max(e, 0), g ? 1e9 : x);
			if (v || Math.abs(n - t) < 2) {
				M(n);
				return;
			}
			let r = Math.min(Math.max(260 + Math.abs(n - t) * .12, 300), 650), i = performance.now(), a = (e) => {
				let o = Math.min((e - i) / r, 1);
				M(t + (n - t) * l1(o)), T = o < 1 ? requestAnimationFrame(a) : 0;
			};
			T = requestAnimationFrame(a);
		};
		p.current = {
			jump: (e) => {
				let t = y[e];
				t && (i && t.el.focus({ preventScroll: !0 }), ie(t.at), re());
			},
			show: (e) => {
				O = (y[e]?.pos ?? 0) * C, F(e, !0), re();
			}
		};
		let ae = (e) => Math.min(Math.max(e.clientY - d.getBoundingClientRect().top, 0), C), oe = (e) => M(b + e / C * (x - b)), se = (e) => {
			if (k || e.button !== 0) return;
			e.preventDefault(), d.setPointerCapture(e.pointerId), I();
			let t = ae(e);
			k = {
				id: e.pointerId,
				moved: !1,
				y: t,
				t: e.timeStamp,
				v: 0
			}, O = t, d.dataset.dragging = "", F(P(t).index, !0), re();
		}, ce = (e) => {
			let t = ae(e);
			if (k && e.pointerId === k.id) {
				let n = Math.max(e.timeStamp - k.t, 1);
				k.v = k.v * .4 + (t - k.y) / n * .6, k.moved ||= Math.abs(t - k.y) > 3, k.y = t, k.t = e.timeStamp, k.moved && oe(t);
			} else if (e.pointerType !== "mouse") return;
			O = t, F(P(t).index, !0), re();
		}, le = (e) => {
			if (!k || e.pointerId !== k.id) return;
			let { moved: t, y: n, v: r } = k;
			k = null, delete d.dataset.dragging, e.pointerType !== "mouse" && (O = null, F(-1, !1));
			let i = t ? n + r * 120 : n, a = P(i);
			a.index >= 0 && (!t || a.distance < s1) && p.current.jump(a.index), re();
		}, ue = () => {
			k || (O = null, F(-1, !1), re());
		}, de = g ? window : r, fe = () => re(), pe = () => I();
		N(), ne();
		let L = new ResizeObserver(() => {
			N(), re();
		});
		return L.observe(e), L.observe(r), de.addEventListener("scroll", fe, { passive: !0 }), de.addEventListener("wheel", pe, { passive: !0 }), de.addEventListener("touchstart", pe, { passive: !0 }), i || (d.addEventListener("pointerdown", se), d.addEventListener("pointermove", ce), d.addEventListener("pointerup", le), d.addEventListener("pointercancel", le), d.addEventListener("pointerleave", ue)), () => {
			cancelAnimationFrame(w), I(), window.clearTimeout(E), L.disconnect(), de.removeEventListener("scroll", fe), de.removeEventListener("wheel", pe), de.removeEventListener("touchstart", pe), d.removeEventListener("pointerdown", se), d.removeEventListener("pointermove", ce), d.removeEventListener("pointerup", le), d.removeEventListener("pointercancel", le), d.removeEventListener("pointerleave", ue);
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
	return i ? /* @__PURE__ */ (0, q.jsxs)("nav", {
		"aria-label": "أقسام الطلب",
		className: $("order-section-index", r),
		ref: s,
		children: [
			d.map((e, t) => /* @__PURE__ */ (0, q.jsxs)("button", {
				onClick: () => p.current.jump(t),
				ref: (e) => {
					u.current[t] = e;
				},
				type: "button",
				children: [/* @__PURE__ */ (0, q.jsx)("span", { "aria-hidden": "true" }), e.text]
			}, e.text)),
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": "true",
				className: "sr-only",
				ref: c
			}),
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": "true",
				className: "sr-only",
				ref: l
			})
		]
	}) : /* @__PURE__ */ (0, q.jsxs)("div", {
		className: $("relative w-full", h && "h-[520px] overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950", !h && "grid grid-cols-[minmax(0,1fr)_3rem] gap-6", r),
		children: [/* @__PURE__ */ (0, q.jsx)("div", {
			className: $(h && "h-full overflow-y-auto overscroll-contain outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-inset"),
			ref: a,
			...h && {
				"aria-label": "Article",
				role: "region",
				tabIndex: 0
			},
			children: /* @__PURE__ */ (0, q.jsx)("div", {
				className: $(h && "py-8 pr-16 pl-6 sm:pl-10"),
				ref: o,
				children: e
			})
		}), /* @__PURE__ */ (0, q.jsx)("nav", {
			"aria-label": "Sections",
			className: $("z-10 flex w-12 justify-end", h ? "absolute top-1/2 right-3 -translate-y-1/2" : "sticky top-[calc(50vh-140px)] h-fit self-start"),
			children: /* @__PURE__ */ (0, q.jsxs)("div", {
				className: "relative w-full cursor-pointer touch-none select-none data-[dragging]:cursor-grabbing",
				ref: s,
				style: { height: i1 },
				children: [
					d.map((e, t) => /* @__PURE__ */ (0, q.jsx)("button", {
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
						children: /* @__PURE__ */ (0, q.jsx)("span", { className: "absolute top-1/2 right-0 h-[1.5px] w-full origin-right -translate-y-1/2 scale-x-[var(--swell,1)] rounded-full bg-zinc-300 in-data-[state=current]:bg-blue-500 in-data-[state=passed]:bg-zinc-900 transition-colors duration-200 ease-out dark:bg-zinc-700 dark:in-data-[state=current]:bg-blue-400 dark:in-data-[state=passed]:bg-zinc-100" })
					}, `${t}-${e.text}`)),
					/* @__PURE__ */ (0, q.jsx)("span", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute top-0 right-0 h-[2px] w-6 -translate-y-1/2 rounded-full bg-zinc-900 will-change-transform dark:bg-zinc-100",
						ref: c
					}),
					/* @__PURE__ */ (0, q.jsx)("span", {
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
var d1 = .35, f1 = .11, p1 = 6, m1 = 100, h1 = .35, g1 = {
	type: "spring",
	stiffness: 420,
	damping: 38
}, _1 = [
	.23,
	1,
	.32,
	1
], v1 = (e, t, n) => e + (t - e) * n, y1 = (e, t, n) => Math.min(Math.max(e, t), n);
function b1(e, t) {
	let n = e.length - 1;
	if (n < 0) return null;
	let r = y1(t, 0, n), i = Math.min(Math.floor(r), Math.max(n - 1, 0)), a = e[i], o = e[Math.min(i + 1, n)], s = r - i, c = v1(a.left, o.left, s), l = v1(a.width, o.width, s), u = t < 0 ? -t : t - n;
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
function x1(e, t) {
	return e < 0 ? e * d1 : e > t ? t + (e - t) * d1 : e;
}
function S1({ items: e, defaultTabId: t, value: n, onChange: r, className: i, activeColor: a = "bg-zinc-900 dark:bg-zinc-100", activeTextColor: o = "text-white dark:text-zinc-900", label: s = "Sections", externalPanelId: c, direction: l = "ltr" }) {
	let u = e.length, d = l === "rtl" ? -1 : 1, f = (t) => Math.max(e.findIndex((e) => e.id === t), 0), [p, m] = (0, D.useState)(() => f(t)), h = n === void 0 ? y1(p, 0, Math.max(u - 1, 0)) : f(n), [g] = (0, D.useState)(h), _ = jp(h), v = (0, D.useId)(), y = (0, D.useRef)(null), b = (0, D.useRef)(null), x = (0, D.useRef)(null), S = (0, D.useRef)([]), C = (0, D.useRef)([]), w = (0, D.useRef)([]), T = (0, D.useRef)({
		width: 0,
		height: 0
	}), E = (0, D.useRef)(null), O = (0, D.useRef)(h), k = (0, D.useRef)(null), A = (0, D.useRef)(!1), j = (0, D.useRef)(!1), M = (0, D.useRef)({
		count: u,
		items: e,
		selected: h,
		onChange: r
	});
	M.current = {
		count: u,
		items: e,
		selected: h,
		onChange: r
	};
	let N = (0, D.useCallback)((e) => {
		let t = x.current;
		t && (t.style.transform = `translate3d(${-e * 100 * d / u}%, 0, 0)`), C.current.forEach((t, n) => {
			if (t) {
				let r = Math.min(Math.abs(e - n), 1);
				t.style.opacity = String(1 - r * .65);
			}
		});
		let n = b.current, r = b1(w.current, e);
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
			}), N(_.get());
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), document.fonts.ready.then(n).catch(() => void 0), () => {
			t = !1, r.disconnect();
		};
	}, [
		u,
		N,
		_
	]), (0, D.useEffect)(() => {
		let e = _.on("change", N), t = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => {
			j.current = t.matches;
		};
		return n(), t.addEventListener("change", n), () => {
			e(), t.removeEventListener("change", n), E.current?.stop();
		};
	}, [N, _]);
	let ee = (0, D.useCallback)((e, t = {}) => {
		O.current = e, E.current?.stop(), E.current = null, t.instant ? _.jump(e) : E.current = j.current ? _m(_, e, {
			duration: .15,
			ease: _1
		}) : _m(_, e, {
			...g1,
			velocity: t.velocity ?? 0
		});
	}, [_]), P = (0, D.useCallback)((e, t) => {
		let { count: n, items: r, selected: i } = M.current, a = y1(e, 0, n - 1);
		ee(a, t), a !== i && (m(a), M.current.onChange?.(r[a].id));
	}, [ee]);
	(0, D.useEffect)(() => {
		h !== O.current && !k.current && ee(h);
	}, [h, ee]);
	let F = (e, t) => {
		let n = {
			ArrowRight: (t + d + u) % u,
			ArrowLeft: (t - d + u) % u,
			Home: 0,
			End: u - 1
		}[e.key];
		n !== void 0 && (e.preventDefault(), S.current[n]?.focus(), P(n, { instant: e.repeat }));
	}, te = (e) => {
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
	}, ne = (e, t) => {
		let n = t.clientX - e.startX, r = t.clientY - e.startY;
		Math.max(Math.abs(n), Math.abs(r)) < p1 || (e.axis = Math.abs(n) > Math.abs(r) ? "x" : "y", e.axis === "x" && (E.current?.stop(), e.startProgress = _.get(), e.startX = t.clientX, e.samples = [{
			x: t.clientX,
			t: t.timeStamp
		}], t.currentTarget.setPointerCapture(t.pointerId), t.currentTarget.dataset.dragging = ""));
	}, re = (e) => {
		let t = k.current;
		if (!t || t.pointerId !== e.pointerId || (t.axis === null && ne(t, e), t.axis !== "x")) return;
		for (t.samples.push({
			x: e.clientX,
			t: e.timeStamp
		}); t.samples.length > 2 && e.timeStamp - t.samples[0].t > m1;) t.samples.shift();
		let n = t.startProgress - d * (e.clientX - t.startX) / t.width;
		_.set(x1(n, u - 1));
	}, I = (e, t) => {
		let n = k.current;
		if (!n || n.pointerId !== e.pointerId || (k.current = null, delete e.currentTarget.dataset.dragging, n.axis !== "x")) return;
		t || (A.current = !0, window.setTimeout(() => {
			A.current = !1;
		}, 0));
		let r = n.samples[0], i = d * (e.clientX - r.x) / Math.max(e.timeStamp - r.t, 1), a = _.get(), o = Math.round(a);
		!t && Math.abs(i) > f1 && (o = i < 0 ? Math.floor(a) + 1 : Math.ceil(a) - 1), P(o, { velocity: -i * 1e3 / n.width });
	}, ie = (e) => `${v}-tab-${e}`, ae = (e) => `${v}-panel-${e}`;
	return (0, D.useLayoutEffect)(() => {
		c && document.getElementById(c)?.setAttribute("aria-labelledby", `${v}-tab-${h}`);
	}, [
		c,
		v,
		h
	]), /* @__PURE__ */ (0, q.jsxs)("div", {
		className: $("flex w-full max-w-md flex-col gap-3", i),
		dir: l,
		children: [/* @__PURE__ */ (0, q.jsx)("div", {
			className: "flex justify-center",
			children: /* @__PURE__ */ (0, q.jsxs)("div", {
				"aria-label": s,
				className: "relative inline-flex max-w-full touch-pan-y rounded-full bg-zinc-100 p-1 dark:bg-zinc-900",
				onClickCapture: c ? (e) => {
					A.current && (e.preventDefault(), e.stopPropagation());
				} : void 0,
				onPointerDown: c ? te : void 0,
				onPointerMove: c ? re : void 0,
				onPointerCancel: c ? (e) => I(e, !0) : void 0,
				onPointerUp: c ? (e) => I(e, !1) : void 0,
				onLostPointerCapture: c ? (e) => I(e, !0) : void 0,
				ref: y,
				role: "tablist",
				children: [e.map((e, t) => {
					let n = e.icon, r = t === h;
					return /* @__PURE__ */ (0, q.jsxs)("button", {
						"aria-controls": c || ae(t),
						"aria-selected": r,
						className: $("relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium text-sm", "text-zinc-500 transition-colors duration-150 ease-out hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100", "outline-none focus-visible:outline-2 focus-visible:outline-zinc-400 focus-visible:outline-offset-2"),
						id: ie(t),
						onClick: () => P(t),
						onKeyDown: (e) => F(e, t),
						ref: (e) => {
							S.current[t] = e;
						},
						role: "tab",
						tabIndex: r ? 0 : -1,
						type: "button",
						children: [n && /* @__PURE__ */ (0, q.jsx)(n, {
							"aria-hidden": "true",
							className: "size-4"
						}), /* @__PURE__ */ (0, q.jsx)("span", {
							className: "whitespace-nowrap",
							children: e.title
						})]
					}, e.id);
				}), /* @__PURE__ */ (0, q.jsx)("div", {
					"aria-hidden": "true",
					className: $("pointer-events-none absolute inset-0 flex p-1", a),
					ref: b,
					style: { clipPath: "inset(0 100% 0 0)" },
					children: e.map((e) => {
						let t = e.icon;
						return /* @__PURE__ */ (0, q.jsxs)("span", {
							className: $("flex shrink-0 items-center gap-1.5 px-3.5 py-1.5 font-medium text-sm", o),
							children: [t && /* @__PURE__ */ (0, q.jsx)(t, { className: "size-4" }), /* @__PURE__ */ (0, q.jsx)("span", {
								className: "whitespace-nowrap",
								children: e.title
							})]
						}, e.id);
					})
				})]
			})
		}), !c && /* @__PURE__ */ (0, q.jsx)("div", {
			className: "relative touch-pan-y select-none overflow-hidden rounded-2xl border border-zinc-200 bg-white data-dragging:cursor-grabbing dark:border-zinc-800 dark:bg-zinc-950",
			onClickCapture: (e) => {
				A.current && (A.current = !1, e.preventDefault(), e.stopPropagation());
			},
			onLostPointerCapture: (e) => I(e, !1),
			onPointerCancel: (e) => I(e, !0),
			onPointerDown: te,
			onPointerMove: re,
			onPointerUp: (e) => I(e, !1),
			children: /* @__PURE__ */ (0, q.jsx)("div", {
				className: "flex will-change-transform",
				ref: x,
				style: {
					width: `${u * 100}%`,
					transform: `translate3d(${-g * 100 * d / u}%, 0, 0)`
				},
				children: e.map((e, t) => /* @__PURE__ */ (0, q.jsx)("div", {
					"aria-labelledby": ie(t),
					className: "min-h-[220px] p-5 outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-inset",
					id: ae(t),
					inert: t !== h,
					ref: (e) => {
						C.current[t] = e;
					},
					role: "tabpanel",
					style: {
						width: `${100 / u}%`,
						opacity: t === g ? 1 : h1
					},
					tabIndex: t === h ? 0 : -1,
					children: e.content
				}, e.id))
			})
		})]
	});
}
// workspace-actions.tsx
function C1(e, t, n) {
	let r = e.querySelector("#researcher-order-index");
	r && t(r)?.render(/* @__PURE__ */ (0, q.jsx)(u1, {
		externalContentId: "researcher-order-sections",
		selector: "[data-order-section]"
	}));
	let i = e.querySelector("[data-copy-order-code]");
	if (i && n) {
		let e = i.dataset.copyOrderCode ?? "";
		t(i)?.render(/* @__PURE__ */ (0, q.jsxs)(J_, {
			id: "copy-order-code",
			shortcut: "alt+c",
			className: "researcher-copy-command",
			"aria-label": `انسخ رقم الطلب ${e}`,
			onClick: (t) => n.copyCode(t.currentTarget, e),
			children: [/* @__PURE__ */ (0, q.jsx)(L, {
				size: 14,
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, q.jsx)("bdi", {
				dir: "ltr",
				children: e
			})]
		}));
	}
	let a = e.querySelector("#researcher-notify");
	a && n && t(a)?.render(/* @__PURE__ */ (0, q.jsx)(Q_, {
		id: "notify-ready-btn",
		className: "researcher-notify-button",
		disabled: a.dataset.disabled === "true",
		icon: /* @__PURE__ */ (0, q.jsx)(re, { size: 17 }),
		onClick: (e) => n.notify(e.currentTarget),
		children: a.dataset.notifyLabel
	}));
	let o = e.querySelector("#researcher-receipt-tabs");
	o && n && t(o)?.render(/* @__PURE__ */ (0, q.jsx)(S1, {
		items: [{
			id: "all",
			title: `الكل (${o.dataset.allCount})`,
			icon: Ee
		}, {
			id: "pending",
			title: `تحتاج مراجعة (${o.dataset.pendingCount})`,
			icon: ue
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
		i && (i.disabled = n), r.host.closest(".upload-slot")?.setAttribute("aria-busy", String(n)), r.root.render(n ? /* @__PURE__ */ (0, q.jsx)(n1, {
			size: "sm",
			className: "researcher-upload-progress",
			title: t === "word" ? "دا نرفع ملف Word…" : "دا نرفع PDF للتسليم والمعاينة…",
			subtitle: ""
		}) : null);
	} };
}
// vendor/file-upload.tsx
var w1 = 5242880, T1 = 3, E1 = 80, D1 = [
	.23,
	1,
	.32,
	1
], O1 = [
	"B",
	"KB",
	"MB",
	"GB",
	"TB"
], k1 = [], A1 = (e) => {
	if (!e) return "0 B";
	let t = Math.min(Math.floor(Math.log(e) / Math.log(1024)), O1.length - 1), n = e / 1024 ** t;
	return `${n >= 10 || t === 0 ? Math.round(n) : Number(n.toFixed(1))} ${O1[t]}`;
}, j1 = (e, t) => {
	let n = t.trim().toLowerCase();
	if (!n) return !1;
	if (n.startsWith(".")) return e.name.toLowerCase().endsWith(n);
	let r = e.type.toLowerCase();
	return n.endsWith("/*") ? r.startsWith(n.slice(0, -1)) : r === n;
}, M1 = (e) => {
	let t = e.trim();
	if (t.startsWith(".")) return t.slice(1).toUpperCase();
	let [n = "", r = ""] = t.split("/");
	return r === "*" ? `${n.toLowerCase()}s` : r.split("+")[0].toUpperCase();
}, N1 = (e) => {
	let t = e.map(M1).filter(Boolean);
	if (!t.length) return "Any file";
	let n = t.length > 1 ? `${t.slice(0, -1).join(", ")} or ${t.at(-1)}` : t[0];
	return n.charAt(0).toUpperCase() + n.slice(1);
}, P1 = (e) => {
	let t = e.lastIndexOf(".");
	return t <= 0 || t === e.length - 1 ? "FILE" : e.slice(t + 1).slice(0, 4).toUpperCase();
}, F1 = (e) => Math.min(Math.max(e, 0), 100), I1 = (e) => !!e.dataTransfer?.types.includes("Files"), L1 = (e) => {
	let t = 0;
	for (let n of e.items) n.kind === "file" && (t += 1);
	return t;
}, R1 = ({ onProgress: e, signal: t }, n, r) => new Promise((i, a) => {
	if (n <= 0) {
		i();
		return;
	}
	let o = 0, s = setInterval(() => {
		o = Math.min(o + 8e3 * (.4 + Math.random() * 1.2) / n, 100), r && o >= 58 ? (clearInterval(s), a(/* @__PURE__ */ Error("Connection lost"))) : (e(o), o >= 100 && (clearInterval(s), i()));
	}, E1);
	t.addEventListener("abort", () => {
		clearInterval(s), a(new DOMException("Upload cancelled", "AbortError"));
	}, { once: !0 });
}), z1 = (e, { room: t, validate: n, nextId: r }) => {
	let i = [], a = 0, o = 0;
	for (let s of e) {
		let e = n(s) ?? void 0;
		if (!e && a >= t) {
			o += 1;
			continue;
		}
		e || (a += 1);
		let { id: c, index: l } = r();
		i.push({
			id: c,
			file: s,
			index: l,
			status: e ? "rejected" : "queued",
			progress: 0,
			attempts: 0,
			error: e,
			previewUrl: !e && s.type.startsWith("image/") ? URL.createObjectURL(s) : void 0
		});
	}
	return {
		added: i,
		skipped: o
	};
}, B1 = (e) => {
	let t = 0, n = 0, r = !1;
	for (let i of e) i.status === "done" ? t += 1 : i.status === "error" || i.status === "rejected" ? n += 1 : r = !0;
	return {
		done: t,
		failed: n,
		busy: r
	};
}, V1 = ({ isFull: e, overZone: t, windowDrag: n, multiple: r, limit: i, maxFileSize: a, acceptedFileTypes: o }) => {
	let s = r ? "الملفات" : "الصورة";
	if (e) return {
		title: "تم اختيار صورة",
		showBrowse: !1,
		hint: "أخفِ الملف من القائمة لاختيار صورة ثانية."
	};
	let c = a > 0 && Number.isFinite(a) ? ` up to ${A1(a)}` : "", l = `${N1(o)}${c}${r ? ` · ${i} max` : ""}`;
	return t ? {
		title: "أفلِت الصورة حتى تنرفع",
		showBrowse: !1,
		hint: l
	} : n ? {
		title: `أفلِت ${s} لهنا`,
		showBrowse: !1,
		hint: l
	} : {
		title: `اسحب ${s} لهنا أو `,
		showBrowse: !0,
		hint: l
	};
}, H1 = ({ item: e }) => e.previewUrl ? /* @__PURE__ */ (0, q.jsx)("span", {
	"aria-hidden": "true",
	className: "size-9 shrink-0 rounded-md bg-center bg-cover bg-zinc-100 ring-1 ring-black/5 ring-inset dark:bg-zinc-800 dark:ring-white/10",
	style: { backgroundImage: `url("${e.previewUrl}")` }
}) : /* @__PURE__ */ (0, q.jsx)("span", {
	"aria-hidden": "true",
	className: "flex size-9 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 font-medium font-mono text-[9px] text-zinc-500 tracking-wide dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400",
	children: P1(e.file.name)
}), U1 = ({ reduceMotion: e }) => /* @__PURE__ */ (0, q.jsx)("svg", {
	"aria-hidden": "true",
	className: "size-4 text-emerald-600 dark:text-emerald-400",
	fill: "none",
	viewBox: "0 0 16 16",
	children: /* @__PURE__ */ (0, q.jsx)(Y.path, {
		animate: { pathLength: 1 },
		d: "M3.5 8.5 6.5 11.5 12.5 4.5",
		initial: { pathLength: +!!e },
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.75",
		transition: {
			duration: .32,
			ease: D1,
			delay: .05
		}
	})
}), W1 = (e) => {
	switch (e.status) {
		case "queued": return "بانتظار الرفع";
		case "uploading": return e.progress ? `${Math.round(e.progress)}%` : "دا نرفع الصورة…";
		case "done": return "انرفعت الصورة";
		case "error":
		case "rejected": return e.error?.message ?? "تعذّر رفع الصورة";
		default: return "";
	}
}, G1 = "flex size-7 shrink-0 items-center justify-center rounded-md text-zinc-400 outline-none transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/20 active:bg-zinc-200 dark:text-zinc-500 dark:active:bg-zinc-700 dark:focus-visible:ring-white/25 dark:hover:bg-zinc-800 dark:hover:text-zinc-100", K1 = ({ item: e, reduceMotion: t, onRemove: n, onRetry: r, allowCancel: i }) => {
	let a = e.status === "error" || e.status === "rejected", o = e.status === "uploading" || e.status === "queued", s = e.file.name;
	return /* @__PURE__ */ (0, q.jsx)(Y.li, {
		animate: {
			height: "auto",
			opacity: 1
		},
		className: "overflow-hidden",
		exit: {
			height: 0,
			opacity: 0,
			transition: {
				height: {
					duration: t ? 0 : .2,
					ease: D1
				},
				opacity: {
					duration: .12,
					ease: D1
				}
			}
		},
		initial: {
			height: 0,
			opacity: 0
		},
		transition: {
			height: t ? { duration: 0 } : {
				type: "spring",
				duration: .35,
				bounce: 0
			},
			opacity: {
				duration: .2,
				ease: D1,
				delay: t ? 0 : .05
			}
		},
		children: /* @__PURE__ */ (0, q.jsxs)("div", {
			className: "group/row relative flex items-center gap-3 px-1 py-2.5",
			children: [
				/* @__PURE__ */ (0, q.jsx)(H1, { item: e }),
				/* @__PURE__ */ (0, q.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, q.jsx)("p", {
						className: "truncate font-medium text-[13px] text-zinc-900 leading-5 dark:text-zinc-100",
						children: s
					}), /* @__PURE__ */ (0, q.jsxs)("p", {
						className: $("truncate text-xs tabular-nums leading-4", a ? "text-red-600 dark:text-red-400" : "text-zinc-500 dark:text-zinc-400"),
						children: [
							/* @__PURE__ */ (0, q.jsx)("span", {
								className: "text-zinc-500 dark:text-zinc-400",
								children: A1(e.file.size)
							}),
							/* @__PURE__ */ (0, q.jsx)("span", {
								"aria-hidden": "true",
								className: "px-1 text-zinc-300 dark:text-zinc-600",
								children: "·"
							}),
							W1(e)
						]
					})]
				}),
				/* @__PURE__ */ (0, q.jsxs)("div", {
					className: "flex shrink-0 items-center gap-1",
					children: [
						e.status === "done" && /* @__PURE__ */ (0, q.jsx)("span", {
							className: "flex size-7 items-center justify-center",
							children: /* @__PURE__ */ (0, q.jsx)(U1, { reduceMotion: t })
						}),
						e.status === "error" && /* @__PURE__ */ (0, q.jsxs)("button", {
							"aria-label": `أعِد رفع ${s}`,
							className: $(G1, "w-auto gap-1 px-2 text-xs"),
							onClick: () => r(e.id),
							type: "button",
							children: [/* @__PURE__ */ (0, q.jsx)(Ae, {
								"aria-hidden": "true",
								className: "size-3"
							}), "أعد المحاولة"]
						}),
						(!o || i) && /* @__PURE__ */ (0, q.jsx)("button", {
							"aria-label": o ? `ألغِ رفع ${s}` : `أخفِ ${s}`,
							className: G1,
							onClick: () => n(e.id),
							type: "button",
							children: /* @__PURE__ */ (0, q.jsx)(He, {
								"aria-hidden": "true",
								className: "size-3.5"
							})
						})
					]
				}),
				/* @__PURE__ */ (0, q.jsx)("div", {
					className: "absolute inset-x-1 bottom-0 h-px bg-zinc-100 dark:bg-zinc-800/80",
					children: /* @__PURE__ */ (0, q.jsx)("div", {
						"aria-label": `رفع ${s}`,
						"aria-valuemax": 100,
						"aria-valuemin": 0,
						"aria-valuenow": o && e.progress === 0 ? void 0 : Math.round(e.progress),
						className: $("h-full origin-left transition-[transform,opacity,background-color] duration-200 ease-linear", e.progress === 0 && "transition-none", o && e.progress === 0 && "qr-upload-in-flight", e.status === "done" && "bg-emerald-500 opacity-0 delay-300 duration-300 ease-out dark:bg-emerald-400", a && "bg-red-500 dark:bg-red-400", o && "bg-zinc-900 dark:bg-zinc-100"),
						role: "progressbar",
						style: o && e.progress === 0 ? void 0 : { transform: `scaleX(${e.progress / 100})` }
					})
				})
			]
		})
	});
};
function q1({ onUpload: e, onUploadSuccess: t, onUploadError: n, onComplete: r, onFileRemove: i, acceptedFileTypes: a = k1, maxFileSize: o = w1, multiple: s = !0, maxFiles: c = 5, uploadDelay: l = 2e3, simulateFailure: u = !1, validateFile: d, className: f, allowCancel: p = !0 }) {
	let [m, h] = (0, D.useState)([]), [g, _] = (0, D.useState)(null), [v, y] = (0, D.useState)(!1), [b, x] = (0, D.useState)(0), S = Lp(), C = (0, D.useId)(), w = `${C}-hint`, T = (0, D.useRef)(null), E = (0, D.useRef)(null), O = (0, D.useRef)(0), k = (0, D.useRef)(/* @__PURE__ */ new Map()), A = (0, D.useRef)(/* @__PURE__ */ new Map()), j = (0, D.useRef)(!1), M = (0, D.useRef)({
		onUpload: e,
		onUploadSuccess: t,
		onUploadError: n,
		onComplete: r,
		uploadDelay: l,
		simulateFailure: u
	});
	(0, D.useEffect)(() => {
		M.current = {
			onUpload: e,
			onUploadSuccess: t,
			onUploadError: n,
			onComplete: r,
			uploadDelay: l,
			simulateFailure: u
		};
	});
	let N = s ? Math.max(1, c) : 1, ee = m.filter((e) => e.status !== "rejected").length, P = ee >= N, F = (0, D.useCallback)((e, t) => h((n) => n.map((n) => n.id === e ? {
		...n,
		...t
	} : n)), []), te = (0, D.useCallback)((e) => {
		let t = new AbortController();
		k.current.set(e.id, t);
		let { signal: n } = t, r = M.current, i = (t) => {
			n.aborted || F(e.id, { progress: F1(t) });
		}, a = () => {
			n.aborted || (k.current.delete(e.id), F(e.id, {
				status: "done",
				progress: 100
			}), M.current.onUploadSuccess?.(e.file));
		}, o = (t) => {
			if (n.aborted) return;
			k.current.delete(e.id);
			let r = {
				message: t instanceof Error && t.message ? t.message : "تعذّر رفع الصورة",
				code: "UPLOAD_FAILED"
			};
			F(e.id, {
				status: "error",
				error: r
			}), M.current.onUploadError?.(r, e.file);
		};
		if (r.onUpload) {
			let t = r.onUpload;
			Promise.resolve().then(() => t(e.file, {
				onProgress: i,
				signal: n
			})).then(a, o);
			return;
		}
		let s = r.simulateFailure && e.attempts === 1 && e.index % 3 == 1;
		R1({
			onProgress: i,
			signal: n
		}, r.uploadDelay, s).then(a, o);
	}, [F]);
	(0, D.useEffect)(() => {
		let e = m.filter((e) => e.status === "uploading").length, t = m.filter((e) => e.status === "queued").slice(0, Math.max(0, T1 - e)).filter((e) => !k.current.has(e.id)).map((e) => ({
			...e,
			attempts: e.attempts + 1
		}));
		if (!t.length) return;
		let n = new Map(t.map((e) => [e.id, e]));
		h((e) => e.map((e) => {
			let t = n.get(e.id);
			return t ? {
				...t,
				status: "uploading",
				progress: 0
			} : e;
		}));
		for (let e of t) te(e);
	}, [m, te]), (0, D.useEffect)(() => {
		let e = m.some((e) => e.status === "queued" || e.status === "uploading");
		j.current && !e && m.length > 0 && M.current.onComplete?.(m.filter((e) => e.status === "done").map((e) => e.file)), j.current = e;
	}, [m]), (0, D.useEffect)(() => {
		let e = k.current, t = A.current;
		return () => {
			for (let t of e.values()) t.abort();
			e.clear();
			for (let e of t.values()) URL.revokeObjectURL(e);
			t.clear();
		};
	}, []), (0, D.useEffect)(() => {
		let e = 0, t = (t) => {
			I1(t) && (e += 1, y(!0));
		}, n = (t) => {
			I1(t) && (e = Math.max(0, e - 1), e === 0 && y(!1));
		}, r = (e) => {
			I1(e) && e.preventDefault();
		}, i = (t) => {
			I1(t) && t.preventDefault(), e = 0, y(!1), x(0);
		};
		return window.addEventListener("dragenter", t), window.addEventListener("dragleave", n), window.addEventListener("dragover", r), window.addEventListener("drop", i), window.addEventListener("dragend", i), () => {
			window.removeEventListener("dragenter", t), window.removeEventListener("dragleave", n), window.removeEventListener("dragover", r), window.removeEventListener("drop", i), window.removeEventListener("dragend", i);
		};
	}, []);
	let ne = (0, D.useCallback)((e) => a.length && !a.some((t) => j1(e, t)) ? {
		message: "اختَر ملف صورة.",
		code: "INVALID_FILE_TYPE"
	} : e.size > o ? {
		message: `Larger than ${A1(o)}`,
		code: "FILE_TOO_LARGE"
	} : d?.(e) ?? null, [
		a,
		o,
		d
	]), re = (0, D.useCallback)((e) => {
		let t = Array.from(e ?? []);
		if (!t.length) return;
		let { added: r, skipped: i } = z1(t, {
			room: Math.max(0, N - ee),
			validate: ne,
			nextId: () => {
				let e = O.current;
				return O.current += 1, {
					id: `${C}-${e}`,
					index: e
				};
			}
		});
		for (let e of r) e.previewUrl && A.current.set(e.id, e.previewUrl), e.error && n?.(e.error, e.file);
		_(i ? "تقدر ترفع صورة وحدة بكل مرة." : null), r.length && h((e) => [...e, ...r]);
	}, [
		C,
		ee,
		N,
		n,
		ne
	]), I = (0, D.useCallback)((e) => {
		k.current.get(e)?.abort(), k.current.delete(e);
		let t = A.current.get(e);
		t && (URL.revokeObjectURL(t), A.current.delete(e));
		let n = m.find((t) => t.id === e);
		h((t) => t.filter((t) => t.id !== e)), _(null), n && i?.(n.file);
	}, [m, i]), ie = (0, D.useCallback)((e) => {
		I(e), E.current?.focus({ preventScroll: !0 });
	}, [I]), ae = (0, D.useCallback)(() => {
		for (let e of m) I(e.id);
		E.current?.focus({ preventScroll: !0 });
	}, [m, I]), oe = (0, D.useCallback)((e) => F(e, {
		status: "queued",
		progress: 0,
		error: void 0
	}), [F]), se = () => {
		P || T.current?.click();
	}, ce = (e) => {
		re(e.target.files), e.target.value = "";
	}, le = (e) => {
		I1(e) && (e.preventDefault(), e.dataTransfer.dropEffect = P ? "none" : "copy", x(Math.max(1, L1(e.dataTransfer))));
	}, ue = (e) => {
		e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget) || x(0);
	}, de = (e) => {
		e.preventDefault(), x(0), y(!1), P || re(e.dataTransfer.files);
	}, fe = (e) => {
		e.clipboardData.files.length && (e.preventDefault(), re(e.clipboardData.files));
	}, { done: pe, failed: L, busy: R } = B1(m), { title: me, showBrowse: he, hint: ge } = V1({
		isFull: P,
		overZone: b,
		windowDrag: v,
		multiple: s,
		limit: N,
		maxFileSize: o,
		acceptedFileTypes: a
	}), _e = v && !P, ve = b > 0 && !P;
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: $("mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-2 shadow-xs dark:border-zinc-800 dark:bg-zinc-950", f),
		children: [
			/* @__PURE__ */ (0, q.jsxs)("button", {
				"aria-describedby": w,
				"aria-disabled": P || void 0,
				className: $("group/zone flex w-full flex-col items-center gap-3 rounded-lg border border-dashed px-4 py-6 text-center outline-none transition-colors duration-150 ease-out", "focus-visible:border-zinc-400 focus-visible:ring-2 focus-visible:ring-zinc-900/10 dark:focus-visible:border-zinc-500 dark:focus-visible:ring-white/15", P ? "cursor-not-allowed border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/30" : "cursor-pointer border-zinc-300 bg-zinc-50/60 hover:border-zinc-400 hover:bg-zinc-50 active:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900/40 dark:active:bg-zinc-900 dark:hover:border-zinc-600 dark:hover:bg-zinc-900/70", _e && "border-zinc-500 bg-zinc-50 dark:border-zinc-500 dark:bg-zinc-900/70", ve && "border-zinc-900 border-solid bg-zinc-100 dark:border-zinc-200 dark:bg-zinc-900"),
				onClick: se,
				onDragEnter: le,
				onDragLeave: ue,
				onDragOver: le,
				onDrop: de,
				onPaste: fe,
				ref: E,
				type: "button",
				children: [/* @__PURE__ */ (0, q.jsx)("span", {
					"aria-hidden": "true",
					className: $("flex size-9 items-center justify-center rounded-lg border bg-white shadow-xs transition-colors duration-150 dark:bg-zinc-950", _e || ve ? "border-zinc-300 text-zinc-900 dark:border-zinc-600 dark:text-zinc-100" : "border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"),
					children: /* @__PURE__ */ (0, q.jsx)(Re, { className: $("size-4 transition-[translate] duration-200 ease-out", (_e || ve) && "motion-safe:-translate-y-0.5") })
				}), /* @__PURE__ */ (0, q.jsxs)("span", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, q.jsxs)("span", {
						className: $("font-medium text-sm transition-colors duration-150", P ? "text-zinc-500 dark:text-zinc-400" : "text-zinc-900 dark:text-zinc-100"),
						children: [me, he && /* @__PURE__ */ (0, q.jsx)("span", {
							className: "underline decoration-zinc-300 underline-offset-[3px] transition-colors duration-150 group-hover/zone:decoration-zinc-900 dark:decoration-zinc-600 dark:group-hover/zone:decoration-zinc-100",
							children: "اختَرها من جهازك"
						})]
					}), /* @__PURE__ */ (0, q.jsx)("span", {
						className: "text-xs text-zinc-500 tabular-nums dark:text-zinc-400",
						id: w,
						children: P ? ge : "اختَر صورة باركود الدفع"
					})]
				})]
			}),
			/* @__PURE__ */ (0, q.jsx)("input", {
				accept: a.join(",") || void 0,
				className: "hidden",
				multiple: s,
				onChange: ce,
				ref: T,
				tabIndex: -1,
				type: "file"
			}),
			g && /* @__PURE__ */ (0, q.jsx)("p", {
				className: "mt-2 px-1 text-red-600 text-xs dark:text-red-400",
				role: "alert",
				children: g
			}),
			/* @__PURE__ */ (0, q.jsx)("ul", {
				"aria-label": "صورة الباركود المختارة",
				className: "mt-1 px-1",
				children: /* @__PURE__ */ (0, q.jsx)(ff, {
					initial: !1,
					children: m.map((e) => /* @__PURE__ */ (0, q.jsx)(K1, {
						item: e,
						onRemove: ie,
						onRetry: oe,
						reduceMotion: S,
						allowCancel: p
					}, e.id))
				})
			}),
			/* @__PURE__ */ (0, q.jsx)(ff, {
				initial: !1,
				children: m.length > 0 && /* @__PURE__ */ (0, q.jsx)(Y.div, {
					animate: {
						height: "auto",
						opacity: 1
					},
					className: "overflow-hidden",
					exit: {
						height: 0,
						opacity: 0
					},
					initial: {
						height: 0,
						opacity: 0
					},
					transition: {
						duration: S ? 0 : .2,
						ease: D1
					},
					children: /* @__PURE__ */ (0, q.jsxs)("div", {
						className: "flex items-center justify-between px-2 pt-2 pb-0.5",
						children: [/* @__PURE__ */ (0, q.jsxs)("output", {
							"aria-live": "polite",
							className: "text-xs text-zinc-500 tabular-nums dark:text-zinc-400",
							children: [
								/* @__PURE__ */ (0, q.jsx)("span", {
									className: "text-zinc-900 dark:text-zinc-100",
									children: pe
								}),
								" ",
								"من ",
								m.length,
								" مرفوعة",
								L > 0 && /* @__PURE__ */ (0, q.jsxs)("span", {
									className: "text-red-600 dark:text-red-400",
									children: [
										" ",
										"· ",
										L,
										" فشل رفعها"
									]
								})
							]
						}), (!R || p) && /* @__PURE__ */ (0, q.jsx)("button", {
							className: "-mr-1 rounded-md px-1.5 py-1 text-xs text-zinc-500 outline-none transition-colors duration-150 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/20 active:text-zinc-600 dark:text-zinc-400 dark:active:text-zinc-300 dark:focus-visible:ring-white/25 dark:hover:text-zinc-100",
							onClick: ae,
							type: "button",
							children: R ? "ألغِ الكل" : "اختَر صورة أخرى"
						})]
					})
				})
			})
		]
	});
}
q1.displayName = "FileUpload";
// node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs
var J1 = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Y1 = wm, X1 = ((e, t) => (n) => {
	if (t?.variants == null) return Y1(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = J1(t) || J1(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return Y1(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
})([
	"group/hold relative inline-flex h-10 min-w-44 touch-none select-none items-center justify-center overflow-hidden rounded-lg px-4 font-medium text-sm",
	"border [-webkit-touch-callout:none]",
	"transition-[background-color,border-color,color] duration-150 ease-out",
	"focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-current/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950",
	"disabled:pointer-events-none disabled:opacity-50"
], {
	variants: { variant: {
		red: [
			"border-red-200 bg-red-50 text-red-700 hover:bg-red-100/70",
			"dark:border-red-500/25 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/15",
			"data-complete:border-red-600 data-complete:bg-red-600 data-complete:text-white",
			"dark:data-complete:border-red-500 dark:data-complete:bg-red-500 dark:data-complete:text-white"
		],
		green: [
			"border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/70",
			"dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/15",
			"data-complete:border-emerald-600 data-complete:bg-emerald-600 data-complete:text-white",
			"dark:data-complete:border-emerald-500 dark:data-complete:bg-emerald-500 dark:data-complete:text-white"
		],
		blue: [
			"border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100/70",
			"dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/15",
			"data-complete:border-blue-600 data-complete:bg-blue-600 data-complete:text-white",
			"dark:data-complete:border-blue-500 dark:data-complete:bg-blue-500 dark:data-complete:text-white"
		],
		orange: [
			"border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100/70",
			"dark:border-orange-500/25 dark:bg-orange-500/10 dark:text-orange-300 dark:hover:bg-orange-500/15",
			"data-complete:border-orange-600 data-complete:bg-orange-600 data-complete:text-white",
			"dark:data-complete:border-orange-500 dark:data-complete:bg-orange-500 dark:data-complete:text-white"
		],
		grey: [
			"border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100/70",
			"dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/8",
			"data-complete:border-zinc-900 data-complete:bg-zinc-900 data-complete:text-white",
			"dark:data-complete:border-zinc-100 dark:data-complete:bg-zinc-100 dark:data-complete:text-zinc-900"
		]
	} },
	defaultVariants: { variant: "red" }
}), Z1 = {
	red: {
		icon: Ie,
		label: "Hold to delete",
		completeLabel: "Deleted"
	},
	green: {
		icon: N,
		label: "Hold to archive",
		completeLabel: "Archived"
	},
	blue: {
		icon: Pe,
		label: "Hold to send",
		completeLabel: "Sent"
	},
	orange: {
		icon: be,
		label: "Hold to sign out",
		completeLabel: "Signed out"
	},
	grey: {
		icon: te,
		label: "Hold to block",
		completeLabel: "Blocked"
	}
}, Q1 = /* @__PURE__ */ new Set([" ", "Enter"]), $1 = [
	.23,
	1,
	.32,
	1
], e0 = {
	duration: .2,
	ease: $1
}, t0 = 300, n0 = 150;
function r0() {
	return /* @__PURE__ */ (0, q.jsx)("svg", {
		"aria-hidden": "true",
		className: "size-4",
		fill: "none",
		viewBox: "0 0 16 16",
		children: /* @__PURE__ */ (0, q.jsx)(Y.path, {
			animate: { pathLength: 1 },
			d: "M3.5 8.5 6.5 11.5 12.5 4.5",
			initial: { pathLength: 0 },
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			strokeWidth: "2",
			transition: {
				duration: .3,
				delay: .1,
				ease: $1
			}
		})
	});
}
function i0({ className: e, variant: t = "red", holdDuration: n = 1200, holdingLabel: r = "Keep holding", completeLabel: i, resetAfter: a = 1800, onHoldComplete: o, children: s, type: c = "button", disabled: l, onPointerDown: u, onPointerUp: d, onPointerLeave: f, onPointerCancel: p, onKeyDown: m, onKeyUp: h, onBlur: g, ..._ }) {
	let [v, y] = (0, D.useState)("idle"), [b, x] = (0, D.useState)(!1), S = (0, D.useRef)(null), C = (0, D.useRef)("idle"), w = jp(0), T = (0, D.useRef)(null), E = (0, D.useRef)(null), O = (0, D.useRef)(o), k = Lp(), A = Pp(w, (e) => `inset(0 ${(1 - e) * 100}% 0 0)`), j = Z1[t ?? "red"], M = j.icon;
	(0, D.useEffect)(() => {
		O.current = o;
	}, [o]), (0, D.useEffect)(() => () => {
		T.current?.stop(), S.current && clearTimeout(S.current), E.current && clearTimeout(E.current);
	}, []);
	let N = (e) => {
		C.current = e, y(e), S.current &&= (clearTimeout(S.current), null), e === "holding" ? S.current = setTimeout(() => x(!0), n0) : x(!1);
	}, ee = () => {
		N("complete"), O.current?.(), a > 0 && (E.current = setTimeout(() => {
			E.current = null, w.set(0), N("idle");
		}, a));
	}, P = () => {
		if (C.current !== "idle" || l) return;
		N("holding"), T.current?.stop();
		let e = (1 - w.get()) * n;
		T.current = _m(w, 1, {
			duration: e / 1e3,
			ease: "linear",
			onComplete: () => {
				C.current === "holding" && ee();
			}
		});
	}, F = () => {
		C.current === "holding" && (N("idle"), T.current?.stop(), T.current = _m(w, 0, {
			duration: k ? 0 : w.get() * t0 / 1e3,
			ease: $1
		}));
	}, te = (e) => {
		u?.(e), e.button === 0 && (e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), P());
	}, ne = (e) => {
		m?.(e), Q1.has(e.key) && (e.preventDefault(), e.repeat || P());
	}, re = (e) => {
		h?.(e), Q1.has(e.key) && F();
	}, I = s ?? j.label;
	v === "holding" && b ? I = r : v === "complete" && (I = i ?? j.completeLabel);
	let ie = v === "holding" && !b ? "idle" : v;
	return /* @__PURE__ */ (0, q.jsx)(Tf, {
		reducedMotion: "user",
		children: /* @__PURE__ */ (0, q.jsxs)("button", {
			..._,
			"aria-disabled": v === "complete" || void 0,
			className: $(X1({ variant: t }), e),
			"data-complete": v === "complete" || void 0,
			"data-holding": v === "holding" || void 0,
			disabled: l,
			onBlur: (e) => {
				g?.(e), F();
			},
			onKeyDown: ne,
			onKeyUp: re,
			onPointerCancel: (e) => {
				p?.(e), F();
			},
			onPointerDown: te,
			onPointerLeave: (e) => {
				f?.(e), F();
			},
			onPointerUp: (e) => {
				d?.(e), F();
			},
			type: c,
			children: [
				/* @__PURE__ */ (0, q.jsx)(Y.span, {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-0 bg-current/15 transition-opacity duration-150 group-data-complete/hold:opacity-0 dark:bg-current/20",
					style: { clipPath: A }
				}),
				/* @__PURE__ */ (0, q.jsx)("span", {
					className: "relative flex items-center justify-center overflow-hidden",
					children: /* @__PURE__ */ (0, q.jsx)(ff, {
						initial: !1,
						mode: "popLayout",
						children: /* @__PURE__ */ (0, q.jsxs)(Y.span, {
							animate: {
								opacity: 1,
								y: 0,
								filter: "blur(0px)"
							},
							className: "inline-flex items-center gap-2 whitespace-nowrap",
							exit: {
								opacity: 0,
								y: -10,
								filter: "blur(2px)"
							},
							initial: {
								opacity: 0,
								y: 10,
								filter: "blur(2px)"
							},
							transition: e0,
							children: [ie === "complete" ? /* @__PURE__ */ (0, q.jsx)(r0, {}) : /* @__PURE__ */ (0, q.jsx)(M, {
								"aria-hidden": "true",
								className: "size-4"
							}), I]
						}, ie)
					})
				}),
				/* @__PURE__ */ (0, q.jsx)("span", {
					"aria-live": "polite",
					className: "sr-only",
					children: v === "complete" ? i ?? j.completeLabel : ""
				})
			]
		})
	});
}
// vendor/marker-text.tsx
var a0 = {
	highlight: "#facc15",
	underline: "#f97316",
	circle: "#2563eb",
	box: "#16a34a",
	strike: "#dc2626"
}, o0 = .9, s0 = 1.15, c0 = 260, l0 = 820, u0 = 60, d0 = "cubic-bezier(0.45, 0.05, 0.25, 1)", f0 = 2e4;
function p0(e) {
	let t = e;
	return () => {
		t += 1;
		let n = Math.sin(t * 12.9898 + e * 78.233) * 43758.5453;
		return n - Math.floor(n);
	};
}
function m0(e) {
	let t = 7;
	for (let n of e) t = (t * 31 + (n.codePointAt(0) ?? 0)) % 0xf4243;
	return t;
}
var h0 = (e) => Math.round(e * 10) / 10;
function g0(e) {
	return e.map(([e, t], n) => `${n === 0 ? "M" : "L"}${h0(e)} ${h0(t)}`).join("");
}
function _0(e) {
	let t = 0;
	for (let n = 1; n < e.length; n++) t += Math.hypot(e[n][0] - e[n - 1][0], e[n][1] - e[n - 1][1]);
	return t;
}
function v0(e, t) {
	let n = [], r = [], i = e.length - 1;
	for (let a = 0; a <= i; a++) {
		let o = e[Math.max(0, a - 1)], s = e[Math.min(i, a + 1)], c = s[0] - o[0], l = s[1] - o[1], u = Math.hypot(c, l) || 1, d = t[a] / 2, f = -l / u * d, p = c / u * d;
		n.push([e[a][0] + f, e[a][1] + p]), r.push([e[a][0] - f, e[a][1] - p]);
	}
	let a = h0(t[i] / 2), o = h0(t[0] / 2), s = r.reverse();
	return `${g0(n)}A${a} ${a} 0 0 0 ${h0(s[0][0])} ${h0(s[0][1])}${g0(s).replace("M", "L")}A${o} ${o} 0 0 0 ${h0(n[0][0])} ${h0(n[0][1])}Z`;
}
function y0(e, t) {
	let n = Math.min(1, e / .1), r = Math.min(1, (1 - e) / .18);
	return t * (.45 + .55 * Math.sin(n * Math.PI / 2)) * (.55 + .45 * r);
}
function b0(e, t) {
	let n = e() * Math.PI * 2, r = e() * Math.PI * 2, i = 1 + e() * 1.5, a = 3 + e() * 3;
	return (e) => t * (.7 * Math.sin(e * i * Math.PI + n) + .3 * Math.sin(e * a * Math.PI + r));
}
function x0(e, t) {
	let n = [];
	for (let r = 0; r <= e; r++) n.push(t(r / e));
	return n;
}
function S0(e, t, n, r) {
	return {
		key: n,
		shape: v0(e, e.map((n, r) => y0(r / (e.length - 1), t))),
		pen: g0(e),
		penWidth: t * 4,
		length: _0(e),
		color: r,
		under: !1,
		alpha: 1
	};
}
function C0(e, t, n, r) {
	let i = p0(n), a = e.color ?? a0[e.type], o = t[0].bottom - t[0].top, s = e.strokeWidth ?? Math.min(4.5, Math.max(1.6, o * .085));
	return e.type === "highlight" ? t.map((e, t) => {
		let n = e.bottom - e.top, o = b0(i, .9), s = b0(i, .9), c = n * .2, l = (i() - .5) * Math.min(3, n * .08), u = e.left - 3 - i() * 2, d = e.right + 3 + i() * 3, f = e.top + n * .08, p = e.bottom - n * .02, m = Math.max(6, Math.round((d - u) / 14)), h = (e, t, n) => x0(m, (r) => [u + n + (d - u) * r, e + t(r) + l * (r - .5)]), g = h(f, o, c * .5), _ = h(p, s, -c * .5).reverse(), v = (f + p) / 2, y = [[u - c, v], [d + c, v + l * .5]];
		return {
			key: `${r}-${t}`,
			shape: `${g0(g)}${g0(_).replace("M", "L")}Z`,
			pen: g0(y),
			penWidth: n * 1.8,
			length: _0(y),
			color: a,
			under: !0,
			alpha: .42
		};
	}) : e.type === "underline" || e.type === "strike" ? t.map((t, n) => {
		let o = t.bottom - t.top, c = (i() - .5) * 3, l = (i() - .5) * (e.type === "strike" ? 4 : 2.4), u = b0(i, .5), d = t.left - 2 - i() * 3, f = t.right + 2 + i() * 4, p = e.type === "strike" ? t.top + o * .56 : t.bottom + Math.max(1, o * .04);
		return S0(x0(Math.max(8, Math.round((f - d) / 6)), (e) => [d + (f - d) * e, p + Math.sin(e * Math.PI) * c + l * (e - .5) + u(e)]), s, `${r}-${n}`, a);
	}) : t.map((t, n) => e.type === "circle" ? w0(t, i, s, `${r}-${n}`, a) : T0(t, i, s, `${r}-${n}`, a));
}
function w0(e, t, n, r, i) {
	let a = (e.left + e.right) / 2, o = (e.top + e.bottom) / 2, s = (e.right - e.left) / 2 + 8, c = (e.bottom - e.top) / 2 + 4, l = (t() - .5) * 6 * Math.PI / 180, u = -Math.PI * (.62 + t() * .12), d = Math.PI * 2 + .45 + t() * .2, f = .05 + t() * .04, p = b0(t, .025);
	return S0(x0(Math.max(48, Math.round((s + c) / 3)), (e) => {
		let t = u + d * e, n = 1 - f / 2 + f * e + p(e), r = Math.cos(t) * s * n, i = Math.sin(t) * c * n;
		return [a + r * Math.cos(l) - i * Math.sin(l), o + r * Math.sin(l) + i * Math.cos(l)];
	}), n, r, i);
}
function T0(e, t, n, r, i) {
	let a = [
		[e.left - 5 - t() * 2, e.top - 3 + (t() - .5) * 2],
		[e.right + 5 + t() * 2, e.top - 3 + (t() - .5) * 2],
		[e.right + 5 + (t() - .5) * 2, e.bottom + 3 + t() * 2],
		[e.left - 5 + (t() - .5) * 2, e.bottom + 3 + t() * 2]
	], o = [];
	for (let e = 0; e < 4; e++) {
		let n = a[e], r = a[(e + 1) % 4], i = (t() - .5) * 3, s = Math.hypot(r[0] - n[0], r[1] - n[1]), c = -(r[1] - n[1]) / s, l = (r[0] - n[0]) / s, u = Math.max(6, Math.round(s / 8));
		for (let t = e === 0 ? 0 : 1; t <= u; t++) {
			let e = t / u, a = Math.sin(e * Math.PI) * i;
			o.push([n[0] + (r[0] - n[0]) * e + c * a, n[1] + (r[1] - n[1]) * e + l * a]);
		}
	}
	let s = a[0], c = a[1], l = 14 / Math.hypot(c[0] - s[0], c[1] - s[1]);
	return o.push([s[0] + (c[0] - s[0]) * l, s[1] + (c[1] - s[1]) * l + 1.5]), S0(o, n, r, i);
}
var E0 = (0, D.createContext)(null);
function D0({ children: e, type: t = "highlight", color: n, strokeWidth: r, className: i }) {
	let a = (0, D.useContext)(E0), o = (0, D.useRef)(null), s = (0, D.useId)();
	return (0, D.useLayoutEffect)(() => {
		if (a && o.current) return a.add(s, {
			el: o.current,
			type: t,
			color: n,
			strokeWidth: r
		});
	}, [
		a,
		s,
		t,
		n,
		r
	]), /* @__PURE__ */ (0, q.jsx)(t === "highlight" ? "mark" : t === "strike" ? "s" : "span", {
		className: $("bg-transparent text-inherit no-underline", (t === "circle" || t === "box") && "whitespace-nowrap", i),
		"data-mark": t,
		ref: o,
		children: e
	});
}
function O0({ children: e, show: t, gap: n = 140, onDrawn: r, as: i = "div", className: a }) {
	let o = (0, D.useRef)(null), s = (0, D.useRef)(/* @__PURE__ */ new Map()), [c, l] = (0, D.useState)([]), [u, d] = (0, D.useState)(!1), [f, p] = (0, D.useState)(!1), [m, h] = (0, D.useState)(!1), g = (0, D.useRef)(() => void 0), _ = (0, D.useRef)(r);
	_.current = r;
	let v = (0, D.useId)().replace(/:/g, ""), y = t ?? u;
	g.current = (0, D.useCallback)(() => {
		let e = o.current;
		if (!e) return;
		let t = e.getBoundingClientRect(), r = Array.from(e.querySelectorAll("[data-mark]")), i = [...s.current.values()].sort((e, t) => r.indexOf(e.el) - r.indexOf(t.el)), a = [], c = 0;
		i.forEach((e, r) => {
			let i = Array.from(e.el.getClientRects()).filter((e) => e.width > 1).map((e) => ({
				left: e.left - t.left,
				top: e.top - t.top,
				right: e.right - t.left,
				bottom: e.bottom - t.top
			}));
			if (i.length === 0) return;
			let o = m0(`${e.el.textContent ?? ""}${r}`), s = e.type === "highlight" ? s0 : o0, l = C0(e, i, o, r);
			l.forEach((e, t) => {
				let n = Math.min(l0, Math.max(c0, e.length / s));
				a.push({
					...e,
					delay: c,
					duration: n
				}), c += n + (t < l.length - 1 ? u0 : 0);
			}), c += n;
		}), l(a);
	}, [n]);
	let b = (0, D.useRef)({ add: (e, t) => (s.current.set(e, t), g.current(), () => {
		s.current.delete(e), g.current();
	}) });
	(0, D.useEffect)(() => {
		let e = o.current;
		if (!e) return;
		let t = window.matchMedia("(prefers-reduced-motion: reduce)");
		h(t.matches);
		let n = new ResizeObserver(() => g.current());
		n.observe(e), document.fonts?.ready.then(() => g.current());
		let r = new IntersectionObserver(([e]) => {
			e.isIntersecting && (d(!0), r.disconnect());
		}, { threshold: .6 });
		return r.observe(e), () => {
			n.disconnect(), r.disconnect();
		};
	}, []), (0, D.useEffect)(() => {
		if (!y) {
			p(!1);
			return;
		}
		let e = 0, t = requestAnimationFrame(() => {
			e = requestAnimationFrame(() => p(!0));
		});
		return () => {
			cancelAnimationFrame(t), cancelAnimationFrame(e);
		};
	}, [y]);
	let x = (0, D.useRef)(0);
	x.current = c.reduce((e, t) => Math.max(e, t.delay + t.duration), 0);
	let S = c.length > 0;
	(0, D.useEffect)(() => {
		if (!(f && S)) return;
		let e = window.setTimeout(() => _.current?.(), m ? 0 : x.current);
		return () => window.clearTimeout(e);
	}, [
		f,
		S,
		m
	]);
	let C = (e) => /* @__PURE__ */ (0, q.jsx)("svg", {
		"aria-hidden": "true",
		className: $("pointer-events-none absolute top-0 left-0 overflow-visible", e ? "-z-10" : "z-10"),
		height: "1",
		width: "1",
		children: c.filter((t) => t.under === e).map((t) => {
			let n = `${v}-${t.key}`;
			return /* @__PURE__ */ (0, q.jsxs)("g", { children: [/* @__PURE__ */ (0, q.jsx)("mask", {
				height: f0,
				id: n,
				maskUnits: "userSpaceOnUse",
				width: f0,
				x: -1e4,
				y: -1e4,
				children: /* @__PURE__ */ (0, q.jsx)("path", {
					d: t.pen,
					fill: "none",
					stroke: "white",
					strokeDasharray: t.length + 1,
					strokeDashoffset: f ? 0 : t.length + 1,
					strokeLinecap: e ? "butt" : "round",
					strokeLinejoin: "round",
					strokeWidth: t.penWidth,
					style: { transition: f && !m ? `stroke-dashoffset ${t.duration}ms ${d0} ${t.delay}ms` : "none" }
				})
			}), /* @__PURE__ */ (0, q.jsx)("path", {
				d: t.shape,
				fill: t.color,
				fillOpacity: t.alpha,
				mask: `url(#${n})`
			})] }, t.key);
		})
	});
	return /* @__PURE__ */ (0, q.jsx)(E0.Provider, {
		value: b.current,
		children: /* @__PURE__ */ (0, q.jsxs)(i, {
			className: $("relative isolate", a),
			ref: o,
			children: [
				C(!0),
				e,
				C(!1)
			]
		})
	});
}
// vendor/morph-popover.tsx
var k0 = {
	type: "spring",
	duration: .42,
	bounce: .14
}, A0 = {
	duration: .2,
	ease: [
		.23,
		1,
		.32,
		1
	]
}, j0 = 1600, M0 = () => new Promise((e) => {
	window.setTimeout(e, 700);
}), N0 = 36;
function P0() {
	return /* @__PURE__ */ (0, q.jsx)("svg", {
		"aria-hidden": "true",
		className: "size-4",
		fill: "none",
		viewBox: "0 0 16 16",
		children: /* @__PURE__ */ (0, q.jsx)("path", {
			d: "M2.75 4.25a1.5 1.5 0 0 1 1.5-1.5h7.5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H7l-2.75 2.5v-2.5a1.5 1.5 0 0 1-1.5-1.5v-5Z",
			stroke: "currentColor",
			strokeLinejoin: "round",
			strokeWidth: "1.4"
		})
	});
}
function F0() {
	return /* @__PURE__ */ (0, q.jsxs)("svg", {
		"aria-hidden": "true",
		className: "size-3.5 animate-spin motion-reduce:animate-none",
		fill: "none",
		viewBox: "0 0 16 16",
		children: [/* @__PURE__ */ (0, q.jsx)("circle", {
			cx: "8",
			cy: "8",
			r: "6",
			stroke: "currentColor",
			strokeOpacity: "0.25",
			strokeWidth: "2"
		}), /* @__PURE__ */ (0, q.jsx)("path", {
			d: "M14 8a6 6 0 0 0-6-6",
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeWidth: "2"
		})]
	});
}
function I0({ label: e = "Feedback", icon: t = /* @__PURE__ */ (0, q.jsx)(P0, {}), placeholder: n = "What would make this better?", sentLabel: r = "Thanks!", onSubmit: i = M0, align: a = "start", width: o = 340, className: s, inline: c = !1 }) {
	let l = (0, D.useId)(), [u, d] = (0, D.useState)("idle"), [f, p] = (0, D.useState)(""), [m, h] = (0, D.useState)(""), [g, _] = (0, D.useState)(null), v = (0, D.useRef)(null), y = (0, D.useRef)(null), b = (0, D.useRef)(null), x = (0, D.useRef)(null), S = (0, D.useRef)(!1), C = u === "open" || u === "sending";
	(0, D.useLayoutEffect)(() => {
		let e = () => _({
			idle: b.current?.offsetWidth ?? 120,
			sent: x.current?.offsetWidth ?? 100
		});
		e();
		let t = new ResizeObserver(e);
		return b.current && t.observe(b.current), x.current && t.observe(x.current), () => t.disconnect();
	}, []), (0, D.useEffect)(() => {
		u === "open" ? (y.current?.focus({ preventScroll: !0 }), S.current = !0) : u === "idle" && S.current && (S.current = !1, v.current?.querySelector("button[aria-haspopup]")?.focus({ preventScroll: !0 }));
	}, [u]), (0, D.useEffect)(() => {
		if (u !== "sent") return;
		let e = window.setTimeout(() => d("idle"), j0);
		return () => window.clearTimeout(e);
	}, [u]), (0, D.useEffect)(() => {
		if (u !== "open") return;
		let e = (e) => {
			v.current?.contains(e.target) || d("idle");
		};
		return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
	}, [u]);
	let w = (0, D.useCallback)(async (e) => {
		e?.preventDefault();
		let t = f.trim();
		if (t && u === "open") {
			h(""), d("sending");
			try {
				await i(t), p(""), d("sent");
			} catch (e) {
				h(e instanceof Error ? e.message : "تعذّر إرسال السبب."), d("open");
			}
		}
	}, [
		i,
		u,
		f
	]), T = (0, D.useCallback)((e) => {
		e.key === "Escape" && u === "open" && (e.stopPropagation(), d("idle")), e.key === "Enter" && (e.metaKey || e.ctrlKey) && (e.preventDefault(), w());
	}, [u, w]), E;
	return E = C ? {
		width: c ? "100%" : o,
		height: "auto"
	} : u === "sent" ? {
		width: g?.sent ?? "auto",
		height: N0
	} : {
		width: g?.idle ?? "auto",
		height: N0
	}, /* @__PURE__ */ (0, q.jsx)(Tf, {
		reducedMotion: "user",
		children: /* @__PURE__ */ (0, q.jsx)(vf, {
			id: l,
			children: /* @__PURE__ */ (0, q.jsxs)("div", {
				className: $("relative inline-block align-top", s),
				ref: v,
				"data-expanded": C || void 0,
				style: { height: c && C ? "auto" : N0 },
				children: [
					/* @__PURE__ */ (0, q.jsxs)("span", {
						"aria-hidden": "true",
						className: "pointer-events-none invisible absolute flex items-center gap-2 whitespace-nowrap px-3.5 font-medium text-sm",
						ref: b,
						children: [/* @__PURE__ */ (0, q.jsx)("span", { className: "size-4" }), e]
					}),
					/* @__PURE__ */ (0, q.jsxs)("span", {
						"aria-hidden": "true",
						className: "pointer-events-none invisible absolute flex items-center gap-2 whitespace-nowrap px-3.5 font-medium text-sm",
						ref: x,
						children: [/* @__PURE__ */ (0, q.jsx)("span", { className: "size-4" }), r]
					}),
					/* @__PURE__ */ (0, q.jsx)("span", {
						"aria-hidden": "true",
						className: "invisible block",
						style: { width: g?.idle ?? 120 }
					}),
					/* @__PURE__ */ (0, q.jsx)(Y.div, {
						animate: {
							...E,
							borderRadius: C ? 16 : N0 / 2
						},
						className: $("top-0 z-20 overflow-hidden border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100", c && C ? "relative" : $("absolute", a === "start" ? "start-0" : "end-0"), C ? "shadow-xl shadow-zinc-950/10 dark:shadow-black/40" : "shadow-sm shadow-zinc-950/5", u === "idle" && "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-zinc-400 has-[:focus-visible]:ring-offset-2 dark:has-[:focus-visible]:ring-offset-zinc-950"),
						initial: !1,
						onKeyDown: T,
						transition: k0,
						children: /* @__PURE__ */ (0, q.jsxs)(ff, {
							initial: !1,
							mode: "popLayout",
							children: [
								u === "idle" ? /* @__PURE__ */ (0, q.jsxs)(Y.button, {
									animate: { opacity: 1 },
									"aria-expanded": !1,
									"aria-haspopup": "dialog",
									className: "flex h-[34px] items-center gap-2 whitespace-nowrap px-3.5 font-medium text-sm transition-colors duration-150 hover:bg-zinc-50 focus-visible:outline-none active:bg-zinc-100 dark:active:bg-zinc-700 dark:hover:bg-zinc-800",
									exit: {
										opacity: 0,
										transition: { duration: .1 }
									},
									initial: { opacity: 0 },
									onClick: () => d("open"),
									transition: A0,
									type: "button",
									children: [/* @__PURE__ */ (0, q.jsx)(Y.span, {
										className: "text-zinc-500 dark:text-zinc-400",
										layoutId: "icon",
										children: t
									}), /* @__PURE__ */ (0, q.jsx)(Y.span, {
										layoutId: "label",
										children: e
									})]
								}, "idle") : null,
								C ? /* @__PURE__ */ (0, q.jsxs)(Y.form, {
									animate: { opacity: 1 },
									"aria-label": e,
									"aria-busy": u === "sending" || void 0,
									className: "flex flex-col",
									exit: {
										opacity: 0,
										transition: { duration: .1 }
									},
									initial: { opacity: 0 },
									onSubmit: w,
									style: { width: c ? "100%" : o - 2 },
									transition: A0,
									children: [/* @__PURE__ */ (0, q.jsxs)("div", {
										className: "flex items-center gap-2 px-3.5 pt-2.5 font-medium text-sm",
										children: [/* @__PURE__ */ (0, q.jsx)(Y.span, {
											className: "text-zinc-500 dark:text-zinc-400",
											layoutId: "icon",
											children: t
										}), /* @__PURE__ */ (0, q.jsx)(Y.span, {
											layoutId: "label",
											children: e
										})]
									}), /* @__PURE__ */ (0, q.jsxs)(Y.div, {
										animate: {
											opacity: 1,
											y: 0,
											filter: "blur(0px)"
										},
										className: "flex flex-col",
										initial: {
											opacity: 0,
											y: 4,
											filter: "blur(4px)"
										},
										transition: {
											...A0,
											delay: .08
										},
										children: [
											/* @__PURE__ */ (0, q.jsx)("label", {
												className: "sr-only",
												htmlFor: `${l}-text`,
												children: n
											}),
											/* @__PURE__ */ (0, q.jsx)("textarea", {
												className: "h-28 w-full resize-none bg-transparent px-3.5 pt-2 text-sm text-zinc-900 leading-relaxed outline-none placeholder:text-zinc-400 disabled:opacity-60 dark:text-zinc-100 dark:placeholder:text-zinc-500",
												disabled: u === "sending",
												id: `${l}-text`,
												onChange: (e) => p(e.target.value),
												placeholder: n,
												ref: y,
												value: f
											}),
											/* @__PURE__ */ (0, q.jsx)("p", {
												className: "morph-receipt-note",
												children: "سبب الرفض يوصل للطالب."
											}),
											m && /* @__PURE__ */ (0, q.jsx)("p", {
												className: "morph-receipt-error",
												role: "alert",
												children: m
											}),
											/* @__PURE__ */ (0, q.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2 border-zinc-100 border-t bg-zinc-50/70 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/40",
												children: [/* @__PURE__ */ (0, q.jsx)("button", {
													type: "button",
													className: "morph-cancel",
													disabled: u === "sending",
													onClick: () => d("idle"),
													children: "إلغاء"
												}), /* @__PURE__ */ (0, q.jsxs)("button", {
													className: "flex h-7 items-center gap-1.5 rounded-lg bg-zinc-900 px-3 font-medium text-white text-xs transition-colors duration-150 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300 dark:bg-white dark:text-zinc-900 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-400 dark:hover:bg-zinc-200",
													disabled: !f.trim() || u === "sending",
													type: "submit",
													children: [u === "sending" ? /* @__PURE__ */ (0, q.jsx)(F0, {}) : null, u === "sending" ? "دا نرسل…" : "أرسل سبب الرفض"]
												})]
											})
										]
									})]
								}, "open") : null,
								u === "sent" ? /* @__PURE__ */ (0, q.jsxs)(Y.div, {
									animate: {
										opacity: 1,
										filter: "blur(0px)"
									},
									className: "flex h-[34px] items-center gap-2 whitespace-nowrap px-3.5 font-medium text-sm",
									exit: {
										opacity: 0,
										transition: { duration: .1 }
									},
									initial: {
										opacity: 0,
										filter: "blur(4px)"
									},
									role: "status",
									transition: {
										...A0,
										delay: .1
									},
									children: [/* @__PURE__ */ (0, q.jsxs)("svg", {
										"aria-hidden": "true",
										className: "size-4 text-emerald-500",
										fill: "none",
										viewBox: "0 0 16 16",
										children: [/* @__PURE__ */ (0, q.jsx)("circle", {
											cx: "8",
											cy: "8",
											fill: "currentColor",
											opacity: "0.15",
											r: "8"
										}), /* @__PURE__ */ (0, q.jsx)(Y.path, {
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
												delay: .2
											}
										})]
									}), r]
								}, "sent") : null
							]
						})
					})
				]
			})
		})
	});
}
// vendor/notification-stack.tsx
var L0 = 10, R0 = 2, z0 = 8, B0 = 76, V0 = 100, H0 = .11, U0 = 6, W0 = 2 * Math.sqrt(520), G0 = 1400, K0 = 4200, q0 = 80, J0 = 200, Y0 = "cubic-bezier(0.23, 1, 0.32, 1)", X0 = (e) => Math.max(1 - Math.abs(e) / 240, .3);
function Z0(e) {
	let t = e.at(-1);
	if (!t) return 0;
	let n = t;
	for (let r = e.length - 1; r >= 0; r--) {
		let i = e[r];
		if (t.t - i.t > q0) break;
		n = i;
	}
	let r = t.t - n.t;
	return r > 0 ? (t.x - n.x) / r : 0;
}
function Q0(e, t) {
	return Math.abs(e) < V0 && !(Math.abs(t) > H0 && Math.sign(t) === Math.sign(e)) ? 0 : (e === 0 ? t : e) > 0 ? 1 : -1;
}
var $0 = () => typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function ev({ notifications: e, onDismiss: t, className: n }) {
	let [r, i] = (0, D.useState)(e), [a, o] = (0, D.useState)({}), [s, c] = (0, D.useState)(!1), [l, u] = (0, D.useState)(!1), [d, f] = (0, D.useState)(!1), [p, m] = (0, D.useState)(() => /* @__PURE__ */ new Set()), h = (0, D.useRef)(null), g = (0, D.useRef)(/* @__PURE__ */ new Map()), _ = (0, D.useRef)(null), v = (0, D.useRef)(!1), y = (0, D.useRef)([]), b = (0, D.useRef)(/* @__PURE__ */ new Map()), x = (0, D.useRef)(/* @__PURE__ */ new Map()), S = (0, D.useRef)(/* @__PURE__ */ new Map()), C = (0, D.useRef)(/* @__PURE__ */ new Set()), w = (0, D.useRef)(null);
	(0, D.useEffect)(() => {
		let e = y.current, t = S.current;
		return () => {
			for (let t of e) window.clearTimeout(t);
			for (let e of t.values()) cancelAnimationFrame(e);
			w.current?.();
		};
	}, []), (0, D.useLayoutEffect)(() => {
		let e = h.current;
		if (!e) return;
		let t = (e) => {
			o((t) => {
				let n = t;
				for (let { id: r, height: i } of e) r && i && t[r] !== i && (n = n === t ? { ...t } : n, n[r] = i);
				return n;
			});
		}, n = Array.from(e.children);
		t(n.map((e) => ({
			id: e.dataset.id,
			height: e.offsetHeight
		})));
		let r = new ResizeObserver((e) => {
			t(e.map((e) => ({
				id: e.target.dataset.id,
				height: Math.round(e.borderBoxSize[0]?.blockSize ?? 0)
			})));
		});
		for (let e of n) r.observe(e);
		return () => r.disconnect();
	}, []);
	let T = (s || l || d) && r.length > 1, E = (e) => a[e] ?? B0, O = r.filter((e) => !p.has(e.id)), k = O[0] ? E(O[0].id) : 0, A = T ? O.reduce((e, t) => e + E(t.id), 0) + Math.max(O.length - 1, 0) * z0 : k + Math.min(O.length - 1, R0) * L0, j = [], M = 0;
	for (let e of O) j.push(M), M += E(e.id) + z0;
	let N = (e) => {
		let t = S.current.get(e);
		t !== void 0 && (cancelAnimationFrame(t), S.current.delete(e));
	}, ee = (e, t) => {
		x.current.set(e, t);
		let n = g.current.get(e);
		n && (n.style.transition = "none", n.style.transform = t === 0 ? "" : `translateX(${t}px)`, n.style.opacity = t === 0 ? "" : `${X0(t)}`);
	}, P = (e, t, n) => {
		N(e);
		let r = performance.now(), i = (a) => {
			let o = Math.min((a - r) / 1e3, 1 / 30);
			r = a, t(o) ? (S.current.delete(e), n?.()) : S.current.set(e, requestAnimationFrame(i));
		};
		S.current.set(e, requestAnimationFrame(i));
	}, F = (e, t) => {
		let n = x.current.get(e) ?? 0, r = t * 1e3;
		$0() ? ee(e, 0) : P(e, (t) => {
			let i = -520 * n - W0 * r;
			return r += i * t, n += r * t, Math.abs(n) < .5 && Math.abs(r) < 10 ? (ee(e, 0), !0) : (ee(e, n), !1);
		});
	}, te = (e) => {
		i((t) => t.filter((t) => t.id !== e)), b.current.delete(e), x.current.delete(e), m((t) => {
			let n = new Set(t);
			return n.delete(e), n;
		}), t?.(e);
	}, ne = (e, t, n = 0) => {
		if (C.current.has(e)) return;
		C.current.add(e), m((t) => new Set(t).add(e));
		let r = g.current.get(e);
		if (r?.contains(document.activeElement)) {
			let t = O.findIndex((t) => t.id === e), n = O[t + 1] ?? O[t - 1];
			(n ? g.current.get(n.id)?.querySelector("article") : h.current)?.focus();
		}
		if (!r || $0()) {
			N(e), r && (r.style.transition = `opacity ${J0}ms ${Y0}`, r.style.opacity = "0");
			let t = window.setTimeout(() => te(e), J0);
			y.current.push(t);
			return;
		}
		let i = r.offsetWidth * 1.1, a = x.current.get(e) ?? 0, o = Math.max(Math.abs(n) * 1e3, G0);
		P(e, (n) => {
			o += K0 * n, a += t * o * n;
			let s = Math.abs(a) >= i;
			return ee(e, s ? t * i : a), r.style.opacity = `${Math.max(1 - Math.abs(a) / i, 0)}`, s;
		}, () => te(e));
	}, re = (e, t, n) => {
		if (_.current || p.has(n) || !T && t > 0 || (v.current = !1, e.pointerType === "mouse" && e.button !== 0) || e.target.closest("button")) return;
		N(n);
		let { pointerId: r } = e, i = (e) => {
			e.pointerId === r && (w.current?.(), _.current?.pointerId === r && (_.current = null, x.current.get(n) && F(n, 0)));
		};
		w.current?.(), window.addEventListener("pointerup", i), window.addEventListener("pointercancel", i), w.current = () => {
			window.removeEventListener("pointerup", i), window.removeEventListener("pointercancel", i), w.current = null;
		}, _.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			originX: x.current.get(n) ?? 0,
			dx: 0,
			axis: null,
			samples: []
		};
	}, I = (e, t) => {
		let n = _.current;
		if (!n || n.pointerId !== e.pointerId) return;
		let r = e.clientX - n.startX, i = e.clientY - n.startY;
		if (n.axis === null) {
			if (Math.abs(r) < U0 && Math.abs(i) < U0) return;
			n.axis = Math.abs(r) > Math.abs(i) ? "x" : "y", n.axis === "x" && e.currentTarget.setPointerCapture(e.pointerId);
		}
		n.axis === "x" && (n.dx = n.originX + r, n.samples.push({
			t: e.timeStamp,
			x: n.dx
		}), n.samples.length > 12 && n.samples.shift(), ee(t, n.dx));
	}, ie = (e, t) => {
		let n = _.current;
		if (!n || n.pointerId !== e.pointerId) return;
		if (_.current = null, n.axis !== "x") {
			x.current.get(t) && F(t, 0);
			return;
		}
		v.current = !0;
		let r = Z0(n.samples), i = Q0(n.dx, r);
		i === 0 ? F(t, r) : ne(t, i, Math.sign(r) === i ? r : 0);
	}, ae = (e, t) => {
		if (e.key === "Delete" || e.key === "Backspace") {
			if (e.preventDefault(), e.repeat) return;
			ne(t, 1);
		}
	};
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: $("w-full max-w-sm", n),
		onBlur: (e) => {
			e.currentTarget.contains(e.relatedTarget) || u(!1);
		},
		onFocus: () => u(!0),
		onPointerEnter: (e) => {
			e.pointerType === "mouse" && c(!0);
		},
		onPointerLeave: (e) => {
			e.pointerType === "mouse" && c(!1);
		},
		children: [
			/* @__PURE__ */ (0, q.jsxs)("div", {
				className: "mb-3 flex h-7 items-center justify-between px-1",
				children: [/* @__PURE__ */ (0, q.jsxs)("p", {
					className: "font-medium text-sm text-zinc-900 dark:text-zinc-100",
					children: ["آخر المتابعات", /* @__PURE__ */ (0, q.jsx)("span", {
						className: "ms-2 text-zinc-500 tabular-nums dark:text-zinc-400",
						children: O.length
					})]
				}), O.length > 1 && /* @__PURE__ */ (0, q.jsx)("button", {
					"aria-expanded": T,
					className: "rounded-md px-2 py-1 text-sm text-zinc-500 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100",
					onClick: () => f((e) => !e),
					type: "button",
					children: T ? "عرض أقل" : "عرض الكل"
				})]
			}),
			/* @__PURE__ */ (0, q.jsx)("ol", {
				"aria-label": "آخر المتابعات",
				className: "relative outline-none transition-[height] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
				ref: h,
				style: { height: A },
				tabIndex: -1,
				children: r.map((e) => {
					let t = O.findIndex((t) => t.id === e.id), n = t === -1, i = Math.max(t, 0), a = !(T || i <= R0), o = T || n ? 1 : 1 - i * .05, s = T ? j[i] : k + i * L0 - E(e.id) * o, c = n ? b.current.get(e.id) ?? 0 : s;
					return n || b.current.set(e.id, s), /* @__PURE__ */ (0, q.jsx)("li", {
						className: "absolute inset-x-0 top-0 origin-top transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity",
						"data-id": e.id,
						style: {
							transform: `translateY(${c}px) scale(${o})`,
							opacity: +!a,
							zIndex: r.length - i,
							pointerEvents: a ? "none" : void 0
						},
						children: /* @__PURE__ */ (0, q.jsx)("div", {
							className: "touch-pan-y",
							onLostPointerCapture: (t) => {
								t.target === t.currentTarget && ie(t, e.id);
							},
							onPointerCancel: (t) => ie(t, e.id),
							onPointerDown: (t) => re(t, i, e.id),
							onPointerMove: (t) => I(t, e.id),
							onPointerUp: (t) => ie(t, e.id),
							ref: (t) => {
								t ? g.current.set(e.id, t) : g.current.delete(e.id);
							},
							children: /* @__PURE__ */ (0, q.jsx)("article", {
								"aria-label": `${e.app}: ${e.title}. ${e.body}`,
								className: $("group/card relative flex select-none gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-sm outline-none dark:border-zinc-800 dark:bg-zinc-900", "focus-visible:ring-2 focus-visible:ring-zinc-400", !T && i === 0 && O.length > 1 && "cursor-pointer"),
								onClick: () => {
									v.current ? v.current = !1 : T || f(!0);
								},
								onKeyDown: (t) => ae(t, e.id),
								tabIndex: a ? -1 : 0,
								children: /* @__PURE__ */ (0, q.jsx)(tv, {
									item: e,
									muted: !T && i > 0,
									onDismiss: () => ne(e.id, 1),
									tabbable: !a
								})
							})
						})
					}, e.id);
				})
			}),
			O.length === 0 && /* @__PURE__ */ (0, q.jsx)("p", {
				className: "py-6 text-center text-sm text-zinc-500 dark:text-zinc-400",
				children: "ماكو بطاقات متابعة معروضة."
			})
		]
	});
}
function tv({ item: e, muted: t, tabbable: n, onDismiss: r }) {
	return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsxs)("div", {
		className: $("flex min-w-0 flex-1 gap-3 transition-opacity duration-200", t && "opacity-0"),
		children: [/* @__PURE__ */ (0, q.jsx)("div", {
			className: "shrink-0",
			children: e.icon
		}), /* @__PURE__ */ (0, q.jsxs)("div", {
			className: "min-w-0 flex-1",
			children: [
				/* @__PURE__ */ (0, q.jsxs)("div", {
					className: "flex items-baseline justify-between gap-2",
					children: [/* @__PURE__ */ (0, q.jsx)("p", {
						className: "truncate font-medium text-sm text-zinc-900 dark:text-zinc-100",
						children: e.title
					}), /* @__PURE__ */ (0, q.jsx)("span", {
						className: "shrink-0 text-xs text-zinc-400 tabular-nums",
						children: e.time
					})]
				}),
				/* @__PURE__ */ (0, q.jsx)("p", {
					className: "line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400",
					children: e.body
				}),
				e.href && !t && /* @__PURE__ */ (0, q.jsx)("a", {
					className: "followup-preview-link",
					href: e.href,
					tabIndex: n ? 0 : -1,
					children: "شوف المتابعة"
				})
			]
		})]
	}), /* @__PURE__ */ (0, q.jsx)("button", {
		"aria-label": `أخفِ بطاقة ${e.title}`,
		className: $("absolute -top-2 -left-2 flex size-6 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 opacity-0 transition-opacity duration-150 hover:text-zinc-900 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 group-hover/card:opacity-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100", t && "hidden"),
		onClick: (e) => {
			e.stopPropagation(), r();
		},
		tabIndex: n ? 0 : -1,
		type: "button",
		children: /* @__PURE__ */ (0, q.jsx)(He, { className: "size-3" })
	})] });
}
// research-review.tsx
var nv = ["image/*"];
function rv(e, t, n) {
	if (!n) return;
	t(e.querySelector("#researcher-qr-upload"))?.render(/* @__PURE__ */ (0, q.jsx)(q1, {
		className: "researcher-qr-upload",
		acceptedFileTypes: nv,
		maxFileSize: 1e400,
		maxFiles: 1,
		multiple: !1,
		allowCancel: !1,
		onUpload: n.uploadQr
	}));
	for (let r of e.querySelectorAll("[data-reject-receipt]")) {
		let e = r.dataset.rejectReceipt ?? "";
		t(r)?.render(/* @__PURE__ */ (0, q.jsx)(I0, {
			inline: !0,
			className: "receipt-rejection",
			label: "ارفض الوصل",
			placeholder: "اكتب سبب رفض الوصل",
			sentLabel: "انرفض الوصل",
			icon: /* @__PURE__ */ (0, q.jsx)(Ee, {
				size: 14,
				"aria-hidden": "true"
			}),
			onSubmit: (t) => n.rejectReceipt(e, t)
		}));
	}
	for (let r of e.querySelectorAll("[data-resolve-followup]")) {
		let e = r.dataset.resolveFollowup ?? "";
		t(r)?.render(/* @__PURE__ */ (0, q.jsx)(i0, {
			className: "researcher-followup-hold",
			variant: "green",
			holdDuration: 850,
			resetAfter: 1200,
			holdingLabel: "استمر بالضغط",
			completeLabel: "دا نغلق المتابعة…",
			onHoldComplete: () => n.resolveFollowup(e),
			onClick: (t) => {
				t.detail === 0 && window.confirm("تريد تسكّر هالمتابعة؟") && n.resolveFollowup(e);
			},
			children: "اضغط مطوّلًا للإغلاق"
		}));
	}
	let r = e.querySelector("#researcher-followup-previews");
	r && t(r)?.render(/* @__PURE__ */ (0, q.jsx)(ev, {
		className: "researcher-followup-stack",
		notifications: n.followups.map((e) => ({
			id: e.id,
			app: e.category,
			title: e.title,
			body: [e.category, e.orderCode].filter(Boolean).join(" · "),
			time: e.time,
			icon: /* @__PURE__ */ (0, q.jsx)(Se, {
				className: "followup-preview-icon",
				size: 18,
				"aria-hidden": "true"
			}),
			href: `#followup-${encodeURIComponent(e.id)}`
		})),
		onDismiss: n.hideFollowupPreview
	}));
	let i = e.querySelector("[data-payout-minimum]");
	i && t(i)?.render(/* @__PURE__ */ (0, q.jsx)(O0, {
		as: "span",
		className: "payout-minimum-marker",
		children: /* @__PURE__ */ (0, q.jsx)(D0, {
			type: "highlight",
			color: "var(--amber-tint)",
			children: /* @__PURE__ */ (0, q.jsx)("bdi", { children: i.dataset.payoutMinimum })
		})
	}));
}
// workspace-widgets.tsx
var iv = {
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
}, av = {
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
}, ov = {
	orders: fe,
	search: Me,
	trash: Ie,
	payments: Ee,
	followups: Se
};
function sv({ initialTheme: e, changeTheme: t }) {
	let [n, r] = (0, D.useState)(e);
	return /* @__PURE__ */ (0, q.jsx)(P_, {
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
function cv({ status: e, refresh: t, restoreFocus: n }) {
	return (0, D.useEffect)(() => {
		n && document.getElementById("refresh-data-btn")?.focus({ preventScroll: !0 });
	}, [n]), /* @__PURE__ */ (0, q.jsx)(e_, {
		id: "refresh-data-btn",
		className: "btn btn-outline researcher-refresh",
		status: e,
		onClick: t,
		icon: /* @__PURE__ */ (0, q.jsx)(Oe, {
			size: 14,
			"aria-hidden": "true"
		}),
		pendingLabel: "دا نحدّث البيانات…",
		successLabel: "تحدّثت البيانات.",
		errorLabel: "تعذّر التحديث، جرّب مجددًا",
		children: "حدّث البيانات"
	});
}
function lv(e, t) {
	let n = [];
	function r(e) {
		if (!e) return;
		let t = (0, Sm.createRoot)(e);
		return n.push(t), t;
	}
	r(e.querySelector("#researcher-theme"))?.render(/* @__PURE__ */ (0, q.jsx)(sv, {
		initialTheme: t.theme,
		changeTheme: t.changeTheme
	}));
	let i = r(e.querySelector("#researcher-refresh")), a = e.querySelector("#researcher-sync"), o = r(a), { updateUpload: s } = C1(e, r, t.actions);
	rv(e, r, t.review);
	for (let t of e.querySelectorAll("[data-researcher-empty]")) {
		let e = t.dataset.researcherEmpty;
		r(t)?.render(/* @__PURE__ */ (0, q.jsx)(a_, {
			className: "researcher-empty",
			icon: ov[e],
			title: t.dataset.emptyTitle,
			description: t.dataset.emptyDescription
		}));
	}
	if (t.counts) {
		let { all: n, completed: i, inProgress: a, awaitingPayment: o } = t.counts;
		r(e.querySelector("#researcher-activity"))?.render(/* @__PURE__ */ (0, q.jsx)(Lg, {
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
			t.refresh && i?.render(/* @__PURE__ */ (0, q.jsx)(cv, {
				status: n,
				refresh: t.refresh,
				restoreFocus: r
			}));
			let s = av[n], c = s ? [s, iv[e]] : [iv[e]];
			a && (a.dataset.connection = e), o?.render(/* @__PURE__ */ (0, q.jsx)(h_, {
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
function uv(e, t) {
	let n = [
		{
			id: "orders",
			label: "كل الطلبات",
			icon: /* @__PURE__ */ (0, q.jsx)(fe, {}),
			run: () => t.showFolder("all")
		},
		{
			id: "payments",
			label: "الدفع والباركود",
			icon: /* @__PURE__ */ (0, q.jsx)(Ee, {}),
			run: () => t.navigate("payments")
		},
		{
			id: "partners",
			label: "الدعوات والسحب",
			icon: /* @__PURE__ */ (0, q.jsx)(Be, {}),
			run: () => t.navigate("partners")
		},
		{
			id: "followups",
			label: "التعديلات والمتابعة",
			icon: /* @__PURE__ */ (0, q.jsx)(Se, {}),
			run: () => t.navigate("followups")
		},
		{
			id: "trash",
			label: "المحذوفات",
			icon: /* @__PURE__ */ (0, q.jsx)(Ie, {}),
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
		icon: /* @__PURE__ */ (0, q.jsx)(me, {}),
		group: "طلبات البحث",
		keywords: [
			e.student_names,
			e.university,
			e.whatsapp_phone,
			e.referral_code_used
		].flat().filter((e) => typeof e == "string" && e.length > 0),
		searchOnly: !0
	}))], a = (0, Sm.createRoot)(e);
	return a.render(/* @__PURE__ */ (0, q.jsx)(wg, {
		className: "bahthi-tools",
		items: i,
		label: t.trash ? "البحث في المحذوفات وأدوات الباحث" : "البحث في الطلبات وأدوات الباحث",
		placeholder: t.trash ? "دوّر بالمحذوفات…" : "دوّر على طلب أو أداة…",
		shortcut: !0,
		queryAction: () => ({
			id: "filter",
			label: t.trash ? "عرض النتائج في المحذوفات" : "عرض النتائج في جدول الطلبات",
			icon: /* @__PURE__ */ (0, q.jsx)(ge, {}),
			group: "جدول الطلبات"
		}),
		onSelect: (e, n, i) => {
			e.id === "filter" ? t.showFolder(t.trash ? "trash" : "all", i.trim()) : e.id.startsWith("order:") ? t.openOrder(e.id.slice(6)) : r.get(e.id)?.();
			let a = document.querySelector("#app-root h1");
			a && (a.tabIndex = -1, a.focus());
		}
	})), () => a.unmount();
}
export { uv as mountResearcherTools, lv as mountWorkspaceWidgets, dg as normalizeSearch };
