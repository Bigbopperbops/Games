(function() {
    const z = document.createElement("link").relList;
    if (z && z.supports && z.supports("modulepreload"))
        return;
    for (const M of document.querySelectorAll('link[rel="modulepreload"]'))
        r(M);
    new MutationObserver(M => {
        for (const D of M)
            if (D.type === "childList")
                for (const j of D.addedNodes)
                    j.tagName === "LINK" && j.rel === "modulepreload" && r(j)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function E(M) {
        const D = {};
        return M.integrity && (D.integrity = M.integrity),
        M.referrerPolicy && (D.referrerPolicy = M.referrerPolicy),
        M.crossOrigin === "use-credentials" ? D.credentials = "include" : M.crossOrigin === "anonymous" ? D.credentials = "omit" : D.credentials = "same-origin",
        D
    }
    function r(M) {
        if (M.ep)
            return;
        M.ep = !0;
        const D = E(M);
        fetch(M.href, D)
    }
}
)();
function Q2(q) {
    return q && q.__esModule && Object.prototype.hasOwnProperty.call(q, "default") ? q.default : q
}
var xl = {
    exports: {}
}
  , Wn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vo;
function L2() {
    if (vo)
        return Wn;
    vo = 1;
    var q = Symbol.for("react.transitional.element")
      , z = Symbol.for("react.fragment");
    function E(r, M, D) {
        var j = null;
        if (D !== void 0 && (j = "" + D),
        M.key !== void 0 && (j = "" + M.key),
        "key" in M) {
            D = {};
            for (var Q in M)
                Q !== "key" && (D[Q] = M[Q])
        } else
            D = M;
        return M = D.ref,
        {
            $$typeof: q,
            type: r,
            key: j,
            ref: M !== void 0 ? M : null,
            props: D
        }
    }
    return Wn.Fragment = z,
    Wn.jsx = E,
    Wn.jsxs = E,
    Wn
}
var bo;
function Z2() {
    return bo || (bo = 1,
    xl.exports = L2()),
    xl.exports
}
var p = Z2()
  , Tl = {
    exports: {}
}
  , oe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _o;
function V2() {
    if (_o)
        return oe;
    _o = 1;
    var q = Symbol.for("react.transitional.element")
      , z = Symbol.for("react.portal")
      , E = Symbol.for("react.fragment")
      , r = Symbol.for("react.strict_mode")
      , M = Symbol.for("react.profiler")
      , D = Symbol.for("react.consumer")
      , j = Symbol.for("react.context")
      , Q = Symbol.for("react.forward_ref")
      , C = Symbol.for("react.suspense")
      , b = Symbol.for("react.memo")
      , R = Symbol.for("react.lazy")
      , J = Symbol.iterator;
    function X(l) {
        return l === null || typeof l != "object" ? null : (l = J && l[J] || l["@@iterator"],
        typeof l == "function" ? l : null)
    }
    var se = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , Z = Object.assign
      , ce = {};
    function ge(l, _, A) {
        this.props = l,
        this.context = _,
        this.refs = ce,
        this.updater = A || se
    }
    ge.prototype.isReactComponent = {},
    ge.prototype.setState = function(l, _) {
        if (typeof l != "object" && typeof l != "function" && l != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, l, _, "setState")
    }
    ,
    ge.prototype.forceUpdate = function(l) {
        this.updater.enqueueForceUpdate(this, l, "forceUpdate")
    }
    ;
    function Oe() {}
    Oe.prototype = ge.prototype;
    function ie(l, _, A) {
        this.props = l,
        this.context = _,
        this.refs = ce,
        this.updater = A || se
    }
    var Y = ie.prototype = new Oe;
    Y.constructor = ie,
    Z(Y, ge.prototype),
    Y.isPureReactComponent = !0;
    var L = Array.isArray
      , H = {
        H: null,
        A: null,
        T: null,
        S: null,
        V: null
    }
      , V = Object.prototype.hasOwnProperty;
    function _e(l, _, A, N, K, me) {
        return A = me.ref,
        {
            $$typeof: q,
            type: l,
            key: _,
            ref: A !== void 0 ? A : null,
            props: me
        }
    }
    function pe(l, _) {
        return _e(l.type, _, void 0, void 0, void 0, l.props)
    }
    function xe(l) {
        return typeof l == "object" && l !== null && l.$$typeof === q
    }
    function re(l) {
        var _ = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + l.replace(/[=:]/g, function(A) {
            return _[A]
        })
    }
    var I = /\/+/g;
    function Me(l, _) {
        return typeof l == "object" && l !== null && l.key != null ? re("" + l.key) : _.toString(36)
    }
    function le() {}
    function ne(l) {
        switch (l.status) {
        case "fulfilled":
            return l.value;
        case "rejected":
            throw l.reason;
        default:
            switch (typeof l.status == "string" ? l.then(le, le) : (l.status = "pending",
            l.then(function(_) {
                l.status === "pending" && (l.status = "fulfilled",
                l.value = _)
            }, function(_) {
                l.status === "pending" && (l.status = "rejected",
                l.reason = _)
            })),
            l.status) {
            case "fulfilled":
                return l.value;
            case "rejected":
                throw l.reason
            }
        }
        throw l
    }
    function fe(l, _, A, N, K) {
        var me = typeof l;
        (me === "undefined" || me === "boolean") && (l = null);
        var $ = !1;
        if (l === null)
            $ = !0;
        else
            switch (me) {
            case "bigint":
            case "string":
            case "number":
                $ = !0;
                break;
            case "object":
                switch (l.$$typeof) {
                case q:
                case z:
                    $ = !0;
                    break;
                case R:
                    return $ = l._init,
                    fe($(l._payload), _, A, N, K)
                }
            }
        if ($)
            return K = K(l),
            $ = N === "" ? "." + Me(l, 0) : N,
            L(K) ? (A = "",
            $ != null && (A = $.replace(I, "$&/") + "/"),
            fe(K, _, A, "", function(k) {
                return k
            })) : K != null && (xe(K) && (K = pe(K, A + (K.key == null || l && l.key === K.key ? "" : ("" + K.key).replace(I, "$&/") + "/") + $)),
            _.push(K)),
            1;
        $ = 0;
        var ot = N === "" ? "." : N + ":";
        if (L(l))
            for (var F = 0; F < l.length; F++)
                N = l[F],
                me = ot + Me(N, F),
                $ += fe(N, _, A, me, K);
        else if (F = X(l),
        typeof F == "function")
            for (l = F.call(l),
            F = 0; !(N = l.next()).done; )
                N = N.value,
                me = ot + Me(N, F++),
                $ += fe(N, _, A, me, K);
        else if (me === "object") {
            if (typeof l.then == "function")
                return fe(ne(l), _, A, N, K);
            throw _ = String(l),
            Error("Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead.")
        }
        return $
    }
    function y(l, _, A) {
        if (l == null)
            return l;
        var N = []
          , K = 0;
        return fe(l, N, "", "", function(me) {
            return _.call(A, me, K++)
        }),
        N
    }
    function S(l) {
        if (l._status === -1) {
            var _ = l._result;
            _ = _(),
            _.then(function(A) {
                (l._status === 0 || l._status === -1) && (l._status = 1,
                l._result = A)
            }, function(A) {
                (l._status === 0 || l._status === -1) && (l._status = 2,
                l._result = A)
            }),
            l._status === -1 && (l._status = 0,
            l._result = _)
        }
        if (l._status === 1)
            return l._result.default;
        throw l._result
    }
    var O = typeof reportError == "function" ? reportError : function(l) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var _ = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
                error: l
            });
            if (!window.dispatchEvent(_))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", l);
            return
        }
        console.error(l)
    }
    ;
    function ue() {}
    return oe.Children = {
        map: y,
        forEach: function(l, _, A) {
            y(l, function() {
                _.apply(this, arguments)
            }, A)
        },
        count: function(l) {
            var _ = 0;
            return y(l, function() {
                _++
            }),
            _
        },
        toArray: function(l) {
            return y(l, function(_) {
                return _
            }) || []
        },
        only: function(l) {
            if (!xe(l))
                throw Error("React.Children.only expected to receive a single React element child.");
            return l
        }
    },
    oe.Component = ge,
    oe.Fragment = E,
    oe.Profiler = M,
    oe.PureComponent = ie,
    oe.StrictMode = r,
    oe.Suspense = C,
    oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H,
    oe.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(l) {
            return H.H.useMemoCache(l)
        }
    },
    oe.cache = function(l) {
        return function() {
            return l.apply(null, arguments)
        }
    }
    ,
    oe.cloneElement = function(l, _, A) {
        if (l == null)
            throw Error("The argument must be a React element, but you passed " + l + ".");
        var N = Z({}, l.props)
          , K = l.key
          , me = void 0;
        if (_ != null)
            for ($ in _.ref !== void 0 && (me = void 0),
            _.key !== void 0 && (K = "" + _.key),
            _)
                !V.call(_, $) || $ === "key" || $ === "__self" || $ === "__source" || $ === "ref" && _.ref === void 0 || (N[$] = _[$]);
        var $ = arguments.length - 2;
        if ($ === 1)
            N.children = A;
        else if (1 < $) {
            for (var ot = Array($), F = 0; F < $; F++)
                ot[F] = arguments[F + 2];
            N.children = ot
        }
        return _e(l.type, K, void 0, void 0, me, N)
    }
    ,
    oe.createContext = function(l) {
        return l = {
            $$typeof: j,
            _currentValue: l,
            _currentValue2: l,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        l.Provider = l,
        l.Consumer = {
            $$typeof: D,
            _context: l
        },
        l
    }
    ,
    oe.createElement = function(l, _, A) {
        var N, K = {}, me = null;
        if (_ != null)
            for (N in _.key !== void 0 && (me = "" + _.key),
            _)
                V.call(_, N) && N !== "key" && N !== "__self" && N !== "__source" && (K[N] = _[N]);
        var $ = arguments.length - 2;
        if ($ === 1)
            K.children = A;
        else if (1 < $) {
            for (var ot = Array($), F = 0; F < $; F++)
                ot[F] = arguments[F + 2];
            K.children = ot
        }
        if (l && l.defaultProps)
            for (N in $ = l.defaultProps,
            $)
                K[N] === void 0 && (K[N] = $[N]);
        return _e(l, me, void 0, void 0, null, K)
    }
    ,
    oe.createRef = function() {
        return {
            current: null
        }
    }
    ,
    oe.forwardRef = function(l) {
        return {
            $$typeof: Q,
            render: l
        }
    }
    ,
    oe.isValidElement = xe,
    oe.lazy = function(l) {
        return {
            $$typeof: R,
            _payload: {
                _status: -1,
                _result: l
            },
            _init: S
        }
    }
    ,
    oe.memo = function(l, _) {
        return {
            $$typeof: b,
            type: l,
            compare: _ === void 0 ? null : _
        }
    }
    ,
    oe.startTransition = function(l) {
        var _ = H.T
          , A = {};
        H.T = A;
        try {
            var N = l()
              , K = H.S;
            K !== null && K(A, N),
            typeof N == "object" && N !== null && typeof N.then == "function" && N.then(ue, O)
        } catch (me) {
            O(me)
        } finally {
            H.T = _
        }
    }
    ,
    oe.unstable_useCacheRefresh = function() {
        return H.H.useCacheRefresh()
    }
    ,
    oe.use = function(l) {
        return H.H.use(l)
    }
    ,
    oe.useActionState = function(l, _, A) {
        return H.H.useActionState(l, _, A)
    }
    ,
    oe.useCallback = function(l, _) {
        return H.H.useCallback(l, _)
    }
    ,
    oe.useContext = function(l) {
        return H.H.useContext(l)
    }
    ,
    oe.useDebugValue = function() {}
    ,
    oe.useDeferredValue = function(l, _) {
        return H.H.useDeferredValue(l, _)
    }
    ,
    oe.useEffect = function(l, _, A) {
        var N = H.H;
        if (typeof A == "function")
            throw Error("useEffect CRUD overload is not enabled in this build of React.");
        return N.useEffect(l, _)
    }
    ,
    oe.useId = function() {
        return H.H.useId()
    }
    ,
    oe.useImperativeHandle = function(l, _, A) {
        return H.H.useImperativeHandle(l, _, A)
    }
    ,
    oe.useInsertionEffect = function(l, _) {
        return H.H.useInsertionEffect(l, _)
    }
    ,
    oe.useLayoutEffect = function(l, _) {
        return H.H.useLayoutEffect(l, _)
    }
    ,
    oe.useMemo = function(l, _) {
        return H.H.useMemo(l, _)
    }
    ,
    oe.useOptimistic = function(l, _) {
        return H.H.useOptimistic(l, _)
    }
    ,
    oe.useReducer = function(l, _, A) {
        return H.H.useReducer(l, _, A)
    }
    ,
    oe.useRef = function(l) {
        return H.H.useRef(l)
    }
    ,
    oe.useState = function(l) {
        return H.H.useState(l)
    }
    ,
    oe.useSyncExternalStore = function(l, _, A) {
        return H.H.useSyncExternalStore(l, _, A)
    }
    ,
    oe.useTransition = function() {
        return H.H.useTransition()
    }
    ,
    oe.version = "19.1.0",
    oe
}
var qo;
function Nl() {
    return qo || (qo = 1,
    Tl.exports = V2()),
    Tl.exports
}
var ye = Nl();
const fu = Q2(ye);
var El = {
    exports: {}
}
  , Fn = {}
  , Al = {
    exports: {}
}
  , Dl = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var So;
function K2() {
    return So || (So = 1,
    function(q) {
        function z(y, S) {
            var O = y.length;
            y.push(S);
            e: for (; 0 < O; ) {
                var ue = O - 1 >>> 1
                  , l = y[ue];
                if (0 < M(l, S))
                    y[ue] = S,
                    y[O] = l,
                    O = ue;
                else
                    break e
            }
        }
        function E(y) {
            return y.length === 0 ? null : y[0]
        }
        function r(y) {
            if (y.length === 0)
                return null;
            var S = y[0]
              , O = y.pop();
            if (O !== S) {
                y[0] = O;
                e: for (var ue = 0, l = y.length, _ = l >>> 1; ue < _; ) {
                    var A = 2 * (ue + 1) - 1
                      , N = y[A]
                      , K = A + 1
                      , me = y[K];
                    if (0 > M(N, O))
                        K < l && 0 > M(me, N) ? (y[ue] = me,
                        y[K] = O,
                        ue = K) : (y[ue] = N,
                        y[A] = O,
                        ue = A);
                    else if (K < l && 0 > M(me, O))
                        y[ue] = me,
                        y[K] = O,
                        ue = K;
                    else
                        break e
                }
            }
            return S
        }
        function M(y, S) {
            var O = y.sortIndex - S.sortIndex;
            return O !== 0 ? O : y.id - S.id
        }
        if (q.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var D = performance;
            q.unstable_now = function() {
                return D.now()
            }
        } else {
            var j = Date
              , Q = j.now();
            q.unstable_now = function() {
                return j.now() - Q
            }
        }
        var C = []
          , b = []
          , R = 1
          , J = null
          , X = 3
          , se = !1
          , Z = !1
          , ce = !1
          , ge = !1
          , Oe = typeof setTimeout == "function" ? setTimeout : null
          , ie = typeof clearTimeout == "function" ? clearTimeout : null
          , Y = typeof setImmediate < "u" ? setImmediate : null;
        function L(y) {
            for (var S = E(b); S !== null; ) {
                if (S.callback === null)
                    r(b);
                else if (S.startTime <= y)
                    r(b),
                    S.sortIndex = S.expirationTime,
                    z(C, S);
                else
                    break;
                S = E(b)
            }
        }
        function H(y) {
            if (ce = !1,
            L(y),
            !Z)
                if (E(C) !== null)
                    Z = !0,
                    V || (V = !0,
                    Me());
                else {
                    var S = E(b);
                    S !== null && fe(H, S.startTime - y)
                }
        }
        var V = !1
          , _e = -1
          , pe = 5
          , xe = -1;
        function re() {
            return ge ? !0 : !(q.unstable_now() - xe < pe)
        }
        function I() {
            if (ge = !1,
            V) {
                var y = q.unstable_now();
                xe = y;
                var S = !0;
                try {
                    e: {
                        Z = !1,
                        ce && (ce = !1,
                        ie(_e),
                        _e = -1),
                        se = !0;
                        var O = X;
                        try {
                            t: {
                                for (L(y),
                                J = E(C); J !== null && !(J.expirationTime > y && re()); ) {
                                    var ue = J.callback;
                                    if (typeof ue == "function") {
                                        J.callback = null,
                                        X = J.priorityLevel;
                                        var l = ue(J.expirationTime <= y);
                                        if (y = q.unstable_now(),
                                        typeof l == "function") {
                                            J.callback = l,
                                            L(y),
                                            S = !0;
                                            break t
                                        }
                                        J === E(C) && r(C),
                                        L(y)
                                    } else
                                        r(C);
                                    J = E(C)
                                }
                                if (J !== null)
                                    S = !0;
                                else {
                                    var _ = E(b);
                                    _ !== null && fe(H, _.startTime - y),
                                    S = !1
                                }
                            }
                            break e
                        } finally {
                            J = null,
                            X = O,
                            se = !1
                        }
                        S = void 0
                    }
                } finally {
                    S ? Me() : V = !1
                }
            }
        }
        var Me;
        if (typeof Y == "function")
            Me = function() {
                Y(I)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var le = new MessageChannel
              , ne = le.port2;
            le.port1.onmessage = I,
            Me = function() {
                ne.postMessage(null)
            }
        } else
            Me = function() {
                Oe(I, 0)
            }
            ;
        function fe(y, S) {
            _e = Oe(function() {
                y(q.unstable_now())
            }, S)
        }
        q.unstable_IdlePriority = 5,
        q.unstable_ImmediatePriority = 1,
        q.unstable_LowPriority = 4,
        q.unstable_NormalPriority = 3,
        q.unstable_Profiling = null,
        q.unstable_UserBlockingPriority = 2,
        q.unstable_cancelCallback = function(y) {
            y.callback = null
        }
        ,
        q.unstable_forceFrameRate = function(y) {
            0 > y || 125 < y ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : pe = 0 < y ? Math.floor(1e3 / y) : 5
        }
        ,
        q.unstable_getCurrentPriorityLevel = function() {
            return X
        }
        ,
        q.unstable_next = function(y) {
            switch (X) {
            case 1:
            case 2:
            case 3:
                var S = 3;
                break;
            default:
                S = X
            }
            var O = X;
            X = S;
            try {
                return y()
            } finally {
                X = O
            }
        }
        ,
        q.unstable_requestPaint = function() {
            ge = !0
        }
        ,
        q.unstable_runWithPriority = function(y, S) {
            switch (y) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                y = 3
            }
            var O = X;
            X = y;
            try {
                return S()
            } finally {
                X = O
            }
        }
        ,
        q.unstable_scheduleCallback = function(y, S, O) {
            var ue = q.unstable_now();
            switch (typeof O == "object" && O !== null ? (O = O.delay,
            O = typeof O == "number" && 0 < O ? ue + O : ue) : O = ue,
            y) {
            case 1:
                var l = -1;
                break;
            case 2:
                l = 250;
                break;
            case 5:
                l = 1073741823;
                break;
            case 4:
                l = 1e4;
                break;
            default:
                l = 5e3
            }
            return l = O + l,
            y = {
                id: R++,
                callback: S,
                priorityLevel: y,
                startTime: O,
                expirationTime: l,
                sortIndex: -1
            },
            O > ue ? (y.sortIndex = O,
            z(b, y),
            E(C) === null && y === E(b) && (ce ? (ie(_e),
            _e = -1) : ce = !0,
            fe(H, O - ue))) : (y.sortIndex = l,
            z(C, y),
            Z || se || (Z = !0,
            V || (V = !0,
            Me()))),
            y
        }
        ,
        q.unstable_shouldYield = re,
        q.unstable_wrapCallback = function(y) {
            var S = X;
            return function() {
                var O = X;
                X = S;
                try {
                    return y.apply(this, arguments)
                } finally {
                    X = O
                }
            }
        }
    }(Dl)),
    Dl
}
var Go;
function J2() {
    return Go || (Go = 1,
    Al.exports = K2()),
    Al.exports
}
var zl = {
    exports: {}
}
  , _t = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xo;
function $2() {
    if (xo)
        return _t;
    xo = 1;
    var q = Nl();
    function z(C) {
        var b = "https://react.dev/errors/" + C;
        if (1 < arguments.length) {
            b += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var R = 2; R < arguments.length; R++)
                b += "&args[]=" + encodeURIComponent(arguments[R])
        }
        return "Minified React error #" + C + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function E() {}
    var r = {
        d: {
            f: E,
            r: function() {
                throw Error(z(522))
            },
            D: E,
            C: E,
            L: E,
            m: E,
            X: E,
            S: E,
            M: E
        },
        p: 0,
        findDOMNode: null
    }
      , M = Symbol.for("react.portal");
    function D(C, b, R) {
        var J = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: M,
            key: J == null ? null : "" + J,
            children: C,
            containerInfo: b,
            implementation: R
        }
    }
    var j = q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Q(C, b) {
        if (C === "font")
            return "";
        if (typeof b == "string")
            return b === "use-credentials" ? b : ""
    }
    return _t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r,
    _t.createPortal = function(C, b) {
        var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
            throw Error(z(299));
        return D(C, b, null, R)
    }
    ,
    _t.flushSync = function(C) {
        var b = j.T
          , R = r.p;
        try {
            if (j.T = null,
            r.p = 2,
            C)
                return C()
        } finally {
            j.T = b,
            r.p = R,
            r.d.f()
        }
    }
    ,
    _t.preconnect = function(C, b) {
        typeof C == "string" && (b ? (b = b.crossOrigin,
        b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null,
        r.d.C(C, b))
    }
    ,
    _t.prefetchDNS = function(C) {
        typeof C == "string" && r.d.D(C)
    }
    ,
    _t.preinit = function(C, b) {
        if (typeof C == "string" && b && typeof b.as == "string") {
            var R = b.as
              , J = Q(R, b.crossOrigin)
              , X = typeof b.integrity == "string" ? b.integrity : void 0
              , se = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
            R === "style" ? r.d.S(C, typeof b.precedence == "string" ? b.precedence : void 0, {
                crossOrigin: J,
                integrity: X,
                fetchPriority: se
            }) : R === "script" && r.d.X(C, {
                crossOrigin: J,
                integrity: X,
                fetchPriority: se,
                nonce: typeof b.nonce == "string" ? b.nonce : void 0
            })
        }
    }
    ,
    _t.preinitModule = function(C, b) {
        if (typeof C == "string")
            if (typeof b == "object" && b !== null) {
                if (b.as == null || b.as === "script") {
                    var R = Q(b.as, b.crossOrigin);
                    r.d.M(C, {
                        crossOrigin: R,
                        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
                        nonce: typeof b.nonce == "string" ? b.nonce : void 0
                    })
                }
            } else
                b == null && r.d.M(C)
    }
    ,
    _t.preload = function(C, b) {
        if (typeof C == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
            var R = b.as
              , J = Q(R, b.crossOrigin);
            r.d.L(C, R, {
                crossOrigin: J,
                integrity: typeof b.integrity == "string" ? b.integrity : void 0,
                nonce: typeof b.nonce == "string" ? b.nonce : void 0,
                type: typeof b.type == "string" ? b.type : void 0,
                fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
                referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
                imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
                imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
                media: typeof b.media == "string" ? b.media : void 0
            })
        }
    }
    ,
    _t.preloadModule = function(C, b) {
        if (typeof C == "string")
            if (b) {
                var R = Q(b.as, b.crossOrigin);
                r.d.m(C, {
                    as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
                    crossOrigin: R,
                    integrity: typeof b.integrity == "string" ? b.integrity : void 0
                })
            } else
                r.d.m(C)
    }
    ,
    _t.requestFormReset = function(C) {
        r.d.r(C)
    }
    ,
    _t.unstable_batchedUpdates = function(C, b) {
        return C(b)
    }
    ,
    _t.useFormState = function(C, b, R) {
        return j.H.useFormState(C, b, R)
    }
    ,
    _t.useFormStatus = function() {
        return j.H.useHostTransitionStatus()
    }
    ,
    _t.version = "19.1.0",
    _t
}
var To;
function W2() {
    if (To)
        return zl.exports;
    To = 1;
    function q() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(q)
            } catch (z) {
                console.error(z)
            }
    }
    return q(),
    zl.exports = $2(),
    zl.exports
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Eo;
function F2() {
    if (Eo)
        return Fn;
    Eo = 1;
    var q = J2()
      , z = Nl()
      , E = W2();
    function r(e) {
        var t = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var i = 2; i < arguments.length; i++)
                t += "&args[]=" + encodeURIComponent(arguments[i])
        }
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function M(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function D(e) {
        var t = e
          , i = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                (t.flags & 4098) !== 0 && (i = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? i : null
    }
    function j(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function Q(e) {
        if (D(e) !== e)
            throw Error(r(188))
    }
    function C(e) {
        var t = e.alternate;
        if (!t) {
            if (t = D(e),
            t === null)
                throw Error(r(188));
            return t !== e ? null : e
        }
        for (var i = e, s = t; ; ) {
            var n = i.return;
            if (n === null)
                break;
            var a = n.alternate;
            if (a === null) {
                if (s = n.return,
                s !== null) {
                    i = s;
                    continue
                }
                break
            }
            if (n.child === a.child) {
                for (a = n.child; a; ) {
                    if (a === i)
                        return Q(n),
                        e;
                    if (a === s)
                        return Q(n),
                        t;
                    a = a.sibling
                }
                throw Error(r(188))
            }
            if (i.return !== s.return)
                i = n,
                s = a;
            else {
                for (var u = !1, c = n.child; c; ) {
                    if (c === i) {
                        u = !0,
                        i = n,
                        s = a;
                        break
                    }
                    if (c === s) {
                        u = !0,
                        s = n,
                        i = a;
                        break
                    }
                    c = c.sibling
                }
                if (!u) {
                    for (c = a.child; c; ) {
                        if (c === i) {
                            u = !0,
                            i = a,
                            s = n;
                            break
                        }
                        if (c === s) {
                            u = !0,
                            s = a,
                            i = n;
                            break
                        }
                        c = c.sibling
                    }
                    if (!u)
                        throw Error(r(189))
                }
            }
            if (i.alternate !== s)
                throw Error(r(190))
        }
        if (i.tag !== 3)
            throw Error(r(188));
        return i.stateNode.current === i ? e : t
    }
    function b(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e;
        for (e = e.child; e !== null; ) {
            if (t = b(e),
            t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var R = Object.assign
      , J = Symbol.for("react.element")
      , X = Symbol.for("react.transitional.element")
      , se = Symbol.for("react.portal")
      , Z = Symbol.for("react.fragment")
      , ce = Symbol.for("react.strict_mode")
      , ge = Symbol.for("react.profiler")
      , Oe = Symbol.for("react.provider")
      , ie = Symbol.for("react.consumer")
      , Y = Symbol.for("react.context")
      , L = Symbol.for("react.forward_ref")
      , H = Symbol.for("react.suspense")
      , V = Symbol.for("react.suspense_list")
      , _e = Symbol.for("react.memo")
      , pe = Symbol.for("react.lazy")
      , xe = Symbol.for("react.activity")
      , re = Symbol.for("react.memo_cache_sentinel")
      , I = Symbol.iterator;
    function Me(e) {
        return e === null || typeof e != "object" ? null : (e = I && e[I] || e["@@iterator"],
        typeof e == "function" ? e : null)
    }
    var le = Symbol.for("react.client.reference");
    function ne(e) {
        if (e == null)
            return null;
        if (typeof e == "function")
            return e.$$typeof === le ? null : e.displayName || e.name || null;
        if (typeof e == "string")
            return e;
        switch (e) {
        case Z:
            return "Fragment";
        case ge:
            return "Profiler";
        case ce:
            return "StrictMode";
        case H:
            return "Suspense";
        case V:
            return "SuspenseList";
        case xe:
            return "Activity"
        }
        if (typeof e == "object")
            switch (e.$$typeof) {
            case se:
                return "Portal";
            case Y:
                return (e.displayName || "Context") + ".Provider";
            case ie:
                return (e._context.displayName || "Context") + ".Consumer";
            case L:
                var t = e.render;
                return e = e.displayName,
                e || (e = t.displayName || t.name || "",
                e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                e;
            case _e:
                return t = e.displayName || null,
                t !== null ? t : ne(e.type) || "Memo";
            case pe:
                t = e._payload,
                e = e._init;
                try {
                    return ne(e(t))
                } catch {}
            }
        return null
    }
    var fe = Array.isArray
      , y = z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , S = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , O = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , ue = []
      , l = -1;
    function _(e) {
        return {
            current: e
        }
    }
    function A(e) {
        0 > l || (e.current = ue[l],
        ue[l] = null,
        l--)
    }
    function N(e, t) {
        l++,
        ue[l] = e.current,
        e.current = t
    }
    var K = _(null)
      , me = _(null)
      , $ = _(null)
      , ot = _(null);
    function F(e, t) {
        switch (N($, t),
        N(me, e),
        N(K, null),
        t.nodeType) {
        case 9:
        case 11:
            e = (e = t.documentElement) && (e = e.namespaceURI) ? Z1(e) : 0;
            break;
        default:
            if (e = t.tagName,
            t = t.namespaceURI)
                t = Z1(t),
                e = V1(t, e);
            else
                switch (e) {
                case "svg":
                    e = 1;
                    break;
                case "math":
                    e = 2;
                    break;
                default:
                    e = 0
                }
        }
        A(K),
        N(K, e)
    }
    function k() {
        A(K),
        A(me),
        A($)
    }
    function Ee(e) {
        e.memoizedState !== null && N(ot, e);
        var t = K.current
          , i = V1(t, e.type);
        t !== i && (N(me, e),
        N(K, i))
    }
    function yt(e) {
        me.current === e && (A(K),
        A(me)),
        ot.current === e && (A(ot),
        Zn._currentValue = O)
    }
    var We = Object.prototype.hasOwnProperty
      , ht = q.unstable_scheduleCallback
      , Ht = q.unstable_cancelCallback
      , en = q.unstable_shouldYield
      , mu = q.unstable_requestPaint
      , Yt = q.unstable_now
      , gu = q.unstable_getCurrentPriorityLevel
      , Pn = q.unstable_ImmediatePriority
      , ea = q.unstable_UserBlockingPriority
      , B = q.unstable_NormalPriority
      , U = q.unstable_LowPriority
      , P = q.unstable_IdlePriority
      , de = q.log
      , Ye = q.unstable_setDisableYieldValue
      , ve = null
      , Ne = null;
    function qe(e) {
        if (typeof de == "function" && Ye(e),
        Ne && typeof Ne.setStrictMode == "function")
            try {
                Ne.setStrictMode(ve, e)
            } catch {}
    }
    var Ae = Math.clz32 ? Math.clz32 : ut
      , et = Math.log
      , tt = Math.LN2;
    function ut(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (et(e) / tt | 0) | 0
    }
    var Fe = 256
      , Xt = 4194304;
    function Dt(e) {
        var t = e & 42;
        if (t !== 0)
            return t;
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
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
            return e & 4194048;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return e & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return e
        }
    }
    function kt(e, t, i) {
        var s = e.pendingLanes;
        if (s === 0)
            return 0;
        var n = 0
          , a = e.suspendedLanes
          , u = e.pingedLanes;
        e = e.warmLanes;
        var c = s & 134217727;
        return c !== 0 ? (s = c & ~a,
        s !== 0 ? n = Dt(s) : (u &= c,
        u !== 0 ? n = Dt(u) : i || (i = c & ~e,
        i !== 0 && (n = Dt(i))))) : (c = s & ~a,
        c !== 0 ? n = Dt(c) : u !== 0 ? n = Dt(u) : i || (i = s & ~e,
        i !== 0 && (n = Dt(i)))),
        n === 0 ? 0 : t !== 0 && t !== n && (t & a) === 0 && (a = n & -n,
        i = t & -t,
        a >= i || a === 32 && (i & 4194048) !== 0) ? t : n
    }
    function it(e, t) {
        return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
    }
    function zt(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return t + 250;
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
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function St() {
        var e = Fe;
        return Fe <<= 1,
        (Fe & 4194048) === 0 && (Fe = 256),
        e
    }
    function It() {
        var e = Xt;
        return Xt <<= 1,
        (Xt & 62914560) === 0 && (Xt = 4194304),
        e
    }
    function st(e) {
        for (var t = [], i = 0; 31 > i; i++)
            t.push(e);
        return t
    }
    function ke(e, t) {
        e.pendingLanes |= t,
        t !== 268435456 && (e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0)
    }
    function Mt(e, t, i, s, n, a) {
        var u = e.pendingLanes;
        e.pendingLanes = i,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0,
        e.expiredLanes &= i,
        e.entangledLanes &= i,
        e.errorRecoveryDisabledLanes &= i,
        e.shellSuspendCounter = 0;
        var c = e.entanglements
          , d = e.expirationTimes
          , g = e.hiddenUpdates;
        for (i = u & ~i; 0 < i; ) {
            var G = 31 - Ae(i)
              , T = 1 << G;
            c[G] = 0,
            d[G] = -1;
            var h = g[G];
            if (h !== null)
                for (g[G] = null,
                G = 0; G < h.length; G++) {
                    var v = h[G];
                    v !== null && (v.lane &= -536870913)
                }
            i &= ~T
        }
        s !== 0 && Ti(e, s, 0),
        a !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(u & ~t))
    }
    function Ti(e, t, i) {
        e.pendingLanes |= t,
        e.suspendedLanes &= ~t;
        var s = 31 - Ae(t);
        e.entangledLanes |= t,
        e.entanglements[s] = e.entanglements[s] | 1073741824 | i & 4194090
    }
    function ta(e, t) {
        var i = e.entangledLanes |= t;
        for (e = e.entanglements; i; ) {
            var s = 31 - Ae(i)
              , n = 1 << s;
            n & t | e[s] & t && (e[s] |= t),
            i &= ~n
        }
    }
    function $i(e) {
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
            e = 134217728;
            break;
        default:
            e = 0
        }
        return e
    }
    function ft(e) {
        return e &= -e,
        2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function wt() {
        var e = S.p;
        return e !== 0 ? e : (e = window.event,
        e === void 0 ? 32 : yo(e.type))
    }
    function No(e, t) {
        var i = S.p;
        try {
            return S.p = e,
            t()
        } finally {
            S.p = i
        }
    }
    var Ei = Math.random().toString(36).slice(2)
      , vt = "__reactFiber$" + Ei
      , Gt = "__reactProps$" + Ei
      , fs = "__reactContainer$" + Ei
      , pu = "__reactEvents$" + Ei
      , Ro = "__reactListeners$" + Ei
      , Co = "__reactHandles$" + Ei
      , Rl = "__reactResources$" + Ei
      , tn = "__reactMarker$" + Ei;
    function hu(e) {
        delete e[vt],
        delete e[Gt],
        delete e[pu],
        delete e[Ro],
        delete e[Co]
    }
    function ms(e) {
        var t = e[vt];
        if (t)
            return t;
        for (var i = e.parentNode; i; ) {
            if (t = i[fs] || i[vt]) {
                if (i = t.alternate,
                t.child !== null || i !== null && i.child !== null)
                    for (e = W1(e); e !== null; ) {
                        if (i = e[vt])
                            return i;
                        e = W1(e)
                    }
                return t
            }
            e = i,
            i = e.parentNode
        }
        return null
    }
    function gs(e) {
        if (e = e[vt] || e[fs]) {
            var t = e.tag;
            if (t === 5 || t === 6 || t === 13 || t === 26 || t === 27 || t === 3)
                return e
        }
        return null
    }
    function sn(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e.stateNode;
        throw Error(r(33))
    }
    function ps(e) {
        var t = e[Rl];
        return t || (t = e[Rl] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        t
    }
    function ct(e) {
        e[tn] = !0
    }
    var Cl = new Set
      , Bl = {};
    function Wi(e, t) {
        hs(e, t),
        hs(e + "Capture", t)
    }
    function hs(e, t) {
        for (Bl[e] = t,
        e = 0; e < t.length; e++)
            Cl.add(t[e])
    }
    var Bo = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , jl = {}
      , Ul = {};
    function jo(e) {
        return We.call(Ul, e) ? !0 : We.call(jl, e) ? !1 : Bo.test(e) ? Ul[e] = !0 : (jl[e] = !0,
        !1)
    }
    function ia(e, t, i) {
        if (jo(t))
            if (i === null)
                e.removeAttribute(t);
            else {
                switch (typeof i) {
                case "undefined":
                case "function":
                case "symbol":
                    e.removeAttribute(t);
                    return;
                case "boolean":
                    var s = t.toLowerCase().slice(0, 5);
                    if (s !== "data-" && s !== "aria-") {
                        e.removeAttribute(t);
                        return
                    }
                }
                e.setAttribute(t, "" + i)
            }
    }
    function sa(e, t, i) {
        if (i === null)
            e.removeAttribute(t);
        else {
            switch (typeof i) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(t);
                return
            }
            e.setAttribute(t, "" + i)
        }
    }
    function li(e, t, i, s) {
        if (s === null)
            e.removeAttribute(i);
        else {
            switch (typeof s) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(i);
                return
            }
            e.setAttributeNS(t, i, "" + s)
        }
    }
    var vu, Hl;
    function vs(e) {
        if (vu === void 0)
            try {
                throw Error()
            } catch (i) {
                var t = i.stack.trim().match(/\n( *(at )?)/);
                vu = t && t[1] || "",
                Hl = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + vu + e + Hl
    }
    var bu = !1;
    function _u(e, t) {
        if (!e || bu)
            return "";
        bu = !0;
        var i = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var s = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var T = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(T.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(T, [])
                                } catch (v) {
                                    var h = v
                                }
                                Reflect.construct(e, [], T)
                            } else {
                                try {
                                    T.call()
                                } catch (v) {
                                    h = v
                                }
                                e.call(T.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (v) {
                                h = v
                            }
                            (T = e()) && typeof T.catch == "function" && T.catch(function() {})
                        }
                    } catch (v) {
                        if (v && h && typeof v.stack == "string")
                            return [v.stack, h.stack]
                    }
                    return [null, null]
                }
            };
            s.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var n = Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot, "name");
            n && n.configurable && Object.defineProperty(s.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var a = s.DetermineComponentFrameRoot()
              , u = a[0]
              , c = a[1];
            if (u && c) {
                var d = u.split(`
`)
                  , g = c.split(`
`);
                for (n = s = 0; s < d.length && !d[s].includes("DetermineComponentFrameRoot"); )
                    s++;
                for (; n < g.length && !g[n].includes("DetermineComponentFrameRoot"); )
                    n++;
                if (s === d.length || n === g.length)
                    for (s = d.length - 1,
                    n = g.length - 1; 1 <= s && 0 <= n && d[s] !== g[n]; )
                        n--;
                for (; 1 <= s && 0 <= n; s--,
                n--)
                    if (d[s] !== g[n]) {
                        if (s !== 1 || n !== 1)
                            do
                                if (s--,
                                n--,
                                0 > n || d[s] !== g[n]) {
                                    var G = `
` + d[s].replace(" at new ", " at ");
                                    return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)),
                                    G
                                }
                            while (1 <= s && 0 <= n);
                        break
                    }
            }
        } finally {
            bu = !1,
            Error.prepareStackTrace = i
        }
        return (i = e ? e.displayName || e.name : "") ? vs(i) : ""
    }
    function Uo(e) {
        switch (e.tag) {
        case 26:
        case 27:
        case 5:
            return vs(e.type);
        case 16:
            return vs("Lazy");
        case 13:
            return vs("Suspense");
        case 19:
            return vs("SuspenseList");
        case 0:
        case 15:
            return _u(e.type, !1);
        case 11:
            return _u(e.type.render, !1);
        case 1:
            return _u(e.type, !0);
        case 31:
            return vs("Activity");
        default:
            return ""
        }
    }
    function Yl(e) {
        try {
            var t = "";
            do
                t += Uo(e),
                e = e.return;
            while (e);
            return t
        } catch (i) {
            return `
Error generating stack: ` + i.message + `
` + i.stack
        }
    }
    function Qt(e) {
        switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
        }
    }
    function Xl(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }
    function Ho(e) {
        var t = Xl(e) ? "checked" : "value"
          , i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
          , s = "" + e[t];
        if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
            var n = i.get
              , a = i.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return n.call(this)
                },
                set: function(u) {
                    s = "" + u,
                    a.call(this, u)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: i.enumerable
            }),
            {
                getValue: function() {
                    return s
                },
                setValue: function(u) {
                    s = "" + u
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function na(e) {
        e._valueTracker || (e._valueTracker = Ho(e))
    }
    function kl(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var i = t.getValue()
          , s = "";
        return e && (s = Xl(e) ? e.checked ? "true" : "false" : e.value),
        e = s,
        e !== i ? (t.setValue(e),
        !0) : !1
    }
    function aa(e) {
        if (e = e || (typeof document < "u" ? document : void 0),
        typeof e > "u")
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    var Yo = /[\n"\\]/g;
    function Lt(e) {
        return e.replace(Yo, function(t) {
            return "\\" + t.charCodeAt(0).toString(16) + " "
        })
    }
    function qu(e, t, i, s, n, a, u, c) {
        e.name = "",
        u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? e.type = u : e.removeAttribute("type"),
        t != null ? u === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Qt(t)) : e.value !== "" + Qt(t) && (e.value = "" + Qt(t)) : u !== "submit" && u !== "reset" || e.removeAttribute("value"),
        t != null ? Su(e, u, Qt(t)) : i != null ? Su(e, u, Qt(i)) : s != null && e.removeAttribute("value"),
        n == null && a != null && (e.defaultChecked = !!a),
        n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"),
        c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + Qt(c) : e.removeAttribute("name")
    }
    function wl(e, t, i, s, n, a, u, c) {
        if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a),
        t != null || i != null) {
            if (!(a !== "submit" && a !== "reset" || t != null))
                return;
            i = i != null ? "" + Qt(i) : "",
            t = t != null ? "" + Qt(t) : i,
            c || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        s = s ?? n,
        s = typeof s != "function" && typeof s != "symbol" && !!s,
        e.checked = c ? e.checked : !!s,
        e.defaultChecked = !!s,
        u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.name = u)
    }
    function Su(e, t, i) {
        t === "number" && aa(e.ownerDocument) === e || e.defaultValue === "" + i || (e.defaultValue = "" + i)
    }
    function bs(e, t, i, s) {
        if (e = e.options,
        t) {
            t = {};
            for (var n = 0; n < i.length; n++)
                t["$" + i[n]] = !0;
            for (i = 0; i < e.length; i++)
                n = t.hasOwnProperty("$" + e[i].value),
                e[i].selected !== n && (e[i].selected = n),
                n && s && (e[i].defaultSelected = !0)
        } else {
            for (i = "" + Qt(i),
            t = null,
            n = 0; n < e.length; n++) {
                if (e[n].value === i) {
                    e[n].selected = !0,
                    s && (e[n].defaultSelected = !0);
                    return
                }
                t !== null || e[n].disabled || (t = e[n])
            }
            t !== null && (t.selected = !0)
        }
    }
    function Ql(e, t, i) {
        if (t != null && (t = "" + Qt(t),
        t !== e.value && (e.value = t),
        i == null)) {
            e.defaultValue !== t && (e.defaultValue = t);
            return
        }
        e.defaultValue = i != null ? "" + Qt(i) : ""
    }
    function Ll(e, t, i, s) {
        if (t == null) {
            if (s != null) {
                if (i != null)
                    throw Error(r(92));
                if (fe(s)) {
                    if (1 < s.length)
                        throw Error(r(93));
                    s = s[0]
                }
                i = s
            }
            i == null && (i = ""),
            t = i
        }
        i = Qt(t),
        e.defaultValue = i,
        s = e.textContent,
        s === i && s !== "" && s !== null && (e.value = s)
    }
    function _s(e, t) {
        if (t) {
            var i = e.firstChild;
            if (i && i === e.lastChild && i.nodeType === 3) {
                i.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var Xo = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function Zl(e, t, i) {
        var s = t.indexOf("--") === 0;
        i == null || typeof i == "boolean" || i === "" ? s ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : s ? e.setProperty(t, i) : typeof i != "number" || i === 0 || Xo.has(t) ? t === "float" ? e.cssFloat = i : e[t] = ("" + i).trim() : e[t] = i + "px"
    }
    function Vl(e, t, i) {
        if (t != null && typeof t != "object")
            throw Error(r(62));
        if (e = e.style,
        i != null) {
            for (var s in i)
                !i.hasOwnProperty(s) || t != null && t.hasOwnProperty(s) || (s.indexOf("--") === 0 ? e.setProperty(s, "") : s === "float" ? e.cssFloat = "" : e[s] = "");
            for (var n in t)
                s = t[n],
                t.hasOwnProperty(n) && i[n] !== s && Zl(e, n, s)
        } else
            for (var a in t)
                t.hasOwnProperty(a) && Zl(e, a, t[a])
    }
    function Gu(e) {
        if (e.indexOf("-") === -1)
            return !1;
        switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var ko = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , wo = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function ua(e) {
        return wo.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
    }
    var xu = null;
    function Tu(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var qs = null
      , Ss = null;
    function Kl(e) {
        var t = gs(e);
        if (t && (e = t.stateNode)) {
            var i = e[Gt] || null;
            e: switch (e = t.stateNode,
            t.type) {
            case "input":
                if (qu(e, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name),
                t = i.name,
                i.type === "radio" && t != null) {
                    for (i = e; i.parentNode; )
                        i = i.parentNode;
                    for (i = i.querySelectorAll('input[name="' + Lt("" + t) + '"][type="radio"]'),
                    t = 0; t < i.length; t++) {
                        var s = i[t];
                        if (s !== e && s.form === e.form) {
                            var n = s[Gt] || null;
                            if (!n)
                                throw Error(r(90));
                            qu(s, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name)
                        }
                    }
                    for (t = 0; t < i.length; t++)
                        s = i[t],
                        s.form === e.form && kl(s)
                }
                break e;
            case "textarea":
                Ql(e, i.value, i.defaultValue);
                break e;
            case "select":
                t = i.value,
                t != null && bs(e, !!i.multiple, t, !1)
            }
        }
    }
    var Eu = !1;
    function Jl(e, t, i) {
        if (Eu)
            return e(t, i);
        Eu = !0;
        try {
            var s = e(t);
            return s
        } finally {
            if (Eu = !1,
            (qs !== null || Ss !== null) && (Za(),
            qs && (t = qs,
            e = Ss,
            Ss = qs = null,
            Kl(t),
            e)))
                for (t = 0; t < e.length; t++)
                    Kl(e[t])
        }
    }
    function nn(e, t) {
        var i = e.stateNode;
        if (i === null)
            return null;
        var s = i[Gt] || null;
        if (s === null)
            return null;
        i = s[t];
        e: switch (t) {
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
            (s = !s.disabled) || (e = e.type,
            s = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
            e = !s;
            break e;
        default:
            e = !1
        }
        if (e)
            return null;
        if (i && typeof i != "function")
            throw Error(r(231, t, typeof i));
        return i
    }
    var di = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , Au = !1;
    if (di)
        try {
            var an = {};
            Object.defineProperty(an, "passive", {
                get: function() {
                    Au = !0
                }
            }),
            window.addEventListener("test", an, an),
            window.removeEventListener("test", an, an)
        } catch {
            Au = !1
        }
    var Ai = null
      , Du = null
      , ca = null;
    function $l() {
        if (ca)
            return ca;
        var e, t = Du, i = t.length, s, n = "value" in Ai ? Ai.value : Ai.textContent, a = n.length;
        for (e = 0; e < i && t[e] === n[e]; e++)
            ;
        var u = i - e;
        for (s = 1; s <= u && t[i - s] === n[a - s]; s++)
            ;
        return ca = n.slice(e, 1 < s ? 1 - s : void 0)
    }
    function la(e) {
        var t = e.keyCode;
        return "charCode" in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function da() {
        return !0
    }
    function Wl() {
        return !1
    }
    function xt(e) {
        function t(i, s, n, a, u) {
            this._reactName = i,
            this._targetInst = n,
            this.type = s,
            this.nativeEvent = a,
            this.target = u,
            this.currentTarget = null;
            for (var c in e)
                e.hasOwnProperty(c) && (i = e[c],
                this[c] = i ? i(a) : a[c]);
            return this.isDefaultPrevented = (a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1) ? da : Wl,
            this.isPropagationStopped = Wl,
            this
        }
        return R(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var i = this.nativeEvent;
                i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1),
                this.isDefaultPrevented = da)
            },
            stopPropagation: function() {
                var i = this.nativeEvent;
                i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0),
                this.isPropagationStopped = da)
            },
            persist: function() {},
            isPersistent: da
        }),
        t
    }
    var Fi = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, ra = xt(Fi), un = R({}, Fi, {
        view: 0,
        detail: 0
    }), Qo = xt(un), zu, Mu, cn, oa = R({}, un, {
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
        getModifierState: Nu,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== cn && (cn && e.type === "mousemove" ? (zu = e.screenX - cn.screenX,
            Mu = e.screenY - cn.screenY) : Mu = zu = 0,
            cn = e),
            zu)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : Mu
        }
    }), Fl = xt(oa), Lo = R({}, oa, {
        dataTransfer: 0
    }), Zo = xt(Lo), Vo = R({}, un, {
        relatedTarget: 0
    }), Ou = xt(Vo), Ko = R({}, Fi, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), Jo = xt(Ko), $o = R({}, Fi, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }), Wo = xt($o), Fo = R({}, Fi, {
        data: 0
    }), Il = xt(Fo), Io = {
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
    }, Po = {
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
    }, e0 = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function t0(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = e0[e]) ? !!t[e] : !1
    }
    function Nu() {
        return t0
    }
    var i0 = R({}, un, {
        key: function(e) {
            if (e.key) {
                var t = Io[e.key] || e.key;
                if (t !== "Unidentified")
                    return t
            }
            return e.type === "keypress" ? (e = la(e),
            e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Po[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Nu,
        charCode: function(e) {
            return e.type === "keypress" ? la(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? la(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    })
      , s0 = xt(i0)
      , n0 = R({}, oa, {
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
    })
      , Pl = xt(n0)
      , a0 = R({}, un, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Nu
    })
      , u0 = xt(a0)
      , c0 = R({}, Fi, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , l0 = xt(c0)
      , d0 = R({}, oa, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , r0 = xt(d0)
      , o0 = R({}, Fi, {
        newState: 0,
        oldState: 0
    })
      , y0 = xt(o0)
      , f0 = [9, 13, 27, 32]
      , Ru = di && "CompositionEvent" in window
      , ln = null;
    di && "documentMode" in document && (ln = document.documentMode);
    var m0 = di && "TextEvent" in window && !ln
      , ed = di && (!Ru || ln && 8 < ln && 11 >= ln)
      , td = " "
      , id = !1;
    function sd(e, t) {
        switch (e) {
        case "keyup":
            return f0.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function nd(e) {
        return e = e.detail,
        typeof e == "object" && "data" in e ? e.data : null
    }
    var Gs = !1;
    function g0(e, t) {
        switch (e) {
        case "compositionend":
            return nd(t);
        case "keypress":
            return t.which !== 32 ? null : (id = !0,
            td);
        case "textInput":
            return e = t.data,
            e === td && id ? null : e;
        default:
            return null
        }
    }
    function p0(e, t) {
        if (Gs)
            return e === "compositionend" || !Ru && sd(e, t) ? (e = $l(),
            ca = Du = Ai = null,
            Gs = !1,
            e) : null;
        switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return ed && t.locale !== "ko" ? null : t.data;
        default:
            return null
        }
    }
    var h0 = {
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
    function ad(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!h0[e.type] : t === "textarea"
    }
    function ud(e, t, i, s) {
        qs ? Ss ? Ss.push(s) : Ss = [s] : qs = s,
        t = Fa(t, "onChange"),
        0 < t.length && (i = new ra("onChange","change",null,i,s),
        e.push({
            event: i,
            listeners: t
        }))
    }
    var dn = null
      , rn = null;
    function v0(e) {
        X1(e, 0)
    }
    function ya(e) {
        var t = sn(e);
        if (kl(t))
            return e
    }
    function cd(e, t) {
        if (e === "change")
            return t
    }
    var ld = !1;
    if (di) {
        var Cu;
        if (di) {
            var Bu = "oninput" in document;
            if (!Bu) {
                var dd = document.createElement("div");
                dd.setAttribute("oninput", "return;"),
                Bu = typeof dd.oninput == "function"
            }
            Cu = Bu
        } else
            Cu = !1;
        ld = Cu && (!document.documentMode || 9 < document.documentMode)
    }
    function rd() {
        dn && (dn.detachEvent("onpropertychange", od),
        rn = dn = null)
    }
    function od(e) {
        if (e.propertyName === "value" && ya(rn)) {
            var t = [];
            ud(t, rn, e, Tu(e)),
            Jl(v0, t)
        }
    }
    function b0(e, t, i) {
        e === "focusin" ? (rd(),
        dn = t,
        rn = i,
        dn.attachEvent("onpropertychange", od)) : e === "focusout" && rd()
    }
    function _0(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown")
            return ya(rn)
    }
    function q0(e, t) {
        if (e === "click")
            return ya(t)
    }
    function S0(e, t) {
        if (e === "input" || e === "change")
            return ya(t)
    }
    function G0(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var Ot = typeof Object.is == "function" ? Object.is : G0;
    function on(e, t) {
        if (Ot(e, t))
            return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null)
            return !1;
        var i = Object.keys(e)
          , s = Object.keys(t);
        if (i.length !== s.length)
            return !1;
        for (s = 0; s < i.length; s++) {
            var n = i[s];
            if (!We.call(t, n) || !Ot(e[n], t[n]))
                return !1
        }
        return !0
    }
    function yd(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function fd(e, t) {
        var i = yd(e);
        e = 0;
        for (var s; i; ) {
            if (i.nodeType === 3) {
                if (s = e + i.textContent.length,
                e <= t && s >= t)
                    return {
                        node: i,
                        offset: t - e
                    };
                e = s
            }
            e: {
                for (; i; ) {
                    if (i.nextSibling) {
                        i = i.nextSibling;
                        break e
                    }
                    i = i.parentNode
                }
                i = void 0
            }
            i = yd(i)
        }
    }
    function md(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? md(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function gd(e) {
        e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
        for (var t = aa(e.document); t instanceof e.HTMLIFrameElement; ) {
            try {
                var i = typeof t.contentWindow.location.href == "string"
            } catch {
                i = !1
            }
            if (i)
                e = t.contentWindow;
            else
                break;
            t = aa(e.document)
        }
        return t
    }
    function ju(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }
    var x0 = di && "documentMode" in document && 11 >= document.documentMode
      , xs = null
      , Uu = null
      , yn = null
      , Hu = !1;
    function pd(e, t, i) {
        var s = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
        Hu || xs == null || xs !== aa(s) || (s = xs,
        "selectionStart" in s && ju(s) ? s = {
            start: s.selectionStart,
            end: s.selectionEnd
        } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(),
        s = {
            anchorNode: s.anchorNode,
            anchorOffset: s.anchorOffset,
            focusNode: s.focusNode,
            focusOffset: s.focusOffset
        }),
        yn && on(yn, s) || (yn = s,
        s = Fa(Uu, "onSelect"),
        0 < s.length && (t = new ra("onSelect","select",null,t,i),
        e.push({
            event: t,
            listeners: s
        }),
        t.target = xs)))
    }
    function Ii(e, t) {
        var i = {};
        return i[e.toLowerCase()] = t.toLowerCase(),
        i["Webkit" + e] = "webkit" + t,
        i["Moz" + e] = "moz" + t,
        i
    }
    var Ts = {
        animationend: Ii("Animation", "AnimationEnd"),
        animationiteration: Ii("Animation", "AnimationIteration"),
        animationstart: Ii("Animation", "AnimationStart"),
        transitionrun: Ii("Transition", "TransitionRun"),
        transitionstart: Ii("Transition", "TransitionStart"),
        transitioncancel: Ii("Transition", "TransitionCancel"),
        transitionend: Ii("Transition", "TransitionEnd")
    }
      , Yu = {}
      , hd = {};
    di && (hd = document.createElement("div").style,
    "AnimationEvent" in window || (delete Ts.animationend.animation,
    delete Ts.animationiteration.animation,
    delete Ts.animationstart.animation),
    "TransitionEvent" in window || delete Ts.transitionend.transition);
    function Pi(e) {
        if (Yu[e])
            return Yu[e];
        if (!Ts[e])
            return e;
        var t = Ts[e], i;
        for (i in t)
            if (t.hasOwnProperty(i) && i in hd)
                return Yu[e] = t[i];
        return e
    }
    var vd = Pi("animationend")
      , bd = Pi("animationiteration")
      , _d = Pi("animationstart")
      , T0 = Pi("transitionrun")
      , E0 = Pi("transitionstart")
      , A0 = Pi("transitioncancel")
      , qd = Pi("transitionend")
      , Sd = new Map
      , Xu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    Xu.push("scrollEnd");
    function Pt(e, t) {
        Sd.set(e, t),
        Wi(t, [e])
    }
    var Gd = new WeakMap;
    function Zt(e, t) {
        if (typeof e == "object" && e !== null) {
            var i = Gd.get(e);
            return i !== void 0 ? i : (t = {
                value: e,
                source: t,
                stack: Yl(t)
            },
            Gd.set(e, t),
            t)
        }
        return {
            value: e,
            source: t,
            stack: Yl(t)
        }
    }
    var Vt = []
      , Es = 0
      , ku = 0;
    function fa() {
        for (var e = Es, t = ku = Es = 0; t < e; ) {
            var i = Vt[t];
            Vt[t++] = null;
            var s = Vt[t];
            Vt[t++] = null;
            var n = Vt[t];
            Vt[t++] = null;
            var a = Vt[t];
            if (Vt[t++] = null,
            s !== null && n !== null) {
                var u = s.pending;
                u === null ? n.next = n : (n.next = u.next,
                u.next = n),
                s.pending = n
            }
            a !== 0 && xd(i, n, a)
        }
    }
    function ma(e, t, i, s) {
        Vt[Es++] = e,
        Vt[Es++] = t,
        Vt[Es++] = i,
        Vt[Es++] = s,
        ku |= s,
        e.lanes |= s,
        e = e.alternate,
        e !== null && (e.lanes |= s)
    }
    function wu(e, t, i, s) {
        return ma(e, t, i, s),
        ga(e)
    }
    function As(e, t) {
        return ma(e, null, null, t),
        ga(e)
    }
    function xd(e, t, i) {
        e.lanes |= i;
        var s = e.alternate;
        s !== null && (s.lanes |= i);
        for (var n = !1, a = e.return; a !== null; )
            a.childLanes |= i,
            s = a.alternate,
            s !== null && (s.childLanes |= i),
            a.tag === 22 && (e = a.stateNode,
            e === null || e._visibility & 1 || (n = !0)),
            e = a,
            a = a.return;
        return e.tag === 3 ? (a = e.stateNode,
        n && t !== null && (n = 31 - Ae(i),
        e = a.hiddenUpdates,
        s = e[n],
        s === null ? e[n] = [t] : s.push(t),
        t.lane = i | 536870912),
        a) : null
    }
    function ga(e) {
        if (50 < Un)
            throw Un = 0,
            Jc = null,
            Error(r(185));
        for (var t = e.return; t !== null; )
            e = t,
            t = e.return;
        return e.tag === 3 ? e.stateNode : null
    }
    var Ds = {};
    function D0(e, t, i, s) {
        this.tag = e,
        this.key = i,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = s,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function Nt(e, t, i, s) {
        return new D0(e,t,i,s)
    }
    function Qu(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function ri(e, t) {
        var i = e.alternate;
        return i === null ? (i = Nt(e.tag, t, e.key, e.mode),
        i.elementType = e.elementType,
        i.type = e.type,
        i.stateNode = e.stateNode,
        i.alternate = e,
        e.alternate = i) : (i.pendingProps = t,
        i.type = e.type,
        i.flags = 0,
        i.subtreeFlags = 0,
        i.deletions = null),
        i.flags = e.flags & 65011712,
        i.childLanes = e.childLanes,
        i.lanes = e.lanes,
        i.child = e.child,
        i.memoizedProps = e.memoizedProps,
        i.memoizedState = e.memoizedState,
        i.updateQueue = e.updateQueue,
        t = e.dependencies,
        i.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        i.sibling = e.sibling,
        i.index = e.index,
        i.ref = e.ref,
        i.refCleanup = e.refCleanup,
        i
    }
    function Td(e, t) {
        e.flags &= 65011714;
        var i = e.alternate;
        return i === null ? (e.childLanes = 0,
        e.lanes = t,
        e.child = null,
        e.subtreeFlags = 0,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.updateQueue = null,
        e.dependencies = null,
        e.stateNode = null) : (e.childLanes = i.childLanes,
        e.lanes = i.lanes,
        e.child = i.child,
        e.subtreeFlags = 0,
        e.deletions = null,
        e.memoizedProps = i.memoizedProps,
        e.memoizedState = i.memoizedState,
        e.updateQueue = i.updateQueue,
        e.type = i.type,
        t = i.dependencies,
        e.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }),
        e
    }
    function pa(e, t, i, s, n, a) {
        var u = 0;
        if (s = e,
        typeof e == "function")
            Qu(e) && (u = 1);
        else if (typeof e == "string")
            u = M2(e, i, K.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
        else
            e: switch (e) {
            case xe:
                return e = Nt(31, i, t, n),
                e.elementType = xe,
                e.lanes = a,
                e;
            case Z:
                return es(i.children, n, a, t);
            case ce:
                u = 8,
                n |= 24;
                break;
            case ge:
                return e = Nt(12, i, t, n | 2),
                e.elementType = ge,
                e.lanes = a,
                e;
            case H:
                return e = Nt(13, i, t, n),
                e.elementType = H,
                e.lanes = a,
                e;
            case V:
                return e = Nt(19, i, t, n),
                e.elementType = V,
                e.lanes = a,
                e;
            default:
                if (typeof e == "object" && e !== null)
                    switch (e.$$typeof) {
                    case Oe:
                    case Y:
                        u = 10;
                        break e;
                    case ie:
                        u = 9;
                        break e;
                    case L:
                        u = 11;
                        break e;
                    case _e:
                        u = 14;
                        break e;
                    case pe:
                        u = 16,
                        s = null;
                        break e
                    }
                u = 29,
                i = Error(r(130, e === null ? "null" : typeof e, "")),
                s = null
            }
        return t = Nt(u, i, t, n),
        t.elementType = e,
        t.type = s,
        t.lanes = a,
        t
    }
    function es(e, t, i, s) {
        return e = Nt(7, e, s, t),
        e.lanes = i,
        e
    }
    function Lu(e, t, i) {
        return e = Nt(6, e, null, t),
        e.lanes = i,
        e
    }
    function Zu(e, t, i) {
        return t = Nt(4, e.children !== null ? e.children : [], e.key, t),
        t.lanes = i,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    var zs = []
      , Ms = 0
      , ha = null
      , va = 0
      , Kt = []
      , Jt = 0
      , ts = null
      , oi = 1
      , yi = "";
    function is(e, t) {
        zs[Ms++] = va,
        zs[Ms++] = ha,
        ha = e,
        va = t
    }
    function Ed(e, t, i) {
        Kt[Jt++] = oi,
        Kt[Jt++] = yi,
        Kt[Jt++] = ts,
        ts = e;
        var s = oi;
        e = yi;
        var n = 32 - Ae(s) - 1;
        s &= ~(1 << n),
        i += 1;
        var a = 32 - Ae(t) + n;
        if (30 < a) {
            var u = n - n % 5;
            a = (s & (1 << u) - 1).toString(32),
            s >>= u,
            n -= u,
            oi = 1 << 32 - Ae(t) + n | i << n | s,
            yi = a + e
        } else
            oi = 1 << a | i << n | s,
            yi = e
    }
    function Vu(e) {
        e.return !== null && (is(e, 1),
        Ed(e, 1, 0))
    }
    function Ku(e) {
        for (; e === ha; )
            ha = zs[--Ms],
            zs[Ms] = null,
            va = zs[--Ms],
            zs[Ms] = null;
        for (; e === ts; )
            ts = Kt[--Jt],
            Kt[Jt] = null,
            yi = Kt[--Jt],
            Kt[Jt] = null,
            oi = Kt[--Jt],
            Kt[Jt] = null
    }
    var qt = null
      , Ve = null
      , ze = !1
      , ss = null
      , si = !1
      , Ju = Error(r(519));
    function ns(e) {
        var t = Error(r(418, ""));
        throw gn(Zt(t, e)),
        Ju
    }
    function Ad(e) {
        var t = e.stateNode
          , i = e.type
          , s = e.memoizedProps;
        switch (t[vt] = e,
        t[Gt] = s,
        i) {
        case "dialog":
            Ge("cancel", t),
            Ge("close", t);
            break;
        case "iframe":
        case "object":
        case "embed":
            Ge("load", t);
            break;
        case "video":
        case "audio":
            for (i = 0; i < Yn.length; i++)
                Ge(Yn[i], t);
            break;
        case "source":
            Ge("error", t);
            break;
        case "img":
        case "image":
        case "link":
            Ge("error", t),
            Ge("load", t);
            break;
        case "details":
            Ge("toggle", t);
            break;
        case "input":
            Ge("invalid", t),
            wl(t, s.value, s.defaultValue, s.checked, s.defaultChecked, s.type, s.name, !0),
            na(t);
            break;
        case "select":
            Ge("invalid", t);
            break;
        case "textarea":
            Ge("invalid", t),
            Ll(t, s.value, s.defaultValue, s.children),
            na(t)
        }
        i = s.children,
        typeof i != "string" && typeof i != "number" && typeof i != "bigint" || t.textContent === "" + i || s.suppressHydrationWarning === !0 || L1(t.textContent, i) ? (s.popover != null && (Ge("beforetoggle", t),
        Ge("toggle", t)),
        s.onScroll != null && Ge("scroll", t),
        s.onScrollEnd != null && Ge("scrollend", t),
        s.onClick != null && (t.onclick = Ia),
        t = !0) : t = !1,
        t || ns(e)
    }
    function Dd(e) {
        for (qt = e.return; qt; )
            switch (qt.tag) {
            case 5:
            case 13:
                si = !1;
                return;
            case 27:
            case 3:
                si = !0;
                return;
            default:
                qt = qt.return
            }
    }
    function fn(e) {
        if (e !== qt)
            return !1;
        if (!ze)
            return Dd(e),
            ze = !0,
            !1;
        var t = e.tag, i;
        if ((i = t !== 3 && t !== 27) && ((i = t === 5) && (i = e.type,
        i = !(i !== "form" && i !== "button") || rl(e.type, e.memoizedProps)),
        i = !i),
        i && Ve && ns(e),
        Dd(e),
        t === 13) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(r(317));
            e: {
                for (e = e.nextSibling,
                t = 0; e; ) {
                    if (e.nodeType === 8)
                        if (i = e.data,
                        i === "/$") {
                            if (t === 0) {
                                Ve = ti(e.nextSibling);
                                break e
                            }
                            t--
                        } else
                            i !== "$" && i !== "$!" && i !== "$?" || t++;
                    e = e.nextSibling
                }
                Ve = null
            }
        } else
            t === 27 ? (t = Ve,
            Qi(e.type) ? (e = ml,
            ml = null,
            Ve = e) : Ve = t) : Ve = qt ? ti(e.stateNode.nextSibling) : null;
        return !0
    }
    function mn() {
        Ve = qt = null,
        ze = !1
    }
    function zd() {
        var e = ss;
        return e !== null && (At === null ? At = e : At.push.apply(At, e),
        ss = null),
        e
    }
    function gn(e) {
        ss === null ? ss = [e] : ss.push(e)
    }
    var $u = _(null)
      , as = null
      , fi = null;
    function Di(e, t, i) {
        N($u, t._currentValue),
        t._currentValue = i
    }
    function mi(e) {
        e._currentValue = $u.current,
        A($u)
    }
    function Wu(e, t, i) {
        for (; e !== null; ) {
            var s = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t,
            s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t),
            e === i)
                break;
            e = e.return
        }
    }
    function Fu(e, t, i, s) {
        var n = e.child;
        for (n !== null && (n.return = e); n !== null; ) {
            var a = n.dependencies;
            if (a !== null) {
                var u = n.child;
                a = a.firstContext;
                e: for (; a !== null; ) {
                    var c = a;
                    a = n;
                    for (var d = 0; d < t.length; d++)
                        if (c.context === t[d]) {
                            a.lanes |= i,
                            c = a.alternate,
                            c !== null && (c.lanes |= i),
                            Wu(a.return, i, e),
                            s || (u = null);
                            break e
                        }
                    a = c.next
                }
            } else if (n.tag === 18) {
                if (u = n.return,
                u === null)
                    throw Error(r(341));
                u.lanes |= i,
                a = u.alternate,
                a !== null && (a.lanes |= i),
                Wu(u, i, e),
                u = null
            } else
                u = n.child;
            if (u !== null)
                u.return = n;
            else
                for (u = n; u !== null; ) {
                    if (u === e) {
                        u = null;
                        break
                    }
                    if (n = u.sibling,
                    n !== null) {
                        n.return = u.return,
                        u = n;
                        break
                    }
                    u = u.return
                }
            n = u
        }
    }
    function pn(e, t, i, s) {
        e = null;
        for (var n = t, a = !1; n !== null; ) {
            if (!a) {
                if ((n.flags & 524288) !== 0)
                    a = !0;
                else if ((n.flags & 262144) !== 0)
                    break
            }
            if (n.tag === 10) {
                var u = n.alternate;
                if (u === null)
                    throw Error(r(387));
                if (u = u.memoizedProps,
                u !== null) {
                    var c = n.type;
                    Ot(n.pendingProps.value, u.value) || (e !== null ? e.push(c) : e = [c])
                }
            } else if (n === ot.current) {
                if (u = n.alternate,
                u === null)
                    throw Error(r(387));
                u.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Zn) : e = [Zn])
            }
            n = n.return
        }
        e !== null && Fu(t, e, i, s),
        t.flags |= 262144
    }
    function ba(e) {
        for (e = e.firstContext; e !== null; ) {
            if (!Ot(e.context._currentValue, e.memoizedValue))
                return !0;
            e = e.next
        }
        return !1
    }
    function us(e) {
        as = e,
        fi = null,
        e = e.dependencies,
        e !== null && (e.firstContext = null)
    }
    function bt(e) {
        return Md(as, e)
    }
    function _a(e, t) {
        return as === null && us(e),
        Md(e, t)
    }
    function Md(e, t) {
        var i = t._currentValue;
        if (t = {
            context: t,
            memoizedValue: i,
            next: null
        },
        fi === null) {
            if (e === null)
                throw Error(r(308));
            fi = t,
            e.dependencies = {
                lanes: 0,
                firstContext: t
            },
            e.flags |= 524288
        } else
            fi = fi.next = t;
        return i
    }
    var z0 = typeof AbortController < "u" ? AbortController : function() {
        var e = []
          , t = this.signal = {
            aborted: !1,
            addEventListener: function(i, s) {
                e.push(s)
            }
        };
        this.abort = function() {
            t.aborted = !0,
            e.forEach(function(i) {
                return i()
            })
        }
    }
      , M0 = q.unstable_scheduleCallback
      , O0 = q.unstable_NormalPriority
      , nt = {
        $$typeof: Y,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Iu() {
        return {
            controller: new z0,
            data: new Map,
            refCount: 0
        }
    }
    function hn(e) {
        e.refCount--,
        e.refCount === 0 && M0(O0, function() {
            e.controller.abort()
        })
    }
    var vn = null
      , Pu = 0
      , Os = 0
      , Ns = null;
    function N0(e, t) {
        if (vn === null) {
            var i = vn = [];
            Pu = 0,
            Os = tl(),
            Ns = {
                status: "pending",
                value: void 0,
                then: function(s) {
                    i.push(s)
                }
            }
        }
        return Pu++,
        t.then(Od, Od),
        t
    }
    function Od() {
        if (--Pu === 0 && vn !== null) {
            Ns !== null && (Ns.status = "fulfilled");
            var e = vn;
            vn = null,
            Os = 0,
            Ns = null;
            for (var t = 0; t < e.length; t++)
                (0,
                e[t])()
        }
    }
    function R0(e, t) {
        var i = []
          , s = {
            status: "pending",
            value: null,
            reason: null,
            then: function(n) {
                i.push(n)
            }
        };
        return e.then(function() {
            s.status = "fulfilled",
            s.value = t;
            for (var n = 0; n < i.length; n++)
                (0,
                i[n])(t)
        }, function(n) {
            for (s.status = "rejected",
            s.reason = n,
            n = 0; n < i.length; n++)
                (0,
                i[n])(void 0)
        }),
        s
    }
    var Nd = y.S;
    y.S = function(e, t) {
        typeof t == "object" && t !== null && typeof t.then == "function" && N0(e, t),
        Nd !== null && Nd(e, t)
    }
    ;
    var cs = _(null);
    function ec() {
        var e = cs.current;
        return e !== null ? e : we.pooledCache
    }
    function qa(e, t) {
        t === null ? N(cs, cs.current) : N(cs, t.pool)
    }
    function Rd() {
        var e = ec();
        return e === null ? null : {
            parent: nt._currentValue,
            pool: e
        }
    }
    var bn = Error(r(460))
      , Cd = Error(r(474))
      , Sa = Error(r(542))
      , tc = {
        then: function() {}
    };
    function Bd(e) {
        return e = e.status,
        e === "fulfilled" || e === "rejected"
    }
    function Ga() {}
    function jd(e, t, i) {
        switch (i = e[i],
        i === void 0 ? e.push(t) : i !== t && (t.then(Ga, Ga),
        t = i),
        t.status) {
        case "fulfilled":
            return t.value;
        case "rejected":
            throw e = t.reason,
            Hd(e),
            e;
        default:
            if (typeof t.status == "string")
                t.then(Ga, Ga);
            else {
                if (e = we,
                e !== null && 100 < e.shellSuspendCounter)
                    throw Error(r(482));
                e = t,
                e.status = "pending",
                e.then(function(s) {
                    if (t.status === "pending") {
                        var n = t;
                        n.status = "fulfilled",
                        n.value = s
                    }
                }, function(s) {
                    if (t.status === "pending") {
                        var n = t;
                        n.status = "rejected",
                        n.reason = s
                    }
                })
            }
            switch (t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw e = t.reason,
                Hd(e),
                e
            }
            throw _n = t,
            bn
        }
    }
    var _n = null;
    function Ud() {
        if (_n === null)
            throw Error(r(459));
        var e = _n;
        return _n = null,
        e
    }
    function Hd(e) {
        if (e === bn || e === Sa)
            throw Error(r(483))
    }
    var zi = !1;
    function ic(e) {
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
        }
    }
    function sc(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null
        })
    }
    function Mi(e) {
        return {
            lane: e,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function Oi(e, t, i) {
        var s = e.updateQueue;
        if (s === null)
            return null;
        if (s = s.shared,
        (Re & 2) !== 0) {
            var n = s.pending;
            return n === null ? t.next = t : (t.next = n.next,
            n.next = t),
            s.pending = t,
            t = ga(e),
            xd(e, null, i),
            t
        }
        return ma(e, s, t, i),
        ga(e)
    }
    function qn(e, t, i) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        (i & 4194048) !== 0)) {
            var s = t.lanes;
            s &= e.pendingLanes,
            i |= s,
            t.lanes = i,
            ta(e, i)
        }
    }
    function nc(e, t) {
        var i = e.updateQueue
          , s = e.alternate;
        if (s !== null && (s = s.updateQueue,
        i === s)) {
            var n = null
              , a = null;
            if (i = i.firstBaseUpdate,
            i !== null) {
                do {
                    var u = {
                        lane: i.lane,
                        tag: i.tag,
                        payload: i.payload,
                        callback: null,
                        next: null
                    };
                    a === null ? n = a = u : a = a.next = u,
                    i = i.next
                } while (i !== null);
                a === null ? n = a = t : a = a.next = t
            } else
                n = a = t;
            i = {
                baseState: s.baseState,
                firstBaseUpdate: n,
                lastBaseUpdate: a,
                shared: s.shared,
                callbacks: s.callbacks
            },
            e.updateQueue = i;
            return
        }
        e = i.lastBaseUpdate,
        e === null ? i.firstBaseUpdate = t : e.next = t,
        i.lastBaseUpdate = t
    }
    var ac = !1;
    function Sn() {
        if (ac) {
            var e = Ns;
            if (e !== null)
                throw e
        }
    }
    function Gn(e, t, i, s) {
        ac = !1;
        var n = e.updateQueue;
        zi = !1;
        var a = n.firstBaseUpdate
          , u = n.lastBaseUpdate
          , c = n.shared.pending;
        if (c !== null) {
            n.shared.pending = null;
            var d = c
              , g = d.next;
            d.next = null,
            u === null ? a = g : u.next = g,
            u = d;
            var G = e.alternate;
            G !== null && (G = G.updateQueue,
            c = G.lastBaseUpdate,
            c !== u && (c === null ? G.firstBaseUpdate = g : c.next = g,
            G.lastBaseUpdate = d))
        }
        if (a !== null) {
            var T = n.baseState;
            u = 0,
            G = g = d = null,
            c = a;
            do {
                var h = c.lane & -536870913
                  , v = h !== c.lane;
                if (v ? (Te & h) === h : (s & h) === h) {
                    h !== 0 && h === Os && (ac = !0),
                    G !== null && (G = G.next = {
                        lane: 0,
                        tag: c.tag,
                        payload: c.payload,
                        callback: null,
                        next: null
                    });
                    e: {
                        var ae = e
                          , ee = c;
                        h = t;
                        var He = i;
                        switch (ee.tag) {
                        case 1:
                            if (ae = ee.payload,
                            typeof ae == "function") {
                                T = ae.call(He, T, h);
                                break e
                            }
                            T = ae;
                            break e;
                        case 3:
                            ae.flags = ae.flags & -65537 | 128;
                        case 0:
                            if (ae = ee.payload,
                            h = typeof ae == "function" ? ae.call(He, T, h) : ae,
                            h == null)
                                break e;
                            T = R({}, T, h);
                            break e;
                        case 2:
                            zi = !0
                        }
                    }
                    h = c.callback,
                    h !== null && (e.flags |= 64,
                    v && (e.flags |= 8192),
                    v = n.callbacks,
                    v === null ? n.callbacks = [h] : v.push(h))
                } else
                    v = {
                        lane: h,
                        tag: c.tag,
                        payload: c.payload,
                        callback: c.callback,
                        next: null
                    },
                    G === null ? (g = G = v,
                    d = T) : G = G.next = v,
                    u |= h;
                if (c = c.next,
                c === null) {
                    if (c = n.shared.pending,
                    c === null)
                        break;
                    v = c,
                    c = v.next,
                    v.next = null,
                    n.lastBaseUpdate = v,
                    n.shared.pending = null
                }
            } while (!0);
            G === null && (d = T),
            n.baseState = d,
            n.firstBaseUpdate = g,
            n.lastBaseUpdate = G,
            a === null && (n.shared.lanes = 0),
            Yi |= u,
            e.lanes = u,
            e.memoizedState = T
        }
    }
    function Yd(e, t) {
        if (typeof e != "function")
            throw Error(r(191, e));
        e.call(t)
    }
    function Xd(e, t) {
        var i = e.callbacks;
        if (i !== null)
            for (e.callbacks = null,
            e = 0; e < i.length; e++)
                Yd(i[e], t)
    }
    var Rs = _(null)
      , xa = _(0);
    function kd(e, t) {
        e = qi,
        N(xa, e),
        N(Rs, t),
        qi = e | t.baseLanes
    }
    function uc() {
        N(xa, qi),
        N(Rs, Rs.current)
    }
    function cc() {
        qi = xa.current,
        A(Rs),
        A(xa)
    }
    var Ni = 0
      , he = null
      , je = null
      , Ie = null
      , Ta = !1
      , Cs = !1
      , ls = !1
      , Ea = 0
      , xn = 0
      , Bs = null
      , C0 = 0;
    function Je() {
        throw Error(r(321))
    }
    function lc(e, t) {
        if (t === null)
            return !1;
        for (var i = 0; i < t.length && i < e.length; i++)
            if (!Ot(e[i], t[i]))
                return !1;
        return !0
    }
    function dc(e, t, i, s, n, a) {
        return Ni = a,
        he = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        y.H = e === null || e.memoizedState === null ? xr : Tr,
        ls = !1,
        a = i(s, n),
        ls = !1,
        Cs && (a = Qd(t, i, s, n)),
        wd(e),
        a
    }
    function wd(e) {
        y.H = Na;
        var t = je !== null && je.next !== null;
        if (Ni = 0,
        Ie = je = he = null,
        Ta = !1,
        xn = 0,
        Bs = null,
        t)
            throw Error(r(300));
        e === null || lt || (e = e.dependencies,
        e !== null && ba(e) && (lt = !0))
    }
    function Qd(e, t, i, s) {
        he = e;
        var n = 0;
        do {
            if (Cs && (Bs = null),
            xn = 0,
            Cs = !1,
            25 <= n)
                throw Error(r(301));
            if (n += 1,
            Ie = je = null,
            e.updateQueue != null) {
                var a = e.updateQueue;
                a.lastEffect = null,
                a.events = null,
                a.stores = null,
                a.memoCache != null && (a.memoCache.index = 0)
            }
            y.H = k0,
            a = t(i, s)
        } while (Cs);
        return a
    }
    function B0() {
        var e = y.H
          , t = e.useState()[0];
        return t = typeof t.then == "function" ? Tn(t) : t,
        e = e.useState()[0],
        (je !== null ? je.memoizedState : null) !== e && (he.flags |= 1024),
        t
    }
    function rc() {
        var e = Ea !== 0;
        return Ea = 0,
        e
    }
    function oc(e, t, i) {
        t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~i
    }
    function yc(e) {
        if (Ta) {
            for (e = e.memoizedState; e !== null; ) {
                var t = e.queue;
                t !== null && (t.pending = null),
                e = e.next
            }
            Ta = !1
        }
        Ni = 0,
        Ie = je = he = null,
        Cs = !1,
        xn = Ea = 0,
        Bs = null
    }
    function Tt() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ie === null ? he.memoizedState = Ie = e : Ie = Ie.next = e,
        Ie
    }
    function Pe() {
        if (je === null) {
            var e = he.alternate;
            e = e !== null ? e.memoizedState : null
        } else
            e = je.next;
        var t = Ie === null ? he.memoizedState : Ie.next;
        if (t !== null)
            Ie = t,
            je = e;
        else {
            if (e === null)
                throw he.alternate === null ? Error(r(467)) : Error(r(310));
            je = e,
            e = {
                memoizedState: je.memoizedState,
                baseState: je.baseState,
                baseQueue: je.baseQueue,
                queue: je.queue,
                next: null
            },
            Ie === null ? he.memoizedState = Ie = e : Ie = Ie.next = e
        }
        return Ie
    }
    function fc() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function Tn(e) {
        var t = xn;
        return xn += 1,
        Bs === null && (Bs = []),
        e = jd(Bs, e, t),
        t = he,
        (Ie === null ? t.memoizedState : Ie.next) === null && (t = t.alternate,
        y.H = t === null || t.memoizedState === null ? xr : Tr),
        e
    }
    function Aa(e) {
        if (e !== null && typeof e == "object") {
            if (typeof e.then == "function")
                return Tn(e);
            if (e.$$typeof === Y)
                return bt(e)
        }
        throw Error(r(438, String(e)))
    }
    function mc(e) {
        var t = null
          , i = he.updateQueue;
        if (i !== null && (t = i.memoCache),
        t == null) {
            var s = he.alternate;
            s !== null && (s = s.updateQueue,
            s !== null && (s = s.memoCache,
            s != null && (t = {
                data: s.data.map(function(n) {
                    return n.slice()
                }),
                index: 0
            })))
        }
        if (t == null && (t = {
            data: [],
            index: 0
        }),
        i === null && (i = fc(),
        he.updateQueue = i),
        i.memoCache = t,
        i = t.data[t.index],
        i === void 0)
            for (i = t.data[t.index] = Array(e),
            s = 0; s < e; s++)
                i[s] = re;
        return t.index++,
        i
    }
    function gi(e, t) {
        return typeof t == "function" ? t(e) : t
    }
    function Da(e) {
        var t = Pe();
        return gc(t, je, e)
    }
    function gc(e, t, i) {
        var s = e.queue;
        if (s === null)
            throw Error(r(311));
        s.lastRenderedReducer = i;
        var n = e.baseQueue
          , a = s.pending;
        if (a !== null) {
            if (n !== null) {
                var u = n.next;
                n.next = a.next,
                a.next = u
            }
            t.baseQueue = n = a,
            s.pending = null
        }
        if (a = e.baseState,
        n === null)
            e.memoizedState = a;
        else {
            t = n.next;
            var c = u = null
              , d = null
              , g = t
              , G = !1;
            do {
                var T = g.lane & -536870913;
                if (T !== g.lane ? (Te & T) === T : (Ni & T) === T) {
                    var h = g.revertLane;
                    if (h === 0)
                        d !== null && (d = d.next = {
                            lane: 0,
                            revertLane: 0,
                            action: g.action,
                            hasEagerState: g.hasEagerState,
                            eagerState: g.eagerState,
                            next: null
                        }),
                        T === Os && (G = !0);
                    else if ((Ni & h) === h) {
                        g = g.next,
                        h === Os && (G = !0);
                        continue
                    } else
                        T = {
                            lane: 0,
                            revertLane: g.revertLane,
                            action: g.action,
                            hasEagerState: g.hasEagerState,
                            eagerState: g.eagerState,
                            next: null
                        },
                        d === null ? (c = d = T,
                        u = a) : d = d.next = T,
                        he.lanes |= h,
                        Yi |= h;
                    T = g.action,
                    ls && i(a, T),
                    a = g.hasEagerState ? g.eagerState : i(a, T)
                } else
                    h = {
                        lane: T,
                        revertLane: g.revertLane,
                        action: g.action,
                        hasEagerState: g.hasEagerState,
                        eagerState: g.eagerState,
                        next: null
                    },
                    d === null ? (c = d = h,
                    u = a) : d = d.next = h,
                    he.lanes |= T,
                    Yi |= T;
                g = g.next
            } while (g !== null && g !== t);
            if (d === null ? u = a : d.next = c,
            !Ot(a, e.memoizedState) && (lt = !0,
            G && (i = Ns,
            i !== null)))
                throw i;
            e.memoizedState = a,
            e.baseState = u,
            e.baseQueue = d,
            s.lastRenderedState = a
        }
        return n === null && (s.lanes = 0),
        [e.memoizedState, s.dispatch]
    }
    function pc(e) {
        var t = Pe()
          , i = t.queue;
        if (i === null)
            throw Error(r(311));
        i.lastRenderedReducer = e;
        var s = i.dispatch
          , n = i.pending
          , a = t.memoizedState;
        if (n !== null) {
            i.pending = null;
            var u = n = n.next;
            do
                a = e(a, u.action),
                u = u.next;
            while (u !== n);
            Ot(a, t.memoizedState) || (lt = !0),
            t.memoizedState = a,
            t.baseQueue === null && (t.baseState = a),
            i.lastRenderedState = a
        }
        return [a, s]
    }
    function Ld(e, t, i) {
        var s = he
          , n = Pe()
          , a = ze;
        if (a) {
            if (i === void 0)
                throw Error(r(407));
            i = i()
        } else
            i = t();
        var u = !Ot((je || n).memoizedState, i);
        u && (n.memoizedState = i,
        lt = !0),
        n = n.queue;
        var c = Kd.bind(null, s, n, e);
        if (En(2048, 8, c, [e]),
        n.getSnapshot !== t || u || Ie !== null && Ie.memoizedState.tag & 1) {
            if (s.flags |= 2048,
            js(9, za(), Vd.bind(null, s, n, i, t), null),
            we === null)
                throw Error(r(349));
            a || (Ni & 124) !== 0 || Zd(s, t, i)
        }
        return i
    }
    function Zd(e, t, i) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: i
        },
        t = he.updateQueue,
        t === null ? (t = fc(),
        he.updateQueue = t,
        t.stores = [e]) : (i = t.stores,
        i === null ? t.stores = [e] : i.push(e))
    }
    function Vd(e, t, i, s) {
        t.value = i,
        t.getSnapshot = s,
        Jd(t) && $d(e)
    }
    function Kd(e, t, i) {
        return i(function() {
            Jd(t) && $d(e)
        })
    }
    function Jd(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var i = t();
            return !Ot(e, i)
        } catch {
            return !0
        }
    }
    function $d(e) {
        var t = As(e, 2);
        t !== null && Ut(t, e, 2)
    }
    function hc(e) {
        var t = Tt();
        if (typeof e == "function") {
            var i = e;
            if (e = i(),
            ls) {
                qe(!0);
                try {
                    i()
                } finally {
                    qe(!1)
                }
            }
        }
        return t.memoizedState = t.baseState = e,
        t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: gi,
            lastRenderedState: e
        },
        t
    }
    function Wd(e, t, i, s) {
        return e.baseState = i,
        gc(e, je, typeof s == "function" ? s : gi)
    }
    function j0(e, t, i, s, n) {
        if (Oa(e))
            throw Error(r(485));
        if (e = t.action,
        e !== null) {
            var a = {
                payload: n,
                action: e,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(u) {
                    a.listeners.push(u)
                }
            };
            y.T !== null ? i(!0) : a.isTransition = !1,
            s(a),
            i = t.pending,
            i === null ? (a.next = t.pending = a,
            Fd(t, a)) : (a.next = i.next,
            t.pending = i.next = a)
        }
    }
    function Fd(e, t) {
        var i = t.action
          , s = t.payload
          , n = e.state;
        if (t.isTransition) {
            var a = y.T
              , u = {};
            y.T = u;
            try {
                var c = i(n, s)
                  , d = y.S;
                d !== null && d(u, c),
                Id(e, t, c)
            } catch (g) {
                vc(e, t, g)
            } finally {
                y.T = a
            }
        } else
            try {
                a = i(n, s),
                Id(e, t, a)
            } catch (g) {
                vc(e, t, g)
            }
    }
    function Id(e, t, i) {
        i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(function(s) {
            Pd(e, t, s)
        }, function(s) {
            return vc(e, t, s)
        }) : Pd(e, t, i)
    }
    function Pd(e, t, i) {
        t.status = "fulfilled",
        t.value = i,
        er(t),
        e.state = i,
        t = e.pending,
        t !== null && (i = t.next,
        i === t ? e.pending = null : (i = i.next,
        t.next = i,
        Fd(e, i)))
    }
    function vc(e, t, i) {
        var s = e.pending;
        if (e.pending = null,
        s !== null) {
            s = s.next;
            do
                t.status = "rejected",
                t.reason = i,
                er(t),
                t = t.next;
            while (t !== s)
        }
        e.action = null
    }
    function er(e) {
        e = e.listeners;
        for (var t = 0; t < e.length; t++)
            (0,
            e[t])()
    }
    function tr(e, t) {
        return t
    }
    function ir(e, t) {
        if (ze) {
            var i = we.formState;
            if (i !== null) {
                e: {
                    var s = he;
                    if (ze) {
                        if (Ve) {
                            t: {
                                for (var n = Ve, a = si; n.nodeType !== 8; ) {
                                    if (!a) {
                                        n = null;
                                        break t
                                    }
                                    if (n = ti(n.nextSibling),
                                    n === null) {
                                        n = null;
                                        break t
                                    }
                                }
                                a = n.data,
                                n = a === "F!" || a === "F" ? n : null
                            }
                            if (n) {
                                Ve = ti(n.nextSibling),
                                s = n.data === "F!";
                                break e
                            }
                        }
                        ns(s)
                    }
                    s = !1
                }
                s && (t = i[0])
            }
        }
        return i = Tt(),
        i.memoizedState = i.baseState = t,
        s = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: tr,
            lastRenderedState: t
        },
        i.queue = s,
        i = qr.bind(null, he, s),
        s.dispatch = i,
        s = hc(!1),
        a = Gc.bind(null, he, !1, s.queue),
        s = Tt(),
        n = {
            state: t,
            dispatch: null,
            action: e,
            pending: null
        },
        s.queue = n,
        i = j0.bind(null, he, n, a, i),
        n.dispatch = i,
        s.memoizedState = e,
        [t, i, !1]
    }
    function sr(e) {
        var t = Pe();
        return nr(t, je, e)
    }
    function nr(e, t, i) {
        if (t = gc(e, t, tr)[0],
        e = Da(gi)[0],
        typeof t == "object" && t !== null && typeof t.then == "function")
            try {
                var s = Tn(t)
            } catch (u) {
                throw u === bn ? Sa : u
            }
        else
            s = t;
        t = Pe();
        var n = t.queue
          , a = n.dispatch;
        return i !== t.memoizedState && (he.flags |= 2048,
        js(9, za(), U0.bind(null, n, i), null)),
        [s, a, e]
    }
    function U0(e, t) {
        e.action = t
    }
    function ar(e) {
        var t = Pe()
          , i = je;
        if (i !== null)
            return nr(t, i, e);
        Pe(),
        t = t.memoizedState,
        i = Pe();
        var s = i.queue.dispatch;
        return i.memoizedState = e,
        [t, s, !1]
    }
    function js(e, t, i, s) {
        return e = {
            tag: e,
            create: i,
            deps: s,
            inst: t,
            next: null
        },
        t = he.updateQueue,
        t === null && (t = fc(),
        he.updateQueue = t),
        i = t.lastEffect,
        i === null ? t.lastEffect = e.next = e : (s = i.next,
        i.next = e,
        e.next = s,
        t.lastEffect = e),
        e
    }
    function za() {
        return {
            destroy: void 0,
            resource: void 0
        }
    }
    function ur() {
        return Pe().memoizedState
    }
    function Ma(e, t, i, s) {
        var n = Tt();
        s = s === void 0 ? null : s,
        he.flags |= e,
        n.memoizedState = js(1 | t, za(), i, s)
    }
    function En(e, t, i, s) {
        var n = Pe();
        s = s === void 0 ? null : s;
        var a = n.memoizedState.inst;
        je !== null && s !== null && lc(s, je.memoizedState.deps) ? n.memoizedState = js(t, a, i, s) : (he.flags |= e,
        n.memoizedState = js(1 | t, a, i, s))
    }
    function cr(e, t) {
        Ma(8390656, 8, e, t)
    }
    function lr(e, t) {
        En(2048, 8, e, t)
    }
    function dr(e, t) {
        return En(4, 2, e, t)
    }
    function rr(e, t) {
        return En(4, 4, e, t)
    }
    function or(e, t) {
        if (typeof t == "function") {
            e = e();
            var i = t(e);
            return function() {
                typeof i == "function" ? i() : t(null)
            }
        }
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function yr(e, t, i) {
        i = i != null ? i.concat([e]) : null,
        En(4, 4, or.bind(null, t, e), i)
    }
    function bc() {}
    function fr(e, t) {
        var i = Pe();
        t = t === void 0 ? null : t;
        var s = i.memoizedState;
        return t !== null && lc(t, s[1]) ? s[0] : (i.memoizedState = [e, t],
        e)
    }
    function mr(e, t) {
        var i = Pe();
        t = t === void 0 ? null : t;
        var s = i.memoizedState;
        if (t !== null && lc(t, s[1]))
            return s[0];
        if (s = e(),
        ls) {
            qe(!0);
            try {
                e()
            } finally {
                qe(!1)
            }
        }
        return i.memoizedState = [s, t],
        s
    }
    function _c(e, t, i) {
        return i === void 0 || (Ni & 1073741824) !== 0 ? e.memoizedState = t : (e.memoizedState = i,
        e = h1(),
        he.lanes |= e,
        Yi |= e,
        i)
    }
    function gr(e, t, i, s) {
        return Ot(i, t) ? i : Rs.current !== null ? (e = _c(e, i, s),
        Ot(e, t) || (lt = !0),
        e) : (Ni & 42) === 0 ? (lt = !0,
        e.memoizedState = i) : (e = h1(),
        he.lanes |= e,
        Yi |= e,
        t)
    }
    function pr(e, t, i, s, n) {
        var a = S.p;
        S.p = a !== 0 && 8 > a ? a : 8;
        var u = y.T
          , c = {};
        y.T = c,
        Gc(e, !1, t, i);
        try {
            var d = n()
              , g = y.S;
            if (g !== null && g(c, d),
            d !== null && typeof d == "object" && typeof d.then == "function") {
                var G = R0(d, s);
                An(e, t, G, jt(e))
            } else
                An(e, t, s, jt(e))
        } catch (T) {
            An(e, t, {
                then: function() {},
                status: "rejected",
                reason: T
            }, jt())
        } finally {
            S.p = a,
            y.T = u
        }
    }
    function H0() {}
    function qc(e, t, i, s) {
        if (e.tag !== 5)
            throw Error(r(476));
        var n = hr(e).queue;
        pr(e, n, t, O, i === null ? H0 : function() {
            return vr(e),
            i(s)
        }
        )
    }
    function hr(e) {
        var t = e.memoizedState;
        if (t !== null)
            return t;
        t = {
            memoizedState: O,
            baseState: O,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: gi,
                lastRenderedState: O
            },
            next: null
        };
        var i = {};
        return t.next = {
            memoizedState: i,
            baseState: i,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: gi,
                lastRenderedState: i
            },
            next: null
        },
        e.memoizedState = t,
        e = e.alternate,
        e !== null && (e.memoizedState = t),
        t
    }
    function vr(e) {
        var t = hr(e).next.queue;
        An(e, t, {}, jt())
    }
    function Sc() {
        return bt(Zn)
    }
    function br() {
        return Pe().memoizedState
    }
    function _r() {
        return Pe().memoizedState
    }
    function Y0(e) {
        for (var t = e.return; t !== null; ) {
            switch (t.tag) {
            case 24:
            case 3:
                var i = jt();
                e = Mi(i);
                var s = Oi(t, e, i);
                s !== null && (Ut(s, t, i),
                qn(s, t, i)),
                t = {
                    cache: Iu()
                },
                e.payload = t;
                return
            }
            t = t.return
        }
    }
    function X0(e, t, i) {
        var s = jt();
        i = {
            lane: s,
            revertLane: 0,
            action: i,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Oa(e) ? Sr(t, i) : (i = wu(e, t, i, s),
        i !== null && (Ut(i, e, s),
        Gr(i, t, s)))
    }
    function qr(e, t, i) {
        var s = jt();
        An(e, t, i, s)
    }
    function An(e, t, i, s) {
        var n = {
            lane: s,
            revertLane: 0,
            action: i,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Oa(e))
            Sr(t, n);
        else {
            var a = e.alternate;
            if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer,
            a !== null))
                try {
                    var u = t.lastRenderedState
                      , c = a(u, i);
                    if (n.hasEagerState = !0,
                    n.eagerState = c,
                    Ot(c, u))
                        return ma(e, t, n, 0),
                        we === null && fa(),
                        !1
                } catch {} finally {}
            if (i = wu(e, t, n, s),
            i !== null)
                return Ut(i, e, s),
                Gr(i, t, s),
                !0
        }
        return !1
    }
    function Gc(e, t, i, s) {
        if (s = {
            lane: 2,
            revertLane: tl(),
            action: s,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Oa(e)) {
            if (t)
                throw Error(r(479))
        } else
            t = wu(e, i, s, 2),
            t !== null && Ut(t, e, 2)
    }
    function Oa(e) {
        var t = e.alternate;
        return e === he || t !== null && t === he
    }
    function Sr(e, t) {
        Cs = Ta = !0;
        var i = e.pending;
        i === null ? t.next = t : (t.next = i.next,
        i.next = t),
        e.pending = t
    }
    function Gr(e, t, i) {
        if ((i & 4194048) !== 0) {
            var s = t.lanes;
            s &= e.pendingLanes,
            i |= s,
            t.lanes = i,
            ta(e, i)
        }
    }
    var Na = {
        readContext: bt,
        use: Aa,
        useCallback: Je,
        useContext: Je,
        useEffect: Je,
        useImperativeHandle: Je,
        useLayoutEffect: Je,
        useInsertionEffect: Je,
        useMemo: Je,
        useReducer: Je,
        useRef: Je,
        useState: Je,
        useDebugValue: Je,
        useDeferredValue: Je,
        useTransition: Je,
        useSyncExternalStore: Je,
        useId: Je,
        useHostTransitionStatus: Je,
        useFormState: Je,
        useActionState: Je,
        useOptimistic: Je,
        useMemoCache: Je,
        useCacheRefresh: Je
    }
      , xr = {
        readContext: bt,
        use: Aa,
        useCallback: function(e, t) {
            return Tt().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: bt,
        useEffect: cr,
        useImperativeHandle: function(e, t, i) {
            i = i != null ? i.concat([e]) : null,
            Ma(4194308, 4, or.bind(null, t, e), i)
        },
        useLayoutEffect: function(e, t) {
            return Ma(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            Ma(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var i = Tt();
            t = t === void 0 ? null : t;
            var s = e();
            if (ls) {
                qe(!0);
                try {
                    e()
                } finally {
                    qe(!1)
                }
            }
            return i.memoizedState = [s, t],
            s
        },
        useReducer: function(e, t, i) {
            var s = Tt();
            if (i !== void 0) {
                var n = i(t);
                if (ls) {
                    qe(!0);
                    try {
                        i(t)
                    } finally {
                        qe(!1)
                    }
                }
            } else
                n = t;
            return s.memoizedState = s.baseState = n,
            e = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: n
            },
            s.queue = e,
            e = e.dispatch = X0.bind(null, he, e),
            [s.memoizedState, e]
        },
        useRef: function(e) {
            var t = Tt();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: function(e) {
            e = hc(e);
            var t = e.queue
              , i = qr.bind(null, he, t);
            return t.dispatch = i,
            [e.memoizedState, i]
        },
        useDebugValue: bc,
        useDeferredValue: function(e, t) {
            var i = Tt();
            return _c(i, e, t)
        },
        useTransition: function() {
            var e = hc(!1);
            return e = pr.bind(null, he, e.queue, !0, !1),
            Tt().memoizedState = e,
            [!1, e]
        },
        useSyncExternalStore: function(e, t, i) {
            var s = he
              , n = Tt();
            if (ze) {
                if (i === void 0)
                    throw Error(r(407));
                i = i()
            } else {
                if (i = t(),
                we === null)
                    throw Error(r(349));
                (Te & 124) !== 0 || Zd(s, t, i)
            }
            n.memoizedState = i;
            var a = {
                value: i,
                getSnapshot: t
            };
            return n.queue = a,
            cr(Kd.bind(null, s, a, e), [e]),
            s.flags |= 2048,
            js(9, za(), Vd.bind(null, s, a, i, t), null),
            i
        },
        useId: function() {
            var e = Tt()
              , t = we.identifierPrefix;
            if (ze) {
                var i = yi
                  , s = oi;
                i = (s & ~(1 << 32 - Ae(s) - 1)).toString(32) + i,
                t = "«" + t + "R" + i,
                i = Ea++,
                0 < i && (t += "H" + i.toString(32)),
                t += "»"
            } else
                i = C0++,
                t = "«" + t + "r" + i.toString(32) + "»";
            return e.memoizedState = t
        },
        useHostTransitionStatus: Sc,
        useFormState: ir,
        useActionState: ir,
        useOptimistic: function(e) {
            var t = Tt();
            t.memoizedState = t.baseState = e;
            var i = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return t.queue = i,
            t = Gc.bind(null, he, !0, i),
            i.dispatch = t,
            [e, t]
        },
        useMemoCache: mc,
        useCacheRefresh: function() {
            return Tt().memoizedState = Y0.bind(null, he)
        }
    }
      , Tr = {
        readContext: bt,
        use: Aa,
        useCallback: fr,
        useContext: bt,
        useEffect: lr,
        useImperativeHandle: yr,
        useInsertionEffect: dr,
        useLayoutEffect: rr,
        useMemo: mr,
        useReducer: Da,
        useRef: ur,
        useState: function() {
            return Da(gi)
        },
        useDebugValue: bc,
        useDeferredValue: function(e, t) {
            var i = Pe();
            return gr(i, je.memoizedState, e, t)
        },
        useTransition: function() {
            var e = Da(gi)[0]
              , t = Pe().memoizedState;
            return [typeof e == "boolean" ? e : Tn(e), t]
        },
        useSyncExternalStore: Ld,
        useId: br,
        useHostTransitionStatus: Sc,
        useFormState: sr,
        useActionState: sr,
        useOptimistic: function(e, t) {
            var i = Pe();
            return Wd(i, je, e, t)
        },
        useMemoCache: mc,
        useCacheRefresh: _r
    }
      , k0 = {
        readContext: bt,
        use: Aa,
        useCallback: fr,
        useContext: bt,
        useEffect: lr,
        useImperativeHandle: yr,
        useInsertionEffect: dr,
        useLayoutEffect: rr,
        useMemo: mr,
        useReducer: pc,
        useRef: ur,
        useState: function() {
            return pc(gi)
        },
        useDebugValue: bc,
        useDeferredValue: function(e, t) {
            var i = Pe();
            return je === null ? _c(i, e, t) : gr(i, je.memoizedState, e, t)
        },
        useTransition: function() {
            var e = pc(gi)[0]
              , t = Pe().memoizedState;
            return [typeof e == "boolean" ? e : Tn(e), t]
        },
        useSyncExternalStore: Ld,
        useId: br,
        useHostTransitionStatus: Sc,
        useFormState: ar,
        useActionState: ar,
        useOptimistic: function(e, t) {
            var i = Pe();
            return je !== null ? Wd(i, je, e, t) : (i.baseState = e,
            [e, i.queue.dispatch])
        },
        useMemoCache: mc,
        useCacheRefresh: _r
    }
      , Us = null
      , Dn = 0;
    function Ra(e) {
        var t = Dn;
        return Dn += 1,
        Us === null && (Us = []),
        jd(Us, e, t)
    }
    function zn(e, t) {
        t = t.props.ref,
        e.ref = t !== void 0 ? t : null
    }
    function Ca(e, t) {
        throw t.$$typeof === J ? Error(r(525)) : (e = Object.prototype.toString.call(t),
        Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)))
    }
    function Er(e) {
        var t = e._init;
        return t(e._payload)
    }
    function Ar(e) {
        function t(f, o) {
            if (e) {
                var m = f.deletions;
                m === null ? (f.deletions = [o],
                f.flags |= 16) : m.push(o)
            }
        }
        function i(f, o) {
            if (!e)
                return null;
            for (; o !== null; )
                t(f, o),
                o = o.sibling;
            return null
        }
        function s(f) {
            for (var o = new Map; f !== null; )
                f.key !== null ? o.set(f.key, f) : o.set(f.index, f),
                f = f.sibling;
            return o
        }
        function n(f, o) {
            return f = ri(f, o),
            f.index = 0,
            f.sibling = null,
            f
        }
        function a(f, o, m) {
            return f.index = m,
            e ? (m = f.alternate,
            m !== null ? (m = m.index,
            m < o ? (f.flags |= 67108866,
            o) : m) : (f.flags |= 67108866,
            o)) : (f.flags |= 1048576,
            o)
        }
        function u(f) {
            return e && f.alternate === null && (f.flags |= 67108866),
            f
        }
        function c(f, o, m, x) {
            return o === null || o.tag !== 6 ? (o = Lu(m, f.mode, x),
            o.return = f,
            o) : (o = n(o, m),
            o.return = f,
            o)
        }
        function d(f, o, m, x) {
            var w = m.type;
            return w === Z ? G(f, o, m.props.children, x, m.key) : o !== null && (o.elementType === w || typeof w == "object" && w !== null && w.$$typeof === pe && Er(w) === o.type) ? (o = n(o, m.props),
            zn(o, m),
            o.return = f,
            o) : (o = pa(m.type, m.key, m.props, null, f.mode, x),
            zn(o, m),
            o.return = f,
            o)
        }
        function g(f, o, m, x) {
            return o === null || o.tag !== 4 || o.stateNode.containerInfo !== m.containerInfo || o.stateNode.implementation !== m.implementation ? (o = Zu(m, f.mode, x),
            o.return = f,
            o) : (o = n(o, m.children || []),
            o.return = f,
            o)
        }
        function G(f, o, m, x, w) {
            return o === null || o.tag !== 7 ? (o = es(m, f.mode, x, w),
            o.return = f,
            o) : (o = n(o, m),
            o.return = f,
            o)
        }
        function T(f, o, m) {
            if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
                return o = Lu("" + o, f.mode, m),
                o.return = f,
                o;
            if (typeof o == "object" && o !== null) {
                switch (o.$$typeof) {
                case X:
                    return m = pa(o.type, o.key, o.props, null, f.mode, m),
                    zn(m, o),
                    m.return = f,
                    m;
                case se:
                    return o = Zu(o, f.mode, m),
                    o.return = f,
                    o;
                case pe:
                    var x = o._init;
                    return o = x(o._payload),
                    T(f, o, m)
                }
                if (fe(o) || Me(o))
                    return o = es(o, f.mode, m, null),
                    o.return = f,
                    o;
                if (typeof o.then == "function")
                    return T(f, Ra(o), m);
                if (o.$$typeof === Y)
                    return T(f, _a(f, o), m);
                Ca(f, o)
            }
            return null
        }
        function h(f, o, m, x) {
            var w = o !== null ? o.key : null;
            if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
                return w !== null ? null : c(f, o, "" + m, x);
            if (typeof m == "object" && m !== null) {
                switch (m.$$typeof) {
                case X:
                    return m.key === w ? d(f, o, m, x) : null;
                case se:
                    return m.key === w ? g(f, o, m, x) : null;
                case pe:
                    return w = m._init,
                    m = w(m._payload),
                    h(f, o, m, x)
                }
                if (fe(m) || Me(m))
                    return w !== null ? null : G(f, o, m, x, null);
                if (typeof m.then == "function")
                    return h(f, o, Ra(m), x);
                if (m.$$typeof === Y)
                    return h(f, o, _a(f, m), x);
                Ca(f, m)
            }
            return null
        }
        function v(f, o, m, x, w) {
            if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
                return f = f.get(m) || null,
                c(o, f, "" + x, w);
            if (typeof x == "object" && x !== null) {
                switch (x.$$typeof) {
                case X:
                    return f = f.get(x.key === null ? m : x.key) || null,
                    d(o, f, x, w);
                case se:
                    return f = f.get(x.key === null ? m : x.key) || null,
                    g(o, f, x, w);
                case pe:
                    var be = x._init;
                    return x = be(x._payload),
                    v(f, o, m, x, w)
                }
                if (fe(x) || Me(x))
                    return f = f.get(m) || null,
                    G(o, f, x, w, null);
                if (typeof x.then == "function")
                    return v(f, o, m, Ra(x), w);
                if (x.$$typeof === Y)
                    return v(f, o, m, _a(o, x), w);
                Ca(o, x)
            }
            return null
        }
        function ae(f, o, m, x) {
            for (var w = null, be = null, W = o, te = o = 0, rt = null; W !== null && te < m.length; te++) {
                W.index > te ? (rt = W,
                W = null) : rt = W.sibling;
                var De = h(f, W, m[te], x);
                if (De === null) {
                    W === null && (W = rt);
                    break
                }
                e && W && De.alternate === null && t(f, W),
                o = a(De, o, te),
                be === null ? w = De : be.sibling = De,
                be = De,
                W = rt
            }
            if (te === m.length)
                return i(f, W),
                ze && is(f, te),
                w;
            if (W === null) {
                for (; te < m.length; te++)
                    W = T(f, m[te], x),
                    W !== null && (o = a(W, o, te),
                    be === null ? w = W : be.sibling = W,
                    be = W);
                return ze && is(f, te),
                w
            }
            for (W = s(W); te < m.length; te++)
                rt = v(W, f, te, m[te], x),
                rt !== null && (e && rt.alternate !== null && W.delete(rt.key === null ? te : rt.key),
                o = a(rt, o, te),
                be === null ? w = rt : be.sibling = rt,
                be = rt);
            return e && W.forEach(function(Ji) {
                return t(f, Ji)
            }),
            ze && is(f, te),
            w
        }
        function ee(f, o, m, x) {
            if (m == null)
                throw Error(r(151));
            for (var w = null, be = null, W = o, te = o = 0, rt = null, De = m.next(); W !== null && !De.done; te++,
            De = m.next()) {
                W.index > te ? (rt = W,
                W = null) : rt = W.sibling;
                var Ji = h(f, W, De.value, x);
                if (Ji === null) {
                    W === null && (W = rt);
                    break
                }
                e && W && Ji.alternate === null && t(f, W),
                o = a(Ji, o, te),
                be === null ? w = Ji : be.sibling = Ji,
                be = Ji,
                W = rt
            }
            if (De.done)
                return i(f, W),
                ze && is(f, te),
                w;
            if (W === null) {
                for (; !De.done; te++,
                De = m.next())
                    De = T(f, De.value, x),
                    De !== null && (o = a(De, o, te),
                    be === null ? w = De : be.sibling = De,
                    be = De);
                return ze && is(f, te),
                w
            }
            for (W = s(W); !De.done; te++,
            De = m.next())
                De = v(W, f, te, De.value, x),
                De !== null && (e && De.alternate !== null && W.delete(De.key === null ? te : De.key),
                o = a(De, o, te),
                be === null ? w = De : be.sibling = De,
                be = De);
            return e && W.forEach(function(w2) {
                return t(f, w2)
            }),
            ze && is(f, te),
            w
        }
        function He(f, o, m, x) {
            if (typeof m == "object" && m !== null && m.type === Z && m.key === null && (m = m.props.children),
            typeof m == "object" && m !== null) {
                switch (m.$$typeof) {
                case X:
                    e: {
                        for (var w = m.key; o !== null; ) {
                            if (o.key === w) {
                                if (w = m.type,
                                w === Z) {
                                    if (o.tag === 7) {
                                        i(f, o.sibling),
                                        x = n(o, m.props.children),
                                        x.return = f,
                                        f = x;
                                        break e
                                    }
                                } else if (o.elementType === w || typeof w == "object" && w !== null && w.$$typeof === pe && Er(w) === o.type) {
                                    i(f, o.sibling),
                                    x = n(o, m.props),
                                    zn(x, m),
                                    x.return = f,
                                    f = x;
                                    break e
                                }
                                i(f, o);
                                break
                            } else
                                t(f, o);
                            o = o.sibling
                        }
                        m.type === Z ? (x = es(m.props.children, f.mode, x, m.key),
                        x.return = f,
                        f = x) : (x = pa(m.type, m.key, m.props, null, f.mode, x),
                        zn(x, m),
                        x.return = f,
                        f = x)
                    }
                    return u(f);
                case se:
                    e: {
                        for (w = m.key; o !== null; ) {
                            if (o.key === w)
                                if (o.tag === 4 && o.stateNode.containerInfo === m.containerInfo && o.stateNode.implementation === m.implementation) {
                                    i(f, o.sibling),
                                    x = n(o, m.children || []),
                                    x.return = f,
                                    f = x;
                                    break e
                                } else {
                                    i(f, o);
                                    break
                                }
                            else
                                t(f, o);
                            o = o.sibling
                        }
                        x = Zu(m, f.mode, x),
                        x.return = f,
                        f = x
                    }
                    return u(f);
                case pe:
                    return w = m._init,
                    m = w(m._payload),
                    He(f, o, m, x)
                }
                if (fe(m))
                    return ae(f, o, m, x);
                if (Me(m)) {
                    if (w = Me(m),
                    typeof w != "function")
                        throw Error(r(150));
                    return m = w.call(m),
                    ee(f, o, m, x)
                }
                if (typeof m.then == "function")
                    return He(f, o, Ra(m), x);
                if (m.$$typeof === Y)
                    return He(f, o, _a(f, m), x);
                Ca(f, m)
            }
            return typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint" ? (m = "" + m,
            o !== null && o.tag === 6 ? (i(f, o.sibling),
            x = n(o, m),
            x.return = f,
            f = x) : (i(f, o),
            x = Lu(m, f.mode, x),
            x.return = f,
            f = x),
            u(f)) : i(f, o)
        }
        return function(f, o, m, x) {
            try {
                Dn = 0;
                var w = He(f, o, m, x);
                return Us = null,
                w
            } catch (W) {
                if (W === bn || W === Sa)
                    throw W;
                var be = Nt(29, W, null, f.mode);
                return be.lanes = x,
                be.return = f,
                be
            } finally {}
        }
    }
    var Hs = Ar(!0)
      , Dr = Ar(!1)
      , $t = _(null)
      , ni = null;
    function Ri(e) {
        var t = e.alternate;
        N(at, at.current & 1),
        N($t, e),
        ni === null && (t === null || Rs.current !== null || t.memoizedState !== null) && (ni = e)
    }
    function zr(e) {
        if (e.tag === 22) {
            if (N(at, at.current),
            N($t, e),
            ni === null) {
                var t = e.alternate;
                t !== null && t.memoizedState !== null && (ni = e)
            }
        } else
            Ci()
    }
    function Ci() {
        N(at, at.current),
        N($t, $t.current)
    }
    function pi(e) {
        A($t),
        ni === e && (ni = null),
        A(at)
    }
    var at = _(0);
    function Ba(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var i = t.memoizedState;
                if (i !== null && (i = i.dehydrated,
                i === null || i.data === "$?" || fl(i)))
                    return t
            } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
                if ((t.flags & 128) !== 0)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    function xc(e, t, i, s) {
        t = e.memoizedState,
        i = i(s, t),
        i = i == null ? t : R({}, t, i),
        e.memoizedState = i,
        e.lanes === 0 && (e.updateQueue.baseState = i)
    }
    var Tc = {
        enqueueSetState: function(e, t, i) {
            e = e._reactInternals;
            var s = jt()
              , n = Mi(s);
            n.payload = t,
            i != null && (n.callback = i),
            t = Oi(e, n, s),
            t !== null && (Ut(t, e, s),
            qn(t, e, s))
        },
        enqueueReplaceState: function(e, t, i) {
            e = e._reactInternals;
            var s = jt()
              , n = Mi(s);
            n.tag = 1,
            n.payload = t,
            i != null && (n.callback = i),
            t = Oi(e, n, s),
            t !== null && (Ut(t, e, s),
            qn(t, e, s))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var i = jt()
              , s = Mi(i);
            s.tag = 2,
            t != null && (s.callback = t),
            t = Oi(e, s, i),
            t !== null && (Ut(t, e, i),
            qn(t, e, i))
        }
    };
    function Mr(e, t, i, s, n, a, u) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, a, u) : t.prototype && t.prototype.isPureReactComponent ? !on(i, s) || !on(n, a) : !0
    }
    function Or(e, t, i, s) {
        e = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, s),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, s),
        t.state !== e && Tc.enqueueReplaceState(t, t.state, null)
    }
    function ds(e, t) {
        var i = t;
        if ("ref" in t) {
            i = {};
            for (var s in t)
                s !== "ref" && (i[s] = t[s])
        }
        if (e = e.defaultProps) {
            i === t && (i = R({}, i));
            for (var n in e)
                i[n] === void 0 && (i[n] = e[n])
        }
        return i
    }
    var ja = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var t = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                error: e
            });
            if (!window.dispatchEvent(t))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", e);
            return
        }
        console.error(e)
    }
    ;
    function Nr(e) {
        ja(e)
    }
    function Rr(e) {
        console.error(e)
    }
    function Cr(e) {
        ja(e)
    }
    function Ua(e, t) {
        try {
            var i = e.onUncaughtError;
            i(t.value, {
                componentStack: t.stack
            })
        } catch (s) {
            setTimeout(function() {
                throw s
            })
        }
    }
    function Br(e, t, i) {
        try {
            var s = e.onCaughtError;
            s(i.value, {
                componentStack: i.stack,
                errorBoundary: t.tag === 1 ? t.stateNode : null
            })
        } catch (n) {
            setTimeout(function() {
                throw n
            })
        }
    }
    function Ec(e, t, i) {
        return i = Mi(i),
        i.tag = 3,
        i.payload = {
            element: null
        },
        i.callback = function() {
            Ua(e, t)
        }
        ,
        i
    }
    function jr(e) {
        return e = Mi(e),
        e.tag = 3,
        e
    }
    function Ur(e, t, i, s) {
        var n = i.type.getDerivedStateFromError;
        if (typeof n == "function") {
            var a = s.value;
            e.payload = function() {
                return n(a)
            }
            ,
            e.callback = function() {
                Br(t, i, s)
            }
        }
        var u = i.stateNode;
        u !== null && typeof u.componentDidCatch == "function" && (e.callback = function() {
            Br(t, i, s),
            typeof n != "function" && (Xi === null ? Xi = new Set([this]) : Xi.add(this));
            var c = s.stack;
            this.componentDidCatch(s.value, {
                componentStack: c !== null ? c : ""
            })
        }
        )
    }
    function w0(e, t, i, s, n) {
        if (i.flags |= 32768,
        s !== null && typeof s == "object" && typeof s.then == "function") {
            if (t = i.alternate,
            t !== null && pn(t, i, n, !0),
            i = $t.current,
            i !== null) {
                switch (i.tag) {
                case 13:
                    return ni === null ? Wc() : i.alternate === null && Ke === 0 && (Ke = 3),
                    i.flags &= -257,
                    i.flags |= 65536,
                    i.lanes = n,
                    s === tc ? i.flags |= 16384 : (t = i.updateQueue,
                    t === null ? i.updateQueue = new Set([s]) : t.add(s),
                    Ic(e, s, n)),
                    !1;
                case 22:
                    return i.flags |= 65536,
                    s === tc ? i.flags |= 16384 : (t = i.updateQueue,
                    t === null ? (t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([s])
                    },
                    i.updateQueue = t) : (i = t.retryQueue,
                    i === null ? t.retryQueue = new Set([s]) : i.add(s)),
                    Ic(e, s, n)),
                    !1
                }
                throw Error(r(435, i.tag))
            }
            return Ic(e, s, n),
            Wc(),
            !1
        }
        if (ze)
            return t = $t.current,
            t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            t.flags |= 65536,
            t.lanes = n,
            s !== Ju && (e = Error(r(422), {
                cause: s
            }),
            gn(Zt(e, i)))) : (s !== Ju && (t = Error(r(423), {
                cause: s
            }),
            gn(Zt(t, i))),
            e = e.current.alternate,
            e.flags |= 65536,
            n &= -n,
            e.lanes |= n,
            s = Zt(s, i),
            n = Ec(e.stateNode, s, n),
            nc(e, n),
            Ke !== 4 && (Ke = 2)),
            !1;
        var a = Error(r(520), {
            cause: s
        });
        if (a = Zt(a, i),
        jn === null ? jn = [a] : jn.push(a),
        Ke !== 4 && (Ke = 2),
        t === null)
            return !0;
        s = Zt(s, i),
        i = t;
        do {
            switch (i.tag) {
            case 3:
                return i.flags |= 65536,
                e = n & -n,
                i.lanes |= e,
                e = Ec(i.stateNode, s, e),
                nc(i, e),
                !1;
            case 1:
                if (t = i.type,
                a = i.stateNode,
                (i.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (Xi === null || !Xi.has(a))))
                    return i.flags |= 65536,
                    n &= -n,
                    i.lanes |= n,
                    n = jr(n),
                    Ur(n, e, i, s),
                    nc(i, n),
                    !1
            }
            i = i.return
        } while (i !== null);
        return !1
    }
    var Hr = Error(r(461))
      , lt = !1;
    function mt(e, t, i, s) {
        t.child = e === null ? Dr(t, null, i, s) : Hs(t, e.child, i, s)
    }
    function Yr(e, t, i, s, n) {
        i = i.render;
        var a = t.ref;
        if ("ref" in s) {
            var u = {};
            for (var c in s)
                c !== "ref" && (u[c] = s[c])
        } else
            u = s;
        return us(t),
        s = dc(e, t, i, u, a, n),
        c = rc(),
        e !== null && !lt ? (oc(e, t, n),
        hi(e, t, n)) : (ze && c && Vu(t),
        t.flags |= 1,
        mt(e, t, s, n),
        t.child)
    }
    function Xr(e, t, i, s, n) {
        if (e === null) {
            var a = i.type;
            return typeof a == "function" && !Qu(a) && a.defaultProps === void 0 && i.compare === null ? (t.tag = 15,
            t.type = a,
            kr(e, t, a, s, n)) : (e = pa(i.type, null, s, t, t.mode, n),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (a = e.child,
        !Cc(e, n)) {
            var u = a.memoizedProps;
            if (i = i.compare,
            i = i !== null ? i : on,
            i(u, s) && e.ref === t.ref)
                return hi(e, t, n)
        }
        return t.flags |= 1,
        e = ri(a, s),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function kr(e, t, i, s, n) {
        if (e !== null) {
            var a = e.memoizedProps;
            if (on(a, s) && e.ref === t.ref)
                if (lt = !1,
                t.pendingProps = s = a,
                Cc(e, n))
                    (e.flags & 131072) !== 0 && (lt = !0);
                else
                    return t.lanes = e.lanes,
                    hi(e, t, n)
        }
        return Ac(e, t, i, s, n)
    }
    function wr(e, t, i) {
        var s = t.pendingProps
          , n = s.children
          , a = e !== null ? e.memoizedState : null;
        if (s.mode === "hidden") {
            if ((t.flags & 128) !== 0) {
                if (s = a !== null ? a.baseLanes | i : i,
                e !== null) {
                    for (n = t.child = e.child,
                    a = 0; n !== null; )
                        a = a | n.lanes | n.childLanes,
                        n = n.sibling;
                    t.childLanes = a & ~s
                } else
                    t.childLanes = 0,
                    t.child = null;
                return Qr(e, t, s, i)
            }
            if ((i & 536870912) !== 0)
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                e !== null && qa(t, a !== null ? a.cachePool : null),
                a !== null ? kd(t, a) : uc(),
                zr(t);
            else
                return t.lanes = t.childLanes = 536870912,
                Qr(e, t, a !== null ? a.baseLanes | i : i, i)
        } else
            a !== null ? (qa(t, a.cachePool),
            kd(t, a),
            Ci(),
            t.memoizedState = null) : (e !== null && qa(t, null),
            uc(),
            Ci());
        return mt(e, t, n, i),
        t.child
    }
    function Qr(e, t, i, s) {
        var n = ec();
        return n = n === null ? null : {
            parent: nt._currentValue,
            pool: n
        },
        t.memoizedState = {
            baseLanes: i,
            cachePool: n
        },
        e !== null && qa(t, null),
        uc(),
        zr(t),
        e !== null && pn(e, t, s, !0),
        null
    }
    function Ha(e, t) {
        var i = t.ref;
        if (i === null)
            e !== null && e.ref !== null && (t.flags |= 4194816);
        else {
            if (typeof i != "function" && typeof i != "object")
                throw Error(r(284));
            (e === null || e.ref !== i) && (t.flags |= 4194816)
        }
    }
    function Ac(e, t, i, s, n) {
        return us(t),
        i = dc(e, t, i, s, void 0, n),
        s = rc(),
        e !== null && !lt ? (oc(e, t, n),
        hi(e, t, n)) : (ze && s && Vu(t),
        t.flags |= 1,
        mt(e, t, i, n),
        t.child)
    }
    function Lr(e, t, i, s, n, a) {
        return us(t),
        t.updateQueue = null,
        i = Qd(t, s, i, n),
        wd(e),
        s = rc(),
        e !== null && !lt ? (oc(e, t, a),
        hi(e, t, a)) : (ze && s && Vu(t),
        t.flags |= 1,
        mt(e, t, i, a),
        t.child)
    }
    function Zr(e, t, i, s, n) {
        if (us(t),
        t.stateNode === null) {
            var a = Ds
              , u = i.contextType;
            typeof u == "object" && u !== null && (a = bt(u)),
            a = new i(s,a),
            t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null,
            a.updater = Tc,
            t.stateNode = a,
            a._reactInternals = t,
            a = t.stateNode,
            a.props = s,
            a.state = t.memoizedState,
            a.refs = {},
            ic(t),
            u = i.contextType,
            a.context = typeof u == "object" && u !== null ? bt(u) : Ds,
            a.state = t.memoizedState,
            u = i.getDerivedStateFromProps,
            typeof u == "function" && (xc(t, i, u, s),
            a.state = t.memoizedState),
            typeof i.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (u = a.state,
            typeof a.componentWillMount == "function" && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(),
            u !== a.state && Tc.enqueueReplaceState(a, a.state, null),
            Gn(t, s, a, n),
            Sn(),
            a.state = t.memoizedState),
            typeof a.componentDidMount == "function" && (t.flags |= 4194308),
            s = !0
        } else if (e === null) {
            a = t.stateNode;
            var c = t.memoizedProps
              , d = ds(i, c);
            a.props = d;
            var g = a.context
              , G = i.contextType;
            u = Ds,
            typeof G == "object" && G !== null && (u = bt(G));
            var T = i.getDerivedStateFromProps;
            G = typeof T == "function" || typeof a.getSnapshotBeforeUpdate == "function",
            c = t.pendingProps !== c,
            G || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (c || g !== u) && Or(t, a, s, u),
            zi = !1;
            var h = t.memoizedState;
            a.state = h,
            Gn(t, s, a, n),
            Sn(),
            g = t.memoizedState,
            c || h !== g || zi ? (typeof T == "function" && (xc(t, i, T, s),
            g = t.memoizedState),
            (d = zi || Mr(t, i, d, s, h, g, u)) ? (G || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()),
            typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = s,
            t.memoizedState = g),
            a.props = s,
            a.state = g,
            a.context = u,
            s = d) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308),
            s = !1)
        } else {
            a = t.stateNode,
            sc(e, t),
            u = t.memoizedProps,
            G = ds(i, u),
            a.props = G,
            T = t.pendingProps,
            h = a.context,
            g = i.contextType,
            d = Ds,
            typeof g == "object" && g !== null && (d = bt(g)),
            c = i.getDerivedStateFromProps,
            (g = typeof c == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (u !== T || h !== d) && Or(t, a, s, d),
            zi = !1,
            h = t.memoizedState,
            a.state = h,
            Gn(t, s, a, n),
            Sn();
            var v = t.memoizedState;
            u !== T || h !== v || zi || e !== null && e.dependencies !== null && ba(e.dependencies) ? (typeof c == "function" && (xc(t, i, c, s),
            v = t.memoizedState),
            (G = zi || Mr(t, i, G, s, h, v, d) || e !== null && e.dependencies !== null && ba(e.dependencies)) ? (g || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(s, v, d),
            typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(s, v, d)),
            typeof a.componentDidUpdate == "function" && (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = s,
            t.memoizedState = v),
            a.props = s,
            a.state = v,
            a.context = d,
            s = G) : (typeof a.componentDidUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
            s = !1)
        }
        return a = s,
        Ha(e, t),
        s = (t.flags & 128) !== 0,
        a || s ? (a = t.stateNode,
        i = s && typeof i.getDerivedStateFromError != "function" ? null : a.render(),
        t.flags |= 1,
        e !== null && s ? (t.child = Hs(t, e.child, null, n),
        t.child = Hs(t, null, i, n)) : mt(e, t, i, n),
        t.memoizedState = a.state,
        e = t.child) : e = hi(e, t, n),
        e
    }
    function Vr(e, t, i, s) {
        return mn(),
        t.flags |= 256,
        mt(e, t, i, s),
        t.child
    }
    var Dc = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function zc(e) {
        return {
            baseLanes: e,
            cachePool: Rd()
        }
    }
    function Mc(e, t, i) {
        return e = e !== null ? e.childLanes & ~i : 0,
        t && (e |= Wt),
        e
    }
    function Kr(e, t, i) {
        var s = t.pendingProps, n = !1, a = (t.flags & 128) !== 0, u;
        if ((u = a) || (u = e !== null && e.memoizedState === null ? !1 : (at.current & 2) !== 0),
        u && (n = !0,
        t.flags &= -129),
        u = (t.flags & 32) !== 0,
        t.flags &= -33,
        e === null) {
            if (ze) {
                if (n ? Ri(t) : Ci(),
                ze) {
                    var c = Ve, d;
                    if (d = c) {
                        e: {
                            for (d = c,
                            c = si; d.nodeType !== 8; ) {
                                if (!c) {
                                    c = null;
                                    break e
                                }
                                if (d = ti(d.nextSibling),
                                d === null) {
                                    c = null;
                                    break e
                                }
                            }
                            c = d
                        }
                        c !== null ? (t.memoizedState = {
                            dehydrated: c,
                            treeContext: ts !== null ? {
                                id: oi,
                                overflow: yi
                            } : null,
                            retryLane: 536870912,
                            hydrationErrors: null
                        },
                        d = Nt(18, null, null, 0),
                        d.stateNode = c,
                        d.return = t,
                        t.child = d,
                        qt = t,
                        Ve = null,
                        d = !0) : d = !1
                    }
                    d || ns(t)
                }
                if (c = t.memoizedState,
                c !== null && (c = c.dehydrated,
                c !== null))
                    return fl(c) ? t.lanes = 32 : t.lanes = 536870912,
                    null;
                pi(t)
            }
            return c = s.children,
            s = s.fallback,
            n ? (Ci(),
            n = t.mode,
            c = Ya({
                mode: "hidden",
                children: c
            }, n),
            s = es(s, n, i, null),
            c.return = t,
            s.return = t,
            c.sibling = s,
            t.child = c,
            n = t.child,
            n.memoizedState = zc(i),
            n.childLanes = Mc(e, u, i),
            t.memoizedState = Dc,
            s) : (Ri(t),
            Oc(t, c))
        }
        if (d = e.memoizedState,
        d !== null && (c = d.dehydrated,
        c !== null)) {
            if (a)
                t.flags & 256 ? (Ri(t),
                t.flags &= -257,
                t = Nc(e, t, i)) : t.memoizedState !== null ? (Ci(),
                t.child = e.child,
                t.flags |= 128,
                t = null) : (Ci(),
                n = s.fallback,
                c = t.mode,
                s = Ya({
                    mode: "visible",
                    children: s.children
                }, c),
                n = es(n, c, i, null),
                n.flags |= 2,
                s.return = t,
                n.return = t,
                s.sibling = n,
                t.child = s,
                Hs(t, e.child, null, i),
                s = t.child,
                s.memoizedState = zc(i),
                s.childLanes = Mc(e, u, i),
                t.memoizedState = Dc,
                t = n);
            else if (Ri(t),
            fl(c)) {
                if (u = c.nextSibling && c.nextSibling.dataset,
                u)
                    var g = u.dgst;
                u = g,
                s = Error(r(419)),
                s.stack = "",
                s.digest = u,
                gn({
                    value: s,
                    source: null,
                    stack: null
                }),
                t = Nc(e, t, i)
            } else if (lt || pn(e, t, i, !1),
            u = (i & e.childLanes) !== 0,
            lt || u) {
                if (u = we,
                u !== null && (s = i & -i,
                s = (s & 42) !== 0 ? 1 : $i(s),
                s = (s & (u.suspendedLanes | i)) !== 0 ? 0 : s,
                s !== 0 && s !== d.retryLane))
                    throw d.retryLane = s,
                    As(e, s),
                    Ut(u, e, s),
                    Hr;
                c.data === "$?" || Wc(),
                t = Nc(e, t, i)
            } else
                c.data === "$?" ? (t.flags |= 192,
                t.child = e.child,
                t = null) : (e = d.treeContext,
                Ve = ti(c.nextSibling),
                qt = t,
                ze = !0,
                ss = null,
                si = !1,
                e !== null && (Kt[Jt++] = oi,
                Kt[Jt++] = yi,
                Kt[Jt++] = ts,
                oi = e.id,
                yi = e.overflow,
                ts = t),
                t = Oc(t, s.children),
                t.flags |= 4096);
            return t
        }
        return n ? (Ci(),
        n = s.fallback,
        c = t.mode,
        d = e.child,
        g = d.sibling,
        s = ri(d, {
            mode: "hidden",
            children: s.children
        }),
        s.subtreeFlags = d.subtreeFlags & 65011712,
        g !== null ? n = ri(g, n) : (n = es(n, c, i, null),
        n.flags |= 2),
        n.return = t,
        s.return = t,
        s.sibling = n,
        t.child = s,
        s = n,
        n = t.child,
        c = e.child.memoizedState,
        c === null ? c = zc(i) : (d = c.cachePool,
        d !== null ? (g = nt._currentValue,
        d = d.parent !== g ? {
            parent: g,
            pool: g
        } : d) : d = Rd(),
        c = {
            baseLanes: c.baseLanes | i,
            cachePool: d
        }),
        n.memoizedState = c,
        n.childLanes = Mc(e, u, i),
        t.memoizedState = Dc,
        s) : (Ri(t),
        i = e.child,
        e = i.sibling,
        i = ri(i, {
            mode: "visible",
            children: s.children
        }),
        i.return = t,
        i.sibling = null,
        e !== null && (u = t.deletions,
        u === null ? (t.deletions = [e],
        t.flags |= 16) : u.push(e)),
        t.child = i,
        t.memoizedState = null,
        i)
    }
    function Oc(e, t) {
        return t = Ya({
            mode: "visible",
            children: t
        }, e.mode),
        t.return = e,
        e.child = t
    }
    function Ya(e, t) {
        return e = Nt(22, e, null, t),
        e.lanes = 0,
        e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        },
        e
    }
    function Nc(e, t, i) {
        return Hs(t, e.child, null, i),
        e = Oc(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function Jr(e, t, i) {
        e.lanes |= t;
        var s = e.alternate;
        s !== null && (s.lanes |= t),
        Wu(e.return, t, i)
    }
    function Rc(e, t, i, s, n) {
        var a = e.memoizedState;
        a === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: s,
            tail: i,
            tailMode: n
        } : (a.isBackwards = t,
        a.rendering = null,
        a.renderingStartTime = 0,
        a.last = s,
        a.tail = i,
        a.tailMode = n)
    }
    function $r(e, t, i) {
        var s = t.pendingProps
          , n = s.revealOrder
          , a = s.tail;
        if (mt(e, t, s.children, i),
        s = at.current,
        (s & 2) !== 0)
            s = s & 1 | 2,
            t.flags |= 128;
        else {
            if (e !== null && (e.flags & 128) !== 0)
                e: for (e = t.child; e !== null; ) {
                    if (e.tag === 13)
                        e.memoizedState !== null && Jr(e, i, t);
                    else if (e.tag === 19)
                        Jr(e, i, t);
                    else if (e.child !== null) {
                        e.child.return = e,
                        e = e.child;
                        continue
                    }
                    if (e === t)
                        break e;
                    for (; e.sibling === null; ) {
                        if (e.return === null || e.return === t)
                            break e;
                        e = e.return
                    }
                    e.sibling.return = e.return,
                    e = e.sibling
                }
            s &= 1
        }
        switch (N(at, s),
        n) {
        case "forwards":
            for (i = t.child,
            n = null; i !== null; )
                e = i.alternate,
                e !== null && Ba(e) === null && (n = i),
                i = i.sibling;
            i = n,
            i === null ? (n = t.child,
            t.child = null) : (n = i.sibling,
            i.sibling = null),
            Rc(t, !1, n, i, a);
            break;
        case "backwards":
            for (i = null,
            n = t.child,
            t.child = null; n !== null; ) {
                if (e = n.alternate,
                e !== null && Ba(e) === null) {
                    t.child = n;
                    break
                }
                e = n.sibling,
                n.sibling = i,
                i = n,
                n = e
            }
            Rc(t, !0, i, null, a);
            break;
        case "together":
            Rc(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
        return t.child
    }
    function hi(e, t, i) {
        if (e !== null && (t.dependencies = e.dependencies),
        Yi |= t.lanes,
        (i & t.childLanes) === 0)
            if (e !== null) {
                if (pn(e, t, i, !1),
                (i & t.childLanes) === 0)
                    return null
            } else
                return null;
        if (e !== null && t.child !== e.child)
            throw Error(r(153));
        if (t.child !== null) {
            for (e = t.child,
            i = ri(e, e.pendingProps),
            t.child = i,
            i.return = t; e.sibling !== null; )
                e = e.sibling,
                i = i.sibling = ri(e, e.pendingProps),
                i.return = t;
            i.sibling = null
        }
        return t.child
    }
    function Cc(e, t) {
        return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies,
        !!(e !== null && ba(e)))
    }
    function Q0(e, t, i) {
        switch (t.tag) {
        case 3:
            F(t, t.stateNode.containerInfo),
            Di(t, nt, e.memoizedState.cache),
            mn();
            break;
        case 27:
        case 5:
            Ee(t);
            break;
        case 4:
            F(t, t.stateNode.containerInfo);
            break;
        case 10:
            Di(t, t.type, t.memoizedProps.value);
            break;
        case 13:
            var s = t.memoizedState;
            if (s !== null)
                return s.dehydrated !== null ? (Ri(t),
                t.flags |= 128,
                null) : (i & t.child.childLanes) !== 0 ? Kr(e, t, i) : (Ri(t),
                e = hi(e, t, i),
                e !== null ? e.sibling : null);
            Ri(t);
            break;
        case 19:
            var n = (e.flags & 128) !== 0;
            if (s = (i & t.childLanes) !== 0,
            s || (pn(e, t, i, !1),
            s = (i & t.childLanes) !== 0),
            n) {
                if (s)
                    return $r(e, t, i);
                t.flags |= 128
            }
            if (n = t.memoizedState,
            n !== null && (n.rendering = null,
            n.tail = null,
            n.lastEffect = null),
            N(at, at.current),
            s)
                break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0,
            wr(e, t, i);
        case 24:
            Di(t, nt, e.memoizedState.cache)
        }
        return hi(e, t, i)
    }
    function Wr(e, t, i) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps)
                lt = !0;
            else {
                if (!Cc(e, i) && (t.flags & 128) === 0)
                    return lt = !1,
                    Q0(e, t, i);
                lt = (e.flags & 131072) !== 0
            }
        else
            lt = !1,
            ze && (t.flags & 1048576) !== 0 && Ed(t, va, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 16:
            e: {
                e = t.pendingProps;
                var s = t.elementType
                  , n = s._init;
                if (s = n(s._payload),
                t.type = s,
                typeof s == "function")
                    Qu(s) ? (e = ds(s, e),
                    t.tag = 1,
                    t = Zr(null, t, s, e, i)) : (t.tag = 0,
                    t = Ac(null, t, s, e, i));
                else {
                    if (s != null) {
                        if (n = s.$$typeof,
                        n === L) {
                            t.tag = 11,
                            t = Yr(null, t, s, e, i);
                            break e
                        } else if (n === _e) {
                            t.tag = 14,
                            t = Xr(null, t, s, e, i);
                            break e
                        }
                    }
                    throw t = ne(s) || s,
                    Error(r(306, t, ""))
                }
            }
            return t;
        case 0:
            return Ac(e, t, t.type, t.pendingProps, i);
        case 1:
            return s = t.type,
            n = ds(s, t.pendingProps),
            Zr(e, t, s, n, i);
        case 3:
            e: {
                if (F(t, t.stateNode.containerInfo),
                e === null)
                    throw Error(r(387));
                s = t.pendingProps;
                var a = t.memoizedState;
                n = a.element,
                sc(e, t),
                Gn(t, s, null, i);
                var u = t.memoizedState;
                if (s = u.cache,
                Di(t, nt, s),
                s !== a.cache && Fu(t, [nt], i, !0),
                Sn(),
                s = u.element,
                a.isDehydrated)
                    if (a = {
                        element: s,
                        isDehydrated: !1,
                        cache: u.cache
                    },
                    t.updateQueue.baseState = a,
                    t.memoizedState = a,
                    t.flags & 256) {
                        t = Vr(e, t, s, i);
                        break e
                    } else if (s !== n) {
                        n = Zt(Error(r(424)), t),
                        gn(n),
                        t = Vr(e, t, s, i);
                        break e
                    } else {
                        switch (e = t.stateNode.containerInfo,
                        e.nodeType) {
                        case 9:
                            e = e.body;
                            break;
                        default:
                            e = e.nodeName === "HTML" ? e.ownerDocument.body : e
                        }
                        for (Ve = ti(e.firstChild),
                        qt = t,
                        ze = !0,
                        ss = null,
                        si = !0,
                        i = Dr(t, null, s, i),
                        t.child = i; i; )
                            i.flags = i.flags & -3 | 4096,
                            i = i.sibling
                    }
                else {
                    if (mn(),
                    s === n) {
                        t = hi(e, t, i);
                        break e
                    }
                    mt(e, t, s, i)
                }
                t = t.child
            }
            return t;
        case 26:
            return Ha(e, t),
            e === null ? (i = eo(t.type, null, t.pendingProps, null)) ? t.memoizedState = i : ze || (i = t.type,
            e = t.pendingProps,
            s = Pa($.current).createElement(i),
            s[vt] = t,
            s[Gt] = e,
            pt(s, i, e),
            ct(s),
            t.stateNode = s) : t.memoizedState = eo(t.type, e.memoizedProps, t.pendingProps, e.memoizedState),
            null;
        case 27:
            return Ee(t),
            e === null && ze && (s = t.stateNode = F1(t.type, t.pendingProps, $.current),
            qt = t,
            si = !0,
            n = Ve,
            Qi(t.type) ? (ml = n,
            Ve = ti(s.firstChild)) : Ve = n),
            mt(e, t, t.pendingProps.children, i),
            Ha(e, t),
            e === null && (t.flags |= 4194304),
            t.child;
        case 5:
            return e === null && ze && ((n = s = Ve) && (s = h2(s, t.type, t.pendingProps, si),
            s !== null ? (t.stateNode = s,
            qt = t,
            Ve = ti(s.firstChild),
            si = !1,
            n = !0) : n = !1),
            n || ns(t)),
            Ee(t),
            n = t.type,
            a = t.pendingProps,
            u = e !== null ? e.memoizedProps : null,
            s = a.children,
            rl(n, a) ? s = null : u !== null && rl(n, u) && (t.flags |= 32),
            t.memoizedState !== null && (n = dc(e, t, B0, null, null, i),
            Zn._currentValue = n),
            Ha(e, t),
            mt(e, t, s, i),
            t.child;
        case 6:
            return e === null && ze && ((e = i = Ve) && (i = v2(i, t.pendingProps, si),
            i !== null ? (t.stateNode = i,
            qt = t,
            Ve = null,
            e = !0) : e = !1),
            e || ns(t)),
            null;
        case 13:
            return Kr(e, t, i);
        case 4:
            return F(t, t.stateNode.containerInfo),
            s = t.pendingProps,
            e === null ? t.child = Hs(t, null, s, i) : mt(e, t, s, i),
            t.child;
        case 11:
            return Yr(e, t, t.type, t.pendingProps, i);
        case 7:
            return mt(e, t, t.pendingProps, i),
            t.child;
        case 8:
            return mt(e, t, t.pendingProps.children, i),
            t.child;
        case 12:
            return mt(e, t, t.pendingProps.children, i),
            t.child;
        case 10:
            return s = t.pendingProps,
            Di(t, t.type, s.value),
            mt(e, t, s.children, i),
            t.child;
        case 9:
            return n = t.type._context,
            s = t.pendingProps.children,
            us(t),
            n = bt(n),
            s = s(n),
            t.flags |= 1,
            mt(e, t, s, i),
            t.child;
        case 14:
            return Xr(e, t, t.type, t.pendingProps, i);
        case 15:
            return kr(e, t, t.type, t.pendingProps, i);
        case 19:
            return $r(e, t, i);
        case 31:
            return s = t.pendingProps,
            i = t.mode,
            s = {
                mode: s.mode,
                children: s.children
            },
            e === null ? (i = Ya(s, i),
            i.ref = t.ref,
            t.child = i,
            i.return = t,
            t = i) : (i = ri(e.child, s),
            i.ref = t.ref,
            t.child = i,
            i.return = t,
            t = i),
            t;
        case 22:
            return wr(e, t, i);
        case 24:
            return us(t),
            s = bt(nt),
            e === null ? (n = ec(),
            n === null && (n = we,
            a = Iu(),
            n.pooledCache = a,
            a.refCount++,
            a !== null && (n.pooledCacheLanes |= i),
            n = a),
            t.memoizedState = {
                parent: s,
                cache: n
            },
            ic(t),
            Di(t, nt, n)) : ((e.lanes & i) !== 0 && (sc(e, t),
            Gn(t, null, null, i),
            Sn()),
            n = e.memoizedState,
            a = t.memoizedState,
            n.parent !== s ? (n = {
                parent: s,
                cache: s
            },
            t.memoizedState = n,
            t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n),
            Di(t, nt, s)) : (s = a.cache,
            Di(t, nt, s),
            s !== n.cache && Fu(t, [nt], i, !0))),
            mt(e, t, t.pendingProps.children, i),
            t.child;
        case 29:
            throw t.pendingProps
        }
        throw Error(r(156, t.tag))
    }
    function vi(e) {
        e.flags |= 4
    }
    function Fr(e, t) {
        if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
            e.flags &= -16777217;
        else if (e.flags |= 16777216,
        !ao(t)) {
            if (t = $t.current,
            t !== null && ((Te & 4194048) === Te ? ni !== null : (Te & 62914560) !== Te && (Te & 536870912) === 0 || t !== ni))
                throw _n = tc,
                Cd;
            e.flags |= 8192
        }
    }
    function Xa(e, t) {
        t !== null && (e.flags |= 4),
        e.flags & 16384 && (t = e.tag !== 22 ? It() : 536870912,
        e.lanes |= t,
        ws |= t)
    }
    function Mn(e, t) {
        if (!ze)
            switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var i = null; t !== null; )
                    t.alternate !== null && (i = t),
                    t = t.sibling;
                i === null ? e.tail = null : i.sibling = null;
                break;
            case "collapsed":
                i = e.tail;
                for (var s = null; i !== null; )
                    i.alternate !== null && (s = i),
                    i = i.sibling;
                s === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null
            }
    }
    function Ze(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , i = 0
          , s = 0;
        if (t)
            for (var n = e.child; n !== null; )
                i |= n.lanes | n.childLanes,
                s |= n.subtreeFlags & 65011712,
                s |= n.flags & 65011712,
                n.return = e,
                n = n.sibling;
        else
            for (n = e.child; n !== null; )
                i |= n.lanes | n.childLanes,
                s |= n.subtreeFlags,
                s |= n.flags,
                n.return = e,
                n = n.sibling;
        return e.subtreeFlags |= s,
        e.childLanes = i,
        t
    }
    function L0(e, t, i) {
        var s = t.pendingProps;
        switch (Ku(t),
        t.tag) {
        case 31:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return Ze(t),
            null;
        case 1:
            return Ze(t),
            null;
        case 3:
            return i = t.stateNode,
            s = null,
            e !== null && (s = e.memoizedState.cache),
            t.memoizedState.cache !== s && (t.flags |= 2048),
            mi(nt),
            k(),
            i.pendingContext && (i.context = i.pendingContext,
            i.pendingContext = null),
            (e === null || e.child === null) && (fn(t) ? vi(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
            zd())),
            Ze(t),
            null;
        case 26:
            return i = t.memoizedState,
            e === null ? (vi(t),
            i !== null ? (Ze(t),
            Fr(t, i)) : (Ze(t),
            t.flags &= -16777217)) : i ? i !== e.memoizedState ? (vi(t),
            Ze(t),
            Fr(t, i)) : (Ze(t),
            t.flags &= -16777217) : (e.memoizedProps !== s && vi(t),
            Ze(t),
            t.flags &= -16777217),
            null;
        case 27:
            yt(t),
            i = $.current;
            var n = t.type;
            if (e !== null && t.stateNode != null)
                e.memoizedProps !== s && vi(t);
            else {
                if (!s) {
                    if (t.stateNode === null)
                        throw Error(r(166));
                    return Ze(t),
                    null
                }
                e = K.current,
                fn(t) ? Ad(t) : (e = F1(n, s, i),
                t.stateNode = e,
                vi(t))
            }
            return Ze(t),
            null;
        case 5:
            if (yt(t),
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== s && vi(t);
            else {
                if (!s) {
                    if (t.stateNode === null)
                        throw Error(r(166));
                    return Ze(t),
                    null
                }
                if (e = K.current,
                fn(t))
                    Ad(t);
                else {
                    switch (n = Pa($.current),
                    e) {
                    case 1:
                        e = n.createElementNS("http://www.w3.org/2000/svg", i);
                        break;
                    case 2:
                        e = n.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                        break;
                    default:
                        switch (i) {
                        case "svg":
                            e = n.createElementNS("http://www.w3.org/2000/svg", i);
                            break;
                        case "math":
                            e = n.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                            break;
                        case "script":
                            e = n.createElement("div"),
                            e.innerHTML = "<script><\/script>",
                            e = e.removeChild(e.firstChild);
                            break;
                        case "select":
                            e = typeof s.is == "string" ? n.createElement("select", {
                                is: s.is
                            }) : n.createElement("select"),
                            s.multiple ? e.multiple = !0 : s.size && (e.size = s.size);
                            break;
                        default:
                            e = typeof s.is == "string" ? n.createElement(i, {
                                is: s.is
                            }) : n.createElement(i)
                        }
                    }
                    e[vt] = t,
                    e[Gt] = s;
                    e: for (n = t.child; n !== null; ) {
                        if (n.tag === 5 || n.tag === 6)
                            e.appendChild(n.stateNode);
                        else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                            n.child.return = n,
                            n = n.child;
                            continue
                        }
                        if (n === t)
                            break e;
                        for (; n.sibling === null; ) {
                            if (n.return === null || n.return === t)
                                break e;
                            n = n.return
                        }
                        n.sibling.return = n.return,
                        n = n.sibling
                    }
                    t.stateNode = e;
                    e: switch (pt(e, i, s),
                    i) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        e = !!s.autoFocus;
                        break e;
                    case "img":
                        e = !0;
                        break e;
                    default:
                        e = !1
                    }
                    e && vi(t)
                }
            }
            return Ze(t),
            t.flags &= -16777217,
            null;
        case 6:
            if (e && t.stateNode != null)
                e.memoizedProps !== s && vi(t);
            else {
                if (typeof s != "string" && t.stateNode === null)
                    throw Error(r(166));
                if (e = $.current,
                fn(t)) {
                    if (e = t.stateNode,
                    i = t.memoizedProps,
                    s = null,
                    n = qt,
                    n !== null)
                        switch (n.tag) {
                        case 27:
                        case 5:
                            s = n.memoizedProps
                        }
                    e[vt] = t,
                    e = !!(e.nodeValue === i || s !== null && s.suppressHydrationWarning === !0 || L1(e.nodeValue, i)),
                    e || ns(t)
                } else
                    e = Pa(e).createTextNode(s),
                    e[vt] = t,
                    t.stateNode = e
            }
            return Ze(t),
            null;
        case 13:
            if (s = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (n = fn(t),
                s !== null && s.dehydrated !== null) {
                    if (e === null) {
                        if (!n)
                            throw Error(r(318));
                        if (n = t.memoizedState,
                        n = n !== null ? n.dehydrated : null,
                        !n)
                            throw Error(r(317));
                        n[vt] = t
                    } else
                        mn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    Ze(t),
                    n = !1
                } else
                    n = zd(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n),
                    n = !0;
                if (!n)
                    return t.flags & 256 ? (pi(t),
                    t) : (pi(t),
                    null)
            }
            if (pi(t),
            (t.flags & 128) !== 0)
                return t.lanes = i,
                t;
            if (i = s !== null,
            e = e !== null && e.memoizedState !== null,
            i) {
                s = t.child,
                n = null,
                s.alternate !== null && s.alternate.memoizedState !== null && s.alternate.memoizedState.cachePool !== null && (n = s.alternate.memoizedState.cachePool.pool);
                var a = null;
                s.memoizedState !== null && s.memoizedState.cachePool !== null && (a = s.memoizedState.cachePool.pool),
                a !== n && (s.flags |= 2048)
            }
            return i !== e && i && (t.child.flags |= 8192),
            Xa(t, t.updateQueue),
            Ze(t),
            null;
        case 4:
            return k(),
            e === null && al(t.stateNode.containerInfo),
            Ze(t),
            null;
        case 10:
            return mi(t.type),
            Ze(t),
            null;
        case 19:
            if (A(at),
            n = t.memoizedState,
            n === null)
                return Ze(t),
                null;
            if (s = (t.flags & 128) !== 0,
            a = n.rendering,
            a === null)
                if (s)
                    Mn(n, !1);
                else {
                    if (Ke !== 0 || e !== null && (e.flags & 128) !== 0)
                        for (e = t.child; e !== null; ) {
                            if (a = Ba(e),
                            a !== null) {
                                for (t.flags |= 128,
                                Mn(n, !1),
                                e = a.updateQueue,
                                t.updateQueue = e,
                                Xa(t, e),
                                t.subtreeFlags = 0,
                                e = i,
                                i = t.child; i !== null; )
                                    Td(i, e),
                                    i = i.sibling;
                                return N(at, at.current & 1 | 2),
                                t.child
                            }
                            e = e.sibling
                        }
                    n.tail !== null && Yt() > Qa && (t.flags |= 128,
                    s = !0,
                    Mn(n, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!s)
                    if (e = Ba(a),
                    e !== null) {
                        if (t.flags |= 128,
                        s = !0,
                        e = e.updateQueue,
                        t.updateQueue = e,
                        Xa(t, e),
                        Mn(n, !0),
                        n.tail === null && n.tailMode === "hidden" && !a.alternate && !ze)
                            return Ze(t),
                            null
                    } else
                        2 * Yt() - n.renderingStartTime > Qa && i !== 536870912 && (t.flags |= 128,
                        s = !0,
                        Mn(n, !1),
                        t.lanes = 4194304);
                n.isBackwards ? (a.sibling = t.child,
                t.child = a) : (e = n.last,
                e !== null ? e.sibling = a : t.child = a,
                n.last = a)
            }
            return n.tail !== null ? (t = n.tail,
            n.rendering = t,
            n.tail = t.sibling,
            n.renderingStartTime = Yt(),
            t.sibling = null,
            e = at.current,
            N(at, s ? e & 1 | 2 : e & 1),
            t) : (Ze(t),
            null);
        case 22:
        case 23:
            return pi(t),
            cc(),
            s = t.memoizedState !== null,
            e !== null ? e.memoizedState !== null !== s && (t.flags |= 8192) : s && (t.flags |= 8192),
            s ? (i & 536870912) !== 0 && (t.flags & 128) === 0 && (Ze(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : Ze(t),
            i = t.updateQueue,
            i !== null && Xa(t, i.retryQueue),
            i = null,
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool),
            s = null,
            t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool),
            s !== i && (t.flags |= 2048),
            e !== null && A(cs),
            null;
        case 24:
            return i = null,
            e !== null && (i = e.memoizedState.cache),
            t.memoizedState.cache !== i && (t.flags |= 2048),
            mi(nt),
            Ze(t),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(r(156, t.tag))
    }
    function Z0(e, t) {
        switch (Ku(t),
        t.tag) {
        case 1:
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return mi(nt),
            k(),
            e = t.flags,
            (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 26:
        case 27:
        case 5:
            return yt(t),
            null;
        case 13:
            if (pi(t),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(r(340));
                mn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return A(at),
            null;
        case 4:
            return k(),
            null;
        case 10:
            return mi(t.type),
            null;
        case 22:
        case 23:
            return pi(t),
            cc(),
            e !== null && A(cs),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 24:
            return mi(nt),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function Ir(e, t) {
        switch (Ku(t),
        t.tag) {
        case 3:
            mi(nt),
            k();
            break;
        case 26:
        case 27:
        case 5:
            yt(t);
            break;
        case 4:
            k();
            break;
        case 13:
            pi(t);
            break;
        case 19:
            A(at);
            break;
        case 10:
            mi(t.type);
            break;
        case 22:
        case 23:
            pi(t),
            cc(),
            e !== null && A(cs);
            break;
        case 24:
            mi(nt)
        }
    }
    function On(e, t) {
        try {
            var i = t.updateQueue
              , s = i !== null ? i.lastEffect : null;
            if (s !== null) {
                var n = s.next;
                i = n;
                do {
                    if ((i.tag & e) === e) {
                        s = void 0;
                        var a = i.create
                          , u = i.inst;
                        s = a(),
                        u.destroy = s
                    }
                    i = i.next
                } while (i !== n)
            }
        } catch (c) {
            Xe(t, t.return, c)
        }
    }
    function Bi(e, t, i) {
        try {
            var s = t.updateQueue
              , n = s !== null ? s.lastEffect : null;
            if (n !== null) {
                var a = n.next;
                s = a;
                do {
                    if ((s.tag & e) === e) {
                        var u = s.inst
                          , c = u.destroy;
                        if (c !== void 0) {
                            u.destroy = void 0,
                            n = t;
                            var d = i
                              , g = c;
                            try {
                                g()
                            } catch (G) {
                                Xe(n, d, G)
                            }
                        }
                    }
                    s = s.next
                } while (s !== a)
            }
        } catch (G) {
            Xe(t, t.return, G)
        }
    }
    function Pr(e) {
        var t = e.updateQueue;
        if (t !== null) {
            var i = e.stateNode;
            try {
                Xd(t, i)
            } catch (s) {
                Xe(e, e.return, s)
            }
        }
    }
    function e1(e, t, i) {
        i.props = ds(e.type, e.memoizedProps),
        i.state = e.memoizedState;
        try {
            i.componentWillUnmount()
        } catch (s) {
            Xe(e, t, s)
        }
    }
    function Nn(e, t) {
        try {
            var i = e.ref;
            if (i !== null) {
                switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    var s = e.stateNode;
                    break;
                case 30:
                    s = e.stateNode;
                    break;
                default:
                    s = e.stateNode
                }
                typeof i == "function" ? e.refCleanup = i(s) : i.current = s
            }
        } catch (n) {
            Xe(e, t, n)
        }
    }
    function ai(e, t) {
        var i = e.ref
          , s = e.refCleanup;
        if (i !== null)
            if (typeof s == "function")
                try {
                    s()
                } catch (n) {
                    Xe(e, t, n)
                } finally {
                    e.refCleanup = null,
                    e = e.alternate,
                    e != null && (e.refCleanup = null)
                }
            else if (typeof i == "function")
                try {
                    i(null)
                } catch (n) {
                    Xe(e, t, n)
                }
            else
                i.current = null
    }
    function t1(e) {
        var t = e.type
          , i = e.memoizedProps
          , s = e.stateNode;
        try {
            e: switch (t) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                i.autoFocus && s.focus();
                break e;
            case "img":
                i.src ? s.src = i.src : i.srcSet && (s.srcset = i.srcSet)
            }
        } catch (n) {
            Xe(e, e.return, n)
        }
    }
    function Bc(e, t, i) {
        try {
            var s = e.stateNode;
            y2(s, e.type, i, t),
            s[Gt] = t
        } catch (n) {
            Xe(e, e.return, n)
        }
    }
    function i1(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Qi(e.type) || e.tag === 4
    }
    function jc(e) {
        e: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || i1(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.tag === 27 && Qi(e.type) || e.flags & 2 || e.child === null || e.tag === 4)
                    continue e;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function Uc(e, t, i) {
        var s = e.tag;
        if (s === 5 || s === 6)
            e = e.stateNode,
            t ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(e, t) : (t = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i,
            t.appendChild(e),
            i = i._reactRootContainer,
            i != null || t.onclick !== null || (t.onclick = Ia));
        else if (s !== 4 && (s === 27 && Qi(e.type) && (i = e.stateNode,
        t = null),
        e = e.child,
        e !== null))
            for (Uc(e, t, i),
            e = e.sibling; e !== null; )
                Uc(e, t, i),
                e = e.sibling
    }
    function ka(e, t, i) {
        var s = e.tag;
        if (s === 5 || s === 6)
            e = e.stateNode,
            t ? i.insertBefore(e, t) : i.appendChild(e);
        else if (s !== 4 && (s === 27 && Qi(e.type) && (i = e.stateNode),
        e = e.child,
        e !== null))
            for (ka(e, t, i),
            e = e.sibling; e !== null; )
                ka(e, t, i),
                e = e.sibling
    }
    function s1(e) {
        var t = e.stateNode
          , i = e.memoizedProps;
        try {
            for (var s = e.type, n = t.attributes; n.length; )
                t.removeAttributeNode(n[0]);
            pt(t, s, i),
            t[vt] = e,
            t[Gt] = i
        } catch (a) {
            Xe(e, e.return, a)
        }
    }
    var bi = !1
      , $e = !1
      , Hc = !1
      , n1 = typeof WeakSet == "function" ? WeakSet : Set
      , dt = null;
    function V0(e, t) {
        if (e = e.containerInfo,
        ll = au,
        e = gd(e),
        ju(e)) {
            if ("selectionStart" in e)
                var i = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                e: {
                    i = (i = e.ownerDocument) && i.defaultView || window;
                    var s = i.getSelection && i.getSelection();
                    if (s && s.rangeCount !== 0) {
                        i = s.anchorNode;
                        var n = s.anchorOffset
                          , a = s.focusNode;
                        s = s.focusOffset;
                        try {
                            i.nodeType,
                            a.nodeType
                        } catch {
                            i = null;
                            break e
                        }
                        var u = 0
                          , c = -1
                          , d = -1
                          , g = 0
                          , G = 0
                          , T = e
                          , h = null;
                        t: for (; ; ) {
                            for (var v; T !== i || n !== 0 && T.nodeType !== 3 || (c = u + n),
                            T !== a || s !== 0 && T.nodeType !== 3 || (d = u + s),
                            T.nodeType === 3 && (u += T.nodeValue.length),
                            (v = T.firstChild) !== null; )
                                h = T,
                                T = v;
                            for (; ; ) {
                                if (T === e)
                                    break t;
                                if (h === i && ++g === n && (c = u),
                                h === a && ++G === s && (d = u),
                                (v = T.nextSibling) !== null)
                                    break;
                                T = h,
                                h = T.parentNode
                            }
                            T = v
                        }
                        i = c === -1 || d === -1 ? null : {
                            start: c,
                            end: d
                        }
                    } else
                        i = null
                }
            i = i || {
                start: 0,
                end: 0
            }
        } else
            i = null;
        for (dl = {
            focusedElem: e,
            selectionRange: i
        },
        au = !1,
        dt = t; dt !== null; )
            if (t = dt,
            e = t.child,
            (t.subtreeFlags & 1024) !== 0 && e !== null)
                e.return = t,
                dt = e;
            else
                for (; dt !== null; ) {
                    switch (t = dt,
                    a = t.alternate,
                    e = t.flags,
                    t.tag) {
                    case 0:
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((e & 1024) !== 0 && a !== null) {
                            e = void 0,
                            i = t,
                            n = a.memoizedProps,
                            a = a.memoizedState,
                            s = i.stateNode;
                            try {
                                var ae = ds(i.type, n, i.elementType === i.type);
                                e = s.getSnapshotBeforeUpdate(ae, a),
                                s.__reactInternalSnapshotBeforeUpdate = e
                            } catch (ee) {
                                Xe(i, i.return, ee)
                            }
                        }
                        break;
                    case 3:
                        if ((e & 1024) !== 0) {
                            if (e = t.stateNode.containerInfo,
                            i = e.nodeType,
                            i === 9)
                                yl(e);
                            else if (i === 1)
                                switch (e.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    yl(e);
                                    break;
                                default:
                                    e.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((e & 1024) !== 0)
                            throw Error(r(163))
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        dt = e;
                        break
                    }
                    dt = t.return
                }
    }
    function a1(e, t, i) {
        var s = i.flags;
        switch (i.tag) {
        case 0:
        case 11:
        case 15:
            ji(e, i),
            s & 4 && On(5, i);
            break;
        case 1:
            if (ji(e, i),
            s & 4)
                if (e = i.stateNode,
                t === null)
                    try {
                        e.componentDidMount()
                    } catch (u) {
                        Xe(i, i.return, u)
                    }
                else {
                    var n = ds(i.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate)
                    } catch (u) {
                        Xe(i, i.return, u)
                    }
                }
            s & 64 && Pr(i),
            s & 512 && Nn(i, i.return);
            break;
        case 3:
            if (ji(e, i),
            s & 64 && (e = i.updateQueue,
            e !== null)) {
                if (t = null,
                i.child !== null)
                    switch (i.child.tag) {
                    case 27:
                    case 5:
                        t = i.child.stateNode;
                        break;
                    case 1:
                        t = i.child.stateNode
                    }
                try {
                    Xd(e, t)
                } catch (u) {
                    Xe(i, i.return, u)
                }
            }
            break;
        case 27:
            t === null && s & 4 && s1(i);
        case 26:
        case 5:
            ji(e, i),
            t === null && s & 4 && t1(i),
            s & 512 && Nn(i, i.return);
            break;
        case 12:
            ji(e, i);
            break;
        case 13:
            ji(e, i),
            s & 4 && l1(e, i),
            s & 64 && (e = i.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null && (i = t2.bind(null, i),
            b2(e, i))));
            break;
        case 22:
            if (s = i.memoizedState !== null || bi,
            !s) {
                t = t !== null && t.memoizedState !== null || $e,
                n = bi;
                var a = $e;
                bi = s,
                ($e = t) && !a ? Ui(e, i, (i.subtreeFlags & 8772) !== 0) : ji(e, i),
                bi = n,
                $e = a
            }
            break;
        case 30:
            break;
        default:
            ji(e, i)
        }
    }
    function u1(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        u1(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && hu(t)),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    var Le = null
      , Et = !1;
    function _i(e, t, i) {
        for (i = i.child; i !== null; )
            c1(e, t, i),
            i = i.sibling
    }
    function c1(e, t, i) {
        if (Ne && typeof Ne.onCommitFiberUnmount == "function")
            try {
                Ne.onCommitFiberUnmount(ve, i)
            } catch {}
        switch (i.tag) {
        case 26:
            $e || ai(i, t),
            _i(e, t, i),
            i.memoizedState ? i.memoizedState.count-- : i.stateNode && (i = i.stateNode,
            i.parentNode.removeChild(i));
            break;
        case 27:
            $e || ai(i, t);
            var s = Le
              , n = Et;
            Qi(i.type) && (Le = i.stateNode,
            Et = !1),
            _i(e, t, i),
            kn(i.stateNode),
            Le = s,
            Et = n;
            break;
        case 5:
            $e || ai(i, t);
        case 6:
            if (s = Le,
            n = Et,
            Le = null,
            _i(e, t, i),
            Le = s,
            Et = n,
            Le !== null)
                if (Et)
                    try {
                        (Le.nodeType === 9 ? Le.body : Le.nodeName === "HTML" ? Le.ownerDocument.body : Le).removeChild(i.stateNode)
                    } catch (a) {
                        Xe(i, t, a)
                    }
                else
                    try {
                        Le.removeChild(i.stateNode)
                    } catch (a) {
                        Xe(i, t, a)
                    }
            break;
        case 18:
            Le !== null && (Et ? (e = Le,
            $1(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, i.stateNode),
            $n(e)) : $1(Le, i.stateNode));
            break;
        case 4:
            s = Le,
            n = Et,
            Le = i.stateNode.containerInfo,
            Et = !0,
            _i(e, t, i),
            Le = s,
            Et = n;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            $e || Bi(2, i, t),
            $e || Bi(4, i, t),
            _i(e, t, i);
            break;
        case 1:
            $e || (ai(i, t),
            s = i.stateNode,
            typeof s.componentWillUnmount == "function" && e1(i, t, s)),
            _i(e, t, i);
            break;
        case 21:
            _i(e, t, i);
            break;
        case 22:
            $e = (s = $e) || i.memoizedState !== null,
            _i(e, t, i),
            $e = s;
            break;
        default:
            _i(e, t, i)
        }
    }
    function l1(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null))))
            try {
                $n(e)
            } catch (i) {
                Xe(t, t.return, i)
            }
    }
    function K0(e) {
        switch (e.tag) {
        case 13:
        case 19:
            var t = e.stateNode;
            return t === null && (t = e.stateNode = new n1),
            t;
        case 22:
            return e = e.stateNode,
            t = e._retryCache,
            t === null && (t = e._retryCache = new n1),
            t;
        default:
            throw Error(r(435, e.tag))
        }
    }
    function Yc(e, t) {
        var i = K0(e);
        t.forEach(function(s) {
            var n = i2.bind(null, e, s);
            i.has(s) || (i.add(s),
            s.then(n, n))
        })
    }
    function Rt(e, t) {
        var i = t.deletions;
        if (i !== null)
            for (var s = 0; s < i.length; s++) {
                var n = i[s]
                  , a = e
                  , u = t
                  , c = u;
                e: for (; c !== null; ) {
                    switch (c.tag) {
                    case 27:
                        if (Qi(c.type)) {
                            Le = c.stateNode,
                            Et = !1;
                            break e
                        }
                        break;
                    case 5:
                        Le = c.stateNode,
                        Et = !1;
                        break e;
                    case 3:
                    case 4:
                        Le = c.stateNode.containerInfo,
                        Et = !0;
                        break e
                    }
                    c = c.return
                }
                if (Le === null)
                    throw Error(r(160));
                c1(a, u, n),
                Le = null,
                Et = !1,
                a = n.alternate,
                a !== null && (a.return = null),
                n.return = null
            }
        if (t.subtreeFlags & 13878)
            for (t = t.child; t !== null; )
                d1(t, e),
                t = t.sibling
    }
    var ei = null;
    function d1(e, t) {
        var i = e.alternate
          , s = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            Rt(t, e),
            Ct(e),
            s & 4 && (Bi(3, e, e.return),
            On(3, e),
            Bi(5, e, e.return));
            break;
        case 1:
            Rt(t, e),
            Ct(e),
            s & 512 && ($e || i === null || ai(i, i.return)),
            s & 64 && bi && (e = e.updateQueue,
            e !== null && (s = e.callbacks,
            s !== null && (i = e.shared.hiddenCallbacks,
            e.shared.hiddenCallbacks = i === null ? s : i.concat(s))));
            break;
        case 26:
            var n = ei;
            if (Rt(t, e),
            Ct(e),
            s & 512 && ($e || i === null || ai(i, i.return)),
            s & 4) {
                var a = i !== null ? i.memoizedState : null;
                if (s = e.memoizedState,
                i === null)
                    if (s === null)
                        if (e.stateNode === null) {
                            e: {
                                s = e.type,
                                i = e.memoizedProps,
                                n = n.ownerDocument || n;
                                t: switch (s) {
                                case "title":
                                    a = n.getElementsByTagName("title")[0],
                                    (!a || a[tn] || a[vt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(s),
                                    n.head.insertBefore(a, n.querySelector("head > title"))),
                                    pt(a, s, i),
                                    a[vt] = e,
                                    ct(a),
                                    s = a;
                                    break e;
                                case "link":
                                    var u = so("link", "href", n).get(s + (i.href || ""));
                                    if (u) {
                                        for (var c = 0; c < u.length; c++)
                                            if (a = u[c],
                                            a.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && a.getAttribute("rel") === (i.rel == null ? null : i.rel) && a.getAttribute("title") === (i.title == null ? null : i.title) && a.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                                                u.splice(c, 1);
                                                break t
                                            }
                                    }
                                    a = n.createElement(s),
                                    pt(a, s, i),
                                    n.head.appendChild(a);
                                    break;
                                case "meta":
                                    if (u = so("meta", "content", n).get(s + (i.content || ""))) {
                                        for (c = 0; c < u.length; c++)
                                            if (a = u[c],
                                            a.getAttribute("content") === (i.content == null ? null : "" + i.content) && a.getAttribute("name") === (i.name == null ? null : i.name) && a.getAttribute("property") === (i.property == null ? null : i.property) && a.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && a.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                                                u.splice(c, 1);
                                                break t
                                            }
                                    }
                                    a = n.createElement(s),
                                    pt(a, s, i),
                                    n.head.appendChild(a);
                                    break;
                                default:
                                    throw Error(r(468, s))
                                }
                                a[vt] = e,
                                ct(a),
                                s = a
                            }
                            e.stateNode = s
                        } else
                            no(n, e.type, e.stateNode);
                    else
                        e.stateNode = io(n, s, e.memoizedProps);
                else
                    a !== s ? (a === null ? i.stateNode !== null && (i = i.stateNode,
                    i.parentNode.removeChild(i)) : a.count--,
                    s === null ? no(n, e.type, e.stateNode) : io(n, s, e.memoizedProps)) : s === null && e.stateNode !== null && Bc(e, e.memoizedProps, i.memoizedProps)
            }
            break;
        case 27:
            Rt(t, e),
            Ct(e),
            s & 512 && ($e || i === null || ai(i, i.return)),
            i !== null && s & 4 && Bc(e, e.memoizedProps, i.memoizedProps);
            break;
        case 5:
            if (Rt(t, e),
            Ct(e),
            s & 512 && ($e || i === null || ai(i, i.return)),
            e.flags & 32) {
                n = e.stateNode;
                try {
                    _s(n, "")
                } catch (v) {
                    Xe(e, e.return, v)
                }
            }
            s & 4 && e.stateNode != null && (n = e.memoizedProps,
            Bc(e, n, i !== null ? i.memoizedProps : n)),
            s & 1024 && (Hc = !0);
            break;
        case 6:
            if (Rt(t, e),
            Ct(e),
            s & 4) {
                if (e.stateNode === null)
                    throw Error(r(162));
                s = e.memoizedProps,
                i = e.stateNode;
                try {
                    i.nodeValue = s
                } catch (v) {
                    Xe(e, e.return, v)
                }
            }
            break;
        case 3:
            if (iu = null,
            n = ei,
            ei = eu(t.containerInfo),
            Rt(t, e),
            ei = n,
            Ct(e),
            s & 4 && i !== null && i.memoizedState.isDehydrated)
                try {
                    $n(t.containerInfo)
                } catch (v) {
                    Xe(e, e.return, v)
                }
            Hc && (Hc = !1,
            r1(e));
            break;
        case 4:
            s = ei,
            ei = eu(e.stateNode.containerInfo),
            Rt(t, e),
            Ct(e),
            ei = s;
            break;
        case 12:
            Rt(t, e),
            Ct(e);
            break;
        case 13:
            Rt(t, e),
            Ct(e),
            e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (Zc = Yt()),
            s & 4 && (s = e.updateQueue,
            s !== null && (e.updateQueue = null,
            Yc(e, s)));
            break;
        case 22:
            n = e.memoizedState !== null;
            var d = i !== null && i.memoizedState !== null
              , g = bi
              , G = $e;
            if (bi = g || n,
            $e = G || d,
            Rt(t, e),
            $e = G,
            bi = g,
            Ct(e),
            s & 8192)
                e: for (t = e.stateNode,
                t._visibility = n ? t._visibility & -2 : t._visibility | 1,
                n && (i === null || d || bi || $e || rs(e)),
                i = null,
                t = e; ; ) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (i === null) {
                            d = i = t;
                            try {
                                if (a = d.stateNode,
                                n)
                                    u = a.style,
                                    typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none";
                                else {
                                    c = d.stateNode;
                                    var T = d.memoizedProps.style
                                      , h = T != null && T.hasOwnProperty("display") ? T.display : null;
                                    c.style.display = h == null || typeof h == "boolean" ? "" : ("" + h).trim()
                                }
                            } catch (v) {
                                Xe(d, d.return, v)
                            }
                        }
                    } else if (t.tag === 6) {
                        if (i === null) {
                            d = t;
                            try {
                                d.stateNode.nodeValue = n ? "" : d.memoizedProps
                            } catch (v) {
                                Xe(d, d.return, v)
                            }
                        }
                    } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === e)
                        break e;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e)
                            break e;
                        i === t && (i = null),
                        t = t.return
                    }
                    i === t && (i = null),
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            s & 4 && (s = e.updateQueue,
            s !== null && (i = s.retryQueue,
            i !== null && (s.retryQueue = null,
            Yc(e, i))));
            break;
        case 19:
            Rt(t, e),
            Ct(e),
            s & 4 && (s = e.updateQueue,
            s !== null && (e.updateQueue = null,
            Yc(e, s)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            Rt(t, e),
            Ct(e)
        }
    }
    function Ct(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                for (var i, s = e.return; s !== null; ) {
                    if (i1(s)) {
                        i = s;
                        break
                    }
                    s = s.return
                }
                if (i == null)
                    throw Error(r(160));
                switch (i.tag) {
                case 27:
                    var n = i.stateNode
                      , a = jc(e);
                    ka(e, a, n);
                    break;
                case 5:
                    var u = i.stateNode;
                    i.flags & 32 && (_s(u, ""),
                    i.flags &= -33);
                    var c = jc(e);
                    ka(e, c, u);
                    break;
                case 3:
                case 4:
                    var d = i.stateNode.containerInfo
                      , g = jc(e);
                    Uc(e, g, d);
                    break;
                default:
                    throw Error(r(161))
                }
            } catch (G) {
                Xe(e, e.return, G)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function r1(e) {
        if (e.subtreeFlags & 1024)
            for (e = e.child; e !== null; ) {
                var t = e;
                r1(t),
                t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
                e = e.sibling
            }
    }
    function ji(e, t) {
        if (t.subtreeFlags & 8772)
            for (t = t.child; t !== null; )
                a1(e, t.alternate, t),
                t = t.sibling
    }
    function rs(e) {
        for (e = e.child; e !== null; ) {
            var t = e;
            switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                Bi(4, t, t.return),
                rs(t);
                break;
            case 1:
                ai(t, t.return);
                var i = t.stateNode;
                typeof i.componentWillUnmount == "function" && e1(t, t.return, i),
                rs(t);
                break;
            case 27:
                kn(t.stateNode);
            case 26:
            case 5:
                ai(t, t.return),
                rs(t);
                break;
            case 22:
                t.memoizedState === null && rs(t);
                break;
            case 30:
                rs(t);
                break;
            default:
                rs(t)
            }
            e = e.sibling
        }
    }
    function Ui(e, t, i) {
        for (i = i && (t.subtreeFlags & 8772) !== 0,
        t = t.child; t !== null; ) {
            var s = t.alternate
              , n = e
              , a = t
              , u = a.flags;
            switch (a.tag) {
            case 0:
            case 11:
            case 15:
                Ui(n, a, i),
                On(4, a);
                break;
            case 1:
                if (Ui(n, a, i),
                s = a,
                n = s.stateNode,
                typeof n.componentDidMount == "function")
                    try {
                        n.componentDidMount()
                    } catch (g) {
                        Xe(s, s.return, g)
                    }
                if (s = a,
                n = s.updateQueue,
                n !== null) {
                    var c = s.stateNode;
                    try {
                        var d = n.shared.hiddenCallbacks;
                        if (d !== null)
                            for (n.shared.hiddenCallbacks = null,
                            n = 0; n < d.length; n++)
                                Yd(d[n], c)
                    } catch (g) {
                        Xe(s, s.return, g)
                    }
                }
                i && u & 64 && Pr(a),
                Nn(a, a.return);
                break;
            case 27:
                s1(a);
            case 26:
            case 5:
                Ui(n, a, i),
                i && s === null && u & 4 && t1(a),
                Nn(a, a.return);
                break;
            case 12:
                Ui(n, a, i);
                break;
            case 13:
                Ui(n, a, i),
                i && u & 4 && l1(n, a);
                break;
            case 22:
                a.memoizedState === null && Ui(n, a, i),
                Nn(a, a.return);
                break;
            case 30:
                break;
            default:
                Ui(n, a, i)
            }
            t = t.sibling
        }
    }
    function Xc(e, t) {
        var i = null;
        e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool),
        e = null,
        t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
        e !== i && (e != null && e.refCount++,
        i != null && hn(i))
    }
    function kc(e, t) {
        e = null,
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        t = t.memoizedState.cache,
        t !== e && (t.refCount++,
        e != null && hn(e))
    }
    function ui(e, t, i, s) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                o1(e, t, i, s),
                t = t.sibling
    }
    function o1(e, t, i, s) {
        var n = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            ui(e, t, i, s),
            n & 2048 && On(9, t);
            break;
        case 1:
            ui(e, t, i, s);
            break;
        case 3:
            ui(e, t, i, s),
            n & 2048 && (e = null,
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            t = t.memoizedState.cache,
            t !== e && (t.refCount++,
            e != null && hn(e)));
            break;
        case 12:
            if (n & 2048) {
                ui(e, t, i, s),
                e = t.stateNode;
                try {
                    var a = t.memoizedProps
                      , u = a.id
                      , c = a.onPostCommit;
                    typeof c == "function" && c(u, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0)
                } catch (d) {
                    Xe(t, t.return, d)
                }
            } else
                ui(e, t, i, s);
            break;
        case 13:
            ui(e, t, i, s);
            break;
        case 23:
            break;
        case 22:
            a = t.stateNode,
            u = t.alternate,
            t.memoizedState !== null ? a._visibility & 2 ? ui(e, t, i, s) : Rn(e, t) : a._visibility & 2 ? ui(e, t, i, s) : (a._visibility |= 2,
            Ys(e, t, i, s, (t.subtreeFlags & 10256) !== 0)),
            n & 2048 && Xc(u, t);
            break;
        case 24:
            ui(e, t, i, s),
            n & 2048 && kc(t.alternate, t);
            break;
        default:
            ui(e, t, i, s)
        }
    }
    function Ys(e, t, i, s, n) {
        for (n = n && (t.subtreeFlags & 10256) !== 0,
        t = t.child; t !== null; ) {
            var a = e
              , u = t
              , c = i
              , d = s
              , g = u.flags;
            switch (u.tag) {
            case 0:
            case 11:
            case 15:
                Ys(a, u, c, d, n),
                On(8, u);
                break;
            case 23:
                break;
            case 22:
                var G = u.stateNode;
                u.memoizedState !== null ? G._visibility & 2 ? Ys(a, u, c, d, n) : Rn(a, u) : (G._visibility |= 2,
                Ys(a, u, c, d, n)),
                n && g & 2048 && Xc(u.alternate, u);
                break;
            case 24:
                Ys(a, u, c, d, n),
                n && g & 2048 && kc(u.alternate, u);
                break;
            default:
                Ys(a, u, c, d, n)
            }
            t = t.sibling
        }
    }
    function Rn(e, t) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; ) {
                var i = e
                  , s = t
                  , n = s.flags;
                switch (s.tag) {
                case 22:
                    Rn(i, s),
                    n & 2048 && Xc(s.alternate, s);
                    break;
                case 24:
                    Rn(i, s),
                    n & 2048 && kc(s.alternate, s);
                    break;
                default:
                    Rn(i, s)
                }
                t = t.sibling
            }
    }
    var Cn = 8192;
    function Xs(e) {
        if (e.subtreeFlags & Cn)
            for (e = e.child; e !== null; )
                y1(e),
                e = e.sibling
    }
    function y1(e) {
        switch (e.tag) {
        case 26:
            Xs(e),
            e.flags & Cn && e.memoizedState !== null && N2(ei, e.memoizedState, e.memoizedProps);
            break;
        case 5:
            Xs(e);
            break;
        case 3:
        case 4:
            var t = ei;
            ei = eu(e.stateNode.containerInfo),
            Xs(e),
            ei = t;
            break;
        case 22:
            e.memoizedState === null && (t = e.alternate,
            t !== null && t.memoizedState !== null ? (t = Cn,
            Cn = 16777216,
            Xs(e),
            Cn = t) : Xs(e));
            break;
        default:
            Xs(e)
        }
    }
    function f1(e) {
        var t = e.alternate;
        if (t !== null && (e = t.child,
        e !== null)) {
            t.child = null;
            do
                t = e.sibling,
                e.sibling = null,
                e = t;
            while (e !== null)
        }
    }
    function Bn(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var i = 0; i < t.length; i++) {
                    var s = t[i];
                    dt = s,
                    g1(s, e)
                }
            f1(e)
        }
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                m1(e),
                e = e.sibling
    }
    function m1(e) {
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            Bn(e),
            e.flags & 2048 && Bi(9, e, e.return);
            break;
        case 3:
            Bn(e);
            break;
        case 12:
            Bn(e);
            break;
        case 22:
            var t = e.stateNode;
            e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3,
            wa(e)) : Bn(e);
            break;
        default:
            Bn(e)
        }
    }
    function wa(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var i = 0; i < t.length; i++) {
                    var s = t[i];
                    dt = s,
                    g1(s, e)
                }
            f1(e)
        }
        for (e = e.child; e !== null; ) {
            switch (t = e,
            t.tag) {
            case 0:
            case 11:
            case 15:
                Bi(8, t, t.return),
                wa(t);
                break;
            case 22:
                i = t.stateNode,
                i._visibility & 2 && (i._visibility &= -3,
                wa(t));
                break;
            default:
                wa(t)
            }
            e = e.sibling
        }
    }
    function g1(e, t) {
        for (; dt !== null; ) {
            var i = dt;
            switch (i.tag) {
            case 0:
            case 11:
            case 15:
                Bi(8, i, t);
                break;
            case 23:
            case 22:
                if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
                    var s = i.memoizedState.cachePool.pool;
                    s != null && s.refCount++
                }
                break;
            case 24:
                hn(i.memoizedState.cache)
            }
            if (s = i.child,
            s !== null)
                s.return = i,
                dt = s;
            else
                e: for (i = e; dt !== null; ) {
                    s = dt;
                    var n = s.sibling
                      , a = s.return;
                    if (u1(s),
                    s === i) {
                        dt = null;
                        break e
                    }
                    if (n !== null) {
                        n.return = a,
                        dt = n;
                        break e
                    }
                    dt = a
                }
        }
    }
    var J0 = {
        getCacheForType: function(e) {
            var t = bt(nt)
              , i = t.data.get(e);
            return i === void 0 && (i = e(),
            t.data.set(e, i)),
            i
        }
    }
      , $0 = typeof WeakMap == "function" ? WeakMap : Map
      , Re = 0
      , we = null
      , Se = null
      , Te = 0
      , Ce = 0
      , Bt = null
      , Hi = !1
      , ks = !1
      , wc = !1
      , qi = 0
      , Ke = 0
      , Yi = 0
      , os = 0
      , Qc = 0
      , Wt = 0
      , ws = 0
      , jn = null
      , At = null
      , Lc = !1
      , Zc = 0
      , Qa = 1 / 0
      , La = null
      , Xi = null
      , gt = 0
      , ki = null
      , Qs = null
      , Ls = 0
      , Vc = 0
      , Kc = null
      , p1 = null
      , Un = 0
      , Jc = null;
    function jt() {
        if ((Re & 2) !== 0 && Te !== 0)
            return Te & -Te;
        if (y.T !== null) {
            var e = Os;
            return e !== 0 ? e : tl()
        }
        return wt()
    }
    function h1() {
        Wt === 0 && (Wt = (Te & 536870912) === 0 || ze ? St() : 536870912);
        var e = $t.current;
        return e !== null && (e.flags |= 32),
        Wt
    }
    function Ut(e, t, i) {
        (e === we && (Ce === 2 || Ce === 9) || e.cancelPendingCommit !== null) && (Zs(e, 0),
        wi(e, Te, Wt, !1)),
        ke(e, i),
        ((Re & 2) === 0 || e !== we) && (e === we && ((Re & 2) === 0 && (os |= i),
        Ke === 4 && wi(e, Te, Wt, !1)),
        ci(e))
    }
    function v1(e, t, i) {
        if ((Re & 6) !== 0)
            throw Error(r(327));
        var s = !i && (t & 124) === 0 && (t & e.expiredLanes) === 0 || it(e, t)
          , n = s ? I0(e, t) : Fc(e, t, !0)
          , a = s;
        do {
            if (n === 0) {
                ks && !s && wi(e, t, 0, !1);
                break
            } else {
                if (i = e.current.alternate,
                a && !W0(i)) {
                    n = Fc(e, t, !1),
                    a = !1;
                    continue
                }
                if (n === 2) {
                    if (a = t,
                    e.errorRecoveryDisabledLanes & a)
                        var u = 0;
                    else
                        u = e.pendingLanes & -536870913,
                        u = u !== 0 ? u : u & 536870912 ? 536870912 : 0;
                    if (u !== 0) {
                        t = u;
                        e: {
                            var c = e;
                            n = jn;
                            var d = c.current.memoizedState.isDehydrated;
                            if (d && (Zs(c, u).flags |= 256),
                            u = Fc(c, u, !1),
                            u !== 2) {
                                if (wc && !d) {
                                    c.errorRecoveryDisabledLanes |= a,
                                    os |= a,
                                    n = 4;
                                    break e
                                }
                                a = At,
                                At = n,
                                a !== null && (At === null ? At = a : At.push.apply(At, a))
                            }
                            n = u
                        }
                        if (a = !1,
                        n !== 2)
                            continue
                    }
                }
                if (n === 1) {
                    Zs(e, 0),
                    wi(e, t, 0, !0);
                    break
                }
                e: {
                    switch (s = e,
                    a = n,
                    a) {
                    case 0:
                    case 1:
                        throw Error(r(345));
                    case 4:
                        if ((t & 4194048) !== t)
                            break;
                    case 6:
                        wi(s, t, Wt, !Hi);
                        break e;
                    case 2:
                        At = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(r(329))
                    }
                    if ((t & 62914560) === t && (n = Zc + 300 - Yt(),
                    10 < n)) {
                        if (wi(s, t, Wt, !Hi),
                        kt(s, 0, !0) !== 0)
                            break e;
                        s.timeoutHandle = K1(b1.bind(null, s, i, At, La, Lc, t, Wt, os, ws, Hi, a, 2, -0, 0), n);
                        break e
                    }
                    b1(s, i, At, La, Lc, t, Wt, os, ws, Hi, a, 0, -0, 0)
                }
            }
            break
        } while (!0);
        ci(e)
    }
    function b1(e, t, i, s, n, a, u, c, d, g, G, T, h, v) {
        if (e.timeoutHandle = -1,
        T = t.subtreeFlags,
        (T & 8192 || (T & 16785408) === 16785408) && (Ln = {
            stylesheets: null,
            count: 0,
            unsuspend: O2
        },
        y1(t),
        T = R2(),
        T !== null)) {
            e.cancelPendingCommit = T(E1.bind(null, e, t, a, i, s, n, u, c, d, G, 1, h, v)),
            wi(e, a, u, !g);
            return
        }
        E1(e, t, a, i, s, n, u, c, d)
    }
    function W0(e) {
        for (var t = e; ; ) {
            var i = t.tag;
            if ((i === 0 || i === 11 || i === 15) && t.flags & 16384 && (i = t.updateQueue,
            i !== null && (i = i.stores,
            i !== null)))
                for (var s = 0; s < i.length; s++) {
                    var n = i[s]
                      , a = n.getSnapshot;
                    n = n.value;
                    try {
                        if (!Ot(a(), n))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (i = t.child,
            t.subtreeFlags & 16384 && i !== null)
                i.return = t,
                t = i;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function wi(e, t, i, s) {
        t &= ~Qc,
        t &= ~os,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        s && (e.warmLanes |= t),
        s = e.expirationTimes;
        for (var n = t; 0 < n; ) {
            var a = 31 - Ae(n)
              , u = 1 << a;
            s[a] = -1,
            n &= ~u
        }
        i !== 0 && Ti(e, i, t)
    }
    function Za() {
        return (Re & 6) === 0 ? (Hn(0),
        !1) : !0
    }
    function $c() {
        if (Se !== null) {
            if (Ce === 0)
                var e = Se.return;
            else
                e = Se,
                fi = as = null,
                yc(e),
                Us = null,
                Dn = 0,
                e = Se;
            for (; e !== null; )
                Ir(e.alternate, e),
                e = e.return;
            Se = null
        }
    }
    function Zs(e, t) {
        var i = e.timeoutHandle;
        i !== -1 && (e.timeoutHandle = -1,
        m2(i)),
        i = e.cancelPendingCommit,
        i !== null && (e.cancelPendingCommit = null,
        i()),
        $c(),
        we = e,
        Se = i = ri(e.current, null),
        Te = t,
        Ce = 0,
        Bt = null,
        Hi = !1,
        ks = it(e, t),
        wc = !1,
        ws = Wt = Qc = os = Yi = Ke = 0,
        At = jn = null,
        Lc = !1,
        (t & 8) !== 0 && (t |= t & 32);
        var s = e.entangledLanes;
        if (s !== 0)
            for (e = e.entanglements,
            s &= t; 0 < s; ) {
                var n = 31 - Ae(s)
                  , a = 1 << n;
                t |= e[n],
                s &= ~a
            }
        return qi = t,
        fa(),
        i
    }
    function _1(e, t) {
        he = null,
        y.H = Na,
        t === bn || t === Sa ? (t = Ud(),
        Ce = 3) : t === Cd ? (t = Ud(),
        Ce = 4) : Ce = t === Hr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1,
        Bt = t,
        Se === null && (Ke = 1,
        Ua(e, Zt(t, e.current)))
    }
    function q1() {
        var e = y.H;
        return y.H = Na,
        e === null ? Na : e
    }
    function S1() {
        var e = y.A;
        return y.A = J0,
        e
    }
    function Wc() {
        Ke = 4,
        Hi || (Te & 4194048) !== Te && $t.current !== null || (ks = !0),
        (Yi & 134217727) === 0 && (os & 134217727) === 0 || we === null || wi(we, Te, Wt, !1)
    }
    function Fc(e, t, i) {
        var s = Re;
        Re |= 2;
        var n = q1()
          , a = S1();
        (we !== e || Te !== t) && (La = null,
        Zs(e, t)),
        t = !1;
        var u = Ke;
        e: do
            try {
                if (Ce !== 0 && Se !== null) {
                    var c = Se
                      , d = Bt;
                    switch (Ce) {
                    case 8:
                        $c(),
                        u = 6;
                        break e;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        $t.current === null && (t = !0);
                        var g = Ce;
                        if (Ce = 0,
                        Bt = null,
                        Vs(e, c, d, g),
                        i && ks) {
                            u = 0;
                            break e
                        }
                        break;
                    default:
                        g = Ce,
                        Ce = 0,
                        Bt = null,
                        Vs(e, c, d, g)
                    }
                }
                F0(),
                u = Ke;
                break
            } catch (G) {
                _1(e, G)
            }
        while (!0);
        return t && e.shellSuspendCounter++,
        fi = as = null,
        Re = s,
        y.H = n,
        y.A = a,
        Se === null && (we = null,
        Te = 0,
        fa()),
        u
    }
    function F0() {
        for (; Se !== null; )
            G1(Se)
    }
    function I0(e, t) {
        var i = Re;
        Re |= 2;
        var s = q1()
          , n = S1();
        we !== e || Te !== t ? (La = null,
        Qa = Yt() + 500,
        Zs(e, t)) : ks = it(e, t);
        e: do
            try {
                if (Ce !== 0 && Se !== null) {
                    t = Se;
                    var a = Bt;
                    t: switch (Ce) {
                    case 1:
                        Ce = 0,
                        Bt = null,
                        Vs(e, t, a, 1);
                        break;
                    case 2:
                    case 9:
                        if (Bd(a)) {
                            Ce = 0,
                            Bt = null,
                            x1(t);
                            break
                        }
                        t = function() {
                            Ce !== 2 && Ce !== 9 || we !== e || (Ce = 7),
                            ci(e)
                        }
                        ,
                        a.then(t, t);
                        break e;
                    case 3:
                        Ce = 7;
                        break e;
                    case 4:
                        Ce = 5;
                        break e;
                    case 7:
                        Bd(a) ? (Ce = 0,
                        Bt = null,
                        x1(t)) : (Ce = 0,
                        Bt = null,
                        Vs(e, t, a, 7));
                        break;
                    case 5:
                        var u = null;
                        switch (Se.tag) {
                        case 26:
                            u = Se.memoizedState;
                        case 5:
                        case 27:
                            var c = Se;
                            if (!u || ao(u)) {
                                Ce = 0,
                                Bt = null;
                                var d = c.sibling;
                                if (d !== null)
                                    Se = d;
                                else {
                                    var g = c.return;
                                    g !== null ? (Se = g,
                                    Va(g)) : Se = null
                                }
                                break t
                            }
                        }
                        Ce = 0,
                        Bt = null,
                        Vs(e, t, a, 5);
                        break;
                    case 6:
                        Ce = 0,
                        Bt = null,
                        Vs(e, t, a, 6);
                        break;
                    case 8:
                        $c(),
                        Ke = 6;
                        break e;
                    default:
                        throw Error(r(462))
                    }
                }
                P0();
                break
            } catch (G) {
                _1(e, G)
            }
        while (!0);
        return fi = as = null,
        y.H = s,
        y.A = n,
        Re = i,
        Se !== null ? 0 : (we = null,
        Te = 0,
        fa(),
        Ke)
    }
    function P0() {
        for (; Se !== null && !en(); )
            G1(Se)
    }
    function G1(e) {
        var t = Wr(e.alternate, e, qi);
        e.memoizedProps = e.pendingProps,
        t === null ? Va(e) : Se = t
    }
    function x1(e) {
        var t = e
          , i = t.alternate;
        switch (t.tag) {
        case 15:
        case 0:
            t = Lr(i, t, t.pendingProps, t.type, void 0, Te);
            break;
        case 11:
            t = Lr(i, t, t.pendingProps, t.type.render, t.ref, Te);
            break;
        case 5:
            yc(t);
        default:
            Ir(i, t),
            t = Se = Td(t, qi),
            t = Wr(i, t, qi)
        }
        e.memoizedProps = e.pendingProps,
        t === null ? Va(e) : Se = t
    }
    function Vs(e, t, i, s) {
        fi = as = null,
        yc(t),
        Us = null,
        Dn = 0;
        var n = t.return;
        try {
            if (w0(e, n, t, i, Te)) {
                Ke = 1,
                Ua(e, Zt(i, e.current)),
                Se = null;
                return
            }
        } catch (a) {
            if (n !== null)
                throw Se = n,
                a;
            Ke = 1,
            Ua(e, Zt(i, e.current)),
            Se = null;
            return
        }
        t.flags & 32768 ? (ze || s === 1 ? e = !0 : ks || (Te & 536870912) !== 0 ? e = !1 : (Hi = e = !0,
        (s === 2 || s === 9 || s === 3 || s === 6) && (s = $t.current,
        s !== null && s.tag === 13 && (s.flags |= 16384))),
        T1(t, e)) : Va(t)
    }
    function Va(e) {
        var t = e;
        do {
            if ((t.flags & 32768) !== 0) {
                T1(t, Hi);
                return
            }
            e = t.return;
            var i = L0(t.alternate, t, qi);
            if (i !== null) {
                Se = i;
                return
            }
            if (t = t.sibling,
            t !== null) {
                Se = t;
                return
            }
            Se = t = e
        } while (t !== null);
        Ke === 0 && (Ke = 5)
    }
    function T1(e, t) {
        do {
            var i = Z0(e.alternate, e);
            if (i !== null) {
                i.flags &= 32767,
                Se = i;
                return
            }
            if (i = e.return,
            i !== null && (i.flags |= 32768,
            i.subtreeFlags = 0,
            i.deletions = null),
            !t && (e = e.sibling,
            e !== null)) {
                Se = e;
                return
            }
            Se = e = i
        } while (e !== null);
        Ke = 6,
        Se = null
    }
    function E1(e, t, i, s, n, a, u, c, d) {
        e.cancelPendingCommit = null;
        do
            Ka();
        while (gt !== 0);
        if ((Re & 6) !== 0)
            throw Error(r(327));
        if (t !== null) {
            if (t === e.current)
                throw Error(r(177));
            if (a = t.lanes | t.childLanes,
            a |= ku,
            Mt(e, i, a, u, c, d),
            e === we && (Se = we = null,
            Te = 0),
            Qs = t,
            ki = e,
            Ls = i,
            Vc = a,
            Kc = n,
            p1 = s,
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null,
            e.callbackPriority = 0,
            s2(B, function() {
                return O1(),
                null
            })) : (e.callbackNode = null,
            e.callbackPriority = 0),
            s = (t.flags & 13878) !== 0,
            (t.subtreeFlags & 13878) !== 0 || s) {
                s = y.T,
                y.T = null,
                n = S.p,
                S.p = 2,
                u = Re,
                Re |= 4;
                try {
                    V0(e, t, i)
                } finally {
                    Re = u,
                    S.p = n,
                    y.T = s
                }
            }
            gt = 1,
            A1(),
            D1(),
            z1()
        }
    }
    function A1() {
        if (gt === 1) {
            gt = 0;
            var e = ki
              , t = Qs
              , i = (t.flags & 13878) !== 0;
            if ((t.subtreeFlags & 13878) !== 0 || i) {
                i = y.T,
                y.T = null;
                var s = S.p;
                S.p = 2;
                var n = Re;
                Re |= 4;
                try {
                    d1(t, e);
                    var a = dl
                      , u = gd(e.containerInfo)
                      , c = a.focusedElem
                      , d = a.selectionRange;
                    if (u !== c && c && c.ownerDocument && md(c.ownerDocument.documentElement, c)) {
                        if (d !== null && ju(c)) {
                            var g = d.start
                              , G = d.end;
                            if (G === void 0 && (G = g),
                            "selectionStart" in c)
                                c.selectionStart = g,
                                c.selectionEnd = Math.min(G, c.value.length);
                            else {
                                var T = c.ownerDocument || document
                                  , h = T && T.defaultView || window;
                                if (h.getSelection) {
                                    var v = h.getSelection()
                                      , ae = c.textContent.length
                                      , ee = Math.min(d.start, ae)
                                      , He = d.end === void 0 ? ee : Math.min(d.end, ae);
                                    !v.extend && ee > He && (u = He,
                                    He = ee,
                                    ee = u);
                                    var f = fd(c, ee)
                                      , o = fd(c, He);
                                    if (f && o && (v.rangeCount !== 1 || v.anchorNode !== f.node || v.anchorOffset !== f.offset || v.focusNode !== o.node || v.focusOffset !== o.offset)) {
                                        var m = T.createRange();
                                        m.setStart(f.node, f.offset),
                                        v.removeAllRanges(),
                                        ee > He ? (v.addRange(m),
                                        v.extend(o.node, o.offset)) : (m.setEnd(o.node, o.offset),
                                        v.addRange(m))
                                    }
                                }
                            }
                        }
                        for (T = [],
                        v = c; v = v.parentNode; )
                            v.nodeType === 1 && T.push({
                                element: v,
                                left: v.scrollLeft,
                                top: v.scrollTop
                            });
                        for (typeof c.focus == "function" && c.focus(),
                        c = 0; c < T.length; c++) {
                            var x = T[c];
                            x.element.scrollLeft = x.left,
                            x.element.scrollTop = x.top
                        }
                    }
                    au = !!ll,
                    dl = ll = null
                } finally {
                    Re = n,
                    S.p = s,
                    y.T = i
                }
            }
            e.current = t,
            gt = 2
        }
    }
    function D1() {
        if (gt === 2) {
            gt = 0;
            var e = ki
              , t = Qs
              , i = (t.flags & 8772) !== 0;
            if ((t.subtreeFlags & 8772) !== 0 || i) {
                i = y.T,
                y.T = null;
                var s = S.p;
                S.p = 2;
                var n = Re;
                Re |= 4;
                try {
                    a1(e, t.alternate, t)
                } finally {
                    Re = n,
                    S.p = s,
                    y.T = i
                }
            }
            gt = 3
        }
    }
    function z1() {
        if (gt === 4 || gt === 3) {
            gt = 0,
            mu();
            var e = ki
              , t = Qs
              , i = Ls
              , s = p1;
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? gt = 5 : (gt = 0,
            Qs = ki = null,
            M1(e, e.pendingLanes));
            var n = e.pendingLanes;
            if (n === 0 && (Xi = null),
            ft(i),
            t = t.stateNode,
            Ne && typeof Ne.onCommitFiberRoot == "function")
                try {
                    Ne.onCommitFiberRoot(ve, t, void 0, (t.current.flags & 128) === 128)
                } catch {}
            if (s !== null) {
                t = y.T,
                n = S.p,
                S.p = 2,
                y.T = null;
                try {
                    for (var a = e.onRecoverableError, u = 0; u < s.length; u++) {
                        var c = s[u];
                        a(c.value, {
                            componentStack: c.stack
                        })
                    }
                } finally {
                    y.T = t,
                    S.p = n
                }
            }
            (Ls & 3) !== 0 && Ka(),
            ci(e),
            n = e.pendingLanes,
            (i & 4194090) !== 0 && (n & 42) !== 0 ? e === Jc ? Un++ : (Un = 0,
            Jc = e) : Un = 0,
            Hn(0)
        }
    }
    function M1(e, t) {
        (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache,
        t != null && (e.pooledCache = null,
        hn(t)))
    }
    function Ka(e) {
        return A1(),
        D1(),
        z1(),
        O1()
    }
    function O1() {
        if (gt !== 5)
            return !1;
        var e = ki
          , t = Vc;
        Vc = 0;
        var i = ft(Ls)
          , s = y.T
          , n = S.p;
        try {
            S.p = 32 > i ? 32 : i,
            y.T = null,
            i = Kc,
            Kc = null;
            var a = ki
              , u = Ls;
            if (gt = 0,
            Qs = ki = null,
            Ls = 0,
            (Re & 6) !== 0)
                throw Error(r(331));
            var c = Re;
            if (Re |= 4,
            m1(a.current),
            o1(a, a.current, u, i),
            Re = c,
            Hn(0, !1),
            Ne && typeof Ne.onPostCommitFiberRoot == "function")
                try {
                    Ne.onPostCommitFiberRoot(ve, a)
                } catch {}
            return !0
        } finally {
            S.p = n,
            y.T = s,
            M1(e, t)
        }
    }
    function N1(e, t, i) {
        t = Zt(i, t),
        t = Ec(e.stateNode, t, 2),
        e = Oi(e, t, 2),
        e !== null && (ke(e, 2),
        ci(e))
    }
    function Xe(e, t, i) {
        if (e.tag === 3)
            N1(e, e, i);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    N1(t, e, i);
                    break
                } else if (t.tag === 1) {
                    var s = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (Xi === null || !Xi.has(s))) {
                        e = Zt(i, e),
                        i = jr(2),
                        s = Oi(t, i, 2),
                        s !== null && (Ur(i, s, t, e),
                        ke(s, 2),
                        ci(s));
                        break
                    }
                }
                t = t.return
            }
    }
    function Ic(e, t, i) {
        var s = e.pingCache;
        if (s === null) {
            s = e.pingCache = new $0;
            var n = new Set;
            s.set(t, n)
        } else
            n = s.get(t),
            n === void 0 && (n = new Set,
            s.set(t, n));
        n.has(i) || (wc = !0,
        n.add(i),
        e = e2.bind(null, e, t, i),
        t.then(e, e))
    }
    function e2(e, t, i) {
        var s = e.pingCache;
        s !== null && s.delete(t),
        e.pingedLanes |= e.suspendedLanes & i,
        e.warmLanes &= ~i,
        we === e && (Te & i) === i && (Ke === 4 || Ke === 3 && (Te & 62914560) === Te && 300 > Yt() - Zc ? (Re & 2) === 0 && Zs(e, 0) : Qc |= i,
        ws === Te && (ws = 0)),
        ci(e)
    }
    function R1(e, t) {
        t === 0 && (t = It()),
        e = As(e, t),
        e !== null && (ke(e, t),
        ci(e))
    }
    function t2(e) {
        var t = e.memoizedState
          , i = 0;
        t !== null && (i = t.retryLane),
        R1(e, i)
    }
    function i2(e, t) {
        var i = 0;
        switch (e.tag) {
        case 13:
            var s = e.stateNode
              , n = e.memoizedState;
            n !== null && (i = n.retryLane);
            break;
        case 19:
            s = e.stateNode;
            break;
        case 22:
            s = e.stateNode._retryCache;
            break;
        default:
            throw Error(r(314))
        }
        s !== null && s.delete(t),
        R1(e, i)
    }
    function s2(e, t) {
        return ht(e, t)
    }
    var Ja = null
      , Ks = null
      , Pc = !1
      , $a = !1
      , el = !1
      , ys = 0;
    function ci(e) {
        e !== Ks && e.next === null && (Ks === null ? Ja = Ks = e : Ks = Ks.next = e),
        $a = !0,
        Pc || (Pc = !0,
        a2())
    }
    function Hn(e, t) {
        if (!el && $a) {
            el = !0;
            do
                for (var i = !1, s = Ja; s !== null; ) {
                    if (e !== 0) {
                        var n = s.pendingLanes;
                        if (n === 0)
                            var a = 0;
                        else {
                            var u = s.suspendedLanes
                              , c = s.pingedLanes;
                            a = (1 << 31 - Ae(42 | e) + 1) - 1,
                            a &= n & ~(u & ~c),
                            a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0
                        }
                        a !== 0 && (i = !0,
                        U1(s, a))
                    } else
                        a = Te,
                        a = kt(s, s === we ? a : 0, s.cancelPendingCommit !== null || s.timeoutHandle !== -1),
                        (a & 3) === 0 || it(s, a) || (i = !0,
                        U1(s, a));
                    s = s.next
                }
            while (i);
            el = !1
        }
    }
    function n2() {
        C1()
    }
    function C1() {
        $a = Pc = !1;
        var e = 0;
        ys !== 0 && (f2() && (e = ys),
        ys = 0);
        for (var t = Yt(), i = null, s = Ja; s !== null; ) {
            var n = s.next
              , a = B1(s, t);
            a === 0 ? (s.next = null,
            i === null ? Ja = n : i.next = n,
            n === null && (Ks = i)) : (i = s,
            (e !== 0 || (a & 3) !== 0) && ($a = !0)),
            s = n
        }
        Hn(e)
    }
    function B1(e, t) {
        for (var i = e.suspendedLanes, s = e.pingedLanes, n = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a; ) {
            var u = 31 - Ae(a)
              , c = 1 << u
              , d = n[u];
            d === -1 ? ((c & i) === 0 || (c & s) !== 0) && (n[u] = zt(c, t)) : d <= t && (e.expiredLanes |= c),
            a &= ~c
        }
        if (t = we,
        i = Te,
        i = kt(e, e === t ? i : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        s = e.callbackNode,
        i === 0 || e === t && (Ce === 2 || Ce === 9) || e.cancelPendingCommit !== null)
            return s !== null && s !== null && Ht(s),
            e.callbackNode = null,
            e.callbackPriority = 0;
        if ((i & 3) === 0 || it(e, i)) {
            if (t = i & -i,
            t === e.callbackPriority)
                return t;
            switch (s !== null && Ht(s),
            ft(i)) {
            case 2:
            case 8:
                i = ea;
                break;
            case 32:
                i = B;
                break;
            case 268435456:
                i = P;
                break;
            default:
                i = B
            }
            return s = j1.bind(null, e),
            i = ht(i, s),
            e.callbackPriority = t,
            e.callbackNode = i,
            t
        }
        return s !== null && s !== null && Ht(s),
        e.callbackPriority = 2,
        e.callbackNode = null,
        2
    }
    function j1(e, t) {
        if (gt !== 0 && gt !== 5)
            return e.callbackNode = null,
            e.callbackPriority = 0,
            null;
        var i = e.callbackNode;
        if (Ka() && e.callbackNode !== i)
            return null;
        var s = Te;
        return s = kt(e, e === we ? s : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        s === 0 ? null : (v1(e, s, t),
        B1(e, Yt()),
        e.callbackNode != null && e.callbackNode === i ? j1.bind(null, e) : null)
    }
    function U1(e, t) {
        if (Ka())
            return null;
        v1(e, t, !0)
    }
    function a2() {
        g2(function() {
            (Re & 6) !== 0 ? ht(Pn, n2) : C1()
        })
    }
    function tl() {
        return ys === 0 && (ys = St()),
        ys
    }
    function H1(e) {
        return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ua("" + e)
    }
    function Y1(e, t) {
        var i = t.ownerDocument.createElement("input");
        return i.name = t.name,
        i.value = t.value,
        e.id && i.setAttribute("form", e.id),
        t.parentNode.insertBefore(i, t),
        e = new FormData(e),
        i.parentNode.removeChild(i),
        e
    }
    function u2(e, t, i, s, n) {
        if (t === "submit" && i && i.stateNode === n) {
            var a = H1((n[Gt] || null).action)
              , u = s.submitter;
            u && (t = (t = u[Gt] || null) ? H1(t.formAction) : u.getAttribute("formAction"),
            t !== null && (a = t,
            u = null));
            var c = new ra("action","action",null,s,n);
            e.push({
                event: c,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (s.defaultPrevented) {
                            if (ys !== 0) {
                                var d = u ? Y1(n, u) : new FormData(n);
                                qc(i, {
                                    pending: !0,
                                    data: d,
                                    method: n.method,
                                    action: a
                                }, null, d)
                            }
                        } else
                            typeof a == "function" && (c.preventDefault(),
                            d = u ? Y1(n, u) : new FormData(n),
                            qc(i, {
                                pending: !0,
                                data: d,
                                method: n.method,
                                action: a
                            }, a, d))
                    },
                    currentTarget: n
                }]
            })
        }
    }
    for (var il = 0; il < Xu.length; il++) {
        var sl = Xu[il]
          , c2 = sl.toLowerCase()
          , l2 = sl[0].toUpperCase() + sl.slice(1);
        Pt(c2, "on" + l2)
    }
    Pt(vd, "onAnimationEnd"),
    Pt(bd, "onAnimationIteration"),
    Pt(_d, "onAnimationStart"),
    Pt("dblclick", "onDoubleClick"),
    Pt("focusin", "onFocus"),
    Pt("focusout", "onBlur"),
    Pt(T0, "onTransitionRun"),
    Pt(E0, "onTransitionStart"),
    Pt(A0, "onTransitionCancel"),
    Pt(qd, "onTransitionEnd"),
    hs("onMouseEnter", ["mouseout", "mouseover"]),
    hs("onMouseLeave", ["mouseout", "mouseover"]),
    hs("onPointerEnter", ["pointerout", "pointerover"]),
    hs("onPointerLeave", ["pointerout", "pointerover"]),
    Wi("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    Wi("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    Wi("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Wi("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    Wi("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    Wi("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Yn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , d2 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yn));
    function X1(e, t) {
        t = (t & 4) !== 0;
        for (var i = 0; i < e.length; i++) {
            var s = e[i]
              , n = s.event;
            s = s.listeners;
            e: {
                var a = void 0;
                if (t)
                    for (var u = s.length - 1; 0 <= u; u--) {
                        var c = s[u]
                          , d = c.instance
                          , g = c.currentTarget;
                        if (c = c.listener,
                        d !== a && n.isPropagationStopped())
                            break e;
                        a = c,
                        n.currentTarget = g;
                        try {
                            a(n)
                        } catch (G) {
                            ja(G)
                        }
                        n.currentTarget = null,
                        a = d
                    }
                else
                    for (u = 0; u < s.length; u++) {
                        if (c = s[u],
                        d = c.instance,
                        g = c.currentTarget,
                        c = c.listener,
                        d !== a && n.isPropagationStopped())
                            break e;
                        a = c,
                        n.currentTarget = g;
                        try {
                            a(n)
                        } catch (G) {
                            ja(G)
                        }
                        n.currentTarget = null,
                        a = d
                    }
            }
        }
    }
    function Ge(e, t) {
        var i = t[pu];
        i === void 0 && (i = t[pu] = new Set);
        var s = e + "__bubble";
        i.has(s) || (k1(t, e, 2, !1),
        i.add(s))
    }
    function nl(e, t, i) {
        var s = 0;
        t && (s |= 4),
        k1(i, e, s, t)
    }
    var Wa = "_reactListening" + Math.random().toString(36).slice(2);
    function al(e) {
        if (!e[Wa]) {
            e[Wa] = !0,
            Cl.forEach(function(i) {
                i !== "selectionchange" && (d2.has(i) || nl(i, !1, e),
                nl(i, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[Wa] || (t[Wa] = !0,
            nl("selectionchange", !1, t))
        }
    }
    function k1(e, t, i, s) {
        switch (yo(t)) {
        case 2:
            var n = j2;
            break;
        case 8:
            n = U2;
            break;
        default:
            n = bl
        }
        i = n.bind(null, t, i, e),
        n = void 0,
        !Au || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0),
        s ? n !== void 0 ? e.addEventListener(t, i, {
            capture: !0,
            passive: n
        }) : e.addEventListener(t, i, !0) : n !== void 0 ? e.addEventListener(t, i, {
            passive: n
        }) : e.addEventListener(t, i, !1)
    }
    function ul(e, t, i, s, n) {
        var a = s;
        if ((t & 1) === 0 && (t & 2) === 0 && s !== null)
            e: for (; ; ) {
                if (s === null)
                    return;
                var u = s.tag;
                if (u === 3 || u === 4) {
                    var c = s.stateNode.containerInfo;
                    if (c === n)
                        break;
                    if (u === 4)
                        for (u = s.return; u !== null; ) {
                            var d = u.tag;
                            if ((d === 3 || d === 4) && u.stateNode.containerInfo === n)
                                return;
                            u = u.return
                        }
                    for (; c !== null; ) {
                        if (u = ms(c),
                        u === null)
                            return;
                        if (d = u.tag,
                        d === 5 || d === 6 || d === 26 || d === 27) {
                            s = a = u;
                            continue e
                        }
                        c = c.parentNode
                    }
                }
                s = s.return
            }
        Jl(function() {
            var g = a
              , G = Tu(i)
              , T = [];
            e: {
                var h = Sd.get(e);
                if (h !== void 0) {
                    var v = ra
                      , ae = e;
                    switch (e) {
                    case "keypress":
                        if (la(i) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        v = s0;
                        break;
                    case "focusin":
                        ae = "focus",
                        v = Ou;
                        break;
                    case "focusout":
                        ae = "blur",
                        v = Ou;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        v = Ou;
                        break;
                    case "click":
                        if (i.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        v = Fl;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        v = Zo;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        v = u0;
                        break;
                    case vd:
                    case bd:
                    case _d:
                        v = Jo;
                        break;
                    case qd:
                        v = l0;
                        break;
                    case "scroll":
                    case "scrollend":
                        v = Qo;
                        break;
                    case "wheel":
                        v = r0;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        v = Wo;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        v = Pl;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        v = y0
                    }
                    var ee = (t & 4) !== 0
                      , He = !ee && (e === "scroll" || e === "scrollend")
                      , f = ee ? h !== null ? h + "Capture" : null : h;
                    ee = [];
                    for (var o = g, m; o !== null; ) {
                        var x = o;
                        if (m = x.stateNode,
                        x = x.tag,
                        x !== 5 && x !== 26 && x !== 27 || m === null || f === null || (x = nn(o, f),
                        x != null && ee.push(Xn(o, x, m))),
                        He)
                            break;
                        o = o.return
                    }
                    0 < ee.length && (h = new v(h,ae,null,i,G),
                    T.push({
                        event: h,
                        listeners: ee
                    }))
                }
            }
            if ((t & 7) === 0) {
                e: {
                    if (h = e === "mouseover" || e === "pointerover",
                    v = e === "mouseout" || e === "pointerout",
                    h && i !== xu && (ae = i.relatedTarget || i.fromElement) && (ms(ae) || ae[fs]))
                        break e;
                    if ((v || h) && (h = G.window === G ? G : (h = G.ownerDocument) ? h.defaultView || h.parentWindow : window,
                    v ? (ae = i.relatedTarget || i.toElement,
                    v = g,
                    ae = ae ? ms(ae) : null,
                    ae !== null && (He = D(ae),
                    ee = ae.tag,
                    ae !== He || ee !== 5 && ee !== 27 && ee !== 6) && (ae = null)) : (v = null,
                    ae = g),
                    v !== ae)) {
                        if (ee = Fl,
                        x = "onMouseLeave",
                        f = "onMouseEnter",
                        o = "mouse",
                        (e === "pointerout" || e === "pointerover") && (ee = Pl,
                        x = "onPointerLeave",
                        f = "onPointerEnter",
                        o = "pointer"),
                        He = v == null ? h : sn(v),
                        m = ae == null ? h : sn(ae),
                        h = new ee(x,o + "leave",v,i,G),
                        h.target = He,
                        h.relatedTarget = m,
                        x = null,
                        ms(G) === g && (ee = new ee(f,o + "enter",ae,i,G),
                        ee.target = m,
                        ee.relatedTarget = He,
                        x = ee),
                        He = x,
                        v && ae)
                            t: {
                                for (ee = v,
                                f = ae,
                                o = 0,
                                m = ee; m; m = Js(m))
                                    o++;
                                for (m = 0,
                                x = f; x; x = Js(x))
                                    m++;
                                for (; 0 < o - m; )
                                    ee = Js(ee),
                                    o--;
                                for (; 0 < m - o; )
                                    f = Js(f),
                                    m--;
                                for (; o--; ) {
                                    if (ee === f || f !== null && ee === f.alternate)
                                        break t;
                                    ee = Js(ee),
                                    f = Js(f)
                                }
                                ee = null
                            }
                        else
                            ee = null;
                        v !== null && w1(T, h, v, ee, !1),
                        ae !== null && He !== null && w1(T, He, ae, ee, !0)
                    }
                }
                e: {
                    if (h = g ? sn(g) : window,
                    v = h.nodeName && h.nodeName.toLowerCase(),
                    v === "select" || v === "input" && h.type === "file")
                        var w = cd;
                    else if (ad(h))
                        if (ld)
                            w = S0;
                        else {
                            w = _0;
                            var be = b0
                        }
                    else
                        v = h.nodeName,
                        !v || v.toLowerCase() !== "input" || h.type !== "checkbox" && h.type !== "radio" ? g && Gu(g.elementType) && (w = cd) : w = q0;
                    if (w && (w = w(e, g))) {
                        ud(T, w, i, G);
                        break e
                    }
                    be && be(e, h, g),
                    e === "focusout" && g && h.type === "number" && g.memoizedProps.value != null && Su(h, "number", h.value)
                }
                switch (be = g ? sn(g) : window,
                e) {
                case "focusin":
                    (ad(be) || be.contentEditable === "true") && (xs = be,
                    Uu = g,
                    yn = null);
                    break;
                case "focusout":
                    yn = Uu = xs = null;
                    break;
                case "mousedown":
                    Hu = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    Hu = !1,
                    pd(T, i, G);
                    break;
                case "selectionchange":
                    if (x0)
                        break;
                case "keydown":
                case "keyup":
                    pd(T, i, G)
                }
                var W;
                if (Ru)
                    e: {
                        switch (e) {
                        case "compositionstart":
                            var te = "onCompositionStart";
                            break e;
                        case "compositionend":
                            te = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            te = "onCompositionUpdate";
                            break e
                        }
                        te = void 0
                    }
                else
                    Gs ? sd(e, i) && (te = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (te = "onCompositionStart");
                te && (ed && i.locale !== "ko" && (Gs || te !== "onCompositionStart" ? te === "onCompositionEnd" && Gs && (W = $l()) : (Ai = G,
                Du = "value" in Ai ? Ai.value : Ai.textContent,
                Gs = !0)),
                be = Fa(g, te),
                0 < be.length && (te = new Il(te,e,null,i,G),
                T.push({
                    event: te,
                    listeners: be
                }),
                W ? te.data = W : (W = nd(i),
                W !== null && (te.data = W)))),
                (W = m0 ? g0(e, i) : p0(e, i)) && (te = Fa(g, "onBeforeInput"),
                0 < te.length && (be = new Il("onBeforeInput","beforeinput",null,i,G),
                T.push({
                    event: be,
                    listeners: te
                }),
                be.data = W)),
                u2(T, e, g, i, G)
            }
            X1(T, t)
        })
    }
    function Xn(e, t, i) {
        return {
            instance: e,
            listener: t,
            currentTarget: i
        }
    }
    function Fa(e, t) {
        for (var i = t + "Capture", s = []; e !== null; ) {
            var n = e
              , a = n.stateNode;
            if (n = n.tag,
            n !== 5 && n !== 26 && n !== 27 || a === null || (n = nn(e, i),
            n != null && s.unshift(Xn(e, n, a)),
            n = nn(e, t),
            n != null && s.push(Xn(e, n, a))),
            e.tag === 3)
                return s;
            e = e.return
        }
        return []
    }
    function Js(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5 && e.tag !== 27);
        return e || null
    }
    function w1(e, t, i, s, n) {
        for (var a = t._reactName, u = []; i !== null && i !== s; ) {
            var c = i
              , d = c.alternate
              , g = c.stateNode;
            if (c = c.tag,
            d !== null && d === s)
                break;
            c !== 5 && c !== 26 && c !== 27 || g === null || (d = g,
            n ? (g = nn(i, a),
            g != null && u.unshift(Xn(i, g, d))) : n || (g = nn(i, a),
            g != null && u.push(Xn(i, g, d)))),
            i = i.return
        }
        u.length !== 0 && e.push({
            event: t,
            listeners: u
        })
    }
    var r2 = /\r\n?/g
      , o2 = /\u0000|\uFFFD/g;
    function Q1(e) {
        return (typeof e == "string" ? e : "" + e).replace(r2, `
`).replace(o2, "")
    }
    function L1(e, t) {
        return t = Q1(t),
        Q1(e) === t
    }
    function Ia() {}
    function Ue(e, t, i, s, n, a) {
        switch (i) {
        case "children":
            typeof s == "string" ? t === "body" || t === "textarea" && s === "" || _s(e, s) : (typeof s == "number" || typeof s == "bigint") && t !== "body" && _s(e, "" + s);
            break;
        case "className":
            sa(e, "class", s);
            break;
        case "tabIndex":
            sa(e, "tabindex", s);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            sa(e, i, s);
            break;
        case "style":
            Vl(e, s, a);
            break;
        case "data":
            if (t !== "object") {
                sa(e, "data", s);
                break
            }
        case "src":
        case "href":
            if (s === "" && (t !== "a" || i !== "href")) {
                e.removeAttribute(i);
                break
            }
            if (s == null || typeof s == "function" || typeof s == "symbol" || typeof s == "boolean") {
                e.removeAttribute(i);
                break
            }
            s = ua("" + s),
            e.setAttribute(i, s);
            break;
        case "action":
        case "formAction":
            if (typeof s == "function") {
                e.setAttribute(i, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof a == "function" && (i === "formAction" ? (t !== "input" && Ue(e, t, "name", n.name, n, null),
                Ue(e, t, "formEncType", n.formEncType, n, null),
                Ue(e, t, "formMethod", n.formMethod, n, null),
                Ue(e, t, "formTarget", n.formTarget, n, null)) : (Ue(e, t, "encType", n.encType, n, null),
                Ue(e, t, "method", n.method, n, null),
                Ue(e, t, "target", n.target, n, null)));
            if (s == null || typeof s == "symbol" || typeof s == "boolean") {
                e.removeAttribute(i);
                break
            }
            s = ua("" + s),
            e.setAttribute(i, s);
            break;
        case "onClick":
            s != null && (e.onclick = Ia);
            break;
        case "onScroll":
            s != null && Ge("scroll", e);
            break;
        case "onScrollEnd":
            s != null && Ge("scrollend", e);
            break;
        case "dangerouslySetInnerHTML":
            if (s != null) {
                if (typeof s != "object" || !("__html" in s))
                    throw Error(r(61));
                if (i = s.__html,
                i != null) {
                    if (n.children != null)
                        throw Error(r(60));
                    e.innerHTML = i
                }
            }
            break;
        case "multiple":
            e.multiple = s && typeof s != "function" && typeof s != "symbol";
            break;
        case "muted":
            e.muted = s && typeof s != "function" && typeof s != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (s == null || typeof s == "function" || typeof s == "boolean" || typeof s == "symbol") {
                e.removeAttribute("xlink:href");
                break
            }
            i = ua("" + s),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", i);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            s != null && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(i, "" + s) : e.removeAttribute(i);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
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
            s && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(i, "") : e.removeAttribute(i);
            break;
        case "capture":
        case "download":
            s === !0 ? e.setAttribute(i, "") : s !== !1 && s != null && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(i, s) : e.removeAttribute(i);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            s != null && typeof s != "function" && typeof s != "symbol" && !isNaN(s) && 1 <= s ? e.setAttribute(i, s) : e.removeAttribute(i);
            break;
        case "rowSpan":
        case "start":
            s == null || typeof s == "function" || typeof s == "symbol" || isNaN(s) ? e.removeAttribute(i) : e.setAttribute(i, s);
            break;
        case "popover":
            Ge("beforetoggle", e),
            Ge("toggle", e),
            ia(e, "popover", s);
            break;
        case "xlinkActuate":
            li(e, "http://www.w3.org/1999/xlink", "xlink:actuate", s);
            break;
        case "xlinkArcrole":
            li(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", s);
            break;
        case "xlinkRole":
            li(e, "http://www.w3.org/1999/xlink", "xlink:role", s);
            break;
        case "xlinkShow":
            li(e, "http://www.w3.org/1999/xlink", "xlink:show", s);
            break;
        case "xlinkTitle":
            li(e, "http://www.w3.org/1999/xlink", "xlink:title", s);
            break;
        case "xlinkType":
            li(e, "http://www.w3.org/1999/xlink", "xlink:type", s);
            break;
        case "xmlBase":
            li(e, "http://www.w3.org/XML/1998/namespace", "xml:base", s);
            break;
        case "xmlLang":
            li(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", s);
            break;
        case "xmlSpace":
            li(e, "http://www.w3.org/XML/1998/namespace", "xml:space", s);
            break;
        case "is":
            ia(e, "is", s);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N") && (i = ko.get(i) || i,
            ia(e, i, s))
        }
    }
    function cl(e, t, i, s, n, a) {
        switch (i) {
        case "style":
            Vl(e, s, a);
            break;
        case "dangerouslySetInnerHTML":
            if (s != null) {
                if (typeof s != "object" || !("__html" in s))
                    throw Error(r(61));
                if (i = s.__html,
                i != null) {
                    if (n.children != null)
                        throw Error(r(60));
                    e.innerHTML = i
                }
            }
            break;
        case "children":
            typeof s == "string" ? _s(e, s) : (typeof s == "number" || typeof s == "bigint") && _s(e, "" + s);
            break;
        case "onScroll":
            s != null && Ge("scroll", e);
            break;
        case "onScrollEnd":
            s != null && Ge("scrollend", e);
            break;
        case "onClick":
            s != null && (e.onclick = Ia);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!Bl.hasOwnProperty(i))
                e: {
                    if (i[0] === "o" && i[1] === "n" && (n = i.endsWith("Capture"),
                    t = i.slice(2, n ? i.length - 7 : void 0),
                    a = e[Gt] || null,
                    a = a != null ? a[i] : null,
                    typeof a == "function" && e.removeEventListener(t, a, n),
                    typeof s == "function")) {
                        typeof a != "function" && a !== null && (i in e ? e[i] = null : e.hasAttribute(i) && e.removeAttribute(i)),
                        e.addEventListener(t, s, n);
                        break e
                    }
                    i in e ? e[i] = s : s === !0 ? e.setAttribute(i, "") : ia(e, i, s)
                }
        }
    }
    function pt(e, t, i) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            Ge("error", e),
            Ge("load", e);
            var s = !1, n = !1, a;
            for (a in i)
                if (i.hasOwnProperty(a)) {
                    var u = i[a];
                    if (u != null)
                        switch (a) {
                        case "src":
                            s = !0;
                            break;
                        case "srcSet":
                            n = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(r(137, t));
                        default:
                            Ue(e, t, a, u, i, null)
                        }
                }
            n && Ue(e, t, "srcSet", i.srcSet, i, null),
            s && Ue(e, t, "src", i.src, i, null);
            return;
        case "input":
            Ge("invalid", e);
            var c = a = u = n = null
              , d = null
              , g = null;
            for (s in i)
                if (i.hasOwnProperty(s)) {
                    var G = i[s];
                    if (G != null)
                        switch (s) {
                        case "name":
                            n = G;
                            break;
                        case "type":
                            u = G;
                            break;
                        case "checked":
                            d = G;
                            break;
                        case "defaultChecked":
                            g = G;
                            break;
                        case "value":
                            a = G;
                            break;
                        case "defaultValue":
                            c = G;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (G != null)
                                throw Error(r(137, t));
                            break;
                        default:
                            Ue(e, t, s, G, i, null)
                        }
                }
            wl(e, a, c, d, g, u, n, !1),
            na(e);
            return;
        case "select":
            Ge("invalid", e),
            s = u = a = null;
            for (n in i)
                if (i.hasOwnProperty(n) && (c = i[n],
                c != null))
                    switch (n) {
                    case "value":
                        a = c;
                        break;
                    case "defaultValue":
                        u = c;
                        break;
                    case "multiple":
                        s = c;
                    default:
                        Ue(e, t, n, c, i, null)
                    }
            t = a,
            i = u,
            e.multiple = !!s,
            t != null ? bs(e, !!s, t, !1) : i != null && bs(e, !!s, i, !0);
            return;
        case "textarea":
            Ge("invalid", e),
            a = n = s = null;
            for (u in i)
                if (i.hasOwnProperty(u) && (c = i[u],
                c != null))
                    switch (u) {
                    case "value":
                        s = c;
                        break;
                    case "defaultValue":
                        n = c;
                        break;
                    case "children":
                        a = c;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (c != null)
                            throw Error(r(91));
                        break;
                    default:
                        Ue(e, t, u, c, i, null)
                    }
            Ll(e, s, n, a),
            na(e);
            return;
        case "option":
            for (d in i)
                if (i.hasOwnProperty(d) && (s = i[d],
                s != null))
                    switch (d) {
                    case "selected":
                        e.selected = s && typeof s != "function" && typeof s != "symbol";
                        break;
                    default:
                        Ue(e, t, d, s, i, null)
                    }
            return;
        case "dialog":
            Ge("beforetoggle", e),
            Ge("toggle", e),
            Ge("cancel", e),
            Ge("close", e);
            break;
        case "iframe":
        case "object":
            Ge("load", e);
            break;
        case "video":
        case "audio":
            for (s = 0; s < Yn.length; s++)
                Ge(Yn[s], e);
            break;
        case "image":
            Ge("error", e),
            Ge("load", e);
            break;
        case "details":
            Ge("toggle", e);
            break;
        case "embed":
        case "source":
        case "link":
            Ge("error", e),
            Ge("load", e);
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
            for (g in i)
                if (i.hasOwnProperty(g) && (s = i[g],
                s != null))
                    switch (g) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(r(137, t));
                    default:
                        Ue(e, t, g, s, i, null)
                    }
            return;
        default:
            if (Gu(t)) {
                for (G in i)
                    i.hasOwnProperty(G) && (s = i[G],
                    s !== void 0 && cl(e, t, G, s, i, void 0));
                return
            }
        }
        for (c in i)
            i.hasOwnProperty(c) && (s = i[c],
            s != null && Ue(e, t, c, s, i, null))
    }
    function y2(e, t, i, s) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var n = null
              , a = null
              , u = null
              , c = null
              , d = null
              , g = null
              , G = null;
            for (v in i) {
                var T = i[v];
                if (i.hasOwnProperty(v) && T != null)
                    switch (v) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        d = T;
                    default:
                        s.hasOwnProperty(v) || Ue(e, t, v, null, s, T)
                    }
            }
            for (var h in s) {
                var v = s[h];
                if (T = i[h],
                s.hasOwnProperty(h) && (v != null || T != null))
                    switch (h) {
                    case "type":
                        a = v;
                        break;
                    case "name":
                        n = v;
                        break;
                    case "checked":
                        g = v;
                        break;
                    case "defaultChecked":
                        G = v;
                        break;
                    case "value":
                        u = v;
                        break;
                    case "defaultValue":
                        c = v;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (v != null)
                            throw Error(r(137, t));
                        break;
                    default:
                        v !== T && Ue(e, t, h, v, s, T)
                    }
            }
            qu(e, u, c, d, g, G, a, n);
            return;
        case "select":
            v = u = c = h = null;
            for (a in i)
                if (d = i[a],
                i.hasOwnProperty(a) && d != null)
                    switch (a) {
                    case "value":
                        break;
                    case "multiple":
                        v = d;
                    default:
                        s.hasOwnProperty(a) || Ue(e, t, a, null, s, d)
                    }
            for (n in s)
                if (a = s[n],
                d = i[n],
                s.hasOwnProperty(n) && (a != null || d != null))
                    switch (n) {
                    case "value":
                        h = a;
                        break;
                    case "defaultValue":
                        c = a;
                        break;
                    case "multiple":
                        u = a;
                    default:
                        a !== d && Ue(e, t, n, a, s, d)
                    }
            t = c,
            i = u,
            s = v,
            h != null ? bs(e, !!i, h, !1) : !!s != !!i && (t != null ? bs(e, !!i, t, !0) : bs(e, !!i, i ? [] : "", !1));
            return;
        case "textarea":
            v = h = null;
            for (c in i)
                if (n = i[c],
                i.hasOwnProperty(c) && n != null && !s.hasOwnProperty(c))
                    switch (c) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        Ue(e, t, c, null, s, n)
                    }
            for (u in s)
                if (n = s[u],
                a = i[u],
                s.hasOwnProperty(u) && (n != null || a != null))
                    switch (u) {
                    case "value":
                        h = n;
                        break;
                    case "defaultValue":
                        v = n;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (n != null)
                            throw Error(r(91));
                        break;
                    default:
                        n !== a && Ue(e, t, u, n, s, a)
                    }
            Ql(e, h, v);
            return;
        case "option":
            for (var ae in i)
                if (h = i[ae],
                i.hasOwnProperty(ae) && h != null && !s.hasOwnProperty(ae))
                    switch (ae) {
                    case "selected":
                        e.selected = !1;
                        break;
                    default:
                        Ue(e, t, ae, null, s, h)
                    }
            for (d in s)
                if (h = s[d],
                v = i[d],
                s.hasOwnProperty(d) && h !== v && (h != null || v != null))
                    switch (d) {
                    case "selected":
                        e.selected = h && typeof h != "function" && typeof h != "symbol";
                        break;
                    default:
                        Ue(e, t, d, h, s, v)
                    }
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
            for (var ee in i)
                h = i[ee],
                i.hasOwnProperty(ee) && h != null && !s.hasOwnProperty(ee) && Ue(e, t, ee, null, s, h);
            for (g in s)
                if (h = s[g],
                v = i[g],
                s.hasOwnProperty(g) && h !== v && (h != null || v != null))
                    switch (g) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (h != null)
                            throw Error(r(137, t));
                        break;
                    default:
                        Ue(e, t, g, h, s, v)
                    }
            return;
        default:
            if (Gu(t)) {
                for (var He in i)
                    h = i[He],
                    i.hasOwnProperty(He) && h !== void 0 && !s.hasOwnProperty(He) && cl(e, t, He, void 0, s, h);
                for (G in s)
                    h = s[G],
                    v = i[G],
                    !s.hasOwnProperty(G) || h === v || h === void 0 && v === void 0 || cl(e, t, G, h, s, v);
                return
            }
        }
        for (var f in i)
            h = i[f],
            i.hasOwnProperty(f) && h != null && !s.hasOwnProperty(f) && Ue(e, t, f, null, s, h);
        for (T in s)
            h = s[T],
            v = i[T],
            !s.hasOwnProperty(T) || h === v || h == null && v == null || Ue(e, t, T, h, s, v)
    }
    var ll = null
      , dl = null;
    function Pa(e) {
        return e.nodeType === 9 ? e : e.ownerDocument
    }
    function Z1(e) {
        switch (e) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function V1(e, t) {
        if (e === 0)
            switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return e === 1 && t === "foreignObject" ? 0 : e
    }
    function rl(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var ol = null;
    function f2() {
        var e = window.event;
        return e && e.type === "popstate" ? e === ol ? !1 : (ol = e,
        !0) : (ol = null,
        !1)
    }
    var K1 = typeof setTimeout == "function" ? setTimeout : void 0
      , m2 = typeof clearTimeout == "function" ? clearTimeout : void 0
      , J1 = typeof Promise == "function" ? Promise : void 0
      , g2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof J1 < "u" ? function(e) {
        return J1.resolve(null).then(e).catch(p2)
    }
    : K1;
    function p2(e) {
        setTimeout(function() {
            throw e
        })
    }
    function Qi(e) {
        return e === "head"
    }
    function $1(e, t) {
        var i = t
          , s = 0
          , n = 0;
        do {
            var a = i.nextSibling;
            if (e.removeChild(i),
            a && a.nodeType === 8)
                if (i = a.data,
                i === "/$") {
                    if (0 < s && 8 > s) {
                        i = s;
                        var u = e.ownerDocument;
                        if (i & 1 && kn(u.documentElement),
                        i & 2 && kn(u.body),
                        i & 4)
                            for (i = u.head,
                            kn(i),
                            u = i.firstChild; u; ) {
                                var c = u.nextSibling
                                  , d = u.nodeName;
                                u[tn] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && u.rel.toLowerCase() === "stylesheet" || i.removeChild(u),
                                u = c
                            }
                    }
                    if (n === 0) {
                        e.removeChild(a),
                        $n(t);
                        return
                    }
                    n--
                } else
                    i === "$" || i === "$?" || i === "$!" ? n++ : s = i.charCodeAt(0) - 48;
            else
                s = 0;
            i = a
        } while (i);
        $n(t)
    }
    function yl(e) {
        var t = e.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
            var i = t;
            switch (t = t.nextSibling,
            i.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                yl(i),
                hu(i);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (i.rel.toLowerCase() === "stylesheet")
                    continue
            }
            e.removeChild(i)
        }
    }
    function h2(e, t, i, s) {
        for (; e.nodeType === 1; ) {
            var n = i;
            if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                if (!s && (e.nodeName !== "INPUT" || e.type !== "hidden"))
                    break
            } else if (s) {
                if (!e[tn])
                    switch (t) {
                    case "meta":
                        if (!e.hasAttribute("itemprop"))
                            break;
                        return e;
                    case "link":
                        if (a = e.getAttribute("rel"),
                        a === "stylesheet" && e.hasAttribute("data-precedence"))
                            break;
                        if (a !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                            break;
                        return e;
                    case "style":
                        if (e.hasAttribute("data-precedence"))
                            break;
                        return e;
                    case "script":
                        if (a = e.getAttribute("src"),
                        (a !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                            break;
                        return e;
                    default:
                        return e
                    }
            } else if (t === "input" && e.type === "hidden") {
                var a = n.name == null ? null : "" + n.name;
                if (n.type === "hidden" && e.getAttribute("name") === a)
                    return e
            } else
                return e;
            if (e = ti(e.nextSibling),
            e === null)
                break
        }
        return null
    }
    function v2(e, t, i) {
        if (t === "")
            return null;
        for (; e.nodeType !== 3; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !i || (e = ti(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function fl(e) {
        return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState === "complete"
    }
    function b2(e, t) {
        var i = e.ownerDocument;
        if (e.data !== "$?" || i.readyState === "complete")
            t();
        else {
            var s = function() {
                t(),
                i.removeEventListener("DOMContentLoaded", s)
            };
            i.addEventListener("DOMContentLoaded", s),
            e._reactRetry = s
        }
    }
    function ti(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === "$" || t === "$!" || t === "$?" || t === "F!" || t === "F")
                    break;
                if (t === "/$")
                    return null
            }
        }
        return e
    }
    var ml = null;
    function W1(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var i = e.data;
                if (i === "$" || i === "$!" || i === "$?") {
                    if (t === 0)
                        return e;
                    t--
                } else
                    i === "/$" && t++
            }
            e = e.previousSibling
        }
        return null
    }
    function F1(e, t, i) {
        switch (t = Pa(i),
        e) {
        case "html":
            if (e = t.documentElement,
            !e)
                throw Error(r(452));
            return e;
        case "head":
            if (e = t.head,
            !e)
                throw Error(r(453));
            return e;
        case "body":
            if (e = t.body,
            !e)
                throw Error(r(454));
            return e;
        default:
            throw Error(r(451))
        }
    }
    function kn(e) {
        for (var t = e.attributes; t.length; )
            e.removeAttributeNode(t[0]);
        hu(e)
    }
    var Ft = new Map
      , I1 = new Set;
    function eu(e) {
        return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
    }
    var Si = S.d;
    S.d = {
        f: _2,
        r: q2,
        D: S2,
        C: G2,
        L: x2,
        m: T2,
        X: A2,
        S: E2,
        M: D2
    };
    function _2() {
        var e = Si.f()
          , t = Za();
        return e || t
    }
    function q2(e) {
        var t = gs(e);
        t !== null && t.tag === 5 && t.type === "form" ? vr(t) : Si.r(e)
    }
    var $s = typeof document > "u" ? null : document;
    function P1(e, t, i) {
        var s = $s;
        if (s && typeof t == "string" && t) {
            var n = Lt(t);
            n = 'link[rel="' + e + '"][href="' + n + '"]',
            typeof i == "string" && (n += '[crossorigin="' + i + '"]'),
            I1.has(n) || (I1.add(n),
            e = {
                rel: e,
                crossOrigin: i,
                href: t
            },
            s.querySelector(n) === null && (t = s.createElement("link"),
            pt(t, "link", e),
            ct(t),
            s.head.appendChild(t)))
        }
    }
    function S2(e) {
        Si.D(e),
        P1("dns-prefetch", e, null)
    }
    function G2(e, t) {
        Si.C(e, t),
        P1("preconnect", e, t)
    }
    function x2(e, t, i) {
        Si.L(e, t, i);
        var s = $s;
        if (s && e && t) {
            var n = 'link[rel="preload"][as="' + Lt(t) + '"]';
            t === "image" && i && i.imageSrcSet ? (n += '[imagesrcset="' + Lt(i.imageSrcSet) + '"]',
            typeof i.imageSizes == "string" && (n += '[imagesizes="' + Lt(i.imageSizes) + '"]')) : n += '[href="' + Lt(e) + '"]';
            var a = n;
            switch (t) {
            case "style":
                a = Ws(e);
                break;
            case "script":
                a = Fs(e)
            }
            Ft.has(a) || (e = R({
                rel: "preload",
                href: t === "image" && i && i.imageSrcSet ? void 0 : e,
                as: t
            }, i),
            Ft.set(a, e),
            s.querySelector(n) !== null || t === "style" && s.querySelector(wn(a)) || t === "script" && s.querySelector(Qn(a)) || (t = s.createElement("link"),
            pt(t, "link", e),
            ct(t),
            s.head.appendChild(t)))
        }
    }
    function T2(e, t) {
        Si.m(e, t);
        var i = $s;
        if (i && e) {
            var s = t && typeof t.as == "string" ? t.as : "script"
              , n = 'link[rel="modulepreload"][as="' + Lt(s) + '"][href="' + Lt(e) + '"]'
              , a = n;
            switch (s) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                a = Fs(e)
            }
            if (!Ft.has(a) && (e = R({
                rel: "modulepreload",
                href: e
            }, t),
            Ft.set(a, e),
            i.querySelector(n) === null)) {
                switch (s) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (i.querySelector(Qn(a)))
                        return
                }
                s = i.createElement("link"),
                pt(s, "link", e),
                ct(s),
                i.head.appendChild(s)
            }
        }
    }
    function E2(e, t, i) {
        Si.S(e, t, i);
        var s = $s;
        if (s && e) {
            var n = ps(s).hoistableStyles
              , a = Ws(e);
            t = t || "default";
            var u = n.get(a);
            if (!u) {
                var c = {
                    loading: 0,
                    preload: null
                };
                if (u = s.querySelector(wn(a)))
                    c.loading = 5;
                else {
                    e = R({
                        rel: "stylesheet",
                        href: e,
                        "data-precedence": t
                    }, i),
                    (i = Ft.get(a)) && gl(e, i);
                    var d = u = s.createElement("link");
                    ct(d),
                    pt(d, "link", e),
                    d._p = new Promise(function(g, G) {
                        d.onload = g,
                        d.onerror = G
                    }
                    ),
                    d.addEventListener("load", function() {
                        c.loading |= 1
                    }),
                    d.addEventListener("error", function() {
                        c.loading |= 2
                    }),
                    c.loading |= 4,
                    tu(u, t, s)
                }
                u = {
                    type: "stylesheet",
                    instance: u,
                    count: 1,
                    state: c
                },
                n.set(a, u)
            }
        }
    }
    function A2(e, t) {
        Si.X(e, t);
        var i = $s;
        if (i && e) {
            var s = ps(i).hoistableScripts
              , n = Fs(e)
              , a = s.get(n);
            a || (a = i.querySelector(Qn(n)),
            a || (e = R({
                src: e,
                async: !0
            }, t),
            (t = Ft.get(n)) && pl(e, t),
            a = i.createElement("script"),
            ct(a),
            pt(a, "link", e),
            i.head.appendChild(a)),
            a = {
                type: "script",
                instance: a,
                count: 1,
                state: null
            },
            s.set(n, a))
        }
    }
    function D2(e, t) {
        Si.M(e, t);
        var i = $s;
        if (i && e) {
            var s = ps(i).hoistableScripts
              , n = Fs(e)
              , a = s.get(n);
            a || (a = i.querySelector(Qn(n)),
            a || (e = R({
                src: e,
                async: !0,
                type: "module"
            }, t),
            (t = Ft.get(n)) && pl(e, t),
            a = i.createElement("script"),
            ct(a),
            pt(a, "link", e),
            i.head.appendChild(a)),
            a = {
                type: "script",
                instance: a,
                count: 1,
                state: null
            },
            s.set(n, a))
        }
    }
    function eo(e, t, i, s) {
        var n = (n = $.current) ? eu(n) : null;
        if (!n)
            throw Error(r(446));
        switch (e) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof i.precedence == "string" && typeof i.href == "string" ? (t = Ws(i.href),
            i = ps(n).hoistableStyles,
            s = i.get(t),
            s || (s = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            i.set(t, s)),
            s) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
                e = Ws(i.href);
                var a = ps(n).hoistableStyles
                  , u = a.get(e);
                if (u || (n = n.ownerDocument || n,
                u = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                a.set(e, u),
                (a = n.querySelector(wn(e))) && !a._p && (u.instance = a,
                u.state.loading = 5),
                Ft.has(e) || (i = {
                    rel: "preload",
                    as: "style",
                    href: i.href,
                    crossOrigin: i.crossOrigin,
                    integrity: i.integrity,
                    media: i.media,
                    hrefLang: i.hrefLang,
                    referrerPolicy: i.referrerPolicy
                },
                Ft.set(e, i),
                a || z2(n, e, i, u.state))),
                t && s === null)
                    throw Error(r(528, ""));
                return u
            }
            if (t && s !== null)
                throw Error(r(529, ""));
            return null;
        case "script":
            return t = i.async,
            i = i.src,
            typeof i == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Fs(i),
            i = ps(n).hoistableScripts,
            s = i.get(t),
            s || (s = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            i.set(t, s)),
            s) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(r(444, e))
        }
    }
    function Ws(e) {
        return 'href="' + Lt(e) + '"'
    }
    function wn(e) {
        return 'link[rel="stylesheet"][' + e + "]"
    }
    function to(e) {
        return R({}, e, {
            "data-precedence": e.precedence,
            precedence: null
        })
    }
    function z2(e, t, i, s) {
        e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? s.loading = 1 : (t = e.createElement("link"),
        s.preload = t,
        t.addEventListener("load", function() {
            return s.loading |= 1
        }),
        t.addEventListener("error", function() {
            return s.loading |= 2
        }),
        pt(t, "link", i),
        ct(t),
        e.head.appendChild(t))
    }
    function Fs(e) {
        return '[src="' + Lt(e) + '"]'
    }
    function Qn(e) {
        return "script[async]" + e
    }
    function io(e, t, i) {
        if (t.count++,
        t.instance === null)
            switch (t.type) {
            case "style":
                var s = e.querySelector('style[data-href~="' + Lt(i.href) + '"]');
                if (s)
                    return t.instance = s,
                    ct(s),
                    s;
                var n = R({}, i, {
                    "data-href": i.href,
                    "data-precedence": i.precedence,
                    href: null,
                    precedence: null
                });
                return s = (e.ownerDocument || e).createElement("style"),
                ct(s),
                pt(s, "style", n),
                tu(s, i.precedence, e),
                t.instance = s;
            case "stylesheet":
                n = Ws(i.href);
                var a = e.querySelector(wn(n));
                if (a)
                    return t.state.loading |= 4,
                    t.instance = a,
                    ct(a),
                    a;
                s = to(i),
                (n = Ft.get(n)) && gl(s, n),
                a = (e.ownerDocument || e).createElement("link"),
                ct(a);
                var u = a;
                return u._p = new Promise(function(c, d) {
                    u.onload = c,
                    u.onerror = d
                }
                ),
                pt(a, "link", s),
                t.state.loading |= 4,
                tu(a, i.precedence, e),
                t.instance = a;
            case "script":
                return a = Fs(i.src),
                (n = e.querySelector(Qn(a))) ? (t.instance = n,
                ct(n),
                n) : (s = i,
                (n = Ft.get(a)) && (s = R({}, i),
                pl(s, n)),
                e = e.ownerDocument || e,
                n = e.createElement("script"),
                ct(n),
                pt(n, "link", s),
                e.head.appendChild(n),
                t.instance = n);
            case "void":
                return null;
            default:
                throw Error(r(443, t.type))
            }
        else
            t.type === "stylesheet" && (t.state.loading & 4) === 0 && (s = t.instance,
            t.state.loading |= 4,
            tu(s, i.precedence, e));
        return t.instance
    }
    function tu(e, t, i) {
        for (var s = i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), n = s.length ? s[s.length - 1] : null, a = n, u = 0; u < s.length; u++) {
            var c = s[u];
            if (c.dataset.precedence === t)
                a = c;
            else if (a !== n)
                break
        }
        a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = i.nodeType === 9 ? i.head : i,
        t.insertBefore(e, t.firstChild))
    }
    function gl(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title)
    }
    function pl(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity)
    }
    var iu = null;
    function so(e, t, i) {
        if (iu === null) {
            var s = new Map
              , n = iu = new Map;
            n.set(i, s)
        } else
            n = iu,
            s = n.get(i),
            s || (s = new Map,
            n.set(i, s));
        if (s.has(e))
            return s;
        for (s.set(e, null),
        i = i.getElementsByTagName(e),
        n = 0; n < i.length; n++) {
            var a = i[n];
            if (!(a[tn] || a[vt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
                var u = a.getAttribute(t) || "";
                u = e + u;
                var c = s.get(u);
                c ? c.push(a) : s.set(u, [a])
            }
        }
        return s
    }
    function no(e, t, i) {
        e = e.ownerDocument || e,
        e.head.insertBefore(i, t === "title" ? e.querySelector("head > title") : null)
    }
    function M2(e, t, i) {
        if (i === 1 || t.itemProp != null)
            return !1;
        switch (e) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
                break;
            return !0;
        case "link":
            if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
                break;
            switch (t.rel) {
            case "stylesheet":
                return e = t.disabled,
                typeof t.precedence == "string" && e == null;
            default:
                return !0
            }
        case "script":
            if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
                return !0
        }
        return !1
    }
    function ao(e) {
        return !(e.type === "stylesheet" && (e.state.loading & 3) === 0)
    }
    var Ln = null;
    function O2() {}
    function N2(e, t, i) {
        if (Ln === null)
            throw Error(r(475));
        var s = Ln;
        if (t.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (t.state.loading & 4) === 0) {
            if (t.instance === null) {
                var n = Ws(i.href)
                  , a = e.querySelector(wn(n));
                if (a) {
                    e = a._p,
                    e !== null && typeof e == "object" && typeof e.then == "function" && (s.count++,
                    s = su.bind(s),
                    e.then(s, s)),
                    t.state.loading |= 4,
                    t.instance = a,
                    ct(a);
                    return
                }
                a = e.ownerDocument || e,
                i = to(i),
                (n = Ft.get(n)) && gl(i, n),
                a = a.createElement("link"),
                ct(a);
                var u = a;
                u._p = new Promise(function(c, d) {
                    u.onload = c,
                    u.onerror = d
                }
                ),
                pt(a, "link", i),
                t.instance = a
            }
            s.stylesheets === null && (s.stylesheets = new Map),
            s.stylesheets.set(t, e),
            (e = t.state.preload) && (t.state.loading & 3) === 0 && (s.count++,
            t = su.bind(s),
            e.addEventListener("load", t),
            e.addEventListener("error", t))
        }
    }
    function R2() {
        if (Ln === null)
            throw Error(r(475));
        var e = Ln;
        return e.stylesheets && e.count === 0 && hl(e, e.stylesheets),
        0 < e.count ? function(t) {
            var i = setTimeout(function() {
                if (e.stylesheets && hl(e, e.stylesheets),
                e.unsuspend) {
                    var s = e.unsuspend;
                    e.unsuspend = null,
                    s()
                }
            }, 6e4);
            return e.unsuspend = t,
            function() {
                e.unsuspend = null,
                clearTimeout(i)
            }
        }
        : null
    }
    function su() {
        if (this.count--,
        this.count === 0) {
            if (this.stylesheets)
                hl(this, this.stylesheets);
            else if (this.unsuspend) {
                var e = this.unsuspend;
                this.unsuspend = null,
                e()
            }
        }
    }
    var nu = null;
    function hl(e, t) {
        e.stylesheets = null,
        e.unsuspend !== null && (e.count++,
        nu = new Map,
        t.forEach(C2, e),
        nu = null,
        su.call(e))
    }
    function C2(e, t) {
        if (!(t.state.loading & 4)) {
            var i = nu.get(e);
            if (i)
                var s = i.get(null);
            else {
                i = new Map,
                nu.set(e, i);
                for (var n = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < n.length; a++) {
                    var u = n[a];
                    (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (i.set(u.dataset.precedence, u),
                    s = u)
                }
                s && i.set(null, s)
            }
            n = t.instance,
            u = n.getAttribute("data-precedence"),
            a = i.get(u) || s,
            a === s && i.set(null, n),
            i.set(u, n),
            this.count++,
            s = su.bind(this),
            n.addEventListener("load", s),
            n.addEventListener("error", s),
            a ? a.parentNode.insertBefore(n, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e,
            e.insertBefore(n, e.firstChild)),
            t.state.loading |= 4
        }
    }
    var Zn = {
        $$typeof: Y,
        Provider: null,
        Consumer: null,
        _currentValue: O,
        _currentValue2: O,
        _threadCount: 0
    };
    function B2(e, t, i, s, n, a, u, c) {
        this.tag = 1,
        this.containerInfo = e,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = st(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = st(0),
        this.hiddenUpdates = st(null),
        this.identifierPrefix = s,
        this.onUncaughtError = n,
        this.onCaughtError = a,
        this.onRecoverableError = u,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = c,
        this.incompleteTransitions = new Map
    }
    function uo(e, t, i, s, n, a, u, c, d, g, G, T) {
        return e = new B2(e,t,i,u,c,d,g,T),
        t = 1,
        a === !0 && (t |= 24),
        a = Nt(3, null, null, t),
        e.current = a,
        a.stateNode = e,
        t = Iu(),
        t.refCount++,
        e.pooledCache = t,
        t.refCount++,
        a.memoizedState = {
            element: s,
            isDehydrated: i,
            cache: t
        },
        ic(a),
        e
    }
    function co(e) {
        return e ? (e = Ds,
        e) : Ds
    }
    function lo(e, t, i, s, n, a) {
        n = co(n),
        s.context === null ? s.context = n : s.pendingContext = n,
        s = Mi(t),
        s.payload = {
            element: i
        },
        a = a === void 0 ? null : a,
        a !== null && (s.callback = a),
        i = Oi(e, s, t),
        i !== null && (Ut(i, e, t),
        qn(i, e, t))
    }
    function ro(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var i = e.retryLane;
            e.retryLane = i !== 0 && i < t ? i : t
        }
    }
    function vl(e, t) {
        ro(e, t),
        (e = e.alternate) && ro(e, t)
    }
    function oo(e) {
        if (e.tag === 13) {
            var t = As(e, 67108864);
            t !== null && Ut(t, e, 67108864),
            vl(e, 67108864)
        }
    }
    var au = !0;
    function j2(e, t, i, s) {
        var n = y.T;
        y.T = null;
        var a = S.p;
        try {
            S.p = 2,
            bl(e, t, i, s)
        } finally {
            S.p = a,
            y.T = n
        }
    }
    function U2(e, t, i, s) {
        var n = y.T;
        y.T = null;
        var a = S.p;
        try {
            S.p = 8,
            bl(e, t, i, s)
        } finally {
            S.p = a,
            y.T = n
        }
    }
    function bl(e, t, i, s) {
        if (au) {
            var n = _l(s);
            if (n === null)
                ul(e, t, s, uu, i),
                fo(e, s);
            else if (Y2(n, e, t, i, s))
                s.stopPropagation();
            else if (fo(e, s),
            t & 4 && -1 < H2.indexOf(e)) {
                for (; n !== null; ) {
                    var a = gs(n);
                    if (a !== null)
                        switch (a.tag) {
                        case 3:
                            if (a = a.stateNode,
                            a.current.memoizedState.isDehydrated) {
                                var u = Dt(a.pendingLanes);
                                if (u !== 0) {
                                    var c = a;
                                    for (c.pendingLanes |= 2,
                                    c.entangledLanes |= 2; u; ) {
                                        var d = 1 << 31 - Ae(u);
                                        c.entanglements[1] |= d,
                                        u &= ~d
                                    }
                                    ci(a),
                                    (Re & 6) === 0 && (Qa = Yt() + 500,
                                    Hn(0))
                                }
                            }
                            break;
                        case 13:
                            c = As(a, 2),
                            c !== null && Ut(c, a, 2),
                            Za(),
                            vl(a, 2)
                        }
                    if (a = _l(s),
                    a === null && ul(e, t, s, uu, i),
                    a === n)
                        break;
                    n = a
                }
                n !== null && s.stopPropagation()
            } else
                ul(e, t, s, null, i)
        }
    }
    function _l(e) {
        return e = Tu(e),
        ql(e)
    }
    var uu = null;
    function ql(e) {
        if (uu = null,
        e = ms(e),
        e !== null) {
            var t = D(e);
            if (t === null)
                e = null;
            else {
                var i = t.tag;
                if (i === 13) {
                    if (e = j(t),
                    e !== null)
                        return e;
                    e = null
                } else if (i === 3) {
                    if (t.stateNode.current.memoizedState.isDehydrated)
                        return t.tag === 3 ? t.stateNode.containerInfo : null;
                    e = null
                } else
                    t !== e && (e = null)
            }
        }
        return uu = e,
        null
    }
    function yo(e) {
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
        case "resize":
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
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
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
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch (gu()) {
            case Pn:
                return 2;
            case ea:
                return 8;
            case B:
            case U:
                return 32;
            case P:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var Sl = !1
      , Li = null
      , Zi = null
      , Vi = null
      , Vn = new Map
      , Kn = new Map
      , Ki = []
      , H2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function fo(e, t) {
        switch (e) {
        case "focusin":
        case "focusout":
            Li = null;
            break;
        case "dragenter":
        case "dragleave":
            Zi = null;
            break;
        case "mouseover":
        case "mouseout":
            Vi = null;
            break;
        case "pointerover":
        case "pointerout":
            Vn.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Kn.delete(t.pointerId)
        }
    }
    function Jn(e, t, i, s, n, a) {
        return e === null || e.nativeEvent !== a ? (e = {
            blockedOn: t,
            domEventName: i,
            eventSystemFlags: s,
            nativeEvent: a,
            targetContainers: [n]
        },
        t !== null && (t = gs(t),
        t !== null && oo(t)),
        e) : (e.eventSystemFlags |= s,
        t = e.targetContainers,
        n !== null && t.indexOf(n) === -1 && t.push(n),
        e)
    }
    function Y2(e, t, i, s, n) {
        switch (t) {
        case "focusin":
            return Li = Jn(Li, e, t, i, s, n),
            !0;
        case "dragenter":
            return Zi = Jn(Zi, e, t, i, s, n),
            !0;
        case "mouseover":
            return Vi = Jn(Vi, e, t, i, s, n),
            !0;
        case "pointerover":
            var a = n.pointerId;
            return Vn.set(a, Jn(Vn.get(a) || null, e, t, i, s, n)),
            !0;
        case "gotpointercapture":
            return a = n.pointerId,
            Kn.set(a, Jn(Kn.get(a) || null, e, t, i, s, n)),
            !0
        }
        return !1
    }
    function mo(e) {
        var t = ms(e.target);
        if (t !== null) {
            var i = D(t);
            if (i !== null) {
                if (t = i.tag,
                t === 13) {
                    if (t = j(i),
                    t !== null) {
                        e.blockedOn = t,
                        No(e.priority, function() {
                            if (i.tag === 13) {
                                var s = jt();
                                s = $i(s);
                                var n = As(i, s);
                                n !== null && Ut(n, i, s),
                                vl(i, s)
                            }
                        });
                        return
                    }
                } else if (t === 3 && i.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function cu(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var i = _l(e.nativeEvent);
            if (i === null) {
                i = e.nativeEvent;
                var s = new i.constructor(i.type,i);
                xu = s,
                i.target.dispatchEvent(s),
                xu = null
            } else
                return t = gs(i),
                t !== null && oo(t),
                e.blockedOn = i,
                !1;
            t.shift()
        }
        return !0
    }
    function go(e, t, i) {
        cu(e) && i.delete(t)
    }
    function X2() {
        Sl = !1,
        Li !== null && cu(Li) && (Li = null),
        Zi !== null && cu(Zi) && (Zi = null),
        Vi !== null && cu(Vi) && (Vi = null),
        Vn.forEach(go),
        Kn.forEach(go)
    }
    function lu(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        Sl || (Sl = !0,
        q.unstable_scheduleCallback(q.unstable_NormalPriority, X2)))
    }
    var du = null;
    function po(e) {
        du !== e && (du = e,
        q.unstable_scheduleCallback(q.unstable_NormalPriority, function() {
            du === e && (du = null);
            for (var t = 0; t < e.length; t += 3) {
                var i = e[t]
                  , s = e[t + 1]
                  , n = e[t + 2];
                if (typeof s != "function") {
                    if (ql(s || i) === null)
                        continue;
                    break
                }
                var a = gs(i);
                a !== null && (e.splice(t, 3),
                t -= 3,
                qc(a, {
                    pending: !0,
                    data: n,
                    method: i.method,
                    action: s
                }, s, n))
            }
        }))
    }
    function $n(e) {
        function t(d) {
            return lu(d, e)
        }
        Li !== null && lu(Li, e),
        Zi !== null && lu(Zi, e),
        Vi !== null && lu(Vi, e),
        Vn.forEach(t),
        Kn.forEach(t);
        for (var i = 0; i < Ki.length; i++) {
            var s = Ki[i];
            s.blockedOn === e && (s.blockedOn = null)
        }
        for (; 0 < Ki.length && (i = Ki[0],
        i.blockedOn === null); )
            mo(i),
            i.blockedOn === null && Ki.shift();
        if (i = (e.ownerDocument || e).$$reactFormReplay,
        i != null)
            for (s = 0; s < i.length; s += 3) {
                var n = i[s]
                  , a = i[s + 1]
                  , u = n[Gt] || null;
                if (typeof a == "function")
                    u || po(i);
                else if (u) {
                    var c = null;
                    if (a && a.hasAttribute("formAction")) {
                        if (n = a,
                        u = a[Gt] || null)
                            c = u.formAction;
                        else if (ql(n) !== null)
                            continue
                    } else
                        c = u.action;
                    typeof c == "function" ? i[s + 1] = c : (i.splice(s, 3),
                    s -= 3),
                    po(i)
                }
            }
    }
    function Gl(e) {
        this._internalRoot = e
    }
    ru.prototype.render = Gl.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(r(409));
        var i = t.current
          , s = jt();
        lo(i, s, e, t, null, null)
    }
    ,
    ru.prototype.unmount = Gl.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            lo(e.current, 2, null, e, null, null),
            Za(),
            t[fs] = null
        }
    }
    ;
    function ru(e) {
        this._internalRoot = e
    }
    ru.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = wt();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var i = 0; i < Ki.length && t !== 0 && t < Ki[i].priority; i++)
                ;
            Ki.splice(i, 0, e),
            i === 0 && mo(e)
        }
    }
    ;
    var ho = z.version;
    if (ho !== "19.1.0")
        throw Error(r(527, ho, "19.1.0"));
    S.findDOMNode = function(e) {
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","),
            Error(r(268, e)));
        return e = C(t),
        e = e !== null ? b(e) : null,
        e = e === null ? null : e.stateNode,
        e
    }
    ;
    var k2 = {
        bundleType: 0,
        version: "19.1.0",
        rendererPackageName: "react-dom",
        currentDispatcherRef: y,
        reconcilerVersion: "19.1.0"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var ou = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!ou.isDisabled && ou.supportsFiber)
            try {
                ve = ou.inject(k2),
                Ne = ou
            } catch {}
    }
    return Fn.createRoot = function(e, t) {
        if (!M(e))
            throw Error(r(299));
        var i = !1
          , s = ""
          , n = Nr
          , a = Rr
          , u = Cr
          , c = null;
        return t != null && (t.unstable_strictMode === !0 && (i = !0),
        t.identifierPrefix !== void 0 && (s = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
        t.onCaughtError !== void 0 && (a = t.onCaughtError),
        t.onRecoverableError !== void 0 && (u = t.onRecoverableError),
        t.unstable_transitionCallbacks !== void 0 && (c = t.unstable_transitionCallbacks)),
        t = uo(e, 1, !1, null, null, i, s, n, a, u, c, null),
        e[fs] = t.current,
        al(e),
        new Gl(t)
    }
    ,
    Fn.hydrateRoot = function(e, t, i) {
        if (!M(e))
            throw Error(r(299));
        var s = !1
          , n = ""
          , a = Nr
          , u = Rr
          , c = Cr
          , d = null
          , g = null;
        return i != null && (i.unstable_strictMode === !0 && (s = !0),
        i.identifierPrefix !== void 0 && (n = i.identifierPrefix),
        i.onUncaughtError !== void 0 && (a = i.onUncaughtError),
        i.onCaughtError !== void 0 && (u = i.onCaughtError),
        i.onRecoverableError !== void 0 && (c = i.onRecoverableError),
        i.unstable_transitionCallbacks !== void 0 && (d = i.unstable_transitionCallbacks),
        i.formState !== void 0 && (g = i.formState)),
        t = uo(e, 1, !0, t, i ?? null, s, n, a, u, c, d, g),
        t.context = co(null),
        i = t.current,
        s = jt(),
        s = $i(s),
        n = Mi(s),
        n.callback = null,
        Oi(i, n, s),
        i = s,
        t.current.lanes = i,
        ke(t, i),
        ci(t),
        e[fs] = t.current,
        al(e),
        new ru(t)
    }
    ,
    Fn.version = "19.1.0",
    Fn
}
var Ao;
function I2() {
    if (Ao)
        return El.exports;
    Ao = 1;
    function q() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(q)
            } catch (z) {
                console.error(z)
            }
    }
    return q(),
    El.exports = F2(),
    El.exports
}
var P2 = I2();
const yu = {
    equals: {
        bg: "#E5DDEC",
        fill: "rgba(229, 221, 236, 0.7)",
        overlay: "rgba(138, 79, 255, 0.12)",
        stroke: "#8A4FFF",
        symbol: "#8A4FFF"
    },
    greater: {
        bg: "#F8D5DB",
        fill: "rgba(248, 213, 219, 0.7)",
        overlay: "rgba(232, 58, 119, 0.12)",
        stroke: "#E83A77",
        symbol: "#E83A77"
    },
    less: {
        bg: "#D5E8F1",
        fill: "rgba(213, 232, 241, 0.7)",
        overlay: "rgba(30, 136, 229, 0.12)",
        stroke: "#1E88E5",
        symbol: "#1E88E5"
    },
    sum: {
        bg: "#E4D7C5",
        fill: "rgba(228, 215, 197, 0.7)",
        overlay: "rgba(210, 105, 30, 0.12)",
        stroke: "#D2691E",
        symbol: "#D2691E"
    },
    empty: {
        bg: "#E8E8E8",
        fill: "rgba(232, 232, 232, 0.7)",
        overlay: "rgba(160, 160, 160, 0.08)",
        stroke: "#A0A0A0",
        symbol: "#A0A0A0"
    },
    equals1: {
        bg: "#D4F1D4",
        fill: "rgba(212, 241, 212, 0.7)",
        overlay: "rgba(46, 139, 87, 0.12)",
        stroke: "#2E8B57",
        symbol: "#2E8B57"
    },
    equals2: {
        bg: "#F1E2D4",
        fill: "rgba(241, 226, 212, 0.7)",
        overlay: "rgba(205, 133, 63, 0.12)",
        stroke: "#CD853F",
        symbol: "#CD853F"
    }
}
  , Ml = [{
    bg: "#D4F1D4",
    fill: "rgba(212, 241, 212, 0.7)",
    overlay: "rgba(46, 139, 87, 0.12)",
    stroke: "#2E8B57",
    symbol: "#2E8B57"
}, {
    bg: "#F1E2D4",
    fill: "rgba(241, 226, 212, 0.7)",
    overlay: "rgba(205, 133, 63, 0.12)",
    stroke: "#CD853F",
    symbol: "#CD853F"
}, {
    bg: "#E6E6FA",
    fill: "rgba(230, 230, 250, 0.7)",
    overlay: "rgba(106, 90, 205, 0.12)",
    stroke: "#6A5ACD",
    symbol: "#6A5ACD"
}, {
    bg: "#D4E6F1",
    fill: "rgba(212, 230, 241, 0.7)",
    overlay: "rgba(41, 128, 185, 0.12)",
    stroke: "#2980B9",
    symbol: "#2980B9"
}]
  , Oo = () => typeof window > "u" ? 64 : window.innerWidth < 768 ? 48 : 64
  , ey = () => typeof window > "u" ? 6 : window.innerWidth < 768 ? 4 : 6
  , Qe = Oo()
  , Be = ey()
  , In = {
    classic: {
        id: "classic",
        name: "Classic",
        pageBackground: "#f4f2ef",
        gridBg: "#F5F2EF",
        cellBg: "rgb(237 227 220)",
        boardRadius: "16px",
        rackBg: "#ffffff",
        rackTextColor: "#374151",
        headerTextColor: "#1f2937",
        headerButtonBg: "#f3f4f6",
        headerButtonHoverBg: "#e5e7eb",
        headerButtonText: "#374151",
        regionColors: {
            equals: {
                stroke: "#8A4FFF",
                fill: "rgba(138, 79, 255, 0.15)",
                symbol: "#8A4FFF"
            },
            greater: {
                stroke: "#E83A77",
                fill: "rgba(232, 58, 119, 0.15)",
                symbol: "#E83A77"
            },
            less: {
                stroke: "#1E88E5",
                fill: "rgba(30, 136, 229, 0.15)",
                symbol: "#1E88E5"
            },
            sum: {
                stroke: "#D2691E",
                fill: "rgba(210, 105, 30, 0.15)",
                symbol: "#D2691E"
            },
            even: {
                stroke: "#059669",
                fill: "rgba(5, 150, 105, 0.15)",
                symbol: "#059669"
            },
            odd: {
                stroke: "#dc2626",
                fill: "rgba(220, 38, 38, 0.15)",
                symbol: "#dc2626"
            },
            prime: {
                stroke: "#7c3aed",
                fill: "rgba(124, 58, 237, 0.15)",
                symbol: "#7c3aed"
            },
            empty: {
                stroke: "#A0A0A0",
                fill: "rgba(160, 160, 160, 0.08)",
                symbol: "#A0A0A0"
            }
        },
        additionalColors: [{
            stroke: "#2E8B57",
            fill: "rgba(46, 139, 87, 0.15)",
            symbol: "#2E8B57"
        }, {
            stroke: "#CD853F",
            fill: "rgba(205, 133, 63, 0.15)",
            symbol: "#CD853F"
        }, {
            stroke: "#6A5ACD",
            fill: "rgba(106, 90, 205, 0.15)",
            symbol: "#6A5ACD"
        }, {
            stroke: "#2980B9",
            fill: "rgba(41, 128, 185, 0.15)",
            symbol: "#2980B9"
        }],
        dominoBorder: "#4b5563",
        dominoBg: "#ffffff",
        dominoBorderThickness: "3px",
        dotColor: "#000000"
    },
    dark: {
        id: "dark",
        name: "Dark Mode",
        pageBackground: "#1a1a1a",
        gridBg: "#1a1a1a",
        cellBg: "#2d2d2d",
        boardRadius: "16px",
        rackBg: "#2d2d2d",
        rackTextColor: "#e5e7eb",
        headerTextColor: "#f3f4f6",
        headerButtonBg: "#374151",
        headerButtonHoverBg: "#4b5563",
        headerButtonText: "#e5e7eb",
        regionColors: {
            equals: {
                stroke: "#a78bfa",
                fill: "rgba(167, 139, 250, 0.2)",
                symbol: "#a78bfa"
            },
            greater: {
                stroke: "#fb7185",
                fill: "rgba(251, 113, 133, 0.2)",
                symbol: "#fb7185"
            },
            less: {
                stroke: "#60a5fa",
                fill: "rgba(96, 165, 250, 0.2)",
                symbol: "#60a5fa"
            },
            sum: {
                stroke: "#fb923c",
                fill: "rgba(251, 146, 60, 0.2)",
                symbol: "#fb923c"
            },
            even: {
                stroke: "#34d399",
                fill: "rgba(52, 211, 153, 0.2)",
                symbol: "#34d399"
            },
            odd: {
                stroke: "#f87171",
                fill: "rgba(248, 113, 113, 0.2)",
                symbol: "#f87171"
            },
            prime: {
                stroke: "#a78bfa",
                fill: "rgba(167, 139, 250, 0.2)",
                symbol: "#a78bfa"
            },
            empty: {
                stroke: "#6b7280",
                fill: "rgba(107, 114, 128, 0.15)",
                symbol: "#6b7280"
            }
        },
        additionalColors: [{
            stroke: "#4ade80",
            fill: "rgba(74, 222, 128, 0.2)",
            symbol: "#4ade80"
        }, {
            stroke: "#fbbf24",
            fill: "rgba(251, 191, 36, 0.2)",
            symbol: "#fbbf24"
        }, {
            stroke: "#c084fc",
            fill: "rgba(192, 132, 252, 0.2)",
            symbol: "#c084fc"
        }, {
            stroke: "#38bdf8",
            fill: "rgba(56, 189, 248, 0.2)",
            symbol: "#38bdf8"
        }],
        dominoBorder: "#9ca3af",
        dominoBg: "#374151",
        dominoBorderThickness: "3px",
        dotColor: "#9ca3af"
    },
    ocean: {
        id: "ocean",
        name: "Ocean Breeze",
        pageBackground: "#e0f2f7",
        gridBg: "#e0f2f7",
        cellBg: "#b3e5f0",
        boardRadius: "20px",
        rackBg: "#ffffff",
        rackTextColor: "#0c4a6e",
        headerTextColor: "#0c4a6e",
        headerButtonBg: "#bae6fd",
        headerButtonHoverBg: "#7dd3fc",
        headerButtonText: "#0c4a6e",
        regionColors: {
            equals: {
                stroke: "#0077be",
                fill: "rgba(0, 119, 190, 0.2)",
                symbol: "#0077be"
            },
            greater: {
                stroke: "#006994",
                fill: "rgba(0, 105, 148, 0.2)",
                symbol: "#006994"
            },
            less: {
                stroke: "#4fc3f7",
                fill: "rgba(79, 195, 247, 0.2)",
                symbol: "#4fc3f7"
            },
            sum: {
                stroke: "#00acc1",
                fill: "rgba(0, 172, 193, 0.2)",
                symbol: "#00acc1"
            },
            even: {
                stroke: "#00838f",
                fill: "rgba(0, 131, 143, 0.2)",
                symbol: "#00838f"
            },
            odd: {
                stroke: "#0277bd",
                fill: "rgba(2, 119, 189, 0.2)",
                symbol: "#0277bd"
            },
            prime: {
                stroke: "#0288d1",
                fill: "rgba(2, 136, 209, 0.2)",
                symbol: "#0288d1"
            },
            empty: {
                stroke: "#80deea",
                fill: "rgba(128, 222, 234, 0.15)",
                symbol: "#80deea"
            }
        },
        additionalColors: [{
            stroke: "#0288d1",
            fill: "rgba(2, 136, 209, 0.2)",
            symbol: "#0288d1"
        }, {
            stroke: "#0097a7",
            fill: "rgba(0, 151, 167, 0.2)",
            symbol: "#0097a7"
        }, {
            stroke: "#26c6da",
            fill: "rgba(38, 198, 218, 0.2)",
            symbol: "#26c6da"
        }, {
            stroke: "#00838f",
            fill: "rgba(0, 131, 143, 0.2)",
            symbol: "#00838f"
        }],
        dominoBorder: "#006994",
        dominoBg: "#ffffff",
        dominoBorderThickness: "3px",
        dotColor: "#004d6d"
    },
    forest: {
        id: "forest",
        name: "Forest Green",
        pageBackground: "#e8f5e9",
        gridBg: "#e8f5e9",
        cellBg: "#c8e6c9",
        boardRadius: "16px",
        rackBg: "#ffffff",
        rackTextColor: "#14532d",
        headerTextColor: "#14532d",
        headerButtonBg: "#bbf7d0",
        headerButtonHoverBg: "#86efac",
        headerButtonText: "#14532d",
        regionColors: {
            equals: {
                stroke: "#2e7d32",
                fill: "rgba(46, 125, 50, 0.2)",
                symbol: "#2e7d32"
            },
            greater: {
                stroke: "#558b2f",
                fill: "rgba(85, 139, 47, 0.2)",
                symbol: "#558b2f"
            },
            less: {
                stroke: "#66bb6a",
                fill: "rgba(102, 187, 106, 0.2)",
                symbol: "#66bb6a"
            },
            sum: {
                stroke: "#388e3c",
                fill: "rgba(56, 142, 60, 0.2)",
                symbol: "#388e3c"
            },
            even: {
                stroke: "#43a047",
                fill: "rgba(67, 160, 71, 0.2)",
                symbol: "#43a047"
            },
            odd: {
                stroke: "#689f38",
                fill: "rgba(104, 159, 56, 0.2)",
                symbol: "#689f38"
            },
            prime: {
                stroke: "#7cb342",
                fill: "rgba(124, 179, 66, 0.2)",
                symbol: "#7cb342"
            },
            empty: {
                stroke: "#81c784",
                fill: "rgba(129, 199, 132, 0.15)",
                symbol: "#81c784"
            }
        },
        additionalColors: [{
            stroke: "#43a047",
            fill: "rgba(67, 160, 71, 0.2)",
            symbol: "#43a047"
        }, {
            stroke: "#689f38",
            fill: "rgba(104, 159, 56, 0.2)",
            symbol: "#689f38"
        }, {
            stroke: "#7cb342",
            fill: "rgba(124, 179, 66, 0.2)",
            symbol: "#7cb342"
        }, {
            stroke: "#9ccc65",
            fill: "rgba(156, 204, 101, 0.2)",
            symbol: "#9ccc65"
        }],
        dominoBorder: "#1b5e20",
        dominoBg: "#ffffff",
        dominoBorderThickness: "3px",
        dotColor: "#1b5e20"
    },
    sunset: {
        id: "sunset",
        name: "Sunset Glow",
        pageBackground: "#fff3e0",
        gridBg: "#fff3e0",
        cellBg: "#ffe0b2",
        boardRadius: "16px",
        rackBg: "#ffffff",
        rackTextColor: "#7c2d12",
        headerTextColor: "#7c2d12",
        headerButtonBg: "#fed7aa",
        headerButtonHoverBg: "#fdba74",
        headerButtonText: "#7c2d12",
        regionColors: {
            equals: {
                stroke: "#e65100",
                fill: "rgba(230, 81, 0, 0.2)",
                symbol: "#e65100"
            },
            greater: {
                stroke: "#d84315",
                fill: "rgba(216, 67, 21, 0.2)",
                symbol: "#d84315"
            },
            less: {
                stroke: "#ff6f00",
                fill: "rgba(255, 111, 0, 0.2)",
                symbol: "#ff6f00"
            },
            sum: {
                stroke: "#f57c00",
                fill: "rgba(245, 124, 0, 0.2)",
                symbol: "#f57c00"
            },
            even: {
                stroke: "#ef6c00",
                fill: "rgba(239, 108, 0, 0.2)",
                symbol: "#ef6c00"
            },
            odd: {
                stroke: "#e64a19",
                fill: "rgba(230, 74, 25, 0.2)",
                symbol: "#e64a19"
            },
            prime: {
                stroke: "#ff8a65",
                fill: "rgba(255, 138, 101, 0.2)",
                symbol: "#ff8a65"
            },
            empty: {
                stroke: "#ffb74d",
                fill: "rgba(255, 183, 77, 0.15)",
                symbol: "#ffb74d"
            }
        },
        additionalColors: [{
            stroke: "#ef6c00",
            fill: "rgba(239, 108, 0, 0.2)",
            symbol: "#ef6c00"
        }, {
            stroke: "#e64a19",
            fill: "rgba(230, 74, 25, 0.2)",
            symbol: "#e64a19"
        }, {
            stroke: "#ff8a65",
            fill: "rgba(255, 138, 101, 0.2)",
            symbol: "#ff8a65"
        }, {
            stroke: "#ff9800",
            fill: "rgba(255, 152, 0, 0.2)",
            symbol: "#ff9800"
        }],
        dominoBorder: "#bf360c",
        dominoBg: "#ffffff",
        dominoBorderThickness: "3px",
        dotColor: "#bf360c"
    },
    neon: {
        id: "neon",
        name: "Neon Lights",
        pageBackground: "#000000",
        gridBg: "#0a0a0a",
        cellBg: "#1a1a1a",
        boardRadius: "20px",
        rackBg: "#1a1a1a",
        rackTextColor: "#00ffff",
        headerTextColor: "#00ffff",
        headerButtonBg: "#1a1a1a",
        headerButtonHoverBg: "#2d2d2d",
        headerButtonText: "#00ffff",
        regionColors: {
            equals: {
                stroke: "#ff00ff",
                fill: "rgba(255, 0, 255, 0.25)",
                symbol: "#ff00ff"
            },
            greater: {
                stroke: "#00ffff",
                fill: "rgba(0, 255, 255, 0.25)",
                symbol: "#00ffff"
            },
            less: {
                stroke: "#ffff00",
                fill: "rgba(255, 255, 0, 0.25)",
                symbol: "#ffff00"
            },
            sum: {
                stroke: "#00ff00",
                fill: "rgba(0, 255, 0, 0.25)",
                symbol: "#00ff00"
            },
            even: {
                stroke: "#ff00aa",
                fill: "rgba(255, 0, 170, 0.25)",
                symbol: "#ff00aa"
            },
            odd: {
                stroke: "#00aaff",
                fill: "rgba(0, 170, 255, 0.25)",
                symbol: "#00aaff"
            },
            prime: {
                stroke: "#aaff00",
                fill: "rgba(170, 255, 0, 0.25)",
                symbol: "#aaff00"
            },
            empty: {
                stroke: "#ff0080",
                fill: "rgba(255, 0, 128, 0.2)",
                symbol: "#ff0080"
            }
        },
        additionalColors: [{
            stroke: "#ff00aa",
            fill: "rgba(255, 0, 170, 0.25)",
            symbol: "#ff00aa"
        }, {
            stroke: "#00aaff",
            fill: "rgba(0, 170, 255, 0.25)",
            symbol: "#00aaff"
        }, {
            stroke: "#aaff00",
            fill: "rgba(170, 255, 0, 0.25)",
            symbol: "#aaff00"
        }, {
            stroke: "#ff5500",
            fill: "rgba(255, 85, 0, 0.25)",
            symbol: "#ff5500"
        }],
        dominoBorder: "#00ffff",
        dominoBg: "#1a1a1a",
        dominoBorderThickness: "2px",
        dotColor: "#00ffff",
        glowEffect: !0
    },
    pastel: {
        id: "pastel",
        name: "Pastel Dream",
        pageBackground: "#fef3f8",
        gridBg: "#fef3f8",
        cellBg: "#fce7f3",
        boardRadius: "20px",
        rackBg: "#ffffff",
        rackTextColor: "#831843",
        headerTextColor: "#831843",
        headerButtonBg: "#fbcfe8",
        headerButtonHoverBg: "#f9a8d4",
        headerButtonText: "#831843",
        regionColors: {
            equals: {
                stroke: "#d946ef",
                fill: "rgba(217, 70, 239, 0.15)",
                symbol: "#d946ef"
            },
            greater: {
                stroke: "#ec4899",
                fill: "rgba(236, 72, 153, 0.15)",
                symbol: "#ec4899"
            },
            less: {
                stroke: "#8b5cf6",
                fill: "rgba(139, 92, 246, 0.15)",
                symbol: "#8b5cf6"
            },
            sum: {
                stroke: "#f472b6",
                fill: "rgba(244, 114, 182, 0.15)",
                symbol: "#f472b6"
            },
            even: {
                stroke: "#a855f7",
                fill: "rgba(168, 85, 247, 0.15)",
                symbol: "#a855f7"
            },
            odd: {
                stroke: "#e879f9",
                fill: "rgba(232, 121, 249, 0.15)",
                symbol: "#e879f9"
            },
            prime: {
                stroke: "#f0abfc",
                fill: "rgba(240, 171, 252, 0.15)",
                symbol: "#f0abfc"
            },
            empty: {
                stroke: "#c084fc",
                fill: "rgba(192, 132, 252, 0.1)",
                symbol: "#c084fc"
            }
        },
        additionalColors: [{
            stroke: "#a855f7",
            fill: "rgba(168, 85, 247, 0.15)",
            symbol: "#a855f7"
        }, {
            stroke: "#e879f9",
            fill: "rgba(232, 121, 249, 0.15)",
            symbol: "#e879f9"
        }, {
            stroke: "#f0abfc",
            fill: "rgba(240, 171, 252, 0.15)",
            symbol: "#f0abfc"
        }, {
            stroke: "#f9a8d4",
            fill: "rgba(249, 168, 212, 0.15)",
            symbol: "#f9a8d4"
        }],
        dominoBorder: "#c026d3",
        dominoBg: "#ffffff",
        dominoBorderThickness: "3px",
        dotColor: "#86198f"
    }
}
  , Ps = (q="classic") => In[q] || In.classic
  , ty = () => Object.keys(In).map(q => ({
    id: In[q].id,
    name: In[q].name
}))
  , iy = (q, z, E=0) => {
    const r = typeof q == "string" ? Ps(q) : q;
    if (E === 0)
        return r.regionColors[z] ? r.regionColors[z] : r.regionColors.empty || {
            stroke: "#A0A0A0",
            fill: "rgba(160, 160, 160, 0.08)",
            symbol: "#A0A0A0"
        };
    if (!r.additionalColors || r.additionalColors.length === 0)
        return r.regionColors.empty || {
            stroke: "#A0A0A0",
            fill: "rgba(160, 160, 160, 0.08)",
            symbol: "#A0A0A0"
        };
    const M = (E - 1) % r.additionalColors.length;
    return r.additionalColors[M]
}
  , sy = q => {
    const z = new Set;
    return q.forEach(E => {
        E.indices.forEach( ([r,M]) => {
            z.add(`${r},${M}`)
        }
        )
    }
    ),
    z
}
  , Do = q => {
    let z = 0
      , E = 0;
    return q.forEach(r => {
        r.indices.forEach( ([M,D]) => {
            z = Math.max(z, M),
            E = Math.max(E, D)
        }
        )
    }
    ),
    [z + 1, E + 1]
}
  , ny = (q, z, E) => {
    for (let r = 0; r < q.length; r++)
        if (q[r].indices.some( ([D,j]) => D === z && j === E))
            return r;
    return -1
}
  , Ol = (q, z="#000000") => {
    var D;
    if (q === 0)
        return null;
    const E = {
        1: [[1, 1]],
        2: [[0, 0], [2, 2]],
        3: [[0, 0], [1, 1], [2, 2]],
        4: [[0, 0], [0, 2], [2, 0], [2, 2]],
        5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]],
        6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]]
    }
      , M = Oo() === 48;
    return p.jsx("div", {
        className: "w-full h-full grid grid-cols-3 grid-rows-3",
        style: {
            transform: M ? "scale(0.8)" : "scale(1)",
            transformOrigin: "center"
        },
        children: (D = E[q]) == null ? void 0 : D.map( ([j,Q], C) => p.jsx("div", {
            className: "flex items-center justify-center",
            style: {
                gridRow: j + 1,
                gridColumn: Q + 1
            },
            children: p.jsx("div", {
                className: "rounded-full w-3 h-3",
                style: {
                    backgroundColor: z
                }
            })
        }, C))
    })
}
  , Is = new Map
  , xi = new Map
  , zo = () => {
    Is.clear(),
    xi.clear()
}
  , Mo = (q, z, E=null) => {
    const r = q.type
      , M = `${E || "default"}_${r}_${z}`;
    if (Is.has(M))
        return Is.get(M);
    if (E) {
        const Q = Ps(E)
          , C = `${E}_${r}`;
        xi.has(C) || xi.set(C, 0);
        const b = xi.get(C);
        xi.set(C, b + 1);
        const R = iy(Q, r, b);
        return Is.set(M, R),
        R
    }
    xi.has(r) || xi.set(r, 0);
    const D = xi.get(r);
    if (xi.set(r, D + 1),
    D === 0)
        return Is.set(M, yu[r] || yu.empty),
        yu[r] || yu.empty;
    const j = (D - 1) % Ml.length;
    return Is.set(M, Ml[j]),
    Ml[j]
}
  , ay = (q, z, E) => {
    if (q.indices.length === 0)
        return "";
    const r = [...q.indices]
      , M = new Set;
    r.forEach( ([j,Q]) => {
        const C = r.some( ([X,se]) => X === j - 1 && se === Q)
          , b = r.some( ([X,se]) => X === j && se === Q + 1)
          , R = r.some( ([X,se]) => X === j + 1 && se === Q)
          , J = r.some( ([X,se]) => X === j && se === Q - 1);
        C || M.add(`${j},${Q}-top`),
        b || M.add(`${j},${Q}-right`),
        R || M.add(`${j},${Q}-bottom`),
        J || M.add(`${j},${Q}-left`)
    }
    );
    const D = [];
    return M.forEach(j => {
        const [Q,C] = j.split("-")
          , [b,R] = Q.split(",").map(Number);
        let J, X, se, Z;
        switch (C) {
        case "top":
            J = R * (z + E) + E,
            X = b * (z + E) + E,
            se = J + z,
            Z = X;
            break;
        case "right":
            J = (R + 1) * (z + E) + E - E,
            X = b * (z + E) + E,
            se = J,
            Z = X + z;
            break;
        case "bottom":
            J = R * (z + E) + E,
            X = (b + 1) * (z + E) + E - E,
            se = J + z,
            Z = X;
            break;
        case "left":
            J = R * (z + E) + E,
            X = b * (z + E) + E,
            se = J,
            Z = X + z;
            break
        }
        D.push(`M ${J} ${X} L ${se} ${Z}`)
    }
    ),
    D.join(" ")
}
  , uy = (q, z, E) => q.indices.length === 0 ? "" : q.indices.map( ([M,D]) => {
    const j = D * (z + E) + E
      , Q = M * (z + E) + E;
    return `M ${j} ${Q} h ${z} v ${z} h -${z} Z`
}
).join(" ")
  , cy = JSON.parse('[{"id":1,"constructors":"Generated","difficulty":"easy","dominoes":[[5,6],[4,6],[2,6],[4,5]],"regions":[{"indices":[[1,1],[0,1],[1,2]],"type":"not_equal"},{"indices":[[1,5],[1,4]],"type":"sum","target":9},{"indices":[[0,0]],"type":"sum","target":6},{"indices":[[1,3]],"type":"empty"},{"indices":[[2,1]],"type":"empty"}]},{"id":2,"constructors":"Generated","difficulty":"easy","dominoes":[[0,2],[1,3],[0,6],[2,3]],"regions":[{"indices":[[2,0],[1,0],[2,1]],"type":"not_equal"},{"indices":[[2,2],[1,2]],"type":"less","target":6},{"indices":[[0,1],[0,2]],"type":"sum","target":2},{"indices":[[1,1]],"type":"empty"}]},{"id":3,"constructors":"Generated","difficulty":"easy","dominoes":[[2,5],[4,5],[3,5],[1,5]],"regions":[{"indices":[[2,3],[1,3],[2,4]],"type":"not_equal"},{"indices":[[0,3],[0,2],[0,1]],"type":"sum","target":15},{"indices":[[0,0]],"type":"sum","target":2},{"indices":[[1,2]],"type":"sum","target":4}]},{"id":4,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[4,6],[2,2],[4,5]],"regions":[{"indices":[[1,3],[2,3],[0,3],[0,2]],"type":"sum","target":15},{"indices":[[0,1],[0,0],[1,0]],"type":"not_equal"},{"indices":[[0,4]],"type":"sum","target":2}]},{"id":5,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[1,6],[1,1],[5,5]],"regions":[{"indices":[[0,1],[1,1],[0,0],[1,0]],"type":"sum","target":11},{"indices":[[1,2],[1,3],[1,4]],"type":"sum","target":11},{"indices":[[2,0]],"type":"sum","target":1}]},{"id":6,"constructors":"Generated","difficulty":"easy","dominoes":[[5,6],[1,3],[6,6],[3,6]],"regions":[{"indices":[[0,2],[1,2],[0,1]],"type":"sum","target":17},{"indices":[[2,0],[1,0]],"type":"not_equal"},{"indices":[[1,3]],"type":"sum","target":3},{"indices":[[1,1]],"type":"empty"},{"indices":[[2,3]],"type":"empty"}]},{"id":8,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[5,6],[0,3],[2,4]],"regions":[{"indices":[[1,0],[1,1],[2,0],[0,1]],"type":"sum","target":9},{"indices":[[0,4],[0,3]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":1},{"indices":[[1,2]],"type":"sum","target":2}]},{"id":10,"constructors":"Generated","difficulty":"easy","dominoes":[[1,1],[1,2],[4,6],[1,3]],"regions":[{"indices":[[3,0],[3,1],[2,0]],"type":"not_equal"},{"indices":[[0,0],[1,0]],"type":"sum","target":3},{"indices":[[1,1],[0,1]],"type":"less","target":8},{"indices":[[2,1]],"type":"sum","target":4}]},{"id":11,"constructors":"Generated","difficulty":"easy","dominoes":[[0,1],[0,0],[0,4],[3,6]],"regions":[{"indices":[[0,1],[0,2],[1,1],[2,1]],"type":"sum","target":5},{"indices":[[3,0],[4,0],[3,1]],"type":"sum","target":9},{"indices":[[3,2]],"type":"sum","target":0}]},{"id":12,"constructors":"Generated","difficulty":"easy","dominoes":[[5,6],[0,0],[1,3],[0,4]],"regions":[{"indices":[[1,2],[0,2],[1,3],[1,1]],"type":"sum","target":8},{"indices":[[1,4]],"type":"sum","target":0},{"indices":[[1,0]],"type":"sum","target":6},{"indices":[[0,0]],"type":"empty"},{"indices":[[0,1]],"type":"empty"}]},{"id":13,"constructors":"Generated","difficulty":"easy","dominoes":[[0,3],[2,2],[2,3],[4,5]],"regions":[{"indices":[[1,0],[1,1],[0,0],[0,1]],"type":"not_equal"},{"indices":[[2,1]],"type":"sum","target":2},{"indices":[[0,4],[0,3]],"type":"sum","target":4},{"indices":[[0,2]],"type":"empty"}]},{"id":15,"constructors":"Generated","difficulty":"easy","dominoes":[[4,5],[3,6],[4,6],[1,2]],"regions":[{"indices":[[0,3],[0,2],[1,3],[0,1]],"type":"sum","target":18},{"indices":[[1,1],[2,1],[1,0]],"type":"sum","target":11},{"indices":[[2,0]],"type":"sum","target":2}]},{"id":16,"constructors":"Generated","difficulty":"easy","dominoes":[[1,1],[4,5],[0,1],[6,6]],"regions":[{"indices":[[0,1],[1,1],[0,2],[1,0]],"type":"sum","target":11},{"indices":[[1,2],[2,2],[3,2]],"type":"not_equal"},{"indices":[[4,2]],"type":"sum","target":6}]},{"id":17,"constructors":"Generated","difficulty":"easy","dominoes":[[5,5],[0,4],[0,1],[3,5]],"regions":[{"indices":[[1,2],[1,1],[2,2],[0,2]],"type":"not_equal"},{"indices":[[1,0],[2,0]],"type":"sum","target":1},{"indices":[[0,1]],"type":"greater","target":4},{"indices":[[3,2]],"type":"empty"}]},{"id":18,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[4,4],[0,2],[1,6]],"regions":[{"indices":[[1,2],[1,3],[0,2],[0,1]],"type":"sum","target":12},{"indices":[[1,0],[0,0],[2,0]],"type":"not_equal"},{"indices":[[2,1]],"type":"sum","target":1}]},{"id":19,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[1,5],[1,4],[3,5]],"regions":[{"indices":[[1,0],[1,1],[0,0]],"type":"sum","target":10},{"indices":[[2,2],[1,2]],"type":"not_equal"},{"indices":[[3,0]],"type":"greater","target":4},{"indices":[[0,1]],"type":"empty"},{"indices":[[2,0]],"type":"empty"}]},{"id":20,"constructors":"Generated","difficulty":"easy","dominoes":[[4,6],[0,5],[2,6],[0,6]],"regions":[{"indices":[[1,0],[1,1],[2,0],[1,2]],"type":"less","target":14},{"indices":[[0,1],[0,2]],"type":"not_equal"},{"indices":[[1,3]],"type":"sum","target":6},{"indices":[[3,0]],"type":"empty"}]},{"id":21,"constructors":"Generated","difficulty":"easy","dominoes":[[3,5],[4,6],[3,6],[0,5]],"regions":[{"indices":[[2,0],[1,0],[1,1]],"type":"not_equal"},{"indices":[[0,1],[0,2]],"type":"sum","target":10},{"indices":[[1,2]],"type":"sum","target":3},{"indices":[[1,3]],"type":"empty"},{"indices":[[2,3]],"type":"empty"}]},{"id":22,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[0,2],[2,3],[6,6]],"regions":[{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":4},{"indices":[[2,1]],"type":"sum","target":1},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[0,2]],"type":"empty"},{"indices":[[0,3]],"type":"empty"},{"indices":[[0,4]],"type":"empty"}]},{"id":23,"constructors":"Generated","difficulty":"easy","dominoes":[[3,6],[1,6],[3,4],[4,5]],"regions":[{"indices":[[1,1],[2,1],[1,0]],"type":"not_equal"},{"indices":[[1,3],[1,2],[1,4]],"type":"sum","target":10},{"indices":[[3,1]],"type":"sum","target":3},{"indices":[[0,0]],"type":"sum","target":6}]},{"id":24,"constructors":"Generated","difficulty":"easy","dominoes":[[0,5],[3,4],[1,5],[2,6]],"regions":[{"indices":[[3,1],[3,2],[3,0]],"type":"greater","target":8},{"indices":[[2,0],[2,1],[1,1]],"type":"not_equal"},{"indices":[[0,2],[0,1]],"type":"sum","target":8}]},{"id":26,"constructors":"Generated","difficulty":"easy","dominoes":[[0,6],[3,3],[0,4],[1,2]],"regions":[{"indices":[[1,2],[0,2],[1,1]],"type":"sum","target":8},{"indices":[[2,2],[2,1]],"type":"sum","target":6},{"indices":[[0,1]],"type":"sum","target":1},{"indices":[[3,0],[2,0]],"type":"sum","target":4}]},{"id":27,"constructors":"Generated","difficulty":"easy","dominoes":[[6,6],[4,6],[2,6],[0,0]],"regions":[{"indices":[[4,3],[3,3],[2,3]],"type":"sum","target":6},{"indices":[[2,2],[2,1]],"type":"sum","target":6},{"indices":[[0,0]],"type":"sum","target":6},{"indices":[[1,0]],"type":"empty"},{"indices":[[1,1]],"type":"empty"}]},{"id":28,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[0,6],[2,4],[1,3]],"regions":[{"indices":[[1,2],[2,2],[1,1]],"type":"not_equal"},{"indices":[[2,0],[1,0]],"type":"sum","target":6},{"indices":[[0,3]],"type":"sum","target":3},{"indices":[[0,1],[0,2]],"type":"sum","target":10}]},{"id":29,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[6,6],[3,3],[3,5]],"regions":[{"indices":[[1,1],[1,2],[0,1]],"type":"not_equal"},{"indices":[[1,3]],"type":"greater","target":2},{"indices":[[0,0]],"type":"sum","target":6},{"indices":[[1,0]],"type":"empty"},{"indices":[[2,0]],"type":"empty"},{"indices":[[3,0]],"type":"empty"}]},{"id":30,"constructors":"Generated","difficulty":"easy","dominoes":[[1,4],[1,6],[0,6],[2,6]],"regions":[{"indices":[[3,3],[3,2],[2,2],[2,1]],"type":"greater","target":10},{"indices":[[1,0],[1,1]],"type":"not_equal"},{"indices":[[0,1],[0,0]],"type":"sum","target":7}]},{"id":31,"constructors":"Generated","difficulty":"easy","dominoes":[[2,5],[3,6],[2,6],[4,6]],"regions":[{"indices":[[0,1],[1,1],[0,2]],"type":"not_equal"},{"indices":[[0,0],[1,0],[2,0]],"type":"sum","target":9},{"indices":[[2,1]],"type":"sum","target":6},{"indices":[[3,0]],"type":"sum","target":6}]},{"id":33,"constructors":"Generated","difficulty":"easy","dominoes":[[6,6],[1,6],[5,5],[2,2]],"regions":[{"indices":[[1,0],[1,1],[2,0],[1,2]],"type":"sum","target":16},{"indices":[[0,4],[0,3]],"type":"equals"},{"indices":[[0,2]],"type":"sum","target":6},{"indices":[[2,1]],"type":"empty"}]},{"id":34,"constructors":"Generated","difficulty":"easy","dominoes":[[2,5],[2,3],[0,0],[5,5]],"regions":[{"indices":[[2,1],[2,0],[2,2],[1,1]],"type":"sum","target":10},{"indices":[[0,1],[0,2]],"type":"sum","target":10},{"indices":[[3,2]],"type":"sum","target":2},{"indices":[[1,0]],"type":"sum","target":0}]},{"id":35,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[2,4],[1,2],[0,4]],"regions":[{"indices":[[0,0],[1,0],[0,1]],"type":"not_equal"},{"indices":[[2,2],[1,2],[3,2]],"type":"sum","target":3},{"indices":[[0,2]],"type":"sum","target":3},{"indices":[[4,2]],"type":"empty"}]},{"id":36,"constructors":"Generated","difficulty":"easy","dominoes":[[0,6],[4,4],[0,2],[2,5]],"regions":[{"indices":[[1,2],[2,2],[1,1],[0,2]],"type":"not_equal"},{"indices":[[0,4],[0,3]],"type":"sum","target":7},{"indices":[[0,1]],"type":"sum","target":4},{"indices":[[1,0]],"type":"empty"}]},{"id":37,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[1,6],[1,2],[2,4]],"regions":[{"indices":[[0,3],[1,3],[0,4]],"type":"not_equal"},{"indices":[[2,0],[2,1],[3,0]],"type":"sum","target":6},{"indices":[[1,2],[2,2]],"type":"sum","target":2}]},{"id":38,"constructors":"Generated","difficulty":"easy","dominoes":[[0,1],[1,3],[2,2],[6,6]],"regions":[{"indices":[[1,0],[1,1],[0,0]],"type":"not_equal"},{"indices":[[2,1],[2,2],[1,2]],"type":"sum","target":5},{"indices":[[0,1],[0,2]],"type":"sum","target":12}]},{"id":39,"constructors":"Generated","difficulty":"easy","dominoes":[[4,4],[0,3],[0,4],[3,6]],"regions":[{"indices":[[2,2],[1,2],[1,3]],"type":"less","target":11},{"indices":[[0,1],[0,2],[0,0]],"type":"equals"},{"indices":[[0,3]],"type":"sum","target":3},{"indices":[[1,0]],"type":"empty"}]},{"id":40,"constructors":"Generated","difficulty":"easy","dominoes":[[5,5],[2,5],[0,2],[1,4]],"regions":[{"indices":[[1,0],[0,0],[1,1]],"type":"equals"},{"indices":[[2,1],[2,2],[1,2]],"type":"sum","target":7},{"indices":[[0,2],[0,1]],"type":"sum","target":2}]},{"id":41,"constructors":"Generated","difficulty":"easy","dominoes":[[1,1],[0,6],[5,6],[6,6]],"regions":[{"indices":[[2,2],[2,1],[2,3]],"type":"sum","target":12},{"indices":[[1,0],[1,1]],"type":"sum","target":6},{"indices":[[0,1]],"type":"sum","target":6},{"indices":[[0,0]],"type":"empty"},{"indices":[[2,0]],"type":"empty"}]},{"id":42,"constructors":"Generated","difficulty":"easy","dominoes":[[1,4],[2,6],[5,6],[4,5]],"regions":[{"indices":[[0,1],[1,1],[0,2]],"type":"not_equal"},{"indices":[[3,0],[2,0]],"type":"sum","target":11},{"indices":[[2,1],[3,1]],"type":"sum","target":9},{"indices":[[3,2]],"type":"empty"}]},{"id":44,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[5,5],[3,4],[0,4]],"regions":[{"indices":[[1,0],[0,0],[1,1]],"type":"not_equal"},{"indices":[[0,1]],"type":"greater","target":2},{"indices":[[3,2],[3,1]],"type":"sum","target":4},{"indices":[[2,0]],"type":"empty"},{"indices":[[2,1]],"type":"empty"}]},{"id":45,"constructors":"Generated","difficulty":"easy","dominoes":[[0,4],[3,4],[1,2],[1,6]],"regions":[{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":7},{"indices":[[1,1],[1,2]],"type":"sum","target":7},{"indices":[[2,0],[3,0]],"type":"sum","target":6},{"indices":[[4,0]],"type":"empty"}]},{"id":46,"constructors":"Generated","difficulty":"easy","dominoes":[[2,3],[6,6],[0,2],[2,5]],"regions":[{"indices":[[3,1],[2,1],[2,0],[1,1]],"type":"sum","target":13},{"indices":[[1,2],[0,2]],"type":"sum","target":8},{"indices":[[0,3]],"type":"sum","target":0},{"indices":[[1,0]],"type":"empty"}]},{"id":47,"constructors":"Generated","difficulty":"easy","dominoes":[[0,5],[4,6],[1,1],[0,2]],"regions":[{"indices":[[0,3],[1,3],[0,2]],"type":"not_equal"},{"indices":[[1,4],[1,5]],"type":"sum","target":2},{"indices":[[0,1],[0,0]],"type":"sum","target":4},{"indices":[[1,0]],"type":"empty"}]},{"id":48,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[0,1],[3,4],[1,1]],"regions":[{"indices":[[0,4],[0,3],[0,5]],"type":"not_equal"},{"indices":[[0,2],[0,1],[1,1]],"type":"less","target":7},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[2,0]],"type":"sum","target":3}]},{"id":49,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[1,5],[2,2],[6,6]],"regions":[{"indices":[[1,4],[1,3],[1,2]],"type":"not_equal"},{"indices":[[0,0],[1,0]],"type":"sum","target":4},{"indices":[[1,1]],"type":"sum","target":1},{"indices":[[0,1]],"type":"empty"},{"indices":[[2,2]],"type":"empty"}]},{"id":50,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[0,0],[3,3],[1,2]],"regions":[{"indices":[[0,0],[1,0],[0,1],[1,1]],"type":"less","target":9},{"indices":[[0,4],[0,3]],"type":"not_equal"},{"indices":[[0,2],[1,2]],"type":"sum","target":6}]},{"id":51,"constructors":"Generated","difficulty":"easy","dominoes":[[1,5],[5,6],[2,4],[0,6]],"regions":[{"indices":[[2,0],[1,0],[3,0]],"type":"sum","target":15},{"indices":[[5,0],[4,0]],"type":"greater","target":5},{"indices":[[0,1],[1,1]],"type":"sum","target":6},{"indices":[[5,1]],"type":"sum","target":0}]},{"id":52,"constructors":"Generated","difficulty":"easy","dominoes":[[0,4],[4,4],[0,3],[0,6]],"regions":[{"indices":[[3,0],[2,0],[2,1],[1,1]],"type":"sum","target":14},{"indices":[[1,2],[1,3],[0,2]],"type":"not_equal"},{"indices":[[0,1]],"type":"sum","target":0}]},{"id":53,"constructors":"Generated","difficulty":"easy","dominoes":[[0,5],[3,3],[3,4],[1,6]],"regions":[{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":8},{"indices":[[2,0],[2,1],[2,2]],"type":"sum","target":10},{"indices":[[0,2],[0,3]],"type":"sum","target":7}]},{"id":55,"constructors":"Generated","difficulty":"easy","dominoes":[[3,3],[3,6],[2,2],[0,0]],"regions":[{"indices":[[1,1],[0,1],[1,2],[1,0]],"type":"sum","target":11},{"indices":[[2,3],[3,3]],"type":"sum","target":0},{"indices":[[2,2]],"type":"sum","target":6},{"indices":[[0,0]],"type":"sum","target":2}]},{"id":56,"constructors":"Generated","difficulty":"easy","dominoes":[[0,6],[5,5],[1,5],[1,2]],"regions":[{"indices":[[2,1],[1,1],[2,2],[1,2]],"type":"sum","target":16},{"indices":[[0,0],[1,0]],"type":"sum","target":6},{"indices":[[3,2],[4,2]],"type":"not_equal"}]},{"id":57,"constructors":"Generated","difficulty":"easy","dominoes":[[0,0],[2,5],[0,6],[0,3]],"regions":[{"indices":[[0,1],[0,2],[1,1],[1,2]],"type":"not_equal"},{"indices":[[3,1],[2,1]],"type":"sum","target":0},{"indices":[[1,0]],"type":"sum","target":0},{"indices":[[2,0]],"type":"empty"}]},{"id":60,"constructors":"Generated","difficulty":"easy","dominoes":[[1,6],[1,4],[3,3],[5,5]],"regions":[{"indices":[[3,0],[2,0],[2,1]],"type":"sum","target":10},{"indices":[[1,1],[0,1]],"type":"not_equal"},{"indices":[[0,3]],"type":"sum","target":5},{"indices":[[1,3]],"type":"greater","target":4},{"indices":[[0,2]],"type":"empty"}]},{"id":61,"constructors":"Generated","difficulty":"easy","dominoes":[[0,4],[4,5],[2,3],[0,0]],"regions":[{"indices":[[2,2],[2,3],[1,2]],"type":"sum","target":10},{"indices":[[0,0],[1,0]],"type":"equals"},{"indices":[[0,2],[0,1]],"type":"sum","target":8},{"indices":[[2,0]],"type":"empty"}]},{"id":62,"constructors":"Generated","difficulty":"easy","dominoes":[[2,6],[5,5],[2,2],[1,1]],"regions":[{"indices":[[0,4],[0,3],[0,2]],"type":"sum","target":4},{"indices":[[1,2],[1,1],[2,1]],"type":"sum","target":16},{"indices":[[2,0]],"type":"sum","target":2},{"indices":[[0,1]],"type":"empty"}]},{"id":63,"constructors":"Generated","difficulty":"easy","dominoes":[[2,5],[1,2],[1,3],[1,1]],"regions":[{"indices":[[1,1],[1,2],[1,0]],"type":"not_equal"},{"indices":[[2,2],[2,1]],"type":"less","target":7},{"indices":[[0,0],[0,1]],"type":"sum","target":4},{"indices":[[2,0]],"type":"empty"}]},{"id":66,"constructors":"Generated","difficulty":"easy","dominoes":[[0,3],[2,2],[3,3],[2,3]],"regions":[{"indices":[[1,1],[1,0],[2,1],[0,1]],"type":"sum","target":7},{"indices":[[0,0]],"type":"sum","target":3},{"indices":[[3,1],[4,1]],"type":"sum","target":5},{"indices":[[2,0]],"type":"empty"}]},{"id":67,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[1,4],[2,6],[2,3]],"regions":[{"indices":[[1,2],[1,1],[2,2],[0,2]],"type":"sum","target":13},{"indices":[[0,0],[1,0],[0,1]],"type":"sum","target":9},{"indices":[[0,3]],"type":"sum","target":3}]},{"id":68,"constructors":"Generated","difficulty":"easy","dominoes":[[0,5],[3,3],[3,6],[1,6]],"regions":[{"indices":[[1,1],[1,0],[2,1],[0,1]],"type":"sum","target":11},{"indices":[[3,1],[4,1],[4,2]],"type":"sum","target":13},{"indices":[[0,0]],"type":"sum","target":3}]},{"id":69,"constructors":"Generated","difficulty":"easy","dominoes":[[1,4],[0,5],[3,4],[5,6]],"regions":[{"indices":[[0,0],[0,1],[0,2],[1,2]],"type":"not_equal"},{"indices":[[2,2],[2,3]],"type":"sum","target":7},{"indices":[[2,5]],"type":"sum","target":5},{"indices":[[2,4]],"type":"sum","target":6}]},{"id":70,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[3,3],[5,6],[2,3]],"regions":[{"indices":[[1,0],[0,0],[1,1]],"type":"not_equal"},{"indices":[[1,2],[1,3]],"type":"sum","target":8},{"indices":[[1,4]],"type":"greater","target":2},{"indices":[[0,2]],"type":"sum","target":4},{"indices":[[0,1]],"type":"empty"}]},{"id":71,"constructors":"Generated","difficulty":"easy","dominoes":[[0,6],[3,6],[6,6],[0,5]],"regions":[{"indices":[[2,0],[1,0],[2,1]],"type":"not_equal"},{"indices":[[0,1],[0,2]],"type":"sum","target":6},{"indices":[[0,3],[1,3]],"type":"sum","target":9},{"indices":[[0,0]],"type":"empty"}]},{"id":72,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[2,5],[6,6],[1,1]],"regions":[{"indices":[[1,2],[2,2],[1,1],[3,2]],"type":"not_equal"},{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":3},{"indices":[[3,3]],"type":"sum","target":6}]},{"id":73,"constructors":"Generated","difficulty":"easy","dominoes":[[3,3],[1,3],[1,4],[4,4]],"regions":[{"indices":[[2,0],[3,0],[1,0]],"type":"not_equal"},{"indices":[[0,2],[0,3],[0,1]],"type":"sum","target":9},{"indices":[[0,0]],"type":"sum","target":3},{"indices":[[1,1]],"type":"empty"}]},{"id":74,"constructors":"Generated","difficulty":"easy","dominoes":[[4,5],[0,5],[2,5],[1,6]],"regions":[{"indices":[[2,1],[2,2],[1,1],[1,2]],"type":"sum","target":13},{"indices":[[0,0],[0,1],[1,0]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":5}]},{"id":75,"constructors":"Generated","difficulty":"easy","dominoes":[[3,5],[0,1],[4,4],[6,6]],"regions":[{"indices":[[0,1],[0,0],[1,1]],"type":"sum","target":8},{"indices":[[2,3],[1,3]],"type":"sum","target":10},{"indices":[[2,2],[1,2]],"type":"sum","target":7},{"indices":[[1,4]],"type":"empty"}]},{"id":76,"constructors":"Generated","difficulty":"easy","dominoes":[[4,6],[5,6],[3,5],[1,2]],"regions":[{"indices":[[3,0],[3,1],[4,0],[4,1]],"type":"not_equal"},{"indices":[[3,2],[2,2]],"type":"sum","target":11},{"indices":[[0,2]],"type":"sum","target":4},{"indices":[[1,2]],"type":"sum","target":6}]},{"id":77,"constructors":"Generated","difficulty":"easy","dominoes":[[2,3],[2,6],[3,6],[0,5]],"regions":[{"indices":[[0,1],[0,0],[1,1]],"type":"sum","target":11},{"indices":[[1,2],[1,3]],"type":"sum","target":5},{"indices":[[2,1]],"type":"sum","target":6},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[3,1]],"type":"empty"}]},{"id":78,"constructors":"Generated","difficulty":"easy","dominoes":[[2,2],[0,0],[5,5],[0,1]],"regions":[{"indices":[[0,2],[0,3],[1,2]],"type":"not_equal"},{"indices":[[4,0],[3,0],[2,0]],"type":"sum","target":10},{"indices":[[1,1],[1,0]],"type":"less","target":5}]},{"id":79,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[0,4],[2,6],[1,3]],"regions":[{"indices":[[3,1],[3,0],[2,1],[2,0]],"type":"sum","target":8},{"indices":[[0,1],[0,0]],"type":"greater","target":5},{"indices":[[2,2]],"type":"sum","target":3},{"indices":[[1,0]],"type":"sum","target":4}]},{"id":80,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[2,5],[3,3],[2,6]],"regions":[{"indices":[[1,1],[1,0],[1,2]],"type":"sum","target":10},{"indices":[[2,1],[2,0]],"type":"not_equal"},{"indices":[[0,3]],"type":"sum","target":2},{"indices":[[1,3]],"type":"sum","target":3},{"indices":[[0,4]],"type":"empty"}]},{"id":81,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[1,5],[2,3],[0,1]],"regions":[{"indices":[[1,0],[1,1],[2,0],[0,1]],"type":"sum","target":11},{"indices":[[2,1],[2,2],[2,3]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":2}]},{"id":82,"constructors":"Generated","difficulty":"easy","dominoes":[[2,6],[2,4],[1,2],[0,3]],"regions":[{"indices":[[2,0],[1,0],[1,1]],"type":"sum","target":7},{"indices":[[0,2],[0,3],[1,2]],"type":"equals"},{"indices":[[0,1]],"type":"sum","target":6},{"indices":[[0,4]],"type":"sum","target":1}]},{"id":83,"constructors":"Generated","difficulty":"easy","dominoes":[[2,2],[0,5],[1,4],[0,3]],"regions":[{"indices":[[1,2],[1,1],[2,2]],"type":"sum","target":5},{"indices":[[0,2],[0,1]],"type":"not_equal"},{"indices":[[2,1]],"type":"sum","target":4},{"indices":[[1,0],[2,0]],"type":"sum","target":3}]},{"id":85,"constructors":"Generated","difficulty":"easy","dominoes":[[1,6],[3,6],[0,6],[6,6]],"regions":[{"indices":[[2,0],[3,0],[1,0],[3,1]],"type":"sum","target":16},{"indices":[[4,1],[5,1]],"type":"sum","target":12},{"indices":[[0,1],[0,0]],"type":"sum","target":6}]},{"id":86,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[4,6],[2,6],[1,6]],"regions":[{"indices":[[1,1],[1,0],[2,1]],"type":"not_equal"},{"indices":[[0,4],[0,3]],"type":"sum","target":7},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[0,2]],"type":"empty"},{"indices":[[2,0]],"type":"empty"}]},{"id":87,"constructors":"Generated","difficulty":"easy","dominoes":[[0,0],[6,6],[4,5],[0,6]],"regions":[{"indices":[[2,0],[2,1],[1,0],[2,2]],"type":"sum","target":21},{"indices":[[1,1],[1,2],[0,1]],"type":"equals"},{"indices":[[3,1]],"type":"sum","target":6}]},{"id":88,"constructors":"Generated","difficulty":"easy","dominoes":[[3,6],[6,6],[4,6],[0,1]],"regions":[{"indices":[[2,2],[1,2],[2,1],[1,1]],"type":"sum","target":19},{"indices":[[2,0],[1,0],[0,0]],"type":"sum","target":13},{"indices":[[0,1]],"type":"sum","target":0}]},{"id":89,"constructors":"Generated","difficulty":"easy","dominoes":[[4,6],[0,6],[6,6],[4,5]],"regions":[{"indices":[[1,4],[0,4],[0,3]],"type":"sum","target":18},{"indices":[[0,1],[1,1],[0,2]],"type":"sum","target":10},{"indices":[[1,0],[2,0]],"type":"sum","target":9}]},{"id":91,"constructors":"Generated","difficulty":"easy","dominoes":[[1,1],[3,5],[1,4],[5,6]],"regions":[{"indices":[[2,3],[1,3],[1,2],[0,3]],"type":"sum","target":10},{"indices":[[1,0],[2,0]],"type":"sum","target":11},{"indices":[[0,4]],"type":"sum","target":4},{"indices":[[1,1]],"type":"sum","target":1}]},{"id":92,"constructors":"Generated","difficulty":"easy","dominoes":[[3,3],[4,5],[5,5],[2,5]],"regions":[{"indices":[[2,1],[2,2],[2,0]],"type":"equals"},{"indices":[[1,0],[0,0]],"type":"sum","target":8},{"indices":[[3,0]],"type":"sum","target":2},{"indices":[[1,1],[0,1]],"type":"sum","target":7}]},{"id":93,"constructors":"Generated","difficulty":"easy","dominoes":[[1,5],[2,6],[2,3],[2,4]],"regions":[{"indices":[[0,1],[0,0],[1,1],[1,0]],"type":"not_equal"},{"indices":[[2,3],[2,2],[2,1]],"type":"sum","target":7},{"indices":[[2,0]],"type":"sum","target":5}]},{"id":94,"constructors":"Generated","difficulty":"easy","dominoes":[[1,6],[0,6],[3,3],[0,2]],"regions":[{"indices":[[0,2],[0,3],[1,2]],"type":"sum","target":2},{"indices":[[3,1],[3,0],[2,1]],"type":"not_equal"},{"indices":[[1,1]],"type":"sum","target":6},{"indices":[[4,0]],"type":"sum","target":3}]},{"id":95,"constructors":"Generated","difficulty":"easy","dominoes":[[0,5],[1,5],[0,2],[5,6]],"regions":[{"indices":[[0,3],[0,2],[1,3]],"type":"not_equal"},{"indices":[[1,2],[1,1],[1,0]],"type":"sum","target":8},{"indices":[[2,0],[3,0]],"type":"sum","target":5}]},{"id":96,"constructors":"Generated","difficulty":"easy","dominoes":[[0,0],[0,1],[1,4],[0,5]],"regions":[{"indices":[[1,0],[2,0],[1,1],[1,2]],"type":"sum","target":5},{"indices":[[2,2],[2,3]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":0},{"indices":[[0,3]],"type":"sum","target":5}]},{"id":97,"constructors":"Generated","difficulty":"easy","dominoes":[[4,6],[0,4],[1,5],[3,4]],"regions":[{"indices":[[1,1],[1,0],[2,1],[0,1]],"type":"not_equal"},{"indices":[[2,0]],"type":"sum","target":4},{"indices":[[0,3],[0,2]],"type":"sum","target":7},{"indices":[[0,0]],"type":"sum","target":1}]},{"id":98,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[3,3],[1,3],[3,6]],"regions":[{"indices":[[0,1],[0,2],[0,0],[1,1]],"type":"sum","target":10},{"indices":[[0,4],[0,3]],"type":"sum","target":9},{"indices":[[2,1]],"type":"sum","target":2},{"indices":[[1,0]],"type":"sum","target":1}]},{"id":100,"constructors":"Generated","difficulty":"easy","dominoes":[[5,6],[1,3],[1,4],[0,1]],"regions":[{"indices":[[0,1],[0,2],[1,1],[1,2]],"type":"sum","target":10},{"indices":[[1,0]],"type":"sum","target":6},{"indices":[[2,1],[2,2]],"type":"sum","target":4},{"indices":[[3,1]],"type":"sum","target":1}]},{"id":101,"constructors":"Generated","difficulty":"medium","dominoes":[[2,4],[0,6],[0,5],[6,6],[2,6]],"regions":[{"indices":[[1,1],[2,1],[1,0]],"type":"not_equal"},{"indices":[[2,3],[2,2],[2,4]],"type":"sum","target":14},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[3,2]],"type":"sum","target":0},{"indices":[[2,0]],"type":"sum","target":6},{"indices":[[3,1]],"type":"empty"}]},{"id":102,"constructors":"Generated","difficulty":"medium","dominoes":[[5,6],[0,3],[1,4],[2,3],[0,1],[0,4],[5,5]],"regions":[{"indices":[[2,0],[2,1],[1,0],[3,1]],"type":"not_equal"},{"indices":[[2,2],[3,2],[1,2]],"type":"sum","target":6},{"indices":[[0,1],[1,1],[0,0]],"type":"sum","target":8},{"indices":[[4,2],[5,2]],"type":"sum","target":4},{"indices":[[6,3],[5,3]],"type":"equals"}]},{"id":103,"constructors":"Generated","difficulty":"medium","dominoes":[[0,0],[6,6],[3,6],[2,2],[4,5],[1,2],[1,5]],"regions":[{"indices":[[3,0],[3,1],[4,0],[2,0]],"type":"sum","target":23},{"indices":[[2,2],[1,2],[3,2],[2,1]],"type":"less","target":13},{"indices":[[0,4],[0,3]],"type":"sum","target":2},{"indices":[[1,1]],"type":"sum","target":0},{"indices":[[5,0]],"type":"sum","target":3},{"indices":[[0,5]],"type":"sum","target":5},{"indices":[[0,2]],"type":"empty"}]},{"id":105,"constructors":"Generated","difficulty":"medium","dominoes":[[1,2],[2,5],[2,6],[0,5],[6,6],[2,2],[3,5]],"regions":[{"indices":[[5,1],[4,1],[5,2]],"type":"not_equal"},{"indices":[[2,1],[2,2],[2,0]],"type":"less","target":10},{"indices":[[0,2],[1,2],[0,1]],"type":"sum","target":5},{"indices":[[7,1],[6,1]],"type":"equals"},{"indices":[[3,1]],"type":"sum","target":6},{"indices":[[5,3]],"type":"sum","target":5},{"indices":[[3,0]],"type":"empty"}]},{"id":106,"constructors":"Generated","difficulty":"medium","dominoes":[[1,2],[6,6],[5,5],[1,1],[1,3]],"regions":[{"indices":[[1,1],[1,2],[0,1],[2,1]],"type":"sum","target":18},{"indices":[[4,1],[5,1],[3,1]],"type":"equals"},{"indices":[[5,2]],"type":"sum","target":3},{"indices":[[0,0]],"type":"sum","target":2},{"indices":[[2,2]],"type":"sum","target":5}]},{"id":107,"constructors":"Generated","difficulty":"medium","dominoes":[[2,6],[3,6],[5,5],[1,2],[5,6],[6,6]],"regions":[{"indices":[[2,3],[2,4],[1,3]],"type":"equals"},{"indices":[[1,0],[1,1]],"type":"sum","target":7},{"indices":[[0,3],[0,2],[0,1]],"type":"not_equal"},{"indices":[[1,4]],"type":"sum","target":3},{"indices":[[2,0]],"type":"sum","target":6},{"indices":[[1,2]],"type":"empty"},{"indices":[[3,3]],"type":"empty"}]},{"id":108,"constructors":"Generated","difficulty":"medium","dominoes":[[1,1],[0,2],[1,4],[0,3],[6,6],[2,2],[0,5]],"regions":[{"indices":[[3,1],[3,2],[3,0],[2,1]],"type":"not_equal"},{"indices":[[4,1],[4,2],[5,1]],"type":"sum","target":10},{"indices":[[0,3],[1,3]],"type":"sum","target":7},{"indices":[[1,1],[1,2]],"type":"sum","target":1},{"indices":[[6,1]],"type":"sum","target":6},{"indices":[[4,0]],"type":"sum","target":2},{"indices":[[0,4]],"type":"empty"}]},{"id":109,"constructors":"Generated","difficulty":"medium","dominoes":[[0,5],[0,4],[2,6],[3,4],[0,0]],"regions":[{"indices":[[0,0],[1,0],[0,1]],"type":"sum","target":9},{"indices":[[2,0],[2,1],[3,0],[1,1]],"type":"not_equal"},{"indices":[[4,0],[5,0]],"type":"sum","target":2},{"indices":[[5,1]],"type":"sum","target":0}]},{"id":110,"constructors":"Generated","difficulty":"medium","dominoes":[[2,2],[2,5],[3,5],[1,6],[4,4],[0,4],[3,4]],"regions":[{"indices":[[0,1],[1,1],[0,2]],"type":"not_equal"},{"indices":[[2,1],[2,2],[2,0]],"type":"sum","target":12},{"indices":[[3,1],[3,2],[4,2]],"type":"sum","target":8},{"indices":[[1,3]],"type":"sum","target":6},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[1,2]],"type":"empty"},{"indices":[[1,4]],"type":"empty"},{"indices":[[2,3]],"type":"empty"}]},{"id":111,"constructors":"Generated","difficulty":"medium","dominoes":[[1,3],[1,4],[4,4],[3,5],[4,5],[3,6]],"regions":[{"indices":[[5,1],[4,1],[6,1]],"type":"sum","target":12},{"indices":[[2,2],[2,1],[3,2],[1,1]],"type":"sum","target":18},{"indices":[[2,0],[1,0]],"type":"sum","target":7},{"indices":[[4,0],[3,0]],"type":"not_equal"},{"indices":[[0,0]],"type":"sum","target":1}]},{"id":112,"constructors":"Generated","difficulty":"medium","dominoes":[[6,6],[0,1],[1,5],[0,5],[4,6]],"regions":[{"indices":[[2,3],[3,3],[2,2]],"type":"not_equal"},{"indices":[[1,1],[1,0],[1,2]],"type":"sum","target":17},{"indices":[[0,3],[0,2]],"type":"sum","target":10},{"indices":[[2,0]],"type":"sum","target":0},{"indices":[[3,4]],"type":"sum","target":1}]},{"id":113,"constructors":"Generated","difficulty":"medium","dominoes":[[1,2],[0,2],[2,5],[1,6],[4,4]],"regions":[{"indices":[[2,1],[3,1],[2,0],[1,1]],"type":"not_equal"},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[0,2],[0,1]],"type":"equals"},{"indices":[[4,1],[5,1]],"type":"sum","target":7},{"indices":[[3,2]],"type":"sum","target":2}]},{"id":114,"constructors":"Generated","difficulty":"medium","dominoes":[[0,6],[0,3],[3,4],[0,2],[2,4]],"regions":[{"indices":[[1,4],[2,4],[1,5]],"type":"sum","target":10},{"indices":[[1,0],[0,0],[1,1],[0,1]],"type":"sum","target":8},{"indices":[[2,3],[2,2]],"type":"equals"},{"indices":[[2,1]],"type":"sum","target":0}]},{"id":115,"constructors":"Generated","difficulty":"medium","dominoes":[[0,6],[1,1],[0,5],[4,4],[6,6]],"regions":[{"indices":[[4,0],[3,0],[4,1],[2,0]],"type":"sum","target":17},{"indices":[[0,2],[1,2],[0,1],[1,1]],"type":"sum","target":11},{"indices":[[1,3]],"type":"sum","target":4},{"indices":[[2,1]],"type":"sum","target":1}]},{"id":116,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[0,2],[4,5],[1,2],[0,0]],"regions":[{"indices":[[0,2],[1,2],[0,1]],"type":"not_equal"},{"indices":[[1,4],[2,4],[1,3],[2,3]],"type":"sum","target":3},{"indices":[[1,1],[1,0]],"type":"sum","target":4},{"indices":[[2,2]],"type":"sum","target":5}]},{"id":117,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[2,4],[3,3],[2,2],[0,5],[1,6]],"regions":[{"indices":[[1,5],[1,4],[1,6],[1,3]],"type":"not_equal"},{"indices":[[1,2],[1,1],[0,2]],"type":"sum","target":6},{"indices":[[2,3],[3,3]],"type":"equals"},{"indices":[[2,2]],"type":"sum","target":2},{"indices":[[0,3]],"type":"sum","target":2},{"indices":[[1,0]],"type":"sum","target":4}]},{"id":118,"constructors":"Generated","difficulty":"medium","dominoes":[[5,5],[0,6],[6,6],[1,2],[2,2],[2,6],[0,5]],"regions":[{"indices":[[1,1],[1,0],[0,1],[2,1]],"type":"not_equal"},{"indices":[[3,1],[3,2]],"type":"equals"},{"indices":[[2,0]],"type":"sum","target":2},{"indices":[[4,1]],"type":"sum","target":6},{"indices":[[5,1],[6,1]],"type":"sum","target":3},{"indices":[[0,2]],"type":"empty"},{"indices":[[2,2]],"type":"empty"},{"indices":[[6,0]],"type":"empty"},{"indices":[[7,0]],"type":"empty"}]},{"id":119,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[3,3],[1,2],[5,5],[4,5]],"regions":[{"indices":[[2,1],[2,0],[1,1],[2,2]],"type":"sum","target":6},{"indices":[[0,2],[1,2],[0,3]],"type":"not_equal"},{"indices":[[1,4],[1,3]],"type":"sum","target":10},{"indices":[[1,0]],"type":"sum","target":3}]},{"id":120,"constructors":"Generated","difficulty":"medium","dominoes":[[3,4],[1,3],[0,4],[5,6],[2,3],[3,6],[3,3]],"regions":[{"indices":[[1,1],[1,2],[1,0]],"type":"not_equal"},{"indices":[[0,3],[0,4]],"type":"equals"},{"indices":[[2,0],[2,1],[3,0]],"type":"sum","target":9},{"indices":[[5,1]],"type":"greater","target":2},{"indices":[[4,1]],"type":"sum","target":3},{"indices":[[1,3]],"type":"empty"},{"indices":[[3,1]],"type":"empty"},{"indices":[[4,0]],"type":"empty"},{"indices":[[5,0]],"type":"empty"}]},{"id":121,"constructors":"Generated","difficulty":"medium","dominoes":[[4,5],[1,2],[0,3],[0,5],[1,3],[3,3]],"regions":[{"indices":[[2,0],[3,0],[2,1]],"type":"sum","target":2},{"indices":[[1,0],[1,1],[0,0],[0,1]],"type":"sum","target":12},{"indices":[[1,3],[1,2],[2,3]],"type":"sum","target":10},{"indices":[[4,0]],"type":"sum","target":5},{"indices":[[3,1]],"type":"sum","target":1}]},{"id":122,"constructors":"Generated","difficulty":"medium","dominoes":[[1,4],[1,1],[1,2],[0,2],[2,2],[5,6],[0,1]],"regions":[{"indices":[[3,4],[3,3],[4,4],[3,2]],"type":"sum","target":8},{"indices":[[2,2],[2,1],[1,2]],"type":"not_equal"},{"indices":[[3,1]],"type":"sum","target":0},{"indices":[[4,3]],"type":"sum","target":6},{"indices":[[0,0]],"type":"sum","target":1},{"indices":[[0,1]],"type":"empty"},{"indices":[[1,1]],"type":"empty"},{"indices":[[1,3]],"type":"empty"},{"indices":[[1,4]],"type":"empty"}]},{"id":123,"constructors":"Generated","difficulty":"medium","dominoes":[[0,3],[3,4],[1,3],[2,3],[1,1],[5,5],[2,4]],"regions":[{"indices":[[1,3],[1,2],[0,3],[2,3]],"type":"not_equal"},{"indices":[[2,1],[2,2]],"type":"sum","target":4},{"indices":[[4,1],[4,0]],"type":"sum","target":3},{"indices":[[3,0],[2,0]],"type":"sum","target":4},{"indices":[[4,2]],"type":"sum","target":1},{"indices":[[0,2]],"type":"empty"},{"indices":[[1,0]],"type":"empty"},{"indices":[[1,1]],"type":"empty"}]},{"id":125,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[2,5],[4,6],[1,3],[3,4],[2,3],[0,4]],"regions":[{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":10},{"indices":[[4,0],[3,0]],"type":"not_equal"},{"indices":[[1,3],[0,3]],"type":"sum","target":8},{"indices":[[0,2]],"type":"sum","target":5},{"indices":[[4,2],[4,1]],"type":"sum","target":4},{"indices":[[0,0]],"type":"empty"},{"indices":[[0,1]],"type":"empty"},{"indices":[[1,4]],"type":"empty"},{"indices":[[5,0]],"type":"empty"}]},{"id":126,"constructors":"Generated","difficulty":"medium","dominoes":[[4,5],[5,6],[0,2],[4,6],[5,5],[3,6]],"regions":[{"indices":[[0,2],[1,2],[0,3],[2,2]],"type":"sum","target":12},{"indices":[[3,1],[2,1],[3,2]],"type":"not_equal"},{"indices":[[2,0],[1,0],[1,1]],"type":"greater","target":9},{"indices":[[0,4],[1,4]],"type":"sum","target":9}]},{"id":127,"constructors":"Generated","difficulty":"medium","dominoes":[[1,3],[0,4],[3,5],[6,6],[0,6],[3,4]],"regions":[{"indices":[[2,0],[3,0],[1,0],[2,1]],"type":"not_equal"},{"indices":[[0,0],[0,1]],"type":"equals"},{"indices":[[5,1],[4,1]],"type":"sum","target":12},{"indices":[[0,2]],"type":"less","target":5},{"indices":[[4,3],[4,2]],"type":"sum","target":6},{"indices":[[3,1]],"type":"empty"}]},{"id":128,"constructors":"Generated","difficulty":"medium","dominoes":[[1,3],[6,6],[0,6],[0,4],[2,4],[2,2]],"regions":[{"indices":[[2,0],[2,1],[1,0],[1,1]],"type":"sum","target":13},{"indices":[[3,2],[3,3],[4,2]],"type":"not_equal"},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[0,0]],"type":"sum","target":2},{"indices":[[3,1]],"type":"empty"},{"indices":[[5,2]],"type":"empty"}]},{"id":129,"constructors":"Generated","difficulty":"medium","dominoes":[[0,5],[1,2],[4,6],[0,4],[2,3],[4,5]],"regions":[{"indices":[[1,0],[1,1],[2,0]],"type":"not_equal"},{"indices":[[1,4],[1,5],[1,3]],"type":"sum","target":11},{"indices":[[1,6]],"type":"sum","target":4},{"indices":[[1,2]],"type":"sum","target":6},{"indices":[[0,1]],"type":"greater","target":4},{"indices":[[2,1]],"type":"empty"},{"indices":[[2,4]],"type":"empty"},{"indices":[[3,1]],"type":"empty"}]},{"id":131,"constructors":"Generated","difficulty":"medium","dominoes":[[4,5],[3,3],[1,6],[1,3],[0,1],[1,4],[0,5]],"regions":[{"indices":[[3,0],[4,0],[2,0]],"type":"not_equal"},{"indices":[[3,2],[3,1],[3,3]],"type":"sum","target":2},{"indices":[[0,0],[1,0]],"type":"sum","target":4},{"indices":[[4,1]],"type":"sum","target":1},{"indices":[[2,3],[2,4]],"type":"less","target":7},{"indices":[[0,1]],"type":"empty"},{"indices":[[1,1]],"type":"empty"},{"indices":[[2,1]],"type":"empty"}]},{"id":132,"constructors":"Generated","difficulty":"medium","dominoes":[[2,5],[0,5],[3,3],[1,4],[1,5],[5,6]],"regions":[{"indices":[[0,3],[1,3],[0,2],[1,2]],"type":"sum","target":11},{"indices":[[0,1],[0,0],[1,1],[1,0]],"type":"sum","target":13},{"indices":[[2,1],[2,0]],"type":"less","target":7},{"indices":[[1,4],[2,4]],"type":"not_equal"}]},{"id":133,"constructors":"Generated","difficulty":"medium","dominoes":[[4,5],[1,6],[3,4],[2,3],[4,4]],"regions":[{"indices":[[1,1],[1,2],[1,0]],"type":"sum","target":9},{"indices":[[0,0],[0,1],[0,2]],"type":"sum","target":12},{"indices":[[2,3],[1,3]],"type":"equals"},{"indices":[[2,0],[3,0]],"type":"sum","target":7}]},{"id":134,"constructors":"Generated","difficulty":"medium","dominoes":[[4,6],[3,4],[2,3],[4,5],[4,4],[1,5]],"regions":[{"indices":[[3,1],[3,2],[3,0]],"type":"sum","target":12},{"indices":[[1,3],[2,3]],"type":"sum","target":10},{"indices":[[3,3]],"type":"less","target":5},{"indices":[[2,2],[2,1]],"type":"not_equal"},{"indices":[[0,3]],"type":"sum","target":4},{"indices":[[1,2]],"type":"empty"},{"indices":[[2,0]],"type":"empty"},{"indices":[[4,2]],"type":"empty"}]},{"id":135,"constructors":"Generated","difficulty":"medium","dominoes":[[6,6],[2,4],[0,3],[1,2],[3,6],[0,5]],"regions":[{"indices":[[0,2],[1,2],[0,3],[2,2]],"type":"sum","target":11},{"indices":[[1,0],[1,1],[2,0]],"type":"not_equal"},{"indices":[[3,5],[3,4],[4,5]],"type":"sum","target":8},{"indices":[[2,4],[2,3]],"type":"sum","target":10}]},{"id":136,"constructors":"Generated","difficulty":"medium","dominoes":[[0,0],[3,5],[6,6],[3,4],[1,3]],"regions":[{"indices":[[1,4],[0,4],[1,3]],"type":"not_equal"},{"indices":[[1,1],[2,1],[0,1]],"type":"sum","target":7},{"indices":[[0,3],[0,2]],"type":"sum","target":11},{"indices":[[3,1]],"type":"sum","target":3},{"indices":[[1,0]],"type":"sum","target":0}]},{"id":137,"constructors":"Generated","difficulty":"medium","dominoes":[[3,6],[0,0],[1,3],[0,5],[1,2],[1,4]],"regions":[{"indices":[[0,1],[1,1],[0,0]],"type":"sum","target":9},{"indices":[[3,1],[2,1],[4,1],[2,2]],"type":"not_equal"},{"indices":[[0,2],[1,2],[1,3]],"type":"sum","target":5},{"indices":[[2,3]],"type":"sum","target":1},{"indices":[[1,0]],"type":"sum","target":1}]},{"id":138,"constructors":"Generated","difficulty":"medium","dominoes":[[2,3],[0,1],[1,1],[4,5],[1,2],[2,6]],"regions":[{"indices":[[3,1],[3,0],[2,1],[4,0]],"type":"sum","target":10},{"indices":[[0,4],[1,4],[0,3]],"type":"not_equal"},{"indices":[[0,1],[1,1]],"type":"sum","target":5},{"indices":[[1,5]],"type":"sum","target":2},{"indices":[[1,2],[1,3]],"type":"equals"}]},{"id":139,"constructors":"Generated","difficulty":"medium","dominoes":[[2,4],[0,0],[0,6],[3,6],[1,5],[4,6]],"regions":[{"indices":[[0,4],[0,3],[1,4],[1,3]],"type":"not_equal"},{"indices":[[0,2],[1,2],[1,1],[2,1]],"type":"sum","target":17},{"indices":[[2,3],[3,3]],"type":"sum","target":0},{"indices":[[2,0],[3,0]],"type":"sum","target":10}]},{"id":140,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[0,6],[4,5],[2,2],[2,4],[3,3]],"regions":[{"indices":[[1,0],[1,1],[2,0]],"type":"not_equal"},{"indices":[[2,3],[3,3],[2,2]],"type":"sum","target":8},{"indices":[[0,2],[0,1],[1,2]],"type":"sum","target":10},{"indices":[[2,4]],"type":"sum","target":4},{"indices":[[2,1]],"type":"sum","target":6},{"indices":[[4,3]],"type":"sum","target":3}]},{"id":141,"constructors":"Generated","difficulty":"medium","dominoes":[[1,3],[3,3],[2,3],[3,5],[4,4],[0,5]],"regions":[{"indices":[[3,2],[3,3],[2,2]],"type":"not_equal"},{"indices":[[1,1],[1,0]],"type":"equals"},{"indices":[[3,5],[3,4]],"type":"sum","target":5},{"indices":[[4,3]],"type":"sum","target":4},{"indices":[[0,0],[0,1]],"type":"sum","target":5},{"indices":[[1,2]],"type":"empty"},{"indices":[[2,0]],"type":"empty"}]},{"id":142,"constructors":"Generated","difficulty":"medium","dominoes":[[1,4],[3,6],[0,3],[3,4],[0,4],[2,3],[0,5]],"regions":[{"indices":[[1,2],[1,3],[1,1]],"type":"sum","target":11},{"indices":[[2,0],[2,1],[1,0]],"type":"not_equal"},{"indices":[[6,2],[5,2]],"type":"sum","target":5},{"indices":[[3,1],[3,2]],"type":"sum","target":3},{"indices":[[0,2]],"type":"sum","target":1},{"indices":[[2,3]],"type":"empty"},{"indices":[[4,2]],"type":"empty"},{"indices":[[4,3]],"type":"empty"}]},{"id":143,"constructors":"Generated","difficulty":"medium","dominoes":[[5,5],[3,6],[1,4],[1,6],[4,6]],"regions":[{"indices":[[2,0],[2,1],[1,0],[1,1]],"type":"not_equal"},{"indices":[[4,2],[3,2]],"type":"sum","target":7},{"indices":[[5,1],[4,1]],"type":"sum","target":10},{"indices":[[2,2]],"type":"sum","target":1},{"indices":[[0,1]],"type":"sum","target":5}]},{"id":145,"constructors":"Generated","difficulty":"medium","dominoes":[[2,5],[1,4],[4,4],[0,0],[1,1]],"regions":[{"indices":[[3,1],[2,1],[4,1],[3,0]],"type":"sum","target":5},{"indices":[[4,0],[5,0]],"type":"sum","target":5},{"indices":[[6,0]],"type":"sum","target":1},{"indices":[[0,0],[1,0]],"type":"not_equal"},{"indices":[[2,0]],"type":"less","target":5}]},{"id":146,"constructors":"Generated","difficulty":"medium","dominoes":[[6,6],[0,0],[5,5],[0,1],[1,4],[1,3],[3,3]],"regions":[{"indices":[[0,3],[0,4],[0,2],[0,5]],"type":"less","target":13},{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":17},{"indices":[[3,3],[2,3]],"type":"sum","target":4},{"indices":[[0,0],[0,1]],"type":"equals"},{"indices":[[2,1],[2,2]],"type":"sum","target":6},{"indices":[[1,2]],"type":"empty"}]},{"id":147,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[0,4],[1,5],[0,3],[1,6],[1,1]],"regions":[{"indices":[[2,5],[2,4],[3,5]],"type":"sum","target":10},{"indices":[[1,3],[2,3],[0,3]],"type":"sum","target":5},{"indices":[[1,0],[2,0]],"type":"sum","target":2},{"indices":[[0,1],[0,2],[1,1]],"type":"not_equal"},{"indices":[[1,4]],"type":"sum","target":1}]},{"id":148,"constructors":"Generated","difficulty":"medium","dominoes":[[1,2],[2,5],[5,6],[4,6],[1,6],[3,5],[4,5]],"regions":[{"indices":[[1,4],[0,4],[1,3]],"type":"greater","target":10},{"indices":[[4,0],[3,0],[4,1]],"type":"not_equal"},{"indices":[[2,0],[2,1],[3,1]],"type":"sum","target":13},{"indices":[[0,2],[1,2]],"type":"sum","target":10},{"indices":[[0,5]],"type":"sum","target":3},{"indices":[[0,3]],"type":"empty"},{"indices":[[1,1]],"type":"empty"}]},{"id":149,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[2,4],[5,5],[1,5],[4,5]],"regions":[{"indices":[[3,1],[3,0],[2,1]],"type":"equals"},{"indices":[[1,0],[1,1]],"type":"not_equal"},{"indices":[[0,0],[0,1]],"type":"sum","target":6},{"indices":[[1,2]],"type":"sum","target":4},{"indices":[[4,0]],"type":"sum","target":1},{"indices":[[2,0]],"type":"empty"}]},{"id":150,"constructors":"Generated","difficulty":"medium","dominoes":[[5,5],[0,1],[4,5],[1,2],[2,3],[2,5],[6,6]],"regions":[{"indices":[[3,1],[3,2],[2,1]],"type":"sum","target":16},{"indices":[[1,0],[2,0]],"type":"not_equal"},{"indices":[[0,0],[0,1],[1,1]],"type":"sum","target":9},{"indices":[[2,2],[1,2]],"type":"equals"},{"indices":[[4,2],[4,1]],"type":"sum","target":8},{"indices":[[1,3]],"type":"empty"},{"indices":[[2,3]],"type":"empty"}]},{"id":151,"constructors":"Generated","difficulty":"medium","dominoes":[[0,2],[2,4],[1,5],[0,0],[4,4],[1,2],[3,5]],"regions":[{"indices":[[3,3],[2,3],[4,3],[2,2]],"type":"sum","target":8},{"indices":[[0,1],[0,0],[1,1]],"type":"less","target":9},{"indices":[[1,2]],"type":"sum","target":2},{"indices":[[1,4],[1,5],[2,4]],"type":"not_equal"},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[4,2]],"type":"empty"},{"indices":[[5,2]],"type":"empty"}]},{"id":152,"constructors":"Generated","difficulty":"medium","dominoes":[[0,6],[2,4],[4,6],[2,6],[3,4]],"regions":[{"indices":[[1,1],[0,1],[1,2],[2,1]],"type":"sum","target":16},{"indices":[[2,2],[3,2],[3,3]],"type":"sum","target":13},{"indices":[[2,0],[3,0]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":2}]},{"id":153,"constructors":"Generated","difficulty":"medium","dominoes":[[0,6],[2,3],[0,2],[4,5],[1,2]],"regions":[{"indices":[[3,1],[4,1],[2,1],[3,0]],"type":"sum","target":6},{"indices":[[1,0],[1,1]],"type":"not_equal"},{"indices":[[4,0]],"type":"sum","target":2},{"indices":[[2,0]],"type":"sum","target":2},{"indices":[[0,1]],"type":"less","target":5},{"indices":[[0,0]],"type":"empty"}]},{"id":154,"constructors":"Generated","difficulty":"medium","dominoes":[[1,5],[0,3],[4,6],[0,1],[5,5],[4,4]],"regions":[{"indices":[[3,1],[3,0],[2,1]],"type":"not_equal"},{"indices":[[0,2],[1,2]],"type":"sum","target":0},{"indices":[[2,2]],"type":"greater","target":2},{"indices":[[1,4]],"type":"sum","target":5},{"indices":[[4,0]],"type":"sum","target":4},{"indices":[[0,3]],"type":"empty"},{"indices":[[1,0]],"type":"empty"},{"indices":[[1,1]],"type":"empty"},{"indices":[[1,3]],"type":"empty"}]},{"id":155,"constructors":"Generated","difficulty":"medium","dominoes":[[0,3],[5,6],[0,1],[0,6],[3,3]],"regions":[{"indices":[[0,0],[1,0],[0,1],[1,1]],"type":"not_equal"},{"indices":[[2,0],[3,0],[2,1]],"type":"sum","target":5},{"indices":[[4,1],[4,0]],"type":"greater","target":5},{"indices":[[3,1]],"type":"sum","target":3}]},{"id":156,"constructors":"Generated","difficulty":"medium","dominoes":[[0,0],[6,6],[4,5],[0,3],[1,3]],"regions":[{"indices":[[1,0],[2,0],[1,1]],"type":"sum","target":12},{"indices":[[1,3],[1,4],[1,2],[1,5]],"type":"sum","target":7},{"indices":[[3,0],[3,1]],"type":"sum","target":9},{"indices":[[0,1]],"type":"sum","target":0}]},{"id":157,"constructors":"Generated","difficulty":"medium","dominoes":[[2,4],[4,4],[2,2],[3,6],[0,1],[2,3]],"regions":[{"indices":[[2,3],[2,2],[1,3]],"type":"less","target":10},{"indices":[[3,0],[3,1]],"type":"not_equal"},{"indices":[[1,1],[1,2],[2,1]],"type":"sum","target":8},{"indices":[[3,2]],"type":"sum","target":3},{"indices":[[2,0]],"type":"sum","target":2},{"indices":[[0,1]],"type":"empty"},{"indices":[[3,3]],"type":"empty"}]},{"id":158,"constructors":"Generated","difficulty":"medium","dominoes":[[2,4],[3,5],[2,6],[1,3],[4,4]],"regions":[{"indices":[[2,2],[1,2],[2,1]],"type":"not_equal"},{"indices":[[1,0],[1,1],[2,0],[0,1]],"type":"greater","target":13},{"indices":[[1,4],[1,3]],"type":"equals"},{"indices":[[0,2]],"type":"sum","target":2}]},{"id":159,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[2,6],[3,5],[3,6],[0,1]],"regions":[{"indices":[[1,1],[1,0],[1,2]],"type":"sum","target":12},{"indices":[[0,2],[0,1],[0,3]],"type":"sum","target":9},{"indices":[[3,1],[3,0],[2,0]],"type":"not_equal"},{"indices":[[2,2]],"type":"sum","target":2}]},{"id":161,"constructors":"Generated","difficulty":"medium","dominoes":[[0,3],[1,6],[0,2],[5,6],[3,6],[4,4]],"regions":[{"indices":[[0,4],[1,4],[0,3],[0,5]],"type":"not_equal"},{"indices":[[1,1],[1,0],[0,1]],"type":"sum","target":15},{"indices":[[0,6],[1,6]],"type":"sum","target":9},{"indices":[[0,2]],"type":"sum","target":3},{"indices":[[2,0]],"type":"sum","target":4},{"indices":[[2,4]],"type":"empty"}]},{"id":165,"constructors":"Generated","difficulty":"medium","dominoes":[[0,6],[0,5],[2,4],[1,5],[0,3],[3,4]],"regions":[{"indices":[[3,1],[4,1],[2,1],[4,2]],"type":"not_equal"},{"indices":[[1,0],[1,1],[2,0],[0,1]],"type":"sum","target":8},{"indices":[[0,2],[1,2]],"type":"greater","target":5},{"indices":[[4,3],[4,4]],"type":"sum","target":6}]},{"id":166,"constructors":"Generated","difficulty":"medium","dominoes":[[5,5],[1,1],[1,6],[6,6],[0,6]],"regions":[{"indices":[[1,1],[0,1],[1,2],[1,0]],"type":"greater","target":11},{"indices":[[1,5],[1,6],[1,4]],"type":"equals"},{"indices":[[1,3]],"type":"sum","target":1},{"indices":[[2,6]],"type":"sum","target":0},{"indices":[[2,0]],"type":"sum","target":1}]},{"id":167,"constructors":"Generated","difficulty":"medium","dominoes":[[0,3],[1,6],[2,4],[0,2],[2,6]],"regions":[{"indices":[[2,1],[3,1],[2,0]],"type":"not_equal"},{"indices":[[4,0],[5,0]],"type":"sum","target":8},{"indices":[[0,1],[1,1]],"type":"sum","target":3},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[2,2]],"type":"sum","target":1},{"indices":[[4,1]],"type":"empty"}]},{"id":168,"constructors":"Generated","difficulty":"medium","dominoes":[[1,2],[0,5],[1,6],[5,5],[3,5]],"regions":[{"indices":[[1,2],[0,2],[2,2]],"type":"not_equal"},{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":7},{"indices":[[0,4],[0,3]],"type":"sum","target":8},{"indices":[[3,3],[2,3]],"type":"equals"}]},{"id":170,"constructors":"Generated","difficulty":"medium","dominoes":[[3,4],[6,6],[4,5],[1,3],[0,2],[2,3],[0,3]],"regions":[{"indices":[[3,1],[3,2],[2,1],[4,1]],"type":"sum","target":12},{"indices":[[2,3],[2,2],[1,3],[3,3]],"type":"greater","target":11},{"indices":[[0,4],[1,4],[0,5]],"type":"sum","target":5},{"indices":[[5,3],[4,3]],"type":"sum","target":4},{"indices":[[2,0]],"type":"sum","target":4}]},{"id":171,"constructors":"Generated","difficulty":"medium","dominoes":[[2,5],[0,2],[1,3],[0,3],[2,3],[4,6]],"regions":[{"indices":[[2,2],[2,3],[1,2],[3,2]],"type":"not_equal"},{"indices":[[0,3],[1,3]],"type":"sum","target":1},{"indices":[[1,4]],"type":"greater","target":2},{"indices":[[3,3]],"type":"sum","target":2},{"indices":[[0,2],[0,1]],"type":"sum","target":5},{"indices":[[0,0]],"type":"empty"},{"indices":[[1,1]],"type":"empty"}]},{"id":173,"constructors":"Generated","difficulty":"medium","dominoes":[[3,6],[2,2],[0,1],[3,3],[1,1]],"regions":[{"indices":[[0,2],[0,3],[0,1],[1,2]],"type":"not_equal"},{"indices":[[1,0],[2,0]],"type":"sum","target":2},{"indices":[[1,4],[1,3],[2,4]],"type":"sum","target":7},{"indices":[[1,1]],"type":"sum","target":2}]},{"id":174,"constructors":"Generated","difficulty":"medium","dominoes":[[5,6],[1,4],[2,2],[1,5],[2,6],[1,6]],"regions":[{"indices":[[3,3],[3,2],[2,3]],"type":"sum","target":9},{"indices":[[0,1],[1,1],[0,0]],"type":"sum","target":12},{"indices":[[2,2],[2,1],[2,0]],"type":"sum","target":9},{"indices":[[4,3]],"type":"sum","target":6},{"indices":[[2,4]],"type":"sum","target":1},{"indices":[[1,0]],"type":"sum","target":4}]},{"id":175,"constructors":"Generated","difficulty":"medium","dominoes":[[3,4],[1,5],[0,5],[2,5],[4,4],[0,0]],"regions":[{"indices":[[1,1],[1,2],[1,0],[0,1]],"type":"not_equal"},{"indices":[[1,3],[2,3],[0,3]],"type":"sum","target":11},{"indices":[[0,2]],"type":"sum","target":1},{"indices":[[2,0]],"type":"sum","target":5},{"indices":[[2,4]],"type":"sum","target":0},{"indices":[[2,2]],"type":"empty"},{"indices":[[2,5]],"type":"empty"}]},{"id":176,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[5,6],[1,2],[3,6],[0,6],[4,5],[2,4]],"regions":[{"indices":[[0,1],[0,2],[1,1],[0,3]],"type":"not_equal"},{"indices":[[2,2],[2,3],[1,2]],"type":"sum","target":15},{"indices":[[2,0],[2,1],[1,0]],"type":"sum","target":8},{"indices":[[1,3],[1,4]],"type":"sum","target":8},{"indices":[[3,3]],"type":"less","target":5},{"indices":[[0,4]],"type":"sum","target":3}]},{"id":177,"constructors":"Generated","difficulty":"medium","dominoes":[[5,5],[1,6],[0,1],[2,3],[0,4]],"regions":[{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":6},{"indices":[[3,3],[3,2],[3,4]],"type":"sum","target":6},{"indices":[[0,2],[1,2]],"type":"not_equal"},{"indices":[[0,1]],"type":"sum","target":1},{"indices":[[2,2]],"type":"sum","target":3}]},{"id":178,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[3,4],[0,1],[3,5],[0,2],[1,1]],"regions":[{"indices":[[1,3],[1,2],[1,4],[2,2]],"type":"not_equal"},{"indices":[[3,0],[3,1],[2,0]],"type":"sum","target":5},{"indices":[[0,5],[0,4]],"type":"sum","target":1},{"indices":[[3,2],[3,3]],"type":"equals"},{"indices":[[2,1]],"type":"greater","target":4}]},{"id":180,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[1,2],[2,2],[0,5],[3,3],[1,3],[0,6]],"regions":[{"indices":[[1,3],[1,4],[1,2]],"type":"sum","target":8},{"indices":[[1,1],[2,1],[1,0],[0,1]],"type":"not_equal"},{"indices":[[0,3],[0,4]],"type":"less","target":7},{"indices":[[0,0]],"type":"sum","target":3},{"indices":[[2,3],[2,4]],"type":"sum","target":5},{"indices":[[0,2]],"type":"sum","target":1},{"indices":[[3,1]],"type":"empty"}]},{"id":181,"constructors":"Generated","difficulty":"medium","dominoes":[[5,6],[4,4],[0,0],[3,4],[4,5]],"regions":[{"indices":[[2,1],[3,1],[1,1],[2,0]],"type":"greater","target":12},{"indices":[[4,1],[4,2],[3,2]],"type":"sum","target":13},{"indices":[[0,2],[0,3]],"type":"equals"},{"indices":[[1,2]],"type":"sum","target":4}]},{"id":182,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[0,4],[2,6],[3,3],[1,1],[4,5],[0,6]],"regions":[{"indices":[[2,0],[2,1],[3,0],[1,1]],"type":"sum","target":17},{"indices":[[2,4],[2,3],[2,5]],"type":"not_equal"},{"indices":[[1,3],[1,2],[0,3]],"type":"sum","target":5},{"indices":[[0,4]],"type":"sum","target":4},{"indices":[[0,2],[0,1]],"type":"equals"},{"indices":[[3,1]],"type":"sum","target":4}]},{"id":184,"constructors":"Generated","difficulty":"medium","dominoes":[[2,5],[5,5],[3,6],[1,6],[1,3]],"regions":[{"indices":[[3,1],[3,2],[3,0]],"type":"sum","target":14},{"indices":[[1,3],[0,3],[1,2]],"type":"sum","target":8},{"indices":[[0,2]],"type":"greater","target":2},{"indices":[[2,2],[2,1]],"type":"not_equal"},{"indices":[[4,0]],"type":"sum","target":1}]},{"id":185,"constructors":"Generated","difficulty":"medium","dominoes":[[0,2],[3,6],[1,3],[3,3],[0,5],[4,5],[2,4]],"regions":[{"indices":[[2,1],[2,2],[1,1]],"type":"sum","target":6},{"indices":[[1,4],[1,3]],"type":"sum","target":11},{"indices":[[2,3],[2,4]],"type":"not_equal"},{"indices":[[1,2]],"type":"sum","target":3},{"indices":[[3,0]],"type":"less","target":5},{"indices":[[0,1]],"type":"empty"},{"indices":[[3,1]],"type":"empty"},{"indices":[[4,0]],"type":"empty"},{"indices":[[4,1]],"type":"empty"},{"indices":[[5,1]],"type":"empty"}]},{"id":187,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[1,1],[1,2],[3,6],[0,6],[3,4],[2,6]],"regions":[{"indices":[[1,0],[1,1],[2,0],[2,1]],"type":"sum","target":15},{"indices":[[1,4],[2,4],[1,3]],"type":"less","target":10},{"indices":[[0,3],[0,4]],"type":"not_equal"},{"indices":[[3,0],[3,1]],"type":"sum","target":7},{"indices":[[3,4]],"type":"sum","target":6},{"indices":[[1,2],[2,2]],"type":"sum","target":3}]},{"id":188,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[3,6],[0,6],[2,4],[2,3],[5,6]],"regions":[{"indices":[[0,1],[1,1],[0,2]],"type":"not_equal"},{"indices":[[1,2],[2,2],[2,1],[2,3]],"type":"sum","target":13},{"indices":[[0,4],[0,3]],"type":"sum","target":11},{"indices":[[2,0],[1,0]],"type":"sum","target":5},{"indices":[[3,1]],"type":"sum","target":6}]},{"id":189,"constructors":"Generated","difficulty":"medium","dominoes":[[3,4],[0,2],[0,3],[1,5],[4,4],[2,3]],"regions":[{"indices":[[2,1],[3,1],[1,1]],"type":"sum","target":9},{"indices":[[2,2],[1,2]],"type":"equals"},{"indices":[[4,1],[5,1]],"type":"sum","target":5},{"indices":[[1,3],[1,4]],"type":"not_equal"},{"indices":[[0,2],[0,1]],"type":"sum","target":8},{"indices":[[3,0]],"type":"empty"}]},{"id":190,"constructors":"Generated","difficulty":"medium","dominoes":[[0,5],[2,6],[1,5],[1,6],[4,4],[0,6]],"regions":[{"indices":[[1,1],[1,2],[1,0],[0,1]],"type":"sum","target":16},{"indices":[[5,4],[4,4],[6,4]],"type":"sum","target":10},{"indices":[[2,2],[3,2],[4,2]],"type":"sum","target":8},{"indices":[[2,0]],"type":"sum","target":2},{"indices":[[4,3]],"type":"sum","target":4}]},{"id":191,"constructors":"Generated","difficulty":"medium","dominoes":[[3,4],[4,6],[4,5],[2,6],[3,5]],"regions":[{"indices":[[0,0],[1,0],[0,1],[1,1]],"type":"sum","target":17},{"indices":[[3,1],[4,1],[2,1]],"type":"not_equal"},{"indices":[[1,2]],"type":"greater","target":2},{"indices":[[4,2]],"type":"sum","target":5},{"indices":[[2,0]],"type":"sum","target":3}]},{"id":192,"constructors":"Generated","difficulty":"medium","dominoes":[[2,3],[1,3],[4,6],[2,5],[0,0]],"regions":[{"indices":[[3,0],[2,0],[4,0],[2,1]],"type":"sum","target":3},{"indices":[[0,2],[0,3],[0,1]],"type":"not_equal"},{"indices":[[1,0],[1,1]],"type":"sum","target":6},{"indices":[[1,3]],"type":"sum","target":2}]},{"id":193,"constructors":"Generated","difficulty":"medium","dominoes":[[2,3],[1,5],[0,4],[2,6],[1,4],[4,5],[1,3]],"regions":[{"indices":[[1,3],[1,2],[1,4]],"type":"sum","target":9},{"indices":[[2,4],[2,3],[2,2]],"type":"greater","target":8},{"indices":[[3,3],[4,3]],"type":"sum","target":3},{"indices":[[3,0],[3,1],[2,0]],"type":"not_equal"},{"indices":[[0,3]],"type":"sum","target":3},{"indices":[[5,3]],"type":"sum","target":1},{"indices":[[2,1]],"type":"empty"}]},{"id":195,"constructors":"Generated","difficulty":"medium","dominoes":[[5,6],[0,3],[1,1],[4,6],[1,3]],"regions":[{"indices":[[2,2],[2,1],[3,2],[1,1]],"type":"sum","target":14},{"indices":[[0,1],[0,0],[0,2]],"type":"not_equal"},{"indices":[[4,2],[5,2]],"type":"equals"},{"indices":[[1,0]],"type":"sum","target":1}]},{"id":197,"constructors":"Generated","difficulty":"medium","dominoes":[[0,2],[6,6],[5,5],[5,6],[3,3],[4,6],[2,5]],"regions":[{"indices":[[0,1],[1,1],[0,0]],"type":"not_equal"},{"indices":[[2,2],[1,2]],"type":"equals"},{"indices":[[0,3],[1,3]],"type":"sum","target":5},{"indices":[[4,2]],"type":"sum","target":6},{"indices":[[2,3],[2,4]],"type":"sum","target":9},{"indices":[[0,4]],"type":"empty"},{"indices":[[1,0]],"type":"empty"},{"indices":[[2,5]],"type":"empty"},{"indices":[[3,2]],"type":"empty"}]},{"id":199,"constructors":"Generated","difficulty":"medium","dominoes":[[0,0],[4,6],[2,5],[2,2],[6,6],[4,5]],"regions":[{"indices":[[1,3],[2,3],[0,3],[1,2]],"type":"sum","target":17},{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":9},{"indices":[[0,4]],"type":"sum","target":2},{"indices":[[3,4],[3,5]],"type":"equals"},{"indices":[[0,1]],"type":"sum","target":0},{"indices":[[2,4]],"type":"empty"}]},{"id":200,"constructors":"Generated","difficulty":"medium","dominoes":[[1,4],[5,6],[0,4],[1,2],[3,4]],"regions":[{"indices":[[0,0],[1,0],[0,1]],"type":"sum","target":15},{"indices":[[2,1],[2,0],[2,2]],"type":"not_equal"},{"indices":[[2,4],[2,3]],"type":"less","target":7},{"indices":[[3,4],[3,3]],"type":"sum","target":6}]},{"id":201,"constructors":"Generated","difficulty":"hard","dominoes":[[0,4],[2,4],[3,5],[0,1],[1,1],[0,0],[3,4],[4,4],[0,6],[3,6]],"regions":[{"indices":[[5,1],[4,1],[6,1]],"type":"sum","target":5},{"indices":[[2,5],[2,4],[2,6],[2,3]],"type":"not_equal"},{"indices":[[0,2],[1,2],[0,1]],"type":"sum","target":10},{"indices":[[3,1],[3,0]],"type":"sum","target":7},{"indices":[[3,2],[4,2]],"type":"sum","target":4},{"indices":[[2,2],[2,1],[1,1]],"type":"less","target":10},{"indices":[[3,6]],"type":"sum","target":3},{"indices":[[4,6]],"type":"sum","target":6},{"indices":[[4,0]],"type":"sum","target":3}]},{"id":202,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[3,6],[4,6],[1,4],[1,3],[3,5],[5,6],[5,5],[0,3]],"regions":[{"indices":[[1,0],[2,0],[1,1],[2,1]],"type":"not_equal"},{"indices":[[1,2],[2,2],[0,2]],"type":"sum","target":12},{"indices":[[3,2],[3,3],[4,3],[3,4]],"type":"sum","target":14},{"indices":[[4,6],[4,7]],"type":"greater","target":5},{"indices":[[5,3]],"type":"sum","target":0},{"indices":[[1,3]],"type":"sum","target":3},{"indices":[[0,1]],"type":"sum","target":6},{"indices":[[4,4],[4,5]],"type":"sum","target":4}]},{"id":203,"constructors":"Generated","difficulty":"hard","dominoes":[[0,3],[5,5],[3,5],[4,5],[1,1],[2,3],[0,4],[0,1]],"regions":[{"indices":[[0,0],[0,1],[1,0],[1,1]],"type":"sum","target":5},{"indices":[[2,4],[3,4],[2,3],[4,4]],"type":"sum","target":9},{"indices":[[4,0],[3,0],[5,0],[2,0]],"type":"sum","target":14},{"indices":[[2,1],[2,2]],"type":"sum","target":10},{"indices":[[1,2]],"type":"sum","target":1},{"indices":[[3,1]],"type":"sum","target":3}]},{"id":204,"constructors":"Generated","difficulty":"hard","dominoes":[[3,6],[3,3],[5,6],[0,3],[1,2],[3,5],[2,5],[0,6],[2,3]],"regions":[{"indices":[[3,1],[3,0],[2,1],[3,2]],"type":"not_equal"},{"indices":[[5,0],[4,0],[5,1]],"type":"sum","target":7},{"indices":[[1,1],[1,2],[0,2]],"type":"sum","target":15},{"indices":[[3,3],[4,3]],"type":"sum","target":10},{"indices":[[1,3],[1,4]],"type":"equals"},{"indices":[[3,4],[3,5]],"type":"not_equal"},{"indices":[[4,5]],"type":"sum","target":6},{"indices":[[4,4]],"type":"sum","target":2}]},{"id":205,"constructors":"Generated","difficulty":"hard","dominoes":[[4,6],[4,4],[1,5],[2,2],[3,3],[0,1],[5,5],[2,5],[4,5]],"regions":[{"indices":[[2,5],[2,4],[1,5],[3,4]],"type":"sum","target":13},{"indices":[[2,2],[2,1],[3,2]],"type":"sum","target":9},{"indices":[[0,0],[1,0],[0,1]],"type":"not_equal"},{"indices":[[1,2],[1,1]],"type":"sum","target":10},{"indices":[[3,3]],"type":"sum","target":2},{"indices":[[4,2]],"type":"sum","target":5},{"indices":[[0,5],[0,6]],"type":"sum","target":9},{"indices":[[2,0]],"type":"sum","target":1},{"indices":[[1,4]],"type":"sum","target":2}]},{"id":206,"constructors":"Generated","difficulty":"hard","dominoes":[[2,3],[4,6],[1,4],[0,3],[0,6],[1,5],[2,6],[4,4],[3,4]],"regions":[{"indices":[[3,0],[3,1],[4,0]],"type":"not_equal"},{"indices":[[3,5],[4,5],[3,4],[4,6]],"type":"sum","target":11},{"indices":[[1,4],[2,4]],"type":"sum","target":3},{"indices":[[2,0],[2,1],[2,2]],"type":"greater","target":8},{"indices":[[5,0]],"type":"sum","target":3},{"indices":[[3,2]],"type":"sum","target":6},{"indices":[[2,3],[1,3]],"type":"not_equal"},{"indices":[[0,5]],"type":"sum","target":1},{"indices":[[0,4]],"type":"empty"}]},{"id":208,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[3,3],[2,4],[2,2],[1,4],[4,5],[0,3],[0,1],[4,6]],"regions":[{"indices":[[3,4],[3,5],[2,4],[3,6]],"type":"sum","target":9},{"indices":[[0,2],[1,2],[0,1],[1,3]],"type":"not_equal"},{"indices":[[5,5],[4,5]],"type":"sum","target":9},{"indices":[[2,0],[1,0],[3,0]],"type":"sum","target":11},{"indices":[[2,3]],"type":"sum","target":2},{"indices":[[1,1]],"type":"sum","target":1},{"indices":[[5,6],[5,7]],"type":"not_equal"},{"indices":[[0,0]],"type":"sum","target":0}]},{"id":209,"constructors":"Generated","difficulty":"hard","dominoes":[[5,6],[3,4],[3,6],[0,5],[3,5],[3,3],[4,6],[2,6],[6,6],[4,4]],"regions":[{"indices":[[4,2],[5,2],[3,2]],"type":"not_equal"},{"indices":[[6,5],[6,4],[5,5]],"type":"equals"},{"indices":[[3,1],[4,1],[2,1]],"type":"not_equal"},{"indices":[[5,3],[5,4]],"type":"sum","target":7},{"indices":[[1,1],[1,2],[1,0]],"type":"sum","target":13},{"indices":[[4,4],[4,5]],"type":"sum","target":8},{"indices":[[0,2]],"type":"sum","target":5},{"indices":[[2,2]],"type":"sum","target":3},{"indices":[[2,0]],"type":"sum","target":4},{"indices":[[0,1]],"type":"greater","target":2}]},{"id":210,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[2,4],[1,6],[0,4],[1,5],[3,6],[2,5],[2,3],[1,4],[3,5]],"regions":[{"indices":[[1,4],[1,3],[2,4],[0,3]],"type":"sum","target":9},{"indices":[[2,1],[3,1],[2,0],[1,1]],"type":"sum","target":15},{"indices":[[3,2],[2,2],[4,2]],"type":"not_equal"},{"indices":[[0,2],[0,1]],"type":"sum","target":4},{"indices":[[4,1]],"type":"sum","target":3},{"indices":[[3,0]],"type":"sum","target":5},{"indices":[[3,4],[4,4]],"type":"sum","target":5},{"indices":[[4,5],[5,5]],"type":"not_equal"},{"indices":[[2,3]],"type":"sum","target":4}]},{"id":211,"constructors":"Generated","difficulty":"hard","dominoes":[[3,4],[1,3],[1,5],[2,6],[0,0],[4,6],[0,5],[5,5]],"regions":[{"indices":[[0,1],[1,1],[0,2],[1,0]],"type":"sum","target":9},{"indices":[[2,0],[2,1],[3,0],[2,2]],"type":"sum","target":10},{"indices":[[4,0],[5,0],[6,0]],"type":"sum","target":10},{"indices":[[1,3],[1,2]],"type":"not_equal"},{"indices":[[3,1],[3,2]],"type":"greater","target":5},{"indices":[[0,3]],"type":"less","target":5}]},{"id":212,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[6,6],[4,5],[0,6],[2,3],[3,6],[0,3],[1,4],[2,5]],"regions":[{"indices":[[2,3],[3,3],[1,3],[2,4]],"type":"sum","target":16},{"indices":[[1,4],[0,4],[0,3]],"type":"sum","target":11},{"indices":[[4,2],[3,2],[5,2],[3,1]],"type":"greater","target":11},{"indices":[[5,1],[6,1]],"type":"sum","target":5},{"indices":[[3,4],[4,4]],"type":"sum","target":3},{"indices":[[3,0],[4,0]],"type":"sum","target":6},{"indices":[[2,1]],"type":"sum","target":6}]},{"id":213,"constructors":"Generated","difficulty":"hard","dominoes":[[4,5],[1,1],[0,5],[1,6],[4,4],[0,1],[3,6],[2,4],[0,6]],"regions":[{"indices":[[1,5],[1,4],[0,5],[1,6]],"type":"not_equal"},{"indices":[[4,0],[5,0],[4,1],[4,2]],"type":"sum","target":14},{"indices":[[1,3],[1,2]],"type":"sum","target":1},{"indices":[[2,2],[3,2],[3,1]],"type":"sum","target":7},{"indices":[[4,3],[3,3]],"type":"sum","target":6},{"indices":[[1,1]],"type":"sum","target":5},{"indices":[[0,1]],"type":"sum","target":4},{"indices":[[0,4]],"type":"sum","target":6}]},{"id":214,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[1,4],[1,2],[2,5],[1,1],[0,4],[0,5],[1,6]],"regions":[{"indices":[[1,1],[1,2],[2,1]],"type":"sum","target":6},{"indices":[[2,2],[3,2],[4,2]],"type":"not_equal"},{"indices":[[4,3],[4,4]],"type":"equals"},{"indices":[[1,0],[2,0],[3,0]],"type":"sum","target":8},{"indices":[[6,3],[5,3]],"type":"sum","target":5},{"indices":[[0,2]],"type":"sum","target":6},{"indices":[[1,3]],"type":"sum","target":0},{"indices":[[0,1]],"type":"sum","target":1}]},{"id":215,"constructors":"Generated","difficulty":"hard","dominoes":[[0,6],[2,3],[3,3],[1,5],[5,6],[0,4],[2,6],[3,5]],"regions":[{"indices":[[3,5],[3,4],[4,5],[3,3]],"type":"sum","target":19},{"indices":[[3,1],[4,1],[3,0]],"type":"sum","target":10},{"indices":[[1,0],[2,0],[0,0],[1,1]],"type":"not_equal"},{"indices":[[2,2],[3,2],[2,1]],"type":"equals"},{"indices":[[4,0]],"type":"sum","target":6},{"indices":[[0,1]],"type":"sum","target":4}]},{"id":216,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[1,6],[0,3],[0,4],[2,3],[6,6],[4,6],[2,6],[0,5]],"regions":[{"indices":[[0,1],[1,1],[0,0]],"type":"sum","target":11},{"indices":[[1,3],[1,2],[2,3]],"type":"not_equal"},{"indices":[[2,1],[2,0],[2,2],[1,0]],"type":"less","target":13},{"indices":[[5,4],[4,4]],"type":"sum","target":2},{"indices":[[2,4],[3,4],[2,5]],"type":"sum","target":16},{"indices":[[4,5]],"type":"sum","target":6},{"indices":[[6,4]],"type":"sum","target":5},{"indices":[[3,3]],"type":"sum","target":6}]},{"id":217,"constructors":"Generated","difficulty":"hard","dominoes":[[1,4],[1,5],[0,3],[2,4],[2,2],[1,2],[2,6],[0,0],[6,6],[1,6]],"regions":[{"indices":[[3,1],[3,2],[4,1],[2,1]],"type":"sum","target":7},{"indices":[[2,2],[1,2],[1,3]],"type":"not_equal"},{"indices":[[2,5],[2,4],[1,5],[1,4]],"type":"sum","target":13},{"indices":[[1,0],[2,0]],"type":"sum","target":5},{"indices":[[1,1],[0,1]],"type":"sum","target":7},{"indices":[[5,1],[5,0],[4,0]],"type":"sum","target":12},{"indices":[[0,2]],"type":"sum","target":2},{"indices":[[3,4]],"type":"sum","target":1}]},{"id":218,"constructors":"Generated","difficulty":"hard","dominoes":[[1,4],[0,6],[1,3],[0,1],[3,4],[4,6],[1,5],[2,3],[2,2]],"regions":[{"indices":[[1,2],[2,2],[0,2]],"type":"sum","target":9},{"indices":[[3,5],[2,5],[3,4]],"type":"sum","target":5},{"indices":[[4,0],[3,0],[4,1]],"type":"sum","target":2},{"indices":[[3,2],[3,1]],"type":"equals"},{"indices":[[2,3],[2,4]],"type":"sum","target":8},{"indices":[[2,0],[1,0],[1,1]],"type":"not_equal"},{"indices":[[4,2]],"type":"sum","target":2},{"indices":[[0,3]],"type":"sum","target":6}]},{"id":219,"constructors":"Generated","difficulty":"hard","dominoes":[[2,2],[2,4],[1,4],[2,5],[0,0],[3,6],[2,3],[1,5],[4,6],[2,6]],"regions":[{"indices":[[4,3],[4,4],[5,3],[3,3]],"type":"not_equal"},{"indices":[[1,0],[2,0],[1,1],[2,1]],"type":"sum","target":8},{"indices":[[4,2],[5,2],[4,1],[3,2]],"type":"sum","target":15},{"indices":[[3,0],[3,1]],"type":"less","target":7},{"indices":[[5,1]],"type":"greater","target":2},{"indices":[[0,1],[0,2]],"type":"sum","target":7},{"indices":[[5,4]],"type":"sum","target":4},{"indices":[[2,2]],"type":"sum","target":0},{"indices":[[3,4]],"type":"sum","target":5}]},{"id":220,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[0,3],[0,0],[1,3],[3,6],[1,4],[3,5],[0,4]],"regions":[{"indices":[[2,0],[3,0],[1,0],[2,1]],"type":"not_equal"},{"indices":[[4,1],[3,1],[4,2],[5,2]],"type":"sum","target":10},{"indices":[[1,1],[0,1],[0,2]],"type":"sum","target":8},{"indices":[[7,2],[6,2],[8,2]],"type":"sum","target":8},{"indices":[[9,3],[9,2]],"type":"sum","target":4}]},{"id":221,"constructors":"Generated","difficulty":"hard","dominoes":[[2,3],[4,5],[0,1],[0,5],[3,5],[0,0],[0,3],[1,3],[1,1]],"regions":[{"indices":[[1,3],[0,3],[2,3]],"type":"not_equal"},{"indices":[[1,4],[2,4],[0,4]],"type":"sum","target":4},{"indices":[[1,2],[1,1],[2,2],[1,0]],"type":"sum","target":14},{"indices":[[5,6],[4,6]],"type":"sum","target":4},{"indices":[[3,4],[3,3],[3,5]],"type":"equals"},{"indices":[[4,3]],"type":"greater","target":2},{"indices":[[3,6]],"type":"sum","target":1},{"indices":[[5,7]],"type":"sum","target":1}]},{"id":222,"constructors":"Generated","difficulty":"hard","dominoes":[[1,6],[2,5],[2,3],[1,2],[0,1],[0,6],[2,6],[4,6],[0,0]],"regions":[{"indices":[[1,3],[2,3],[1,4],[2,2]],"type":"sum","target":10},{"indices":[[0,5],[1,5],[0,6],[1,6]],"type":"sum","target":6},{"indices":[[2,0],[3,0],[2,1],[3,1]],"type":"sum","target":8},{"indices":[[4,3],[4,2]],"type":"sum","target":6},{"indices":[[3,4],[2,4]],"type":"not_equal"},{"indices":[[5,3]],"type":"sum","target":6},{"indices":[[3,2]],"type":"sum","target":3}]},{"id":223,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[2,6],[3,3],[1,2],[4,6],[0,5],[2,3],[2,5]],"regions":[{"indices":[[0,2],[1,2],[0,1],[0,3]],"type":"not_equal"},{"indices":[[0,0],[1,0],[1,1],[2,0]],"type":"sum","target":12},{"indices":[[2,3],[2,2],[2,4],[2,1]],"type":"sum","target":15},{"indices":[[4,1],[4,2],[3,1]],"type":"sum","target":7},{"indices":[[4,3]],"type":"sum","target":2}]},{"id":224,"constructors":"Generated","difficulty":"hard","dominoes":[[3,4],[5,5],[2,4],[0,1],[1,5],[4,6],[6,6],[1,4],[4,4],[2,3]],"regions":[{"indices":[[1,2],[1,1],[1,3],[2,2]],"type":"not_equal"},{"indices":[[0,4],[0,3],[0,5]],"type":"sum","target":15},{"indices":[[2,4],[3,4],[2,3]],"type":"greater","target":8},{"indices":[[4,2],[3,2],[5,2]],"type":"sum","target":5},{"indices":[[1,0],[0,0]],"type":"sum","target":12},{"indices":[[5,5],[4,5]],"type":"sum","target":5},{"indices":[[3,5]],"type":"sum","target":4},{"indices":[[0,1],[0,2]],"type":"not_equal"}]},{"id":225,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[4,5],[3,3],[0,4],[1,5],[1,6],[5,5],[0,3],[6,6]],"regions":[{"indices":[[2,4],[2,5],[3,4]],"type":"not_equal"},{"indices":[[1,2],[1,1],[1,3],[2,2]],"type":"greater","target":11},{"indices":[[1,4],[1,5]],"type":"sum","target":0},{"indices":[[2,1],[2,0],[3,0]],"type":"sum","target":14},{"indices":[[2,7],[2,6]],"type":"equals"},{"indices":[[3,3],[4,3]],"type":"sum","target":7},{"indices":[[3,5]],"type":"sum","target":1},{"indices":[[0,1]],"type":"sum","target":1}]},{"id":226,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[2,2],[1,1],[3,6],[1,5],[1,3],[2,3],[2,6],[4,5]],"regions":[{"indices":[[0,1],[0,0],[1,1]],"type":"not_equal"},{"indices":[[2,0],[2,1],[3,0]],"type":"less","target":12},{"indices":[[4,2],[3,2],[5,2]],"type":"sum","target":14},{"indices":[[2,6],[3,6]],"type":"sum","target":9},{"indices":[[3,3],[3,4],[2,4]],"type":"sum","target":9},{"indices":[[2,2]],"type":"sum","target":3},{"indices":[[4,0]],"type":"sum","target":3},{"indices":[[2,5]],"type":"sum","target":2},{"indices":[[5,0]],"type":"sum","target":1}]},{"id":228,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[1,4],[3,4],[5,5],[2,4],[5,6],[1,1],[1,2]],"regions":[{"indices":[[8,2],[7,2],[8,3],[6,2]],"type":"sum","target":5},{"indices":[[1,0],[2,0],[1,1]],"type":"not_equal"},{"indices":[[2,1],[3,1],[2,2]],"type":"sum","target":7},{"indices":[[3,2],[4,2],[5,2]],"type":"sum","target":15},{"indices":[[0,2],[0,1]],"type":"sum","target":10},{"indices":[[3,0]],"type":"sum","target":3}]},{"id":229,"constructors":"Generated","difficulty":"hard","dominoes":[[1,2],[1,1],[2,5],[0,6],[5,5],[3,6],[1,4],[2,4],[2,2]],"regions":[{"indices":[[4,1],[3,1],[5,1]],"type":"greater","target":8},{"indices":[[2,1],[2,2],[2,0],[1,1]],"type":"not_equal"},{"indices":[[1,4],[1,3]],"type":"sum","target":7},{"indices":[[2,4],[2,3]],"type":"equals"},{"indices":[[3,4],[3,5]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":2},{"indices":[[3,0]],"type":"sum","target":6},{"indices":[[3,2]],"type":"sum","target":2},{"indices":[[0,1]],"type":"empty"},{"indices":[[1,0]],"type":"empty"}]},{"id":230,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[5,5],[1,6],[1,2],[4,5],[4,4],[2,4],[1,4],[5,6],[3,4]],"regions":[{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":12},{"indices":[[4,2],[3,2],[4,3]],"type":"sum","target":16},{"indices":[[0,1],[0,0],[0,2]],"type":"not_equal"},{"indices":[[5,2],[6,2]],"type":"greater","target":6},{"indices":[[4,0],[3,0]],"type":"sum","target":5},{"indices":[[2,2]],"type":"sum","target":5},{"indices":[[3,3]],"type":"sum","target":1},{"indices":[[5,0]],"type":"sum","target":4},{"indices":[[2,1]],"type":"empty"},{"indices":[[4,4]],"type":"empty"},{"indices":[[4,5]],"type":"empty"},{"indices":[[7,2]],"type":"empty"}]},{"id":231,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[2,3],[1,6],[6,6],[0,6],[3,6],[0,0],[5,6],[1,4]],"regions":[{"indices":[[1,0],[1,1],[2,0]],"type":"not_equal"},{"indices":[[2,3],[1,3],[2,2]],"type":"less","target":10},{"indices":[[3,1],[4,1],[2,1],[4,2]],"type":"sum","target":11},{"indices":[[1,2],[0,2],[0,3]],"type":"sum","target":16},{"indices":[[3,4],[3,5]],"type":"sum","target":5},{"indices":[[4,3],[4,4]],"type":"sum","target":11},{"indices":[[1,4]],"type":"sum","target":0}]},{"id":232,"constructors":"Generated","difficulty":"hard","dominoes":[[1,4],[3,6],[4,4],[0,6],[0,1],[1,3],[2,2],[0,0],[2,3]],"regions":[{"indices":[[4,1],[5,1],[3,1]],"type":"sum","target":4},{"indices":[[2,0],[2,1],[3,0],[1,1]],"type":"sum","target":12},{"indices":[[3,5],[3,4],[2,5],[2,4]],"type":"sum","target":9},{"indices":[[1,5],[1,4],[1,6]],"type":"sum","target":7},{"indices":[[0,3],[1,3]],"type":"not_equal"},{"indices":[[0,1],[0,2]],"type":"sum","target":7}]},{"id":233,"constructors":"Generated","difficulty":"hard","dominoes":[[2,4],[2,6],[4,4],[3,3],[4,5],[6,6],[0,4],[2,5],[3,6],[5,5]],"regions":[{"indices":[[3,0],[4,0],[2,0]],"type":"not_equal"},{"indices":[[4,3],[5,3],[3,3]],"type":"sum","target":16},{"indices":[[0,2],[1,2]],"type":"sum","target":11},{"indices":[[2,4],[3,4]],"type":"sum","target":8},{"indices":[[1,1],[2,1],[2,2]],"type":"sum","target":9},{"indices":[[5,4]],"type":"sum","target":3},{"indices":[[5,5],[6,5]],"type":"equals"},{"indices":[[2,3]],"type":"sum","target":3},{"indices":[[0,3]],"type":"empty"},{"indices":[[2,5]],"type":"empty"},{"indices":[[4,4]],"type":"empty"}]},{"id":234,"constructors":"Generated","difficulty":"hard","dominoes":[[0,4],[1,4],[3,5],[1,2],[6,6],[2,4],[3,3],[4,5]],"regions":[{"indices":[[2,4],[1,4],[3,4]],"type":"sum","target":8},{"indices":[[0,5],[1,5],[0,4],[1,6]],"type":"sum","target":15},{"indices":[[0,2],[0,1],[0,3],[0,0]],"type":"sum","target":13},{"indices":[[1,0],[1,1]],"type":"not_equal"},{"indices":[[3,6],[2,6]],"type":"sum","target":9},{"indices":[[1,7]],"type":"sum","target":4}]},{"id":235,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[1,5],[2,5],[3,4],[0,3],[0,6],[2,3],[5,6]],"regions":[{"indices":[[4,1],[3,1],[4,2]],"type":"not_equal"},{"indices":[[0,1],[0,0],[1,1],[0,2]],"type":"sum","target":18},{"indices":[[3,3],[2,3]],"type":"sum","target":3},{"indices":[[1,0],[2,0]],"type":"sum","target":10},{"indices":[[1,2],[2,2]],"type":"sum","target":8},{"indices":[[4,3]],"type":"sum","target":2},{"indices":[[2,1]],"type":"sum","target":1},{"indices":[[3,0]],"type":"sum","target":4}]},{"id":236,"constructors":"Generated","difficulty":"hard","dominoes":[[1,5],[1,1],[3,3],[5,5],[0,6],[4,5],[1,6],[3,4]],"regions":[{"indices":[[2,6],[2,5],[1,6],[1,5]],"type":"sum","target":16},{"indices":[[1,1],[2,1],[0,1],[1,0]],"type":"sum","target":13},{"indices":[[3,1],[3,0],[4,0]],"type":"sum","target":7},{"indices":[[0,4],[0,5]],"type":"equals"},{"indices":[[0,2],[0,3]],"type":"not_equal"},{"indices":[[1,3]],"type":"greater","target":2}]},{"id":237,"constructors":"Generated","difficulty":"hard","dominoes":[[0,1],[0,3],[0,2],[6,6],[5,5],[2,5],[1,1],[2,3]],"regions":[{"indices":[[3,3],[2,3],[4,3],[2,2]],"type":"not_equal"},{"indices":[[3,1],[4,1],[3,0],[2,1]],"type":"sum","target":9},{"indices":[[1,1],[1,2],[0,1],[1,3]],"type":"sum","target":13},{"indices":[[4,2]],"type":"sum","target":2},{"indices":[[5,1],[6,1]],"type":"sum","target":5},{"indices":[[4,0]],"type":"sum","target":1}]},{"id":238,"constructors":"Generated","difficulty":"hard","dominoes":[[3,3],[4,5],[0,3],[4,4],[0,5],[3,6],[0,2],[2,2],[0,0]],"regions":[{"indices":[[0,1],[1,1],[0,0],[0,2]],"type":"greater","target":12},{"indices":[[5,0],[5,1],[6,0],[4,1]],"type":"sum","target":9},{"indices":[[3,1],[3,0]],"type":"not_equal"},{"indices":[[2,0],[1,0]],"type":"sum","target":8},{"indices":[[0,3],[0,4]],"type":"equals"},{"indices":[[5,2],[4,2]],"type":"not_equal"},{"indices":[[6,1]],"type":"sum","target":0},{"indices":[[1,2]],"type":"less","target":5}]},{"id":239,"constructors":"Generated","difficulty":"hard","dominoes":[[1,6],[3,3],[4,5],[1,2],[2,6],[0,1],[2,3],[0,2],[5,5],[3,6]],"regions":[{"indices":[[4,3],[4,2],[5,3],[4,1]],"type":"not_equal"},{"indices":[[1,1],[2,1],[1,0],[0,1]],"type":"sum","target":8},{"indices":[[0,4],[1,4],[0,3],[1,3]],"type":"sum","target":13},{"indices":[[3,0],[4,0],[2,0]],"type":"sum","target":10},{"indices":[[0,0]],"type":"sum","target":6},{"indices":[[5,2]],"type":"sum","target":5},{"indices":[[5,0]],"type":"sum","target":0},{"indices":[[6,0]],"type":"sum","target":2},{"indices":[[0,2]],"type":"sum","target":2}]},{"id":240,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[0,1],[2,5],[4,5],[2,3],[0,5],[0,3],[4,4],[2,2]],"regions":[{"indices":[[1,4],[0,4],[1,3],[0,5]],"type":"sum","target":16},{"indices":[[3,1],[3,0],[2,1]],"type":"not_equal"},{"indices":[[1,6],[0,6],[1,7],[0,7]],"type":"sum","target":11},{"indices":[[1,2],[1,1]],"type":"sum","target":8},{"indices":[[0,3]],"type":"sum","target":3},{"indices":[[2,2]],"type":"sum","target":0},{"indices":[[4,1]],"type":"sum","target":5},{"indices":[[0,8]],"type":"sum","target":0},{"indices":[[2,0]],"type":"sum","target":2}]},{"id":241,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[0,0],[2,4],[3,3],[1,3],[5,5],[1,1],[1,4],[3,4],[2,5]],"regions":[{"indices":[[5,2],[5,3],[6,2],[4,2]],"type":"not_equal"},{"indices":[[2,1],[1,1],[2,2]],"type":"sum","target":6},{"indices":[[5,4],[5,5],[6,5]],"type":"sum","target":10},{"indices":[[3,0],[3,1],[2,0]],"type":"sum","target":11},{"indices":[[1,2],[0,2]],"type":"sum","target":8},{"indices":[[6,3]],"type":"sum","target":1},{"indices":[[8,3],[7,3]],"type":"sum","target":7},{"indices":[[3,2]],"type":"sum","target":0},{"indices":[[4,1]],"type":"empty"}]},{"id":242,"constructors":"Generated","difficulty":"hard","dominoes":[[0,0],[0,3],[6,6],[2,6],[1,4],[5,5],[1,2],[3,3],[0,1]],"regions":[{"indices":[[3,2],[4,2],[2,2],[4,3]],"type":"sum","target":7},{"indices":[[2,0],[2,1],[1,0]],"type":"sum","target":8},{"indices":[[1,2],[1,1],[1,3],[0,1]],"type":"not_equal"},{"indices":[[2,4],[2,3],[2,5]],"type":"sum","target":11},{"indices":[[0,0]],"type":"sum","target":3},{"indices":[[4,4]],"type":"sum","target":0},{"indices":[[6,2],[5,2]],"type":"less","target":7}]},{"id":244,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[0,3],[1,6],[0,4],[3,5],[2,4],[6,6],[2,6]],"regions":[{"indices":[[2,0],[2,1],[3,0]],"type":"sum","target":7},{"indices":[[1,5],[1,4],[2,5]],"type":"greater","target":8},{"indices":[[2,4],[2,3],[2,2]],"type":"sum","target":8},{"indices":[[4,3],[4,2],[5,3]],"type":"not_equal"},{"indices":[[1,1],[0,1]],"type":"greater","target":5},{"indices":[[3,1],[4,1]],"type":"sum","target":8}]},{"id":245,"constructors":"Generated","difficulty":"hard","dominoes":[[0,6],[2,6],[0,4],[1,5],[2,3],[2,4],[1,3],[5,5]],"regions":[{"indices":[[4,3],[4,4],[3,3],[3,4]],"type":"not_equal"},{"indices":[[1,3],[0,3],[2,3]],"type":"sum","target":4},{"indices":[[3,1],[3,0],[2,1]],"type":"sum","target":10},{"indices":[[0,2],[1,2]],"type":"sum","target":8},{"indices":[[2,2]],"type":"sum","target":6},{"indices":[[5,4]],"type":"sum","target":2},{"indices":[[3,5]],"type":"sum","target":4},{"indices":[[2,0]],"type":"sum","target":6}]},{"id":246,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[0,5],[3,3],[1,1],[2,2],[3,5],[3,6],[1,3],[1,5],[0,1]],"regions":[{"indices":[[2,3],[2,4],[1,3],[2,2]],"type":"sum","target":9},{"indices":[[0,1],[0,2],[0,0]],"type":"equals"},{"indices":[[2,7],[1,7],[2,6],[1,6]],"type":"sum","target":7},{"indices":[[3,5],[3,4],[2,5]],"type":"sum","target":5},{"indices":[[0,3]],"type":"sum","target":3},{"indices":[[1,2],[1,1],[1,0]],"type":"sum","target":16},{"indices":[[1,4]],"type":"greater","target":4},{"indices":[[1,5]],"type":"sum","target":1}]},{"id":247,"constructors":"Generated","difficulty":"hard","dominoes":[[6,6],[0,0],[2,2],[1,4],[4,5],[1,5],[0,1],[0,2],[3,6]],"regions":[{"indices":[[2,1],[2,0],[1,1]],"type":"sum","target":8},{"indices":[[2,2],[3,2],[1,2]],"type":"sum","target":8},{"indices":[[1,5],[1,4],[1,6],[1,3]],"type":"not_equal"},{"indices":[[2,4],[3,4],[4,4]],"type":"sum","target":11},{"indices":[[1,0]],"type":"sum","target":0},{"indices":[[3,0]],"type":"sum","target":6},{"indices":[[3,3]],"type":"greater","target":2},{"indices":[[0,3],[0,2]],"type":"sum","target":5}]},{"id":248,"constructors":"Generated","difficulty":"hard","dominoes":[[0,1],[1,5],[2,2],[0,3],[0,5],[3,6],[4,6],[1,2],[2,3],[0,4]],"regions":[{"indices":[[5,1],[5,0],[4,1]],"type":"not_equal"},{"indices":[[3,3],[3,2],[3,4]],"type":"sum","target":6},{"indices":[[1,3],[1,4],[1,2],[0,4]],"type":"sum","target":9},{"indices":[[0,5],[1,5]],"type":"sum","target":3},{"indices":[[5,2],[4,2]],"type":"sum","target":5},{"indices":[[3,1],[2,1]],"type":"sum","target":5},{"indices":[[3,5],[3,6]],"type":"sum","target":9},{"indices":[[6,0]],"type":"sum","target":6},{"indices":[[2,2]],"type":"sum","target":1}]},{"id":249,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[3,3],[5,6],[4,6],[0,3],[0,2],[1,5],[0,4],[3,6]],"regions":[{"indices":[[1,1],[1,0],[2,1],[2,0]],"type":"sum","target":10},{"indices":[[6,2],[5,2],[7,2]],"type":"sum","target":12},{"indices":[[3,0],[3,1],[4,1]],"type":"not_equal"},{"indices":[[5,1],[5,0]],"type":"sum","target":6},{"indices":[[0,0]],"type":"sum","target":4},{"indices":[[7,3],[8,3]],"type":"greater","target":5},{"indices":[[7,1]],"type":"sum","target":0},{"indices":[[8,1]],"type":"less","target":5},{"indices":[[6,0]],"type":"sum","target":0}]},{"id":250,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[0,3],[0,6],[2,4],[3,3],[1,4],[0,4],[2,3],[4,6],[5,6]],"regions":[{"indices":[[5,4],[5,5],[4,4],[5,6]],"type":"not_equal"},{"indices":[[2,2],[2,1],[1,2]],"type":"sum","target":9},{"indices":[[1,1],[1,0],[2,0]],"type":"sum","target":14},{"indices":[[1,6],[1,5],[2,6]],"type":"sum","target":8},{"indices":[[4,2],[4,3],[3,2]],"type":"sum","target":8},{"indices":[[1,3],[1,4],[0,3]],"type":"sum","target":7},{"indices":[[0,2]],"type":"greater","target":4}]},{"id":251,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[2,4],[1,1],[3,3],[3,4],[0,1],[0,4],[0,0],[4,4]],"regions":[{"indices":[[3,3],[3,2],[2,3],[3,4]],"type":"not_equal"},{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":13},{"indices":[[1,2],[1,3]],"type":"sum","target":5},{"indices":[[0,1],[0,0],[0,2]],"type":"sum","target":8},{"indices":[[1,4],[2,4]],"type":"sum","target":4},{"indices":[[2,5]],"type":"sum","target":0},{"indices":[[3,5]],"type":"sum","target":0},{"indices":[[2,2]],"type":"sum","target":0},{"indices":[[3,0]],"type":"empty"}]},{"id":253,"constructors":"Generated","difficulty":"hard","dominoes":[[0,5],[0,3],[2,2],[3,5],[4,6],[1,2],[4,5],[2,4],[1,3],[2,3]],"regions":[{"indices":[[2,6],[1,6],[2,5]],"type":"not_equal"},{"indices":[[3,2],[2,2],[4,2]],"type":"sum","target":9},{"indices":[[1,3],[2,3],[0,3]],"type":"sum","target":7},{"indices":[[4,0],[5,0]],"type":"sum","target":3},{"indices":[[2,1],[2,0],[3,0]],"type":"sum","target":13},{"indices":[[1,7]],"type":"sum","target":3},{"indices":[[0,4]],"type":"sum","target":3},{"indices":[[5,1]],"type":"sum","target":2},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[2,4]],"type":"sum","target":2},{"indices":[[5,2]],"type":"empty"}]},{"id":254,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[4,4],[0,4],[4,6],[6,6],[0,2],[0,5],[2,2]],"regions":[{"indices":[[4,0],[5,0],[4,1]],"type":"sum","target":4},{"indices":[[1,3],[2,3],[1,2]],"type":"sum","target":9},{"indices":[[3,3],[4,3],[4,4]],"type":"sum","target":16},{"indices":[[2,1],[3,1]],"type":"equals"},{"indices":[[1,4],[0,4]],"type":"not_equal"},{"indices":[[5,1]],"type":"sum","target":5},{"indices":[[2,2]],"type":"greater","target":4},{"indices":[[0,3]],"type":"sum","target":0}]},{"id":255,"constructors":"Generated","difficulty":"hard","dominoes":[[1,2],[2,4],[1,3],[1,5],[1,4],[3,4],[0,4],[3,5],[1,6],[2,5]],"regions":[{"indices":[[0,0],[0,1],[1,0],[1,1]],"type":"not_equal"},{"indices":[[2,2],[2,3],[2,1],[1,2]],"type":"sum","target":7},{"indices":[[3,4],[4,4]],"type":"sum","target":9},{"indices":[[3,0],[3,1]],"type":"sum","target":7},{"indices":[[4,5],[3,5],[3,6]],"type":"sum","target":11},{"indices":[[3,7]],"type":"sum","target":2},{"indices":[[4,0]],"type":"sum","target":4},{"indices":[[2,4],[1,4],[1,5]],"type":"not_equal"}]},{"id":256,"constructors":"Generated","difficulty":"hard","dominoes":[[0,3],[2,6],[4,6],[1,6],[2,2],[1,4],[5,5],[2,5]],"regions":[{"indices":[[2,1],[2,2],[1,1],[2,0]],"type":"greater","target":11},{"indices":[[3,4],[4,4],[3,3]],"type":"not_equal"},{"indices":[[0,2],[0,3],[1,2]],"type":"sum","target":9},{"indices":[[2,3],[1,3]],"type":"sum","target":6},{"indices":[[4,3]],"type":"sum","target":4},{"indices":[[0,1]],"type":"sum","target":5},{"indices":[[1,0]],"type":"sum","target":0},{"indices":[[0,4]],"type":"greater","target":4}]},{"id":257,"constructors":"Generated","difficulty":"hard","dominoes":[[0,2],[5,6],[1,6],[1,4],[2,2],[1,5],[4,6],[1,2]],"regions":[{"indices":[[0,5],[1,5],[0,6],[1,4]],"type":"greater","target":11},{"indices":[[4,1],[4,0],[3,1]],"type":"sum","target":8},{"indices":[[2,4],[3,4],[2,3]],"type":"sum","target":7},{"indices":[[3,2],[3,3],[4,3]],"type":"greater","target":8},{"indices":[[4,4]],"type":"sum","target":1},{"indices":[[5,1]],"type":"sum","target":6},{"indices":[[3,0]],"type":"sum","target":1}]},{"id":258,"constructors":"Generated","difficulty":"hard","dominoes":[[2,3],[2,4],[3,4],[6,6],[0,3],[1,6],[3,5],[4,4]],"regions":[{"indices":[[1,0],[2,0],[1,1]],"type":"sum","target":14},{"indices":[[4,2],[4,3],[3,2],[4,1]],"type":"sum","target":13},{"indices":[[3,1],[2,1],[3,0],[2,2]],"type":"greater","target":11},{"indices":[[0,2],[0,1]],"type":"sum","target":3},{"indices":[[4,4]],"type":"less","target":5},{"indices":[[5,1],[6,1]],"type":"sum","target":8}]},{"id":259,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[3,4],[1,6],[4,5],[0,1],[2,3],[6,6],[2,4],[1,2]],"regions":[{"indices":[[4,5],[3,5],[4,4],[3,4]],"type":"sum","target":15},{"indices":[[1,1],[1,2],[0,1],[1,0]],"type":"sum","target":14},{"indices":[[2,2],[3,2],[4,2]],"type":"sum","target":15},{"indices":[[5,2]],"type":"sum","target":4},{"indices":[[2,0],[3,0]],"type":"less","target":7},{"indices":[[0,2]],"type":"sum","target":2},{"indices":[[2,4],[2,5]],"type":"sum","target":6},{"indices":[[3,3]],"type":"sum","target":1}]},{"id":261,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[0,3],[1,5],[3,5],[4,5],[3,3],[2,5],[2,4],[5,5]],"regions":[{"indices":[[4,1],[4,2],[4,0]],"type":"sum","target":8},{"indices":[[2,1],[2,2],[3,1],[2,0]],"type":"sum","target":12},{"indices":[[0,2],[1,2],[0,3]],"type":"not_equal"},{"indices":[[1,3],[2,3]],"type":"sum","target":4},{"indices":[[0,5],[0,4]],"type":"sum","target":10},{"indices":[[3,2]],"type":"sum","target":1},{"indices":[[5,2],[5,1]],"type":"not_equal"},{"indices":[[3,0]],"type":"sum","target":5}]},{"id":262,"constructors":"Generated","difficulty":"hard","dominoes":[[1,1],[1,3],[3,3],[2,5],[5,6],[4,6],[0,5],[2,3],[0,0]],"regions":[{"indices":[[1,2],[2,2],[1,1]],"type":"less","target":10},{"indices":[[1,0],[2,0],[2,1],[3,0]],"type":"sum","target":10},{"indices":[[2,5],[3,5],[2,4]],"type":"not_equal"},{"indices":[[3,2],[4,2],[3,1]],"type":"sum","target":8},{"indices":[[2,3]],"type":"greater","target":2},{"indices":[[5,2]],"type":"sum","target":6},{"indices":[[3,6]],"type":"sum","target":5},{"indices":[[6,2]],"type":"sum","target":5},{"indices":[[0,2]],"type":"empty"}]},{"id":263,"constructors":"Generated","difficulty":"hard","dominoes":[[2,2],[2,5],[3,3],[0,0],[2,6],[3,5],[6,6],[0,3],[0,6]],"regions":[{"indices":[[0,3],[0,4],[0,2]],"type":"not_equal"},{"indices":[[2,1],[2,2],[3,1]],"type":"sum","target":4},{"indices":[[0,5],[0,6]],"type":"greater","target":6},{"indices":[[1,1],[1,2]],"type":"sum","target":2},{"indices":[[3,0],[2,0]],"type":"sum","target":6},{"indices":[[0,8]],"type":"sum","target":6},{"indices":[[1,6]],"type":"sum","target":6},{"indices":[[3,2]],"type":"sum","target":5},{"indices":[[0,7]],"type":"empty"},{"indices":[[2,3]],"type":"empty"},{"indices":[[2,4]],"type":"empty"}]},{"id":264,"constructors":"Generated","difficulty":"hard","dominoes":[[3,3],[0,6],[0,5],[4,4],[2,2],[1,2],[2,4],[4,5],[5,5],[1,1]],"regions":[{"indices":[[2,5],[1,5],[2,4],[2,6]],"type":"not_equal"},{"indices":[[1,0],[2,0],[1,1],[3,0]],"type":"sum","target":12},{"indices":[[3,2],[2,2],[4,2],[2,1]],"type":"sum","target":14},{"indices":[[1,3],[1,4],[0,3]],"type":"sum","target":7},{"indices":[[0,2],[1,2]],"type":"equals"},{"indices":[[3,4]],"type":"greater","target":4},{"indices":[[2,7],[3,7]],"type":"equals"}]},{"id":265,"constructors":"Generated","difficulty":"hard","dominoes":[[4,5],[0,1],[3,5],[4,4],[1,5],[6,6],[3,4],[0,6],[3,6]],"regions":[{"indices":[[3,0],[3,1],[2,0],[3,2]],"type":"sum","target":18},{"indices":[[0,3],[1,3],[0,4],[1,4]],"type":"sum","target":14},{"indices":[[2,3],[2,2]],"type":"not_equal"},{"indices":[[1,5],[1,6]],"type":"sum","target":6},{"indices":[[0,5],[0,6]],"type":"sum","target":8},{"indices":[[2,1]],"type":"sum","target":4},{"indices":[[1,2]],"type":"sum","target":5},{"indices":[[1,7]],"type":"sum","target":6},{"indices":[[4,2]],"type":"empty"}]},{"id":266,"constructors":"Generated","difficulty":"hard","dominoes":[[4,5],[0,3],[0,4],[0,0],[2,6],[1,5],[4,6],[0,1]],"regions":[{"indices":[[2,1],[2,2],[2,0]],"type":"not_equal"},{"indices":[[1,1],[1,2],[1,0]],"type":"sum","target":10},{"indices":[[3,3],[4,3],[2,3],[4,4]],"type":"sum","target":10},{"indices":[[2,5],[1,5],[2,4]],"type":"greater","target":8},{"indices":[[0,3],[0,2]],"type":"equals"},{"indices":[[1,6]],"type":"sum","target":1}]},{"id":267,"constructors":"Generated","difficulty":"hard","dominoes":[[2,4],[0,6],[2,3],[0,2],[2,6],[5,6],[4,4],[1,4],[2,2]],"regions":[{"indices":[[4,1],[3,1],[5,1]],"type":"not_equal"},{"indices":[[2,2],[2,3],[2,1]],"type":"sum","target":9},{"indices":[[3,2],[3,3],[4,3]],"type":"sum","target":12},{"indices":[[1,0],[1,1],[0,0]],"type":"sum","target":12},{"indices":[[2,4]],"type":"less","target":5},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[4,4],[5,4]],"type":"equals"},{"indices":[[0,1]],"type":"sum","target":4},{"indices":[[2,0]],"type":"empty"}]},{"id":268,"constructors":"Generated","difficulty":"hard","dominoes":[[1,1],[0,6],[1,6],[6,6],[5,5],[0,1],[0,0],[0,4],[3,5],[0,5]],"regions":[{"indices":[[4,2],[5,2],[4,3],[5,3]],"type":"not_equal"},{"indices":[[0,1],[1,1],[0,2]],"type":"sum","target":7},{"indices":[[4,5],[5,5]],"type":"sum","target":0},{"indices":[[5,4],[4,4]],"type":"sum","target":5},{"indices":[[5,6],[4,6]],"type":"sum","target":5},{"indices":[[3,3],[2,3]],"type":"sum","target":7},{"indices":[[2,0],[2,1]],"type":"equals"},{"indices":[[1,2]],"type":"greater","target":2},{"indices":[[1,0]],"type":"empty"},{"indices":[[2,2]],"type":"empty"}]},{"id":269,"constructors":"Generated","difficulty":"hard","dominoes":[[2,5],[5,5],[0,0],[1,5],[1,3],[3,3],[4,5],[0,3],[0,2],[2,4]],"regions":[{"indices":[[4,5],[4,4],[3,5]],"type":"not_equal"},{"indices":[[2,2],[2,3],[1,2],[2,4]],"type":"sum","target":10},{"indices":[[5,3],[6,3],[4,3]],"type":"sum","target":7},{"indices":[[1,0],[1,1]],"type":"sum","target":10},{"indices":[[1,4],[1,3]],"type":"sum","target":3},{"indices":[[0,4],[0,5]],"type":"sum","target":6},{"indices":[[0,1],[0,0]],"type":"sum","target":6},{"indices":[[3,4]],"type":"sum","target":5},{"indices":[[6,4]],"type":"sum","target":3}]},{"id":270,"constructors":"Generated","difficulty":"hard","dominoes":[[0,3],[1,2],[0,1],[3,5],[4,4],[3,4],[5,5],[2,3],[1,4]],"regions":[{"indices":[[2,1],[3,1],[1,1],[2,2]],"type":"sum","target":7},{"indices":[[5,3],[5,4],[4,3]],"type":"equals"},{"indices":[[0,3],[0,2]],"type":"equals"},{"indices":[[4,1],[4,0]],"type":"sum","target":8},{"indices":[[1,2],[1,3],[1,4]],"type":"not_equal"},{"indices":[[3,2],[3,3]],"type":"sum","target":1},{"indices":[[3,0]],"type":"greater","target":2},{"indices":[[4,4]],"type":"sum","target":1}]},{"id":272,"constructors":"Generated","difficulty":"hard","dominoes":[[0,6],[0,1],[2,3],[3,3],[3,4],[0,0],[2,5],[0,2],[0,4],[2,6]],"regions":[{"indices":[[0,1],[1,1],[0,2],[1,2]],"type":"sum","target":4},{"indices":[[3,3],[4,3],[2,3]],"type":"sum","target":8},{"indices":[[2,1],[3,1],[2,2],[4,1]],"type":"sum","target":1},{"indices":[[2,5],[2,4]],"type":"not_equal"},{"indices":[[4,4]],"type":"sum","target":3},{"indices":[[4,2],[5,2]],"type":"sum","target":7},{"indices":[[3,2]],"type":"greater","target":2},{"indices":[[1,3]],"type":"sum","target":2},{"indices":[[3,5]],"type":"sum","target":6},{"indices":[[1,0]],"type":"empty"}]},{"id":274,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[2,5],[0,1],[0,2],[0,6],[3,6],[1,1],[4,6]],"regions":[{"indices":[[5,3],[4,3],[5,2]],"type":"sum","target":11},{"indices":[[4,2],[4,1],[4,0]],"type":"sum","target":3},{"indices":[[2,2],[2,3],[2,1]],"type":"not_equal"},{"indices":[[3,1],[3,0]],"type":"sum","target":11},{"indices":[[1,3],[0,3]],"type":"sum","target":5},{"indices":[[1,2],[1,1],[0,2]],"type":"sum","target":7}]},{"id":275,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[3,6],[1,1],[3,5],[0,6],[1,5],[5,6],[0,4],[0,0],[1,2]],"regions":[{"indices":[[2,2],[2,1],[1,2],[2,3]],"type":"not_equal"},{"indices":[[4,5],[5,5],[3,5],[4,6]],"type":"sum","target":9},{"indices":[[3,4],[3,3],[2,4],[4,3]],"type":"sum","target":14},{"indices":[[1,5],[2,5],[1,4]],"type":"sum","target":9},{"indices":[[0,2]],"type":"sum","target":4},{"indices":[[1,1]],"type":"sum","target":1},{"indices":[[6,5]],"type":"sum","target":0},{"indices":[[2,0],[3,0]],"type":"not_equal"}]},{"id":276,"constructors":"Generated","difficulty":"hard","dominoes":[[0,1],[0,4],[2,5],[2,3],[3,5],[1,1],[0,0],[3,6],[1,6],[2,4]],"regions":[{"indices":[[0,4],[1,4],[0,3]],"type":"not_equal"},{"indices":[[3,1],[2,1],[4,1],[2,2]],"type":"sum","target":8},{"indices":[[6,3],[6,4],[5,3],[7,4]],"type":"sum","target":6},{"indices":[[1,3],[2,3],[3,3]],"type":"sum","target":10},{"indices":[[1,5],[2,5]],"type":"sum","target":9},{"indices":[[4,3],[4,2]],"type":"sum","target":4},{"indices":[[5,0],[4,0]],"type":"equals"}]},{"id":278,"constructors":"Generated","difficulty":"hard","dominoes":[[6,6],[5,6],[5,5],[0,3],[3,5],[4,6],[3,3],[0,0]],"regions":[{"indices":[[4,1],[4,0],[3,1]],"type":"not_equal"},{"indices":[[3,2],[2,2],[3,3]],"type":"sum","target":10},{"indices":[[1,1],[2,1]],"type":"equals"},{"indices":[[2,4],[3,4],[2,3]],"type":"not_equal"},{"indices":[[4,2]],"type":"sum","target":4},{"indices":[[1,0]],"type":"sum","target":6},{"indices":[[3,0]],"type":"greater","target":2},{"indices":[[0,2],[0,1]],"type":"less","target":8}]},{"id":280,"constructors":"Generated","difficulty":"hard","dominoes":[[3,6],[6,6],[2,5],[2,3],[4,6],[0,0],[3,5],[1,5],[2,4],[3,4]],"regions":[{"indices":[[0,6],[1,6],[0,5],[1,7]],"type":"sum","target":9},{"indices":[[0,1],[1,1],[0,2],[2,1]],"type":"sum","target":20},{"indices":[[4,7],[4,8],[3,7]],"type":"not_equal"},{"indices":[[2,6],[2,7],[2,5]],"type":"sum","target":10},{"indices":[[2,2]],"type":"sum","target":5},{"indices":[[1,0]],"type":"sum","target":3},{"indices":[[0,3],[0,4]],"type":"not_equal"},{"indices":[[5,8]],"type":"sum","target":4},{"indices":[[1,5]],"type":"empty"}]},{"id":281,"constructors":"Generated","difficulty":"hard","dominoes":[[1,4],[1,3],[3,4],[2,6],[3,5],[0,1],[0,4],[5,6],[4,4]],"regions":[{"indices":[[0,2],[1,2],[0,3],[2,2]],"type":"less","target":13},{"indices":[[4,7],[3,7],[4,6]],"type":"not_equal"},{"indices":[[3,6],[3,5],[2,6]],"type":"less","target":10},{"indices":[[2,4],[2,5],[2,3]],"type":"sum","target":13},{"indices":[[1,1],[2,1]],"type":"greater","target":5},{"indices":[[2,0],[1,0]],"type":"equals"},{"indices":[[4,5]],"type":"sum","target":3}]},{"id":283,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[3,6],[2,5],[2,3],[2,6],[1,3],[1,1],[3,3],[1,6]],"regions":[{"indices":[[2,4],[2,5],[3,4],[2,3]],"type":"not_equal"},{"indices":[[2,0],[2,1],[1,0],[3,1]],"type":"sum","target":14},{"indices":[[4,2],[4,1],[3,2]],"type":"equals"},{"indices":[[1,3],[0,3],[1,2]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":2},{"indices":[[2,6]],"type":"sum","target":3},{"indices":[[3,3]],"type":"sum","target":5},{"indices":[[1,1]],"type":"sum","target":6}]},{"id":284,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[0,0],[4,6],[0,2],[0,1],[2,4],[2,2],[4,4],[2,3]],"regions":[{"indices":[[0,2],[1,2],[0,3]],"type":"sum","target":1},{"indices":[[7,5],[7,4],[6,5],[6,4]],"type":"sum","target":9},{"indices":[[4,0],[4,1],[3,0]],"type":"sum","target":14},{"indices":[[6,2],[6,3]],"type":"sum","target":6},{"indices":[[2,1],[2,2]],"type":"equals"},{"indices":[[3,1]],"type":"sum","target":2},{"indices":[[1,3]],"type":"sum","target":2},{"indices":[[5,1],[6,1]],"type":"not_equal"}]},{"id":285,"constructors":"Generated","difficulty":"hard","dominoes":[[3,4],[5,5],[2,4],[5,6],[0,0],[0,1],[1,1],[0,6],[3,3]],"regions":[{"indices":[[3,3],[4,3],[3,2]],"type":"not_equal"},{"indices":[[1,1],[1,2],[2,1],[1,3]],"type":"sum","target":20},{"indices":[[0,4],[0,3],[0,5]],"type":"sum","target":6},{"indices":[[2,2],[2,3]],"type":"sum","target":9},{"indices":[[3,4]],"type":"sum","target":1},{"indices":[[0,2]],"type":"sum","target":0},{"indices":[[2,0]],"type":"sum","target":3},{"indices":[[2,5],[1,5]],"type":"equals"},{"indices":[[5,3]],"type":"sum","target":1}]},{"id":286,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[0,3],[6,6],[4,5],[0,0],[0,6],[1,6],[1,1],[3,5]],"regions":[{"indices":[[0,2],[1,2],[0,1]],"type":"not_equal"},{"indices":[[3,1],[3,2],[2,1],[3,0]],"type":"sum","target":16},{"indices":[[4,5],[4,4],[5,5]],"type":"sum","target":6},{"indices":[[2,4],[3,4],[2,5]],"type":"sum","target":12},{"indices":[[2,0]],"type":"sum","target":4},{"indices":[[2,6],[3,6]],"type":"sum","target":7},{"indices":[[1,1]],"type":"sum","target":1},{"indices":[[3,3]],"type":"sum","target":0}]},{"id":288,"constructors":"Generated","difficulty":"hard","dominoes":[[2,3],[0,2],[0,3],[1,6],[1,5],[0,1],[0,4],[4,5],[5,5],[1,4]],"regions":[{"indices":[[2,3],[3,3],[2,2],[1,3]],"type":"greater","target":11},{"indices":[[1,1],[1,2],[2,1]],"type":"sum","target":7},{"indices":[[6,3],[7,3],[6,2],[7,4]],"type":"not_equal"},{"indices":[[3,2],[4,2],[3,1]],"type":"sum","target":7},{"indices":[[2,0],[3,0]],"type":"sum","target":3},{"indices":[[2,4]],"type":"sum","target":1},{"indices":[[4,3]],"type":"sum","target":0},{"indices":[[5,2]],"type":"sum","target":0},{"indices":[[0,1]],"type":"sum","target":3}]},{"id":289,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[6,6],[2,3],[3,5],[0,1],[2,6],[5,5],[2,5],[5,6],[1,4]],"regions":[{"indices":[[4,2],[4,1],[3,2]],"type":"not_equal"},{"indices":[[0,3],[0,4],[1,3]],"type":"less","target":10},{"indices":[[2,0],[2,1],[3,0]],"type":"sum","target":4},{"indices":[[1,4],[1,5],[0,5]],"type":"sum","target":16},{"indices":[[1,1],[0,1],[0,2]],"type":"sum","target":13},{"indices":[[0,6],[0,7]],"type":"sum","target":11},{"indices":[[3,1]],"type":"sum","target":2},{"indices":[[2,3]],"type":"sum","target":4},{"indices":[[5,1]],"type":"sum","target":2}]},{"id":291,"constructors":"Generated","difficulty":"hard","dominoes":[[4,5],[5,6],[0,4],[0,6],[0,3],[0,0],[1,2],[3,3],[4,6]],"regions":[{"indices":[[2,4],[2,3],[1,4]],"type":"sum","target":9},{"indices":[[3,3],[4,3],[4,4]],"type":"not_equal"},{"indices":[[2,1],[2,2],[2,0]],"type":"greater","target":8},{"indices":[[0,2],[1,2],[0,3]],"type":"sum","target":9},{"indices":[[1,3]],"type":"greater","target":4},{"indices":[[3,0],[4,0]],"type":"sum","target":4},{"indices":[[1,1]],"type":"sum","target":0},{"indices":[[4,1]],"type":"sum","target":3},{"indices":[[2,5]],"type":"empty"}]},{"id":292,"constructors":"Generated","difficulty":"hard","dominoes":[[2,5],[0,5],[0,1],[1,1],[0,0],[2,6],[1,6],[0,6],[1,4]],"regions":[{"indices":[[2,1],[2,0],[1,1],[3,0]],"type":"sum","target":10},{"indices":[[4,4],[4,3],[3,4],[3,3]],"type":"sum","target":7},{"indices":[[1,4],[2,4]],"type":"not_equal"},{"indices":[[2,3],[1,3],[1,2]],"type":"sum","target":7},{"indices":[[5,2],[4,2]],"type":"equals"},{"indices":[[0,2],[0,1]],"type":"not_equal"},{"indices":[[1,5]],"type":"sum","target":1}]},{"id":293,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[3,5],[4,5],[1,1],[0,4],[4,6],[1,5],[4,4]],"regions":[{"indices":[[2,1],[3,1],[2,0],[1,1]],"type":"not_equal"},{"indices":[[2,3],[1,3],[3,3],[1,4]],"type":"sum","target":16},{"indices":[[1,2],[0,2]],"type":"sum","target":6},{"indices":[[0,4],[0,3]],"type":"equals"},{"indices":[[3,0]],"type":"less","target":5},{"indices":[[3,2]],"type":"sum","target":1},{"indices":[[0,5],[1,5]],"type":"sum","target":7}]},{"id":294,"constructors":"Generated","difficulty":"hard","dominoes":[[4,6],[2,5],[1,5],[1,2],[2,2],[0,3],[4,5],[2,3],[6,6],[2,4]],"regions":[{"indices":[[3,3],[3,4],[3,2]],"type":"not_equal"},{"indices":[[4,1],[4,0],[4,2],[3,0]],"type":"sum","target":19},{"indices":[[2,0],[2,1],[1,0]],"type":"sum","target":9},{"indices":[[1,2],[1,3],[2,2]],"type":"sum","target":11},{"indices":[[2,4],[2,5],[2,3]],"type":"sum","target":6},{"indices":[[1,1]],"type":"sum","target":2},{"indices":[[0,0]],"type":"sum","target":6},{"indices":[[2,6]],"type":"sum","target":4},{"indices":[[1,4]],"type":"sum","target":0}]},{"id":295,"constructors":"Generated","difficulty":"hard","dominoes":[[0,1],[2,3],[5,5],[3,5],[0,3],[6,6],[0,5],[1,4],[2,2]],"regions":[{"indices":[[1,3],[1,2],[2,3],[0,3]],"type":"sum","target":19},{"indices":[[5,2],[5,1],[4,2],[4,1]],"type":"sum","target":9},{"indices":[[2,1],[2,2],[2,0],[3,1]],"type":"sum","target":5},{"indices":[[3,4],[2,4]],"type":"not_equal"},{"indices":[[3,3],[3,2]],"type":"sum","target":3},{"indices":[[0,2]],"type":"sum","target":6},{"indices":[[3,0]],"type":"sum","target":4}]},{"id":296,"constructors":"Generated","difficulty":"hard","dominoes":[[1,6],[2,6],[0,2],[3,4],[2,3],[0,5],[1,3],[4,4],[1,4],[6,6]],"regions":[{"indices":[[2,1],[3,1],[1,1],[2,2]],"type":"not_equal"},{"indices":[[4,0],[4,1],[3,0],[5,1]],"type":"sum","target":12},{"indices":[[2,4],[2,3],[1,4]],"type":"sum","target":7},{"indices":[[6,1],[6,2]],"type":"sum","target":5},{"indices":[[7,0],[6,0]],"type":"sum","target":4},{"indices":[[0,4],[0,5]],"type":"sum","target":12},{"indices":[[6,3]],"type":"sum","target":4},{"indices":[[1,3],[1,2]],"type":"not_equal"}]},{"id":297,"constructors":"Generated","difficulty":"hard","dominoes":[[3,4],[3,5],[1,6],[0,0],[1,3],[2,2],[1,1],[0,5],[2,5],[4,6]],"regions":[{"indices":[[3,4],[3,5],[2,4],[3,6]],"type":"not_equal"},{"indices":[[1,3],[2,3],[0,3]],"type":"sum","target":12},{"indices":[[3,0],[2,0],[3,1]],"type":"sum","target":1},{"indices":[[4,2],[4,1],[5,2]],"type":"sum","target":13},{"indices":[[3,7],[3,8],[4,8]],"type":"sum","target":6},{"indices":[[0,4]],"type":"less","target":5},{"indices":[[1,2]],"type":"greater","target":2},{"indices":[[2,1]],"type":"greater","target":2},{"indices":[[2,2]],"type":"sum","target":4}]},{"id":299,"constructors":"Generated","difficulty":"hard","dominoes":[[0,3],[0,5],[1,2],[2,6],[0,0],[0,1],[2,2],[1,1]],"regions":[{"indices":[[2,2],[3,2],[2,3],[2,1]],"type":"sum","target":8},{"indices":[[2,4],[1,4],[2,5],[1,5]],"type":"not_equal"},{"indices":[[3,3],[4,3],[4,2]],"type":"sum","target":3},{"indices":[[3,0],[4,0]],"type":"equals"},{"indices":[[0,4],[0,5]],"type":"equals"},{"indices":[[3,1]],"type":"sum","target":2}]},{"id":300,"constructors":"Generated","difficulty":"hard","dominoes":[[1,5],[2,3],[3,4],[0,5],[5,6],[1,6],[4,6],[0,2],[6,6],[1,4]],"regions":[{"indices":[[3,2],[3,1],[2,2]],"type":"not_equal"},{"indices":[[1,4],[2,4],[1,3],[2,3]],"type":"sum","target":18},{"indices":[[6,2],[6,3],[5,2]],"type":"sum","target":12},{"indices":[[4,1],[4,2]],"type":"sum","target":4},{"indices":[[1,2],[0,2],[1,1]],"type":"sum","target":7},{"indices":[[3,4]],"type":"sum","target":1},{"indices":[[1,0],[2,0]],"type":"equals"},{"indices":[[6,4]],"type":"sum","target":0},{"indices":[[0,3]],"type":"empty"}]},{"id":301,"constructors":"Generated","difficulty":"easy","dominoes":[[0,6],[5,6],[1,4],[3,3]],"regions":[{"indices":[[0,0],[0,1],[1,0],[1,1]],"type":"not_equal"},{"indices":[[2,0],[3,0],[2,1]],"type":"sum","target":9},{"indices":[[4,0]],"type":"greater","target":2}]},{"id":302,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[0,1],[4,4],[3,6]],"regions":[{"indices":[[1,0],[0,0],[0,1]],"type":"sum","target":13},{"indices":[[1,2],[1,3]],"type":"sum","target":1},{"indices":[[0,2]],"type":"sum","target":3},{"indices":[[2,2]],"type":"empty"},{"indices":[[3,2]],"type":"empty"}]},{"id":303,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[1,2],[3,6],[2,3]],"regions":[{"indices":[[0,1],[1,1],[0,2],[1,2]],"type":"not_equal"},{"indices":[[1,0],[2,0]],"type":"sum","target":5},{"indices":[[3,1]],"type":"sum","target":6},{"indices":[[2,1]],"type":"sum","target":3}]},{"id":304,"constructors":"Generated","difficulty":"easy","dominoes":[[3,5],[0,4],[2,4],[0,0]],"regions":[{"indices":[[0,2],[0,1],[1,2],[1,1]],"type":"sum","target":9},{"indices":[[2,1],[2,0],[2,2]],"type":"not_equal"},{"indices":[[1,0]],"type":"less","target":5}]},{"id":305,"constructors":"Generated","difficulty":"easy","dominoes":[[3,5],[1,4],[0,2],[2,2]],"regions":[{"indices":[[1,2],[1,1],[2,2]],"type":"not_equal"},{"indices":[[2,0],[1,0],[2,1]],"type":"sum","target":7},{"indices":[[0,0]],"type":"greater","target":2},{"indices":[[2,3]],"type":"empty"}]},{"id":306,"constructors":"Generated","difficulty":"easy","dominoes":[[0,3],[3,4],[0,1],[5,6]],"regions":[{"indices":[[0,1],[0,2],[1,1]],"type":"not_equal"},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[2,1],[3,1]],"type":"sum","target":6},{"indices":[[2,0]],"type":"sum","target":4},{"indices":[[3,0]],"type":"empty"}]},{"id":307,"constructors":"Generated","difficulty":"easy","dominoes":[[1,6],[4,4],[0,4],[1,3]],"regions":[{"indices":[[0,3],[0,4],[1,3],[1,2]],"type":"not_equal"},{"indices":[[2,0],[1,0],[2,1]],"type":"sum","target":8},{"indices":[[1,1]],"type":"sum","target":4}]},{"id":308,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[0,0],[0,4],[2,4]],"regions":[{"indices":[[0,0],[1,0],[0,1]],"type":"sum","target":8},{"indices":[[2,0],[2,1]],"type":"equals"},{"indices":[[1,1],[1,2]],"type":"less","target":5},{"indices":[[1,3]],"type":"empty"}]},{"id":309,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[2,6],[0,0],[1,4]],"regions":[{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":12},{"indices":[[0,3],[0,2]],"type":"not_equal"},{"indices":[[2,2],[2,1]],"type":"sum","target":0},{"indices":[[1,1]],"type":"sum","target":2}]},{"id":310,"constructors":"Generated","difficulty":"easy","dominoes":[[0,5],[3,6],[3,3],[0,2]],"regions":[{"indices":[[1,0],[0,0],[1,1],[0,1]],"type":"not_equal"},{"indices":[[0,3],[0,2]],"type":"sum","target":2},{"indices":[[1,2]],"type":"sum","target":3},{"indices":[[2,2]],"type":"greater","target":2}]},{"id":311,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[1,1],[2,2],[5,5]],"regions":[{"indices":[[1,0],[2,0],[1,1],[0,0]],"type":"sum","target":9},{"indices":[[2,2],[3,2]],"type":"sum","target":10},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[2,1]],"type":"empty"}]},{"id":312,"constructors":"Generated","difficulty":"easy","dominoes":[[5,6],[5,5],[4,4],[0,3]],"regions":[{"indices":[[2,0],[2,1],[1,0]],"type":"sum","target":16},{"indices":[[2,2],[1,2],[1,1]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":4},{"indices":[[0,1]],"type":"sum","target":4}]},{"id":313,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[5,6],[4,6],[1,5]],"regions":[{"indices":[[1,2],[1,1],[1,3]],"type":"sum","target":11},{"indices":[[2,0],[1,0]],"type":"not_equal"},{"indices":[[0,0]],"type":"sum","target":6},{"indices":[[0,1]],"type":"empty"},{"indices":[[1,4]],"type":"empty"}]},{"id":314,"constructors":"Generated","difficulty":"easy","dominoes":[[2,6],[3,5],[2,4],[0,6]],"regions":[{"indices":[[3,0],[4,0],[2,0]],"type":"not_equal"},{"indices":[[0,0],[1,0]],"type":"sum","target":7},{"indices":[[0,3]],"type":"sum","target":2},{"indices":[[0,1]],"type":"empty"},{"indices":[[0,2]],"type":"empty"}]},{"id":315,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[0,3],[2,2],[0,2]],"regions":[{"indices":[[2,1],[2,2],[1,1],[2,0]],"type":"sum","target":7},{"indices":[[0,2],[0,1]],"type":"not_equal"},{"indices":[[3,0]],"type":"sum","target":2},{"indices":[[1,2]],"type":"empty"}]},{"id":316,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[2,6],[1,4],[5,5]],"regions":[{"indices":[[1,1],[1,2],[1,0],[2,2]],"type":"sum","target":15},{"indices":[[2,0]],"type":"greater","target":4},{"indices":[[2,3]],"type":"sum","target":1},{"indices":[[0,3]],"type":"sum","target":2},{"indices":[[0,2]],"type":"empty"}]},{"id":317,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[0,5],[0,0],[2,5]],"regions":[{"indices":[[0,0],[1,0],[0,1]],"type":"sum","target":4},{"indices":[[1,1],[2,1],[3,1]],"type":"sum","target":7},{"indices":[[3,2],[2,2]],"type":"sum","target":7}]},{"id":318,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[0,6],[4,4],[1,3]],"regions":[{"indices":[[3,1],[3,0],[2,1]],"type":"sum","target":11},{"indices":[[0,1],[0,0]],"type":"sum","target":7},{"indices":[[1,1]],"type":"sum","target":1},{"indices":[[1,0]],"type":"empty"},{"indices":[[2,0]],"type":"empty"}]},{"id":319,"constructors":"Generated","difficulty":"easy","dominoes":[[1,6],[1,4],[0,5],[0,3]],"regions":[{"indices":[[3,2],[3,3],[3,1]],"type":"not_equal"},{"indices":[[1,0],[0,0]],"type":"sum","target":7},{"indices":[[2,0]],"type":"sum","target":1},{"indices":[[3,0]],"type":"empty"},{"indices":[[4,1]],"type":"empty"}]},{"id":320,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[3,5],[3,3],[2,6]],"regions":[{"indices":[[3,0],[4,0],[2,0]],"type":"not_equal"},{"indices":[[4,1]],"type":"sum","target":6},{"indices":[[1,1]],"type":"sum","target":2},{"indices":[[0,1]],"type":"empty"},{"indices":[[0,2]],"type":"empty"},{"indices":[[2,1]],"type":"empty"}]},{"id":321,"constructors":"Generated","difficulty":"medium","dominoes":[[4,5],[4,4],[5,5],[4,6],[2,2]],"regions":[{"indices":[[1,2],[1,3],[2,2],[0,2]],"type":"sum","target":16},{"indices":[[2,0],[2,1]],"type":"sum","target":11},{"indices":[[3,0]],"type":"sum","target":4},{"indices":[[2,3],[2,4]],"type":"equals"},{"indices":[[0,3]],"type":"sum","target":2}]},{"id":322,"constructors":"Generated","difficulty":"medium","dominoes":[[3,3],[0,2],[1,4],[5,5],[0,6],[0,4]],"regions":[{"indices":[[2,3],[3,3],[2,2],[3,4]],"type":"sum","target":15},{"indices":[[1,2],[1,1],[2,1],[0,1]],"type":"sum","target":12},{"indices":[[3,0],[3,1]],"type":"sum","target":6},{"indices":[[2,0]],"type":"sum","target":0},{"indices":[[3,5]],"type":"sum","target":0}]},{"id":323,"constructors":"Generated","difficulty":"medium","dominoes":[[2,2],[1,6],[0,0],[3,6],[4,6]],"regions":[{"indices":[[1,0],[0,0],[1,1],[0,1]],"type":"sum","target":11},{"indices":[[3,2],[3,1],[2,2]],"type":"sum","target":7},{"indices":[[4,1]],"type":"sum","target":6},{"indices":[[2,1]],"type":"sum","target":0},{"indices":[[3,3]],"type":"sum","target":6}]},{"id":324,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[1,3],[0,0],[3,3],[0,2],[3,4],[1,2]],"regions":[{"indices":[[1,3],[1,2],[0,3],[0,2]],"type":"not_equal"},{"indices":[[2,2],[3,2],[2,1]],"type":"sum","target":9},{"indices":[[0,1],[1,1]],"type":"greater","target":3},{"indices":[[4,2],[4,3]],"type":"sum","target":0},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[3,1]],"type":"sum","target":3},{"indices":[[0,0]],"type":"empty"}]},{"id":325,"constructors":"Generated","difficulty":"medium","dominoes":[[4,6],[3,5],[2,3],[5,6],[2,5],[3,4]],"regions":[{"indices":[[0,3],[1,3],[0,2],[1,2]],"type":"not_equal"},{"indices":[[3,1],[2,1]],"type":"greater","target":7},{"indices":[[0,1],[0,0],[1,1]],"type":"sum","target":15},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[4,1]],"type":"sum","target":4},{"indices":[[2,2]],"type":"empty"}]},{"id":326,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[6,6],[4,5],[1,4],[0,0],[3,5],[0,6]],"regions":[{"indices":[[1,3],[1,2],[2,3]],"type":"not_equal"},{"indices":[[3,1],[3,2],[4,1]],"type":"sum","target":13},{"indices":[[3,0],[4,0]],"type":"sum","target":6},{"indices":[[0,4],[0,3]],"type":"sum","target":8},{"indices":[[3,3]],"type":"sum","target":0},{"indices":[[2,2]],"type":"sum","target":4},{"indices":[[2,1]],"type":"empty"},{"indices":[[2,4]],"type":"empty"}]},{"id":327,"constructors":"Generated","difficulty":"medium","dominoes":[[1,4],[1,5],[5,5],[3,6],[1,3],[1,6],[3,5]],"regions":[{"indices":[[0,3],[1,3],[0,2]],"type":"sum","target":7},{"indices":[[2,3],[3,3],[4,3]],"type":"not_equal"},{"indices":[[0,5],[0,4]],"type":"greater","target":7},{"indices":[[0,1],[1,1]],"type":"sum","target":7},{"indices":[[1,2]],"type":"sum","target":5},{"indices":[[1,0]],"type":"sum","target":3},{"indices":[[0,6]],"type":"empty"},{"indices":[[2,0]],"type":"empty"}]},{"id":328,"constructors":"Generated","difficulty":"medium","dominoes":[[1,3],[1,5],[2,4],[4,5],[0,4],[5,6],[0,1]],"regions":[{"indices":[[0,0],[0,1],[1,0],[1,1]],"type":"not_equal"},{"indices":[[2,3],[3,3]],"type":"sum","target":9},{"indices":[[3,4]],"type":"sum","target":0},{"indices":[[5,5],[5,4]],"type":"sum","target":1},{"indices":[[1,2]],"type":"sum","target":1},{"indices":[[0,2]],"type":"empty"},{"indices":[[1,3]],"type":"empty"},{"indices":[[4,3]],"type":"empty"},{"indices":[[5,3]],"type":"empty"}]},{"id":329,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[2,5],[0,0],[2,3],[1,3],[0,2]],"regions":[{"indices":[[4,2],[3,2],[4,1]],"type":"not_equal"},{"indices":[[1,1],[2,1]],"type":"sum","target":8},{"indices":[[3,1]],"type":"sum","target":0},{"indices":[[1,0]],"type":"sum","target":1},{"indices":[[2,0]],"type":"sum","target":2},{"indices":[[0,0]],"type":"empty"},{"indices":[[1,2]],"type":"empty"},{"indices":[[1,3]],"type":"empty"},{"indices":[[2,3]],"type":"empty"}]},{"id":330,"constructors":"Generated","difficulty":"medium","dominoes":[[1,1],[1,6],[5,5],[2,2],[2,5],[6,6],[1,4]],"regions":[{"indices":[[2,2],[2,3],[1,2],[2,1]],"type":"not_equal"},{"indices":[[0,3],[1,3],[0,2]],"type":"greater","target":10},{"indices":[[3,4],[2,4]],"type":"sum","target":8},{"indices":[[0,0],[0,1],[1,1]],"type":"sum","target":4},{"indices":[[2,5]],"type":"sum","target":5},{"indices":[[3,3]],"type":"sum","target":6}]},{"id":331,"constructors":"Generated","difficulty":"medium","dominoes":[[1,5],[2,4],[0,6],[6,6],[2,5]],"regions":[{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":13},{"indices":[[2,1],[3,1],[1,1]],"type":"sum","target":14},{"indices":[[3,2],[2,2]],"type":"equals"},{"indices":[[0,2],[0,3]],"type":"not_equal"}]},{"id":332,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[6,6],[0,5],[5,6],[3,3]],"regions":[{"indices":[[3,1],[3,0],[2,1],[4,1]],"type":"not_equal"},{"indices":[[1,2],[1,1],[0,2]],"type":"sum","target":15},{"indices":[[2,2]],"type":"sum","target":6},{"indices":[[0,3]],"type":"sum","target":6},{"indices":[[4,0]],"type":"sum","target":3}]},{"id":333,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[4,6],[2,4],[2,3],[2,6]],"regions":[{"indices":[[4,2],[3,2],[4,3]],"type":"less","target":11},{"indices":[[1,1],[2,1],[1,2],[3,1]],"type":"sum","target":13},{"indices":[[0,2],[0,3]],"type":"not_equal"},{"indices":[[2,0]],"type":"sum","target":6}]},{"id":334,"constructors":"Generated","difficulty":"medium","dominoes":[[0,6],[2,6],[0,3],[2,3],[1,5],[1,4],[0,5]],"regions":[{"indices":[[4,1],[4,2],[4,0],[3,1]],"type":"not_equal"},{"indices":[[0,1],[1,1],[0,2],[1,2]],"type":"sum","target":11},{"indices":[[0,3],[1,3]],"type":"sum","target":6},{"indices":[[2,2],[3,2]],"type":"sum","target":8},{"indices":[[3,0]],"type":"sum","target":5},{"indices":[[5,2]],"type":"sum","target":0}]},{"id":335,"constructors":"Generated","difficulty":"medium","dominoes":[[0,6],[6,6],[2,6],[4,4],[1,2],[0,2]],"regions":[{"indices":[[3,0],[3,1],[4,0],[2,1]],"type":"sum","target":11},{"indices":[[0,1],[1,1]],"type":"sum","target":6},{"indices":[[1,2],[1,3]],"type":"equals"},{"indices":[[5,1],[5,0]],"type":"sum","target":2},{"indices":[[1,0]],"type":"sum","target":6},{"indices":[[0,2]],"type":"empty"}]},{"id":336,"constructors":"Generated","difficulty":"medium","dominoes":[[0,6],[1,5],[0,3],[2,5],[0,2],[4,6]],"regions":[{"indices":[[0,3],[0,2],[1,3]],"type":"sum","target":7},{"indices":[[2,3],[2,2],[2,4],[2,1]],"type":"not_equal"},{"indices":[[0,1],[1,1]],"type":"sum","target":9},{"indices":[[1,0]],"type":"sum","target":0},{"indices":[[4,1]],"type":"sum","target":4},{"indices":[[3,1]],"type":"sum","target":6}]},{"id":337,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[1,4],[6,6],[3,6],[2,4]],"regions":[{"indices":[[1,2],[1,1],[0,2]],"type":"not_equal"},{"indices":[[0,0],[1,0]],"type":"sum","target":12},{"indices":[[0,3],[0,4]],"type":"sum","target":6},{"indices":[[2,1]],"type":"sum","target":1},{"indices":[[3,1]],"type":"less","target":5},{"indices":[[0,1]],"type":"empty"}]},{"id":338,"constructors":"Generated","difficulty":"medium","dominoes":[[2,6],[6,6],[4,4],[5,6],[3,5],[1,3]],"regions":[{"indices":[[3,2],[4,2],[3,1],[4,1]],"type":"sum","target":23},{"indices":[[1,0],[1,1],[2,0]],"type":"not_equal"},{"indices":[[3,0],[4,0]],"type":"equals"},{"indices":[[0,2],[0,1]],"type":"sum","target":8},{"indices":[[2,1]],"type":"sum","target":2}]},{"id":339,"constructors":"Generated","difficulty":"medium","dominoes":[[1,1],[1,5],[1,3],[0,5],[3,3],[5,5],[0,4]],"regions":[{"indices":[[1,5],[2,5],[1,4]],"type":"not_equal"},{"indices":[[2,2],[2,1],[1,2]],"type":"sum","target":11},{"indices":[[0,2],[0,3],[0,1]],"type":"sum","target":9},{"indices":[[1,1]],"type":"sum","target":1},{"indices":[[0,4]],"type":"sum","target":0},{"indices":[[1,0]],"type":"empty"},{"indices":[[1,3]],"type":"empty"},{"indices":[[2,4]],"type":"empty"}]},{"id":340,"constructors":"Generated","difficulty":"medium","dominoes":[[3,6],[2,3],[1,2],[0,0],[0,5],[0,4],[3,5]],"regions":[{"indices":[[1,1],[2,1],[0,1]],"type":"sum","target":4},{"indices":[[1,2],[2,2],[0,2]],"type":"not_equal"},{"indices":[[4,1],[3,1],[4,2]],"type":"sum","target":7},{"indices":[[3,0],[2,0]],"type":"sum","target":4},{"indices":[[2,5],[2,4]],"type":"sum","target":8},{"indices":[[2,3]],"type":"sum","target":3}]},{"id":341,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[2,4],[2,6],[0,0],[1,3],[0,5],[5,5],[0,4]],"regions":[{"indices":[[0,0],[0,1],[1,0],[1,1]],"type":"sum","target":11},{"indices":[[2,2],[2,3],[3,2]],"type":"not_equal"},{"indices":[[1,5],[2,5],[1,4]],"type":"sum","target":5},{"indices":[[3,1],[2,1]],"type":"sum","target":8},{"indices":[[0,2],[1,2]],"type":"sum","target":9},{"indices":[[2,4]],"type":"sum","target":2},{"indices":[[2,6]],"type":"sum","target":0}]},{"id":342,"constructors":"Generated","difficulty":"hard","dominoes":[[4,5],[3,4],[0,1],[5,6],[0,6],[4,4],[2,5],[3,3]],"regions":[{"indices":[[3,3],[2,3],[4,3]],"type":"sum","target":12},{"indices":[[1,0],[0,0],[1,1]],"type":"not_equal"},{"indices":[[2,1],[2,2],[3,1]],"type":"less","target":10},{"indices":[[4,4],[4,5]],"type":"equals"},{"indices":[[0,1]],"type":"greater","target":4},{"indices":[[2,4]],"type":"sum","target":2},{"indices":[[1,3],[1,2]],"type":"not_equal"},{"indices":[[2,5]],"type":"sum","target":5}]},{"id":343,"constructors":"Generated","difficulty":"hard","dominoes":[[2,3],[3,5],[1,4],[4,4],[2,4],[2,5],[0,0],[0,3]],"regions":[{"indices":[[3,2],[2,2],[3,3],[1,2]],"type":"sum","target":12},{"indices":[[3,0],[4,0],[2,0],[4,1]],"type":"sum","target":13},{"indices":[[1,3],[0,3],[2,3]],"type":"sum","target":10},{"indices":[[0,5],[1,5]],"type":"equals"},{"indices":[[0,4]],"type":"sum","target":2},{"indices":[[2,4]],"type":"sum","target":3},{"indices":[[2,1]],"type":"sum","target":2}]},{"id":344,"constructors":"Generated","difficulty":"hard","dominoes":[[2,2],[3,6],[0,3],[0,6],[1,4],[4,5],[0,5],[1,2]],"regions":[{"indices":[[3,3],[4,3],[2,3]],"type":"not_equal"},{"indices":[[0,1],[1,1],[0,0],[0,2]],"type":"sum","target":8},{"indices":[[2,2],[3,2]],"type":"sum","target":6},{"indices":[[5,2],[5,3],[6,2]],"type":"sum","target":10},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[2,1]],"type":"sum","target":6},{"indices":[[4,4],[5,4]],"type":"not_equal"}]},{"id":345,"constructors":"Generated","difficulty":"hard","dominoes":[[6,6],[1,5],[0,0],[1,2],[5,6],[1,4],[0,2],[2,2],[2,4],[5,5]],"regions":[{"indices":[[3,4],[3,5],[4,4],[3,3]],"type":"sum","target":12},{"indices":[[4,2],[4,3],[4,1]],"type":"not_equal"},{"indices":[[3,2],[3,1],[2,2],[2,1]],"type":"sum","target":9},{"indices":[[6,1],[5,1],[7,1]],"type":"sum","target":11},{"indices":[[1,2],[1,1]],"type":"sum","target":7},{"indices":[[0,3],[0,2]],"type":"less","target":7},{"indices":[[3,6]],"type":"sum","target":2},{"indices":[[1,0]],"type":"sum","target":6}]},{"id":346,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[1,6],[4,6],[0,1],[0,0],[0,5],[1,2],[3,3],[3,4]],"regions":[{"indices":[[2,4],[2,3],[2,5],[2,2]],"type":"sum","target":21},{"indices":[[0,3],[1,3],[0,4]],"type":"sum","target":7},{"indices":[[4,2],[3,2],[5,2],[3,1]],"type":"sum","target":5},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[3,3]],"type":"sum","target":5},{"indices":[[2,1]],"type":"sum","target":0},{"indices":[[3,5],[4,5]],"type":"equals"},{"indices":[[4,0],[3,0]],"type":"not_equal"}]},{"id":347,"constructors":"Generated","difficulty":"hard","dominoes":[[2,3],[0,5],[1,2],[4,4],[2,5],[2,4],[1,6],[6,6],[4,6]],"regions":[{"indices":[[1,2],[2,2],[0,2],[1,1]],"type":"sum","target":11},{"indices":[[3,2],[3,1],[3,3],[2,1]],"type":"sum","target":12},{"indices":[[2,0],[1,0],[3,0]],"type":"sum","target":14},{"indices":[[5,0],[6,0],[4,0]],"type":"sum","target":9},{"indices":[[5,1]],"type":"sum","target":2},{"indices":[[0,1]],"type":"less","target":5},{"indices":[[2,3]],"type":"sum","target":5},{"indices":[[7,0]],"type":"sum","target":6}]},{"id":348,"constructors":"Generated","difficulty":"hard","dominoes":[[6,6],[3,5],[5,5],[2,2],[4,6],[1,1],[4,4],[0,5],[3,6]],"regions":[{"indices":[[1,2],[1,3],[2,2]],"type":"sum","target":7},{"indices":[[2,1],[3,1],[1,1],[2,0]],"type":"sum","target":16},{"indices":[[6,2],[5,2],[6,3],[5,3]],"type":"sum","target":11},{"indices":[[3,2],[4,2]],"type":"not_equal"},{"indices":[[0,2],[0,1]],"type":"equals"},{"indices":[[4,1]],"type":"sum","target":4},{"indices":[[3,0]],"type":"sum","target":6},{"indices":[[1,4]],"type":"sum","target":5}]},{"id":349,"constructors":"Generated","difficulty":"hard","dominoes":[[2,2],[1,5],[0,0],[0,1],[2,6],[3,6],[1,6],[0,4],[3,5],[4,4]],"regions":[{"indices":[[4,4],[3,4],[4,3]],"type":"sum","target":12},{"indices":[[0,3],[0,4],[1,3]],"type":"sum","target":3},{"indices":[[2,3],[2,4],[3,3]],"type":"not_equal"},{"indices":[[0,2],[1,2]],"type":"sum","target":7},{"indices":[[1,1],[2,1]],"type":"sum","target":1},{"indices":[[1,5],[2,5]],"type":"sum","target":8},{"indices":[[3,0],[2,0]],"type":"sum","target":7},{"indices":[[3,1],[4,1]],"type":"not_equal"},{"indices":[[0,5]],"type":"sum","target":0}]},{"id":350,"constructors":"Generated","difficulty":"hard","dominoes":[[5,6],[1,4],[2,2],[0,4],[0,3],[0,1],[6,6],[3,6],[1,3],[0,2]],"regions":[{"indices":[[4,4],[4,3],[3,4]],"type":"sum","target":5},{"indices":[[3,3],[3,2],[2,2]],"type":"sum","target":4},{"indices":[[0,1],[1,1],[0,2]],"type":"sum","target":11},{"indices":[[7,3],[8,3]],"type":"sum","target":12},{"indices":[[5,3],[6,3]],"type":"sum","target":3},{"indices":[[2,0],[1,0]],"type":"not_equal"},{"indices":[[1,2]],"type":"sum","target":5},{"indices":[[2,4],[2,5]],"type":"not_equal"},{"indices":[[7,2]],"type":"empty"},{"indices":[[8,2]],"type":"empty"}]},{"id":351,"constructors":"Generated","difficulty":"hard","dominoes":[[1,5],[3,4],[0,5],[4,6],[2,3],[2,6],[1,6],[1,3],[3,3]],"regions":[{"indices":[[5,1],[4,1],[6,1],[3,1]],"type":"sum","target":13},{"indices":[[7,3],[6,3],[7,2]],"type":"not_equal"},{"indices":[[2,2],[3,2]],"type":"sum","target":4},{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":10},{"indices":[[6,2]],"type":"sum","target":6},{"indices":[[2,1]],"type":"greater","target":4},{"indices":[[1,1]],"type":"sum","target":3},{"indices":[[2,4],[2,3]],"type":"not_equal"},{"indices":[[3,3]],"type":"empty"}]},{"id":352,"constructors":"Generated","difficulty":"hard","dominoes":[[2,5],[0,5],[1,6],[2,4],[1,2],[2,2],[3,4],[0,6],[0,3],[0,0]],"regions":[{"indices":[[4,3],[4,4],[5,3]],"type":"less","target":10},{"indices":[[4,1],[4,0],[3,1],[3,0]],"type":"not_equal"},{"indices":[[0,2],[1,2],[0,3]],"type":"sum","target":7},{"indices":[[2,1],[2,2]],"type":"sum","target":5},{"indices":[[3,2],[3,3]],"type":"sum","target":11},{"indices":[[5,4]],"type":"sum","target":2},{"indices":[[1,4]],"type":"sum","target":0},{"indices":[[1,1]],"type":"sum","target":4},{"indices":[[4,5]],"type":"sum","target":2},{"indices":[[1,3]],"type":"empty"},{"indices":[[2,4]],"type":"empty"}]},{"id":353,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[0,1],[0,5],[3,4],[0,6],[1,6],[2,3],[0,0]],"regions":[{"indices":[[2,2],[2,1],[1,2],[2,3]],"type":"sum","target":7},{"indices":[[4,1],[5,1],[3,1]],"type":"not_equal"},{"indices":[[5,2],[6,2],[6,3]],"type":"sum","target":1},{"indices":[[3,0],[2,0]],"type":"sum","target":7},{"indices":[[0,2]],"type":"sum","target":3},{"indices":[[1,3],[1,4]],"type":"sum","target":5},{"indices":[[1,1]],"type":"sum","target":0}]},{"id":354,"constructors":"Generated","difficulty":"hard","dominoes":[[0,1],[5,6],[2,6],[0,5],[2,2],[1,3],[1,5],[2,5],[0,6]],"regions":[{"indices":[[4,3],[3,3],[4,4]],"type":"not_equal"},{"indices":[[1,3],[1,4],[1,2],[1,5]],"type":"sum","target":16},{"indices":[[3,2],[3,1],[2,2]],"type":"sum","target":12},{"indices":[[2,1],[2,0]],"type":"sum","target":3},{"indices":[[3,0]],"type":"sum","target":5},{"indices":[[0,6],[0,5]],"type":"equals"},{"indices":[[5,5]],"type":"sum","target":1},{"indices":[[4,1]],"type":"sum","target":0},{"indices":[[4,5]],"type":"empty"}]},{"id":355,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[3,6],[1,5],[0,2],[4,4],[2,4],[4,5],[0,4],[3,3]],"regions":[{"indices":[[5,0],[5,1],[4,0],[4,1]],"type":"sum","target":14},{"indices":[[4,3],[4,2],[3,3],[4,4]],"type":"sum","target":10},{"indices":[[2,1],[2,2]],"type":"sum","target":8},{"indices":[[1,3],[1,2]],"type":"not_equal"},{"indices":[[0,3],[0,2]],"type":"sum","target":6},{"indices":[[3,1]],"type":"sum","target":6},{"indices":[[5,2]],"type":"sum","target":0},{"indices":[[2,3]],"type":"sum","target":2},{"indices":[[1,4]],"type":"empty"}]},{"id":356,"constructors":"Generated","difficulty":"hard","dominoes":[[3,3],[3,4],[0,4],[2,4],[1,4],[0,3],[6,6],[0,0],[3,6],[1,5]],"regions":[{"indices":[[1,3],[2,3],[1,4]],"type":"not_equal"},{"indices":[[2,7],[2,8],[1,7],[2,9]],"type":"sum","target":15},{"indices":[[5,1],[5,0],[4,1],[6,0]],"type":"sum","target":6},{"indices":[[0,5],[1,5]],"type":"sum","target":4},{"indices":[[3,2],[3,3],[4,2]],"type":"sum","target":7},{"indices":[[4,3],[4,4]],"type":"sum","target":12},{"indices":[[1,6]],"type":"sum","target":4},{"indices":[[0,4]],"type":"sum","target":0}]},{"id":357,"constructors":"Generated","difficulty":"hard","dominoes":[[1,2],[3,6],[5,6],[5,5],[3,5],[6,6],[1,4],[2,4],[0,2]],"regions":[{"indices":[[5,3],[4,3],[6,3]],"type":"sum","target":7},{"indices":[[4,2],[4,1],[3,2],[3,1]],"type":"sum","target":21},{"indices":[[1,0],[1,1],[2,0],[0,1]],"type":"not_equal"},{"indices":[[2,1],[2,2]],"type":"greater","target":5},{"indices":[[5,1]],"type":"sum","target":6},{"indices":[[3,3],[2,3]],"type":"sum","target":6},{"indices":[[1,3]],"type":"sum","target":2},{"indices":[[1,2]],"type":"sum","target":4}]},{"id":358,"constructors":"Generated","difficulty":"hard","dominoes":[[2,6],[1,2],[3,3],[1,5],[5,5],[0,2],[0,4],[1,6]],"regions":[{"indices":[[3,3],[2,3],[4,3]],"type":"sum","target":11},{"indices":[[2,1],[2,2],[2,0]],"type":"not_equal"},{"indices":[[0,2],[1,2],[0,1],[1,1]],"type":"greater","target":11},{"indices":[[5,3],[5,4],[6,3]],"type":"sum","target":2},{"indices":[[6,4]],"type":"sum","target":4},{"indices":[[1,3]],"type":"sum","target":1},{"indices":[[1,0]],"type":"sum","target":3}]},{"id":359,"constructors":"Generated","difficulty":"hard","dominoes":[[0,3],[0,1],[5,5],[2,6],[1,6],[1,3],[4,4],[2,2],[1,1],[3,6]],"regions":[{"indices":[[3,3],[3,4],[2,3],[4,3]],"type":"not_equal"},{"indices":[[3,0],[3,1],[4,0],[2,0]],"type":"sum","target":14},{"indices":[[1,4],[2,4],[0,4],[1,3]],"type":"sum","target":8},{"indices":[[0,6],[1,6]],"type":"equals"},{"indices":[[2,2],[1,2]],"type":"sum","target":10},{"indices":[[0,5]],"type":"sum","target":4},{"indices":[[3,5]],"type":"sum","target":1},{"indices":[[2,1]],"type":"sum","target":2},{"indices":[[4,1]],"type":"sum","target":3}]},{"id":360,"constructors":"Generated","difficulty":"hard","dominoes":[[0,2],[1,5],[3,4],[4,6],[3,5],[1,4],[1,1],[0,6]],"regions":[{"indices":[[3,4],[3,3],[4,4],[3,2]],"type":"sum","target":15},{"indices":[[3,0],[3,1],[2,0],[4,1]],"type":"sum","target":6},{"indices":[[2,1],[1,1],[1,2]],"type":"not_equal"},{"indices":[[0,2],[0,3]],"type":"greater","target":5},{"indices":[[5,1]],"type":"sum","target":1},{"indices":[[4,6],[4,5]],"type":"sum","target":6}]},{"id":361,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[0,6],[3,3],[4,4]],"regions":[{"indices":[[0,2],[0,3],[0,1]],"type":"sum","target":9},{"indices":[[0,0]],"type":"sum","target":1},{"indices":[[1,3]],"type":"sum","target":3},{"indices":[[2,3],[2,4]],"type":"sum","target":8},{"indices":[[1,4]],"type":"empty"}]},{"id":362,"constructors":"Generated","difficulty":"easy","dominoes":[[2,6],[1,4],[2,5],[0,6]],"regions":[{"indices":[[1,1],[1,2],[1,0],[2,1]],"type":"sum","target":13},{"indices":[[0,2],[0,1]],"type":"not_equal"},{"indices":[[2,0]],"type":"sum","target":5},{"indices":[[1,3]],"type":"sum","target":2}]},{"id":363,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[0,3],[3,6],[0,5]],"regions":[{"indices":[[1,1],[0,1],[1,2],[1,0]],"type":"not_equal"},{"indices":[[0,3],[0,2]],"type":"sum","target":3},{"indices":[[2,0]],"type":"sum","target":5},{"indices":[[2,2]],"type":"empty"}]},{"id":364,"constructors":"Generated","difficulty":"easy","dominoes":[[0,4],[1,3],[3,3],[0,3]],"regions":[{"indices":[[1,1],[2,1],[0,1],[1,2]],"type":"not_equal"},{"indices":[[2,0],[1,0]],"type":"sum","target":3},{"indices":[[3,1]],"type":"sum","target":3},{"indices":[[0,2]],"type":"empty"}]},{"id":365,"constructors":"Generated","difficulty":"easy","dominoes":[[0,0],[2,2],[3,5],[5,5]],"regions":[{"indices":[[0,2],[0,1],[1,2],[1,1]],"type":"sum","target":8},{"indices":[[2,1],[2,0]],"type":"not_equal"},{"indices":[[2,2]],"type":"sum","target":2},{"indices":[[1,0]],"type":"empty"}]},{"id":366,"constructors":"Generated","difficulty":"easy","dominoes":[[0,4],[0,0],[4,5],[1,5]],"regions":[{"indices":[[2,1],[1,1],[3,1]],"type":"sum","target":5},{"indices":[[1,3],[1,2]],"type":"sum","target":6},{"indices":[[4,1]],"type":"sum","target":4},{"indices":[[0,0]],"type":"empty"},{"indices":[[1,0]],"type":"empty"}]},{"id":367,"constructors":"Generated","difficulty":"easy","dominoes":[[0,4],[0,6],[5,6],[3,3]],"regions":[{"indices":[[2,1],[2,2],[1,1]],"type":"sum","target":9},{"indices":[[2,3]],"type":"sum","target":3},{"indices":[[1,0]],"type":"sum","target":0},{"indices":[[3,1]],"type":"sum","target":6},{"indices":[[0,0]],"type":"empty"},{"indices":[[3,2]],"type":"empty"}]},{"id":368,"constructors":"Generated","difficulty":"easy","dominoes":[[2,2],[0,4],[0,6],[2,4]],"regions":[{"indices":[[1,0],[1,1],[2,1],[0,1]],"type":"not_equal"},{"indices":[[3,1],[3,2],[2,2]],"type":"sum","target":6},{"indices":[[0,2]],"type":"less","target":5}]},{"id":369,"constructors":"Generated","difficulty":"easy","dominoes":[[3,5],[0,3],[2,3],[4,5]],"regions":[{"indices":[[2,1],[1,1],[2,2],[2,0]],"type":"not_equal"},{"indices":[[0,1],[0,2]],"type":"sum","target":8},{"indices":[[3,2]],"type":"less","target":5},{"indices":[[3,0]],"type":"empty"}]},{"id":370,"constructors":"Generated","difficulty":"easy","dominoes":[[1,1],[4,4],[0,2],[0,0]],"regions":[{"indices":[[1,0],[0,0],[1,1]],"type":"sum","target":6},{"indices":[[2,2],[1,2]],"type":"not_equal"},{"indices":[[0,1]],"type":"sum","target":4},{"indices":[[3,1],[2,1]],"type":"sum","target":0}]},{"id":371,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[5,5],[1,4],[2,4]],"regions":[{"indices":[[1,0],[1,1],[0,0],[2,0]],"type":"sum","target":12},{"indices":[[3,0]],"type":"greater","target":4},{"indices":[[2,2],[2,1]],"type":"not_equal"},{"indices":[[0,1]],"type":"empty"}]},{"id":372,"constructors":"Generated","difficulty":"easy","dominoes":[[0,1],[1,5],[4,5],[3,6]],"regions":[{"indices":[[1,6],[1,5],[1,4]],"type":"not_equal"},{"indices":[[0,0],[0,1],[0,2]],"type":"sum","target":2},{"indices":[[1,2],[1,3]],"type":"sum","target":10}]},{"id":373,"constructors":"Generated","difficulty":"easy","dominoes":[[0,5],[3,4],[3,6],[3,3]],"regions":[{"indices":[[1,1],[2,1],[0,1],[1,0]],"type":"sum","target":12},{"indices":[[2,2]],"type":"sum","target":3},{"indices":[[0,0]],"type":"sum","target":6},{"indices":[[3,0]],"type":"sum","target":3},{"indices":[[2,0]],"type":"empty"}]},{"id":374,"constructors":"Generated","difficulty":"easy","dominoes":[[4,4],[0,5],[2,3],[0,4]],"regions":[{"indices":[[1,0],[0,0],[0,1],[0,2]],"type":"sum","target":12},{"indices":[[1,3],[0,3]],"type":"sum","target":5},{"indices":[[2,2]],"type":"sum","target":5},{"indices":[[1,2]],"type":"empty"}]},{"id":375,"constructors":"Generated","difficulty":"easy","dominoes":[[6,6],[2,2],[3,6],[3,4]],"regions":[{"indices":[[1,1],[1,0],[2,1]],"type":"sum","target":7},{"indices":[[0,1],[0,0]],"type":"equals"},{"indices":[[0,2],[0,3]],"type":"sum","target":9},{"indices":[[2,0]],"type":"empty"}]},{"id":376,"constructors":"Generated","difficulty":"easy","dominoes":[[5,6],[2,5],[0,0],[0,5]],"regions":[{"indices":[[1,1],[1,0],[0,1],[1,2]],"type":"sum","target":16},{"indices":[[1,3],[1,4],[1,5]],"type":"sum","target":5},{"indices":[[0,2]],"type":"sum","target":2}]},{"id":377,"constructors":"Generated","difficulty":"easy","dominoes":[[0,4],[5,5],[1,1],[4,5]],"regions":[{"indices":[[2,2],[2,3],[2,1],[3,1]],"type":"sum","target":11},{"indices":[[0,0],[0,1]],"type":"sum","target":4},{"indices":[[1,0],[2,0]],"type":"equals"}]},{"id":378,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[0,0],[0,4],[5,5]],"regions":[{"indices":[[2,3],[1,3],[2,4]],"type":"not_equal"},{"indices":[[0,2],[1,2],[0,1]],"type":"sum","target":3},{"indices":[[0,0]],"type":"sum","target":1},{"indices":[[3,4]],"type":"sum","target":5}]},{"id":379,"constructors":"Generated","difficulty":"easy","dominoes":[[1,4],[6,6],[0,6],[4,6]],"regions":[{"indices":[[3,1],[3,0],[4,1],[2,1]],"type":"sum","target":16},{"indices":[[0,2],[0,1]],"type":"not_equal"},{"indices":[[1,1]],"type":"sum","target":6},{"indices":[[4,0]],"type":"empty"}]},{"id":380,"constructors":"Generated","difficulty":"easy","dominoes":[[0,3],[4,4],[1,6],[6,6]],"regions":[{"indices":[[1,0],[2,0],[0,0]],"type":"sum","target":9},{"indices":[[0,1]],"type":"sum","target":6},{"indices":[[3,0],[3,1]],"type":"equals"},{"indices":[[4,1]],"type":"sum","target":6},{"indices":[[5,1]],"type":"empty"}]},{"id":381,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[1,6],[0,0],[0,5]],"regions":[{"indices":[[1,3],[1,4],[1,2],[1,1]],"type":"not_equal"},{"indices":[[2,0],[1,0]],"type":"sum","target":0},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[0,0]],"type":"sum","target":1}]},{"id":382,"constructors":"Generated","difficulty":"easy","dominoes":[[2,3],[0,5],[2,6],[3,5]],"regions":[{"indices":[[2,0],[1,0],[1,1]],"type":"sum","target":8},{"indices":[[1,3],[2,3]],"type":"sum","target":8},{"indices":[[0,2],[0,1]],"type":"sum","target":8},{"indices":[[1,2]],"type":"empty"}]},{"id":383,"constructors":"Generated","difficulty":"easy","dominoes":[[2,3],[1,2],[6,6],[1,3]],"regions":[{"indices":[[1,1],[1,2],[0,1],[1,3]],"type":"sum","target":11},{"indices":[[2,5],[1,5],[1,4]],"type":"not_equal"},{"indices":[[0,0]],"type":"sum","target":3}]},{"id":384,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[0,3],[1,2],[6,6]],"regions":[{"indices":[[0,2],[0,3],[1,2],[1,1]],"type":"not_equal"},{"indices":[[2,0],[2,1],[3,0]],"type":"sum","target":10},{"indices":[[3,1]],"type":"sum","target":6}]},{"id":385,"constructors":"Generated","difficulty":"easy","dominoes":[[4,4],[5,6],[6,6],[1,2]],"regions":[{"indices":[[3,2],[3,3],[2,2]],"type":"sum","target":9},{"indices":[[1,2],[1,1]],"type":"not_equal"},{"indices":[[0,0]],"type":"sum","target":6},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[0,1]],"type":"empty"}]},{"id":386,"constructors":"Generated","difficulty":"easy","dominoes":[[2,6],[1,5],[0,5],[0,6]],"regions":[{"indices":[[3,0],[3,1],[2,0],[2,1]],"type":"sum","target":16},{"indices":[[0,1],[0,0]],"type":"sum","target":8},{"indices":[[1,1],[1,0]],"type":"sum","target":1}]},{"id":387,"constructors":"Generated","difficulty":"easy","dominoes":[[2,4],[0,2],[1,2],[1,1]],"regions":[{"indices":[[1,2],[1,3],[1,1]],"type":"sum","target":4},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[0,2],[0,1]],"type":"sum","target":3},{"indices":[[2,2]],"type":"empty"},{"indices":[[3,2]],"type":"empty"}]},{"id":388,"constructors":"Generated","difficulty":"easy","dominoes":[[4,5],[3,6],[3,4],[2,6]],"regions":[{"indices":[[1,0],[2,0],[0,0]],"type":"sum","target":17},{"indices":[[3,0]],"type":"sum","target":2},{"indices":[[1,2],[1,1]],"type":"sum","target":6},{"indices":[[1,3]],"type":"less","target":5},{"indices":[[0,1]],"type":"empty"}]},{"id":389,"constructors":"Generated","difficulty":"easy","dominoes":[[6,6],[2,6],[3,5],[2,2]],"regions":[{"indices":[[2,1],[2,2],[1,1]],"type":"not_equal"},{"indices":[[2,3],[2,4]],"type":"sum","target":8},{"indices":[[0,0]],"type":"sum","target":2},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[0,1]],"type":"empty"}]},{"id":390,"constructors":"Generated","difficulty":"easy","dominoes":[[5,5],[2,4],[0,0],[6,6]],"regions":[{"indices":[[3,0],[3,1],[2,0]],"type":"sum","target":12},{"indices":[[2,1],[1,1]],"type":"not_equal"},{"indices":[[1,0]],"type":"sum","target":0},{"indices":[[0,2]],"type":"sum","target":5},{"indices":[[0,1]],"type":"empty"}]},{"id":391,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[0,5],[5,6],[0,1]],"regions":[{"indices":[[0,0],[1,0],[0,1],[1,1]],"type":"sum","target":4},{"indices":[[1,4],[0,4],[0,3]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":5}]},{"id":392,"constructors":"Generated","difficulty":"easy","dominoes":[[4,4],[2,2],[0,4],[1,2]],"regions":[{"indices":[[1,1],[1,2],[1,0],[0,1]],"type":"sum","target":10},{"indices":[[1,3],[1,4]],"type":"sum","target":3},{"indices":[[0,0]],"type":"sum","target":4},{"indices":[[0,2]],"type":"empty"}]},{"id":393,"constructors":"Generated","difficulty":"easy","dominoes":[[4,5],[0,4],[3,3],[0,0]],"regions":[{"indices":[[2,0],[1,0],[1,1],[0,1]],"type":"sum","target":9},{"indices":[[1,2],[2,2],[0,2]],"type":"not_equal"},{"indices":[[2,3]],"type":"sum","target":3}]},{"id":394,"constructors":"Generated","difficulty":"easy","dominoes":[[4,6],[3,5],[1,6],[6,6]],"regions":[{"indices":[[3,2],[3,1],[2,1]],"type":"greater","target":10},{"indices":[[2,0],[1,0],[1,1]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":6},{"indices":[[0,1]],"type":"empty"}]},{"id":395,"constructors":"Generated","difficulty":"easy","dominoes":[[5,5],[3,5],[2,6],[0,3]],"regions":[{"indices":[[0,1],[0,2],[1,1]],"type":"sum","target":13},{"indices":[[0,4],[0,3],[1,4]],"type":"sum","target":11},{"indices":[[1,0]],"type":"greater","target":4},{"indices":[[1,5]],"type":"empty"}]},{"id":396,"constructors":"Generated","difficulty":"easy","dominoes":[[6,6],[1,3],[4,5],[0,2]],"regions":[{"indices":[[3,3],[3,4],[3,2]],"type":"not_equal"},{"indices":[[0,0],[1,0]],"type":"sum","target":12},{"indices":[[2,0],[3,0]],"type":"sum","target":4},{"indices":[[3,1]],"type":"less","target":5}]},{"id":397,"constructors":"Generated","difficulty":"easy","dominoes":[[3,4],[0,3],[4,4],[4,6]],"regions":[{"indices":[[0,2],[0,1],[1,1]],"type":"not_equal"},{"indices":[[2,1],[2,2]],"type":"sum","target":6},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[2,0]],"type":"empty"},{"indices":[[3,2]],"type":"empty"}]},{"id":398,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[1,3],[4,6],[1,6]],"regions":[{"indices":[[1,0],[2,0],[0,0]],"type":"equals"},{"indices":[[1,2],[2,2]],"type":"sum","target":10},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[1,1]],"type":"empty"},{"indices":[[2,1]],"type":"empty"}]},{"id":399,"constructors":"Generated","difficulty":"easy","dominoes":[[1,3],[0,0],[3,6],[4,5]],"regions":[{"indices":[[1,0],[2,0],[1,1]],"type":"not_equal"},{"indices":[[2,2],[2,1]],"type":"sum","target":0},{"indices":[[4,0]],"type":"sum","target":5},{"indices":[[0,1]],"type":"empty"},{"indices":[[3,0]],"type":"empty"}]},{"id":400,"constructors":"Generated","difficulty":"easy","dominoes":[[3,3],[0,1],[0,3],[3,6]],"regions":[{"indices":[[1,2],[2,2],[0,2]],"type":"equals"},{"indices":[[2,1],[2,0],[1,1]],"type":"sum","target":4},{"indices":[[1,0]],"type":"sum","target":0},{"indices":[[0,1]],"type":"sum","target":6}]},{"id":401,"constructors":"Generated","difficulty":"easy","dominoes":[[5,6],[1,3],[2,3],[0,0]],"regions":[{"indices":[[2,0],[1,0],[2,1],[0,0]],"type":"not_equal"},{"indices":[[0,1],[0,2]],"type":"sum","target":5},{"indices":[[2,2],[3,2]],"type":"sum","target":0}]},{"id":402,"constructors":"Generated","difficulty":"easy","dominoes":[[0,2],[6,6],[2,3],[5,6]],"regions":[{"indices":[[1,0],[2,0],[1,1],[0,0]],"type":"not_equal"},{"indices":[[0,2],[0,3]],"type":"sum","target":11},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[1,2]],"type":"empty"}]},{"id":403,"constructors":"Generated","difficulty":"easy","dominoes":[[0,5],[4,5],[1,5],[1,1]],"regions":[{"indices":[[0,1],[1,1],[0,2],[0,0]],"type":"sum","target":10},{"indices":[[1,2],[2,2],[2,1]],"type":"sum","target":7},{"indices":[[1,0]],"type":"sum","target":5}]},{"id":404,"constructors":"Generated","difficulty":"easy","dominoes":[[0,2],[0,3],[2,4],[0,5]],"regions":[{"indices":[[2,3],[2,2],[2,1],[1,1]],"type":"sum","target":8},{"indices":[[2,0],[1,0]],"type":"not_equal"},{"indices":[[0,1],[0,2]],"type":"sum","target":2}]},{"id":405,"constructors":"Generated","difficulty":"easy","dominoes":[[0,0],[1,3],[4,5],[0,5]],"regions":[{"indices":[[2,0],[3,0],[2,1],[1,1]],"type":"sum","target":9},{"indices":[[2,2],[2,3]],"type":"sum","target":5},{"indices":[[0,2],[0,1]],"type":"sum","target":4}]},{"id":406,"constructors":"Generated","difficulty":"easy","dominoes":[[0,3],[4,4],[2,5],[1,3]],"regions":[{"indices":[[1,1],[0,1],[2,1]],"type":"sum","target":8},{"indices":[[1,4],[1,3]],"type":"sum","target":7},{"indices":[[1,2],[0,2]],"type":"not_equal"},{"indices":[[2,0]],"type":"sum","target":0}]},{"id":407,"constructors":"Generated","difficulty":"easy","dominoes":[[5,5],[6,6],[1,4],[1,5]],"regions":[{"indices":[[1,1],[1,0],[2,1],[0,1]],"type":"not_equal"},{"indices":[[2,2],[3,2],[4,2]],"type":"less","target":13},{"indices":[[0,0]],"type":"sum","target":6}]},{"id":408,"constructors":"Generated","difficulty":"easy","dominoes":[[4,4],[0,6],[1,2],[2,5]],"regions":[{"indices":[[0,1],[1,1],[0,2],[2,1]],"type":"sum","target":11},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[2,2]],"type":"sum","target":6},{"indices":[[4,2]],"type":"sum","target":1},{"indices":[[3,2]],"type":"empty"}]},{"id":409,"constructors":"Generated","difficulty":"easy","dominoes":[[5,5],[2,3],[0,6],[5,6]],"regions":[{"indices":[[2,1],[1,1],[2,0],[1,0]],"type":"sum","target":21},{"indices":[[0,1],[0,2],[0,0]],"type":"sum","target":11},{"indices":[[0,3]],"type":"sum","target":0}]},{"id":410,"constructors":"Generated","difficulty":"easy","dominoes":[[4,6],[1,2],[0,5],[5,6]],"regions":[{"indices":[[0,2],[0,3],[0,1],[0,4]],"type":"not_equal"},{"indices":[[1,1],[1,0],[0,0]],"type":"sum","target":11},{"indices":[[1,4]],"type":"sum","target":2}]},{"id":411,"constructors":"Generated","difficulty":"medium","dominoes":[[6,6],[3,5],[3,6],[1,4],[1,6],[1,2],[1,5]],"regions":[{"indices":[[1,3],[1,4],[1,2],[0,3]],"type":"sum","target":16},{"indices":[[0,5],[0,4],[0,6]],"type":"sum","target":7},{"indices":[[4,0],[3,0]],"type":"sum","target":5},{"indices":[[2,2],[2,3]],"type":"not_equal"},{"indices":[[3,1],[2,1]],"type":"sum","target":9},{"indices":[[0,2]],"type":"empty"}]},{"id":412,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[2,3],[3,6],[2,4],[3,4],[3,3]],"regions":[{"indices":[[1,2],[1,1],[0,2]],"type":"sum","target":9},{"indices":[[2,2],[2,1]],"type":"sum","target":5},{"indices":[[1,0],[0,0]],"type":"not_equal"},{"indices":[[3,1],[3,0]],"type":"sum","target":7},{"indices":[[0,3]],"type":"sum","target":3},{"indices":[[0,1]],"type":"empty"},{"indices":[[2,0]],"type":"empty"}]},{"id":413,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[1,2],[3,6],[2,3],[4,6],[2,4]],"regions":[{"indices":[[0,3],[1,3],[0,4],[2,3]],"type":"sum","target":14},{"indices":[[2,1],[2,0],[1,1]],"type":"not_equal"},{"indices":[[1,2]],"type":"sum","target":2},{"indices":[[3,3]],"type":"sum","target":2},{"indices":[[0,1]],"type":"sum","target":4},{"indices":[[3,1]],"type":"sum","target":3},{"indices":[[1,0]],"type":"empty"}]},{"id":414,"constructors":"Generated","difficulty":"medium","dominoes":[[5,6],[5,5],[0,5],[1,4],[4,6]],"regions":[{"indices":[[2,3],[2,2],[2,4]],"type":"sum","target":10},{"indices":[[1,0],[0,0],[2,0]],"type":"sum","target":15},{"indices":[[3,2],[4,2]],"type":"sum","target":5},{"indices":[[2,1]],"type":"sum","target":5},{"indices":[[0,1]],"type":"sum","target":6}]},{"id":415,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[4,5],[2,6],[0,2],[1,1]],"regions":[{"indices":[[0,3],[0,2],[0,4]],"type":"not_equal"},{"indices":[[1,4],[1,5],[2,4]],"type":"sum","target":9},{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":2},{"indices":[[0,5]],"type":"sum","target":1}]},{"id":416,"constructors":"Generated","difficulty":"medium","dominoes":[[2,3],[4,6],[2,2],[2,5],[2,6]],"regions":[{"indices":[[3,3],[3,2],[2,3],[2,2]],"type":"not_equal"},{"indices":[[1,2],[1,1],[0,2],[1,3]],"type":"less","target":17},{"indices":[[0,1]],"type":"sum","target":6},{"indices":[[1,0]],"type":"sum","target":3}]},{"id":417,"constructors":"Generated","difficulty":"medium","dominoes":[[2,6],[3,6],[0,3],[0,2],[4,4],[1,5]],"regions":[{"indices":[[1,2],[2,2],[1,1],[1,3]],"type":"not_equal"},{"indices":[[3,0],[3,1]],"type":"sum","target":6},{"indices":[[4,1]],"type":"sum","target":4},{"indices":[[2,0],[2,1]],"type":"sum","target":5},{"indices":[[1,0]],"type":"sum","target":6},{"indices":[[0,3]],"type":"empty"},{"indices":[[0,4]],"type":"empty"}]},{"id":418,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[1,6],[0,4],[0,3],[2,6],[0,1],[1,3]],"regions":[{"indices":[[3,3],[4,3],[3,2],[5,3]],"type":"sum","target":5},{"indices":[[1,0],[1,1],[0,0]],"type":"sum","target":12},{"indices":[[2,1],[3,1]],"type":"sum","target":6},{"indices":[[0,2],[1,2],[0,1]],"type":"not_equal"},{"indices":[[4,1]],"type":"sum","target":4},{"indices":[[2,2]],"type":"sum","target":1}]},{"id":419,"constructors":"Generated","difficulty":"medium","dominoes":[[1,1],[1,4],[1,3],[4,5],[1,5],[2,4]],"regions":[{"indices":[[0,3],[1,3],[0,2],[2,3]],"type":"sum","target":11},{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":7},{"indices":[[1,2],[2,2]],"type":"sum","target":8},{"indices":[[0,0],[0,1]],"type":"equals"},{"indices":[[3,0]],"type":"sum","target":4}]},{"id":420,"constructors":"Generated","difficulty":"medium","dominoes":[[0,2],[0,1],[2,3],[3,5],[0,4],[3,6],[4,5]],"regions":[{"indices":[[0,2],[1,2],[0,1]],"type":"not_equal"},{"indices":[[3,4],[2,4],[4,4]],"type":"sum","target":7},{"indices":[[1,0],[1,1],[0,0]],"type":"sum","target":9},{"indices":[[1,5],[1,4]],"type":"sum","target":8},{"indices":[[2,2]],"type":"sum","target":1},{"indices":[[2,3]],"type":"sum","target":2},{"indices":[[2,1]],"type":"empty"}]},{"id":421,"constructors":"Generated","difficulty":"medium","dominoes":[[5,6],[1,1],[2,6],[0,2],[3,5]],"regions":[{"indices":[[3,0],[3,1],[2,0],[2,1]],"type":"sum","target":10},{"indices":[[1,1],[0,1],[1,2]],"type":"not_equal"},{"indices":[[2,3],[2,2]],"type":"sum","target":2},{"indices":[[0,2]],"type":"sum","target":6}]},{"id":422,"constructors":"Generated","difficulty":"medium","dominoes":[[2,5],[1,6],[0,6],[3,6],[5,6],[0,3],[2,3]],"regions":[{"indices":[[1,2],[1,1],[2,2],[1,0]],"type":"sum","target":12},{"indices":[[5,0],[4,0],[5,1]],"type":"not_equal"},{"indices":[[3,4],[3,3]],"type":"sum","target":11},{"indices":[[2,3],[2,4]],"type":"sum","target":9},{"indices":[[2,0]],"type":"sum","target":6},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[3,0]],"type":"empty"}]},{"id":423,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[2,2],[3,5],[1,1],[1,3],[6,6]],"regions":[{"indices":[[1,1],[1,2],[1,0],[1,3]],"type":"not_equal"},{"indices":[[3,3],[2,3],[4,3]],"type":"sum","target":7},{"indices":[[0,2],[0,3]],"type":"sum","target":4},{"indices":[[1,5]],"type":"sum","target":6},{"indices":[[1,4]],"type":"sum","target":6},{"indices":[[2,0]],"type":"empty"}]},{"id":424,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[2,4],[5,6],[2,5],[0,3],[1,1],[3,6]],"regions":[{"indices":[[0,2],[0,3],[1,2],[0,1]],"type":"sum","target":13},{"indices":[[1,0],[1,1],[0,0]],"type":"sum","target":3},{"indices":[[4,1],[3,1]],"type":"sum","target":5},{"indices":[[3,2]],"type":"sum","target":4},{"indices":[[2,1]],"type":"sum","target":0},{"indices":[[5,1]],"type":"sum","target":6},{"indices":[[0,4]],"type":"empty"},{"indices":[[1,3]],"type":"empty"}]},{"id":425,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[6,6],[3,5],[3,4],[1,2]],"regions":[{"indices":[[0,4],[1,4],[0,3]],"type":"sum","target":15},{"indices":[[1,1],[1,0]],"type":"sum","target":6},{"indices":[[2,1],[2,0]],"type":"sum","target":4},{"indices":[[0,2],[1,2],[1,3]],"type":"not_equal"}]},{"id":426,"constructors":"Generated","difficulty":"medium","dominoes":[[5,6],[1,1],[3,3],[4,6],[0,2],[3,6],[0,0]],"regions":[{"indices":[[3,4],[3,5],[2,4]],"type":"not_equal"},{"indices":[[0,1],[1,1],[0,0]],"type":"sum","target":12},{"indices":[[2,1],[2,2],[1,2]],"type":"sum","target":3},{"indices":[[3,6],[2,6]],"type":"sum","target":3},{"indices":[[1,4]],"type":"sum","target":3},{"indices":[[1,3]],"type":"empty"},{"indices":[[2,5]],"type":"empty"}]},{"id":427,"constructors":"Generated","difficulty":"medium","dominoes":[[1,2],[0,0],[1,4],[2,5],[0,4],[2,2],[2,6]],"regions":[{"indices":[[4,6],[4,5],[5,6],[3,5]],"type":"sum","target":12},{"indices":[[2,3],[2,4],[3,3],[2,2]],"type":"not_equal"},{"indices":[[1,1],[2,1],[1,0]],"type":"sum","target":1},{"indices":[[3,4]],"type":"sum","target":4},{"indices":[[2,5]],"type":"sum","target":2},{"indices":[[0,0]],"type":"sum","target":2}]},{"id":428,"constructors":"Generated","difficulty":"medium","dominoes":[[3,6],[2,3],[2,5],[4,6],[0,1]],"regions":[{"indices":[[3,0],[2,0],[3,1]],"type":"not_equal"},{"indices":[[0,4],[0,3]],"type":"sum","target":8},{"indices":[[1,1],[1,0],[1,2]],"type":"sum","target":8},{"indices":[[0,2]],"type":"sum","target":5},{"indices":[[1,4]],"type":"less","target":5}]},{"id":429,"constructors":"Generated","difficulty":"medium","dominoes":[[3,4],[0,0],[4,6],[2,2],[4,5],[1,2],[6,6]],"regions":[{"indices":[[3,5],[3,4],[4,5]],"type":"not_equal"},{"indices":[[3,2],[2,2],[3,3]],"type":"sum","target":15},{"indices":[[0,2],[1,2]],"type":"sum","target":6},{"indices":[[1,1],[2,1]],"type":"sum","target":7},{"indices":[[3,0],[2,0]],"type":"less","target":7},{"indices":[[4,4]],"type":"sum","target":2},{"indices":[[0,3]],"type":"empty"}]},{"id":430,"constructors":"Generated","difficulty":"medium","dominoes":[[2,6],[2,5],[1,6],[4,4],[1,1],[1,2],[0,3]],"regions":[{"indices":[[2,0],[2,1],[1,0],[3,1]],"type":"not_equal"},{"indices":[[0,1],[0,2],[1,1],[0,0]],"type":"sum","target":14},{"indices":[[3,3],[2,3],[3,4]],"type":"sum","target":7},{"indices":[[0,3]],"type":"sum","target":6},{"indices":[[4,1]],"type":"sum","target":1},{"indices":[[2,2]],"type":"sum","target":4}]},{"id":431,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[0,4],[0,1],[2,3],[1,3],[5,6],[0,0]],"regions":[{"indices":[[3,3],[2,3],[3,2],[1,3]],"type":"not_equal"},{"indices":[[3,1],[3,0],[2,1]],"type":"sum","target":4},{"indices":[[2,0],[1,0],[1,1]],"type":"sum","target":7},{"indices":[[2,2],[1,2]],"type":"sum","target":6},{"indices":[[0,1],[0,0]],"type":"sum","target":6}]},{"id":432,"constructors":"Generated","difficulty":"medium","dominoes":[[4,5],[0,1],[1,1],[0,5],[0,6],[0,0]],"regions":[{"indices":[[2,0],[2,1],[3,0]],"type":"sum","target":7},{"indices":[[1,4],[2,4],[1,3]],"type":"sum","target":5},{"indices":[[1,1],[1,2],[0,1]],"type":"not_equal"},{"indices":[[2,3],[2,2]],"type":"equals"},{"indices":[[3,1]],"type":"sum","target":1}]},{"id":433,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[4,6],[3,3],[6,6],[0,6]],"regions":[{"indices":[[2,2],[2,1],[1,2],[3,2]],"type":"sum","target":17},{"indices":[[1,4],[1,3],[1,5]],"type":"less","target":11},{"indices":[[0,3],[0,2]],"type":"sum","target":12},{"indices":[[2,0]],"type":"sum","target":0}]},{"id":434,"constructors":"Generated","difficulty":"medium","dominoes":[[4,6],[5,6],[0,6],[1,1],[1,4],[4,4]],"regions":[{"indices":[[1,2],[1,3],[1,1]],"type":"sum","target":13},{"indices":[[2,2],[2,1],[2,3]],"type":"not_equal"},{"indices":[[0,1],[0,2]],"type":"sum","target":6},{"indices":[[1,4]],"type":"sum","target":4},{"indices":[[3,3]],"type":"sum","target":4},{"indices":[[2,0],[1,0]],"type":"equals"}]},{"id":435,"constructors":"Generated","difficulty":"medium","dominoes":[[5,5],[1,1],[2,3],[0,5],[1,2]],"regions":[{"indices":[[4,2],[4,3],[3,2]],"type":"sum","target":5},{"indices":[[2,2],[1,2],[1,1]],"type":"sum","target":4},{"indices":[[4,4]],"type":"sum","target":1},{"indices":[[0,1],[0,0]],"type":"equals"},{"indices":[[5,2]],"type":"sum","target":5}]},{"id":436,"constructors":"Generated","difficulty":"medium","dominoes":[[0,5],[0,1],[4,6],[2,2],[1,4]],"regions":[{"indices":[[2,2],[2,1],[3,2],[1,2]],"type":"sum","target":12},{"indices":[[0,2],[0,1],[0,3]],"type":"sum","target":1},{"indices":[[3,3]],"type":"sum","target":1},{"indices":[[0,0]],"type":"greater","target":4},{"indices":[[1,1]],"type":"sum","target":6}]},{"id":437,"constructors":"Generated","difficulty":"medium","dominoes":[[4,6],[0,1],[3,4],[3,6],[5,6],[0,2]],"regions":[{"indices":[[4,3],[4,2],[5,3]],"type":"not_equal"},{"indices":[[1,0],[2,0]],"type":"sum","target":10},{"indices":[[1,1],[0,1],[1,2]],"type":"sum","target":3},{"indices":[[2,3],[2,2]],"type":"greater","target":5},{"indices":[[0,0]],"type":"sum","target":0},{"indices":[[3,2]],"type":"empty"}]},{"id":438,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[5,6],[2,5],[3,6],[1,3],[1,2],[4,6]],"regions":[{"indices":[[3,1],[2,1],[4,1]],"type":"sum","target":10},{"indices":[[1,2],[2,2],[0,2]],"type":"not_equal"},{"indices":[[0,3],[1,3]],"type":"sum","target":9},{"indices":[[4,0],[5,0]],"type":"sum","target":3},{"indices":[[6,3],[5,3]],"type":"sum","target":7},{"indices":[[4,3],[4,2]],"type":"sum","target":11}]},{"id":439,"constructors":"Generated","difficulty":"medium","dominoes":[[1,5],[3,3],[0,1],[1,6],[2,4],[1,3]],"regions":[{"indices":[[4,0],[4,1],[5,0]],"type":"sum","target":8},{"indices":[[1,1],[1,0]],"type":"not_equal"},{"indices":[[4,2],[5,2]],"type":"sum","target":6},{"indices":[[2,0],[3,0]],"type":"sum","target":3},{"indices":[[5,1]],"type":"sum","target":1},{"indices":[[0,1]],"type":"empty"},{"indices":[[6,0]],"type":"empty"}]},{"id":440,"constructors":"Generated","difficulty":"medium","dominoes":[[0,0],[3,5],[0,5],[4,5],[0,2]],"regions":[{"indices":[[2,2],[3,2],[1,2]],"type":"sum","target":9},{"indices":[[0,1],[0,2],[0,0],[1,0]],"type":"sum","target":7},{"indices":[[2,0],[2,1]],"type":"not_equal"},{"indices":[[3,3]],"type":"sum","target":5}]},{"id":441,"constructors":"Generated","difficulty":"medium","dominoes":[[3,5],[5,5],[3,6],[0,0],[1,4]],"regions":[{"indices":[[3,2],[2,2],[4,2]],"type":"sum","target":3},{"indices":[[2,1],[2,0],[1,1]],"type":"not_equal"},{"indices":[[1,0],[0,0]],"type":"sum","target":8},{"indices":[[3,0]],"type":"less","target":5},{"indices":[[1,2]],"type":"sum","target":5}]},{"id":442,"constructors":"Generated","difficulty":"medium","dominoes":[[2,3],[6,6],[0,4],[2,4],[3,4],[0,5]],"regions":[{"indices":[[0,0],[0,1],[1,0],[0,2]],"type":"sum","target":13},{"indices":[[3,1],[3,0]],"type":"not_equal"},{"indices":[[3,2],[2,2]],"type":"sum","target":5},{"indices":[[2,1],[1,1]],"type":"less","target":8},{"indices":[[1,2]],"type":"sum","target":6},{"indices":[[4,0]],"type":"empty"}]},{"id":443,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[3,5],[5,5],[2,5],[4,6]],"regions":[{"indices":[[2,0],[1,0],[2,1]],"type":"sum","target":12},{"indices":[[0,1],[0,0]],"type":"sum","target":10},{"indices":[[2,2],[2,3]],"type":"not_equal"},{"indices":[[1,1]],"type":"sum","target":4},{"indices":[[3,1]],"type":"sum","target":5},{"indices":[[4,1]],"type":"empty"}]},{"id":444,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[4,5],[0,5],[1,1],[2,3],[1,2],[0,2]],"regions":[{"indices":[[4,3],[3,3],[5,3]],"type":"not_equal"},{"indices":[[0,1],[1,1],[0,2]],"type":"sum","target":3},{"indices":[[2,0],[1,0],[3,0]],"type":"less","target":9},{"indices":[[2,3],[1,3]],"type":"sum","target":7},{"indices":[[4,1],[4,0]],"type":"equals"},{"indices":[[1,2]],"type":"sum","target":5}]},{"id":445,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[4,5],[3,6],[6,6],[2,5]],"regions":[{"indices":[[2,0],[2,1],[1,0]],"type":"not_equal"},{"indices":[[2,2],[1,2]],"type":"sum","target":5},{"indices":[[0,2],[0,1],[0,3]],"type":"sum","target":16},{"indices":[[1,1]],"type":"sum","target":6},{"indices":[[0,0]],"type":"sum","target":5}]},{"id":446,"constructors":"Generated","difficulty":"medium","dominoes":[[6,6],[0,5],[1,6],[3,4],[0,1],[2,5]],"regions":[{"indices":[[0,2],[1,2],[0,1]],"type":"not_equal"},{"indices":[[1,1],[1,0],[2,0]],"type":"sum","target":13},{"indices":[[0,3],[1,3]],"type":"sum","target":9},{"indices":[[1,5],[1,4]],"type":"sum","target":7},{"indices":[[2,2],[2,3]],"type":"less","target":7}]},{"id":447,"constructors":"Generated","difficulty":"medium","dominoes":[[0,5],[1,5],[2,5],[0,6],[4,6]],"regions":[{"indices":[[2,0],[2,1],[1,0]],"type":"not_equal"},{"indices":[[0,2],[0,1],[1,2],[0,0]],"type":"sum","target":11},{"indices":[[4,1],[4,2]],"type":"sum","target":10},{"indices":[[3,1]],"type":"sum","target":2}]},{"id":448,"constructors":"Generated","difficulty":"medium","dominoes":[[2,6],[5,6],[1,6],[3,6],[1,3],[2,5],[2,3]],"regions":[{"indices":[[1,3],[1,2],[0,3],[2,3]],"type":"not_equal"},{"indices":[[3,0],[3,1],[4,0],[4,1]],"type":"sum","target":18},{"indices":[[1,1],[2,1]],"type":"sum","target":7},{"indices":[[5,1]],"type":"sum","target":1},{"indices":[[4,2]],"type":"sum","target":2},{"indices":[[4,3]],"type":"sum","target":3},{"indices":[[0,2]],"type":"empty"}]},{"id":449,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[3,6],[1,4],[1,1],[2,3],[3,4]],"regions":[{"indices":[[3,2],[2,2],[3,1]],"type":"not_equal"},{"indices":[[1,1],[1,2],[1,0]],"type":"sum","target":6},{"indices":[[0,4],[0,3],[0,5]],"type":"sum","target":3},{"indices":[[2,0],[2,1]],"type":"sum","target":6},{"indices":[[0,2]],"type":"less","target":5}]},{"id":450,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[0,4],[0,1],[4,5],[1,5]],"regions":[{"indices":[[0,1],[1,1],[0,2],[1,2]],"type":"sum","target":9},{"indices":[[2,4],[2,3],[3,4],[2,2]],"type":"not_equal"},{"indices":[[2,0],[1,0]],"type":"sum","target":9}]},{"id":451,"constructors":"Generated","difficulty":"medium","dominoes":[[4,6],[1,3],[1,1],[1,4],[3,5],[2,5]],"regions":[{"indices":[[0,1],[1,1],[0,0],[1,2]],"type":"not_equal"},{"indices":[[3,1],[3,2]],"type":"sum","target":4},{"indices":[[2,1],[2,2]],"type":"sum","target":6},{"indices":[[1,0]],"type":"sum","target":1},{"indices":[[4,3]],"type":"sum","target":5},{"indices":[[3,3]],"type":"empty"},{"indices":[[4,4]],"type":"empty"}]},{"id":452,"constructors":"Generated","difficulty":"medium","dominoes":[[0,4],[0,1],[1,1],[1,4],[1,6],[0,0],[1,2]],"regions":[{"indices":[[4,1],[3,1],[4,2]],"type":"sum","target":1},{"indices":[[2,2],[2,1],[3,2]],"type":"not_equal"},{"indices":[[0,1],[1,1]],"type":"sum","target":1},{"indices":[[5,2]],"type":"sum","target":6},{"indices":[[1,3]],"type":"sum","target":1},{"indices":[[0,2]],"type":"empty"},{"indices":[[0,3]],"type":"empty"},{"indices":[[3,0]],"type":"empty"},{"indices":[[4,0]],"type":"empty"}]},{"id":453,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[1,3],[2,3],[0,5],[2,5]],"regions":[{"indices":[[0,2],[1,2],[0,3],[1,1]],"type":"sum","target":14},{"indices":[[3,0],[3,1],[2,0]],"type":"sum","target":10},{"indices":[[2,2],[2,1]],"type":"sum","target":5},{"indices":[[4,1]],"type":"sum","target":0}]},{"id":454,"constructors":"Generated","difficulty":"medium","dominoes":[[2,3],[3,6],[6,6],[1,2],[3,5]],"regions":[{"indices":[[0,1],[1,1],[0,0]],"type":"sum","target":12},{"indices":[[0,3],[0,2]],"type":"not_equal"},{"indices":[[1,2]],"type":"sum","target":6},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[1,4],[0,4]],"type":"less","target":8},{"indices":[[2,4]],"type":"empty"}]},{"id":455,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[0,2],[2,3],[4,5],[3,4]],"regions":[{"indices":[[0,2],[1,2],[0,3]],"type":"sum","target":7},{"indices":[[3,3],[2,3],[3,4]],"type":"sum","target":12},{"indices":[[2,0],[2,1]],"type":"sum","target":7},{"indices":[[1,3]],"type":"sum","target":2},{"indices":[[1,1]],"type":"sum","target":2}]},{"id":456,"constructors":"Generated","difficulty":"medium","dominoes":[[1,5],[5,6],[0,3],[6,6],[0,1]],"regions":[{"indices":[[1,0],[1,1],[0,0],[0,1]],"type":"sum","target":12},{"indices":[[0,5],[0,6]],"type":"not_equal"},{"indices":[[0,7]],"type":"sum","target":6},{"indices":[[0,4]],"type":"sum","target":0},{"indices":[[0,2],[0,3]],"type":"sum","target":6}]},{"id":457,"constructors":"Generated","difficulty":"medium","dominoes":[[2,4],[1,1],[2,3],[0,4],[6,6],[0,3],[4,6]],"regions":[{"indices":[[1,3],[2,3],[1,2]],"type":"sum","target":12},{"indices":[[0,0],[1,0],[0,1],[1,1]],"type":"not_equal"},{"indices":[[2,2],[2,1]],"type":"sum","target":9},{"indices":[[4,1],[3,1]],"type":"sum","target":4},{"indices":[[1,4]],"type":"sum","target":3},{"indices":[[0,2]],"type":"sum","target":2},{"indices":[[2,0]],"type":"empty"}]},{"id":458,"constructors":"Generated","difficulty":"medium","dominoes":[[0,2],[0,1],[2,3],[6,6],[1,3],[3,4],[0,4]],"regions":[{"indices":[[0,1],[0,2],[1,1]],"type":"less","target":10},{"indices":[[1,6],[1,5],[1,7]],"type":"not_equal"},{"indices":[[1,3],[1,4]],"type":"sum","target":4},{"indices":[[3,0],[3,1]],"type":"sum","target":6},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[2,1]],"type":"empty"},{"indices":[[2,3]],"type":"empty"},{"indices":[[4,0]],"type":"empty"}]},{"id":459,"constructors":"Generated","difficulty":"medium","dominoes":[[4,6],[2,4],[0,5],[3,6],[2,2],[1,2],[2,5]],"regions":[{"indices":[[2,5],[2,4],[2,6],[3,4]],"type":"sum","target":10},{"indices":[[0,1],[0,0],[1,1]],"type":"not_equal"},{"indices":[[2,3],[1,3]],"type":"sum","target":3},{"indices":[[1,0]],"type":"sum","target":6},{"indices":[[1,4]],"type":"sum","target":2},{"indices":[[3,3]],"type":"sum","target":6},{"indices":[[1,2]],"type":"empty"},{"indices":[[4,4]],"type":"empty"}]},{"id":460,"constructors":"Generated","difficulty":"medium","dominoes":[[1,3],[1,4],[5,6],[1,1],[4,5]],"regions":[{"indices":[[1,1],[0,1],[1,2],[0,0]],"type":"sum","target":9},{"indices":[[2,2],[2,3],[3,2],[2,4]],"type":"less","target":16},{"indices":[[4,2],[4,3]],"type":"sum","target":9}]},{"id":461,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[3,3],[3,5],[0,3],[0,5],[4,4],[1,3],[1,5],[5,6],[1,2]],"regions":[{"indices":[[4,5],[4,6],[3,5],[3,6]],"type":"sum","target":16},{"indices":[[1,4],[2,4],[0,4]],"type":"sum","target":8},{"indices":[[1,3],[2,3],[1,2]],"type":"not_equal"},{"indices":[[2,0],[3,0],[1,0]],"type":"sum","target":9},{"indices":[[0,5]],"type":"sum","target":1},{"indices":[[2,2]],"type":"sum","target":3},{"indices":[[4,0]],"type":"sum","target":2},{"indices":[[2,5],[2,6]],"type":"not_equal"},{"indices":[[1,1]],"type":"greater","target":4},{"indices":[[3,4]],"type":"empty"}]},{"id":462,"constructors":"Generated","difficulty":"hard","dominoes":[[0,3],[1,1],[1,2],[1,6],[1,3],[3,5],[2,3],[1,4],[3,3],[0,4]],"regions":[{"indices":[[5,3],[4,3],[5,4],[4,2]],"type":"not_equal"},{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":7},{"indices":[[1,3],[1,2],[2,3]],"type":"less","target":10},{"indices":[[3,0],[4,0]],"type":"sum","target":4},{"indices":[[2,2],[2,1],[3,2]],"type":"sum","target":6},{"indices":[[1,1]],"type":"sum","target":3},{"indices":[[3,4],[3,3]],"type":"not_equal"},{"indices":[[0,2]],"type":"sum","target":0},{"indices":[[2,0]],"type":"empty"}]},{"id":463,"constructors":"Generated","difficulty":"hard","dominoes":[[2,4],[2,3],[1,3],[1,5],[6,6],[4,6],[0,4],[5,6],[2,5],[4,5]],"regions":[{"indices":[[3,3],[3,2],[2,3],[4,3]],"type":"not_equal"},{"indices":[[1,3],[1,2],[0,3]],"type":"sum","target":8},{"indices":[[3,1],[2,1],[2,0]],"type":"sum","target":11},{"indices":[[1,0],[1,1]],"type":"sum","target":5},{"indices":[[2,5],[1,5],[2,4]],"type":"sum","target":15},{"indices":[[5,4],[4,4]],"type":"sum","target":7},{"indices":[[2,2]],"type":"sum","target":2},{"indices":[[0,2]],"type":"sum","target":5},{"indices":[[1,6]],"type":"empty"}]},{"id":464,"constructors":"Generated","difficulty":"hard","dominoes":[[6,6],[2,4],[0,6],[4,5],[0,5],[3,3],[2,2],[1,3],[2,6]],"regions":[{"indices":[[3,0],[2,0],[3,1]],"type":"sum","target":7},{"indices":[[5,1],[4,1],[5,2]],"type":"sum","target":11},{"indices":[[0,2],[1,2],[0,3],[1,3]],"type":"sum","target":11},{"indices":[[3,3],[2,3],[3,2]],"type":"sum","target":10},{"indices":[[2,1],[1,1],[2,2]],"type":"sum","target":14},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[2,4]],"type":"sum","target":5}]},{"id":465,"constructors":"Generated","difficulty":"hard","dominoes":[[3,3],[2,2],[1,6],[6,6],[0,0],[2,3],[5,5],[0,3],[3,5],[0,1]],"regions":[{"indices":[[6,2],[5,2],[6,3],[5,3]],"type":"sum","target":13},{"indices":[[1,3],[1,2],[0,3],[1,1]],"type":"not_equal"},{"indices":[[3,2],[4,2],[3,1]],"type":"sum","target":10},{"indices":[[0,1],[0,2],[0,0]],"type":"sum","target":6},{"indices":[[4,3],[4,4]],"type":"sum","target":4},{"indices":[[1,0],[2,0],[2,1]],"type":"equals"},{"indices":[[5,4]],"type":"sum","target":0}]},{"id":466,"constructors":"Generated","difficulty":"hard","dominoes":[[2,3],[6,6],[1,3],[0,2],[0,0],[1,5],[2,5],[1,6]],"regions":[{"indices":[[3,3],[3,4],[4,3]],"type":"sum","target":13},{"indices":[[2,1],[2,2],[3,1],[2,0]],"type":"less","target":13},{"indices":[[1,1],[1,0],[0,0]],"type":"sum","target":11},{"indices":[[3,0]],"type":"sum","target":1},{"indices":[[3,2]],"type":"sum","target":1},{"indices":[[2,3]],"type":"sum","target":0},{"indices":[[4,4]],"type":"sum","target":1},{"indices":[[3,5]],"type":"sum","target":5},{"indices":[[4,1]],"type":"sum","target":0}]},{"id":467,"constructors":"Generated","difficulty":"hard","dominoes":[[4,6],[2,4],[2,3],[4,5],[3,3],[5,6],[1,6],[0,4]],"regions":[{"indices":[[1,0],[1,1],[2,0],[0,0]],"type":"not_equal"},{"indices":[[0,3],[1,3],[0,2]],"type":"sum","target":9},{"indices":[[5,1],[5,0]],"type":"greater","target":5},{"indices":[[3,1],[4,1],[3,0]],"type":"sum","target":13},{"indices":[[4,0]],"type":"sum","target":5},{"indices":[[0,1]],"type":"sum","target":6},{"indices":[[2,1]],"type":"sum","target":5},{"indices":[[2,3]],"type":"sum","target":2}]},{"id":468,"constructors":"Generated","difficulty":"hard","dominoes":[[2,5],[1,2],[2,2],[0,3],[2,3],[2,4],[3,6],[3,3],[0,6],[0,4]],"regions":[{"indices":[[2,0],[2,1],[1,0]],"type":"not_equal"},{"indices":[[1,1],[1,2],[1,3],[0,2]],"type":"sum","target":8},{"indices":[[4,2],[4,1],[3,2],[5,1]],"type":"sum","target":15},{"indices":[[2,2],[2,3],[2,4]],"type":"sum","target":9},{"indices":[[0,5],[1,5],[0,6]],"type":"sum","target":7},{"indices":[[3,4]],"type":"sum","target":2},{"indices":[[0,3]],"type":"sum","target":3},{"indices":[[1,4]],"type":"sum","target":0}]},{"id":469,"constructors":"Generated","difficulty":"hard","dominoes":[[3,3],[1,5],[1,1],[5,5],[4,4],[0,0],[1,4],[2,4],[0,5]],"regions":[{"indices":[[4,3],[4,2],[3,3]],"type":"sum","target":14},{"indices":[[2,1],[2,2],[2,0]],"type":"not_equal"},{"indices":[[0,3],[1,3],[0,4]],"type":"sum","target":6},{"indices":[[5,2],[5,1]],"type":"sum","target":5},{"indices":[[3,1],[3,2],[4,1]],"type":"greater","target":7},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[5,3]],"type":"sum","target":0},{"indices":[[1,0]],"type":"sum","target":3},{"indices":[[3,4]],"type":"sum","target":4}]},{"id":470,"constructors":"Generated","difficulty":"hard","dominoes":[[0,2],[6,6],[0,3],[2,2],[0,4],[2,4],[1,6],[5,6],[3,3]],"regions":[{"indices":[[1,3],[2,3],[0,3],[1,2]],"type":"not_equal"},{"indices":[[3,6],[3,5],[3,7]],"type":"sum","target":17},{"indices":[[0,1],[1,1],[0,0],[1,0]],"type":"less","target":13},{"indices":[[3,4],[3,3]],"type":"sum","target":4},{"indices":[[4,8],[4,7]],"type":"equals"},{"indices":[[0,4]],"type":"sum","target":2},{"indices":[[3,1],[2,1]],"type":"not_equal"}]},{"id":471,"constructors":"Generated","difficulty":"hard","dominoes":[[0,2],[1,5],[2,3],[2,4],[2,6],[2,5],[4,6],[3,5],[0,1]],"regions":[{"indices":[[0,1],[1,1],[0,0]],"type":"not_equal"},{"indices":[[4,1],[4,2],[5,1],[3,1]],"type":"sum","target":8},{"indices":[[5,2],[6,2],[6,1],[7,2]],"type":"sum","target":16},{"indices":[[2,2],[2,1]],"type":"sum","target":7},{"indices":[[3,3],[2,3],[4,3]],"type":"greater","target":8},{"indices":[[1,3],[1,4]],"type":"sum","target":8}]},{"id":472,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[4,4],[0,5],[3,6],[1,6],[1,5],[4,6],[2,5]],"regions":[{"indices":[[1,4],[1,3],[1,5],[1,2]],"type":"sum","target":14},{"indices":[[0,2],[0,3],[0,1],[1,1]],"type":"sum","target":20},{"indices":[[0,0],[1,0]],"type":"not_equal"},{"indices":[[2,3],[3,3],[2,2]],"type":"sum","target":6},{"indices":[[3,1],[2,1]],"type":"sum","target":10},{"indices":[[4,3]],"type":"sum","target":6}]},{"id":473,"constructors":"Generated","difficulty":"hard","dominoes":[[2,3],[2,2],[1,2],[0,1],[5,5],[2,4],[1,4],[6,6]],"regions":[{"indices":[[1,2],[2,2],[1,1],[0,2]],"type":"not_equal"},{"indices":[[3,3],[3,2],[3,4],[2,4]],"type":"sum","target":14},{"indices":[[1,4],[1,3]],"type":"sum","target":6},{"indices":[[0,0],[0,1],[1,0]],"type":"sum","target":12},{"indices":[[0,4],[0,3]],"type":"sum","target":2},{"indices":[[2,5]],"type":"sum","target":6}]},{"id":474,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[2,4],[5,5],[1,2],[2,2],[4,5],[0,3],[2,5]],"regions":[{"indices":[[0,4],[1,4],[0,5],[1,3]],"type":"not_equal"},{"indices":[[3,2],[4,2],[3,1],[2,2]],"type":"sum","target":13},{"indices":[[4,0],[3,0],[5,0],[2,0]],"type":"sum","target":9},{"indices":[[0,6],[1,6]],"type":"sum","target":7},{"indices":[[2,3]],"type":"sum","target":5},{"indices":[[2,1]],"type":"less","target":5}]},{"id":475,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[1,1],[4,4],[2,4],[0,2],[2,2],[1,3],[6,6],[2,5]],"regions":[{"indices":[[3,3],[2,3],[3,2],[1,3]],"type":"sum","target":8},{"indices":[[4,2],[5,2],[4,1],[5,3]],"type":"sum","target":11},{"indices":[[0,2],[1,2]],"type":"sum","target":6},{"indices":[[0,1],[1,1],[2,1]],"type":"greater","target":8},{"indices":[[3,1]],"type":"sum","target":4},{"indices":[[1,4],[2,4]],"type":"equals"},{"indices":[[4,0],[5,0]],"type":"equals"}]},{"id":476,"constructors":"Generated","difficulty":"hard","dominoes":[[4,6],[1,4],[0,0],[0,3],[0,6],[0,2],[0,5],[3,4],[1,5],[2,4]],"regions":[{"indices":[[3,3],[2,3],[3,4],[3,2]],"type":"not_equal"},{"indices":[[1,1],[1,2],[2,1],[1,3]],"type":"sum","target":10},{"indices":[[3,0],[4,0]],"type":"sum","target":6},{"indices":[[0,4],[1,4],[0,3]],"type":"sum","target":5},{"indices":[[6,1],[5,1],[4,1]],"type":"less","target":10},{"indices":[[2,2]],"type":"sum","target":6},{"indices":[[4,4]],"type":"sum","target":4},{"indices":[[3,1]],"type":"sum","target":4},{"indices":[[2,4]],"type":"empty"}]},{"id":477,"constructors":"Generated","difficulty":"hard","dominoes":[[2,2],[1,3],[0,1],[4,5],[4,4],[3,6],[2,6],[0,2],[0,0]],"regions":[{"indices":[[2,2],[1,2],[2,3],[3,2]],"type":"not_equal"},{"indices":[[4,3],[3,3],[4,4]],"type":"sum","target":9},{"indices":[[5,0],[4,0],[6,0]],"type":"sum","target":11},{"indices":[[3,1],[4,1]],"type":"equals"},{"indices":[[0,3],[1,3]],"type":"less","target":7},{"indices":[[0,4]],"type":"sum","target":2},{"indices":[[3,0]],"type":"sum","target":6},{"indices":[[2,1],[1,1]],"type":"sum","target":0}]},{"id":478,"constructors":"Generated","difficulty":"hard","dominoes":[[1,5],[0,5],[2,6],[1,1],[1,2],[2,2],[0,6],[3,3]],"regions":[{"indices":[[3,1],[3,2],[3,0]],"type":"sum","target":8},{"indices":[[2,0],[2,1],[1,1],[1,2]],"type":"not_equal"},{"indices":[[3,4],[3,3],[3,5],[2,3]],"type":"sum","target":9},{"indices":[[1,3],[0,3]],"type":"sum","target":4},{"indices":[[0,2]],"type":"sum","target":1},{"indices":[[4,6],[4,5]],"type":"sum","target":6}]},{"id":479,"constructors":"Generated","difficulty":"hard","dominoes":[[0,5],[1,3],[0,0],[2,3],[4,4],[0,2],[4,6],[1,5],[5,5],[1,2]],"regions":[{"indices":[[0,2],[0,3],[0,1],[1,3]],"type":"sum","target":6},{"indices":[[2,0],[1,0],[3,0]],"type":"sum","target":4},{"indices":[[9,1],[8,1],[9,2]],"type":"sum","target":8},{"indices":[[4,2],[4,1]],"type":"not_equal"},{"indices":[[0,4],[1,4]],"type":"sum","target":7},{"indices":[[5,1],[5,2],[6,1]],"type":"sum","target":14},{"indices":[[1,1]],"type":"greater","target":4},{"indices":[[7,1]],"type":"sum","target":5},{"indices":[[3,1]],"type":"sum","target":0}]},{"id":480,"constructors":"Generated","difficulty":"hard","dominoes":[[3,6],[1,6],[1,3],[6,6],[4,6],[5,6],[0,1],[0,4]],"regions":[{"indices":[[0,2],[0,1],[1,2]],"type":"not_equal"},{"indices":[[2,0],[2,1],[3,0],[1,1]],"type":"sum","target":19},{"indices":[[1,3],[1,4],[2,3]],"type":"sum","target":4},{"indices":[[3,2],[3,3]],"type":"sum","target":4},{"indices":[[4,1],[3,1]],"type":"equals"},{"indices":[[1,5]],"type":"sum","target":1},{"indices":[[4,2]],"type":"sum","target":5}]},{"id":481,"constructors":"Generated","difficulty":"hard","dominoes":[[3,6],[4,4],[2,6],[1,3],[4,5],[0,1],[0,5],[1,5]],"regions":[{"indices":[[2,6],[2,7],[1,6]],"type":"not_equal"},{"indices":[[0,3],[0,2],[1,3]],"type":"sum","target":11},{"indices":[[2,1],[2,2],[3,1],[1,2]],"type":"sum","target":12},{"indices":[[3,7]],"type":"sum","target":1},{"indices":[[1,4],[1,5]],"type":"sum","target":9},{"indices":[[3,0],[4,0]],"type":"less","target":7},{"indices":[[0,1]],"type":"sum","target":6}]},{"id":482,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[0,1],[0,6],[2,4],[3,3],[0,4],[0,0],[2,5],[0,5]],"regions":[{"indices":[[1,2],[2,2],[1,1],[0,2]],"type":"sum","target":15},{"indices":[[3,1],[4,1],[3,0],[2,1]],"type":"less","target":13},{"indices":[[5,1],[6,1],[7,1]],"type":"not_equal"},{"indices":[[0,1],[0,0],[1,0]],"type":"sum","target":5},{"indices":[[3,2]],"type":"sum","target":4},{"indices":[[2,3],[1,3]],"type":"sum","target":6},{"indices":[[4,0]],"type":"sum","target":0}]},{"id":483,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[1,5],[3,6],[0,0],[2,3],[5,6],[1,4],[1,1],[5,5]],"regions":[{"indices":[[1,0],[2,0],[0,0]],"type":"not_equal"},{"indices":[[3,2],[3,3],[3,1],[3,4]],"type":"sum","target":9},{"indices":[[4,4],[4,5],[4,3]],"type":"sum","target":16},{"indices":[[3,0],[4,0],[5,0]],"type":"sum","target":6},{"indices":[[4,6]],"type":"sum","target":5},{"indices":[[4,1],[5,1]],"type":"sum","target":2},{"indices":[[2,5],[2,4]],"type":"sum","target":5}]},{"id":484,"constructors":"Generated","difficulty":"hard","dominoes":[[3,3],[2,5],[6,6],[2,3],[0,0],[1,1],[2,6],[5,6],[1,3]],"regions":[{"indices":[[1,1],[0,1],[2,1],[1,2]],"type":"sum","target":15},{"indices":[[1,0],[0,0],[2,0]],"type":"less","target":10},{"indices":[[2,2],[2,3],[3,2],[3,3]],"type":"not_equal"},{"indices":[[3,0],[3,1],[4,0]],"type":"sum","target":11},{"indices":[[4,3],[4,2]],"type":"equals"},{"indices":[[1,3],[1,4]],"type":"not_equal"}]},{"id":485,"constructors":"Generated","difficulty":"hard","dominoes":[[3,6],[0,2],[4,4],[0,6],[5,6],[1,4],[5,5],[1,5],[0,1],[4,6]],"regions":[{"indices":[[3,3],[3,2],[4,3],[4,2]],"type":"sum","target":17},{"indices":[[4,7],[4,8],[4,6],[5,8]],"type":"sum","target":16},{"indices":[[3,0],[3,1],[4,0],[4,1]],"type":"sum","target":9},{"indices":[[0,1],[1,1],[0,2]],"type":"sum","target":11},{"indices":[[5,1],[5,2]],"type":"sum","target":5},{"indices":[[4,4],[4,5]],"type":"equals"},{"indices":[[2,1]],"type":"sum","target":0}]},{"id":486,"constructors":"Generated","difficulty":"hard","dominoes":[[2,5],[5,5],[0,6],[1,4],[1,1],[5,6],[3,6],[3,3]],"regions":[{"indices":[[2,2],[1,2],[2,3]],"type":"equals"},{"indices":[[4,0],[5,0],[3,0],[2,0]],"type":"not_equal"},{"indices":[[1,1],[1,0]],"type":"less","target":7},{"indices":[[0,4],[1,4]],"type":"sum","target":4},{"indices":[[1,3],[0,3]],"type":"not_equal"},{"indices":[[3,1]],"type":"sum","target":1},{"indices":[[1,6],[1,5]],"type":"sum","target":11}]},{"id":487,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[5,6],[2,3],[1,5],[0,1],[2,4],[4,4],[1,2],[0,0],[5,5]],"regions":[{"indices":[[2,3],[2,2],[1,3]],"type":"sum","target":6},{"indices":[[0,5],[0,4],[1,5],[0,3]],"type":"sum","target":7},{"indices":[[3,0],[3,1],[4,0]],"type":"sum","target":5},{"indices":[[5,3],[4,3]],"type":"sum","target":10},{"indices":[[2,5],[2,6]],"type":"not_equal"},{"indices":[[3,3],[3,2]],"type":"sum","target":10},{"indices":[[4,2]],"type":"sum","target":2},{"indices":[[2,1]],"type":"sum","target":3},{"indices":[[1,2]],"type":"sum","target":5},{"indices":[[5,2]],"type":"empty"}]},{"id":488,"constructors":"Generated","difficulty":"hard","dominoes":[[2,5],[0,3],[1,2],[2,2],[0,1],[1,5],[4,4],[1,1]],"regions":[{"indices":[[1,3],[1,2],[0,3]],"type":"not_equal"},{"indices":[[0,2],[0,1],[1,1],[1,0]],"type":"sum","target":8},{"indices":[[2,0],[2,1],[3,1]],"type":"sum","target":9},{"indices":[[0,5],[0,6],[0,4]],"type":"sum","target":4},{"indices":[[3,2],[3,3]],"type":"equals"},{"indices":[[0,7]],"type":"sum","target":0}]},{"id":489,"constructors":"Generated","difficulty":"hard","dominoes":[[1,6],[0,5],[1,4],[5,6],[1,3],[3,5],[1,1],[0,4],[2,6],[4,6]],"regions":[{"indices":[[0,1],[1,1],[0,0]],"type":"sum","target":15},{"indices":[[4,2],[4,3],[5,2]],"type":"sum","target":5},{"indices":[[1,3],[1,4],[1,2]],"type":"sum","target":10},{"indices":[[3,5],[3,4]],"type":"sum","target":8},{"indices":[[2,2],[2,3],[2,1]],"type":"sum","target":9},{"indices":[[4,5]],"type":"sum","target":1},{"indices":[[3,3]],"type":"sum","target":6},{"indices":[[2,0],[1,0]],"type":"not_equal"},{"indices":[[5,3]],"type":"sum","target":1},{"indices":[[1,5]],"type":"sum","target":1}]},{"id":490,"constructors":"Generated","difficulty":"hard","dominoes":[[1,2],[2,6],[0,1],[4,5],[1,4],[3,6],[3,3],[4,4]],"regions":[{"indices":[[3,2],[4,2],[3,1]],"type":"greater","target":8},{"indices":[[1,1],[2,1],[0,1]],"type":"less","target":10},{"indices":[[3,3],[4,3]],"type":"not_equal"},{"indices":[[5,3],[6,3]],"type":"sum","target":5},{"indices":[[3,0],[4,0]],"type":"equals"},{"indices":[[5,4],[5,5]],"type":"equals"},{"indices":[[7,3],[7,4]],"type":"sum","target":9}]},{"id":491,"constructors":"Generated","difficulty":"hard","dominoes":[[2,2],[3,6],[1,3],[3,5],[1,5],[0,6],[1,2],[4,5],[0,3]],"regions":[{"indices":[[6,2],[5,2],[6,1]],"type":"not_equal"},{"indices":[[1,5],[2,5],[1,6],[3,5]],"type":"sum","target":20},{"indices":[[3,2],[3,3],[4,2]],"type":"sum","target":7},{"indices":[[2,4],[3,4]],"type":"less","target":7},{"indices":[[6,0],[5,0]],"type":"sum","target":6},{"indices":[[5,1]],"type":"sum","target":3},{"indices":[[0,7],[0,6]],"type":"sum","target":3},{"indices":[[7,2]],"type":"sum","target":2}]},{"id":492,"constructors":"Generated","difficulty":"hard","dominoes":[[5,6],[2,4],[4,5],[0,2],[2,2],[0,4],[2,3],[2,6],[1,1],[5,5]],"regions":[{"indices":[[0,1],[0,2],[0,0],[1,1]],"type":"sum","target":6},{"indices":[[4,3],[4,4],[3,3],[4,5]],"type":"not_equal"},{"indices":[[0,4],[0,3],[0,5]],"type":"equals"},{"indices":[[2,3],[2,2]],"type":"sum","target":4},{"indices":[[2,6],[2,5],[2,4]],"type":"not_equal"},{"indices":[[1,3],[1,2]],"type":"sum","target":10},{"indices":[[3,2]],"type":"less","target":5},{"indices":[[1,0]],"type":"sum","target":2}]},{"id":493,"constructors":"Generated","difficulty":"hard","dominoes":[[3,4],[4,4],[0,0],[0,6],[3,6],[2,6],[5,5],[3,5],[2,2],[2,4]],"regions":[{"indices":[[2,1],[2,0],[1,1]],"type":"sum","target":11},{"indices":[[4,5],[4,6],[4,4]],"type":"not_equal"},{"indices":[[3,6],[2,6],[2,5],[2,7]],"type":"sum","target":14},{"indices":[[3,4],[3,3],[2,4]],"type":"sum","target":6},{"indices":[[1,4],[1,3],[1,5]],"type":"sum","target":14},{"indices":[[1,0]],"type":"sum","target":4},{"indices":[[2,3]],"type":"sum","target":0},{"indices":[[1,2],[0,2]],"type":"sum","target":7}]},{"id":494,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[6,6],[3,6],[5,5],[5,6],[0,4],[4,4],[4,5]],"regions":[{"indices":[[2,2],[1,2],[3,2],[1,1]],"type":"not_equal"},{"indices":[[3,5],[3,6],[2,5],[4,6]],"type":"greater","target":11},{"indices":[[0,0],[1,0],[0,1]],"type":"sum","target":14},{"indices":[[1,5],[1,6],[1,4]],"type":"sum","target":14},{"indices":[[1,3]],"type":"sum","target":6},{"indices":[[2,4]],"type":"sum","target":3}]},{"id":495,"constructors":"Generated","difficulty":"hard","dominoes":[[1,4],[6,6],[1,1],[0,1],[0,4],[5,6],[2,5],[0,6]],"regions":[{"indices":[[3,2],[4,2],[3,3],[3,1]],"type":"sum","target":17},{"indices":[[2,3],[1,3],[2,2]],"type":"sum","target":7},{"indices":[[0,4],[1,4],[0,5]],"type":"not_equal"},{"indices":[[4,3],[4,4],[5,4]],"type":"sum","target":4},{"indices":[[3,0],[2,0]],"type":"less","target":7},{"indices":[[2,1]],"type":"greater","target":4}]},{"id":496,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[1,3],[2,6],[2,3],[4,6],[0,0],[5,6],[0,1],[0,5],[0,4]],"regions":[{"indices":[[3,2],[4,2],[3,1]],"type":"sum","target":6},{"indices":[[1,2],[2,2],[1,1]],"type":"sum","target":9},{"indices":[[2,1],[2,0],[1,0],[0,0]],"type":"sum","target":13},{"indices":[[4,4],[4,3]],"type":"sum","target":8},{"indices":[[2,4],[3,4]],"type":"not_equal"},{"indices":[[5,2],[5,3]],"type":"sum","target":1},{"indices":[[0,1]],"type":"sum","target":0},{"indices":[[2,3]],"type":"sum","target":6},{"indices":[[3,3]],"type":"sum","target":6},{"indices":[[2,5]],"type":"sum","target":0}]},{"id":497,"constructors":"Generated","difficulty":"hard","dominoes":[[1,6],[1,2],[1,4],[0,3],[4,5],[2,2],[0,2],[1,1],[5,5]],"regions":[{"indices":[[4,0],[4,1],[5,0]],"type":"not_equal"},{"indices":[[1,1],[2,1],[0,1]],"type":"sum","target":7},{"indices":[[0,3],[0,2],[1,3]],"type":"sum","target":7},{"indices":[[3,3],[3,4]],"type":"equals"},{"indices":[[2,3],[2,2]],"type":"sum","target":3},{"indices":[[4,4]],"type":"sum","target":1},{"indices":[[1,2]],"type":"sum","target":4},{"indices":[[5,1]],"type":"sum","target":5},{"indices":[[3,1]],"type":"sum","target":5},{"indices":[[5,2]],"type":"sum","target":5}]},{"id":498,"constructors":"Generated","difficulty":"hard","dominoes":[[3,4],[2,5],[0,6],[0,0],[2,6],[1,5],[1,4],[3,3],[2,3]],"regions":[{"indices":[[5,3],[5,2],[4,3],[4,2]],"type":"not_equal"},{"indices":[[2,4],[2,3],[2,5]],"type":"sum","target":5},{"indices":[[3,3],[3,2],[2,2]],"type":"sum","target":6},{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":8},{"indices":[[0,2],[0,3]],"type":"greater","target":5},{"indices":[[0,1]],"type":"sum","target":5},{"indices":[[1,2],[1,3]],"type":"not_equal"}]},{"id":499,"constructors":"Generated","difficulty":"hard","dominoes":[[5,5],[3,4],[3,3],[6,6],[2,6],[1,4],[1,5],[2,3],[0,0]],"regions":[{"indices":[[1,2],[1,1],[0,2]],"type":"sum","target":10},{"indices":[[2,0],[2,1],[3,0]],"type":"not_equal"},{"indices":[[1,4],[2,4],[1,5]],"type":"sum","target":3},{"indices":[[2,2],[2,3]],"type":"equals"},{"indices":[[3,4],[3,5]],"type":"not_equal"},{"indices":[[4,1],[3,1]],"type":"sum","target":5},{"indices":[[0,1]],"type":"sum","target":5},{"indices":[[4,4]],"type":"sum","target":6},{"indices":[[2,5]],"type":"sum","target":1}]},{"id":500,"constructors":"Generated","difficulty":"hard","dominoes":[[0,6],[2,4],[0,3],[3,6],[1,6],[3,4],[1,4],[5,5],[1,3],[2,6]],"regions":[{"indices":[[1,3],[1,2],[0,3]],"type":"greater","target":8},{"indices":[[4,1],[5,1],[3,1],[5,2]],"type":"sum","target":15},{"indices":[[1,5],[1,4],[2,5]],"type":"not_equal"},{"indices":[[2,0],[3,0],[2,1]],"type":"sum","target":16},{"indices":[[3,3],[4,3]],"type":"sum","target":7},{"indices":[[0,2]],"type":"sum","target":0},{"indices":[[3,2],[2,2]],"type":"sum","target":2},{"indices":[[1,1]],"type":"greater","target":2},{"indices":[[4,4]],"type":"sum","target":1}]},{"id":501,"constructors":"Generated","difficulty":"hard","dominoes":[[4,5],[3,5],[5,5],[2,6],[0,2],[1,4],[4,6],[2,4],[0,1]],"regions":[{"indices":[[2,2],[1,2],[2,1]],"type":"sum","target":10},{"indices":[[0,5],[0,4],[0,6],[1,4]],"type":"sum","target":10},{"indices":[[1,3],[0,3],[0,2]],"type":"not_equal"},{"indices":[[2,0],[1,0],[3,0]],"type":"sum","target":15},{"indices":[[4,1],[4,0]],"type":"sum","target":1},{"indices":[[2,4]],"type":"sum","target":6},{"indices":[[0,1],[1,1]],"type":"sum","target":9}]},{"id":502,"constructors":"Generated","difficulty":"hard","dominoes":[[6,6],[0,3],[1,2],[4,4],[1,3],[2,5],[1,5],[1,6],[4,5]],"regions":[{"indices":[[4,0],[4,1],[3,0],[3,1]],"type":"not_equal"},{"indices":[[3,3],[3,2],[2,3]],"type":"sum","target":11},{"indices":[[1,3],[1,4],[1,2]],"type":"sum","target":7},{"indices":[[2,4],[3,4]],"type":"greater","target":5},{"indices":[[1,1],[1,0]],"type":"sum","target":7},{"indices":[[0,0],[0,1]],"type":"sum","target":7},{"indices":[[4,2]],"type":"sum","target":1},{"indices":[[2,0]],"type":"sum","target":6}]},{"id":503,"constructors":"Generated","difficulty":"hard","dominoes":[[0,4],[3,6],[2,2],[0,3],[2,5],[4,5],[2,4],[2,3]],"regions":[{"indices":[[1,2],[1,3],[2,2],[0,2]],"type":"sum","target":11},{"indices":[[2,1],[3,1],[2,0]],"type":"not_equal"},{"indices":[[1,1],[1,0]],"type":"sum","target":7},{"indices":[[3,2],[3,3],[4,2]],"type":"sum","target":9},{"indices":[[2,3]],"type":"sum","target":4},{"indices":[[4,1]],"type":"sum","target":2},{"indices":[[1,4]],"type":"greater","target":4},{"indices":[[0,3]],"type":"sum","target":4}]},{"id":504,"constructors":"Generated","difficulty":"hard","dominoes":[[5,6],[3,5],[1,2],[1,6],[0,3],[1,4],[0,4],[1,1],[4,6]],"regions":[{"indices":[[0,2],[1,2],[0,3]],"type":"not_equal"},{"indices":[[3,3],[3,4],[2,3]],"type":"sum","target":12},{"indices":[[0,5],[0,6],[0,4],[1,6]],"type":"sum","target":7},{"indices":[[2,2],[3,2]],"type":"sum","target":8},{"indices":[[2,1],[2,0],[1,1]],"type":"sum","target":3},{"indices":[[3,5]],"type":"less","target":5},{"indices":[[3,0]],"type":"sum","target":4},{"indices":[[1,3]],"type":"sum","target":3}]},{"id":505,"constructors":"Generated","difficulty":"hard","dominoes":[[3,5],[0,0],[1,2],[0,4],[3,6],[1,6],[2,6],[0,5],[0,3]],"regions":[{"indices":[[5,1],[5,2],[5,0],[4,1]],"type":"sum","target":13},{"indices":[[1,3],[1,4],[1,2],[0,3]],"type":"not_equal"},{"indices":[[2,1],[2,2]],"type":"sum","target":6},{"indices":[[3,1],[3,2],[4,2]],"type":"less","target":10},{"indices":[[2,4],[2,3]],"type":"sum","target":1},{"indices":[[6,2]],"type":"sum","target":2},{"indices":[[0,4]],"type":"sum","target":4},{"indices":[[4,0]],"type":"sum","target":5}]},{"id":506,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[0,5],[3,4],[1,6],[4,6],[2,5],[2,6],[2,4],[0,6]],"regions":[{"indices":[[2,3],[2,4],[3,3],[1,3]],"type":"not_equal"},{"indices":[[4,1],[3,1],[5,1]],"type":"sum","target":9},{"indices":[[0,4],[1,4]],"type":"sum","target":6},{"indices":[[3,2],[2,2],[2,1]],"type":"sum","target":10},{"indices":[[2,0],[3,0]],"type":"sum","target":6},{"indices":[[4,3]],"type":"sum","target":2},{"indices":[[4,4]],"type":"sum","target":5},{"indices":[[0,3]],"type":"sum","target":6},{"indices":[[2,5]],"type":"empty"}]},{"id":507,"constructors":"Generated","difficulty":"hard","dominoes":[[1,2],[0,3],[1,5],[1,3],[1,1],[3,4],[0,1],[3,6]],"regions":[{"indices":[[1,2],[2,2],[0,2],[1,1]],"type":"sum","target":8},{"indices":[[5,0],[4,0],[6,0]],"type":"not_equal"},{"indices":[[3,3],[2,3]],"type":"sum","target":3},{"indices":[[3,1],[3,0],[2,1]],"type":"sum","target":4},{"indices":[[2,5],[2,4]],"type":"sum","target":6},{"indices":[[0,3]],"type":"sum","target":1},{"indices":[[4,3]],"type":"sum","target":4}]},{"id":508,"constructors":"Generated","difficulty":"hard","dominoes":[[2,4],[0,5],[0,1],[5,6],[0,4],[2,3],[1,4],[6,6],[4,4]],"regions":[{"indices":[[5,1],[4,1],[5,0]],"type":"not_equal"},{"indices":[[1,2],[1,1],[0,2],[1,3]],"type":"sum","target":14},{"indices":[[4,0],[3,0],[2,0]],"type":"sum","target":1},{"indices":[[0,4],[1,4]],"type":"sum","target":10},{"indices":[[2,4]],"type":"sum","target":4},{"indices":[[6,0],[7,0]],"type":"sum","target":5},{"indices":[[2,1]],"type":"sum","target":2},{"indices":[[0,3]],"type":"sum","target":5},{"indices":[[0,1]],"type":"empty"}]},{"id":509,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[3,3],[1,1],[3,4],[0,6],[0,1],[2,2],[4,6]],"regions":[{"indices":[[1,2],[1,3],[1,1],[0,2]],"type":"sum","target":11},{"indices":[[2,0],[2,1],[3,0]],"type":"sum","target":7},{"indices":[[6,1],[6,0],[5,1]],"type":"not_equal"},{"indices":[[7,0]],"type":"sum","target":4},{"indices":[[0,3]],"type":"sum","target":4},{"indices":[[4,1]],"type":"sum","target":3},{"indices":[[3,1]],"type":"sum","target":4},{"indices":[[2,3],[2,4]],"type":"not_equal"}]},{"id":510,"constructors":"Generated","difficulty":"hard","dominoes":[[6,6],[1,5],[4,4],[1,3],[1,6],[1,2],[2,2],[3,4],[2,5],[2,6]],"regions":[{"indices":[[5,1],[5,2],[5,0],[4,1]],"type":"not_equal"},{"indices":[[3,4],[2,4],[3,3],[1,4]],"type":"sum","target":11},{"indices":[[3,2],[3,1],[2,2],[4,2]],"type":"sum","target":16},{"indices":[[2,3],[1,3],[1,2]],"type":"sum","target":11},{"indices":[[5,3]],"type":"greater","target":2},{"indices":[[1,5]],"type":"sum","target":2},{"indices":[[6,0]],"type":"sum","target":2},{"indices":[[0,3]],"type":"sum","target":6},{"indices":[[2,1]],"type":"sum","target":2}]},{"id":511,"constructors":"Generated","difficulty":"easy","dominoes":[[0,1],[5,5],[1,6],[0,3]],"regions":[{"indices":[[3,3],[2,3],[2,2],[2,1]],"type":"even"},{"indices":[[1,1],[1,2],[1,0]],"type":"less","target":10},{"indices":[[0,0]],"type":"sum","target":1}]},{"id":512,"constructors":"Generated","difficulty":"easy","dominoes":[[2,3],[0,2],[3,6],[5,5]],"regions":[{"indices":[[3,0],[4,0],[2,0]],"type":"not_equal"},{"indices":[[1,0],[1,1]],"type":"prime"},{"indices":[[2,1]],"type":"even"},{"indices":[[0,1]],"type":"empty"},{"indices":[[0,2]],"type":"empty"}]},{"id":513,"constructors":"Generated","difficulty":"easy","dominoes":[[0,1],[2,4],[2,2],[1,4]],"regions":[{"indices":[[4,3],[3,3],[3,2]],"type":"odd"},{"indices":[[0,1],[0,0]],"type":"odd"},{"indices":[[1,2]],"type":"sum","target":2},{"indices":[[0,2]],"type":"empty"},{"indices":[[2,2]],"type":"empty"}]},{"id":514,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[3,5],[0,1],[1,4]],"regions":[{"indices":[[0,0],[0,1],[1,1]],"type":"even"},{"indices":[[1,3],[1,2],[1,4]],"type":"odd"},{"indices":[[2,2],[2,1]],"type":"not_equal"}]},{"id":515,"constructors":"Generated","difficulty":"easy","dominoes":[[1,6],[3,6],[0,2],[2,5]],"regions":[{"indices":[[1,0],[2,0],[1,1],[2,1]],"type":"greater","target":11},{"indices":[[2,2],[1,2],[0,2]],"type":"not_equal"},{"indices":[[0,3]],"type":"prime"}]},{"id":516,"constructors":"Generated","difficulty":"easy","dominoes":[[0,3],[4,4],[2,3],[6,6]],"regions":[{"indices":[[3,1],[2,1],[3,0],[2,0]],"type":"odd"},{"indices":[[0,0],[1,0]],"type":"sum","target":7},{"indices":[[0,1]],"type":"sum","target":4},{"indices":[[1,1]],"type":"sum","target":0}]},{"id":517,"constructors":"Generated","difficulty":"easy","dominoes":[[0,3],[3,4],[2,2],[1,5]],"regions":[{"indices":[[0,2],[0,1],[0,3]],"type":"sum","target":9},{"indices":[[1,1],[2,1]],"type":"sum","target":7},{"indices":[[1,0]],"type":"prime"},{"indices":[[1,3]],"type":"odd"},{"indices":[[2,0]],"type":"empty"}]},{"id":518,"constructors":"Generated","difficulty":"easy","dominoes":[[1,5],[0,1],[0,5],[1,3]],"regions":[{"indices":[[0,3],[0,2],[0,1]],"type":"not_equal"},{"indices":[[3,2],[2,2]],"type":"sum","target":6},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[4,2]],"type":"prime"},{"indices":[[0,0]],"type":"empty"}]},{"id":519,"constructors":"Generated","difficulty":"easy","dominoes":[[3,5],[0,2],[5,6],[0,1]],"regions":[{"indices":[[2,2],[2,3],[2,1]],"type":"even"},{"indices":[[1,1],[1,0],[0,1]],"type":"sum","target":8},{"indices":[[2,0]],"type":"prime"},{"indices":[[3,1]],"type":"sum","target":6}]},{"id":520,"constructors":"Generated","difficulty":"easy","dominoes":[[3,5],[0,3],[4,5],[1,6]],"regions":[{"indices":[[2,1],[1,1],[2,2]],"type":"sum","target":12},{"indices":[[2,0],[3,0]],"type":"odd"},{"indices":[[1,2],[0,2]],"type":"odd"},{"indices":[[0,3]],"type":"sum","target":1}]},{"id":521,"constructors":"Generated","difficulty":"easy","dominoes":[[4,4],[5,6],[1,5],[0,0]],"regions":[{"indices":[[0,0],[1,0],[0,1],[1,1]],"type":"odd"},{"indices":[[2,2],[3,2],[1,2]],"type":"not_equal"},{"indices":[[3,3]],"type":"even"}]},{"id":522,"constructors":"Generated","difficulty":"easy","dominoes":[[1,6],[0,4],[0,6],[0,3]],"regions":[{"indices":[[0,1],[1,1],[0,0],[1,2]],"type":"sum","target":5},{"indices":[[2,0],[2,1],[1,0]],"type":"greater","target":8},{"indices":[[1,3]],"type":"odd"}]},{"id":523,"constructors":"Generated","difficulty":"easy","dominoes":[[1,2],[4,5],[0,0],[0,6]],"regions":[{"indices":[[1,1],[1,2],[0,1]],"type":"less","target":10},{"indices":[[2,2]],"type":"even"},{"indices":[[2,0]],"type":"sum","target":0},{"indices":[[1,0]],"type":"sum","target":5},{"indices":[[0,0]],"type":"empty"},{"indices":[[3,0]],"type":"empty"}]},{"id":524,"constructors":"Generated","difficulty":"easy","dominoes":[[1,5],[2,3],[5,5],[4,6]],"regions":[{"indices":[[1,0],[1,1],[2,0]],"type":"sum","target":13},{"indices":[[1,3],[1,2]],"type":"prime"},{"indices":[[2,3]],"type":"prime"},{"indices":[[0,2]],"type":"empty"},{"indices":[[2,1]],"type":"empty"}]},{"id":525,"constructors":"Generated","difficulty":"easy","dominoes":[[1,4],[6,6],[4,6],[0,6]],"regions":[{"indices":[[0,0],[1,0],[0,1]],"type":"not_equal"},{"indices":[[0,3],[0,2]],"type":"even"},{"indices":[[0,4]],"type":"even"},{"indices":[[3,0]],"type":"sum","target":4},{"indices":[[2,0]],"type":"empty"}]},{"id":526,"constructors":"Generated","difficulty":"easy","dominoes":[[0,0],[4,4],[4,5],[0,4]],"regions":[{"indices":[[1,0],[2,0],[0,0],[0,1]],"type":"sum","target":8},{"indices":[[1,2],[0,2],[2,2]],"type":"odd"},{"indices":[[3,2]],"type":"sum","target":4}]},{"id":527,"constructors":"Generated","difficulty":"easy","dominoes":[[2,3],[0,5],[0,4],[3,3]],"regions":[{"indices":[[1,1],[1,2],[1,0]],"type":"greater","target":7},{"indices":[[3,2],[2,2]],"type":"equals"},{"indices":[[0,2],[0,1]],"type":"prime"},{"indices":[[4,2]],"type":"sum","target":4}]},{"id":528,"constructors":"Generated","difficulty":"easy","dominoes":[[4,6],[0,0],[2,3],[0,6]],"regions":[{"indices":[[1,1],[2,1],[1,0],[2,2]],"type":"even"},{"indices":[[2,0],[3,0]],"type":"sum","target":6},{"indices":[[2,3]],"type":"prime"},{"indices":[[0,0]],"type":"sum","target":6}]},{"id":529,"constructors":"Generated","difficulty":"easy","dominoes":[[5,6],[0,2],[0,0],[1,6]],"regions":[{"indices":[[0,2],[0,1],[1,2]],"type":"not_equal"},{"indices":[[0,0],[1,0]],"type":"sum","target":2},{"indices":[[3,2]],"type":"odd"},{"indices":[[2,2]],"type":"even"},{"indices":[[4,2]],"type":"empty"}]},{"id":530,"constructors":"Generated","difficulty":"easy","dominoes":[[4,5],[5,6],[2,2],[1,2]],"regions":[{"indices":[[1,2],[1,1],[0,2],[1,0]],"type":"sum","target":16},{"indices":[[0,1]],"type":"even"},{"indices":[[3,1],[3,0]],"type":"odd"},{"indices":[[2,0]],"type":"empty"}]},{"id":531,"constructors":"Generated","difficulty":"medium","dominoes":[[0,3],[0,2],[1,6],[2,4],[0,1],[0,4]],"regions":[{"indices":[[0,5],[1,5],[0,4]],"type":"odd"},{"indices":[[1,0],[1,1]],"type":"less","target":7},{"indices":[[1,6]],"type":"even"},{"indices":[[3,2],[2,2],[1,2]],"type":"not_equal"},{"indices":[[1,3],[1,4]],"type":"sum","target":2},{"indices":[[2,0]],"type":"empty"}]},{"id":532,"constructors":"Generated","difficulty":"medium","dominoes":[[3,3],[4,6],[1,6],[1,1],[2,5]],"regions":[{"indices":[[0,1],[0,2],[1,1]],"type":"sum","target":8},{"indices":[[2,4],[2,3],[3,4]],"type":"sum","target":8},{"indices":[[1,0],[0,0]],"type":"odd"},{"indices":[[1,3],[0,3]],"type":"not_equal"}]},{"id":533,"constructors":"Generated","difficulty":"medium","dominoes":[[2,6],[2,5],[5,6],[1,1],[3,4],[3,6],[3,3]],"regions":[{"indices":[[1,0],[1,1],[2,0],[0,0]],"type":"odd"},{"indices":[[0,1],[0,2],[1,2],[0,3]],"type":"not_equal"},{"indices":[[2,1],[2,2]],"type":"odd"},{"indices":[[3,3],[2,3]],"type":"odd"},{"indices":[[1,4]],"type":"sum","target":6},{"indices":[[1,3]],"type":"sum","target":3}]},{"id":534,"constructors":"Generated","difficulty":"medium","dominoes":[[1,6],[4,6],[0,1],[0,0],[2,2]],"regions":[{"indices":[[3,1],[3,0],[2,1],[2,0]],"type":"sum","target":7},{"indices":[[0,0],[1,0],[0,1]],"type":"odd"},{"indices":[[0,2],[0,3]],"type":"equals"},{"indices":[[4,0]],"type":"even"}]},{"id":535,"constructors":"Generated","difficulty":"medium","dominoes":[[1,3],[3,3],[1,5],[1,2],[4,4],[3,6],[2,6]],"regions":[{"indices":[[3,3],[2,3],[4,3],[1,3]],"type":"sum","target":15},{"indices":[[0,2],[1,2],[0,1]],"type":"sum","target":6},{"indices":[[0,4],[0,3],[1,4]],"type":"greater","target":10},{"indices":[[1,0],[1,1],[0,0]],"type":"equals"},{"indices":[[2,2]],"type":"prime"}]},{"id":536,"constructors":"Generated","difficulty":"medium","dominoes":[[6,6],[2,2],[3,4],[1,3],[2,6],[2,5]],"regions":[{"indices":[[2,1],[3,1],[1,1]],"type":"odd"},{"indices":[[0,2],[0,1]],"type":"equals"},{"indices":[[2,2],[1,2],[1,3]],"type":"not_equal"},{"indices":[[4,2],[4,1]],"type":"even"},{"indices":[[1,0]],"type":"even"},{"indices":[[4,3]],"type":"empty"}]},{"id":537,"constructors":"Generated","difficulty":"medium","dominoes":[[4,6],[2,6],[0,3],[2,2],[5,5],[0,0]],"regions":[{"indices":[[1,2],[1,3],[0,2]],"type":"sum","target":10},{"indices":[[1,0],[1,1],[0,0]],"type":"sum","target":0},{"indices":[[3,1],[2,1]],"type":"sum","target":6},{"indices":[[2,0],[3,0]],"type":"equals"},{"indices":[[0,1]],"type":"sum","target":2},{"indices":[[2,3]],"type":"empty"}]},{"id":538,"constructors":"Generated","difficulty":"medium","dominoes":[[3,4],[2,4],[2,2],[0,3],[5,6],[2,5],[3,3]],"regions":[{"indices":[[1,1],[1,2],[1,0],[0,1]],"type":"greater","target":12},{"indices":[[3,2],[3,3],[2,2]],"type":"even"},{"indices":[[4,2]],"type":"odd"},{"indices":[[3,5],[4,5]],"type":"equals"},{"indices":[[2,3],[2,4]],"type":"not_equal"},{"indices":[[2,0]],"type":"empty"},{"indices":[[2,5]],"type":"empty"}]},{"id":539,"constructors":"Generated","difficulty":"medium","dominoes":[[2,6],[0,4],[1,2],[3,4],[1,6]],"regions":[{"indices":[[2,1],[2,0],[1,1]],"type":"odd"},{"indices":[[0,0],[0,1]],"type":"odd"},{"indices":[[0,3],[0,2]],"type":"even"},{"indices":[[2,2]],"type":"sum","target":1},{"indices":[[1,0]],"type":"sum","target":6},{"indices":[[3,0]],"type":"empty"}]},{"id":540,"constructors":"Generated","difficulty":"medium","dominoes":[[0,0],[2,4],[4,5],[2,6],[3,5],[4,6]],"regions":[{"indices":[[0,3],[1,3],[0,2]],"type":"sum","target":12},{"indices":[[3,1],[2,1]],"type":"sum","target":4},{"indices":[[1,5],[1,4]],"type":"not_equal"},{"indices":[[3,2]],"type":"sum","target":2},{"indices":[[1,2]],"type":"prime"},{"indices":[[1,0]],"type":"empty"},{"indices":[[1,1]],"type":"empty"},{"indices":[[2,0]],"type":"empty"}]},{"id":541,"constructors":"Generated","difficulty":"medium","dominoes":[[3,3],[0,3],[4,5],[2,6],[1,6],[5,6],[2,3]],"regions":[{"indices":[[2,2],[2,1],[1,2]],"type":"not_equal"},{"indices":[[1,1],[1,0],[2,0],[0,0]],"type":"sum","target":12},{"indices":[[3,3],[2,3]],"type":"even"},{"indices":[[3,0]],"type":"even"},{"indices":[[3,4]],"type":"sum","target":5},{"indices":[[4,5],[4,4]],"type":"prime"},{"indices":[[1,3]],"type":"empty"}]},{"id":542,"constructors":"Generated","difficulty":"medium","dominoes":[[0,1],[4,4],[2,6],[5,5],[0,5],[1,4]],"regions":[{"indices":[[2,3],[2,2],[3,3],[2,1]],"type":"odd"},{"indices":[[0,2],[1,2]],"type":"sum","target":3},{"indices":[[0,3]],"type":"even"},{"indices":[[1,0],[2,0]],"type":"equals"},{"indices":[[3,1],[3,2]],"type":"not_equal"},{"indices":[[1,1]],"type":"empty"}]},{"id":543,"constructors":"Generated","difficulty":"medium","dominoes":[[1,3],[0,4],[0,6],[1,5],[4,6],[4,4],[0,0]],"regions":[{"indices":[[2,1],[1,1],[2,2]],"type":"sum","target":10},{"indices":[[3,2],[3,3],[4,2]],"type":"sum","target":6},{"indices":[[4,3],[5,3],[6,3]],"type":"not_equal"},{"indices":[[1,2]],"type":"sum","target":0},{"indices":[[1,0]],"type":"prime"},{"indices":[[0,0]],"type":"empty"},{"indices":[[2,3]],"type":"empty"},{"indices":[[7,3]],"type":"empty"}]},{"id":544,"constructors":"Generated","difficulty":"medium","dominoes":[[3,5],[0,2],[6,6],[0,4],[3,6],[1,2]],"regions":[{"indices":[[2,0],[1,0],[2,1]],"type":"even"},{"indices":[[2,4],[2,3]],"type":"sum","target":12},{"indices":[[0,1],[1,1]],"type":"even"},{"indices":[[4,4],[3,4]],"type":"not_equal"},{"indices":[[3,0]],"type":"even"},{"indices":[[0,2]],"type":"empty"},{"indices":[[2,2]],"type":"empty"}]},{"id":545,"constructors":"Generated","difficulty":"medium","dominoes":[[3,3],[6,6],[3,6],[1,4],[1,1],[0,0]],"regions":[{"indices":[[1,3],[1,2],[1,4],[0,2]],"type":"not_equal"},{"indices":[[3,4],[4,4],[2,4]],"type":"sum","target":6},{"indices":[[1,6],[1,5]],"type":"equals"},{"indices":[[0,0]],"type":"prime"},{"indices":[[0,1]],"type":"odd"},{"indices":[[5,4]],"type":"empty"}]},{"id":546,"constructors":"Generated","difficulty":"medium","dominoes":[[4,4],[2,2],[1,6],[6,6],[0,6],[1,3],[0,0]],"regions":[{"indices":[[1,2],[1,3],[2,2],[1,4]],"type":"not_equal"},{"indices":[[1,5],[2,5]],"type":"even"},{"indices":[[4,0],[3,0],[4,1]],"type":"sum","target":1},{"indices":[[3,1]],"type":"sum","target":3},{"indices":[[0,4],[0,3]],"type":"equals"},{"indices":[[3,2]],"type":"empty"},{"indices":[[3,5]],"type":"empty"}]},{"id":547,"constructors":"Generated","difficulty":"medium","dominoes":[[3,3],[0,1],[0,2],[2,6],[1,1],[1,2]],"regions":[{"indices":[[4,2],[4,1],[4,3],[3,1]],"type":"sum","target":5},{"indices":[[1,2],[1,1],[1,3],[0,1]],"type":"sum","target":11},{"indices":[[1,0],[2,0]],"type":"odd"},{"indices":[[0,0]],"type":"prime"},{"indices":[[2,1]],"type":"sum","target":1}]},{"id":548,"constructors":"Generated","difficulty":"medium","dominoes":[[1,5],[1,1],[4,4],[2,6],[2,4],[0,4],[0,1]],"regions":[{"indices":[[2,3],[2,4],[2,2]],"type":"even"},{"indices":[[1,2],[1,1],[0,2],[2,1]],"type":"even"},{"indices":[[1,5],[2,5],[1,4]],"type":"odd"},{"indices":[[3,3]],"type":"sum","target":2},{"indices":[[1,0]],"type":"sum","target":5},{"indices":[[0,3]],"type":"sum","target":4},{"indices":[[3,1]],"type":"empty"}]},{"id":549,"constructors":"Generated","difficulty":"medium","dominoes":[[1,1],[4,5],[5,6],[1,3],[4,4],[2,5]],"regions":[{"indices":[[2,0],[2,1],[3,0],[1,1]],"type":"not_equal"},{"indices":[[1,2],[0,2],[2,2]],"type":"sum","target":8},{"indices":[[4,1],[3,1]],"type":"sum","target":8},{"indices":[[2,4]],"type":"odd"},{"indices":[[0,1]],"type":"prime"},{"indices":[[2,3]],"type":"empty"}]},{"id":550,"constructors":"Generated","difficulty":"medium","dominoes":[[6,6],[3,5],[0,6],[0,0],[2,3],[1,6],[0,1]],"regions":[{"indices":[[1,1],[2,1],[0,1],[1,2]],"type":"odd"},{"indices":[[3,2],[3,3],[3,1]],"type":"not_equal"},{"indices":[[6,0],[5,0],[4,0]],"type":"odd"},{"indices":[[0,2]],"type":"even"},{"indices":[[2,2]],"type":"sum","target":6},{"indices":[[3,0]],"type":"empty"},{"indices":[[3,4]],"type":"empty"}]},{"id":551,"constructors":"Generated","difficulty":"hard","dominoes":[[1,2],[0,1],[4,4],[1,3],[5,6],[1,5],[2,2],[1,1],[3,5]],"regions":[{"indices":[[0,1],[0,0],[0,2],[1,0]],"type":"odd"},{"indices":[[2,4],[1,4],[2,3]],"type":"not_equal"},{"indices":[[2,1],[2,2],[2,0],[3,1]],"type":"even"},{"indices":[[3,3],[3,2],[4,3]],"type":"sum","target":12},{"indices":[[1,2],[1,3]],"type":"odd"},{"indices":[[4,2]],"type":"prime"},{"indices":[[3,0]],"type":"sum","target":1}]},{"id":552,"constructors":"Generated","difficulty":"hard","dominoes":[[2,2],[1,4],[4,6],[5,5],[6,6],[1,1],[3,4],[0,1],[4,4]],"regions":[{"indices":[[2,1],[3,1],[1,1]],"type":"even"},{"indices":[[2,2],[2,3],[3,3]],"type":"sum","target":7},{"indices":[[2,4],[3,4],[1,4],[3,5]],"type":"sum","target":18},{"indices":[[0,2],[0,3],[0,1]],"type":"odd"},{"indices":[[1,3]],"type":"sum","target":4},{"indices":[[4,3]],"type":"odd"},{"indices":[[1,5]],"type":"sum","target":0},{"indices":[[1,0]],"type":"sum","target":2},{"indices":[[4,1]],"type":"sum","target":4}]},{"id":553,"constructors":"Generated","difficulty":"hard","dominoes":[[2,2],[0,2],[1,5],[0,5],[1,6],[2,5],[3,6],[0,6],[2,3],[1,2]],"regions":[{"indices":[[1,2],[1,3],[1,1],[2,2]],"type":"not_equal"},{"indices":[[1,4],[0,4],[1,5]],"type":"odd"},{"indices":[[2,3],[3,3],[3,4]],"type":"sum","target":11},{"indices":[[3,5],[4,5]],"type":"equals"},{"indices":[[3,6],[3,7]],"type":"not_equal"},{"indices":[[0,3]],"type":"sum","target":5},{"indices":[[4,2]],"type":"odd"},{"indices":[[3,2]],"type":"prime"},{"indices":[[1,0]],"type":"empty"},{"indices":[[4,7]],"type":"empty"},{"indices":[[5,5]],"type":"empty"}]},{"id":554,"constructors":"Generated","difficulty":"hard","dominoes":[[3,6],[3,5],[1,3],[0,1],[3,3],[1,5],[1,2],[0,0],[0,4],[6,6]],"regions":[{"indices":[[4,0],[4,1],[3,0],[3,1]],"type":"odd"},{"indices":[[1,2],[2,2],[0,2],[1,1]],"type":"not_equal"},{"indices":[[2,3],[3,3]],"type":"odd"},{"indices":[[5,3],[6,3]],"type":"sum","target":1},{"indices":[[0,3]],"type":"even"},{"indices":[[3,4]],"type":"even"},{"indices":[[0,0],[1,0]],"type":"sum","target":9},{"indices":[[5,2],[4,2]],"type":"not_equal"},{"indices":[[2,1]],"type":"empty"},{"indices":[[7,3]],"type":"empty"}]},{"id":555,"constructors":"Generated","difficulty":"hard","dominoes":[[1,5],[2,3],[0,6],[1,1],[0,3],[6,6],[2,6],[5,6],[3,3],[1,2]],"regions":[{"indices":[[5,4],[4,4],[6,4],[4,3]],"type":"sum","target":12},{"indices":[[3,3],[2,3],[1,3]],"type":"not_equal"},{"indices":[[0,2],[0,3],[1,2],[0,4]],"type":"sum","target":12},{"indices":[[2,1],[1,1],[3,1]],"type":"even"},{"indices":[[3,0],[2,0]],"type":"sum","target":3},{"indices":[[1,4],[1,5]],"type":"odd"},{"indices":[[4,1]],"type":"sum","target":6},{"indices":[[4,5]],"type":"sum","target":3}]},{"id":556,"constructors":"Generated","difficulty":"hard","dominoes":[[3,3],[0,0],[2,6],[5,5],[0,3],[3,4],[1,1],[2,5],[0,6],[0,5]],"regions":[{"indices":[[1,0],[2,0],[1,1]],"type":"not_equal"},{"indices":[[2,1],[2,2],[3,1],[3,2]],"type":"odd"},{"indices":[[4,2],[4,3]],"type":"odd"},{"indices":[[0,2],[0,1]],"type":"odd"},{"indices":[[7,4],[6,4]],"type":"equals"},{"indices":[[0,3]],"type":"sum","target":2},{"indices":[[4,1],[5,1]],"type":"sum","target":2},{"indices":[[5,3],[5,4]],"type":"greater","target":5},{"indices":[[6,3]],"type":"empty"},{"indices":[[7,3]],"type":"empty"}]},{"id":557,"constructors":"Generated","difficulty":"hard","dominoes":[[1,4],[3,6],[3,3],[4,6],[5,6],[2,3],[2,6],[1,1],[0,5]],"regions":[{"indices":[[2,1],[2,2],[1,1],[3,1]],"type":"sum","target":18},{"indices":[[1,2],[0,2],[0,1]],"type":"not_equal"},{"indices":[[0,5],[1,5],[0,4]],"type":"sum","target":13},{"indices":[[2,5],[2,4]],"type":"odd"},{"indices":[[0,3]],"type":"even"},{"indices":[[3,4],[4,4]],"type":"prime"},{"indices":[[3,0],[4,0]],"type":"equals"},{"indices":[[2,3]],"type":"odd"}]},{"id":558,"constructors":"Generated","difficulty":"hard","dominoes":[[3,3],[2,4],[1,1],[5,5],[4,5],[0,1],[4,6],[2,3]],"regions":[{"indices":[[0,2],[0,3],[1,2],[1,3]],"type":"not_equal"},{"indices":[[1,4],[2,4],[1,5]],"type":"sum","target":13},{"indices":[[2,2],[2,3],[3,2]],"type":"even"},{"indices":[[3,1],[2,1]],"type":"sum","target":4},{"indices":[[1,1]],"type":"odd"},{"indices":[[3,0]],"type":"prime"},{"indices":[[2,0]],"type":"sum","target":3},{"indices":[[3,4]],"type":"sum","target":6}]},{"id":559,"constructors":"Generated","difficulty":"hard","dominoes":[[0,5],[1,5],[1,1],[2,5],[4,6],[1,6],[2,2],[1,4]],"regions":[{"indices":[[5,2],[4,2],[5,1],[4,1]],"type":"not_equal"},{"indices":[[1,2],[1,3],[0,2],[1,1]],"type":"sum","target":13},{"indices":[[5,0],[6,0],[4,0]],"type":"even"},{"indices":[[3,1],[2,1]],"type":"sum","target":5},{"indices":[[1,4]],"type":"sum","target":1},{"indices":[[0,1]],"type":"prime"},{"indices":[[7,0]],"type":"sum","target":2}]},{"id":560,"constructors":"Generated","difficulty":"hard","dominoes":[[2,4],[0,3],[1,3],[0,2],[1,1],[3,6],[0,5],[6,6],[1,6]],"regions":[{"indices":[[2,5],[2,4],[1,5],[2,6]],"type":"sum","target":7},{"indices":[[1,3],[1,4],[2,3],[0,3]],"type":"odd"},{"indices":[[2,2],[1,2],[2,1]],"type":"not_equal"},{"indices":[[1,7],[2,7]],"type":"odd"},{"indices":[[1,1],[1,0]],"type":"even"},{"indices":[[1,6]],"type":"sum","target":6},{"indices":[[0,4]],"type":"even"},{"indices":[[2,8]],"type":"sum","target":3}]},{"id":561,"constructors":"Generated","difficulty":"hard","dominoes":[[1,3],[0,4],[0,6],[6,6],[1,4],[3,5],[2,5],[2,3]],"regions":[{"indices":[[0,1],[1,1],[0,0]],"type":"sum","target":12},{"indices":[[2,2],[1,2],[2,3],[1,3]],"type":"odd"},{"indices":[[4,4],[3,4]],"type":"sum","target":9},{"indices":[[0,4],[1,4]],"type":"odd"},{"indices":[[2,0],[1,0]],"type":"sum","target":4},{"indices":[[3,3]],"type":"sum","target":6},{"indices":[[0,3]],"type":"sum","target":2},{"indices":[[4,5]],"type":"sum","target":2}]},{"id":562,"constructors":"Generated","difficulty":"hard","dominoes":[[2,5],[0,3],[2,4],[1,1],[1,6],[3,3],[3,5],[1,3],[4,5],[4,6]],"regions":[{"indices":[[2,3],[2,4],[2,2],[3,3]],"type":"sum","target":13},{"indices":[[0,2],[1,2],[0,1],[1,1]],"type":"sum","target":6},{"indices":[[3,2],[3,1],[4,2]],"type":"odd"},{"indices":[[5,2],[5,1],[5,3]],"type":"greater","target":8},{"indices":[[6,1],[7,1]],"type":"sum","target":10},{"indices":[[4,1]],"type":"odd"},{"indices":[[3,0]],"type":"sum","target":2},{"indices":[[2,1]],"type":"sum","target":0},{"indices":[[2,5]],"type":"sum","target":5}]},{"id":563,"constructors":"Generated","difficulty":"hard","dominoes":[[0,3],[2,6],[1,4],[0,1],[1,6],[2,4],[1,5],[6,6],[1,2]],"regions":[{"indices":[[2,3],[1,3],[2,2],[3,3]],"type":"sum","target":16},{"indices":[[4,2],[4,3],[3,2],[4,1]],"type":"sum","target":14},{"indices":[[2,0],[2,1],[1,0]],"type":"sum","target":12},{"indices":[[0,2],[0,1]],"type":"sum","target":1},{"indices":[[1,4]],"type":"odd"},{"indices":[[1,2],[1,1]],"type":"sum","target":3},{"indices":[[4,4]],"type":"sum","target":2},{"indices":[[3,1]],"type":"sum","target":2}]},{"id":564,"constructors":"Generated","difficulty":"hard","dominoes":[[2,5],[3,4],[0,1],[3,5],[2,3],[4,5],[1,1],[1,5],[0,2]],"regions":[{"indices":[[2,1],[3,1],[1,1]],"type":"sum","target":8},{"indices":[[1,3],[1,4],[0,3]],"type":"even"},{"indices":[[4,0],[4,1],[3,0]],"type":"prime"},{"indices":[[0,5],[0,4]],"type":"odd"},{"indices":[[0,1],[0,2]],"type":"odd"},{"indices":[[1,5]],"type":"sum","target":2},{"indices":[[2,4],[3,4]],"type":"not_equal"},{"indices":[[5,1]],"type":"sum","target":5},{"indices":[[3,2]],"type":"empty"}]},{"id":565,"constructors":"Generated","difficulty":"hard","dominoes":[[0,0],[0,2],[1,3],[2,5],[2,4],[4,5],[6,6],[3,4],[0,3],[4,4]],"regions":[{"indices":[[2,0],[3,0],[2,1],[4,0]],"type":"not_equal"},{"indices":[[0,3],[1,3],[0,4]],"type":"even"},{"indices":[[2,4],[3,4],[2,3]],"type":"even"},{"indices":[[4,2],[3,2]],"type":"equals"},{"indices":[[3,3],[4,3]],"type":"sum","target":6},{"indices":[[4,5],[4,4],[4,6]],"type":"even"},{"indices":[[2,2]],"type":"even"},{"indices":[[5,0]],"type":"less","target":5},{"indices":[[1,2]],"type":"sum","target":3}]},{"id":566,"constructors":"Generated","difficulty":"hard","dominoes":[[4,4],[2,4],[2,6],[0,0],[0,3],[2,5],[1,1],[3,5],[5,5]],"regions":[{"indices":[[3,0],[3,1],[2,0],[4,0]],"type":"odd"},{"indices":[[2,2],[2,3],[3,2]],"type":"even"},{"indices":[[1,1],[2,1],[0,1],[1,2]],"type":"sum","target":18},{"indices":[[6,0],[5,0]],"type":"even"},{"indices":[[1,3]],"type":"even"},{"indices":[[3,4],[3,3]],"type":"sum","target":8},{"indices":[[0,2]],"type":"sum","target":2},{"indices":[[7,0]],"type":"sum","target":5}]},{"id":567,"constructors":"Generated","difficulty":"hard","dominoes":[[1,1],[5,5],[2,6],[0,4],[2,5],[1,6],[0,2],[0,6],[0,3],[3,3]],"regions":[{"indices":[[4,2],[4,3],[3,2]],"type":"not_equal"},{"indices":[[1,2],[1,1],[0,2]],"type":"odd"},{"indices":[[5,3],[5,4],[4,4]],"type":"odd"},{"indices":[[2,1],[2,0],[3,1]],"type":"odd"},{"indices":[[3,0],[4,0],[5,0]],"type":"sum","target":8},{"indices":[[0,3],[0,4]],"type":"sum","target":6},{"indices":[[0,1]],"type":"sum","target":1},{"indices":[[5,1],[6,1]],"type":"sum","target":6}]},{"id":568,"constructors":"Generated","difficulty":"hard","dominoes":[[6,6],[4,5],[1,3],[1,4],[0,3],[0,4],[5,5],[0,1],[2,2],[2,6]],"regions":[{"indices":[[1,2],[2,2],[1,1],[1,3]],"type":"less","target":13},{"indices":[[3,2],[3,3],[4,2]],"type":"greater","target":8},{"indices":[[0,4],[0,3]],"type":"sum","target":3},{"indices":[[1,0],[2,0],[3,0]],"type":"sum","target":11},{"indices":[[4,0]],"type":"even"},{"indices":[[0,5],[0,6],[0,7]],"type":"not_equal"},{"indices":[[1,7]],"type":"sum","target":2},{"indices":[[5,2]],"type":"sum","target":4},{"indices":[[2,1]],"type":"empty"},{"indices":[[2,3]],"type":"empty"}]},{"id":569,"constructors":"Generated","difficulty":"hard","dominoes":[[0,3],[6,6],[2,6],[0,4],[4,4],[1,4],[1,3],[1,5],[1,2]],"regions":[{"indices":[[3,4],[3,3],[2,4]],"type":"not_equal"},{"indices":[[2,1],[2,0],[1,1]],"type":"odd"},{"indices":[[3,1],[3,2],[4,1],[5,1]],"type":"odd"},{"indices":[[1,2],[0,2],[0,3]],"type":"even"},{"indices":[[2,3]],"type":"sum","target":4},{"indices":[[4,4]],"type":"sum","target":5},{"indices":[[0,4]],"type":"sum","target":1},{"indices":[[1,0]],"type":"sum","target":3},{"indices":[[0,1]],"type":"sum","target":1}]},{"id":570,"constructors":"Generated","difficulty":"hard","dominoes":[[0,0],[0,5],[0,4],[4,6],[0,1],[0,2],[3,3],[1,2],[3,5]],"regions":[{"indices":[[5,3],[4,3],[5,4]],"type":"not_equal"},{"indices":[[1,1],[1,0],[2,1],[2,0]],"type":"odd"},{"indices":[[3,3],[3,2]],"type":"even"},{"indices":[[4,5],[5,5]],"type":"sum","target":6},{"indices":[[2,4],[2,3],[2,2]],"type":"even"},{"indices":[[4,4]],"type":"sum","target":2},{"indices":[[5,6]],"type":"sum","target":3},{"indices":[[3,0]],"type":"sum","target":2},{"indices":[[0,0]],"type":"empty"}]}]')
  , ii = cy.filter(q => {
    const z = q.regions;
    let E = 0
      , r = 0;
    return z.forEach(M => M.indices.forEach( ([D,j]) => {
        E = Math.max(E, D),
        r = Math.max(r, j)
    }
    )),
    E < 8 && r < 8
}
);
console.log("Total games:", ii.length);
const ly = q => ii.find(E => E.id === parseInt(q)) || ii[0]
  , dy = () => {
    const q = ii
      , z = q.length > 0 ? q : ii
      , E = new Date(2025,4,22)
      , M = new Date().getTime() - E.getTime()
      , D = Math.floor(M / (1e3 * 3600 * 24))
      , j = Math.max(0, D % z.length);
    return z[j]
}
  , ry = q => ii.filter(z => z.difficulty === q)
  , oy = () => {
    const q = new Set(ii.map(z => z.difficulty));
    return Array.from(q).sort()
}
  , yy = (q=null) => {
    const z = () => {
        const U = new URLSearchParams(window.location.search).get("gameId");
        return U ? ly(U) : q || dy()
    }
      , E = () => {
        const U = new URLSearchParams(window.location.search).get("theme");
        if (U)
            return U;
        try {
            const P = localStorage.getItem("dominoPuzzle_theme");
            if (P)
                return P
        } catch (P) {
            console.log("localStorage not available:", P)
        }
        return "classic"
    }
      , [r,M] = ye.useState(z())
      , [D,j] = ye.useState(E())
      , [Q,C] = ye.useState([0, 0])
      , [b,R] = ye.useState([])
      , [J,X] = ye.useState([])
      , [se,Z] = ye.useState(!1)
      , [ce,ge] = ye.useState([])
      , [Oe,ie] = ye.useState([])
      , [Y,L] = ye.useState(!1)
      , [H,V] = ye.useState(!1)
      , [_e,pe] = ye.useState(new Set)
      , [xe,re] = ye.useState(!1)
      , [I,Me] = ye.useState(!1)
      , [le,ne] = ye.useState({
        active: !1,
        message: "",
        type: "info"
    })
      , [fe,y] = ye.useState([])
      , [S,O] = ye.useState(null)
      , [ue,l] = ye.useState([])
      , [_,A] = ye.useState({
        seconds: 0,
        isRunning: !1
    });
    ye.useEffect( () => {
        zo();
        const [B,U] = Do(r.regions);
        C([B, U]),
        R(r.dominoes),
        X(Array(r.dominoes.length).fill(0)),
        ge(Array(r.dominoes.length).fill(null));
        const P = Array(B).fill().map( () => Array(U).fill(null));
        ie(P),
        pe(sy(r.regions)),
        A({
            seconds: 0,
            isRunning: !0
        })
    }
    , [r]),
    ye.useEffect( () => {
        let B;
        return _.isRunning && !Y && (B = setInterval( () => {
            A(U => ({
                ...U,
                seconds: U.seconds + 1
            }))
        }
        , 1e3)),
        Y && _.isRunning && A(U => ({
            ...U,
            isRunning: !1
        })),
        () => {
            B && clearInterval(B)
        }
    }
    , [_.isRunning, Y]);
    const N = ye.useCallback( () => {
        X(B => {
            const U = [...B];
            for (let P = 0; P < U.length; P++)
                ce[P] === null && (U[P] = 0);
            return U
        }
        ),
        Z(!1)
    }
    , [ce]);
    ye.useEffect( () => {
        const B = U => {
            se && (U.target.closest(".domino-wrapper") || N())
        }
        ;
        return document.addEventListener("click", B, {
            capture: !1
        }),
        () => {
            document.removeEventListener("click", B, {
                capture: !1
            })
        }
    }
    , [se, N]);
    const K = B => {
        X(U => {
            const P = [...U];
            for (let Ye = 0; Ye < P.length; Ye++)
                Ye !== B && ce[Ye] === null && (P[Ye] = 0);
            const de = (P[B] + 1) % 4;
            return P[B] = de,
            Z(!0),
            P
        }
        )
    }
      , me = (B, U, P, de) => {
        const [Ye,ve] = Q
          , Ne = de % 2 === 1;
        if (Ne) {
            if (B + 1 >= Ye)
                return !1
        } else if (U + 1 >= ve)
            return !1;
        if (Oe[B][U] !== null)
            return !1;
        if (Ne) {
            if (Oe[B + 1][U] !== null)
                return !1
        } else if (Oe[B][U + 1] !== null)
            return !1;
        const qe = `${B},${U}`;
        let Ae;
        return Ne ? Ae = `${B + 1},${U}` : Ae = `${B},${U + 1}`,
        !(!_e.has(qe) || !_e.has(Ae))
    }
      , $ = (B, U="info") => {
        let P = B;
        B.includes("Keep trying") && (P = B + " Check browser console (F12) for detailed validation info."),
        ne({
            active: !0,
            message: P,
            type: U
        }),
        setTimeout( () => ne({
            active: !1,
            message: "",
            type: "info"
        }), 5e3)
    }
      , ot = (B, U, P) => {
        const {dominoIndex: de, orientation: Ye, cellX: ve, cellY: Ne, dropClientX: qe, dropClientY: Ae} = P
          , et = 64;
        let tt = B
          , ut = U
          , Fe = !1;
        const Xt = Ye % 2 === 1;
        if (Xt ? ((Ne ? (Ae - Ne) / et : .5) < .5 && B > 0 && me(B - 1, U, de, Ye) && (tt = B - 1,
        Fe = !0),
        !Fe && me(B, U, de, Ye) && (Fe = !0)) : ((ve ? (qe - ve) / et : .5) < .5 && U > 0 && me(B, U - 1, de, Ye) && (ut = U - 1,
        Fe = !0),
        !Fe && me(B, U, de, Ye) && (Fe = !0)),
        !Fe) {
            const st = [{
                row: B - 1,
                col: U
            }, {
                row: B,
                col: U - 1
            }, {
                row: B + 1,
                col: U
            }, {
                row: B,
                col: U + 1
            }, {
                row: B - 1,
                col: U - 1
            }, {
                row: B - 1,
                col: U + 1
            }, {
                row: B + 1,
                col: U - 1
            }, {
                row: B + 1,
                col: U + 1
            }];
            for (const ke of st)
                if (!(ke.row < 0 || ke.col < 0) && !(ke.row >= Q[0] || ke.col >= Q[1]) && me(ke.row, ke.col, de, Ye)) {
                    tt = ke.row,
                    ut = ke.col,
                    Fe = !0;
                    break
                }
        }
        if (!Fe) {
            $("Cannot place domino here", "error");
            return
        }
        const Dt = `${tt},${ut}`;
        let kt;
        if (Xt ? kt = `${tt + 1},${ut}` : kt = `${tt},${ut + 1}`,
        !_e.has(Dt) || !_e.has(kt)) {
            $("Dominoes must be placed entirely within regions", "error");
            return
        }
        const it = Oe.map(st => [...st]);
        if (S === de && ce[de] !== null) {
            const {row: st, col: ke, orientation: Mt} = ce[de]
              , Ti = Mt % 2 === 1;
            it[st][ke] = null,
            Ti ? it[st + 1][ke] = null : it[st][ke + 1] = null
        }
        let zt, St;
        switch (Ye) {
        case 0:
            zt = b[de][0],
            St = b[de][1];
            break;
        case 1:
            zt = b[de][0],
            St = b[de][1];
            break;
        case 2:
            zt = b[de][1],
            St = b[de][0];
            break;
        case 3:
            zt = b[de][1],
            St = b[de][0];
            break;
        default:
            zt = b[de][0],
            St = b[de][1]
        }
        Xt ? (it[tt][ut] = {
            value: zt,
            dominoIndex: de
        },
        it[tt + 1][ut] = {
            value: St,
            dominoIndex: de
        }) : (it[tt][ut] = {
            value: zt,
            dominoIndex: de
        },
        it[tt][ut + 1] = {
            value: St,
            dominoIndex: de
        }),
        ie(it);
        const It = [...ce];
        It[de] = {
            row: tt,
            col: ut,
            orientation: Ye
        },
        ge(It),
        X(st => {
            const ke = [...st];
            for (let Mt = 0; Mt < ke.length; Mt++)
                Mt !== de && It[Mt] === null && (ke[Mt] = 0);
            return ke
        }
        ),
        Z(!1),
        S === de && k(),
        $("Domino placed", "success"),
        setTimeout( () => {
            yt(it, It)
        }
        , 100)
    }
      , F = B => {
        ce[B] !== null && (O(B),
        $("Domino selected", "info"))
    }
      , k = () => {
        O(null)
    }
      , Ee = B => {
        if (ce[B] === null)
            return;
        const {row: U, col: P, orientation: de} = ce[B]
          , Ye = de % 2 === 1
          , ve = Oe.map(qe => [...qe]);
        ve[U][P] = null,
        Ye ? ve[U + 1][P] = null : ve[U][P + 1] = null,
        ie(ve);
        const Ne = [...ce];
        Ne[B] = null,
        ge(Ne),
        X(qe => {
            const Ae = [...qe];
            for (let et = 0; et < Ae.length; et++)
                Ne[et] === null && (Ae[et] = 0);
            return Ae
        }
        ),
        Z(!1),
        V(!1),
        S === B && k(),
        $("Domino removed", "info")
    }
      , yt = (B, U) => {
        const P = !U.some(ve => ve === null);
        if (V(P),
        console.log("🔍 Checking win condition - All dominoes placed:", P),
        !P) {
            l([]);
            return
        }
        let de = !0
          , Ye = [];
        r.regions.forEach( (ve, Ne) => {
            if (ve.type === "empty") {
                console.log("⏩ Skipping empty region:", ve);
                return
            }
            const qe = ve.indices.map( ([tt,ut]) => {
                var Fe;
                return (Fe = B[tt][ut]) == null ? void 0 : Fe.value
            }
            );
            if (console.log(`🧩 Checking region of type "${ve.type}"`, ve),
            console.log("📊 Cell values in region:", qe),
            ve.target !== void 0 && console.log("🎯 Region target:", ve.target),
            qe.some(tt => tt === void 0)) {
                console.log("❌ Region has empty cells, skipping validation"),
                de = !1,
                Ye.push(Ne);
                return
            }
            let Ae = !0
              , et = "";
            switch (ve.type) {
            case "equals":
                const tt = qe[0]
                  , ut = qe.every(ft => ft === tt);
                Ae = ut,
                ut || (et = `Not all values equal to ${tt}`),
                console.log(`🔍 Equals check: ${ut ? "PASSED ✅" : "FAILED ❌"}`);
                break;
            case "not_equal":
                const Fe = new Set(qe)
                  , Xt = Fe.size === qe.length;
                Ae = Xt,
                Xt || (et = `Region has duplicate values: ${qe.join(", ")}`),
                console.log(`🔍 Not Equal check: ${Xt ? "PASSED ✅" : "FAILED ❌"}`),
                console.log(`   Unique values: ${Fe.size}, Total cells: ${qe.length}`);
                break;
            case "sum":
                const Dt = qe.reduce( (ft, wt) => ft + wt, 0)
                  , kt = Dt === ve.target;
                Ae = kt,
                kt || (et = `Sum ${Dt} does not equal target ${ve.target}`),
                console.log(`🔍 Sum check: ${kt ? "PASSED ✅" : "FAILED ❌"}`),
                console.log(`   Sum: ${Dt}, Target: ${ve.target}`);
                break;
            case "greater":
                const it = qe.reduce( (ft, wt) => ft + wt, 0)
                  , zt = it > ve.target;
                Ae = zt,
                zt || (et = `Sum of values ${it} is not greater than ${ve.target}`),
                console.log(`🔍 Greater check: ${zt ? "PASSED ✅" : "FAILED ❌"}`),
                console.log(`   Values: ${qe.join(", ")}, Sum: ${it}, Target: ${ve.target}`);
                break;
            case "less":
                const St = qe.reduce( (ft, wt) => ft + wt, 0)
                  , It = St < ve.target;
                Ae = It,
                It || (et = `Sum of values ${St} is not less than ${ve.target}`),
                console.log(`🔍 Less check: ${It ? "PASSED ✅" : "FAILED ❌"}`),
                console.log(`   Values: ${qe.join(", ")}, Sum: ${St}, Target: ${ve.target}`);
                break;
            case "even":
                const st = qe.reduce( (ft, wt) => ft + wt, 0)
                  , ke = st % 2 === 0;
                Ae = ke,
                ke || (et = `Sum ${st} is not even`),
                console.log(`🔍 Even check: ${ke ? "PASSED ✅" : "FAILED ❌"}`),
                console.log(`   Values: ${qe.join(", ")}, Sum: ${st}`);
                break;
            case "odd":
                const Mt = qe.reduce( (ft, wt) => ft + wt, 0)
                  , Ti = Mt % 2 === 1;
                Ae = Ti,
                Ti || (et = `Sum ${Mt} is not odd`),
                console.log(`🔍 Odd check: ${Ti ? "PASSED ✅" : "FAILED ❌"}`),
                console.log(`   Values: ${qe.join(", ")}, Sum: ${Mt}`);
                break;
            case "prime":
                const ta = [2, 3, 5]
                  , $i = qe.every(ft => ta.includes(ft));
                Ae = $i,
                $i || (et = `Not all values are prime (2, 3, or 5): ${qe.join(", ")}`),
                console.log(`🔍 Prime check: ${$i ? "PASSED ✅" : "FAILED ❌"}`),
                console.log(`   Values: ${qe.join(", ")}, Prime values only: 2, 3, 5`);
                break;
            default:
                console.warn(`⚠️ Unknown region type: ${ve.type}`);
                break
            }
            Ae || (de = !1,
            Ye.push(Ne),
            console.log(`❌ Region failed validation: ${et}`))
        }
        ),
        console.log("🏁 Final validation result:", de ? "SUCCESS ✅" : "FAILED ❌"),
        de || console.log("❌ Failed region indices:", Ye),
        l(Ye),
        L(de),
        de ? $("Puzzle solved! Congratulations!", "success") : P && $("Keep trying! Some constraints are not satisfied. Check the red indicators.", "warning")
    }
      , We = () => {
        const [B,U] = Q
          , P = Array(B).fill().map( () => Array(U).fill(null));
        ie(P),
        ge(Array(b.length).fill(null)),
        X(Array(b.length).fill(0)),
        Z(!1),
        L(!1),
        V(!1),
        l([]),
        $("Game reset", "info")
    }
      , ht = (B=null) => {
        zo();
        let U = ii;
        B && B !== "all" && (U = ii.filter(Ne => Ne.difficulty === B),
        U.length === 0 && (U = ii));
        let P;
        do
            P = Math.floor(Math.random() * U.length);
        while (U[P].id === r.id && U.length > 1);
        M(U[P]);
        const [de,Ye] = Do(U[P].regions)
          , ve = Array(de).fill().map( () => Array(Ye).fill(null));
        ie(ve),
        ge(Array(U[P].dominoes.length).fill(null)),
        X(Array(U[P].dominoes.length).fill(0)),
        Z(!1),
        L(!1),
        V(!1),
        l([]),
        A({
            seconds: 0,
            isRunning: !0
        }),
        $(`New ${B === "all" ? "" : B + " "}game loaded`, "success")
    }
      , Ht = () => ii.length
      , en = B => {
        const U = Math.floor(B / 60)
          , P = B % 60;
        return `${U.toString().padStart(2, "0")}:${P.toString().padStart(2, "0")}`
    }
      , mu = (B, U) => {
        const P = ny(r.regions, B, U);
        P >= 0 && y([P])
    }
      , Yt = () => {
        y([])
    }
      , gu = () => {
        Me(!0),
        $("Hint shown", "info"),
        setTimeout( () => Me(!1), 5e3)
    }
      , Pn = () => {
        re(B => !B)
    }
      , ea = B => {
        j(B);
        try {
            localStorage.setItem("dominoPuzzle_theme", B)
        } catch (P) {
            console.log("Could not save theme to localStorage:", P)
        }
        const U = new URL(window.location);
        U.searchParams.set("theme", B),
        window.history.pushState({}, "", U)
    }
    ;
    return {
        gridDimensions: Q,
        dominoes: b,
        dominoOrientations: J,
        dominoPositions: ce,
        grid: Oe,
        isGameWon: Y,
        isAllDominoesPlaced: H,
        cellsInGame: _e,
        showRules: xe,
        showHint: I,
        visualFeedback: le,
        highlightedRegions: fe,
        selectedPlacedDomino: S,
        failedRegions: ue,
        isRotatingDomino: se,
        gameData: r,
        timer: _,
        formatTime: en,
        currentTheme: D,
        availableThemes: ty(),
        rotateDomino: K,
        handleDrop: ot,
        removeDomino: Ee,
        resetGame: We,
        loadNewGame: ht,
        handleCellMouseEnter: mu,
        handleCellMouseLeave: Yt,
        getHint: gu,
        toggleRules: Pn,
        selectPlacedDomino: F,
        clearSelectedDomino: k,
        getTotalGames: Ht,
        getGamesByDifficulty: ry,
        getAvailableDifficulties: oy,
        changeTheme: ea
    }
}
  , fy = ({gridDimensions: q, gameData: z, grid: E, cellsInGame: r, dominoPositions: M, handleCellMouseEnter: D, handleCellMouseLeave: j, handleDrop: Q, removeDomino: C, highlightedRegions: b, selectedPlacedDomino: R, selectPlacedDomino: J, clearSelectedDomino: X, failedRegions: se, currentTheme: Z}) => {
    const ce = Ps(Z)
      , ge = q[1] * (Qe + Be) - Be
      , Oe = q[0] * (Qe + Be) - Be
      , ie = () => {
        R !== null && X()
    }
    ;
    return fu.useEffect( () => {
        const Y = L => {
            if (!L.detail)
                return;
            const {dominoIndex: H, orientation: V, clientX: _e, clientY: pe, cellRow: xe, cellCol: re} = L.detail
              , I = {
                dominoIndex: H,
                orientation: V,
                dropClientX: _e,
                dropClientY: pe,
                cellX: L.target.getBoundingClientRect().left,
                cellY: L.target.getBoundingClientRect().top
            };
            Q(xe, re, I)
        }
        ;
        return document.addEventListener("domino-drop", Y),
        () => {
            document.removeEventListener("domino-drop", Y)
        }
    }
    , [Q]),
    fu.useEffect( () => () => {
        document.querySelectorAll('[id^="domino-ghost"], [id^="placed-domino-ghost"]').forEach(L => L.remove())
    }
    , []),
    p.jsxs("div", {
        className: "relative mb-2 rounded-xl overflow-visible",
        style: {
            width: `${ge + Be * 2}px`,
            height: `${Oe + Be * 2}px`,
            backgroundColor: ce.gridBg,
            borderRadius: ce.boardRadius,
            overflow: "visible"
        },
        onClick: ie,
        children: [p.jsx("div", {
            className: "absolute inset-0 grid",
            style: {
                gridTemplateRows: `repeat(${q[0]}, ${Qe}px)`,
                gridTemplateColumns: `repeat(${q[1]}, ${Qe}px)`,
                gap: `${Be}px`,
                padding: `${Be}px`
            },
            children: Array.from({
                length: q[0]
            }).map( (Y, L) => Array.from({
                length: q[1]
            }).map( (H, V) => p.jsx("div", {
                className: "rounded-lg",
                style: {
                    backgroundColor: r.has(`${L},${V}`) ? ce.cellBg : "transparent",
                    width: "100%",
                    height: "100%",
                    opacity: r.has(`${L},${V}`) ? 1 : .25
                }
            }, `base-cell-${L}-${V}`)))
        }), p.jsx("svg", {
            width: ge + Be * 2,
            height: Oe + Be * 2,
            viewBox: `0 0 ${ge + Be * 2} ${Oe + Be * 2}`,
            style: {
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: 25,
                pointerEvents: "none"
            },
            className: "domino-regions",
            children: z.regions.map( (Y, L) => {
                if (Y.type === "empty")
                    return null;
                const H = Mo(Y, L, Z)
                  , V = b.includes(L)
                  , _e = V ? .35 : .15;
                return p.jsxs("g", {
                    className: V ? "highlighted-region" : "",
                    children: [p.jsx("path", {
                        d: uy(Y, Qe, Be),
                        fill: H.stroke,
                        fillOpacity: _e,
                        strokeWidth: "0",
                        className: "transition-all duration-200"
                    }), p.jsx("path", {
                        d: ay(Y, Qe, Be),
                        fill: "none",
                        stroke: H.stroke,
                        strokeWidth: V ? "3" : "2.5",
                        strokeLinecap: "round",
                        strokeDasharray: "8 4",
                        className: "transition-all duration-200"
                    })]
                }, `region-${L}`)
            }
            )
        }), z.regions.map(Y => Y.indices.map( ([L,H]) => {
            const V = L * (Qe + Be) + Be
              , _e = H * (Qe + Be) + Be
              , pe = Be;
            return p.jsx("div", {
                className: "absolute rounded-lg cursor-pointer transition-all duration-150",
                style: {
                    top: V - pe / 2,
                    left: _e - pe / 2,
                    width: Qe + pe,
                    height: Qe + pe,
                    zIndex: 20
                },
                "data-cell": "true",
                "data-row": L,
                "data-col": H,
                onMouseEnter: () => D(L, H),
                onMouseLeave: j,
                onDragOver: xe => {
                    xe.preventDefault();
                    const re = xe.currentTarget.querySelector(".actual-cell");
                    re && (re.style.boxShadow = "inset 0 0 0 2px rgba(59, 130, 246, 0.6), inset 0 0 20px rgba(59, 130, 246, 0.1)"),
                    D(L, H)
                }
                ,
                onDragLeave: xe => {
                    const re = xe.currentTarget.querySelector(".actual-cell");
                    re && (re.style.boxShadow = ""),
                    j()
                }
                ,
                onClick: xe => {
                    R !== null && (xe.stopPropagation(),
                    X())
                }
                ,
                onDrop: xe => {
                    xe.preventDefault();
                    const re = xe.currentTarget.querySelector(".actual-cell");
                    re && (re.style.boxShadow = "");
                    const I = JSON.parse(xe.dataTransfer.getData("text/plain"));
                    I.dropClientX = xe.clientX,
                    I.dropClientY = xe.clientY;
                    const Me = xe.currentTarget.getBoundingClientRect();
                    I.cellX = Me.left,
                    I.cellY = Me.top,
                    Q(L, H, I)
                }
                ,
                children: p.jsx("div", {
                    className: "actual-cell absolute rounded-lg",
                    style: {
                        top: pe / 2,
                        left: pe / 2,
                        width: Qe,
                        height: Qe
                    },
                    children: E[L] && E[L][H] && p.jsx("div", {
                        className: "absolute inset-0 flex items-center justify-center rounded",
                        style: {
                            backgroundColor: ce.dominoBg,
                            zIndex: 35,
                            width: `${Qe - 6}px`,
                            height: `${Qe - 6}px`,
                            margin: "3px",
                            pointerEvents: "none"
                        },
                        children: Ol(E[L][H].value, ce.dotColor)
                    })
                })
            }, `cell-${L}-${H}`)
        }
        )), z.regions.map( (Y, L) => {
            if (Y.type === "empty")
                return null;
            let H = -1
              , V = -1;
            Y.indices.forEach( ([le,ne]) => {
                (le > H || le === H && ne > V) && (H = le,
                V = ne),
                (ne > V || ne === V && le > H) && (H = le,
                V = ne)
            }
            );
            const _e = Mo(Y, L, Z)
              , pe = se.includes(L)
              , xe = _e.symbol;
            let re, I;
            switch (Y.type) {
            case "equals":
                re = "=",
                I = "All values must be equal";
                break;
            case "not_equal":
                re = "≠",
                I = "All values must be different";
                break;
            case "greater":
                re = `>${Y.target}`,
                I = `Sum must be greater than ${Y.target}`;
                break;
            case "less":
                re = `<${Y.target}`,
                I = `Sum must be less than ${Y.target}`;
                break;
            case "sum":
                re = Y.target,
                I = `Sum must equal ${Y.target}`;
                break;
            case "even":
                re = "E",
                I = "Sum must be even";
                break;
            case "odd":
                re = "OD",
                I = "Sum must be odd";
                break;
            case "prime":
                re = "P",
                I = "All values must be prime (2, 3, or 5)";
                break;
            default:
                re = "",
                I = ""
            }
            const Me = pe ? `${I} - NOT SATISFIED!` : I;
            return p.jsxs("div", {
                className: `absolute flex items-center justify-center text-white font-bold rounded-md shadow-sm transform rotate-45 transition-all duration-300 ${pe ? "animate-pulse scale-110" : ""}`,
                style: {
                    width: "28px",
                    height: "28px",
                    backgroundColor: xe,
                    top: (H + 1) * (Qe + Be) - 14 + Be,
                    left: (V + 1) * (Qe + Be) - 14 + Be,
                    zIndex: 40,
                    border: pe ? "2px solid #ffffff" : "none",
                    boxShadow: pe ? "0 0 10px rgba(220, 38, 38, 0.5)" : "none"
                },
                title: Me,
                children: [re, pe && p.jsx("div", {
                    className: "absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full border-2 border-white",
                    style: {
                        transform: "rotate(-45deg)"
                    }
                })]
            }, `constraint-${L}`)
        }
        ), p.jsx("div", {
            className: "absolute inset-0",
            children: M.map( (Y, L) => {
                if (!Y)
                    return null;
                const {row: H, col: V, orientation: _e} = Y
                  , pe = _e % 2 === 1
                  , xe = H * (Qe + Be) + Be
                  , re = V * (Qe + Be) + Be
                  , I = R === L
                  , Me = {
                    top: xe,
                    left: re,
                    width: pe ? Qe : Qe * 2 + Be,
                    height: pe ? Qe * 2 + Be : Qe,
                    zIndex: I ? 50 : 30,
                    opacity: I ? .85 : 1,
                    border: I ? `${ce.dominoBorderThickness} solid #3b82f6` : `${ce.dominoBorderThickness} solid ${ce.dominoBorder}`,
                    borderRadius: "0.5rem",
                    boxShadow: I ? "0 4px 12px rgba(0,0,0,0.2)" : "0 2px 6px rgba(0,0,0,0.1)",
                    transform: I ? "scale(1.05)" : "scale(1)",
                    cursor: I ? "grab" : "pointer"
                };
                return p.jsx("div", {
                    className: `absolute flex items-center justify-center rounded-lg transition-all duration-200 
                          ${I ? "bg-blue-50" : ""}`,
                    style: {
                        ...Me,
                        touchAction: I ? "none" : "auto"
                    },
                    onClick: le => {
                        le.stopPropagation(),
                        I ? C(L) : J(L)
                    }
                    ,
                    title: I ? "Click to remove domino" : "Click to select domino",
                    draggable: I,
                    onDragStart: le => {
                        if (I) {
                            le.dataTransfer.setData("text/plain", JSON.stringify({
                                dominoIndex: L,
                                orientation: _e
                            }));
                            try {
                                const ne = le.currentTarget.getBoundingClientRect();
                                le.dataTransfer.setDragImage(le.currentTarget, ne.width / 2, ne.height / 2)
                            } catch (ne) {
                                console.log("Could not set drag image", ne)
                            }
                        }
                    }
                    ,
                    onTouchStart: le => {
                        if (!I)
                            return;
                        const ne = le.touches[0]
                          , fe = le.currentTarget.getBoundingClientRect()
                          , y = `placed-domino-ghost-${L}`;
                        le.currentTarget.setAttribute("data-touch-start-x", ne.clientX),
                        le.currentTarget.setAttribute("data-touch-start-y", ne.clientY),
                        le.currentTarget.setAttribute("data-touch-offset-x", ne.clientX - fe.left),
                        le.currentTarget.setAttribute("data-touch-offset-y", ne.clientY - fe.top),
                        le.currentTarget.setAttribute("data-touch-dragging", "false"),
                        le.currentTarget.setAttribute("data-ghost-id", y)
                    }
                    ,
                    onTouchMove: le => {
                        if (!I)
                            return;
                        le.preventDefault();
                        const ne = le.touches[0]
                          , fe = le.currentTarget
                          , y = parseFloat(fe.getAttribute("data-touch-start-x") || 0)
                          , S = parseFloat(fe.getAttribute("data-touch-start-y") || 0)
                          , O = fe.getAttribute("data-ghost-id");
                        let ue = fe.getAttribute("data-touch-dragging") === "true";
                        if (!ue) {
                            const l = Math.abs(ne.clientX - y)
                              , _ = Math.abs(ne.clientY - S);
                            if (l > 10 || _ > 10) {
                                fe.setAttribute("data-touch-dragging", "true"),
                                ue = !0;
                                const A = document.createElement("div");
                                A.id = O,
                                A.style.position = "absolute",
                                A.style.zIndex = "9999",
                                A.style.pointerEvents = "none",
                                A.style.opacity = "0.8",
                                A.style.width = fe.offsetWidth + "px",
                                A.style.height = fe.offsetHeight + "px",
                                A.style.borderRadius = "8px",
                                A.style.background = "#f0f9ff",
                                A.style.border = "3px solid #3b82f6",
                                A.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)",
                                A.style.transform = "translate(-50%, -50%)",
                                A.style.left = ne.clientX + "px",
                                A.style.top = ne.clientY + "px",
                                document.body.appendChild(A)
                            }
                        }
                        if (ue) {
                            const l = document.getElementById(O);
                            l && (l.style.left = ne.clientX + "px",
                            l.style.top = ne.clientY + "px")
                        }
                    }
                    ,
                    onTouchEnd: le => {
                        if (!I)
                            return;
                        const ne = le.currentTarget
                          , fe = ne.getAttribute("data-touch-dragging") === "true"
                          , y = ne.getAttribute("data-ghost-id")
                          , S = document.getElementById(y);
                        if (S && S.remove(),
                        !fe) {
                            C(L);
                            return
                        }
                        const O = le.changedTouches[0]
                          , ue = document.elementFromPoint(O.clientX, O.clientY)
                          , l = ue == null ? void 0 : ue.closest("[data-cell]");
                        if (l) {
                            const _ = parseInt(l.getAttribute("data-row"))
                              , A = parseInt(l.getAttribute("data-col"))
                              , N = {
                                dominoIndex: L,
                                orientation: _e,
                                dropClientX: O.clientX,
                                dropClientY: O.clientY,
                                cellX: l.getBoundingClientRect().left,
                                cellY: l.getBoundingClientRect().top
                            };
                            Q(_, A, N)
                        }
                        ne.removeAttribute("data-touch-start-x"),
                        ne.removeAttribute("data-touch-start-y"),
                        ne.removeAttribute("data-touch-offset-x"),
                        ne.removeAttribute("data-touch-offset-y"),
                        ne.removeAttribute("data-touch-dragging"),
                        ne.removeAttribute("data-ghost-id")
                    }
                    ,
                    onTouchCancel: le => {
                        if (!I)
                            return;
                        const ne = le.currentTarget.getAttribute("data-ghost-id")
                          , fe = document.getElementById(ne);
                        fe && fe.remove();
                        const y = le.currentTarget;
                        y.removeAttribute("data-touch-start-x"),
                        y.removeAttribute("data-touch-start-y"),
                        y.removeAttribute("data-touch-offset-x"),
                        y.removeAttribute("data-touch-offset-y"),
                        y.removeAttribute("data-touch-dragging"),
                        y.removeAttribute("data-ghost-id")
                    }
                }, `placed-${L}`)
            }
            )
        })]
    })
}
  , Gi = () => {
    ['[id^="domino-ghost"]', '[id^="placed-domino-ghost"]', ".domino-ghost"].forEach(z => {
        document.querySelectorAll(z).forEach(r => {
            try {
                r.remove()
            } catch (M) {
                console.log("Error removing ghost:", M)
            }
        }
        )
    }
    )
}
  , my = ({domino: q, index: z, isPlaced: E, onRotate: r, isVertical: M, cellSize: D, orientation: j=0, isRotating: Q=!1, isInRack: C=!1, sizeMultiplier: b=1, dotColor: R="#000000", dominoBg: J="#ffffff", dominoBorder: X="#4b5563", dominoBorderThickness: se="3px"}) => {
    const Z = ye.useRef(null)
      , [ce,ge] = ye.useState(!1)
      , [Oe,ie] = ye.useState({
        clientX: 0,
        clientY: 0
    })
      , [Y,L] = ye.useState(null)
      , H = j % 2 === 1
      , V = j < 2 ? q[0] : q[1]
      , _e = j < 2 ? q[1] : q[0];
    ye.useEffect( () => {
        const y = S => {
            ce && S.preventDefault()
        }
        ;
        return ce && document.addEventListener("touchmove", y, {
            passive: !1
        }),
        () => {
            document.removeEventListener("touchmove", y)
        }
    }
    , [ce]);
    const pe = (y, S) => {
        if (Gi(),
        !y)
            return null;
        const O = y.cloneNode(!0);
        return O.id = S,
        O.className += " domino-ghost",
        O.style.position = "fixed",
        O.style.zIndex = "9999",
        O.style.pointerEvents = "none",
        O.style.opacity = "0.7",
        O.style.transform = "translate(-50%, -50%)",
        O.style.width = y.offsetWidth + "px",
        O.style.height = y.offsetHeight + "px",
        O.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)",
        O.style.background = "white",
        O.style.borderRadius = "8px",
        O
    }
      , xe = y => {
        ge(!0),
        ie({
            clientX: y.clientX,
            clientY: y.clientY
        });
        const S = y.currentTarget.getBoundingClientRect()
          , O = y.clientX - S.left
          , ue = y.clientY - S.top;
        if (y.dataTransfer.setData("text/plain", JSON.stringify({
            dominoIndex: z,
            orientation: j,
            grabOffsetX: O,
            grabOffsetY: ue,
            dominoWidth: S.width,
            dominoHeight: S.height,
            clientX: y.clientX,
            clientY: y.clientY
        })),
        Z.current)
            try {
                const l = document.createElement("canvas")
                  , _ = l.getContext("2d")
                  , A = window.devicePixelRatio || 1;
                l.width = S.width * A,
                l.height = S.height * A,
                l.style.width = S.width + "px",
                l.style.height = S.height + "px",
                _.scale(A, A),
                _.fillStyle = "#ffffff",
                _.strokeStyle = "#4b5563",
                _.lineWidth = 3,
                _.fillRect(0, 0, S.width, S.height),
                _.strokeRect(0, 0, S.width, S.height),
                H ? (_.beginPath(),
                _.moveTo(0, S.height / 2),
                _.lineTo(S.width, S.height / 2),
                _.stroke()) : (_.beginPath(),
                _.moveTo(S.width / 2, 0),
                _.lineTo(S.width / 2, S.height),
                _.stroke());
                const N = new Image;
                N.onload = () => {
                    try {
                        y.dataTransfer.setDragImage(N, S.width / 2, S.height / 2)
                    } catch (K) {
                        console.log("Could not set custom drag image", K)
                    }
                }
                ,
                N.src = l.toDataURL(),
                setTimeout( () => {
                    try {
                        y.dataTransfer.setDragImage(Z.current, S.width / 2, S.height / 2)
                    } catch (K) {
                        console.log("Could not set fallback drag image", K)
                    }
                }
                , 0)
            } catch (l) {
                console.log("Could not set drag image", l)
            }
        Z.current && Z.current.classList.add("dragging")
    }
      , re = () => {
        ge(!1),
        Z.current && Z.current.classList.remove("dragging")
    }
      , I = y => {
        if (E)
            return;
        y.preventDefault();
        const S = y.touches[0]
          , O = y.currentTarget.getBoundingClientRect();
        Gi(),
        L({
            startX: S.clientX,
            startY: S.clientY,
            offsetX: S.clientX - O.left,
            offsetY: S.clientY - O.top,
            isDragging: !1,
            element: y.currentTarget,
            ghostId: `domino-ghost-${z}-${Date.now()}`
        })
    }
      , Me = y => {
        if (!Y)
            return;
        y.preventDefault(),
        y.stopPropagation();
        const S = y.touches[0];
        if (!Y.isDragging) {
            const O = Math.abs(S.clientX - Y.startX)
              , ue = Math.abs(S.clientY - Y.startY);
            if (O > 5 || ue > 5) {
                L(_ => ({
                    ..._,
                    isDragging: !0
                })),
                ge(!0),
                Z.current && (Z.current.classList.add("dragging"),
                Z.current.style.opacity = "0.7");
                const l = pe(Z.current, Y.ghostId);
                l && (document.body.appendChild(l),
                l.style.left = S.clientX + "px",
                l.style.top = S.clientY + "px")
            }
        }
        if (Y.isDragging) {
            const O = document.getElementById(Y.ghostId);
            O && (O.style.left = S.clientX + "px",
            O.style.top = S.clientY + "px")
        }
    }
      , le = y => {
        if (!Y) {
            Gi();
            return
        }
        const S = Y.isDragging;
        if (Z.current && (Z.current.classList.remove("dragging"),
        Z.current.style.opacity = ""),
        ge(!1),
        Y.ghostId) {
            const _ = document.getElementById(Y.ghostId);
            _ && _.remove()
        }
        if (setTimeout( () => {
            Gi()
        }
        , 100),
        !S) {
            L(null);
            return
        }
        const O = y.changedTouches[0]
          , ue = document.elementFromPoint(O.clientX, O.clientY)
          , l = ue == null ? void 0 : ue.closest("[data-cell]");
        if (l) {
            const _ = parseInt(l.getAttribute("data-row"))
              , A = parseInt(l.getAttribute("data-col"))
              , N = new CustomEvent("domino-drop",{
                detail: {
                    dominoIndex: z,
                    orientation: j,
                    clientX: O.clientX,
                    clientY: O.clientY,
                    cellRow: _,
                    cellCol: A
                },
                bubbles: !0
            });
            l.dispatchEvent(N)
        }
        L(null)
    }
      , ne = y => {
        if (Z.current && (Z.current.classList.remove("dragging"),
        Z.current.style.opacity = ""),
        ge(!1),
        Y != null && Y.ghostId) {
            const S = document.getElementById(Y.ghostId);
            S && S.remove()
        }
        Gi(),
        L(null)
    }
    ;
    ye.useEffect( () => () => {
        Gi()
    }
    , []),
    ye.useEffect( () => {
        const y = () => {
            document.hidden && Gi()
        }
          , S = () => {
            Gi()
        }
        ;
        return document.addEventListener("visibilitychange", y),
        window.addEventListener("pagehide", S),
        () => {
            document.removeEventListener("visibilitychange", y),
            window.removeEventListener("pagehide", S),
            Gi()
        }
    }
    , []);
    const fe = y => {
        y.stopPropagation(),
        y.currentTarget.dataset.rotationClick = "true",
        r(z)
    }
    ;
    return p.jsxs("div", {
        ref: Z,
        className: `domino-wrapper relative flex ${H ? "flex-col" : "flex-row"} cursor-pointer transition-transform rounded-lg overflow-hidden
                  ${E ? "opacity-40 pointer-events-none" : ""}
                  ${ce ? "opacity-70" : ""}`,
        style: {
            width: H ? `${D}px` : `${D * 2}px`,
            height: H ? `${D * 2}px` : `${D}px`,
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            border: `${se} solid ${X}`,
            backgroundColor: J,
            transformOrigin: "center",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: Q && j !== 0 ? 99 : 1,
            opacity: Q && j !== 0 ? .92 : 1,
            touchAction: "none",
            WebkitTouchCallout: "none",
            WebkitUserSelect: "none",
            userSelect: "none"
        },
        draggable: !E,
        onDragStart: xe,
        onDragEnd: re,
        onClick: fe,
        onTouchStart: I,
        onTouchMove: Me,
        onTouchEnd: le,
        onTouchCancel: ne,
        onContextMenu: y => y.preventDefault(),
        children: [p.jsx("div", {
            className: "flex items-center justify-center overflow-hidden",
            style: {
                backgroundColor: J,
                width: H ? `${D - 6}px` : `${D}px`,
                height: H ? `${D}px` : `${D - 6}px`,
                borderRight: H ? "none" : `1px solid ${X}`,
                borderBottom: H ? `1px solid ${X}` : "none",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none"
            },
            onClick: fe,
            onContextMenu: y => y.preventDefault(),
            children: Ol(V, R)
        }), p.jsx("div", {
            className: "flex items-center justify-center overflow-hidden",
            style: {
                backgroundColor: J,
                width: H ? `${D - 6}px` : `${D}px`,
                height: H ? `${D}px` : `${D - 6}px`,
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none"
            },
            onClick: fe,
            onContextMenu: y => y.preventDefault(),
            children: Ol(_e, R)
        })]
    })
}
  , gy = ({dominoes: q, dominoOrientations: z, dominoPositions: E, isRotatingDomino: r, rotateDomino: M, gridDimensions: D, currentTheme: j}) => {
    const Q = Ps(j)
      , C = 6
      , b = window.innerWidth < 768
      , R = D && D[0] >= 6
      , J = q.length > 6
      , X = b && (R || J);
    return p.jsxs("div", {
        className: "p-4 rounded-xl shadow-md w-full max-w-3xl",
        style: {
            backgroundColor: Q.rackBg,
            touchAction: "pan-x pan-y",
            WebkitTouchCallout: "none",
            WebkitUserSelect: "none",
            userSelect: "none"
        },
        onContextMenu: se => se.preventDefault(),
        children: [p.jsx("div", {
            className: "flex flex-wrap justify-center",
            style: {
                gap: `${C}px`,
                touchAction: "pan-x pan-y",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none"
            },
            onContextMenu: se => se.preventDefault(),
            children: q.map( (se, Z) => {
                const ce = E[Z] !== null
                  , ge = 1
                  , Oe = Qe * 2 * ge
                  , ie = Qe * ge;
                return p.jsx("div", {
                    className: "relative rounded-lg",
                    style: {
                        width: `${Oe}px`,
                        height: `${ie}px`,
                        position: "relative",
                        backgroundColor: "#f3f4f6",
                        border: "2px solid #d1d5db",
                        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                        transition: "all 0.2s ease-in-out",
                        WebkitTouchCallout: "none",
                        WebkitUserSelect: "none",
                        userSelect: "none"
                    },
                    onContextMenu: Y => Y.preventDefault(),
                    children: !ce && p.jsx("div", {
                        className: "absolute inset-0 flex items-center justify-center",
                        children: p.jsx(my, {
                            domino: se,
                            index: Z,
                            isPlaced: ce,
                            onRotate: M,
                            isVertical: z[Z] % 2 === 1,
                            orientation: z[Z],
                            isRotating: r,
                            cellSize: Qe * ge,
                            isInRack: !0,
                            sizeMultiplier: ge,
                            dotColor: Q.dotColor,
                            dominoBg: Q.dominoBg,
                            dominoBorder: Q.dominoBorder,
                            dominoBorderThickness: Q.dominoBorderThickness
                        })
                    })
                }, Z)
            }
            )
        }), p.jsx("p", {
            className: "mt-3 text-sm text-center",
            style: {
                color: Q.rackTextColor
            },
            children: "Tap to rotate • Drag to place (Not press) • Click placed dominoes to remove (Double-click)"
        })]
    })
}
  , py = ({message: q, type: z, active: E, notificationsEnabled: r=!0}) => {
    if (!E || !r)
        return null;
    let M = "fixed top-4 right-4 px-4 py-2 rounded-md shadow-md transition-opacity duration-300 z-50 ";
    switch (z) {
    case "error":
        M += "bg-red-50 text-red-700 border border-red-200";
        break;
    case "success":
        M += "bg-green-50 text-green-700 border border-green-200";
        break;
    default:
        M += "bg-blue-50 text-blue-700 border border-blue-200"
    }
    return p.jsx("div", {
        className: M,
        children: q
    })
}
  , hy = ({isOpen: q, onClose: z, selectedDifficulty: E, onDifficultyChange: r, getGamesByDifficulty: M, gameData: D, notifications: j, onNotificationsChange: Q, filterPlayedGames: C, onFilterPlayedGamesChange: b, currentTheme: R, onThemeChange: J, availableThemes: X}) => {
    if (!q)
        return null;
    const se = ["all", "easy", "medium", "hard"]
      , Z = () => {
        const ie = !j;
        Q(ie),
        localStorage.setItem("dominoPuzzle_notifications", JSON.stringify(ie))
    }
      , ce = () => {
        const ie = !C;
        b(ie),
        localStorage.setItem("dominoPuzzle_filterPlayedGames", JSON.stringify(ie))
    }
      , ge = () => {
        if (!(D != null && D.id))
            return;
        const ie = JSON.parse(localStorage.getItem("dominoPuzzle_playedGames") || "[]");
        ie.includes(D.id) ? alert(`Game #${D.id} is already marked as played.`) : (ie.push(D.id),
        localStorage.setItem("dominoPuzzle_playedGames", JSON.stringify(ie)),
        alert(`Game #${D.id} marked as played!`))
    }
      , Oe = () => D != null && D.id ? JSON.parse(localStorage.getItem("dominoPuzzle_playedGames") || "[]").includes(D.id) : !1;
    return p.jsx("div", {
        className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
        onClick: z,
        children: p.jsx("div", {
            className: "settings-panel rounded-xl shadow-xl max-w-sm w-full max-h-[80vh] overflow-y-auto",
            onClick: ie => ie.stopPropagation(),
            children: p.jsxs("div", {
                className: "p-6",
                children: [p.jsxs("div", {
                    className: "flex justify-between items-center mb-6",
                    children: [p.jsx("h2", {
                        className: "text-xl font-bold text-gray-800",
                        children: "Settings"
                    }), p.jsx("button", {
                        className: "text-gray-400 hover:text-gray-600 text-2xl leading-none",
                        onClick: z,
                        children: "×"
                    })]
                }), p.jsxs("div", {
                    className: "space-y-6",
                    children: [p.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [p.jsxs("div", {
                            children: [p.jsx("h3", {
                                className: "font-semibold text-gray-700",
                                children: "Notifications"
                            }), p.jsx("p", {
                                className: "text-sm text-gray-500",
                                children: "Show feedback messages during gameplay"
                            })]
                        }), p.jsx("button", {
                            onClick: Z,
                            className: `relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${j ? "bg-blue-600" : "bg-gray-200"}`,
                            children: p.jsx("span", {
                                className: `inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${j ? "translate-x-6" : "translate-x-1"}`
                            })
                        })]
                    }), p.jsxs("div", {
                        className: "border-t pt-6",
                        children: [p.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 mb-3",
                            children: "Default Difficulty for New Games"
                        }), p.jsx("div", {
                            className: "space-y-2",
                            children: se.map(ie => p.jsxs("label", {
                                className: "flex items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50",
                                children: [p.jsx("input", {
                                    type: "radio",
                                    name: "difficulty",
                                    value: ie,
                                    checked: E === ie,
                                    onChange: Y => r(Y.target.value),
                                    className: "mr-3 text-blue-600"
                                }), p.jsx("div", {
                                    className: "flex-1",
                                    children: p.jsx("div", {
                                        className: "font-medium text-gray-900 capitalize",
                                        children: ie === "all" ? "Any Difficulty" : ie
                                    })
                                })]
                            }, ie))
                        })]
                    }), p.jsx("div", {
                        className: "border-t pt-6",
                        children: p.jsxs("div", {
                            className: "flex items-center justify-between",
                            children: [p.jsxs("div", {
                                children: [p.jsx("h3", {
                                    className: "font-semibold text-gray-700",
                                    children: "Filter Played Games"
                                }), p.jsx("p", {
                                    className: "text-sm text-gray-500",
                                    children: 'Exclude played games from "New Game" selection'
                                })]
                            }), p.jsx("button", {
                                onClick: ce,
                                className: `relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${C ? "bg-blue-600" : "bg-gray-200"}`,
                                children: p.jsx("span", {
                                    className: `inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${C ? "translate-x-6" : "translate-x-1"}`
                                })
                            })]
                        })
                    }), p.jsx("div", {
                        className: "border-t pt-6",
                        children: p.jsxs("div", {
                            className: "mb-4",
                            children: [p.jsx("h3", {
                                className: "font-semibold text-gray-700",
                                children: "Game Progress"
                            }), p.jsx("p", {
                                className: "text-sm text-gray-500 mb-3",
                                children: "Mark the current game as played"
                            }), p.jsxs("div", {
                                className: "flex items-center justify-between mb-3",
                                children: [p.jsxs("span", {
                                    className: "text-sm font-medium text-gray-600",
                                    children: ["Game #", (D == null ? void 0 : D.id) || "Unknown"]
                                }), p.jsx("span", {
                                    className: `text-xs px-2 py-1 rounded-full ${Oe() ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`,
                                    children: Oe() ? "Played" : "Not Played"
                                })]
                            }), p.jsx("button", {
                                onClick: ge,
                                disabled: Oe(),
                                className: `w-full py-2 px-4 rounded-lg font-medium transition-colors ${Oe() ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700 text-white"}`,
                                children: Oe() ? "Already Marked as Played" : "Mark as Played"
                            })]
                        })
                    }), p.jsxs("div", {
                        className: "border-t pt-6",
                        children: [p.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 mb-3",
                            children: "Grid Theme"
                        }), p.jsx("div", {
                            className: "grid grid-cols-2 gap-2",
                            children: X.map(ie => p.jsx("button", {
                                onClick: () => J(ie.id),
                                className: `p-3 rounded-lg border-2 transition-all text-sm font-medium ${R === ie.id ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-200 hover:border-gray-300 text-gray-700"}`,
                                children: ie.name
                            }, ie.id))
                        }), p.jsx("p", {
                            className: "text-xs text-gray-500 mt-2",
                            children: "Change the visual style of the game grid"
                        })]
                    }), p.jsx("div", {
                        className: "pt-4 border-t",
                        children: p.jsx("button", {
                            onClick: z,
                            className: "w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200",
                            children: "Save Preferences"
                        })
                    })]
                })]
            })
        })
    })
}
  , vy = ({isOpen: q, onClose: z}) => {
    const [E,r] = ye.useState(!1)
      , [M,D] = ye.useState(!1)
      , [j,Q] = ye.useState({
        email: "",
        feedback: "",
        type: "general"
    });
    if (!q)
        return null;
    const C = async J => {
        J.preventDefault(),
        r(!0);
        try {
            if ((await fetch("https://formspree.io/f/mwpqdkdk", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: j.email,
                    feedback: j.feedback,
                    type: j.type,
                    game: "Pips Game",
                    url: window.location.href
                })
            })).ok)
                D(!0),
                setTimeout( () => {
                    z(),
                    D(!1),
                    Q({
                        email: "",
                        feedback: "",
                        type: "general"
                    })
                }
                , 2e3);
            else
                throw new Error("Failed to submit")
        } catch (X) {
            console.error("Error submitting feedback:", X),
            alert("Failed to submit feedback. Please try again.")
        } finally {
            r(!1)
        }
    }
      , b = J => {
        Q({
            ...j,
            [J.target.name]: J.target.value
        })
    }
      , R = () => {
        E || (z(),
        D(!1),
        Q({
            email: "",
            feedback: "",
            type: "general"
        }))
    }
    ;
    return p.jsx("div", {
        className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
        onClick: R,
        children: p.jsx("div", {
            className: "bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto",
            onClick: J => J.stopPropagation(),
            children: p.jsxs("div", {
                className: "p-6",
                children: [p.jsxs("div", {
                    className: "flex justify-between items-center mb-4",
                    children: [p.jsx("h2", {
                        className: "text-xl font-bold text-gray-800",
                        children: "Send Feedback"
                    }), p.jsx("button", {
                        className: "text-gray-400 hover:text-gray-600 text-2xl leading-none",
                        onClick: R,
                        disabled: E,
                        children: "×"
                    })]
                }), p.jsx("div", {
                    className: "space-y-4",
                    children: M ? p.jsxs("div", {
                        className: "text-center py-8",
                        children: [p.jsx("div", {
                            className: "text-green-600 text-4xl mb-2",
                            children: "✓"
                        }), p.jsx("div", {
                            className: "text-lg font-medium text-gray-800",
                            children: "Thank you for your feedback!"
                        })]
                    }) : p.jsx(p.Fragment, {
                        children: p.jsxs("form", {
                            onSubmit: C,
                            className: "space-y-4",
                            children: [p.jsxs("div", {
                                children: [p.jsx("label", {
                                    htmlFor: "feedback-type",
                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                    children: "Type"
                                }), p.jsxs("select", {
                                    id: "feedback-type",
                                    name: "type",
                                    value: j.type,
                                    onChange: b,
                                    disabled: E,
                                    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                    children: [p.jsx("option", {
                                        value: "general",
                                        children: "General Feedback"
                                    }), p.jsx("option", {
                                        value: "bug",
                                        children: "Bug Report"
                                    }), p.jsx("option", {
                                        value: "feature",
                                        children: "Feature Request"
                                    }), p.jsx("option", {
                                        value: "difficulty",
                                        children: "Game Difficulty"
                                    })]
                                })]
                            }), p.jsxs("div", {
                                children: [p.jsx("label", {
                                    htmlFor: "feedback-email",
                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                    children: "Email (optional)"
                                }), p.jsx("input", {
                                    type: "email",
                                    id: "feedback-email",
                                    name: "email",
                                    value: j.email,
                                    onChange: b,
                                    placeholder: "your@email.com",
                                    disabled: E,
                                    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                })]
                            }), p.jsxs("div", {
                                children: [p.jsx("label", {
                                    htmlFor: "feedback-message",
                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                    children: "Message"
                                }), p.jsx("textarea", {
                                    id: "feedback-message",
                                    name: "feedback",
                                    value: j.feedback,
                                    onChange: b,
                                    placeholder: "Tell us what you think...",
                                    required: !0,
                                    rows: "4",
                                    disabled: E,
                                    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                })]
                            }), p.jsxs("div", {
                                className: "flex gap-3 pt-2",
                                children: [p.jsx("button", {
                                    type: "button",
                                    onClick: R,
                                    disabled: E,
                                    className: "flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50",
                                    children: "Cancel"
                                }), p.jsx("button", {
                                    type: "submit",
                                    disabled: E || !j.feedback.trim(),
                                    className: "flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed",
                                    children: E ? "Sending..." : "Send Feedback"
                                })]
                            })]
                        })
                    })
                })]
            })
        })
    })
}
  , by = () => {
    const [q,z] = ye.useState(!1)
      , [E,r] = ye.useState(!1)
      , [M,D] = ye.useState( () => {
        try {
            return localStorage.getItem("preferredDifficulty") || "all"
        } catch (k) {
            return console.log("localStorage not available:", k),
            "all"
        }
    }
    )
      , [j,Q] = ye.useState( () => {
        try {
            const k = localStorage.getItem("dominoPuzzle_notifications");
            return k !== null ? JSON.parse(k) : !0
        } catch (k) {
            return console.log("localStorage not available:", k),
            !0
        }
    }
    )
      , [C,b] = ye.useState( () => {
        try {
            const k = localStorage.getItem("dominoPuzzle_filterPlayedGames");
            return k !== null ? JSON.parse(k) : !1
        } catch (k) {
            return console.log("localStorage not available:", k),
            !1
        }
    }
    )
      , {gridDimensions: R, dominoes: J, dominoOrientations: X, dominoPositions: se, grid: Z, isGameWon: ce, isAllDominoesPlaced: ge, cellsInGame: Oe, visualFeedback: ie, highlightedRegions: Y, selectedPlacedDomino: L, isRotatingDomino: H, gameData: V, timer: _e, formatTime: pe, failedRegions: xe, currentTheme: re, availableThemes: I, rotateDomino: Me, handleDrop: le, removeDomino: ne, resetGame: fe, handleCellMouseEnter: y, handleCellMouseLeave: S, selectPlacedDomino: O, clearSelectedDomino: ue, getTotalGames: l, getGamesByDifficulty: _, changeTheme: A} = yy()
      , N = k => {
        D(k);
        try {
            localStorage.setItem("preferredDifficulty", k)
        } catch (Ee) {
            console.log("Could not save to localStorage:", Ee)
        }
    }
      , K = k => {
        Q(k)
    }
      , me = k => {
        b(k)
    }
      , $ = k => {
        let Ee;
        if (k === "all")
            Ee = Array.from({
                length: l()
            }, (We, ht) => ht);
        else {
            const We = _(k);
            We.length === 0 ? Ee = Array.from({
                length: l()
            }, (ht, Ht) => Ht) : Ee = We.map(ht => ht.id)
        }
        if (C) {
            const We = JSON.parse(localStorage.getItem("dominoPuzzle_playedGames") || "[]");
            if (Ee = Ee.filter(ht => !We.includes(ht)),
            Ee.length === 0)
                if (k === "all")
                    Ee = Array.from({
                        length: l()
                    }, (ht, Ht) => Ht);
                else {
                    const ht = Array.from({
                        length: l()
                    }, (Ht, en) => en);
                    Ee = ht.filter(Ht => !We.includes(Ht)),
                    Ee.length === 0 && (Ee = ht)
                }
        }
        const yt = Math.floor(Math.random() * Ee.length);
        return Ee[yt]
    }
      , ot = async () => {
        const k = pe(_e.seconds);
        let Ee;
        ce ? Ee = `Pips Game #${V.id} solved in ${k}! 
Can you beat my time? ${window.location.origin}/?gameId=${V.id}` : Ee = `Pips Game #${V.id}
Try this puzzle! ${window.location.origin}/?gameId=${V.id}`;
        try {
            if (navigator.share)
                await navigator.share({
                    title: `Pips Game #${V.id}`,
                    text: Ee
                });
            else {
                await navigator.clipboard.writeText(Ee);
                const yt = {
                    active: !0,
                    message: "Result copied to clipboard!",
                    type: "success"
                };
                alert("Result copied to clipboard!")
            }
        } catch (yt) {
            console.error("Error sharing:", yt);
            try {
                await navigator.clipboard.writeText(Ee),
                alert("Result copied to clipboard!")
            } catch (We) {
                console.error("Clipboard error:", We),
                alert(`Share this:

${Ee}`)
            }
        }
    }
    ;
    fu.useEffect( () => {
        console.log(`🎮 Current Game ID: ${V.id}`),
        console.log("📊 Game Data:", {
            id: V.id,
            difficulty: V.difficulty,
            constructor: V.constructors,
            dominoCount: V.dominoes.length,
            regionCount: V.regions.length
        })
    }
    , [V]);
    const F = Ps(re);
    return fu.useEffect( () => {
        document.body.style.backgroundColor = F.pageBackground;
        const k = document.querySelector("main");
        k && (k.style.backgroundColor = F.pageBackground);
        const Ee = document.querySelector(".container");
        Ee && (Ee.style.backgroundColor = F.pageBackground);
        const Ve = document.documentElement.style;
        Ve.setProperty("--theme-card-bg", F.rackBg),
        Ve.setProperty("--theme-card-text", F.rackTextColor),
        Ve.setProperty("--theme-card-heading", F.headerTextColor),
        Ve.setProperty("--theme-page-bg", F.pageBackground)
    }
    , [re, F.pageBackground]),
    p.jsxs("div", {
        className: "flex flex-col items-center px-4 py-1 sm:p-6 w-full min-w-[320px] max-w-2xl mx-auto",
        style: {
            backgroundColor: F.pageBackground
        },
        children: [p.jsxs("header", {
            className: "w-full flex justify-between items-center mb-2 sm:mb-4",
            children: [p.jsxs("div", {
                className: "flex items-center",
                children: [p.jsx("span", {
                    className: "text-lg sm:text-3xl font-bold truncate",
                    style: {
                        color: F.headerTextColor
                    },
                    children: "Pips Game"
                }), p.jsxs("div", {
                    className: "flex items-center text-sm font-mono ml-2 gap-2",
                    style: {
                        color: F.headerTextColor
                    },
                    children: [p.jsxs("span", {
                        className: "px-2 py-1 rounded text-xs font-medium",
                        style: {
                            backgroundColor: F.headerButtonBg,
                            color: F.headerButtonText
                        },
                        children: ["#", V.id]
                    }), p.jsx("span", {
                        children: pe(_e.seconds)
                    })]
                })]
            }), p.jsxs("div", {
                className: "flex items-center gap-1 sm:gap-2",
                children: [p.jsxs("button", {
                    className: "flex items-center px-1.5 sm:px-3 py-1 sm:py-2 rounded-md transition-colors duration-200 shadow-sm text-xs sm:text-sm font-medium",
                    style: {
                        backgroundColor: F.headerButtonBg,
                        color: F.headerButtonText
                    },
                    onMouseEnter: k => k.currentTarget.style.backgroundColor = F.headerButtonHoverBg,
                    onMouseLeave: k => k.currentTarget.style.backgroundColor = F.headerButtonBg,
                    onClick: fe,
                    "aria-label": "Reset Game",
                    title: "Reset Current Game",
                    children: [p.jsx("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        className: "h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1",
                        viewBox: "0 0 20 20",
                        fill: "currentColor",
                        children: p.jsx("path", {
                            fillRule: "evenodd",
                            d: "M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z",
                            clipRule: "evenodd"
                        })
                    }), p.jsx("span", {
                        className: "hidden sm:inline text-xs sm:text-sm",
                        children: "Reset"
                    })]
                }), p.jsxs("button", {
                    onClick: () => {
                        const k = $(M);
                        window.location.href = `/?gameId=${k}`
                    }
                    ,
                    className: "flex items-center px-1.5 sm:px-3 py-1 sm:py-2 rounded-md transition-colors duration-200 shadow-sm text-xs sm:text-sm font-medium",
                    style: {
                        backgroundColor: F.headerButtonBg,
                        color: F.headerButtonText
                    },
                    onMouseEnter: k => k.currentTarget.style.backgroundColor = F.headerButtonHoverBg,
                    onMouseLeave: k => k.currentTarget.style.backgroundColor = F.headerButtonBg,
                    "aria-label": `New ${M === "all" ? "" : M + " "}Game`,
                    title: `Get New ${M === "all" ? "" : M.charAt(0).toUpperCase() + M.slice(1) + " "}Game`,
                    children: [p.jsx("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        className: "h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1",
                        viewBox: "0 0 20 20",
                        fill: "currentColor",
                        children: p.jsx("path", {
                            d: "M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z"
                        })
                    }), p.jsx("span", {
                        className: "text-xs sm:text-sm",
                        children: "New"
                    })]
                }), p.jsx("button", {
                    onClick: () => r(!0),
                    className: "flex items-center px-1.5 sm:px-3 py-1 sm:py-2 rounded-md transition-colors duration-200 shadow-sm text-xs sm:text-sm font-medium",
                    style: {
                        backgroundColor: F.headerButtonBg,
                        color: F.headerButtonText
                    },
                    onMouseEnter: k => k.currentTarget.style.backgroundColor = F.headerButtonHoverBg,
                    onMouseLeave: k => k.currentTarget.style.backgroundColor = F.headerButtonBg,
                    "aria-label": "Settings",
                    title: "Game Settings",
                    children: p.jsxs("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        className: "h-3.5 w-3.5 sm:h-4 sm:w-4",
                        fill: "none",
                        viewBox: "0 0 24 24",
                        stroke: "currentColor",
                        children: [p.jsx("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: "2",
                            d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                        }), p.jsx("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: "2",
                            d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        })]
                    })
                }), p.jsx("div", {
                    className: "inline-flex items-center px-1.5 sm:px-3 py-1 sm:py-2 rounded-md text-xs sm:text-sm font-medium",
                    style: {
                        backgroundColor: F.headerButtonBg,
                        color: F.headerButtonText,
                        border: `1px solid ${F.headerButtonText}40`
                    },
                    children: V.difficulty.charAt(0).toUpperCase() + V.difficulty.slice(1)
                })]
            })]
        }), p.jsx(py, {
            message: ie.message,
            type: ie.type,
            active: ie.active,
            notificationsEnabled: j
        }), p.jsxs("div", {
            className: "flex flex-col gap-2 sm:gap-4 w-full items-center",
            children: [p.jsxs("div", {
                className: "flex flex-col items-center",
                children: [p.jsx(fy, {
                    gridDimensions: R,
                    gameData: V,
                    grid: Z,
                    cellsInGame: Oe,
                    dominoPositions: se,
                    handleCellMouseEnter: y,
                    handleCellMouseLeave: S,
                    handleDrop: le,
                    removeDomino: ne,
                    highlightedRegions: Y,
                    selectedPlacedDomino: L,
                    selectPlacedDomino: O,
                    clearSelectedDomino: ue,
                    failedRegions: xe,
                    currentTheme: re
                }), ce && p.jsx("div", {
                    className: "bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg mb-4 shadow-sm animate-pulse",
                    children: p.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [p.jsxs("div", {
                            className: "flex items-center",
                            children: [p.jsx("svg", {
                                className: "w-6 h-6 mr-2 text-green-600",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: p.jsx("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: "2",
                                    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                })
                            }), p.jsxs("div", {
                                children: [p.jsx("p", {
                                    className: "font-bold text-lg",
                                    children: "Congratulations! You solved the puzzle!"
                                }), p.jsxs("p", {
                                    className: "text-sm mt-1",
                                    children: ["Your time: ", pe(_e.seconds)]
                                })]
                            })]
                        }), p.jsxs("button", {
                            onClick: ot,
                            className: "flex items-center bg-green-100 hover:bg-green-200 text-green-700 px-3 py-2 rounded-md transition-colors duration-200 shadow-sm text-sm font-medium ml-4",
                            "aria-label": "Share Result",
                            title: "Share your result",
                            children: [p.jsx("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                className: "h-4 w-4 mr-1",
                                fill: "none",
                                viewBox: "0 0 24 24",
                                stroke: "currentColor",
                                children: p.jsx("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: "2",
                                    d: "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                                })
                            }), "Share"]
                        })]
                    })
                }), ge && !ce && p.jsx("div", {
                    className: "bg-amber-50 border border-amber-200 text-amber-800 px-6 py-4 rounded-lg mb-4 shadow-sm",
                    children: p.jsxs("div", {
                        className: "flex items-center",
                        children: [p.jsx("svg", {
                            className: "w-6 h-6 mr-2 text-amber-600",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            children: p.jsx("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: "2",
                                d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                            })
                        }), p.jsx("p", {
                            className: "font-bold text-lg",
                            children: "Keep trying! Some constraints are not satisfied."
                        })]
                    })
                })]
            }), p.jsx(gy, {
                dominoes: J,
                dominoOrientations: X,
                dominoPositions: se,
                isRotatingDomino: H,
                rotateDomino: Me,
                gridDimensions: R,
                currentTheme: re
            }), p.jsx("div", {
                className: "w-full max-w-3xl mb-4",
                children: p.jsxs("div", {
                    className: "flex justify-center items-center gap-2 px-4",
                    children: [I.slice(0, 2).map(k => {
                        const Ee = Ps(k.id)
                          , yt = re === k.id;
                        return p.jsx("button", {
                            onClick: () => A(k.id),
                            className: "relative group",
                            title: k.name,
                            style: {
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                border: yt ? "2px solid #3b82f6" : "2px solid transparent",
                                padding: "2px",
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                                boxShadow: yt ? "0 0 0 2px rgba(59, 130, 246, 0.2)" : "0 2px 4px rgba(0,0,0,0.1)",
                                transform: yt ? "scale(1.05)" : "scale(1)"
                            },
                            onMouseEnter: We => {
                                yt || (We.currentTarget.style.transform = "scale(1.03)",
                                We.currentTarget.style.boxShadow = "0 3px 6px rgba(0,0,0,0.15)")
                            }
                            ,
                            onMouseLeave: We => {
                                yt || (We.currentTarget.style.transform = "scale(1)",
                                We.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)")
                            }
                            ,
                            children: p.jsxs("div", {
                                style: {
                                    width: "100%",
                                    height: "100%",
                                    borderRadius: "50%",
                                    overflow: "hidden",
                                    position: "relative"
                                },
                                children: [p.jsx("div", {
                                    style: {
                                        position: "absolute",
                                        left: 0,
                                        top: 0,
                                        width: "50%",
                                        height: "100%",
                                        backgroundColor: Ee.pageBackground
                                    }
                                }), p.jsx("div", {
                                    style: {
                                        position: "absolute",
                                        right: 0,
                                        top: 0,
                                        width: "50%",
                                        height: "100%",
                                        backgroundColor: Ee.regionColors.equals.stroke
                                    }
                                })]
                            })
                        }, k.id)
                    }
                    ), p.jsx("span", {
                        className: "text-sm ml-2",
                        style: {
                            color: F.rackTextColor
                        },
                        children: "Change colors, more in settings."
                    })]
                })
            })]
        }), p.jsx(hy, {
            isOpen: E,
            onClose: () => r(!1),
            selectedDifficulty: M,
            onDifficultyChange: N,
            getGamesByDifficulty: _,
            gameData: V,
            notifications: j,
            onNotificationsChange: K,
            filterPlayedGames: C,
            onFilterPlayedGamesChange: me,
            currentTheme: re,
            onThemeChange: A,
            availableThemes: I
        })]
    })
}
;
function _y() {
    const q = () => {
        const M = new URLSearchParams(window.location.search).get("theme");
        if (M)
            return M;
        try {
            const D = localStorage.getItem("dominoPuzzle_theme");
            if (D)
                return D
        } catch {}
        return "classic"
    }
      , [z,E] = ye.useState(q());
    return ye.useEffect( () => {
        const r = () => {
            const M = q();
            E(M)
        }
        ;
        return window.addEventListener("popstate", r),
        () => {
            window.removeEventListener("popstate", r)
        }
    }
    , []),
    p.jsx("main", {
        className: "flex items-center justify-center",
        children: p.jsx(by, {})
    })
}
P2.createRoot(document.getElementById("root")).render(p.jsx(ye.StrictMode, {
    children: p.jsx(_y, {})
}));
