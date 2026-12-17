// index.vue
import { defineVaporComponent as _defineVaporComponent } from "vue";
import { child as _child, next as _next, setInsertionState as _setInsertionState, unref as _unref, txt as _txt, toDisplayString as _toDisplayString, setText as _setText, createFor as _createFor, on as _on, renderEffect as _renderEffect, createIf as _createIf, setClass as _setClass, setStyle as _setStyle, setProp as _setProp, setAttr as _setAttr, nthChild as _nthChild, setValue as _setValue, applyTextModel as _applyTextModel, template as _template } from "vue";

// D:/bag/repos/tools/bunhost/packages/visle/src/client-runtime.ts
import { computed, shallowRef, watchEffect } from "vue";

// D:/bag/repos/tools/bunhost/packages/visle/src/ws.protocol.ts
function listeners() {
  const callbacks = new Set;
  return {
    add(callback) {
      const entry = (...args) => callback(...args);
      callbacks.add(entry);
      return () => {
        callbacks.delete(entry);
      };
    },
    emit(...args) {
      for (const callback of [...callbacks]) {
        if (!callbacks.has(callback))
          continue;
        try {
          callback(...args);
        } catch (error) {
          console.error(error);
        }
      }
    }
  };
}
function createWsEvents(change = (_delta) => {}) {
  const incoming = new Map;
  const sent = listeners();
  const opened = listeners();
  const closed = listeners();
  const on = (plugin, listener) => {
    let group = incoming.get(plugin);
    if (!group) {
      group = listeners();
      incoming.set(plugin, group);
    }
    const remove = group.add(listener);
    change(1);
    let active = true;
    return () => {
      if (!active)
        return;
      active = false;
      remove();
      change(-1);
    };
  };
  return {
    on,
    onSend: sent.add,
    onOpen: opened.add,
    onClose: closed.add,
    sent: sent.emit,
    opened: opened.emit,
    closed: closed.emit,
    receive(raw) {
      if (typeof raw !== "string")
        return;
      let message;
      try {
        message = JSON.parse(raw);
      } catch {
        return;
      }
      if (!message || typeof message !== "object" || typeof message.$plugin !== "string" || !/^[$_]/.test(message.$plugin))
        return;
      incoming.get(message.$plugin)?.emit(message);
    }
  };
}

// D:/bag/repos/tools/bunhost/packages/visle/src/client-runtime.ts
function triggerHighlight(target) {
  if (typeof document === "undefined")
    return;
  (target ?? document).dispatchEvent(new Event("syntax-highlight"));
}

// D:/bag/repos/tools/bunhost/packages/visle/src/ws.client.ts
var pages = new Map;
function createConnection(href) {
  let socket;
  let retry;
  let delay = 250;
  let count = 0;
  let scheduled = false;
  let idleClose = false;
  const queue = [];
  const events = createWsEvents((delta) => {
    count += delta;
    schedule();
  });
  function schedule() {
    if (scheduled)
      return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      if (count || queue.length) {
        if (!socket && !retry)
          connect();
      } else {
        clearTimeout(retry);
        retry = undefined;
        if (socket && !idleClose) {
          idleClose = true;
          socket.close();
        }
      }
    });
  }
  function connect() {
    const current = new WebSocket(href);
    socket = current;
    current.onopen = () => {
      delay = 250;
      for (const message of queue.splice(0))
        current.send(message);
      events.opened();
      schedule();
    };
    current.onmessage = ({ data }) => events.receive(data);
    current.onclose = () => {
      socket = undefined;
      if (idleClose) {
        idleClose = false;
        schedule();
      } else if (count || queue.length) {
        retry = setTimeout(() => {
          retry = undefined;
          schedule();
        }, delay);
        delay = Math.min(delay * 2, 1e4);
      }
      events.closed();
    };
  }
  return {
    on: events.on,
    onSend: events.onSend,
    onOpen: events.onOpen,
    onClose: events.onClose,
    get open() {
      return socket !== undefined && socket.readyState === WebSocket.OPEN;
    },
    send(message) {
      const encoded = JSON.stringify(message);
      if (socket?.readyState === WebSocket.OPEN)
        socket.send(encoded);
      else {
        queue.push(encoded);
        schedule();
      }
      events.sent(message);
    }
  };
}
function getPageWs(mountBase) {
  const url = new URL(`${mountBase}/_ws`, globalThis.location?.href);
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  let page = pages.get(url.href);
  if (!page) {
    page = createConnection(url.href);
    pages.set(url.href, page);
  }
  return page;
}

// D:/bag/repos/tools/bunhost/packages/visle/src/plugins/static.client.ts
function encodeRelativePath(path) {
  const clean = path.replace(/^\/+/, "");
  if (!clean)
    return "";
  return "/" + clean.split("/").map((seg) => encodeURIComponent(seg)).join("/");
}
function setupClient(ctx) {
  const prefix = ctx.mountBase ?? (ctx.pagePath ? `${ctx.pagePath}?` : `${location.pathname.replace(/\/$/, "")}?`);
  const base = `${prefix}/$static/${encodeURIComponent(ctx.exportName)}`;
  return {
    url(path = "", options) {
      const encoded = encodeRelativePath(path);
      const suffix = options?.download && prefix.includes("?") ? "&download=1" : "";
      return `${base}${encoded}${suffix}`;
    }
  };
}

// src/examples.ts
var examples = [
  {
    name: "SR Latch",
    count: 1,
    source: `circuit sr_latch(s, r, $S, $R, $L) (
  let out = if { (s + r).$R == 0 && ((s + r).$S || out.$L) } { $L: 1 }
  return out
)`
  },
  {
    name: "Mod-60 Clock",
    count: 1,
    source: `let clock = if { clock.T < 59 } { T: clock.T, T: 1 }
return clock`
  },
  {
    name: "Rising Edge",
    count: 2,
    source: `circuit rising(x) (
  let prev = { x }
  return if { x.S && !prev.S } { E: 1 }
)`
  },
  {
    name: "EMA (N=60)",
    count: 3,
    source: `circuit ema(const N, x) (
  let neg_avg = { *: acc.* / -N }
  let acc = { acc + neg_avg + x }
  return { *: acc.* / N }
)`
  },
  {
    name: "2.1 Bundle Latch",
    count: 1,
    source: `circuit bundle(data) (
  let held = if { data.S } { all: data.* }
    else { all: held.* }
  return held
)`
  },
  {
    name: "2nd Highest (Selector)",
    count: 1,
    source: `circuit runner_up(x) (
  return { select(x, desc, 1) }
)`
  },
  {
    name: "Recipe Alternator",
    count: 2,
    source: `let recipes = { metallurgic-science-pack: 1, low-density-structure: 2 }
let cur = if { recipes.* != 0 && cur.* == 0 } { any: 1 }
return cur`
  },
  {
    name: "RGB Ammo LUT",
    count: 2,
    source: `circuit ammo_bar(ammo) (
  let lut = { red: 0xFF0000, pink: 0xFF5500, yellow: 0xFFFF00, green: 0x00FF00 }
  return if {
    (ammo.firearm-magazine < 250 && lut.* == lut.red)
    || (ammo.firearm-magazine >= 250 && ammo.firearm-magazine < 500 && lut.* == lut.pink)
    || (ammo.firearm-magazine >= 500 && ammo.firearm-magazine < 750 && lut.* == lut.yellow)
    || (ammo.firearm-magazine >= 750 && lut.* == lut.green)
  } { white: lut.* }
)`
  },
  {
    name: "Breathing RGB 1.5-comb",
    count: 2,
    source: `let lut = {
  red: 0x10000, green: 0x100, blue: 1,
  R: -0x10000, G: -0x100, B: -1,
  white: 255, black: -255,
}
let g = if {
  lut.* == lut.white || lut.* == lut.black
  || (g.white == 0x0000FF && lut.* == lut.green) || (lut.* == g.green && g.white < 0x00FFFF)
  || (g.white == 0x00FFFF && lut.* == lut.B)     || (lut.* == g.B     && g.white > 0x00FF00)
  || (g.white == 0x00FF00 && lut.* == lut.red)   || (lut.* == g.red   && g.white < 0xFFFF00)
  || (g.white == 0xFFFF00 && lut.* == lut.G)     || (lut.* == g.G     && g.white > 0xFF0000)
  || (g.white == 0xFF0000 && lut.* == lut.blue)  || (lut.* == g.blue  && g.white < 0xFF00FF)
  || (g.white == 0xFF00FF && lut.* == lut.R)     || (lut.* == g.R     && g.white > 0x0000FF)
} {
  white: g.*,
  *: lut.*,
}
return g`
  },
  {
    name: "Asteroid Reprocessor",
    count: 2,
    source: `circuit asteroid_reprocess(chunks) (
  let lut = {
    metallic-asteroid-reprocessing: 1,
    carbonic-asteroid-reprocessing: 2,
    oxide-asteroid-reprocessing: 3,
  }
  let g = chunks + out
  let out = if {
    (g.metallic-asteroid-chunk > 100 && ((g.metallic-asteroid-chunk >= g.carbonic-asteroid-chunk && g.oxide-asteroid-chunk < 50) || (g.metallic-asteroid-chunk >= g.oxide-asteroid-chunk && g.carbonic-asteroid-chunk < 50))
      && lut.* == lut.metallic-asteroid-reprocessing && all(g < 10000))
    || (g.carbonic-asteroid-chunk > 100 && ((g.carbonic-asteroid-chunk >= g.metallic-asteroid-chunk && g.oxide-asteroid-chunk < 50) || (g.carbonic-asteroid-chunk >= g.oxide-asteroid-chunk && g.metallic-asteroid-chunk < 50))
      && lut.* == lut.carbonic-asteroid-reprocessing && all(g < 10000))
    || (g.oxide-asteroid-chunk > 100 && ((g.oxide-asteroid-chunk >= g.carbonic-asteroid-chunk && g.metallic-asteroid-chunk < 50) || (g.oxide-asteroid-chunk >= g.metallic-asteroid-chunk && g.carbonic-asteroid-chunk < 50))
      && lut.* == lut.oxide-asteroid-reprocessing && all(g < 10000))
    || (g.* >= 10000 && g.* < 3000000)
  } {
    *: 10000,
    *: g.*,
  }
  return out
)`
  }
];

// src/bus.ts
var start = { s: "main", line: 1, col: 1 };
function fail(t = start, msg = "Invalid expression") {
  throw Error("Line " + t.line + ", column " + t.col + ": " + msg);
}
function lex(source) {
  const tokens = [];
  source.split(`
`).forEach((line, i) => {
    for (const m of line.replace(/\/\/.*/, "").matchAll(/"(?:\\.|[^"\\])*"|(?:virtual|item|recipe|fluid)::[\w-]+|\$[\p{L}\p{N}_]+|[a-zA-Z_]\w*(?:-[\w]+)*|0x[\da-fA-F]+|\d+\.\d+|\d+|&&|\|\||=>|==|!=|<=|>=|<<|>>|\S/gu))
      tokens.push({ s: m[0], line: i + 1, col: m.index + 1 });
  });
  return tokens;
}
function group(a, i, open = "(") {
  if (a[i]?.s !== open)
    fail(a[i] ?? a.at(-1), "Expected " + open);
  const stack = [];
  for (let j = i;j < a.length; j++) {
    const s = a[j].s;
    if (s === "(" || s === "{" || s === "[")
      stack.push(s === "(" ? ")" : s === "{" ? "}" : "]");
    if (s === ")" || s === "}" || s === "]") {
      if (stack.pop() !== s)
        fail(a[j], "Unexpected " + s);
      if (!stack.length)
        return j;
    }
  }
  return fail(a[i], "Unclosed " + open);
}
function split(a, sep) {
  const parts = [];
  let k = 0;
  for (let i = 0;i < a.length; i++) {
    const s = a[i].s;
    if (s === "(" || s === "{" || s === "[")
      i = group(a, i, s);
    else if (s === sep) {
      parts.push(a.slice(k, i));
      k = i + 1;
    }
  }
  parts.push(a.slice(k));
  return parts;
}
function strip(a) {
  while (a[0]?.s === "(" && group(a, 0) === a.length - 1)
    a = a.slice(1, -1);
  return a;
}
function parse(source) {
  const a = lex(source), defs = new Map;
  let i = 0;
  function block() {
    const j = group(a, i), b = a.slice(i + 1, j);
    i = j + 1;
    return b;
  }
  if (a[0]?.s !== "circuit")
    defs.set("main", { name: start, params: [], body: a });
  while (a[i]?.s === "circuit") {
    const name = a[i + 1] ?? fail(a[i], "Expected circuit name");
    if (!/^[a-zA-Z_]\w*$/.test(name.s))
      fail(name, "Invalid circuit name");
    i += 2;
    const p = block();
    if (defs.has(name.s))
      fail(name, "Duplicate circuit");
    defs.set(name.s, {
      name,
      params: p.length ? split(p, ",") : [],
      body: block()
    });
  }
  if (i && i < a.length)
    fail(a[i], "Expected circuit");
  return [...defs.values()];
}
var fluids = new Set("water steam crude-oil heavy-oil light-oil petroleum-gas lubricant sulfuric-acid molten-iron molten-copper lava thruster-fuel thruster-oxidizer".split(" "));
function signal(k) {
  const [prefix, name] = k.split("::");
  if (name)
    return prefix === "item" ? { name } : { type: prefix, name };
  if (k === "*")
    k = "each";
  if (k === "any")
    k = "anything";
  if (k === "all")
    k = "everything";
  if (/^([0-9A-Z]|red|green|blue|yellow|pink|cyan|white|grey|black|check|info|dot|everything|anything|each)$/.test(k))
    return { type: "virtual", name: "signal-" + k };
  if (fluids.has(k))
    return { type: "fluid", name: k };
  if (k.endsWith("-reprocessing"))
    return { type: "recipe", name: k };
  return { name: k };
}
var comparisons = new Map(Object.entries({
  "==": "=",
  "!=": "≠",
  "<": "<",
  ">": ">",
  "<=": "≤",
  ">=": "≥"
}));
var ENTITY_PROPS = new Set([
  "always_on",
  "color",
  "recipe",
  "bar",
  "filters",
  "request_filters",
  "override_stack_size",
  "station",
  "manual_trains_limit",
  "tag"
]);
var keyVarRe = /^\$[\p{L}\p{N}_]+$/u;
var keyRe = /^(?:\*|\$[\p{L}\p{N}_]+|[\w-]+|(?:virtual|item|recipe|fluid)::[\w-]+)$/u;
var identRe = /^[a-zA-Z_]\w*$/;
var protoRe = /^[a-zA-Z_][\w-]*$/;
function lookup(sc, name) {
  for (let s = sc;s; s = s.parent)
    if (s.map.has(name))
      return s.map.get(name);
}
function lookupNode(sc, name) {
  for (let s = sc;s; s = s.parent)
    if (s.nodes.has(name))
      return s.nodes.get(name);
}
function scanAtom(a, j) {
  const t = a[j];
  if (!t)
    fail(a.at(-1), "Expected expression");
  let i = j;
  if (t.s === "if") {
    i = group(a, i + 1, "{") + 1;
    i = group(a, i, "{") + 1;
    if (a[i]?.s === "else")
      i = group(a, i + 1, "{") + 1;
  } else if (t.s === "{" || t.s === "(") {
    i = group(a, i, t.s) + 1;
  } else {
    i++;
    if (a[i]?.s === "(")
      i = group(a, i, "(") + 1;
    if (a[i]?.s === "{")
      i = group(a, i, "{") + 1;
  }
  return i;
}
function scanExpr(a, j) {
  let i = scanAtom(a, j);
  while (a[i]?.s === "+")
    i = scanAtom(a, i + 1);
  return i;
}
function scanValAtom(a, k) {
  if (a[k]?.s === "-")
    k++;
  if (a[k]?.s === "(")
    k = group(a, k, "(") + 1;
  else {
    if (!a[k])
      fail(a.at(-1), "Expected value");
    k++;
  }
  if (a[k]?.s === ".") {
    if (!a[k + 1])
      fail(a[k], "Expected key");
    k += 2;
  }
  return k;
}
function scanStaticVal(a, j) {
  const t = a[j];
  if (!t)
    fail(a.at(-1), "Expected value");
  if (t.s === "{" || t.s === "[")
    return group(a, j, t.s) + 1;
  let i = scanValAtom(a, j);
  while (a[i] && "+-*/".includes(a[i].s))
    i = scanValAtom(a, i + 1);
  return i;
}
function scanCond(a, j) {
  let i = j;
  if (a[i]?.s === "!")
    i++;
  if ((a[i]?.s === "any" || a[i]?.s === "all") && a[i + 1]?.s === "(")
    return group(a, i + 1, "(") + 1;
  i = scanValAtom(a, i);
  if (a[i] && comparisons.has(a[i].s))
    i = scanValAtom(a, i + 1);
  return i;
}
function compile(source) {
  const defs = parse(source), entry = defs.at(-1);
  const result = {
    name: entry.name.s,
    nodes: [],
    edges: [],
    inputs: [],
    outputs: []
  };
  const bindings = [];
  const pending = new Map;
  function inline(def, args) {
    let scope = { map: new Map, nodes: new Map };
    let lastNodeId;
    def.params.forEach((p, i) => {
      const constant = p[0]?.s === "const", t = p[constant ? 1 : 0] ?? fail(def.name, "Expected parameter");
      if (p.length !== (constant ? 2 : 1) || scope.map.has(t.s) || !keyVarRe.test(t.s) && !identRe.test(t.s) || constant && t.s.startsWith("$"))
        fail(t, "Invalid parameter");
      if (args)
        scope.map.set(t.s, args[i]);
      else if (constant)
        scope.map.set(t.s, 60);
      else if (t.s.startsWith("$"))
        scope.map.set(t.s, t.s.slice(1));
      else {
        result.inputs.push(t.s);
        scope.map.set(t.s, () => [t.s]);
      }
    });
    function key(t) {
      if (!t || !keyRe.test(t.s))
        fail(t ?? def.name, "Expected key");
      if (!t.s.startsWith("$"))
        return t.s;
      const k = lookup(scope, t.s);
      return typeof k === "string" ? k : fail(t, "Unknown key " + t.s);
    }
    function num(a) {
      const t = a.at(-1);
      if (!t || !(a.length === 1 || a.length === 2 && a[0].s === "-"))
        return;
      const v = lookup(scope, t.s) ?? Number(t.s);
      if (typeof v === "number" && Number.isInteger(v))
        return (a.length === 2 ? -v : v) | 0;
    }
    function integer(a) {
      return num(a) ?? fail(a[0] ?? def.name, "Expected integer");
    }
    function evalFloat(a) {
      a = strip(a);
      const add = split(a, "+");
      if (add.length > 1)
        return add.reduce((s, p) => s + evalFloat(p), 0);
      let depth = 0;
      for (let i = a.length - 1;i > 0; i--) {
        const s = a[i].s;
        if (s === ")" || s === "}" || s === "]")
          depth++;
        else if (s === "(" || s === "{" || s === "[")
          depth--;
        else if (depth === 0 && s === "-" && !"+-*/([".includes(a[i - 1].s))
          return evalFloat(a.slice(0, i)) - evalFloat(a.slice(i + 1));
      }
      const mul = split(a, "*");
      if (mul.length > 1)
        return mul.reduce((p, x) => p * evalFloat(x), 1);
      const div = split(a, "/");
      if (div.length > 1)
        return div.slice(1).reduce((q, x) => q / evalFloat(x), evalFloat(div[0]));
      if (a[0]?.s === "-")
        return -evalFloat(a.slice(1));
      if (a.length === 1) {
        const v = lookup(scope, a[0].s) ?? Number(a[0].s);
        if (typeof v === "number" && Number.isFinite(v))
          return v;
      }
      return fail(a[0] ?? def.name, "Expected number");
    }
    function parseStaticVal(a) {
      a = strip(a);
      const t = a[0] ?? fail(def.name, "Expected value");
      if (a.length === 1) {
        if (t.s === "true")
          return true;
        if (t.s === "false")
          return false;
        if (t.s.startsWith('"'))
          return JSON.parse(t.s);
        const sv = lookup(scope, t.s);
        if (typeof sv === "number" || typeof sv === "string")
          return sv;
        if (/^(?:0x[\da-fA-F]+|\d+(?:\.\d+)?)$/.test(t.s))
          return Number(t.s);
        return t.s;
      }
      if (t.s === "{" && group(a, 0, "{") === a.length - 1) {
        const obj = {};
        for (const e of split(a.slice(1, -1), ",").filter((x) => x.length)) {
          if (e[1]?.s !== ":" || e.length < 3)
            fail(e[0] ?? t, "Expected key: value");
          obj[e[0].s] = parseStaticVal(e.slice(2));
        }
        return obj;
      }
      if (t.s === "[" && group(a, 0, "[") === a.length - 1)
        return split(a.slice(1, -1), ",").filter((x) => x.length).map(parseStaticVal);
      return evalFloat(a);
    }
    function display(b) {
      return b.map((x) => x.s.startsWith("$") ? key(x) : typeof lookup(scope, x.s) === "number" ? String(lookup(scope, x.s)) : x.s).join(" ").replace(/ *\. */g, ".").replace(/ +([,):])/g, "$1").replace(/\( /g, "(");
    }
    function makeReader(reads, label, fallback) {
      function read(b, pinned) {
        const mask = { red: false, green: false };
        reads.push({
          mask,
          net: wire(b, label, true),
          at: b[0] ?? fallback,
          pinned
        });
        return mask;
      }
      function ref(b) {
        if (b.length < 3 || b.at(-2)?.s !== ".")
          fail(b[0] ?? fallback, "Expected wire.key");
        return { sig: signal(key(b.at(-1))), mask: read(b.slice(0, -2)) };
      }
      function operand(b, side, dec = false) {
        const n = num(b);
        if (n !== undefined)
          return { [dec ? "constant" : side + "_constant"]: n };
        const r = ref(b);
        return {
          [side + "_signal"]: r.sig,
          [side + "_signal_networks"]: r.mask
        };
      }
      function dnf(b) {
        b = strip(b);
        const or = split(b, "||");
        if (or.length > 1)
          return or.flatMap(dnf);
        const and = split(b, "&&");
        if (and.length > 1)
          return and.map(dnf).reduce((x, y) => {
            if (x.length * y.length > 4096)
              fail(fallback, "Condition too large");
            return x.flatMap((l) => y.map((r) => l.concat(r)));
          });
        const wild = b[0]?.s === "any" || b[0]?.s === "all" ? b[0].s : null;
        if (wild)
          b = strip(b.slice(1));
        const i = b.findIndex((x) => comparisons.has(x.s));
        const neg = b[0]?.s === "!";
        const lhs = b.slice(neg ? 1 : 0, i < 0 ? undefined : i);
        if (neg && i >= 0)
          fail(b[0]);
        const r = wild ? { sig: signal(wild), mask: read(lhs) } : ref(lhs);
        return [
          [
            {
              first_signal: r.sig,
              first_signal_networks: r.mask,
              comparator: i < 0 ? neg ? "=" : "≠" : comparisons.get(b[i].s),
              ...i < 0 ? { constant: 0 } : operand(b.slice(i + 1), "second", true)
            }
          ]
        ];
      }
      return { read, ref, operand, dnf };
    }
    function applyNodeField(nodeId, field, valTokens, errTok) {
      const node = result.nodes[nodeId - 1];
      if (field === "x" || field === "y") {
        (node.pos ??= {})[field] = evalFloat(valTokens);
        return;
      }
      if (field === "direction") {
        const d = evalFloat(valTokens);
        if (!Number.isInteger(d) || d < 0 || d > 15)
          fail(valTokens[0] ?? errTok, "direction must be an integer 0..15");
        (node.pos ??= {}).direction = d;
        return;
      }
      if (node.kind !== "entity")
        fail(errTok, "Combinators only accept x, y, direction fields");
      const unwrapped = valTokens[0]?.s === "{" && group(valTokens, 0, "{") === valTokens.length - 1 ? valTokens.slice(1, -1) : valTokens;
      if (field === "enable") {
        const reads = pending.get(nodeId);
        const groups = makeReader(reads, node.name, errTok).dnf(unwrapped);
        if (groups.length !== 1 || groups[0].length !== 1)
          fail(errTok, "Factorio entity enable supports a single condition");
        const cond = { ...groups[0][0] };
        delete cond.first_signal_networks;
        delete cond.second_signal_networks;
        node.behavior.circuit_enabled = true;
        node.behavior.circuit_condition = cond;
        node.lines.push("enable: " + display(unwrapped));
        return;
      }
      if (unwrapped.length >= 3 && unwrapped.at(-2)?.s === "." && !unwrapped.some((x) => x.s === ":")) {
        const reads = pending.get(nodeId);
        const r = makeReader(reads, node.name, errTok).ref(unwrapped);
        if (unwrapped.at(-1)?.s !== "*")
          node.behavior[field] = r.sig;
        node.lines.push(`${field}: ${display(unwrapped)}`);
        return;
      }
      const val = parseStaticVal(valTokens);
      if (ENTITY_PROPS.has(field))
        (node.props ??= {})[field] = val;
      else
        node.behavior[field] = val;
      node.lines.push(`${field}: ${display(valTokens)}`);
    }
    function wire(expr, label, onlyNet = false) {
      const sc = scope;
      const a = strip(expr), t = a[0] ?? fail(def.name, "Expected wire");
      const merged = split(a, "+");
      if (merged.length > 1) {
        const nets = merged.map((b) => wire(b, label, onlyNet));
        lastNodeId = undefined;
        return () => nets.flatMap((n) => n());
      }
      if (a.length === 1 && !["{", "("].includes(t.s)) {
        lastNodeId = undefined;
        let busy = false;
        return () => {
          const n = lookup(sc, t.s);
          if (typeof n !== "function")
            fail(t, "Unknown wire " + t.s);
          if (busy)
            fail(t, "Feedback requires a tick { ... }");
          busy = true;
          const ids = n();
          busy = false;
          return ids;
        };
      }
      if (!onlyNet && protoRe.test(t.s) && t.s !== "if") {
        const hasParen = a[1]?.s === "(";
        const closeParen = hasParen ? group(a, 1) : -1;
        const hasBrace = hasParen ? a[closeParen + 1]?.s === "{" : a[1]?.s === "{";
        const sub = hasParen && !hasBrace && closeParen === a.length - 1 ? defs.slice(0, defs.indexOf(def)).find((d) => d.name.s === t.s) : undefined;
        if (sub) {
          const params = a.length === 3 ? [] : split(a.slice(2, -1), ",");
          if (params.length !== sub.params.length)
            fail(t, "Wrong argument count");
          const out = inline(sub, params.map((b, i) => {
            const p = sub.params[i][0].s;
            if (p === "const")
              return integer(b);
            if (p.startsWith("$"))
              return b.length === 1 ? key(b[0]) : fail(t, "Expected key");
            return wire(b, label);
          }));
          lastNodeId = undefined;
          return out;
        }
        if (hasParen || hasBrace) {
          const braceIdx = hasParen ? closeParen + 1 : 1;
          const endIdx = hasBrace ? group(a, braceIdx, "{") : closeParen;
          if (endIdx !== a.length - 1)
            fail(a[endIdx + 1] ?? t);
          const id = result.nodes.length + 1;
          const reads = [];
          result.nodes.push({
            id,
            kind: "entity",
            entity: t.s,
            behavior: {},
            lines: [t.s],
            name: label
          });
          pending.set(id, reads);
          const { read } = makeReader(reads, label, t);
          if (hasParen) {
            const wArgs = closeParen === 2 ? [] : split(a.slice(2, closeParen), ",").filter((x) => x.length);
            for (const wa of wArgs) {
              if ((wa[0]?.s === "R" || wa[0]?.s === "G") && wa[1]?.s === ":") {
                if (wa.length < 3)
                  fail(wa[0], "Expected wire after " + wa[0].s + ":");
                read(wa.slice(2), wa[0].s === "R" ? 1 : 2);
              } else {
                read(wa);
              }
            }
          }
          if (hasBrace) {
            for (const e of split(a.slice(braceIdx + 1, endIdx), ",").filter((x) => x.length)) {
              if (e[1]?.s !== ":" || e.length < 3)
                fail(e[0] ?? t, "Expected key: value");
              applyNodeField(id, e[0].s, e.slice(2), e[0]);
            }
          }
          lastNodeId = id;
          return () => [id];
        }
      }
      if (onlyNet)
        fail(t, "Expected wire or wire merge");
      const reads = [];
      const { read, ref, operand, dnf } = makeReader(reads, label, t);
      function emit(kind, behavior, ...lines) {
        const id = result.nodes.length + 1;
        result.nodes.push({ id, kind, behavior, lines, name: label });
        pending.set(id, reads);
        lastNodeId = id;
        return () => [id];
      }
      function entries(b) {
        return split(b, ",").filter((e) => e.length > 0).map((e) => {
          if (e[1]?.s !== ":" || e.length < 3)
            fail(e[0] ?? t, "Expected key: value");
          return { dst: key(e[0]), v: e.slice(2) };
        });
      }
      function outputs(b) {
        return entries(b).map(({ dst, v }) => {
          const n = num(v);
          return {
            signal: signal(dst),
            ...n === undefined ? { networks: ref(v).mask } : {
              copy_count_from_input: false,
              ...n === 1 ? {} : { constant: n }
            }
          };
        });
      }
      function decide(c, yes, no) {
        const conditions = dnf(c).flatMap((g, i) => g.map((o, j) => ({
          ...o,
          ...i || j ? { compare_type: j ? "and" : "or" } : {}
        })));
        return emit("decider", {
          decider_conditions: {
            conditions,
            outputs: outputs(yes),
            else_outputs: no ? outputs(no) : []
          }
        }, "IF " + display(c), "→ " + display(yes), ...no ? ["ELSE " + display(no)] : []);
      }
      if (t.s === "if") {
        let curly = function() {
          const j = group(a, i, "{"), v = a.slice(i + 1, j);
          i = j + 1;
          return v;
        };
        let i = 1;
        const c = curly(), yes = curly();
        let no;
        if (a[i]?.s === "else") {
          i++;
          no = curly();
        }
        if (i !== a.length)
          fail(a[i]);
        return decide(c, yes, no);
      }
      if (t.s !== "{" || group(a, 0, "{") !== a.length - 1)
        fail(t, "Use { ... } for tick operations");
      const b = a.slice(1, -1);
      if (b[0]?.s === "if") {
        const parts = split(b.slice(1), "else"), pair = split(parts[0], "=>");
        if (parts.length > 2 || pair.length !== 2 || parts[1] && parts[1][0]?.s !== "=>")
          fail(t, "Expected if condition => outputs");
        return decide(pair[0], pair[1], parts[1]?.slice(1));
      }
      if (b[1]?.s === "(") {
        const op = b[0].s, p = split(b.slice(2, -1), ",");
        const arity = new Map(Object.entries({
          select: 3,
          count: 2,
          random: 2,
          stack_size: 1,
          rocket_capacity: 1,
          quality: 3
        }));
        if (arity.get(op) !== p.length || group(b, 1) !== b.length - 1)
          fail(b[0], "Invalid selector");
        read(p[0]);
        const option = (i) => p[i].length === 1 ? p[i][0] : fail(t, "Expected selector option");
        const behavior = { operation: op.replace("_", "-") };
        if (op === "select") {
          if (!["asc", "desc"].includes(option(1).s))
            fail(option(1), "Expected asc or desc");
          behavior.select_max = option(1).s === "desc";
          behavior.index_constant = integer(p[2]);
        }
        if (op === "count")
          behavior.count_signal = signal(key(option(1)));
        if (op === "random")
          behavior.random_update_interval = integer(p[1]);
        if (op === "quality") {
          behavior.operation = "quality-filter";
          behavior.quality_filter = {
            quality: key(option(2)),
            comparator: comparisons.get(option(1).s) ?? fail(option(1), "Expected comparison")
          };
        }
        return emit("selector", behavior, display(b));
      }
      if (!b.some((x) => x.s === ":"))
        return emit("arith", {
          arithmetic_conditions: {
            first_signal: signal("*"),
            first_signal_networks: read(b),
            second_constant: 0,
            operation: "+",
            output_signal: signal("*")
          }
        }, display(b) + " → * (1 tick)");
      const es = entries(b);
      if (es.length > 1 || num(es[0].v) !== undefined) {
        const filters = es.map(({ dst, v }, i) => ({
          index: i + 1,
          ...signal(dst),
          quality: "normal",
          comparator: "=",
          count: integer(v)
        }));
        return emit("const", { sections: { sections: [{ index: 1, filters }] } }, ...split(b, ",").map(display));
      }
      const { dst, v } = es[0];
      let i = v[0].s === "(" ? group(v, 0) + 1 : v[0].s === "-" ? 2 : 1;
      if (v[i]?.s === ".")
        i += 2;
      const op = v[i]?.s ?? "+";
      if (!"+ - * / % ^ << >> AND OR XOR & |".split(" ").includes(op))
        fail(v[i], "Invalid operation");
      const rhs = v.slice(i + 1);
      if (rhs.at(-1)?.s === "*")
        fail(rhs.at(-1), "Expected scalar");
      return emit("arith", {
        arithmetic_conditions: {
          ...operand(v.slice(0, i), "first"),
          ...i === v.length ? { second_constant: 0 } : operand(rhs, "second"),
          operation: op === "&" ? "AND" : op === "|" ? "OR" : op,
          output_signal: signal(dst)
        }
      }, display(v) + " → " + dst);
    }
    function exec(stmts, allowReturn) {
      let i = 0;
      while (i < stmts.length) {
        const tok = stmts[i];
        if (tok.s === "let") {
          const name = stmts[i + 1];
          if (!name || !identRe.test(name.s) && !keyVarRe.test(name.s) || stmts[i + 2]?.s !== "=" || scope.map.has(name.s))
            fail(tok, "Expected let name = expression (unique name)");
          if (name.s.startsWith("$")) {
            scope.map.set(name.s, key(stmts[i + 3]));
            i += 4;
          } else {
            const j = i + 3;
            i = scanExpr(stmts, j);
            const net = wire(stmts.slice(j, i), name.s);
            scope.map.set(name.s, net);
            if (lastNodeId !== undefined)
              scope.nodes.set(name.s, lastNodeId);
          }
        } else if (tok.s === "for") {
          let pIdx = i + 1;
          let pats;
          if (stmts[pIdx]?.s === "(") {
            const closeP = group(stmts, pIdx);
            pats = split(stmts.slice(pIdx + 1, closeP), ",").map((x) => x.length === 1 ? x[0] : fail(x[0] ?? tok, "Expected loop variable"));
            pIdx = closeP + 1;
          } else {
            pats = [stmts[pIdx] ?? fail(tok, "Expected loop variable")];
            pIdx++;
          }
          for (const p of pats)
            if (!identRe.test(p.s) && !keyVarRe.test(p.s))
              fail(p, "Invalid loop variable");
          if (stmts[pIdx]?.s !== "in")
            fail(stmts[pIdx] ?? tok, "Expected in");
          const listStart = pIdx + 1;
          const listEnd = group(stmts, listStart, "[");
          const bodyStart = listEnd + 1;
          const bodyEnd = group(stmts, bodyStart, "(");
          const items = split(stmts.slice(listStart + 1, listEnd), ",").filter((x) => x.length);
          const loopBody = stmts.slice(bodyStart + 1, bodyEnd);
          for (const item of items) {
            const vals = pats.length > 1 ? item[0]?.s === "(" && group(item, 0) === item.length - 1 ? split(item.slice(1, -1), ",") : fail(item[0], `Expected tuple of length ${pats.length}`) : [item];
            if (vals.length !== pats.length)
              fail(item[0], `Expected ${pats.length} values`);
            const child = {
              map: new Map,
              nodes: new Map,
              parent: scope
            };
            pats.forEach((p, idx) => {
              const v = vals[idx];
              if (p.s.startsWith("$")) {
                child.map.set(p.s, v.length === 1 ? key(v[0]) : fail(v[0], "Expected key"));
              } else {
                const sv = parseStaticVal(v);
                child.map.set(p.s, typeof sv === "number" ? sv : wire(v, p.s, true));
              }
            });
            const prev = scope;
            scope = child;
            exec(loopBody, false);
            for (const v of child.map.values())
              if (typeof v === "function")
                bindings.push(v);
            scope = prev;
          }
          i = bodyEnd + 1;
        } else if (tok.s === "return") {
          if (!allowReturn)
            fail(tok, "return is not allowed inside for");
          return wire(stmts.slice(i + 1), "out");
        } else if (identRe.test(tok.s) && stmts[i + 1]?.s === "." && stmts[i + 3]?.s === "=") {
          const nodeId = lookupNode(scope, tok.s);
          if (nodeId === undefined)
            fail(tok, "Can only set fields on a single combinator or entity");
          const field = stmts[i + 2];
          const rhs = i + 4;
          const end = field.s === "enable" ? stmts[rhs]?.s === "{" ? group(stmts, rhs, "{") + 1 : scanCond(stmts, rhs) : scanStaticVal(stmts, rhs);
          applyNodeField(nodeId, field.s, stmts.slice(rhs, end), field);
          i = end;
        } else if (protoRe.test(tok.s) && (stmts[i + 1]?.s === "(" || stmts[i + 1]?.s === "{")) {
          const end = scanExpr(stmts, i);
          wire(stmts.slice(i, end), tok.s);
          i = end;
        } else {
          fail(tok, "Unexpected token " + tok.s);
        }
      }
    }
    const output = exec(def.body, true) ?? (() => []);
    for (const v of scope.map.values())
      if (typeof v === "function")
        bindings.push(v);
    return output;
  }
  result.outputs = inline(entry)();
  for (const resolve of bindings)
    resolve();
  for (const [to, reads] of pending) {
    const nets = new Map;
    const used = new Map;
    const assign = (r) => {
      const ids = [...new Set(r.net())].sort(), k = JSON.stringify(ids);
      let color = nets.get(k);
      if (r.pinned) {
        if (color && color !== r.pinned)
          fail(r.at, "Same wire cannot be pinned to both R and G");
        const owner = used.get(r.pinned);
        if (owner && owner !== k)
          fail(r.at, `Two distinct wires pinned to ${r.pinned === 1 ? "R" : "G"}`);
        color = r.pinned;
      } else if (!color) {
        if (used.size === 2)
          fail(r.at, "Factorio only has 2 input wires (R and G); merge wires with +");
        color = used.has(1) ? 2 : 1;
      }
      if (!nets.has(k)) {
        nets.set(k, color);
        used.set(color, k);
        for (const from of ids)
          result.edges.push({ from, to, color });
      }
      r.mask.red = color === 1;
      r.mask.green = color === 2;
    };
    for (const r of reads)
      if (r.pinned)
        assign(r);
    for (const r of reads)
      if (!r.pinned)
        assign(r);
  }
  return result;
}

// src/blueprint.ts
function buildBlueprint(c) {
  const cols = Math.ceil(Math.sqrt(c.nodes.length));
  const dx = c.nodes.length <= 9 ? 3 : 2;
  const dy = c.nodes.length <= 9 ? 2 : 1;
  const singlePin = (kind) => kind === "const" || kind === "entity";
  const combNames = {
    const: "constant-combinator",
    arith: "arithmetic-combinator",
    selector: "selector-combinator",
    decider: "decider-combinator"
  };
  const entities = c.nodes.map(({ id, kind, entity, pos, props, behavior }, i) => ({
    entity_number: id,
    name: kind === "entity" ? entity : combNames[kind],
    position: {
      x: pos?.x ?? i % cols * dx + (singlePin(kind) ? 0.5 : 1),
      y: pos?.y ?? Math.floor(i / cols) * dy + 0.5
    },
    ...kind === "entity" ? pos?.direction ? { direction: pos.direction } : {} : { direction: pos?.direction ?? 4 },
    control_behavior: behavior,
    ...props ?? {}
  }));
  const wires = [];
  for (const { from, to, color } of c.edges)
    if (typeof from === "number")
      wires.push([
        from,
        singlePin(c.nodes[from - 1].kind) ? color : color + 2,
        to,
        color
      ]);
  const outputs = [
    ...new Set(c.outputs.filter((id) => typeof id === "number"))
  ];
  const color = c.edges.some((e) => typeof e.from === "number" && outputs.includes(e.from) && e.color === 1) ? 2 : 1;
  const connector = (id) => singlePin(c.nodes[id - 1].kind) ? color : color + 2;
  for (let i = 1;i < outputs.length; i++) {
    const a = outputs[i - 1], b = outputs[i];
    wires.push([a, connector(a), b, connector(b)]);
  }
  return {
    blueprint: {
      item: "blueprint",
      label: `Bus: ${c.name}`,
      version: 562954249633792,
      icons: entities.slice(0, 1).map((e) => ({ signal: { name: e.name }, index: 1 })),
      entities,
      wires
    }
  };
}
async function pipeStream(data, stream) {
  const writer = stream.writable.getWriter();
  writer.write(data);
  writer.close();
  return new Uint8Array(await new Response(stream.readable).arrayBuffer());
}
function toBase64(bytes) {
  let bin = "";
  for (let i = 0;i < bytes.length; i += 32768)
    bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(bin);
}
async function encodeBlueprint(bp) {
  const raw = new TextEncoder().encode(JSON.stringify(bp));
  const compressed = await pipeStream(raw, new CompressionStream("deflate"));
  return "0" + toBase64(compressed);
}

// src/sprite-meta.ts
var SHEET_DIMS = {
  "arithmetic-combinator.png": [1024, 128],
  "arithmetic-combinator-shadow.png": [1024, 256],
  "decider-combinator.png": [1024, 256],
  "decider-combinator-shadow.png": [1024, 256],
  "constant-combinator.png": [512, 128],
  "constant-combinator-shadow.png": [512, 128],
  "selector-combinator.png": [1024, 256],
  "selector-combinator-shadow.png": [1024, 128],
  "combinator-displays.png": [512, 128],
  "arithmetic-led-e.png": [64, 16],
  "decider-led-e.png": [64, 16],
  "constant-led-e.png": [64, 16],
  "selector-led-e.png": [64, 16]
};
var ENTITY_SPRITES = {
  const: {
    layers: [
      {
        file: "constant-combinator.png",
        x: 114,
        y: 0,
        w: 114,
        h: 102,
        shift: [0, 0.15625],
        scale: 0.5,
        shadow: false
      },
      {
        file: "constant-combinator-shadow.png",
        x: 98,
        y: 0,
        w: 98,
        h: 66,
        shift: [0.265625, 0.171875],
        scale: 0.5,
        shadow: true
      }
    ],
    in: {
      shadow: {
        red: [1, -0.15625],
        green: [1, 0.25]
      },
      wire: {
        red: [0.453125, -0.515625],
        green: [0.546875, -0.109375]
      }
    },
    out: {
      shadow: {
        red: [1, -0.15625],
        green: [1, 0.25]
      },
      wire: {
        red: [0.453125, -0.515625],
        green: [0.546875, -0.109375]
      }
    },
    displays: {},
    led: {
      file: "constant-led-e.png",
      x: 0,
      y: 0,
      w: 14,
      h: 14,
      shift: [0.234375, -0.015625],
      scale: 0.5,
      shadow: false
    }
  },
  arith: {
    layers: [
      {
        file: "arithmetic-combinator.png",
        x: 144,
        y: 0,
        w: 144,
        h: 124,
        shift: [0.015625, 0.234375],
        scale: 0.5,
        shadow: false
      },
      {
        file: "arithmetic-combinator-shadow.png",
        x: 148,
        y: 0,
        w: 148,
        h: 156,
        shift: [0.421875, 0.765625],
        scale: 0.5,
        shadow: true
      }
    ],
    in: {
      shadow: {
        red: [-0.3125, -0.109375],
        green: [-0.3125, 0.296875]
      },
      wire: {
        red: [-0.71875, -0.46875],
        green: [-0.8125, -0.046875]
      }
    },
    out: {
      shadow: {
        red: [1.203125, -0.046875],
        green: [1.1875, 0.375]
      },
      wire: {
        red: [0.671875, -0.40625],
        green: [0.75, 0.03125]
      }
    },
    displays: {
      plus: {
        file: "combinator-displays.png",
        x: 30,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      minus: {
        file: "combinator-displays.png",
        x: 60,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      multiply: {
        file: "combinator-displays.png",
        x: 90,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      divide: {
        file: "combinator-displays.png",
        x: 120,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      modulo: {
        file: "combinator-displays.png",
        x: 150,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      power: {
        file: "combinator-displays.png",
        x: 180,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      left_shift: {
        file: "combinator-displays.png",
        x: 210,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      right_shift: {
        file: "combinator-displays.png",
        x: 240,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      and: {
        file: "combinator-displays.png",
        x: 270,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      or: {
        file: "combinator-displays.png",
        x: 300,
        y: 0,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      xor: {
        file: "combinator-displays.png",
        x: 0,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      }
    },
    led: {
      file: "arithmetic-led-e.png",
      x: 0,
      y: 0,
      w: 14,
      h: 14,
      shift: [0.515625, -0.03125],
      scale: 0.5,
      shadow: false
    }
  },
  decider: {
    layers: [
      {
        file: "decider-combinator.png",
        x: 156,
        y: 0,
        w: 156,
        h: 132,
        shift: [0.015625, 0.234375],
        scale: 0.5,
        shadow: false
      },
      {
        file: "decider-combinator-shadow.png",
        x: 156,
        y: 0,
        w: 156,
        h: 158,
        shift: [0.375, 0.75],
        scale: 0.5,
        shadow: true
      }
    ],
    in: {
      shadow: {
        red: [-0.296875, -0.265625],
        green: [-0.3125, 0.25]
      },
      wire: {
        red: [-0.703125, -0.578125],
        green: [-0.78125, -0.125]
      }
    },
    out: {
      shadow: {
        red: [1.21875, -0.15625],
        green: [1.21875, 0.265625]
      },
      wire: {
        red: [0.609375, -0.53125],
        green: [0.71875, -0.109375]
      }
    },
    displays: {
      greater: {
        file: "combinator-displays.png",
        x: 30,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.421875],
        scale: 0.5,
        shadow: false
      },
      less: {
        file: "combinator-displays.png",
        x: 60,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.421875],
        scale: 0.5,
        shadow: false
      },
      equal: {
        file: "combinator-displays.png",
        x: 90,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.421875],
        scale: 0.5,
        shadow: false
      },
      not_equal: {
        file: "combinator-displays.png",
        x: 120,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.421875],
        scale: 0.5,
        shadow: false
      },
      less_or_equal: {
        file: "combinator-displays.png",
        x: 150,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.421875],
        scale: 0.5,
        shadow: false
      },
      greater_or_equal: {
        file: "combinator-displays.png",
        x: 180,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.421875],
        scale: 0.5,
        shadow: false
      }
    },
    led: {
      file: "decider-led-e.png",
      x: 0,
      y: 0,
      w: 16,
      h: 16,
      shift: [0.5, -0.125],
      scale: 0.5,
      shadow: false
    }
  },
  selector: {
    layers: [
      {
        file: "selector-combinator.png",
        x: 154,
        y: 0,
        w: 154,
        h: 160,
        shift: [0.03125, -0.03125],
        scale: 0.5,
        shadow: false
      },
      {
        file: "selector-combinator-shadow.png",
        x: 134,
        y: 0,
        w: 134,
        h: 94,
        shift: [0.25, 0.21875],
        scale: 0.5,
        shadow: true
      }
    ],
    in: {
      shadow: {
        red: [-0.390625, -0.0625],
        green: [-0.375, 0.375]
      },
      wire: {
        red: [-0.671875, -0.34375],
        green: [-0.75, 0.09375]
      }
    },
    out: {
      shadow: {
        red: [1.15625, -0.0625],
        green: [1.15625, 0.375]
      },
      wire: {
        red: [0.703125, -0.375],
        green: [0.796875, 0.03125]
      }
    },
    displays: {
      max: {
        file: "combinator-displays.png",
        x: 210,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      min: {
        file: "combinator-displays.png",
        x: 240,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      count: {
        file: "combinator-displays.png",
        x: 270,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      random: {
        file: "combinator-displays.png",
        x: 300,
        y: 22,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      },
      quality: {
        file: "combinator-displays.png",
        x: 0,
        y: 44,
        w: 30,
        h: 22,
        shift: [0, -0.328125],
        scale: 0.5,
        shadow: false
      }
    },
    led: {
      file: "selector-led-e.png",
      x: 0,
      y: 0,
      w: 16,
      h: 16,
      shift: [0.46875, -0.09375],
      scale: 0.5,
      shadow: false
    }
  }
};
var ICON_MANIFEST = {
  "virtual:signal-unknown": "virtual_signal-unknown.png",
  "virtual:signal-everything": "virtual_signal-everything.png",
  "virtual:signal-anything": "virtual_signal-anything.png",
  "virtual:signal-each": "virtual_signal-each.png",
  "virtual:signal-red": "virtual_signal-red.png",
  "virtual:signal-green": "virtual_signal-green.png",
  "virtual:signal-blue": "virtual_signal-blue.png",
  "virtual:signal-cyan": "virtual_signal-cyan.png",
  "virtual:signal-pink": "virtual_signal-pink.png",
  "virtual:signal-yellow": "virtual_signal-yellow.png",
  "virtual:signal-white": "virtual_signal-white.png",
  "virtual:signal-grey": "virtual_signal-grey.png",
  "virtual:signal-black": "virtual_signal-black.png",
  "virtual:signal-check": "virtual_signal-check.png",
  "virtual:signal-deny": "virtual_signal-deny.png",
  "virtual:signal-no-entry": "virtual_signal-no-entry.png",
  "virtual:signal-heart": "virtual_signal-heart.png",
  "virtual:signal-alert": "virtual_signal-alert.png",
  "virtual:signal-star": "virtual_signal-star.png",
  "virtual:signal-info": "virtual_signal-info.png",
  "virtual:signal-dot": "virtual_signal-dot.png",
  "virtual:signal-1": "virtual_signal-1.png",
  "virtual:signal-2": "virtual_signal-2.png",
  "virtual:signal-3": "virtual_signal-3.png",
  "virtual:signal-4": "virtual_signal-4.png",
  "virtual:signal-5": "virtual_signal-5.png",
  "virtual:signal-6": "virtual_signal-6.png",
  "virtual:signal-7": "virtual_signal-7.png",
  "virtual:signal-8": "virtual_signal-8.png",
  "virtual:signal-9": "virtual_signal-9.png",
  "virtual:signal-0": "virtual_signal-0.png",
  "virtual:signal-A": "virtual_signal-A.png",
  "virtual:signal-B": "virtual_signal-B.png",
  "virtual:signal-C": "virtual_signal-C.png",
  "virtual:signal-D": "virtual_signal-D.png",
  "virtual:signal-E": "virtual_signal-E.png",
  "virtual:signal-F": "virtual_signal-F.png",
  "virtual:signal-G": "virtual_signal-G.png",
  "virtual:signal-H": "virtual_signal-H.png",
  "virtual:signal-I": "virtual_signal-I.png",
  "virtual:signal-J": "virtual_signal-J.png",
  "virtual:signal-K": "virtual_signal-K.png",
  "virtual:signal-L": "virtual_signal-L.png",
  "virtual:signal-M": "virtual_signal-M.png",
  "virtual:signal-N": "virtual_signal-N.png",
  "virtual:signal-O": "virtual_signal-O.png",
  "virtual:signal-P": "virtual_signal-P.png",
  "virtual:signal-Q": "virtual_signal-Q.png",
  "virtual:signal-R": "virtual_signal-R.png",
  "virtual:signal-S": "virtual_signal-S.png",
  "virtual:signal-T": "virtual_signal-T.png",
  "virtual:signal-U": "virtual_signal-U.png",
  "virtual:signal-V": "virtual_signal-V.png",
  "virtual:signal-W": "virtual_signal-W.png",
  "virtual:signal-X": "virtual_signal-X.png",
  "virtual:signal-Y": "virtual_signal-Y.png",
  "virtual:signal-Z": "virtual_signal-Z.png",
  "virtual:signal-comma": "virtual_signal-comma.png",
  "virtual:signal-letter-dot": "virtual_signal-letter-dot.png",
  "virtual:signal-exclamation-mark": "virtual_signal-exclamation-mark.png",
  "virtual:signal-question-mark": "virtual_signal-question-mark.png",
  "virtual:signal-colon": "virtual_signal-colon.png",
  "virtual:signal-slash": "virtual_signal-slash.png",
  "virtual:signal-apostrophe": "virtual_signal-apostrophe.png",
  "virtual:signal-quotation-mark": "virtual_signal-quotation-mark.png",
  "virtual:signal-ampersand": "virtual_signal-ampersand.png",
  "virtual:signal-circumflex-accent": "virtual_signal-circumflex-accent.png",
  "virtual:signal-number-sign": "virtual_signal-number-sign.png",
  "virtual:signal-percent": "virtual_signal-percent.png",
  "virtual:signal-plus": "virtual_signal-plus.png",
  "virtual:signal-minus": "virtual_signal-minus.png",
  "virtual:signal-multiplication": "virtual_signal-multiplication.png",
  "virtual:signal-division": "virtual_signal-division.png",
  "virtual:signal-equal": "virtual_signal-equal.png",
  "virtual:signal-not-equal": "virtual_signal-not-equal.png",
  "virtual:signal-less-than": "virtual_signal-less-than.png",
  "virtual:signal-greater-than": "virtual_signal-greater-than.png",
  "virtual:signal-less-than-or-equal-to": "virtual_signal-less-than-or-equal-to.png",
  "virtual:signal-greater-than-or-equal-to": "virtual_signal-greater-than-or-equal-to.png",
  "virtual:signal-left-parenthesis": "virtual_signal-left-parenthesis.png",
  "virtual:signal-right-parenthesis": "virtual_signal-right-parenthesis.png",
  "virtual:signal-left-square-bracket": "virtual_signal-left-square-bracket.png",
  "virtual:signal-right-square-bracket": "virtual_signal-right-square-bracket.png",
  "virtual:shape-vertical": "virtual_shape-vertical.png",
  "virtual:shape-horizontal": "virtual_shape-horizontal.png",
  "virtual:shape-diagonal": "virtual_shape-diagonal.png",
  "virtual:shape-diagonal-2": "virtual_shape-diagonal-2.png",
  "virtual:shape-curve": "virtual_shape-curve.png",
  "virtual:shape-curve-2": "virtual_shape-curve-2.png",
  "virtual:shape-curve-3": "virtual_shape-curve-3.png",
  "virtual:shape-curve-4": "virtual_shape-curve-4.png",
  "virtual:shape-cross": "virtual_shape-cross.png",
  "virtual:shape-diagonal-cross": "virtual_shape-diagonal-cross.png",
  "virtual:shape-corner": "virtual_shape-corner.png",
  "virtual:shape-corner-2": "virtual_shape-corner-2.png",
  "virtual:shape-corner-3": "virtual_shape-corner-3.png",
  "virtual:shape-corner-4": "virtual_shape-corner-4.png",
  "virtual:shape-t": "virtual_shape-t.png",
  "virtual:shape-t-2": "virtual_shape-t-2.png",
  "virtual:shape-t-3": "virtual_shape-t-3.png",
  "virtual:shape-t-4": "virtual_shape-t-4.png",
  "virtual:shape-circle": "virtual_shape-circle.png",
  "virtual:up-arrow": "virtual_up-arrow.png",
  "virtual:up-right-arrow": "virtual_up-right-arrow.png",
  "virtual:right-arrow": "virtual_right-arrow.png",
  "virtual:down-right-arrow": "virtual_down-right-arrow.png",
  "virtual:down-arrow": "virtual_down-arrow.png",
  "virtual:down-left-arrow": "virtual_down-left-arrow.png",
  "virtual:left-arrow": "virtual_left-arrow.png",
  "virtual:up-left-arrow": "virtual_up-left-arrow.png",
  "virtual:signal-rightwards-leftwards-arrow": "virtual_signal-rightwards-leftwards-arrow.png",
  "virtual:signal-upwards-downwards-arrow": "virtual_signal-upwards-downwards-arrow.png",
  "virtual:signal-shuffle": "virtual_signal-shuffle.png",
  "virtual:signal-left-right-arrow": "virtual_signal-left-right-arrow.png",
  "virtual:signal-up-down-arrow": "virtual_signal-up-down-arrow.png",
  "virtual:signal-clockwise-circle-arrow": "virtual_signal-clockwise-circle-arrow.png",
  "virtual:signal-anticlockwise-circle-arrow": "virtual_signal-anticlockwise-circle-arrow.png",
  "virtual:signal-input": "virtual_signal-input.png",
  "virtual:signal-output": "virtual_signal-output.png",
  "virtual:signal-item-parameter": "virtual_signal-item-parameter.png",
  "virtual:signal-fuel-parameter": "virtual_signal-fuel-parameter.png",
  "virtual:signal-fluid-parameter": "virtual_signal-fluid-parameter.png",
  "virtual:signal-signal-parameter": "virtual_signal-signal-parameter.png",
  "virtual:signal-fuel": "virtual_signal-fuel.png",
  "virtual:signal-lightning": "virtual_signal-lightning.png",
  "virtual:signal-battery-full": "virtual_signal-battery-full.png",
  "virtual:signal-battery-mid-level": "virtual_signal-battery-mid-level.png",
  "virtual:signal-battery-low": "virtual_signal-battery-low.png",
  "virtual:signal-radioactivity": "virtual_signal-radioactivity.png",
  "virtual:signal-thermometer-blue": "virtual_signal-thermometer-blue.png",
  "virtual:signal-thermometer-red": "virtual_signal-thermometer-red.png",
  "virtual:signal-fire": "virtual_signal-fire.png",
  "virtual:signal-explosion": "virtual_signal-explosion.png",
  "virtual:signal-snowflake": "virtual_signal-snowflake.png",
  "virtual:signal-liquid": "virtual_signal-liquid.png",
  "virtual:signal-stack-size": "virtual_signal-stack-size.png",
  "virtual:signal-recycle": "virtual_signal-recycle.png",
  "virtual:signal-trash-bin": "virtual_signal-trash-bin.png",
  "virtual:signal-science-pack": "virtual_signal-science-pack.png",
  "virtual:signal-map-marker": "virtual_signal-map-marker.png",
  "virtual:signal-white-flag": "virtual_signal-white-flag.png",
  "virtual:signal-lock": "virtual_signal-lock.png",
  "virtual:signal-unlock": "virtual_signal-unlock.png",
  "virtual:signal-mining": "virtual_signal-mining.png",
  "virtual:signal-clock": "virtual_signal-clock.png",
  "virtual:signal-hourglass": "virtual_signal-hourglass.png",
  "virtual:signal-alarm": "virtual_signal-alarm.png",
  "virtual:signal-sun": "virtual_signal-sun.png",
  "virtual:signal-moon": "virtual_signal-moon.png",
  "virtual:signal-speed": "virtual_signal-speed.png",
  "virtual:signal-skull": "virtual_signal-skull.png",
  "virtual:signal-damage": "virtual_signal-damage.png",
  "virtual:signal-weapon": "virtual_signal-weapon.png",
  "virtual:signal-ghost": "virtual_signal-ghost.png",
  "item:iron-plate": "item_iron-plate.png",
  "item:copper-plate": "item_copper-plate.png",
  "item:steel-plate": "item_steel-plate.png",
  "item:iron-gear-wheel": "item_iron-gear-wheel.png",
  "item:copper-cable": "item_copper-cable.png",
  "item:iron-ore": "item_iron-ore.png",
  "item:copper-ore": "item_copper-ore.png",
  "item:coal": "item_coal.png",
  "item:stone": "item_stone.png",
  "item:electronic-circuit": "item_electronic-circuit.png",
  "item:advanced-circuit": "item_advanced-circuit.png",
  "item:processing-unit": "item_processing-unit.png",
  "item:firearm-magazine": "item_firearm-magazine.png",
  "item:piercing-rounds-magazine": "item_piercing-rounds-magazine.png",
  "item:uranium-rounds-magazine": "item_uranium-rounds-magazine.png",
  "item:uranium-235": "item_uranium-235.png",
  "item:uranium-238": "item_uranium-238.png",
  "item:uranium-ore": "item_uranium-ore.png",
  "item:uranium-fuel-cell": "item_uranium-fuel-cell.png",
  "item:depleted-uranium-fuel-cell": "item_depleted-uranium-fuel-cell.png",
  "item:nuclear-fuel": "item_nuclear-fuel.png",
  "item:wood": "item_wood.png",
  "item:plastic-bar": "item_plastic-bar.png",
  "item:sulfur": "item_sulfur.png",
  "item:battery": "item_battery.png",
  "item:explosives": "item_explosives.png",
  "item:engine-unit": "item_engine-unit.png",
  "item:electric-engine-unit": "item_electric-engine-unit.png",
  "item:rocket-fuel": "item_rocket-fuel.png",
  "item:low-density-structure": "item_low-density-structure.png",
  "item:speed-module": "item_speed-module.png",
  "item:productivity-module": "item_productivity-module.png",
  "item:efficiency-module": "item_efficiency-module.png",
  "item:inserter": "item_inserter.png",
  "item:fast-inserter": "item_fast-inserter.png",
  "item:bulk-inserter": "item_bulk-inserter.png",
  "item:transport-belt": "item_transport-belt.png",
  "item:arithmetic-combinator": "item_arithmetic-combinator.png",
  "item:decider-combinator": "item_decider-combinator.png",
  "item:constant-combinator": "item_constant-combinator.png",
  "item:selector-combinator": "item_selector-combinator.png",
  "item:small-lamp": "item_small-lamp.png",
  "item:wooden-chest": "item_wooden-chest.png",
  "item:iron-chest": "item_iron-chest.png",
  "item:steel-chest": "item_steel-chest.png",
  "item:automation-science-pack": "item_automation-science-pack.png",
  "item:logistic-science-pack": "item_logistic-science-pack.png",
  "item:military-science-pack": "item_military-science-pack.png",
  "item:chemical-science-pack": "item_chemical-science-pack.png",
  "item:production-science-pack": "item_production-science-pack.png",
  "item:utility-science-pack": "item_utility-science-pack.png",
  "item:space-science-pack": "item_space-science-pack.png",
  "item:pipe": "item_pipe.png",
  "item:assembling-machine-2": "item_assembling-machine-2.png",
  "item:assembling-machine-3": "item_assembling-machine-3.png",
  "item:electric-furnace": "item_electric-furnace.png",
  "item:solar-panel": "item_solar-panel.png",
  "item:accumulator": "item_accumulator.png",
  "item:radar": "item_radar.png",
  "item:roboport": "item_roboport.png",
  "fluid:fluid-unknown": "fluid_fluid-unknown.png",
  "fluid:parameter-0": "fluid_parameter-0.png",
  "fluid:parameter-1": "fluid_parameter-1.png",
  "fluid:parameter-2": "fluid_parameter-2.png",
  "fluid:parameter-3": "fluid_parameter-3.png",
  "fluid:parameter-4": "fluid_parameter-4.png",
  "fluid:parameter-5": "fluid_parameter-5.png",
  "fluid:parameter-6": "fluid_parameter-6.png",
  "fluid:parameter-7": "fluid_parameter-7.png",
  "fluid:parameter-8": "fluid_parameter-8.png",
  "fluid:parameter-9": "fluid_parameter-9.png",
  "fluid:water": "fluid_water.png",
  "fluid:steam": "fluid_steam.png",
  "fluid:sulfuric-acid": "fluid_sulfuric-acid.png",
  "fluid:crude-oil": "fluid_crude-oil.png",
  "fluid:heavy-oil": "fluid_heavy-oil.png",
  "fluid:light-oil": "fluid_light-oil.png",
  "fluid:petroleum-gas": "fluid_petroleum-gas.png",
  "fluid:lubricant": "fluid_lubricant.png",
  "recipe:kovarex-enrichment-process": "recipe_kovarex-enrichment-process.png",
  "recipe:uranium-processing": "recipe_uranium-processing.png",
  "recipe:nuclear-fuel-reprocessing": "recipe_nuclear-fuel-reprocessing.png",
  "recipe:basic-oil-processing": "recipe_basic-oil-processing.png",
  "recipe:advanced-oil-processing": "recipe_advanced-oil-processing.png",
  "recipe:coal-liquefaction": "recipe_coal-liquefaction.png",
  "recipe:heavy-oil-cracking": "recipe_heavy-oil-cracking.png",
  "recipe:light-oil-cracking": "recipe_light-oil-cracking.png"
};

// src/render.ts
var TILE = 64;
function sigKey(s) {
  return `${s.type ?? "item"}:${s.name}`;
}
function sigLabel(s) {
  if (s.name === "signal-each")
    return "*";
  if (s.name === "signal-anything")
    return "any";
  if (s.name === "signal-everything")
    return "all";
  return s.name.replace(/^signal-/, "");
}
function getIconDataUrl(s, assetUrl) {
  const file = ICON_MANIFEST[sigKey(s)];
  if (!file || !assetUrl)
    return null;
  return assetUrl("icons/" + file);
}
function collectIconDataUrls(sigs, assetUrl) {
  const out = {};
  for (const s of sigs) {
    const k = sigKey(s);
    if (k in out)
      continue;
    const u = getIconDataUrl(s, assetUrl);
    if (u)
      out[k] = u;
  }
  return out;
}
var esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
var ARITH_DISPLAY = {
  "+": "plus",
  "-": "minus",
  "*": "multiply",
  "/": "divide",
  "%": "modulo",
  "^": "power",
  "<<": "left_shift",
  ">>": "right_shift",
  AND: "and",
  OR: "or",
  XOR: "xor"
};
var DECIDER_DISPLAY = {
  ">": "greater",
  "<": "less",
  "=": "equal",
  "≠": "not_equal",
  "!=": "not_equal",
  "≤": "less_or_equal",
  "<=": "less_or_equal",
  "≥": "greater_or_equal",
  ">=": "greater_or_equal"
};
var COLOR_HEX = {
  "signal-red": "#d9362e",
  "signal-green": "#2eb840",
  "signal-blue": "#2b6ee6",
  "signal-yellow": "#e6c82e",
  "signal-pink": "#e04da3",
  "signal-cyan": "#2bc7d9",
  "signal-white": "#e8e8e8",
  "signal-grey": "#888c94",
  "signal-black": "#1e2024",
  "signal-each": "#d9c236",
  "signal-anything": "#36c963",
  "signal-everything": "#e0483e"
};
function getDisplayLayer(node) {
  if (node.kind === "entity")
    return null;
  const meta = ENTITY_SPRITES[node.kind];
  const b = node.behavior;
  if (node.kind === "arith") {
    const ac = b.arithmetic_conditions;
    const key = ac?.operation ? ARITH_DISPLAY[ac.operation] : undefined;
    return key ? meta.displays[key] ?? null : null;
  }
  if (node.kind === "decider") {
    const dc = b.decider_conditions;
    const cmp = dc?.conditions?.[0]?.comparator;
    const key = cmp ? DECIDER_DISPLAY[cmp] : undefined;
    return key ? meta.displays[key] ?? null : null;
  }
  if (node.kind === "selector") {
    const op = b.operation;
    if (op === "select")
      return meta.displays[b.select_max === false ? "min" : "max"] ?? null;
    if (op === "count")
      return meta.displays.count ?? null;
    if (op === "random")
      return meta.displays.random ?? null;
    if (op === "quality-filter" || op === "quality-transfer")
      return meta.displays.quality ?? null;
  }
  return null;
}
function getAltSignals(node) {
  const b = node.behavior;
  if (node.kind === "const") {
    const sections = b.sections;
    const filters = sections?.sections?.[0]?.filters ?? [];
    return {
      outSigs: filters.slice(0, 4).map((f) => ({ type: f.type, name: f.name })),
      extraCount: Math.max(0, filters.length - 4)
    };
  }
  if (node.kind === "arith") {
    const ac = b.arithmetic_conditions;
    return {
      inSig: ac?.first_signal,
      outSigs: ac?.output_signal ? [ac.output_signal] : [],
      extraCount: 0
    };
  }
  if (node.kind === "decider") {
    const dc = b.decider_conditions;
    const all = [...dc?.outputs ?? [], ...dc?.else_outputs ?? []];
    return {
      outSigs: all.slice(0, 2).map((o) => o.signal),
      extraCount: Math.max(0, all.length - 2)
    };
  }
  if (node.kind === "selector") {
    const cs = b.count_signal;
    const is = b.index_signal;
    return {
      inSig: is,
      outSigs: cs ? [cs] : [],
      extraCount: 0
    };
  }
  return { outSigs: [], extraCount: 0 };
}
function spriteSvg(layer, cx, cy, defId, opacity = 1) {
  const id = defId(layer.file);
  if (!id)
    return "";
  const factor = TILE / 32 * layer.scale;
  const dw = layer.w * factor;
  const dh = layer.h * factor;
  const left = +(cx + layer.shift[0] * TILE - dw / 2).toFixed(2);
  const top = +(cy + layer.shift[1] * TILE - dh / 2).toFixed(2);
  const op = opacity < 1 ? ` opacity="${opacity}"` : "";
  return `<svg x="${left}" y="${top}" width="${dw}" height="${dh}" viewBox="${layer.x} ${layer.y} ${layer.w} ${layer.h}"${op}><use href="#${id}"/></svg>`;
}
function iconBadge(sig, x, y, size, iconDefId) {
  const id = iconDefId(sig);
  const bg = `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="3" fill="rgba(16,17,20,0.86)" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>`;
  if (id) {
    const pad = 2;
    const s = size - pad * 2;
    return `${bg}<svg x="${x + pad}" y="${y + pad}" width="${s}" height="${s}" viewBox="0 0 64 64"><use href="#${id}"/></svg>`;
  }
  const label = sigLabel(sig).slice(0, 4);
  const fill = COLOR_HEX[sig.name] ?? "#3f4654";
  const txtFill = sig.name === "signal-white" || sig.name === "signal-yellow" ? "#111" : "#f5f5f5";
  return `${bg}<rect x="${x + 2}" y="${y + 2}" width="${size - 4}" height="${size - 4}" rx="2" fill="${fill}"/><text x="${x + size / 2}" y="${y + size / 2 + 3.5}" text-anchor="middle" fill="${txtFill}" font-size="${size < 20 ? 7.5 : 9}" font-weight="700" font-family="Consolas,monospace">${esc(label)}</text>`;
}
function wirePath(x1, y1, x2, y2, selfLoop) {
  if (selfLoop !== 0) {
    const dir = selfLoop === 1 ? -1 : 1;
    const arch = dir * 50;
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} C${(x1 + 26).toFixed(1)} ${(y1 + arch * 0.85).toFixed(1)} ${(x2 - 26).toFixed(1)} ${(y2 + arch * 0.85).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const sag = Math.min(34, 8 + dist * 0.14);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
function drawWire(d, color) {
  const palette = color === "red" ? { out: "#260806", mid: "#e03a2b", hi: "#ff8c80" } : color === "green" ? { out: "#06210c", mid: "#2dc94e", hi: "#8ef5a2" } : { out: "#241904", mid: "#e3a62b", hi: "#ffe196" };
  return `<path d="${d}" fill="none" stroke="${palette.out}" stroke-width="3.6" stroke-linecap="round"/>` + `<path d="${d}" fill="none" stroke="${palette.mid}" stroke-width="2.1" stroke-linecap="round"/>` + `<path d="${d}" fill="none" stroke="${palette.hi}" stroke-width="0.6" stroke-opacity="0.7" stroke-linecap="round"/>`;
}
function renderBlueprint(c, bpInput, opts = {}) {
  const bp = bpInput ?? buildBlueprint(c);
  const altMode = opts.altMode !== false;
  const ents = bp.blueprint.entities;
  const hasInputs = c.inputs.length > 0;
  const hasOutputs = c.outputs.length > 0;
  let minTx = Infinity, minTy = Infinity, maxTx = -Infinity, maxTy = -Infinity;
  for (const e of ents) {
    const node = c.nodes[e.entity_number - 1];
    const hw = node?.kind === "const" || node?.kind === "entity" ? 0.5 : 1;
    minTx = Math.min(minTx, e.position.x - hw);
    maxTx = Math.max(maxTx, e.position.x + hw);
    minTy = Math.min(minTy, e.position.y - 0.5);
    maxTy = Math.max(maxTy, e.position.y + 0.5);
  }
  if (!Number.isFinite(minTx)) {
    minTx = 0;
    maxTx = 2;
    minTy = 0;
    maxTy = 1;
  }
  const padLeft = hasInputs ? 2.6 : 1.2;
  const padRight = hasOutputs ? 2.2 : 1.2;
  const padTop = 1.4;
  const padBottom = 1.3;
  const tilesW = Math.ceil(maxTx - minTx + padLeft + padRight);
  const tilesH = Math.ceil(Math.max(maxTy - minTy + padTop + padBottom, c.inputs.length * 0.9 + 2));
  const width = Math.max(TILE * 6, tilesW * TILE);
  const height = Math.max(TILE * 4, tilesH * TILE);
  const originX = (padLeft - minTx) * TILE;
  const originY = (padTop - minTy) * TILE;
  const sheetDefs = new Map;
  const iconDefs = new Map;
  let defSeq = 0;
  const sheetDefId = (file) => {
    const hit = sheetDefs.get(file);
    if (hit)
      return hit.id;
    const url = opts.assetUrl?.(file) ?? null;
    if (!url)
      return null;
    const id = `sh${++defSeq}`;
    sheetDefs.set(file, { id, url });
    return id;
  };
  const iconDefId = (sig) => {
    const k = sigKey(sig);
    const hit = iconDefs.get(k);
    if (hit)
      return hit.id;
    const url = getIconDataUrl(sig, opts.assetUrl);
    if (!url)
      return null;
    const id = `ic${++defSeq}`;
    iconDefs.set(k, { id, url });
    return id;
  };
  const pinPos = (entityId, conn, kind) => {
    const e = ents[entityId - 1];
    const node = c.nodes[entityId - 1];
    const cx = originX + e.position.x * TILE;
    const cy = originY + e.position.y * TILE;
    if (node.kind === "entity") {
      const ox = conn === 1 || conn === 3 ? -0.26 : 0.26;
      const oy = -0.24;
      return [cx + ox * TILE, cy + oy * TILE];
    }
    const meta = ENTITY_SPRITES[node.kind];
    const isOut = conn === 3 || conn === 4 || node.kind === "const";
    const ptSet = isOut ? meta.out[kind] : meta.in[kind];
    const off = conn === 1 || conn === 3 ? ptSet.red : ptSet.green;
    return [cx + off[0] * TILE, cy + off[1] * TILE];
  };
  let wireShadows = "";
  let entityShadows = "";
  let entityBodies = "";
  let entityOverlays = "";
  let wiresSvg = "";
  let ioSvg = "";
  const boxes = [];
  for (const e of ents) {
    const node = c.nodes[e.entity_number - 1];
    const cx = originX + e.position.x * TILE;
    const cy = originY + e.position.y * TILE;
    const is1x1 = node.kind === "const" || node.kind === "entity";
    const bw = (is1x1 ? 1 : 2) * TILE;
    const bh = TILE;
    const bx = cx - bw / 2;
    const by = cy - bh / 2;
    boxes.push({ id: node.id, x: bx, y: by, w: bw, h: bh });
    entityShadows += `<rect x="${bx + 1}" y="${by + 1}" width="${bw - 2}" height="${bh - 2}" rx="2" fill="rgba(0,0,0,0.18)" stroke="rgba(255,255,255,0.06)"/>`;
    let bodyInner = "";
    if (node.kind === "entity") {
      const proto = node.entity ?? "entity";
      bodyInner += `<rect x="${bx + 5}" y="${by + 5}" width="${bw - 10}" height="${bh - 10}" rx="4" fill="#3a393b" stroke="#6d6b6e" stroke-width="1.5"/>`;
      bodyInner += `<rect x="${bx + 8}" y="${by + 8}" width="${bw - 16}" height="${bh - 16}" rx="2" fill="#262527" stroke="#181718" stroke-width="1"/>`;
      bodyInner += iconBadge({ name: proto }, cx - 16, cy - 16, 32, iconDefId);
    } else {
      const meta = ENTITY_SPRITES[node.kind];
      for (const l of meta.layers) {
        if (l.shadow) {
          entityShadows += spriteSvg(l, cx, cy, sheetDefId, 0.52);
        } else {
          bodyInner += spriteSvg(l, cx, cy, sheetDefId, 1);
        }
      }
      const disp = getDisplayLayer(node);
      if (disp)
        bodyInner += spriteSvg(disp, cx, cy, sheetDefId, 1);
      if (meta.led)
        bodyInner += spriteSvg(meta.led, cx, cy, sheetDefId, 0.9);
    }
    const tip = `${node.name} (#${node.id} ${node.entity ?? node.kind})
${node.lines.join(`
`)}`;
    entityBodies += `<g data-entity-id="${node.id}" class="bus-entity"><title>${esc(tip)}</title>${bodyInner}</g>`;
    if (altMode && node.kind !== "entity") {
      const { inSig, outSigs, extraCount } = getAltSignals(node);
      if (node.kind === "const") {
        const sz = outSigs.length <= 1 ? 24 : 18;
        const gap = 2;
        const cols = outSigs.length <= 1 ? 1 : 2;
        const rows = Math.ceil(outSigs.length / cols);
        const startX = cx - (cols * sz + (cols - 1) * gap) / 2;
        const startY = cy - (rows * sz + (rows - 1) * gap) / 2 - 4;
        outSigs.forEach((s, i) => {
          entityOverlays += iconBadge(s, startX + i % cols * (sz + gap), startY + Math.floor(i / cols) * (sz + gap), sz, iconDefId);
        });
        if (extraCount > 0) {
          entityOverlays += `<rect x="${cx + 12}" y="${cy + 6}" width="20" height="12" rx="3" fill="#18191c" stroke="#ffe666" stroke-width="0.8"/><text x="${cx + 22}" y="${cy + 15}" text-anchor="middle" fill="#ffe666" font-size="8.5" font-weight="700" font-family="Consolas,monospace">+${extraCount}</text>`;
        }
      } else {
        if (inSig) {
          entityOverlays += iconBadge(inSig, cx - 44, cy - 11, 22, iconDefId);
        }
        outSigs.forEach((s, i) => {
          entityOverlays += iconBadge(s, cx + 22, cy - (outSigs.length > 1 ? 21 : 11) + i * 24, 22, iconDefId);
        });
        if (extraCount > 0) {
          entityOverlays += `<rect x="${cx + 34}" y="${cy + 16}" width="20" height="12" rx="3" fill="#18191c" stroke="#ffe666" stroke-width="0.8"/><text x="${cx + 44}" y="${cy + 25}" text-anchor="middle" fill="#ffe666" font-size="8.5" font-weight="700" font-family="Consolas,monospace">+${extraCount}</text>`;
        }
      }
    }
    const label = node.name.slice(0, 14);
    const pw = Math.max(28, label.length * 6.5 + 10);
    entityOverlays += `<rect x="${(cx - pw / 2).toFixed(1)}" y="${(by + bh + 12).toFixed(1)}" width="${pw.toFixed(1)}" height="15" rx="3" fill="rgba(18,20,24,0.84)" stroke="rgba(255,255,255,0.14)" stroke-width="0.8"/><text x="${cx.toFixed(1)}" y="${(by + bh + 22.5).toFixed(1)}" text-anchor="middle" fill="#d9dfe8" font-size="9.5" font-family="Consolas,monospace">${esc(label)}</text>`;
    if (opts.selectedId === node.id) {
      const m = 3, L = 12;
      const x1 = bx - m, y1 = by - m, x2 = bx + bw + m, y2 = by + bh + m;
      entityOverlays += `<path d="M${x1} ${y1 + L}V${y1}H${x1 + L} M${x2 - L} ${y1}H${x2}V${y1 + L} M${x1} ${y2 - L}V${y2}H${x1 + L} M${x2 - L} ${y2}H${x2}V${y2 - L}" fill="none" stroke="#ffe65c" stroke-width="2.5" stroke-linecap="square"/>`;
    }
  }
  for (const [a, connA, b, connB] of bp.blueprint.wires) {
    const [x1, y1] = pinPos(a, connA, "wire");
    const [x2, y2] = pinPos(b, connB, "wire");
    const [sx1, sy1] = pinPos(a, connA, "shadow");
    const [sx2, sy2] = pinPos(b, connB, "shadow");
    const isRed = connA === 1 || connA === 3;
    const loop = a === b ? isRed ? 1 : 2 : 0;
    const sd = wirePath(sx1, sy1, sx2, sy2, loop);
    const wd = wirePath(x1, y1, x2, y2, loop);
    wireShadows += `<path d="${sd}" fill="none" stroke="rgba(0,0,0,0.42)" stroke-width="2.8" stroke-linecap="round"/>`;
    wiresSvg += drawWire(wd, isRed ? "red" : "green");
  }
  const inCoords = new Map;
  const inSpacing = Math.min(54, (height - 96) / Math.max(1, c.inputs.length));
  const inStartY = height / 2 - (c.inputs.length - 1) * inSpacing / 2;
  c.inputs.forEach((name, i) => {
    const py = inStartY + i * inSpacing;
    const px = 22;
    const label = name.slice(0, 12);
    const pw = Math.max(54, label.length * 6.8 + 26);
    inCoords.set(name, [px + pw, py]);
    ioSvg += `<g><rect x="${px}" y="${py - 12}" width="${pw}" height="24" rx="4" fill="#232223" stroke="#6c6966" stroke-width="1.4"/><text x="${px + 8}" y="${py + 3.5}" fill="#ffe6c0" font-size="10.5" font-weight="600" font-family="Consolas,monospace">${esc(label)}</text><circle cx="${px + pw}" cy="${py}" r="4.5" fill="#d9a441" stroke="#181718" stroke-width="1.5"/></g>`;
  });
  for (const edge of c.edges) {
    if (typeof edge.from !== "string")
      continue;
    const src = inCoords.get(edge.from);
    if (!src)
      continue;
    const [tx, ty] = pinPos(edge.to, edge.color, "wire");
    const d = wirePath(src[0], src[1], tx, ty, 0);
    wiresSvg += drawWire(d, edge.color === 1 ? "red" : "green");
  }
  if (hasOutputs) {
    const outX = width - 78;
    const outY = height / 2;
    for (const o of c.outputs) {
      if (typeof o === "number") {
        const node = c.nodes[o - 1];
        const conn = node.kind === "const" || node.kind === "entity" ? 1 : 3;
        const [sx, sy] = pinPos(o, conn, "wire");
        wiresSvg += drawWire(wirePath(sx, sy, outX, outY, 0), "gold");
      } else {
        const src = inCoords.get(o);
        if (src)
          wiresSvg += drawWire(wirePath(src[0], src[1], outX, outY, 0), "gold");
      }
    }
    ioSvg += `<g><rect x="${outX}" y="${outY - 12}" width="56" height="24" rx="4" fill="#232223" stroke="#d9a441" stroke-width="1.4"/><text x="${outX + 30}" y="${outY + 3.5}" text-anchor="middle" fill="#ffe6c0" font-size="10.5" font-weight="700" font-family="Consolas,monospace">OUT</text><circle cx="${outX}" cy="${outY}" r="4.5" fill="#d9a441" stroke="#181718" stroke-width="1.5"/></g>`;
  }
  let defs = `<pattern id="lab" width="${TILE * 2}" height="${TILE * 2}" patternUnits="userSpaceOnUse">
  <rect width="${TILE * 2}" height="${TILE * 2}" fill="#2a2c30"/>
  <rect width="${TILE}" height="${TILE}" fill="#303338"/>
  <rect x="${TILE}" y="${TILE}" width="${TILE}" height="${TILE}" fill="#303338"/>
  <path d="M${TILE * 2} 0H0V${TILE * 2} M${TILE} 0V${TILE * 2} M0 ${TILE}H${TILE * 2}" fill="none" stroke="#222428" stroke-width="1"/>
</pattern>`;
  for (const [file, { id, url }] of sheetDefs) {
    const [w, h] = SHEET_DIMS[file] ?? [64, 64];
    defs += `
<image id="${id}" href="${url}" width="${w}" height="${h}"/>`;
  }
  for (const [, { id, url }] of iconDefs) {
    defs += `
<image id="${id}" href="${url}" width="128" height="64"/>`;
  }
  const wc = bp.blueprint.wires.length;
  const metaText = ` · ${ents.length} comb · ${wc} wire${wc === 1 ? "" : "s"}`;
  const hw = Math.max(140, c.name.length * 7 + metaText.length * 6 + 22);
  const header = `<g opacity="0.9"><rect x="12" y="10" width="${hw}" height="24" rx="4" fill="rgba(24,25,28,0.88)" stroke="#4c4a48"/><text x="22" y="25.5" fill="#ffe6c0" font-size="11" font-weight="700" font-family="Consolas,monospace">${esc(c.name)}<tspan fill="#9aa0a8" font-weight="400" font-size="10">${esc(metaText)}</tspan></text></g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs>${defs}</defs>
<rect width="100%" height="100%" fill="url(#lab)"/>
${wireShadows}${entityShadows}${entityBodies}${entityOverlays}${wiresSvg}${ioSvg}${header}
</svg>`;
  return { svg, width, height, boxes };
}

// src/sim.ts
var EACH = "virtual:signal-each";
var ANY = "virtual:signal-anything";
var ALL = "virtual:signal-everything";
function sk(s) {
  return `${s.type ?? "item"}:${s.name}`;
}
function addSig(dst, key, delta) {
  const v = (dst[key] ?? 0) + (delta | 0) | 0;
  if (v === 0)
    delete dst[key];
  else
    dst[key] = v;
}
function mergeInto(dst, src) {
  if (!src)
    return;
  for (const [k, v] of Object.entries(src))
    addSig(dst, k, v);
}
function pickVal(r, g, mask, key) {
  const useR = mask?.red !== false;
  const useG = mask?.green !== false;
  return (useR ? r[key] ?? 0 : 0) + (useG ? g[key] ?? 0 : 0) | 0;
}
function pickKeys(r, g, mask) {
  const out = new Set;
  const useR = mask?.red !== false;
  const useG = mask?.green !== false;
  if (useR) {
    for (const k of Object.keys(r))
      if (pickVal(r, g, mask, k) !== 0)
        out.add(k);
  }
  if (useG) {
    for (const k of Object.keys(g))
      if (pickVal(r, g, mask, k) !== 0)
        out.add(k);
  }
  return out;
}
function cmp(a, op, b) {
  switch (op) {
    case ">":
      return a > b;
    case "<":
      return a < b;
    case "=":
    case "==":
      return a === b;
    case "≠":
    case "!=":
      return a !== b;
    case "≤":
    case "<=":
      return a <= b;
    case "≥":
    case ">=":
      return a >= b;
    default:
      return false;
  }
}
function arith(a, op, b) {
  a |= 0;
  b |= 0;
  switch (op) {
    case "+":
      return a + b | 0;
    case "-":
      return a - b | 0;
    case "*":
      return Math.imul(a, b);
    case "/":
      return b === 0 ? 0 : Math.trunc(a / b) | 0;
    case "%":
      return b === 0 ? 0 : a % b | 0;
    case "^":
      return b < 0 ? 0 : Math.pow(a, b) | 0;
    case "<<":
      return a << (b & 31);
    case ">>":
      return a >> (b & 31);
    case "AND":
      return a & b;
    case "OR":
      return a | b;
    case "XOR":
      return a ^ b;
    default:
      return 0;
  }
}
function evalConst(behavior) {
  const res = {};
  const secs = behavior.sections?.sections ?? [];
  for (const sec of secs) {
    for (const f of sec.filters ?? []) {
      addSig(res, sk(f), f.count ?? 0);
    }
  }
  return res;
}
function evalArith(behavior, r, g) {
  const res = {};
  const ac = behavior.arithmetic_conditions;
  if (!ac?.output_signal || !ac.operation)
    return res;
  const fk = ac.first_signal ? sk(ac.first_signal) : null;
  const sk2 = ac.second_signal ? sk(ac.second_signal) : null;
  const ok = sk(ac.output_signal);
  if (fk === EACH || sk2 === EACH) {
    const keys = new Set;
    if (fk === EACH)
      for (const k of pickKeys(r, g, ac.first_signal_networks))
        keys.add(k);
    if (sk2 === EACH)
      for (const k of pickKeys(r, g, ac.second_signal_networks))
        keys.add(k);
    for (const k of keys) {
      const a = fk === EACH ? pickVal(r, g, ac.first_signal_networks, k) : fk ? pickVal(r, g, ac.first_signal_networks, fk) : ac.first_constant ?? 0;
      const b = sk2 === EACH ? pickVal(r, g, ac.second_signal_networks, k) : sk2 ? pickVal(r, g, ac.second_signal_networks, sk2) : ac.second_constant ?? 0;
      addSig(res, ok === EACH ? k : ok, arith(a, ac.operation, b));
    }
  } else {
    const a = fk ? pickVal(r, g, ac.first_signal_networks, fk) : ac.first_constant ?? 0;
    const b = sk2 ? pickVal(r, g, ac.second_signal_networks, sk2) : ac.second_constant ?? 0;
    addSig(res, ok, arith(a, ac.operation, b));
  }
  return res;
}
function evalDecider(behavior, r, g) {
  const res = {};
  const dc = behavior.decider_conditions;
  if (!dc)
    return res;
  const conds = dc.conditions ?? [];
  const groups = [];
  for (const c of conds) {
    if (groups.length === 0 || c.compare_type === "or")
      groups.push([c]);
    else
      groups[groups.length - 1].push(c);
  }
  const hasEach = conds.some((c) => c.first_signal && sk(c.first_signal) === EACH || c.second_signal && sk(c.second_signal) === EACH);
  let keysToRun = [undefined];
  if (hasEach) {
    const set = new Set;
    for (const c of conds) {
      if (c.first_signal && sk(c.first_signal) === EACH)
        for (const k of pickKeys(r, g, c.first_signal_networks))
          set.add(k);
      if (c.second_signal && sk(c.second_signal) === EACH)
        for (const k of pickKeys(r, g, c.second_signal_networks))
          set.add(k);
    }
    keysToRun = [...set];
  }
  let anyEmitted = false;
  for (const eachK of keysToRun) {
    let anyMatchKey;
    const evalOne = (c) => {
      const op = c.comparator ?? "<";
      const fk = c.first_signal ? sk(c.first_signal) : null;
      const rhs = c.second_signal ? sk(c.second_signal) === EACH && eachK ? pickVal(r, g, c.second_signal_networks, eachK) : pickVal(r, g, c.second_signal_networks, sk(c.second_signal)) : c.constant ?? 0;
      if (fk === EACH && eachK)
        return cmp(pickVal(r, g, c.first_signal_networks, eachK), op, rhs);
      if (fk === ALL) {
        for (const k of pickKeys(r, g, c.first_signal_networks)) {
          if (!cmp(pickVal(r, g, c.first_signal_networks, k), op, rhs))
            return false;
        }
        return true;
      }
      if (fk === ANY) {
        for (const k of pickKeys(r, g, c.first_signal_networks)) {
          if (cmp(pickVal(r, g, c.first_signal_networks, k), op, rhs)) {
            if (!anyMatchKey)
              anyMatchKey = k;
            return true;
          }
        }
        return false;
      }
      const lhs = fk ? pickVal(r, g, c.first_signal_networks, fk) : 0;
      return cmp(lhs, op, rhs);
    };
    const ok = groups.length === 0 ? true : groups.some((grp) => grp.every(evalOne));
    const outs = ok ? dc.outputs ?? [] : dc.else_outputs ?? [];
    for (const o of outs) {
      const okKey = sk(o.signal);
      let dst = okKey;
      if (okKey === ALL) {
        for (const k of pickKeys(r, g, o.networks)) {
          addSig(res, k, o.copy_count_from_input === false ? o.constant ?? 1 : pickVal(r, g, o.networks, k));
        }
        continue;
      }
      if (okKey === EACH) {
        if (!eachK)
          continue;
        dst = eachK;
      } else if (okKey === ANY) {
        if (hasEach) {
          if (!eachK || anyEmitted)
            continue;
          anyEmitted = true;
          dst = eachK;
        } else {
          if (!anyMatchKey)
            continue;
          dst = anyMatchKey;
        }
      }
      const val = o.copy_count_from_input === false ? o.constant ?? 1 : pickVal(r, g, o.networks, eachK && (okKey === EACH || hasEach) ? eachK : dst);
      addSig(res, dst, val);
    }
  }
  return res;
}
function evalSelector(behavior, r, g, tick) {
  const res = {};
  const op = behavior.operation;
  const combined = {};
  mergeInto(combined, r);
  mergeInto(combined, g);
  const entries = Object.entries(combined).sort((a, b) => a[0].localeCompare(b[0]));
  if (op === "select") {
    const desc = behavior.select_max !== false;
    entries.sort((a, b) => (desc ? b[1] - a[1] : a[1] - b[1]) || a[0].localeCompare(b[0]));
    const idxSig = behavior.index_signal;
    const idx = idxSig ? combined[sk(idxSig)] ?? 0 : behavior.index_constant ?? 0;
    const chosen = entries[idx];
    if (chosen)
      addSig(res, chosen[0], chosen[1]);
  } else if (op === "count") {
    const cs = behavior.count_signal;
    if (cs)
      addSig(res, sk(cs), entries.length);
  } else if (op === "random") {
    if (entries.length > 0) {
      const interval = Math.max(1, behavior.random_update_interval ?? 1);
      const bucket = Math.floor(tick / interval);
      const chosen = entries[bucket % entries.length];
      addSig(res, chosen[0], chosen[1]);
    }
  } else {
    mergeInto(res, combined);
  }
  return res;
}
function createSim(bp, c) {
  const out = {};
  const inRed = {};
  const inGreen = {};
  for (const e of bp.blueprint.entities) {
    out[e.entity_number] = e.name === "constant-combinator" ? evalConst(e.control_behavior) : {};
    inRed[e.entity_number] = {};
    inGreen[e.entity_number] = {};
  }
  const output = {};
  for (const o of c.outputs) {
    if (typeof o === "number")
      mergeInto(output, out[o]);
  }
  return { tick: 0, out, inRed, inGreen, output };
}
function stepSim(state, bp, c, externalInputs = {}) {
  const parent = new Map;
  const find = (x) => {
    let r = x;
    while (parent.has(r) && parent.get(r) !== r)
      r = parent.get(r);
    let cur = x;
    while (cur !== r) {
      const n = parent.get(cur);
      parent.set(cur, r);
      cur = n;
    }
    return r;
  };
  const union = (a, b) => {
    const ra = find(a), rb = find(b);
    if (ra !== rb)
      parent.set(ra, rb);
  };
  for (const e of bp.blueprint.entities) {
    for (const p of [1, 2, 3, 4]) {
      const k = `${e.entity_number}:${p}`;
      parent.set(k, k);
    }
  }
  for (const [a, ca, b, cb] of bp.blueprint.wires) {
    union(`${a}:${ca}`, `${b}:${cb}`);
  }
  const netSum = new Map;
  const addNet = (pin, sigs) => {
    if (!sigs)
      return;
    const root = find(pin);
    let m = netSum.get(root);
    if (!m) {
      m = {};
      netSum.set(root, m);
    }
    mergeInto(m, sigs);
  };
  for (const e of bp.blueprint.entities) {
    const id = e.entity_number;
    const emitted = e.name === "constant-combinator" ? evalConst(e.control_behavior) : state.out[id] ?? {};
    if (e.name === "constant-combinator") {
      addNet(`${id}:1`, emitted);
      addNet(`${id}:2`, emitted);
    } else {
      addNet(`${id}:3`, emitted);
      addNet(`${id}:4`, emitted);
    }
  }
  for (const edge of c.edges) {
    if (typeof edge.from === "string") {
      addNet(`${edge.to}:${edge.color}`, externalInputs[edge.from]);
    }
  }
  const inRed = {};
  const inGreen = {};
  const nextOut = {};
  for (const e of bp.blueprint.entities) {
    const id = e.entity_number;
    const r = { ...netSum.get(find(`${id}:1`)) ?? {} };
    const g = { ...netSum.get(find(`${id}:2`)) ?? {} };
    inRed[id] = r;
    inGreen[id] = g;
    if (e.name === "constant-combinator")
      nextOut[id] = evalConst(e.control_behavior);
    else if (e.name === "arithmetic-combinator")
      nextOut[id] = evalArith(e.control_behavior, r, g);
    else if (e.name === "decider-combinator")
      nextOut[id] = evalDecider(e.control_behavior, r, g);
    else if (e.name === "selector-combinator")
      nextOut[id] = evalSelector(e.control_behavior, r, g, state.tick);
    else
      nextOut[id] = {};
  }
  const output = {};
  for (const o of c.outputs) {
    if (typeof o === "number")
      mergeInto(output, nextOut[o]);
    else
      mergeInto(output, externalInputs[o]);
  }
  return { tick: state.tick + 1, out: nextOut, inRed, inGreen, output };
}

// index.vue
import { computed as computed2, onMounted as onMounted2, onUnmounted, ref, shallowRef as shallowRef2, watch } from "vue";

// D:/bag/repos/tools/bunhost/packages/kds/src/vue.ts
import {
  getCurrentInstance,
  getCurrentScope,
  onMounted,
  onScopeDispose
} from "vue";

// D:/bag/repos/tools/bunhost/packages/kds/src/plugins.ts
var mouseButtons = [
  { button: 0, bit: 1, name: "Left" },
  { button: 1, bit: 4, name: "Middle" },
  { button: 2, bit: 2, name: "Right" },
  { button: 3, bit: 8, name: "Back" },
  { button: 4, bit: 16, name: "Forward" }
];
function mouseBit(button) {
  return mouseButtons.find((candidate) => candidate.button === button)?.bit ?? 0;
}
function mouseName(button) {
  return mouseButtons.find((candidate) => candidate.button === button)?.name;
}

class Mouse {
  static defaultEnabled = false;
  name = "Mouse";
  kds;
  detach;
  consumedButtons = 0;
  attach(kds, options) {
    this.kds = kds;
    this.detach?.();
    const activeOptions = {
      ...options,
      passive: false
    };
    addEventListener("mousedown", this.handleMousedown, activeOptions);
    addEventListener("click", this.handleAfterClick, activeOptions);
    addEventListener("auxclick", this.handleAfterClick, activeOptions);
    addEventListener("contextmenu", this.handleContextMenu, activeOptions);
    addEventListener("blur", this.handleBlur, options);
    this.detach = () => {
      removeEventListener("mousedown", this.handleMousedown, activeOptions);
      removeEventListener("click", this.handleAfterClick, activeOptions);
      removeEventListener("auxclick", this.handleAfterClick, activeOptions);
      removeEventListener("contextmenu", this.handleContextMenu, activeOptions);
      removeEventListener("blur", this.handleBlur, options);
      this.consumedButtons = 0;
      this.detach = undefined;
    };
    return this.detach;
  }
  handleMousedown = (event) => {
    const kds = this.kds;
    const pressedName = mouseName(event.button);
    const pressedBit = mouseBit(event.button);
    if (!kds || !pressedName || !pressedBit)
      return;
    const held = event.buttons & ~pressedBit;
    if (!held)
      this.consumedButtons = 0;
    const heldNames = mouseButtons.filter((candidate) => held & candidate.bit).map((candidate) => candidate.name).join("");
    const code = heldNames ? `Mouse${heldNames}To${pressedName}` : `Mouse${pressedName}`;
    const wasPrevented = event.defaultPrevented;
    kds.emit(kds.from(event, { code }));
    if (!wasPrevented && event.defaultPrevented) {
      this.consumedButtons |= event.buttons | pressedBit;
    }
  };
  handleAfterClick = (event) => {
    const bit = mouseBit(event.button);
    if (!(this.consumedButtons & bit))
      return;
    event.preventDefault();
    event.stopImmediatePropagation();
    this.consumedButtons &= ~bit;
  };
  handleContextMenu = (event) => {
    const right = mouseBit(2);
    if (!(this.consumedButtons & right))
      return;
    event.preventDefault();
    event.stopImmediatePropagation();
    this.consumedButtons &= ~right;
  };
  handleBlur = () => {
    this.consumedButtons = 0;
  };
}

class Keydown {
  static defaultEnabled = true;
  name = "Keydown";
  kds;
  detach;
  attach(kds, options) {
    this.kds = kds;
    this.detach?.();
    addEventListener("keydown", this.handleKeydown, options);
    this.detach = () => {
      removeEventListener("keydown", this.handleKeydown, options);
      this.detach = undefined;
    };
    return this.detach;
  }
  handleKeydown = (event) => {
    this.kds?.emit(this.kds.from(event));
  };
}

class Wheel {
  static defaultEnabled = false;
  static tickPx = 100;
  static idleMs = 300;
  name = "Wheel";
  acc = 0;
  at = 0;
  kds;
  detach;
  attach(kds, options) {
    this.kds = kds;
    this.detach?.();
    const wheelOptions = {
      ...options,
      passive: false
    };
    addEventListener("wheel", this.handleWheel, wheelOptions);
    this.detach = () => {
      removeEventListener("wheel", this.handleWheel, wheelOptions);
      this.detach = undefined;
    };
    return this.detach;
  }
  handleWheel = (event) => {
    const kds = this.kds;
    if (!kds || event.deltaY === 0)
      return;
    const ticks = this.consume(event);
    const sign = Math.sign(ticks);
    for (let i = 0;i < Math.abs(ticks); i++) {
      kds.emit(kds.from(event, { code: "WheelY", y: sign }));
    }
  };
  consume(event) {
    if (event.deltaMode !== WheelEvent.DOM_DELTA_PIXEL) {
      this.acc = 0;
      this.at = event.timeStamp;
      return Math.sign(event.deltaY);
    }
    const now = event.timeStamp;
    if (now - this.at > Wheel.idleMs || this.acc !== 0 && Math.sign(event.deltaY) !== Math.sign(this.acc)) {
      this.acc = 0;
    }
    this.at = now;
    this.acc += event.deltaY;
    let ticks = 0;
    const step = Wheel.tickPx;
    while (Math.abs(this.acc) >= step) {
      const sign = Math.sign(this.acc);
      this.acc -= sign * step;
      ticks += sign;
    }
    return ticks;
  }
}
function bareEvent(event) {
  return {
    event,
    code: "Blur",
    x: 0,
    y: 0,
    n: 0,
    mods: {
      alt: false,
      ctrl: false,
      meta: false,
      shift: false,
      inInput: false,
      isComposing: false,
      repeat: false
    }
  };
}

class Keyup {
  static defaultEnabled = false;
  name = "Keyup";
  kds;
  detach;
  attach(kds, options) {
    this.kds = kds;
    this.detach?.();
    addEventListener("keyup", this.handleKeyup, options);
    addEventListener("blur", this.handleBlur, options);
    this.detach = () => {
      removeEventListener("keyup", this.handleKeyup, options);
      removeEventListener("blur", this.handleBlur, options);
      this.detach = undefined;
    };
    return this.detach;
  }
  handleKeyup = (event) => {
    this.kds?.emit(this.kds.from(event, { code: `Up:${event.code}` }));
  };
  handleBlur = (event) => {
    this.kds?.emit(bareEvent(event));
  };
}

// D:/bag/repos/tools/bunhost/packages/kds/src/kds.ts
function inInput(event) {
  return event.composedPath().some((target) => target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.matches('[role="textbox"],[role="combobox"],[role="listbox"],[role="slider"],[role="spinbutton"]')));
}
function matches(matcher, value) {
  if (matcher === undefined)
    return true;
  if (Object.is(matcher, value))
    return true;
  if (matcher === null || typeof matcher !== "object")
    return false;
  if (value === null || typeof value !== "object")
    return false;
  return Object.entries(matcher).every(([key, expected]) => matches(expected, Reflect.get(value, key)));
}
function isPlainObject(value) {
  if (value === null || typeof value !== "object")
    return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
function clone(value) {
  if (!isPlainObject(value))
    return value;
  return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, clone(child)]));
}
function withDefaults(defaults, specified) {
  const result = { ...defaults };
  for (const [key, value] of Object.entries(specified)) {
    const fallback = Reflect.get(defaults, key);
    result[key] = isPlainObject(fallback) && isPlainObject(value) ? withDefaults(fallback, value) : value;
  }
  return result;
}
function assign(target, values) {
  for (const [key, value] of Object.entries(values)) {
    const current = Reflect.get(target, key);
    if (isPlainObject(current) && isPlainObject(value))
      assign(current, value);
    else
      Reflect.set(target, key, value);
  }
}

class Kds {
  static plugins = { Keydown, Keyup, Mouse, Wheel };
  assigners = [];
  mappers = [];
  bindings = [];
  plugins = {};
  detach;
  listenerOptions;
  defaultMatcher = {
    mods: {
      alt: false,
      ctrl: false,
      meta: false,
      shift: false,
      inInput: false,
      isComposing: false,
      repeat: false
    }
  };
  proxy;
  constructor(options = {}) {
    this.proxy = new Proxy({}, {
      set: (_target, code, handler) => {
        if (typeof code !== "string" || typeof handler !== "function")
          return false;
        this.on(code, handler);
        return true;
      }
    });
    this.on({ code: "prevent", mods: undefined }, ({ event }) => event.preventDefault());
    this.on({ code: "stop", mods: undefined }, ({ event }) => event.stopImmediatePropagation());
    const plugins = options.plugins ?? Object.values(Kds.plugins).filter((plugin) => plugin.defaultEnabled);
    for (const plugin of plugins)
      this.use(plugin);
    this.addMappers([...options.mappings ?? []]);
    if (options.attach !== false)
      this.attach();
  }
  use(plugin) {
    if (typeof plugin === "string") {
      const found = Kds.plugins[plugin];
      if (!found)
        throw new Error(`Unknown kds plugin: ${plugin}`);
      plugin = found;
    }
    const instance = typeof plugin === "function" ? new plugin : plugin;
    this.plugins[instance.name]?.detach?.();
    this.plugins[instance.name] = instance;
    instance.use?.(this);
    if (this.detach) {
      const detach = instance.attach?.(this, this.listenerOptions ?? { capture: true });
      if (detach)
        instance.detach = detach;
    }
    return this;
  }
  on(codeOrMatcher, handler) {
    const binding = {
      matcher: this.normalizeMatcher(codeOrMatcher, "matcher"),
      handler
    };
    this.bindings.push(binding);
    return () => {
      const index = this.bindings.indexOf(binding);
      if (index !== -1)
        this.bindings.splice(index, 1);
    };
  }
  addAssigners(rules) {
    for (const [matcher, values] of rules) {
      this.assigners.push([this.normalizeMatcher(matcher, "matcher"), values]);
    }
  }
  addMappers(rules) {
    for (const [matcher, values] of rules) {
      this.mappers.push([
        this.normalizeMatcher(matcher, "matcher"),
        this.normalizeMatcher(values, "value")
      ]);
    }
  }
  from(event, values = {}) {
    const next = {
      event,
      code: event instanceof KeyboardEvent ? event.code : "",
      x: -0,
      y: -0,
      n: -0,
      mods: {
        alt: event.altKey,
        ctrl: event.ctrlKey,
        meta: event.metaKey,
        shift: event.shiftKey,
        inInput: inInput(event),
        isComposing: event instanceof KeyboardEvent && event.isComposing,
        repeat: event instanceof KeyboardEvent && event.repeat
      }
    };
    assign(next, values);
    return next;
  }
  emit(event) {
    this.dispatch(event, new Set, new Set([event.code]));
  }
  normalizeMatcher(value, target) {
    const normalized = typeof value === "string" ? { code: value } : value;
    return target === "matcher" ? withDefaults(this.defaultMatcher, normalized) : normalized;
  }
  dispatch(event, usedMappers, emittedCodes) {
    for (const [matcher, values] of this.assigners) {
      if (matches(matcher, event))
        assign(event, values);
    }
    for (const binding of this.bindings) {
      if (!matches(binding.matcher, event))
        continue;
      const emitted = binding.handler(event);
      for (const code of emitted ?? []) {
        if (emittedCodes.has(code))
          continue;
        const nextCodes = new Set(emittedCodes);
        nextCodes.add(code);
        const next = clone(event);
        assign(next, { code });
        this.dispatch(next, new Set(usedMappers), nextCodes);
      }
    }
    for (const rule of this.mappers) {
      if (usedMappers.has(rule))
        continue;
      const [matcher, values] = rule;
      if (!matches(matcher, event))
        continue;
      const next = clone(event);
      assign(next, values);
      const nextMappers = new Set(usedMappers);
      nextMappers.add(rule);
      this.dispatch(next, nextMappers, emittedCodes);
    }
  }
  attach(options = { capture: true }) {
    if (this.detach)
      return this.detach;
    this.listenerOptions = options;
    for (const plugin of Object.values(this.plugins)) {
      const detach = plugin.attach?.(this, options);
      if (detach)
        plugin.detach = detach;
    }
    const detach = () => {
      if (this.detach !== detach)
        return;
      for (const plugin of Object.values(this.plugins))
        plugin.detach?.();
      this.detach = undefined;
      this.listenerOptions = undefined;
    };
    this.detach = detach;
    return detach;
  }
}

// D:/bag/repos/tools/bunhost/packages/kds/src/vue.ts
function defineKds(id, options = {}) {
  const instances = new WeakMap;
  const standalone = {};
  return function useKds() {
    if (!getCurrentScope()) {
      throw new Error(`kds ${id}: call the composable in setup or an effect scope`);
    }
    const component = getCurrentInstance();
    const owner = component?.appContext.app ?? standalone;
    let shared = instances.get(owner);
    if (!shared) {
      shared = {
        kds: new Kds({
          ...typeof options === "function" ? options() : options,
          attach: false
        }),
        users: 0,
        active: 0
      };
      instances.set(owner, shared);
    }
    const state = shared;
    state.users++;
    const handlers = new Set;
    let disposed = false;
    let active = false;
    const activate = () => {
      if (disposed || active || typeof window === "undefined")
        return;
      if (state.active === 0)
        state.kds.attach();
      state.active++;
      active = true;
    };
    if (component)
      onMounted(activate);
    else
      activate();
    onScopeDispose(() => {
      disposed = true;
      for (const off of handlers)
        off();
      if (active && --state.active === 0)
        state.kds.detach?.();
      if (--state.users === 0)
        instances.delete(owner);
    });
    return {
      kds: state.kds,
      on(matcher, handler) {
        if (disposed)
          throw new Error(`kds ${id}: this scope has been disposed`);
        const remove = state.kds.on(typeof matcher === "string" ? { code: matcher } : matcher, handler);
        const off = () => {
          remove();
          handlers.delete(off);
        };
        handlers.add(off);
        return off;
      }
    };
  };
}

// index.vue
import { createVaporApp as __visleCreateApp } from "vue";
var t0 = _template("<option> ");
var t1 = _template('<p role=alert class="text-destructive border border-current p-3 rounded-md"> ');
var t2 = _template('<span class="pointer-events-none absolute -inset-1 border-2 border-[#ffe65c] rounded-[2px] shadow-[0_0_8px_rgba(255,230,92,0.5)]">');
var t3 = _template('<button type=button class="absolute bg-transparent border-0 p-0 cursor-pointer focus:outline-none"></button>');
var t4 = _template('<span class="bg-muted px-2 py-1 rounded"> <b> </b>');
var t5 = _template('<div class="text-xs font-semibold text-[#ffe6c0]"> </div>');
var t6 = _template('<span class="w-8 h-8 overflow-hidden block"><img class="h-full w-auto max-w-none" alt>');
var t7 = _template('<span class="text-[10px] font-mono font-bold text-[#ffe6c0] truncate px-0.5"> ');
var t8 = _template('<div class="relative w-10 h-10 bg-[#3a393a] border border-[#141314] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.75)] flex items-center justify-center rounded-[2px]"><!><span class="absolute bottom-0 right-0.5 text-[10px] font-mono font-bold text-white leading-none drop-shadow-[0_1px_1px_#000]"> ');
var t9 = _template('<div class="flex flex-wrap gap-1.5">');
var t10 = _template("<!-- Arithmetic combinator -->", 2);
var t11 = _template('<div class="text-xs font-semibold text-[#ffe6c0]"> Operation </div>', 2);
var t12 = _template('<span class="w-7 h-7 overflow-hidden block"><img class="h-full w-auto max-w-none" alt>');
var t13 = _template('<span class="text-[#ffe6c0] font-bold px-1 truncate"> ');
var t14 = _template('<span class="text-[#ffe6c0] font-bold"> ');
var t15 = _template('<div class="w-9 h-9 bg-[#3a393a] border border-[#141314] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.8)] flex items-center justify-center rounded-[2px]">');
var t16 = _template('<div class="flex flex-wrap items-center gap-2 font-mono text-xs"><div class="flex items-center gap-1"><span>R</span><span>G</div><div class="w-9 h-9 bg-[#3a393a] border border-[#141314] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.8)] flex items-center justify-center rounded-[2px]"></div><span class="px-2.5 py-1.5 bg-[#e39b27] text-[#1a1408] font-bold rounded-[2px] border border-[#181718] shadow-[inset_0_1px_0_#ffd07a]"> </span><div class="flex items-center gap-1"><span>R</span><span>G</div><div class="min-w-9 h-9 px-1.5 bg-[#3a393a] border border-[#141314] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.8)] flex items-center justify-center rounded-[2px]"></div><span class="text-[#a8a4a0] font-bold px-1">→</span>');
var t17 = _template("<!-- Decider combinator -->", 2);
var t18 = _template("<span> ");
var t19 = _template("<span class=w-8>");
var t20 = _template('<span class="w-5.5 h-5.5 overflow-hidden block"><img class="h-full w-auto max-w-none" alt>');
var t21 = _template('<span class="text-[10px] text-[#ffe6c0] truncate"> ');
var t22 = _template("<span>R</span>");
var t23 = _template("<span>G</span>");
var t24 = _template('<span class="w-7 h-7 bg-[#3a393a] border border-[#141314] flex items-center justify-center rounded-[2px] shrink-0">');
var t25 = _template('<span class="px-2 py-1 bg-[#1b1a1b] border border-[#3a393a] text-[#ffe6c0] rounded-[2px]"> ');
var t26 = _template('<div class="flex items-center gap-1.5 font-mono text-xs bg-[#2c2b2c] px-2 py-1 rounded-[2px] border border-[#1b1a1b]"><!><span>R</span><span>G</span><span class="w-7 h-7 bg-[#3a393a] border border-[#141314] flex items-center justify-center rounded-[2px] shrink-0"></span><span class="px-1.5 py-0.5 bg-[#464546] text-[#ffe6c0] font-bold rounded-[2px] border border-[#181718]"> </span>');
var t27 = _template('<div class="grid gap-1 max-h-56 overflow-auto pr-1"></div>');
var t28 = _template('<div class="text-xs font-semibold text-[#ffe6c0] mt-1"> </div>');
var t29 = _template('<span class="text-[10px] text-[#ffe6c0]"> ');
var t30 = _template('<div class="flex items-center gap-1.5 font-mono text-xs bg-[#2c2b2c] px-2 py-1 rounded-[2px] border border-[#1b1a1b]"><span class="w-7 h-7 bg-[#3a393a] border border-[#141314] flex items-center justify-center rounded-[2px]"></span><span class=text-[#cfccc8]> ');
var t31 = _template('<div class="flex flex-wrap gap-2"></div>');
var t32 = _template('<div class="text-xs font-semibold text-[#ffd07a] mt-1"> </div>');
var t33 = _template('<div class="flex items-center gap-1.5 font-mono text-xs bg-[#2c2b2c] px-2 py-1 rounded-[2px] border border-[#4a3a1c]"><span class="w-7 h-7 bg-[#3a393a] border border-[#141314] flex items-center justify-center rounded-[2px]"></span><span class=text-[#cfccc8]> ');
var t34 = _template('<div class="flex flex-wrap gap-2">');
var t35 = _template("<!-- Selector combinator -->", 2);
var t36 = _template('<div class="text-xs font-semibold text-[#ffe6c0]">Mode</div>', 2);
var t37 = _template('<span class="px-2 py-1 bg-[#3a393a] rounded-[2px]"> ');
var t38 = _template('<span class="px-2 py-1 bg-[#1b1a1b] border border-[#3a393a] rounded-[2px]"> ');
var t39 = _template('<div class="flex flex-wrap items-center gap-2 font-mono text-xs"><span class="px-2.5 py-1 bg-[#e39b27] text-[#1a1408] font-bold rounded-[2px]"> </span>');
var t40 = _template('<pre class="text-[11px] font-mono text-[#e2dfdb] bg-[#1b1a1b] border border-[#3a393a] rounded-[2px] p-2 overflow-x-auto whitespace-pre-wrap"> ');
var t41 = _template('<span class="px-1.5 py-0.5 bg-[#363536] rounded-[2px] text-[#f0f0f0]"> ');
var t42 = _template("<span class=text-[#666]>—", 2);
var t43 = _template('<div class="grid sm:grid-cols-3 gap-2 text-xs font-mono"><div class="bg-[#232223] border border-[#4a1c19] p-2 rounded-[2px]"><div class="text-[10px] font-bold text-[#ff7b72] mb-1"> INPUT RED </div><div class="flex flex-wrap gap-1"></div></div><div class="bg-[#232223] border border-[#194a24] p-2 rounded-[2px]"><div class="text-[10px] font-bold text-[#56d364] mb-1"> INPUT GREEN </div><div class="flex flex-wrap gap-1"></div></div><div class="bg-[#232223] border border-[#4a3a19] p-2 rounded-[2px]"><div class="text-[10px] font-bold text-[#ffd07a] mb-1"> OUTPUT </div><div class="flex flex-wrap gap-1"></div></div>');
var t44 = _template('<div class="rounded-sm bg-[#313031] text-[#e6e4e1] border-2 border-[#141314] shadow-[inset_0_1px_0_#5c5a5c,0_10px_28px_rgba(0,0,0,0.55)] p-3 grid gap-3"><div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2 min-w-0"><span class="font-bold text-[#ffe6c0] tracking-tight truncate"> </span><span class="text-xs font-mono px-1.5 py-0.5 rounded-sm bg-[#232223] border border-[#141314] text-[#d6c29f]"> </div><div class="flex-1 h-2 mx-2 opacity-25 bg-[repeating-linear-gradient(90deg,#000_0px,#000_2px,transparent_2px,transparent_5px)]"></div><button type=button aria-label="Close inspector" class="w-6 h-6 flex items-center justify-center rounded-sm bg-[#464546] hover:bg-[#5c5a5c] border border-[#181718] shadow-[inset_0_1px_0_#727072] text-[#ffe6c0] text-xs font-bold cursor-pointer"> ✕ </button></div><!-- Configuration well --><div class="bg-[#232223] border border-[#121112] shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)] p-3 grid gap-3"><!-- Constant combinator --></div><!-- Live per-combinator signal readout -->');
var t45 = _template('<label class="flex items-center gap-2 text-xs font-mono bg-muted/60 rounded px-2.5 py-1.5"><span class="text-muted-foreground font-semibold"> </span><input type=text placeholder="S: 1, iron-plate: 50" class="flex-1 min-w-0 bg-transparent outline-none text-foreground">');
var t46 = _template('<div class="grid sm:grid-cols-2 gap-2">');
var t47 = _template('<span class="w-4 h-4 overflow-hidden inline-block"><img class="h-full w-auto max-w-none" alt>');
var t48 = _template('<span class="inline-flex items-center gap-1 bg-muted px-2 py-1 rounded"><!><span> </span><b> </b>');
var t49 = _template("<span class=text-muted-foreground>(empty)", 2);
var t50 = _template('<section class="lg:col-span-3 grid gap-4 min-w-0"><!-- Blueprint canvas --><div class="bg-card rounded-xl border border-border p-4 grid gap-3"><div class="flex justify-between items-center flex-wrap gap-2"><div class="flex items-center gap-3"><h2 class=font-semibold>Blueprint</h2><span class="text-xs text-muted-foreground">Click a combinator to inspect</div><div class="flex items-center gap-2"><button> ALT </button><div class="flex bg-muted rounded-md font-mono text-xs"><button class="px-2.5 py-1 cursor-pointer"> −</button><button class="px-2 cursor-pointer"> </button><button class="px-2.5 py-1 cursor-pointer"> + </button></div></div></div><div class="overflow-auto max-h-125 rounded-lg bg-[#2a2c30] border border-[#1a1b1e]"><div class="relative mx-auto select-none"><img alt="Factorio blueprint preview" class="block w-full h-auto"><!-- Interactive combinator hitboxes with Factorio yellow selection brackets --></div></div><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex flex-wrap gap-1.5 text-xs font-mono"></div><div class="flex gap-4 text-xs font-medium"><a download=bus.svg class=hover:underline>↓ SVG</a><button class="cursor-pointer hover:underline"> ↓ PNG </button></div></div></div><!-- Factorio 2.1 Combinator Inspector Window --><!><!-- Compact Factorio 2.1 Tick Simulator --><div class="bg-card rounded-xl border border-border p-4 grid gap-3"><div class="flex items-center justify-between flex-wrap gap-2"><div class="flex items-center gap-2"><h2 class=font-semibold>Simulator</h2><span class="text-xs font-mono text-muted-foreground"> </div><div class="flex items-center gap-1.5 text-xs font-mono"><button class="px-2.5 py-1 rounded bg-muted cursor-pointer"> Reset </button><button class="px-2.5 py-1 rounded bg-muted cursor-pointer"> +1 </button><button class="px-2.5 py-1 rounded bg-muted cursor-pointer"> +10 </button><button> </button></div></div><!><div class="flex flex-wrap items-center gap-1.5 text-xs font-mono"><span class="text-muted-foreground mr-1">OUT</span></div></div><!-- Blueprint string export --><div class="bg-card rounded-xl border border-border p-4 grid gap-3 min-w-0"><div class="flex items-center justify-between"><h2 class=font-semibold>Blueprint string</h2><button class="cursor-pointer bg-amber-400 text-slate-950 font-semibold px-4 py-1.5 rounded-md"> </button></div><textarea readonly aria-label="Blueprint string" class="bg-muted text-xs rounded-lg p-3 font-mono h-20 w-full break-all"></textarea><details class=min-w-0><summary class="cursor-pointer text-muted-foreground"> Decoded JSON </summary><pre class="overflow-auto max-h-96 text-xs mt-3"> ');
var t51 = _template('<main class="min-h-screen bg-background text-foreground font-sans p-4 md:p-8"><div class="mx-auto max-w-7xl"><header class="flex items-center gap-4 mb-6"><div class="bg-amber-400 text-slate-950 rounded-lg p-2 flex"><span class="i-codicon-circuit-board text-3xl"></div><div><h1 class="text-2xl font-bold tracking-tight"> Bus <span class="text-muted-foreground font-normal">/ Circuit workshop</h1><p class="text-xs tracking-widest text-muted-foreground uppercase"> Factorio 2.1.19 · Blueprint compiler &amp; simulator </header><div class="grid lg:grid-cols-5 gap-5 items-start text-sm"><!-- Left column: Bus source --><section class="lg:col-span-2 bg-card rounded-xl border border-border p-4 grid gap-4 min-w-0"><div class="flex justify-between items-center gap-2"><h2 class=font-semibold>Source</h2><select aria-label="Load example" class="rounded-md bg-muted px-3 py-2 max-w-2/3"><option disabled selected>Load example…</option></select></div><textarea aria-label="Bus source" spellcheck=false class="resize-y w-full min-h-74 rounded-lg bg-slate-950 text-sky-100 font-mono p-4 leading-6 outline-amber-400"></textarea><div class="flex items-center justify-between"><span class="text-xs text-muted-foreground">Auto-compile · Ctrl / ⌘ + Enter</span><button class="bg-primary text-primary-foreground font-semibold px-4 py-2 rounded-md cursor-pointer"> Compile </button></div><!><details class="border-t border-border pt-3"><summary class="cursor-pointer font-semibold">Syntax guide</summary><pre class="mt-3 whitespace-pre-wrap text-xs leading-6">let a = { red: 255, T: -1 }\nlet b = { *: a.* * 2 }\nlet c = if { b.T != 0 } { X: 1 }\nreturn b + c</pre><p class="mt-2 text-muted-foreground"> Braces cost one tick. + merges wires outside braces. Use $key for signal parameters, * for each, &amp;&amp; and || for logic. Last circuit is the entry point. </section><!-- Right column: Blueprint preview, Factorio inspector, Simulator, Export -->', 1);
var __vislePage = /* @__PURE__ */ _defineVaporComponent({
  __name: "index",
  setup(__props) {
    const factorio = setupClient?.({ exportName: "factorio", meta: null, mountBase: __visleMountBase, get ws() {
      return getPageWs(__visleMountBase);
    } });
    const dataUrlCache = new Map;
    async function loadAsset(rel) {
      if (dataUrlCache.has(rel))
        return dataUrlCache.get(rel);
      const res = await fetch(factorio.url(rel));
      if (!res.ok) {
        dataUrlCache.set(rel, null);
        return null;
      }
      const buf = new Uint8Array(await res.arrayBuffer());
      let bin = "";
      for (let i = 0;i < buf.length; i += 32768)
        bin += String.fromCharCode(...buf.subarray(i, i + 32768));
      const url = "data:image/png;base64," + btoa(bin);
      dataUrlCache.set(rel, url);
      return url;
    }
    function extractSignals(obj, out) {
      if (!obj || typeof obj !== "object")
        return;
      const rec = obj;
      if (typeof rec.name === "string" && (("type" in rec) || Object.keys(rec).every((k) => ["name", "count", "index", "comparator", "quality"].includes(k)))) {
        out.push({
          type: typeof rec.type === "string" ? rec.type : undefined,
          name: rec.name
        });
      }
      for (const v of Object.values(rec))
        extractSignals(v, out);
    }
    async function compileBus(src, showAlt) {
      try {
        const c = compile(src);
        const bp = buildBlueprint(c);
        const sigs = [];
        for (const n of c.nodes)
          extractSignals(n.behavior, sigs);
        const missing = new Set;
        const probe = (rel) => {
          if (!dataUrlCache.has(rel))
            missing.add(rel);
          return dataUrlCache.get(rel) ?? null;
        };
        let rendered = renderBlueprint(c, bp, {
          altMode: showAlt,
          assetUrl: probe
        });
        for (const s of sigs) {
          const f = ICON_MANIFEST[`${s.type ?? "item"}:${s.name}`];
          if (f && !dataUrlCache.has("icons/" + f))
            missing.add("icons/" + f);
        }
        const [code] = await Promise.all([
          encodeBlueprint(bp),
          ...[...missing].map(loadAsset)
        ]);
        const assetUrl = (rel) => dataUrlCache.get(rel) ?? null;
        if (missing.size)
          rendered = renderBlueprint(c, bp, { altMode: showAlt, assetUrl });
        const stats = {
          const: 0,
          arith: 0,
          decider: 0,
          selector: 0,
          entity: 0,
          wires: bp.blueprint.wires.length
        };
        for (const n of c.nodes)
          stats[n.kind]++;
        return {
          error: "",
          data: {
            stats,
            svg: rendered.svg,
            width: rendered.width,
            height: rendered.height,
            boxes: rendered.boxes,
            code,
            json: JSON.stringify(bp, null, 2),
            compiled: c,
            bp,
            icons: collectIconDataUrls(sigs, assetUrl)
          }
        };
      } catch (e) {
        return { error: e instanceof Error ? e.message : String(e), data: null };
      }
    }
    const source = ref(examples[0].source);
    const altMode = ref(true);
    const result = shallowRef2({ error: "", data: null });
    const data = computed2(() => result.value.data);
    const zoom = ref(100);
    const copied = ref(false);
    const selectedId = ref(null);
    const hoveredId = ref(null);
    const simState = shallowRef2(null);
    const simInputs = ref({});
    const running = ref(false);
    let simTimer = null;
    function stopSim() {
      running.value = false;
      if (simTimer !== null) {
        clearInterval(simTimer);
        simTimer = null;
      }
    }
    onUnmounted(stopSim);
    function resetSim() {
      stopSim();
      simState.value = data.value ? createSim(data.value.bp, data.value.compiled) : null;
    }
    function parseSignalText(text) {
      const out = {};
      for (const raw of text.split(",")) {
        const part = raw.trim();
        if (!part)
          continue;
        const idx = part.indexOf(":");
        const eq = part.indexOf("=");
        const sep = idx >= 0 ? idx : eq;
        if (sep < 0)
          continue;
        const name = part.slice(0, sep).trim();
        const val = Number(part.slice(sep + 1).trim());
        if (!name || !Number.isFinite(val))
          continue;
        const s = signal(name);
        const k = `${s.type ?? "item"}:${s.name}`;
        const v = (out[k] ?? 0) + (val | 0) | 0;
        if (v === 0)
          delete out[k];
        else
          out[k] = v;
      }
      return out;
    }
    function currentExternalInputs() {
      const out = {};
      for (const name of data.value?.compiled.inputs ?? []) {
        out[name] = parseSignalText(simInputs.value[name] ?? "");
      }
      return out;
    }
    function step(count = 1) {
      if (!data.value)
        return;
      let s = simState.value ?? createSim(data.value.bp, data.value.compiled);
      const ext = currentExternalInputs();
      for (let i = 0;i < count; i++) {
        s = stepSim(s, data.value.bp, data.value.compiled, ext);
      }
      simState.value = s;
    }
    function toggleRun() {
      if (running.value) {
        stopSim();
        return;
      }
      running.value = true;
      simTimer = setInterval(() => step(1), 100);
    }
    const svgDataUrl = computed2(() => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(data.value?.svg ?? ""));
    const selectedNode = computed2(() => {
      if (!data.value || selectedId.value === null)
        return null;
      return data.value.compiled.nodes.find((n) => n.id === selectedId.value) ?? null;
    });
    const selectedTitle = computed2(() => {
      const n = selectedNode.value;
      if (!n)
        return "";
      return {
        const: "Constant combinator",
        arith: "Arithmetic combinator",
        decider: "Decider combinator",
        selector: "Selector combinator",
        entity: n.entity ?? "Entity"
      }[n.kind];
    });
    const constFilters = computed2(() => {
      const n = selectedNode.value;
      if (!n || n.kind !== "const")
        return [];
      const secs = n.behavior.sections?.sections;
      return secs?.[0]?.filters ?? [];
    });
    const arithCond = computed2(() => {
      const n = selectedNode.value;
      if (!n || n.kind !== "arith")
        return null;
      return n.behavior.arithmetic_conditions ?? null;
    });
    const deciderConds = computed2(() => {
      const n = selectedNode.value;
      if (!n || n.kind !== "decider")
        return [];
      const dc = n.behavior.decider_conditions;
      return dc?.conditions ?? [];
    });
    const deciderOuts = computed2(() => {
      const n = selectedNode.value;
      if (!n || n.kind !== "decider")
        return [];
      const dc = n.behavior.decider_conditions;
      return dc?.outputs ?? [];
    });
    const deciderElseOuts = computed2(() => {
      const n = selectedNode.value;
      if (!n || n.kind !== "decider")
        return [];
      const dc = n.behavior.decider_conditions;
      return dc?.else_outputs ?? [];
    });
    const selectorInfo = computed2(() => {
      const n = selectedNode.value;
      if (!n || n.kind !== "selector")
        return null;
      return n.behavior;
    });
    function sigKey(s) {
      return `${s.type ?? "item"}:${s.name}`;
    }
    function sigFromKey(k) {
      const i = k.indexOf(":");
      if (i < 0)
        return { name: k };
      const t = k.slice(0, i);
      return t === "item" ? { name: k.slice(i + 1) } : { type: t, name: k.slice(i + 1) };
    }
    function sigShort(s) {
      if (s.name === "signal-each")
        return "*";
      if (s.name === "signal-anything")
        return "any";
      if (s.name === "signal-everything")
        return "all";
      return s.name.replace(/^signal-/, "");
    }
    function iconFor(s) {
      return data.value?.icons[sigKey(s)];
    }
    function fmtCount(n) {
      const abs = Math.abs(n);
      if (abs >= 1e9)
        return (n / 1e9).toFixed(1).replace(/\.0$/, "") + "G";
      if (abs >= 1e6)
        return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
      if (abs >= 1e4)
        return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
      return String(n);
    }
    function sortedEntries(m) {
      if (!m)
        return [];
      return Object.entries(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    }
    let revision = 0;
    async function run() {
      const id = ++revision;
      const value = await compileBus(source.value, altMode.value);
      if (id === revision) {
        result.value = value;
        if (value.data) {
          if (selectedId.value !== null && !value.data.compiled.nodes.some((n) => n.id === selectedId.value)) {
            selectedId.value = null;
          }
          resetSim();
        } else {
          selectedId.value = null;
          stopSim();
          simState.value = null;
        }
      }
    }
    watch(source, (_, __, cleanup) => {
      revision++;
      copied.value = false;
      const timer = setTimeout(run, 260);
      cleanup(() => clearTimeout(timer));
    });
    watch(altMode, () => {
      run();
    });
    onMounted2(() => {
      run();
    });
    const { on } = defineKds("bus")();
    for (const mods of [{ ctrl: true }, { meta: true }])
      on({ code: "Enter", mods: { ...mods, inInput: undefined } }, () => {
        run();
      });
    async function copy() {
      if (!data.value)
        return;
      await navigator.clipboard.writeText(data.value.code);
      copied.value = true;
      setTimeout(() => copied.value = false, 1600);
    }
    async function png() {
      const img = new Image;
      img.src = svgDataUrl.value;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth * 2;
      canvas.height = img.naturalHeight * 2;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const a = document.createElement("a");
      a.download = "bus.png";
      a.href = canvas.toDataURL();
      a.click();
    }
    function choose(event) {
      const el = event.target;
      source.value = examples[el.selectedIndex - 1].source;
      el.selectedIndex = 0;
      selectedId.value = null;
      simInputs.value = {};
      zoom.value = 100;
    }
    function updateSimInput(name, event) {
      simInputs.value = {
        ...simInputs.value,
        [name]: event.target.value
      };
    }
    const n226 = t51();
    const n225 = _next(_child(_child(n226)));
    const n10 = _next(_child(n225));
    let p0 = _child(n10);
    const n3 = _next(_child(p0));
    const n4 = _next(p0);
    let p1 = _next(n4);
    const n5 = _next(_child(p1));
    const n9 = _next(p1);
    _setInsertionState(n3, 1);
    const n0 = _createFor(() => _unref(examples), (_for_item0) => {
      const n2 = t0();
      const x2 = _txt(n2);
      _setText(x2, _toDisplayString(_for_item0.value.name));
      return n2;
    }, (e) => e.name, 8);
    _on(n3, "change", choose);
    _on(n5, "click", run);
    _setInsertionState(n10, n9);
    const n6 = _createIf(() => result.value.error, () => {
      const n8 = t1();
      const x8 = _txt(n8);
      _renderEffect(() => _setText(x8, _toDisplayString(result.value.error)));
      return n8;
    });
    _setInsertionState(n225, 3);
    const n11 = _createIf(() => data.value, () => {
      const n224 = t50();
      let p2 = _child(_next(_child(n224)));
      const n13 = _child(_next(_child(p2)));
      const n14 = _child(_next(n13));
      const n15 = _next(n14);
      const n16 = _next(n15);
      const n24 = _child(p2 = _next(p2));
      const n17 = _child(n24);
      const n30 = _child(p2 = _next(p2));
      const n31 = _child(_next(n30));
      const n32 = _next(n31);
      const n223 = _nthChild(n224, 3);
      const n219 = _nthChild(n224, 5);
      let p7 = _child(n219);
      let p8 = _child(p7);
      const n191 = _next(_child(p8));
      const n192 = _child(p8 = _next(p8));
      const n193 = _next(n192);
      const n194 = _next(n193);
      const n195 = _next(n194);
      const n218 = _next(p7);
      const n217 = _next(n218);
      let p9 = _child(_nthChild(n224, 7));
      const n220 = _next(_child(p9));
      const n221 = _next(p9);
      const n222 = _next(_child(_next(n221)));
      _on(n13, "click", () => altMode.value = !altMode.value);
      _on(n14, "click", () => zoom.value = Math.max(50, zoom.value - 25));
      const x15 = _txt(n15);
      _on(n15, "click", () => zoom.value = 100);
      _on(n16, "click", () => zoom.value = Math.min(300, zoom.value + 25));
      _renderEffect(() => {
        const _zoom = zoom.value;
        _setClass(n13, [
          "px-2.5 py-1 rounded-md text-xs font-mono cursor-pointer border",
          altMode.value ? "bg-amber-400/20 border-amber-400 text-amber-300" : "bg-muted border-transparent text-muted-foreground"
        ]);
        _setText(x15, _toDisplayString(_zoom) + "%");
        _setStyle(n24, { width: _zoom + "%" });
        _setProp(n17, "src", svgDataUrl.value);
      });
      _setInsertionState(n24, 2);
      const n18 = _createFor(() => data.value.boxes, (_for_item0) => {
        const n23 = t3();
        _renderEffect(() => {
          const _box = _for_item0.value;
          const _data = data.value;
          const _data_width = _data.width;
          const _data_height = _data.height;
          _setStyle(n23, {
            left: _box.x / _data_width * 100 + "%",
            top: _box.y / _data_height * 100 + "%",
            width: _box.w / _data_width * 100 + "%",
            height: _box.h / _data_height * 100 + "%"
          });
        });
        _setInsertionState(n23);
        const n20 = _createIf(() => selectedId.value === _for_item0.value.id || hoveredId.value === _for_item0.value.id, () => {
          const n22 = t2();
          return n22;
        });
        _on(n23, "click", () => selectedId.value = selectedId.value === _for_item0.value.id ? null : _for_item0.value.id);
        _on(n23, "mouseenter", () => hoveredId.value = _for_item0.value.id);
        _on(n23, "mouseleave", () => hoveredId.value = hoveredId.value === _for_item0.value.id ? null : hoveredId.value);
        _setAttr(n23, "aria-label", "Inspect combinator " + _for_item0.value.id);
        return n23;
      }, (box) => box.id, 8);
      _setInsertionState(n30);
      const n25 = _createFor(() => data.value.stats, (_for_item0, _for_key0) => {
        const n29 = t4();
        const n27 = _child(n29, true);
        const n28 = _next(n27);
        const x28 = _txt(n28);
        _renderEffect(() => {
          _setText(n27, _toDisplayString(_for_key0.value) + " ");
          _setText(x28, _toDisplayString(_for_item0.value));
        });
        return n29;
      }, (n, k) => k, 9);
      _on(n32, "click", png);
      _renderEffect(() => _setProp(n31, "href", svgDataUrl.value));
      _setInsertionState(n224, n223);
      const n33 = _createIf(() => selectedNode.value, () => {
        const n190 = t44();
        let p3 = _child(n190);
        const n35 = _child(_child(p3));
        const n36 = _next(n35);
        const n37 = _nthChild(p3, 2);
        const n165 = _nthChild(n190, 2);
        const x35 = _txt(n35);
        const x36 = _txt(n36);
        _on(n37, "click", () => selectedId.value = null);
        _renderEffect(() => {
          const _selectedNode = selectedNode.value;
          _setText(x35, _toDisplayString(selectedTitle.value));
          _setText(x36, _toDisplayString(_selectedNode.name) + " #" + _toDisplayString(_selectedNode.id));
        });
        _setInsertionState(n165, 1);
        const n38 = _createIf(() => selectedNode.value.kind === "const", () => {
          const n40 = t5();
          const n52 = t9();
          const x40 = _txt(n40);
          _renderEffect(() => _setText(x40, " Output signals (" + _toDisplayString(constFilters.value.length) + ") "));
          _setInsertionState(n52);
          const n41 = _createFor(() => constFilters.value, (_for_item0, _for_key0) => {
            const n51 = t8();
            const n50 = _child(n51);
            const n49 = _next(n50);
            _renderEffect(() => {
              const _f = _for_item0.value;
              _setProp(n51, "title", _f.name + " = " + _f.count);
            });
            _setInsertionState(n51, n50);
            const n43 = _createIf(() => iconFor(_for_item0.value), () => {
              const n46 = t6();
              const n45 = _child(n46);
              _renderEffect(() => _setProp(n45, "src", iconFor(_for_item0.value)));
              return n46;
            }, () => {
              const n48 = t7();
              const x48 = _txt(n48);
              _renderEffect(() => _setText(x48, _toDisplayString(sigShort(_for_item0.value))));
              return n48;
            }, 773);
            const x49 = _txt(n49);
            _renderEffect(() => _setText(x49, _toDisplayString(fmtCount(_for_item0.value.count ?? 0))));
            return n51;
          }, (f, i) => i, 9);
          return [n40, n52];
        }, () => _createIf(() => selectedNode.value.kind === "arith" && arithCond.value, () => {
          const n54 = t10();
          const n55 = t11();
          const n84 = t16();
          let p4 = _child(n84);
          const n56 = _child(p4);
          const n57 = _next(n56);
          const n64 = _next(p4);
          const n65 = _next(n64);
          let p5 = _next(n65);
          const n66 = _child(p5);
          const n67 = _next(n66);
          const n74 = _next(p5);
          _renderEffect(() => {
            const _arithCond_first_signal_networks = arithCond.value.first_signal_networks;
            _setClass(n56, [
              "w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-[2px] border border-[#111]",
              _arithCond_first_signal_networks?.red !== false ? "bg-[#c9342b] text-white" : "bg-[#2c2b2c] text-[#666]"
            ]);
            _setClass(n57, [
              "w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-[2px] border border-[#111]",
              _arithCond_first_signal_networks?.green !== false ? "bg-[#27a844] text-white" : "bg-[#2c2b2c] text-[#666]"
            ]);
          });
          _setInsertionState(n64);
          const n58 = _createIf(() => arithCond.value.first_signal && iconFor(arithCond.value.first_signal), () => {
            const n61 = t12();
            const n60 = _child(n61);
            _renderEffect(() => _setProp(n60, "src", iconFor(arithCond.value.first_signal)));
            return n61;
          }, () => {
            const n63 = t13();
            const x63 = _txt(n63);
            _renderEffect(() => {
              const _arithCond = arithCond.value;
              _setText(x63, _toDisplayString(_arithCond.first_signal ? sigShort(_arithCond.first_signal) : _arithCond.first_constant ?? 0));
            });
            return n63;
          }, 1541);
          const x65 = _txt(n65);
          _renderEffect(() => {
            const _arithCond = arithCond.value;
            const _arithCond_second_signal_networks = _arithCond.second_signal_networks;
            _setText(x65, _toDisplayString(_arithCond.operation));
            _setClass(n66, [
              "w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-[2px] border border-[#111]",
              _arithCond_second_signal_networks?.red !== false ? "bg-[#c9342b] text-white" : "bg-[#2c2b2c] text-[#666]"
            ]);
            _setClass(n67, [
              "w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-[2px] border border-[#111]",
              _arithCond_second_signal_networks?.green !== false ? "bg-[#27a844] text-white" : "bg-[#2c2b2c] text-[#666]"
            ]);
          });
          _setInsertionState(n74);
          const n68 = _createIf(() => arithCond.value.second_signal && iconFor(arithCond.value.second_signal), () => {
            const n71 = t12();
            const n70 = _child(n71);
            _renderEffect(() => _setProp(n70, "src", iconFor(arithCond.value.second_signal)));
            return n71;
          }, () => {
            const n73 = t14();
            const x73 = _txt(n73);
            _renderEffect(() => {
              const _arithCond = arithCond.value;
              _setText(x73, _toDisplayString(_arithCond.second_signal ? sigShort(_arithCond.second_signal) : _arithCond.second_constant ?? 0));
            });
            return n73;
          }, 1797);
          _setInsertionState(n84, 6);
          const n75 = _createIf(() => arithCond.value.output_signal, () => {
            const n83 = t15();
            _setInsertionState(n83);
            const n77 = _createIf(() => iconFor(arithCond.value.output_signal), () => {
              const n80 = t12();
              const n79 = _child(n80);
              _renderEffect(() => _setProp(n79, "src", iconFor(arithCond.value.output_signal)));
              return n80;
            }, () => {
              const n82 = t14();
              const x82 = _txt(n82);
              _renderEffect(() => _setText(x82, _toDisplayString(sigShort(arithCond.value.output_signal))));
              return n82;
            }, 2053);
            return n83;
          });
          return [n54, n55, n84];
        }, () => _createIf(() => selectedNode.value.kind === "decider", () => {
          const n86 = t17();
          const n87 = t5();
          const n120 = t27();
          const x87 = _txt(n87);
          _renderEffect(() => _setText(x87, " Conditions (" + _toDisplayString(deciderConds.value.length) + ") "));
          _setInsertionState(n120);
          const n88 = _createFor(() => deciderConds.value, (_for_item0, _for_key0) => {
            const n119 = t26();
            const n118 = _child(n119);
            const n95 = _next(n118);
            const n96 = _next(n95);
            const n103 = _next(n96);
            const n104 = _next(n103);
            _setInsertionState(n119, n118);
            const n90 = _createIf(() => _for_key0.value > 0, () => {
              const n92 = t18();
              const x92 = _txt(n92);
              _renderEffect(() => {
                const _cond_compare_type = _for_item0.value.compare_type;
                _setClass(n92, [
                  "w-8 text-center text-[10px] font-bold py-0.5 rounded-[2px] border border-[#111]",
                  _cond_compare_type === "or" ? "bg-[#e39b27] text-[#1a1408]" : "bg-[#464546] text-[#ffe6c0]"
                ]);
                _setText(x92, _toDisplayString(_cond_compare_type === "or" ? "OR" : "AND"));
              });
              return n92;
            }, () => {
              const n94 = t19();
              return n94;
            }, 2821);
            _renderEffect(() => {
              const _cond = _for_item0.value;
              const _cond_first_signal_networks = _cond.first_signal_networks;
              _setClass(n95, [
                "w-3.5 h-3.5 text-[9px] font-bold flex items-center justify-center rounded-[1px]",
                _cond_first_signal_networks?.red !== false ? "bg-[#c9342b] text-white" : "bg-[#1f1e1f] text-[#555]"
              ]);
              _setClass(n96, [
                "w-3.5 h-3.5 text-[9px] font-bold flex items-center justify-center rounded-[1px]",
                _cond_first_signal_networks?.green !== false ? "bg-[#27a844] text-white" : "bg-[#1f1e1f] text-[#555]"
              ]);
              _setProp(n103, "title", _cond.first_signal?.name);
            });
            _setInsertionState(n103);
            const n97 = _createIf(() => _for_item0.value.first_signal && iconFor(_for_item0.value.first_signal), () => {
              const n100 = t20();
              const n99 = _child(n100);
              _renderEffect(() => _setProp(n99, "src", iconFor(_for_item0.value.first_signal)));
              return n100;
            }, () => {
              const n102 = t21();
              const x102 = _txt(n102);
              _renderEffect(() => {
                const _cond = _for_item0.value;
                _setText(x102, _toDisplayString(_cond.first_signal ? sigShort(_cond.first_signal) : "?"));
              });
              return n102;
            }, 3077);
            const x104 = _txt(n104);
            _renderEffect(() => _setText(x104, _toDisplayString(_for_item0.value.comparator ?? "<")));
            _setInsertionState(n119, 5);
            const n105 = _createIf(() => _for_item0.value.second_signal, () => {
              const n107 = t22();
              const n108 = t23();
              const n115 = t24();
              _renderEffect(() => {
                const _cond = _for_item0.value;
                const _cond_second_signal_networks = _cond.second_signal_networks;
                _setClass(n107, [
                  "w-3.5 h-3.5 text-[9px] font-bold flex items-center justify-center rounded-[1px]",
                  _cond_second_signal_networks?.red !== false ? "bg-[#c9342b] text-white" : "bg-[#1f1e1f] text-[#555]"
                ]);
                _setClass(n108, [
                  "w-3.5 h-3.5 text-[9px] font-bold flex items-center justify-center rounded-[1px]",
                  _cond_second_signal_networks?.green !== false ? "bg-[#27a844] text-white" : "bg-[#1f1e1f] text-[#555]"
                ]);
                _setProp(n115, "title", _cond.second_signal.name);
              });
              _setInsertionState(n115);
              const n109 = _createIf(() => iconFor(_for_item0.value.second_signal), () => {
                const n112 = t20();
                const n111 = _child(n112);
                _renderEffect(() => _setProp(n111, "src", iconFor(_for_item0.value.second_signal)));
                return n112;
              }, () => {
                const n114 = t21();
                const x114 = _txt(n114);
                _renderEffect(() => _setText(x114, _toDisplayString(sigShort(_for_item0.value.second_signal))));
                return n114;
              }, 3333);
              return [n107, n108, n115];
            }, () => {
              const n117 = t25();
              const x117 = _txt(n117);
              _renderEffect(() => _setText(x117, _toDisplayString(_for_item0.value.constant ?? 0)));
              return n117;
            }, 3590);
            return n119;
          }, (cond, i) => i, 9);
          const n121 = t28();
          const n133 = t31();
          const x121 = _txt(n121);
          _renderEffect(() => _setText(x121, " Output (" + _toDisplayString(deciderOuts.value.length) + ") "));
          _setInsertionState(n133);
          const n122 = _createFor(() => deciderOuts.value, (_for_item0, _for_key0) => {
            const n132 = t30();
            const n130 = _child(n132);
            const n131 = _next(n130);
            _renderEffect(() => _setProp(n130, "title", _for_item0.value.signal.name));
            _setInsertionState(n130);
            const n124 = _createIf(() => iconFor(_for_item0.value.signal), () => {
              const n127 = t20();
              const n126 = _child(n127);
              _renderEffect(() => _setProp(n126, "src", iconFor(_for_item0.value.signal)));
              return n127;
            }, () => {
              const n129 = t29();
              const x129 = _txt(n129);
              _renderEffect(() => _setText(x129, _toDisplayString(sigShort(_for_item0.value.signal))));
              return n129;
            }, 3845);
            const x131 = _txt(n131);
            _renderEffect(() => {
              const _o = _for_item0.value;
              _setText(x131, _toDisplayString(_o.copy_count_from_input === false ? `= ${_o.constant ?? 1}` : "Input count"));
            });
            return n132;
          }, (o, i) => i, 9);
          const n134 = _createIf(() => deciderElseOuts.value.length > 0, () => {
            const n136 = t32();
            const n148 = t34();
            const x136 = _txt(n136);
            _renderEffect(() => _setText(x136, " Else output · 2.1 (" + _toDisplayString(deciderElseOuts.value.length) + ") "));
            _setInsertionState(n148);
            const n137 = _createFor(() => deciderElseOuts.value, (_for_item0, _for_key0) => {
              const n147 = t33();
              const n145 = _child(n147);
              const n146 = _next(n145);
              _renderEffect(() => _setProp(n145, "title", _for_item0.value.signal.name));
              _setInsertionState(n145);
              const n139 = _createIf(() => iconFor(_for_item0.value.signal), () => {
                const n142 = t20();
                const n141 = _child(n142);
                _renderEffect(() => _setProp(n141, "src", iconFor(_for_item0.value.signal)));
                return n142;
              }, () => {
                const n144 = t29();
                const x144 = _txt(n144);
                _renderEffect(() => _setText(x144, _toDisplayString(sigShort(_for_item0.value.signal))));
                return n144;
              }, 4101);
              const x146 = _txt(n146);
              _renderEffect(() => {
                const _o = _for_item0.value;
                _setText(x146, _toDisplayString(_o.copy_count_from_input === false ? `= ${_o.constant ?? 1}` : "Input count"));
              });
              return n147;
            }, (o, i) => i, 9);
            return [n136, n148];
          }, null, 2);
          return [n86, n87, n120, n121, n133, n134];
        }, () => _createIf(() => selectedNode.value.kind === "selector" && selectorInfo.value, () => {
          const n150 = t35();
          const n151 = t36();
          const n162 = t39();
          const n152 = _child(n162);
          const x152 = _txt(n152);
          _renderEffect(() => _setText(x152, _toDisplayString(selectorInfo.value.operation)));
          _setInsertionState(n162, 1);
          const n153 = _createIf(() => selectorInfo.value.operation === "select", () => {
            const n155 = t37();
            const x155 = _txt(n155);
            _renderEffect(() => _setText(x155, _toDisplayString(selectorInfo.value.select_max === false ? "Ascending" : "Descending")));
            return n155;
          });
          _setInsertionState(n162, 2);
          const n156 = _createIf(() => selectorInfo.value.index_constant !== undefined, () => {
            const n158 = t38();
            const x158 = _txt(n158);
            _renderEffect(() => _setText(x158, "index: " + _toDisplayString(selectorInfo.value.index_constant)));
            return n158;
          });
          _setInsertionState(n162, 3);
          const n159 = _createIf(() => selectorInfo.value.random_update_interval !== undefined, () => {
            const n161 = t38();
            const x161 = _txt(n161);
            _renderEffect(() => _setText(x161, "every " + _toDisplayString(selectorInfo.value.random_update_interval) + "t"));
            return n161;
          });
          return [n150, n151, n162];
        }, () => _createIf(() => selectedNode.value.kind === "entity", () => {
          const n164 = t40();
          const x164 = _txt(n164);
          _renderEffect(() => {
            const _selectedNode = selectedNode.value;
            _setText(x164, _toDisplayString(JSON.stringify({
              entity: _selectedNode.entity,
              ..._selectedNode.props ?? {},
              behavior: _selectedNode.behavior
            }, null, 2)));
          });
          return n164;
        }), 4622), 2574), 1294), 1038);
        _setInsertionState(n190, 4);
        const n166 = _createIf(() => simState.value, () => {
          const n189 = t43();
          let p6 = _child(n189);
          const n174 = _next(_child(p6));
          const n181 = _next(_child(p6 = _next(p6)));
          const n188 = _next(_child(p6 = _next(p6)));
          _setInsertionState(n174);
          const n168 = _createFor(() => sortedEntries(simState.value.inRed[selectedNode.value.id]), (_for_item0) => {
            const n170 = t41();
            const x170 = _txt(n170);
            _renderEffect(() => _setText(x170, _toDisplayString(sigShort(sigFromKey(_for_item0.value[0]))) + "=" + _toDisplayString(fmtCount(_for_item0.value[1]))));
            return n170;
          }, ([k, v]) => k, 8);
          _setInsertionState(n174, 1);
          const n171 = _createIf(() => sortedEntries(simState.value.inRed[selectedNode.value.id]).length === 0, () => {
            const n173 = t42();
            return n173;
          });
          _setInsertionState(n181);
          const n175 = _createFor(() => sortedEntries(simState.value.inGreen[selectedNode.value.id]), (_for_item0) => {
            const n177 = t41();
            const x177 = _txt(n177);
            _renderEffect(() => _setText(x177, _toDisplayString(sigShort(sigFromKey(_for_item0.value[0]))) + "=" + _toDisplayString(fmtCount(_for_item0.value[1]))));
            return n177;
          }, ([k, v]) => k, 8);
          _setInsertionState(n181, 1);
          const n178 = _createIf(() => sortedEntries(simState.value.inGreen[selectedNode.value.id]).length === 0, () => {
            const n180 = t42();
            return n180;
          });
          _setInsertionState(n188);
          const n182 = _createFor(() => sortedEntries(simState.value.out[selectedNode.value.id]), (_for_item0) => {
            const n184 = t41();
            const x184 = _txt(n184);
            _renderEffect(() => _setText(x184, _toDisplayString(sigShort(sigFromKey(_for_item0.value[0]))) + "=" + _toDisplayString(fmtCount(_for_item0.value[1]))));
            return n184;
          }, ([k, v]) => k, 8);
          _setInsertionState(n188, 1);
          const n185 = _createIf(() => sortedEntries(simState.value.out[selectedNode.value.id]).length === 0, () => {
            const n187 = t42();
            return n187;
          });
          return n189;
        });
        return n190;
      });
      const x191 = _txt(n191);
      _on(n192, "click", resetSim);
      _on(n193, "click", () => step(1));
      _on(n194, "click", () => step(10));
      const x195 = _txt(n195);
      _on(n195, "click", toggleRun);
      _renderEffect(() => {
        const _running = running.value;
        _setText(x191, "tick " + _toDisplayString(simState.value?.tick ?? 0));
        _setClass(n195, [
          "px-3 py-1 rounded font-semibold cursor-pointer",
          _running ? "bg-destructive text-destructive-foreground" : "bg-amber-400 text-slate-950"
        ]);
        _setText(x195, _toDisplayString(_running ? "Pause" : "Run"));
      });
      _setInsertionState(n219, n218);
      const n196 = _createIf(() => data.value.compiled.inputs.length > 0, () => {
        const n203 = t46();
        _setInsertionState(n203);
        const n198 = _createFor(() => data.value.compiled.inputs, (_for_item0) => {
          const n202 = t45();
          const n200 = _child(n202);
          const n201 = _next(n200);
          const x200 = _txt(n200);
          _on(n201, "input", ($event) => updateSimInput(_for_item0.value, $event));
          _renderEffect(() => {
            const _name = _for_item0.value;
            _setText(x200, _toDisplayString(_name));
            _setValue(n201, simInputs.value[_name] ?? "");
          });
          return n202;
        }, (name) => name, 9);
        return n203;
      });
      _setInsertionState(n217, 1);
      const n204 = _createFor(() => sortedEntries(simState.value?.output), (_for_item0) => {
        const n213 = t48();
        const n212 = _child(n213);
        const n210 = _next(n212);
        const n211 = _next(n210);
        _setInsertionState(n213, n212);
        const n206 = _createIf(() => iconFor(sigFromKey(_for_item0.value[0])), () => {
          const n209 = t47();
          const n208 = _child(n209);
          _renderEffect(() => _setProp(n208, "src", iconFor(sigFromKey(_for_item0.value[0]))));
          return n209;
        });
        const x210 = _txt(n210);
        const x211 = _txt(n211);
        _renderEffect(() => {
          _setText(x210, _toDisplayString(sigShort(sigFromKey(_for_item0.value[0]))));
          _setText(x211, _toDisplayString(fmtCount(_for_item0.value[1])));
        });
        return n213;
      }, ([k, v]) => k, 8);
      _setInsertionState(n217, 2);
      const n214 = _createIf(() => sortedEntries(simState.value?.output).length === 0, () => {
        const n216 = t49();
        return n216;
      });
      const x220 = _txt(n220);
      _on(n220, "click", copy);
      const x222 = _txt(n222);
      _renderEffect(() => {
        const _data = data.value;
        _setText(x220, _toDisplayString(copied.value ? "Copied!" : "Copy"));
        _setValue(n221, _data.code);
        _setText(x222, _toDisplayString(_data.json));
      });
      return n224;
    });
    _applyTextModel(n4, () => source.value, (_value) => source.value = _value);
    return n226;
  }
});
var __visleMountBase = import.meta.url.replace(/\/_\/page\.js(?:\?.*)?$/, "");
var __vislePropsEl = document.getElementById("visle-page-props");
var __visleProps = __vislePropsEl?.textContent ? JSON.parse(__vislePropsEl.textContent) : undefined;
__visleCreateApp(__vislePage, __visleProps).mount("#app");
triggerHighlight();
