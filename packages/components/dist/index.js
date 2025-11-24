import Cr from "react";
var w = { exports: {} }, S = {};
var q;
function Tr() {
  if (q) return S;
  q = 1;
  var r = Symbol.for("react.transitional.element"), e = Symbol.for("react.fragment");
  function n(o, a, i) {
    var s = null;
    if (i !== void 0 && (s = "" + i), a.key !== void 0 && (s = "" + a.key), "key" in a) {
      i = {};
      for (var c in a)
        c !== "key" && (i[c] = a[c]);
    } else i = a;
    return a = i.ref, {
      $$typeof: r,
      type: o,
      key: s,
      ref: a !== void 0 ? a : null,
      props: i
    };
  }
  return S.Fragment = e, S.jsx = n, S.jsxs = n, S;
}
var R = {};
var G;
function Or() {
  return G || (G = 1, process.env.NODE_ENV !== "production" && (function() {
    function r(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === xr ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case k:
          return "Fragment";
        case y:
          return "Profiler";
        case O:
          return "StrictMode";
        case kr:
          return "Suspense";
        case yr:
          return "SuspenseList";
        case Rr:
          return "Activity";
      }
      if (typeof t == "object")
        switch (typeof t.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), t.$$typeof) {
          case T:
            return "Portal";
          case hr:
            return t.displayName || "Context";
          case _r:
            return (t._context.displayName || "Context") + ".Consumer";
          case vr:
            var l = t.render;
            return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
          case Sr:
            return l = t.displayName || null, l !== null ? l : r(t.type) || "Memo";
          case P:
            l = t._payload, t = t._init;
            try {
              return r(t(l));
            } catch {
            }
        }
      return null;
    }
    function e(t) {
      return "" + t;
    }
    function n(t) {
      try {
        e(t);
        var l = !1;
      } catch {
        l = !0;
      }
      if (l) {
        l = console;
        var d = l.error, b = typeof Symbol == "function" && Symbol.toStringTag && t[Symbol.toStringTag] || t.constructor.name || "Object";
        return d.call(
          l,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          b
        ), e(t);
      }
    }
    function o(t) {
      if (t === k) return "<>";
      if (typeof t == "object" && t !== null && t.$$typeof === P)
        return "<...>";
      try {
        var l = r(t);
        return l ? "<" + l + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function a() {
      var t = j.A;
      return t === null ? null : t.getOwner();
    }
    function i() {
      return Error("react-stack-top-frame");
    }
    function s(t) {
      if (F.call(t, "key")) {
        var l = Object.getOwnPropertyDescriptor(t, "key").get;
        if (l && l.isReactWarning) return !1;
      }
      return t.key !== void 0;
    }
    function c(t, l) {
      function d() {
        L || (L = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          l
        ));
      }
      d.isReactWarning = !0, Object.defineProperty(t, "key", {
        get: d,
        configurable: !0
      });
    }
    function u() {
      var t = r(this.type);
      return V[t] || (V[t] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), t = this.props.ref, t !== void 0 ? t : null;
    }
    function g(t, l, d, b, E, B) {
      var f = d.ref;
      return t = {
        $$typeof: x,
        type: t,
        key: l,
        props: d,
        _owner: b
      }, (f !== void 0 ? f : null) !== null ? Object.defineProperty(t, "ref", {
        enumerable: !1,
        get: u
      }) : Object.defineProperty(t, "ref", { enumerable: !1, value: null }), t._store = {}, Object.defineProperty(t._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(t, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(t, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: E
      }), Object.defineProperty(t, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: B
      }), Object.freeze && (Object.freeze(t.props), Object.freeze(t)), t;
    }
    function m(t, l, d, b, E, B) {
      var f = l.children;
      if (f !== void 0)
        if (b)
          if (Er(f)) {
            for (b = 0; b < f.length; b++)
              p(f[b]);
            Object.freeze && Object.freeze(f);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else p(f);
      if (F.call(l, "key")) {
        f = r(t);
        var v = Object.keys(l).filter(function(wr) {
          return wr !== "key";
        });
        b = 0 < v.length ? "{key: someKey, " + v.join(": ..., ") + ": ...}" : "{key: someKey}", X[f + b] || (v = 0 < v.length ? "{" + v.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          b,
          f,
          v,
          f
        ), X[f + b] = !0);
      }
      if (f = null, d !== void 0 && (n(d), f = "" + d), s(l) && (n(l.key), f = "" + l.key), "key" in l) {
        d = {};
        for (var I in l)
          I !== "key" && (d[I] = l[I]);
      } else d = l;
      return f && c(
        d,
        typeof t == "function" ? t.displayName || t.name || "Unknown" : t
      ), g(
        t,
        f,
        d,
        a(),
        E,
        B
      );
    }
    function p(t) {
      h(t) ? t._store && (t._store.validated = 1) : typeof t == "object" && t !== null && t.$$typeof === P && (t._payload.status === "fulfilled" ? h(t._payload.value) && t._payload.value._store && (t._payload.value._store.validated = 1) : t._store && (t._store.validated = 1));
    }
    function h(t) {
      return typeof t == "object" && t !== null && t.$$typeof === x;
    }
    var _ = Cr, x = Symbol.for("react.transitional.element"), T = Symbol.for("react.portal"), k = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), y = Symbol.for("react.profiler"), _r = Symbol.for("react.consumer"), hr = Symbol.for("react.context"), vr = Symbol.for("react.forward_ref"), kr = Symbol.for("react.suspense"), yr = Symbol.for("react.suspense_list"), Sr = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), Rr = Symbol.for("react.activity"), xr = Symbol.for("react.client.reference"), j = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = Object.prototype.hasOwnProperty, Er = Array.isArray, A = console.createTask ? console.createTask : function() {
      return null;
    };
    _ = {
      react_stack_bottom_frame: function(t) {
        return t();
      }
    };
    var L, V = {}, D = _.react_stack_bottom_frame.bind(
      _,
      i
    )(), $ = A(o(i)), X = {};
    R.Fragment = k, R.jsx = function(t, l, d) {
      var b = 1e4 > j.recentlyCreatedOwnerStacks++;
      return m(
        t,
        l,
        d,
        !1,
        b ? Error("react-stack-top-frame") : D,
        b ? A(o(t)) : $
      );
    }, R.jsxs = function(t, l, d) {
      var b = 1e4 > j.recentlyCreatedOwnerStacks++;
      return m(
        t,
        l,
        d,
        !0,
        b ? Error("react-stack-top-frame") : D,
        b ? A(o(t)) : $
      );
    };
  })()), R;
}
var H;
function Pr() {
  return H || (H = 1, process.env.NODE_ENV === "production" ? w.exports = Tr() : w.exports = Or()), w.exports;
}
var U = Pr();
function N(r) {
  return typeof r == "object" && r != null && !Array.isArray(r);
}
var jr = (r) => typeof r == "object" && r !== null;
function er(r) {
  return Object.fromEntries(Object.entries(r ?? {}).filter(([e, n]) => n !== void 0));
}
var Ar = (r) => r === "base";
function Br(r) {
  return r.slice().filter((e) => !Ar(e));
}
function J(r) {
  return String.fromCharCode(r + (r > 25 ? 39 : 97));
}
function Ir(r) {
  let e = "", n;
  for (n = Math.abs(r); n > 52; n = n / 52 | 0) e = J(n % 52) + e;
  return J(n % 52) + e;
}
function Mr(r, e) {
  let n = e.length;
  for (; n; ) r = r * 33 ^ e.charCodeAt(--n);
  return r;
}
function Nr(r) {
  return Ir(Mr(5381, r) >>> 0);
}
var nr = /\s*!(important)?/i;
function Wr(r) {
  return typeof r == "string" ? nr.test(r) : !1;
}
function Yr(r) {
  return typeof r == "string" ? r.replace(nr, "").trim() : r;
}
function W(r) {
  return typeof r == "string" ? r.replaceAll(" ", "_") : r;
}
var C = (r) => {
  const e = /* @__PURE__ */ new Map();
  return (...o) => {
    const a = JSON.stringify(o);
    if (e.has(a))
      return e.get(a);
    const i = r(...o);
    return e.set(a, i), i;
  };
}, zr = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function or(...r) {
  return r.reduce((e, n) => (n && Object.keys(n).forEach((o) => {
    if (zr.has(o)) return;
    const a = e[o], i = n[o];
    N(a) && N(i) ? e[o] = or(a, i) : e[o] = i;
  }), e), {});
}
var Fr = (r) => r != null;
function ir(r, e, n = {}) {
  const { stop: o, getKey: a } = n;
  function i(s, c = []) {
    if (jr(s)) {
      const u = {};
      for (const [g, m] of Object.entries(s)) {
        const p = a?.(g, m) ?? g, h = [...c, p];
        if (o?.(s, h))
          return e(s, c);
        const _ = i(m, h);
        Fr(_) && (u[p] = _);
      }
      return u;
    }
    return e(s, c);
  }
  return i(r);
}
function Lr(r, e) {
  return r.reduce(
    (n, o, a) => {
      const i = e[a];
      return o != null && (n[i] = o), n;
    },
    {}
  );
}
function ar(r, e, n = !0) {
  const { utility: o, conditions: a } = e, { hasShorthand: i, resolveShorthand: s } = o;
  return ir(
    r,
    (c) => Array.isArray(c) ? Lr(c, a.breakpoints.keys) : c,
    {
      stop: (c) => Array.isArray(c),
      getKey: n ? (c) => i ? s(c) : c : void 0
    }
  );
}
var Vr = {
  shift: (r) => r,
  finalize: (r) => r,
  breakpoints: { keys: [] }
}, Dr = (r) => typeof r == "string" ? r.replaceAll(/[\n\s]+/g, " ") : r;
function sr(r) {
  const { utility: e, hash: n, conditions: o = Vr } = r, a = (s) => [e.prefix, s].filter(Boolean).join("-"), i = (s, c) => {
    let u;
    if (n) {
      const g = [...o.finalize(s), c];
      u = a(e.toHash(g, Nr));
    } else
      u = [...o.finalize(s), a(c)].join(":");
    return u;
  };
  return C(({ base: s, ...c } = {}) => {
    const u = Object.assign(c, s), g = ar(u, r), m = /* @__PURE__ */ new Set();
    return ir(g, (p, h) => {
      if (p == null) return;
      const _ = Wr(p), [x, ...T] = o.shift(h), k = Br(T), O = e.transform(x, Yr(Dr(p)));
      let y = i(k, O.className);
      _ && (y = `${y}!`), m.add(y);
    }), Array.from(m).join(" ");
  });
}
function $r(...r) {
  return r.flat().filter((e) => N(e) && Object.keys(er(e)).length > 0);
}
function Xr(r) {
  function e(a) {
    const i = $r(...a);
    return i.length === 1 ? i : i.map((s) => ar(s, r));
  }
  function n(...a) {
    return or(...e(a));
  }
  function o(...a) {
    return Object.assign({}, ...e(a));
  }
  return { mergeCss: C(n), assignCss: o };
}
var qr = /([A-Z])/g, Gr = /^ms-/, Hr = C((r) => r.startsWith("--") ? r : r.replace(qr, "-$1").replace(Gr, "-ms-").toLowerCase()), Ur = "cm,mm,Q,in,pc,pt,px,em,ex,ch,rem,lh,rlh,vw,vh,vmin,vmax,vb,vi,svw,svh,lvw,lvh,dvw,dvh,cqw,cqh,cqi,cqb,cqmin,cqmax,%";
`${Ur.split(",").join("|")}`;
function lr(r, ...e) {
  const n = Object.getOwnPropertyDescriptors(r), o = Object.keys(n), a = (s) => {
    const c = {};
    for (let u = 0; u < s.length; u++) {
      const g = s[u];
      n[g] && (Object.defineProperty(c, g, n[g]), delete n[g]);
    }
    return c;
  }, i = (s) => a(Array.isArray(s) ? s : o.filter(s));
  return e.map(i).concat(a(o));
}
var K = (...r) => {
  const e = r.reduce((n, o) => (o && o.forEach((a) => n.add(a)), n), /* @__PURE__ */ new Set([]));
  return Array.from(e);
};
const Jr = "_hover,_focus,_focusWithin,_focusVisible,_disabled,_active,_visited,_target,_readOnly,_readWrite,_empty,_checked,_enabled,_expanded,_highlighted,_complete,_incomplete,_dragging,_before,_after,_firstLetter,_firstLine,_marker,_selection,_file,_backdrop,_first,_last,_only,_even,_odd,_firstOfType,_lastOfType,_onlyOfType,_peerFocus,_peerHover,_peerActive,_peerFocusWithin,_peerFocusVisible,_peerDisabled,_peerChecked,_peerInvalid,_peerExpanded,_peerPlaceholderShown,_groupFocus,_groupHover,_groupActive,_groupFocusWithin,_groupFocusVisible,_groupDisabled,_groupChecked,_groupExpanded,_groupInvalid,_indeterminate,_required,_valid,_invalid,_autofill,_inRange,_outOfRange,_placeholder,_placeholderShown,_pressed,_selected,_grabbed,_underValue,_overValue,_atValue,_default,_optional,_open,_closed,_fullscreen,_loading,_hidden,_current,_currentPage,_currentStep,_today,_unavailable,_rangeStart,_rangeEnd,_now,_topmost,_motionReduce,_motionSafe,_print,_landscape,_portrait,_dark,_light,_osDark,_osLight,_highContrast,_lessContrast,_moreContrast,_ltr,_rtl,_scrollbar,_scrollbarThumb,_scrollbarTrack,_horizontal,_vertical,_icon,_starting,_noscript,_invertedColors,base", cr = new Set(Jr.split(",")), Kr = /^@|&|&$/;
function Z(r) {
  return cr.has(r) || Kr.test(r);
}
const Zr = /^_/, Qr = /&|@/;
function dr(r) {
  return r.map((e) => cr.has(e) ? e.replace(Zr, "") : Qr.test(e) ? `[${W(e.trim())}]` : e);
}
function ur(r) {
  return r.sort((e, n) => {
    const o = Z(e), a = Z(n);
    return o && !a ? 1 : !o && a ? -1 : 0;
  });
}
const rt = "aspectRatio:asp,boxDecorationBreak:bx-db,zIndex:z,boxSizing:bx-s,objectPosition:obj-p,objectFit:obj-f,overscrollBehavior:ovs-b,overscrollBehaviorX:ovs-bx,overscrollBehaviorY:ovs-by,position:pos/1,top:top,left:left,inset:inset,insetInline:inset-x/insetX,insetBlock:inset-y/insetY,insetBlockEnd:inset-be,insetBlockStart:inset-bs,insetInlineEnd:inset-e/insetEnd/end,insetInlineStart:inset-s/insetStart/start,right:right,bottom:bottom,float:float,visibility:vis,display:d,hideFrom:hide,hideBelow:show,flexBasis:flex-b,flex:flex,flexDirection:flex-d/flexDir,flexGrow:flex-g,flexShrink:flex-sh,gridTemplateColumns:grid-tc,gridTemplateRows:grid-tr,gridColumn:grid-c,gridRow:grid-r,gridColumnStart:grid-cs,gridColumnEnd:grid-ce,gridAutoFlow:grid-af,gridAutoColumns:grid-ac,gridAutoRows:grid-ar,gap:gap,gridGap:grid-g,gridRowGap:grid-rg,gridColumnGap:grid-cg,rowGap:rg,columnGap:cg,justifyContent:jc,alignContent:ac,alignItems:ai,alignSelf:as,padding:p/1,paddingLeft:pl/1,paddingRight:pr/1,paddingTop:pt/1,paddingBottom:pb/1,paddingBlock:py/1/paddingY,paddingBlockEnd:pbe,paddingBlockStart:pbs,paddingInline:px/paddingX/1,paddingInlineEnd:pe/1/paddingEnd,paddingInlineStart:ps/1/paddingStart,marginLeft:ml/1,marginRight:mr/1,marginTop:mt/1,marginBottom:mb/1,margin:m/1,marginBlock:my/1/marginY,marginBlockEnd:mbe,marginBlockStart:mbs,marginInline:mx/1/marginX,marginInlineEnd:me/1/marginEnd,marginInlineStart:ms/1/marginStart,spaceX:sx,spaceY:sy,outlineWidth:ring-w/ringWidth,outlineColor:ring-c/ringColor,outline:ring/1,outlineOffset:ring-o/ringOffset,focusRing:focus-ring,focusVisibleRing:focus-v-ring,focusRingColor:focus-ring-c,focusRingOffset:focus-ring-o,focusRingWidth:focus-ring-w,focusRingStyle:focus-ring-s,divideX:dvd-x,divideY:dvd-y,divideColor:dvd-c,divideStyle:dvd-s,width:w/1,inlineSize:w-is,minWidth:min-w/minW,minInlineSize:min-w-is,maxWidth:max-w/maxW,maxInlineSize:max-w-is,height:h/1,blockSize:h-bs,minHeight:min-h/minH,minBlockSize:min-h-bs,maxHeight:max-h/maxH,maxBlockSize:max-b,boxSize:size,color:c,fontFamily:ff,fontSize:fs,fontSizeAdjust:fs-a,fontPalette:fp,fontKerning:fk,fontFeatureSettings:ff-s,fontWeight:fw,fontSmoothing:fsmt,fontVariant:fv,fontVariantAlternates:fv-alt,fontVariantCaps:fv-caps,fontVariationSettings:fv-s,fontVariantNumeric:fv-num,letterSpacing:ls,lineHeight:lh,textAlign:ta,textDecoration:td,textDecorationColor:td-c,textEmphasisColor:te-c,textDecorationStyle:td-s,textDecorationThickness:td-t,textUnderlineOffset:tu-o,textTransform:tt,textIndent:ti,textShadow:tsh,textShadowColor:tsh-c/textShadowColor,textOverflow:tov,verticalAlign:va,wordBreak:wb,textWrap:tw,truncate:trunc,lineClamp:lc,listStyleType:li-t,listStylePosition:li-pos,listStyleImage:li-img,listStyle:li-s,backgroundPosition:bg-p/bgPosition,backgroundPositionX:bg-p-x/bgPositionX,backgroundPositionY:bg-p-y/bgPositionY,backgroundAttachment:bg-a/bgAttachment,backgroundClip:bg-cp/bgClip,background:bg/1,backgroundColor:bg-c/bgColor,backgroundOrigin:bg-o/bgOrigin,backgroundImage:bg-i/bgImage,backgroundRepeat:bg-r/bgRepeat,backgroundBlendMode:bg-bm/bgBlendMode,backgroundSize:bg-s/bgSize,backgroundGradient:bg-grad/bgGradient,backgroundLinear:bg-linear/bgLinear,backgroundRadial:bg-radial/bgRadial,backgroundConic:bg-conic/bgConic,textGradient:txt-grad,gradientFromPosition:grad-from-pos,gradientToPosition:grad-to-pos,gradientFrom:grad-from,gradientTo:grad-to,gradientVia:grad-via,gradientViaPosition:grad-via-pos,borderRadius:bdr/rounded,borderTopLeftRadius:bdr-tl/roundedTopLeft,borderTopRightRadius:bdr-tr/roundedTopRight,borderBottomRightRadius:bdr-br/roundedBottomRight,borderBottomLeftRadius:bdr-bl/roundedBottomLeft,borderTopRadius:bdr-t/roundedTop,borderRightRadius:bdr-r/roundedRight,borderBottomRadius:bdr-b/roundedBottom,borderLeftRadius:bdr-l/roundedLeft,borderStartStartRadius:bdr-ss/roundedStartStart,borderStartEndRadius:bdr-se/roundedStartEnd,borderStartRadius:bdr-s/roundedStart,borderEndStartRadius:bdr-es/roundedEndStart,borderEndEndRadius:bdr-ee/roundedEndEnd,borderEndRadius:bdr-e/roundedEnd,border:bd,borderWidth:bd-w,borderTopWidth:bd-t-w,borderLeftWidth:bd-l-w,borderRightWidth:bd-r-w,borderBottomWidth:bd-b-w,borderBlockStartWidth:bd-bs-w,borderBlockEndWidth:bd-be-w,borderColor:bd-c,borderInline:bd-x/borderX,borderInlineWidth:bd-x-w/borderXWidth,borderInlineColor:bd-x-c/borderXColor,borderBlock:bd-y/borderY,borderBlockWidth:bd-y-w/borderYWidth,borderBlockColor:bd-y-c/borderYColor,borderLeft:bd-l,borderLeftColor:bd-l-c,borderInlineStart:bd-s/borderStart,borderInlineStartWidth:bd-s-w/borderStartWidth,borderInlineStartColor:bd-s-c/borderStartColor,borderRight:bd-r,borderRightColor:bd-r-c,borderInlineEnd:bd-e/borderEnd,borderInlineEndWidth:bd-e-w/borderEndWidth,borderInlineEndColor:bd-e-c/borderEndColor,borderTop:bd-t,borderTopColor:bd-t-c,borderBottom:bd-b,borderBottomColor:bd-b-c,borderBlockEnd:bd-be,borderBlockEndColor:bd-be-c,borderBlockStart:bd-bs,borderBlockStartColor:bd-bs-c,opacity:op,boxShadow:bx-sh/shadow,boxShadowColor:bx-sh-c/shadowColor,mixBlendMode:mix-bm,filter:filter,brightness:brightness,contrast:contrast,grayscale:grayscale,hueRotate:hue-rotate,invert:invert,saturate:saturate,sepia:sepia,dropShadow:drop-shadow,blur:blur,backdropFilter:bkdp,backdropBlur:bkdp-blur,backdropBrightness:bkdp-brightness,backdropContrast:bkdp-contrast,backdropGrayscale:bkdp-grayscale,backdropHueRotate:bkdp-hue-rotate,backdropInvert:bkdp-invert,backdropOpacity:bkdp-opacity,backdropSaturate:bkdp-saturate,backdropSepia:bkdp-sepia,borderCollapse:bd-cl,borderSpacing:bd-sp,borderSpacingX:bd-sx,borderSpacingY:bd-sy,tableLayout:tbl,transitionTimingFunction:trs-tmf,transitionDelay:trs-dly,transitionDuration:trs-dur,transitionProperty:trs-prop,transition:trs,animation:anim,animationName:anim-n,animationTimingFunction:anim-tmf,animationDuration:anim-dur,animationDelay:anim-dly,animationPlayState:anim-ps,animationComposition:anim-comp,animationFillMode:anim-fm,animationDirection:anim-dir,animationIterationCount:anim-ic,animationRange:anim-r,animationState:anim-s,animationRangeStart:anim-rs,animationRangeEnd:anim-re,animationTimeline:anim-tl,transformOrigin:trf-o,transformBox:trf-b,transformStyle:trf-s,transform:trf,rotate:rotate,rotateX:rotate-x,rotateY:rotate-y,rotateZ:rotate-z,scale:scale,scaleX:scale-x,scaleY:scale-y,translate:translate,translateX:translate-x/x,translateY:translate-y/y,translateZ:translate-z/z,accentColor:ac-c,caretColor:ca-c,scrollBehavior:scr-bhv,scrollbar:scr-bar,scrollbarColor:scr-bar-c,scrollbarGutter:scr-bar-g,scrollbarWidth:scr-bar-w,scrollMargin:scr-m,scrollMarginLeft:scr-ml,scrollMarginRight:scr-mr,scrollMarginTop:scr-mt,scrollMarginBottom:scr-mb,scrollMarginBlock:scr-my/scrollMarginY,scrollMarginBlockEnd:scr-mbe,scrollMarginBlockStart:scr-mbt,scrollMarginInline:scr-mx/scrollMarginX,scrollMarginInlineEnd:scr-me,scrollMarginInlineStart:scr-ms,scrollPadding:scr-p,scrollPaddingBlock:scr-py/scrollPaddingY,scrollPaddingBlockStart:scr-pbs,scrollPaddingBlockEnd:scr-pbe,scrollPaddingInline:scr-px/scrollPaddingX,scrollPaddingInlineEnd:scr-pe,scrollPaddingInlineStart:scr-ps,scrollPaddingLeft:scr-pl,scrollPaddingRight:scr-pr,scrollPaddingTop:scr-pt,scrollPaddingBottom:scr-pb,scrollSnapAlign:scr-sa,scrollSnapStop:scrs-s,scrollSnapType:scrs-t,scrollSnapStrictness:scrs-strt,scrollSnapMargin:scrs-m,scrollSnapMarginTop:scrs-mt,scrollSnapMarginBottom:scrs-mb,scrollSnapMarginLeft:scrs-ml,scrollSnapMarginRight:scrs-mr,scrollSnapCoordinate:scrs-c,scrollSnapDestination:scrs-d,scrollSnapPointsX:scrs-px,scrollSnapPointsY:scrs-py,scrollSnapTypeX:scrs-tx,scrollSnapTypeY:scrs-ty,scrollTimeline:scrtl,scrollTimelineAxis:scrtl-a,scrollTimelineName:scrtl-n,touchAction:tch-a,userSelect:us,overflow:ov,overflowWrap:ov-wrap,overflowX:ov-x,overflowY:ov-y,overflowAnchor:ov-a,overflowBlock:ov-b,overflowInline:ov-i,overflowClipBox:ovcp-bx,overflowClipMargin:ovcp-m,overscrollBehaviorBlock:ovs-bb,overscrollBehaviorInline:ovs-bi,fill:fill,stroke:stk,strokeWidth:stk-w,strokeDasharray:stk-dsh,strokeDashoffset:stk-do,strokeLinecap:stk-lc,strokeLinejoin:stk-lj,strokeMiterlimit:stk-ml,strokeOpacity:stk-op,srOnly:sr,debug:debug,appearance:ap,backfaceVisibility:bfv,clipPath:cp-path,hyphens:hy,mask:msk,maskImage:msk-i,maskSize:msk-s,textSizeAdjust:txt-adj,container:cq,containerName:cq-n,containerType:cq-t,cursor:cursor", br = /* @__PURE__ */ new Map(), fr = /* @__PURE__ */ new Map();
rt.split(",").forEach((r) => {
  const [e, n] = r.split(":"), [o, ...a] = n.split("/");
  br.set(e, o), a.length && a.forEach((i) => {
    fr.set(i === "1" ? o : i, e);
  });
});
const Q = (r) => fr.get(r) || r, gr = {
  conditions: {
    shift: ur,
    finalize: dr,
    breakpoints: { keys: ["base"] }
  },
  utility: {
    transform: (r, e) => {
      const n = Q(r);
      return { className: `${br.get(n) || Hr(n)}_${W(e)}` };
    },
    hasShorthand: !0,
    toHash: (r, e) => e(r.join(":")),
    resolveShorthand: Q
  }
}, tt = sr(gr), Y = (...r) => tt(z(...r));
Y.raw = (...r) => z(...r);
const { mergeCss: z } = Xr(gr);
function pr() {
  let r = "", e = 0, n;
  for (; e < arguments.length; )
    (n = arguments[e++]) && typeof n == "string" && (r && (r += " "), r += n);
  return r;
}
function rr(r, e) {
  let n = {};
  return r.forEach((o) => {
    Object.entries(o).every(([i, s]) => i === "css" ? !0 : (Array.isArray(s) ? s : [s]).some((u) => e[i] === u)) && (n = z(n, o.css));
  }), n;
}
function et(r, e, n, o) {
  if (e.length > 0 && typeof n?.[o] == "object")
    throw new Error(`[recipe:${r}:${o}] Conditions are not supported when using compound variants.`);
}
const nt = (r, e, n) => {
  const o = (i) => ({
    [r]: "__ignore__",
    ...e,
    ...er(i)
  });
  return {
    recipeFn: (i, s = !0) => {
      const u = sr({
        conditions: {
          shift: ur,
          finalize: dr,
          breakpoints: { keys: ["base"] }
        },
        utility: {
          toHash: (m, p) => p(m.join(":")),
          transform: (m, p) => (et(r, n, i, m), p === "__ignore__" ? { className: r } : (p = W(p), { className: `${r}--${m}_${p}` }))
        }
      }), g = o(i);
      if (s) {
        const m = rr(n, g);
        return pr(u(g), Y(m));
      }
      return u(g);
    },
    getVariantProps: o,
    __getCompoundVariantCss__: (i) => rr(n, o(i))
  };
}, ot = (r, e) => {
  if (r && !e) return r;
  if (!r && e) return e;
  const n = (...i) => pr(r(...i), e(...i)), o = K(r.variantKeys, e.variantKeys), a = o.reduce((i, s) => (i[s] = K(r.variantMap[s], e.variantMap[s]), i), {});
  return Object.assign(n, {
    __recipe__: !0,
    __name__: `${r.__name__} ${e.__name__}`,
    raw: (i) => i,
    variantKeys: o,
    variantMap: a,
    splitVariantProps(i) {
      return lr(i, o);
    }
  });
}, M = /* @__PURE__ */ nt("button", {}, []), mr = {}, tr = Object.keys(mr), it = /* @__PURE__ */ Object.assign(C(M.recipeFn), {
  __recipe__: !0,
  __name__: "button",
  __getCompoundVariantCss__: M.__getCompoundVariantCss__,
  raw: (r) => r,
  variantKeys: tr,
  variantMap: mr,
  merge(r) {
    return ot(this, r);
  },
  splitVariantProps(r) {
    return lr(r, tr);
  },
  getVariantProps: M.getVariantProps
}), st = ({
  primary: r = !1,
  size: e = "medium",
  backgroundColor: n,
  label: o,
  ...a
}) => /* @__PURE__ */ U.jsxs("button", { type: "button", className: it(), children: [
  o,
  /* @__PURE__ */ U.jsx("div", { className: Y({ bg: "brand.primary" }), children: "aa" })
] });
export {
  st as Button
};
