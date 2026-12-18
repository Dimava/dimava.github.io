// index.vue
import { defineVaporComponent as _defineVaporComponent7 } from "vue";
import { child as _child6, next as _next5, setInsertionState as _setInsertionState6, unref as _unref2, txt as _txt6, setValue as _setValue4, toDisplayString as _toDisplayString6, setText as _setText6, renderEffect as _renderEffect6, createFor as _createFor5, on as _on5, setProp as _setProp5, createIf as _createIf6, nthChild as _nthChild3, setStyle as _setStyle2, createComponent as _createComponent3, setStaticTemplateRef as _setStaticTemplateRef3, setClass as _setClass5, template as _template7 } from "vue";

// D:/bag/repos/tools/bunhost/packages/visle/src/client-runtime.ts
import { computed, shallowRef, watchEffect } from "vue";

// D:/bag/repos/tools/bunhost/packages/visle/src/cache.ts
var SSG_MANIFEST_ID = "visle-ssg-manifest";
var PRELOAD_SCRIPT_ID = "visle-preload-data";

// D:/bag/repos/tools/bunhost/packages/visle/src/client-runtime.ts
function readJson(id) {
  if (typeof document === "undefined")
    return;
  const text = document.getElementById(id)?.textContent;
  if (text) {
    try {
      return JSON.parse(text);
    } catch {
      return;
    }
  }
}
var parsedCache;
var parsedManifest;
function readPreloadCache() {
  return parsedCache ??= readJson(PRELOAD_SCRIPT_ID) ?? {};
}
function readSsgManifest() {
  return parsedManifest ??= readJson(SSG_MANIFEST_ID) ?? {};
}
function triggerHighlight(target) {
  if (typeof document === "undefined")
    return;
  (target ?? document).dispatchEvent(new Event("syntax-highlight"));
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

// index.vue
import { computed as computed7, onMounted as onMounted3, onUnmounted as onUnmounted2, ref as ref5, shallowRef as shallowRef2, watch as watch4 } from "vue";

// src/examples.ts
var examples = [
  {
    name: "SR Latch",
    count: 1,
    source: `fn sr_latch(s, r, $S, $R, $L) (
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
    source: `fn rising(x) (
  let prev = { x }
  return if { x.S && !prev.S } { E: 1 }
)`
  },
  {
    name: "EMA (N=60)",
    count: 3,
    source: `fn ema(const N, x) (
  let neg_avg = { *: acc.* / -N }
  let acc = { acc + neg_avg + x }
  return { *: acc.* / N }
)`
  },
  {
    name: "2.1 Bundle Latch",
    count: 1,
    source: `fn bundle(data) (
  let held = if { data.S } { all: data.* }
    else { all: held.* }
  return held
)`
  },
  {
    name: "2nd Highest (Selector)",
    count: 1,
    source: `fn runner_up(x) (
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
    source: `fn ammo_bar(ammo) (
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
    source: `fn asteroid_reprocess(chunks) (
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
  },
  {
    name: "4-Lamp Ammo Bar",
    count: 6,
    source: `fn ammo_bar(inventory) (
  let $ammo = firearm-magazine
  let palette = { red: 0xFF0000, pink: 0xFF5500, yellow: 0xFFFF00, green: 0x00FF00 }
  palette.x = 0.5
  palette.y = 6.5

  let lamp_color = if {
    (inventory.$ammo < 250 && palette.* == palette.red)
    || (inventory.$ammo >= 250 && inventory.$ammo < 500 && palette.* == palette.pink)
    || (inventory.$ammo >= 500 && inventory.$ammo < 750 && palette.* == palette.yellow)
    || (inventory.$ammo >= 750 && palette.* == palette.green)
  } { white: palette.* }
  lamp_color.x = 0.5
  lamp_color.y = 5

  for (i, t) in [(0, 750), (1, 500), (2, 250)] (
    small-lamp {
      use_colors: true, color_mode: 2, always_on: true,
      rgb_signal: lamp_color.white,
      enable: inventory.$ammo >= t,
      x: 0.5, y: i + 0.5,
    }
  )
  small-lamp {
    use_colors: true, color_mode: 2, always_on: true,
    rgb_signal: lamp_color.white,
    x: 0.5, y: 3.5,
  }
  return lamp_color
)`
  },
  {
    name: "Counter (0–9)",
    count: 3,
    source: `fn counter(inp) (
  let s = held + count
  let held = if { inp.P } { H: 1 }
  let count =
    if { !(inp.P && !s.H && s.C == 9) } { C: s.C }
    + if { inp.P && !s.H && s.C < 9 } { C: 1 }
  return count
)`
  },
  {
    name: "Flappy Bird",
    count: 503,
    source: `fn flappy() (
  // Auto-allocated internal state signals (zero collisions with explicit signals)
  let $init = signal()  let $tick = signal()  let $y = signal()     let $rise = signal()
  let $phase = signal() let $rng = signal()   let $hit = signal()   let $held = signal()
  let $ones = signal()  let $tens = signal()  let $flap = F
  let $g0 = signal()    let $g1 = signal()    let $g2 = signal()    let $g3 = signal()
  let $e0 = signal()    let $e1 = signal()    let $e2 = signal()    let $e3 = signal()

  // Physical input & power: walk through the gate next to the sensor wall to flap
  let inp = stone-wall {
    circuit_open_gate: false, circuit_read_sensor: true,
    output_signal: signal($flap), x: -2.5, y: -15.5,
  }
  gate { direction: 4, player_description: "FLAP: walk here", x: -1.5, y: -15.5 }
  medium-electric-pole { x: -0.5, y: -1.5 }

  // Shared synchronous state wire s
  let k5 = { $g0: 5 }
  let s = init + rst + hold_t + tick + phase + rng + rise + y + pipes + hit + ones + tens + held
  let init = if { s.$init } { $init: 1 } else { $init: 1 }
  let held = if { inp.$flap } { $held: 1 }

  let rst = if { !s.$init || s.$hit } { $phase: 2, $y: 8, $g0: 4, $g1: 4, $g2: 4, $g3: 2, $e3: 1 }
  let hold_t = if { s.$init && !s.$hit && s.$tick != 7 } { $phase: s.$phase, $y: s.$y }

  let tick = if { s.$init && !s.$hit && s.$tick < 7 } { $tick: s.$tick, $tick: 1 }
  let phase =
    if { s.$init && !s.$hit && s.$tick == 7 && s.$phase == 0 } { $phase: 6 }
    + if { s.$init && !s.$hit && s.$tick == 7 && s.$phase > 0 } { $phase: s.$phase, $phase: -1 }

  let rng =
    if { !(s.$tick == 7 && s.$phase == 0) } { $rng: s.$rng }
    + if { s.$tick == 7 && s.$phase == 0 && s.$rng >= 4 } { $rng: s.$rng, $rng: -4 }
    + if { s.$tick == 7 && s.$phase == 0 && s.$rng < 4 } { $rng: s.$rng, $rng: 3 }

  let rise =
    if { s.$init && !s.$hit && inp.$flap && !s.$held } { $rise: 3 }
    + if { s.$init && !s.$hit && !(inp.$flap && !s.$held) && s.$tick == 7 && s.$rise > 0 } { $rise: s.$rise, $rise: -1 }
    + if { s.$init && !s.$hit && !(inp.$flap && !s.$held) && !(s.$tick == 7 && s.$rise > 0) } { $rise: s.$rise }

  let y =
    if { s.$init && !s.$hit && s.$tick == 7 && s.$rise > 0 && s.$y > 0 } { $y: s.$y, $y: -1 }
    + if { s.$init && !s.$hit && s.$tick == 7 && s.$rise == 0 && s.$y < 15 } { $y: s.$y, $y: 1 }
    + if { s.$init && !s.$hit && s.$tick == 7 && s.$rise == 0 && s.$y == 15 } { $y: 15 }

  // Shift & spawn pipes via arithmetic renamers (deciders can't rename signals in Factorio)
  let shifted = ()
  for ($dst, $src) in [($g0, $g1), ($g1, $g2), ($g2, $g3), ($e0, $e1), ($e1, $e2), ($e2, $e3)] (
    shifted += { $dst: s.$src }
  )
  shifted += { $g3: s.$rng + 2 }
  let pipes =
    if { s.$init && !s.$hit && !(s.$tick == 7 && s.$phase == 0) } {
      for $k in [$g0, $g1, $g2, $g3, $e0, $e1, $e2, $e3] ($k: s.$k)
    }
    + if { s.$init && !s.$hit && s.$tick == 7 && s.$phase == 0 } {
      for $k in [$g0, $g1, $g2, $g3, $e0, $e1, $e2] ($k: shifted.$k), $e3: 1
    }

  // Bird x is fixed at 4, so only pipe 0 overlaps when phase is 3 or 4
  let hit = if {
    s.$init && !s.$hit && s.$e0 && (s.$phase == 3 || s.$phase == 4) && (s.$y < s.$g0 || s.$y >= (s + k5).$g0)
  } { $hit: 1 }

  let ones =
    if { s.$init && !s.$hit && !(s.$tick == 7 && s.$phase == 2 && s.$e0 && s.$ones == 9) } { $ones: s.$ones }
    + if { s.$init && !s.$hit && s.$tick == 7 && s.$phase == 2 && s.$e0 && s.$ones < 9 } { $ones: 1 }
  let tens =
    if { s.$init && !s.$hit && !(s.$tick == 7 && s.$phase == 2 && s.$e0 && s.$ones == 9 && s.$tens == 9) } { $tens: s.$tens }
    + if { s.$init && !s.$hit && s.$tick == 7 && s.$phase == 2 && s.$e0 && s.$ones == 9 && s.$tens < 9 } { $tens: 1 }

  // 24x16 display-panel screen above the combinators (bird, green pipes, 2-digit score)
  let lo = ()
  for $g in [$g0, $g1, $g2, $g3] ( lo += { $g: 11 - s.$g } )
  let cols = ()
  for px in 0..24 (
    let $hi = signal()
    let $col_lo = signal()
    for (off, $g, $e) in [(0, $g0, $e0), (7, $g1, $e1), (14, $g2, $e2), (21, $g3, $e3)] (
      if (px >= off && px < off + 8) (
        let en = if { s.$e && (s.$phase == px - off || s.$phase == px - off - 1) } { $e: 1 }
        cols += { $hi: s.$g * en.$e }
        cols += { $col_lo: lo.$g * en.$e }
      )
    )
    for py in 0..16 (
      if (px == 0 && py == 15) (
        display-panel(s) {
          always_show: true, x: px + 0.5, y: py - 17.5,
          parameters: [for (d, $k) in [(0,0),(1,1),(2,2),(3,3),(4,4),(5,5),(6,6),(7,7),(8,8),(9,9)] ({ condition: { first_signal: signal($tens), comparator: "=", constant: d }, icon: signal($k) })],
        }
      ) else (
        if (px == 1 && py == 15) (
          display-panel(s) {
            always_show: true, x: px + 0.5, y: py - 17.5,
            parameters: [for (d, $k) in [(0,0),(1,1),(2,2),(3,3),(4,4),(5,5),(6,6),(7,7),(8,8),(9,9)] ({ condition: { first_signal: signal($ones), comparator: "=", constant: d }, icon: signal($k) })],
          }
        ) else (
          display-panel(s, cols) {
            always_show: true, x: px + 0.5, y: py - 17.5,
            parameters: [
              if (px == 4) ({ condition: { first_signal: signal($y), comparator: "=", constant: py }, icon: signal(item::logistic-robot) }),
              { condition: { first_signal: signal($hi), comparator: ">", constant: py }, icon: signal(green) },
              { condition: { first_signal: signal($col_lo), comparator: ">", constant: 15 - py }, icon: signal(green) },
            ],
          }
        )
      )
    )
  )
)`
  },
  {
    name: "Pong",
    count: 35,
    source: `fn paddle(s, inp, $K, $K3, $UP, $DN) (
  return
    if { s.I && s.T != 7 } { $K: s.$K, $K3: s.$K3 }
    + if { s.I && s.T == 7 && inp.$UP && !inp.$DN && s.$K > 0 } { $K: s.$K, $K: -1, $K3: s.$K3, $K3: -1 }
    + if { s.I && s.T == 7 && inp.$UP && !inp.$DN && s.$K == 0 } { $K3: 3 }
    + if { s.I && s.T == 7 && !inp.$UP && inp.$DN && s.$K < 13 } { $K: s.$K, $K: 1, $K3: s.$K3, $K3: 1 }
    + if { s.I && s.T == 7 && !inp.$UP && inp.$DN && s.$K == 13 } { $K: 13, $K3: 16 }
    + if { s.I && s.T == 7 && (inp.$UP && inp.$DN || !inp.$UP && !inp.$DN) } { $K: s.$K, $K3: s.$K3 }
)

fn pong(inp) (
  let s = init + rst + hold0 + tick + left + right + x + y + vx + vy + serve + sl + miss
  let init = if { s.I } { I: 1 } else { I: 1 }
  let rst = if { !s.I } { T: 1, X: 12, Y: 8, L: 6, 1: 9, R: 6, 2: 9, A: 1, B: 1 }
  let hold0 = if { s.I && s.T != 0 } { for $k in [X, Y, A, B, S, O, P] ($k: s.$k) }

  let tick = if { s.I && s.T < 7 } { T: s.T, T: 1 }
  let left = paddle(s, inp, L, 1, U, D)
  let right = paddle(s, inp, R, 2, W, Q)

  let x =
    if { s.I && s.T == 0 && (s.X == 0 || s.X == 23) } { X: 12, Y: 8 }
    + if { s.I && s.T == 0 && s.X == 2 && !s.A && !s.M } { X: 3, A: 1 }
    + if { s.I && s.T == 0 && s.X == 21 && s.A && !s.M } { X: 20 }
    + if { s.I && s.T == 0 && s.X > 0 && s.X < 23 && s.A && (s.X != 21 || s.M) } { X: s.X, X: 1, A: 1 }
    + if { s.I && s.T == 0 && s.X > 0 && s.X < 23 && !s.A && (s.X != 2 || s.M) } { X: s.X, X: -1 }

  let y =
    if { s.I && s.T == 0 && s.X > 0 && s.X < 23 && s.Y == 0 } { Y: 1, B: 1 }
    + if { s.I && s.T == 0 && s.X > 0 && s.X < 23 && s.Y == 15 } { Y: 14 }
    + if { s.I && s.T == 0 && s.X > 0 && s.X < 23 && s.Y > 0 && s.Y < 15 && s.B } { Y: s.Y, Y: 1, B: 1 }
    + if { s.I && s.T == 0 && s.X > 0 && s.X < 23 && s.Y > 0 && s.Y < 15 && !s.B } { Y: s.Y, Y: -1 }

  let vx = if { s.I && s.T == 0 && (s.X == 0 || s.X == 23) && s.S < 2 } { A: 1 }
  let vy = if { s.I && s.T == 0 && (s.X == 0 || s.X == 23) && (s.S == 0 || s.S == 2) } { B: 1 }

  let serve =
    if { s.I && s.T == 0 && s.X > 0 && s.X < 23 } { S: s.S, O: s.O, P: s.P }
    + if { s.I && s.T == 0 && (s.X == 0 || s.X == 23) && s.S < 3 } { S: s.S, S: 1 }

  let sl =
    if { s.I && s.T == 0 && s.X == 23 && s.O < 9 } { O: s.O, O: 1, P: s.P }
    + if { s.I && s.T == 0 && s.X == 23 && s.O == 9 } { P: s.P }
    + if { s.I && s.T == 0 && s.X == 0 && s.P < 9 } { O: s.O, P: s.P, P: 1 }

  let miss =
    if { s.I && s.T != 7 } { M: s.M }
    + if { s.I && s.T == 7 && s.X == 2 && !s.A && (s.Y < s.L || s.Y >= s.1) } { M: 1 }
    + if { s.I && s.T == 7 && s.X == 21 && s.A && (s.Y < s.R || s.Y >= s.2) } { M: 1 }

  return s
)`
  }
];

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

// src/bus.ts
var start = { s: "main", line: 1, col: 1 };
function fail(t = start, msg = "Invalid expression") {
  throw Error("Line " + t.line + ", column " + t.col + ": " + msg);
}
function lex(source) {
  const tokens = [];
  source.split(`
`).forEach((line, i) => {
    for (const m of line.replace(/\/\/.*/, "").matchAll(/"(?:\\.|[^"\\])*"|(?:virtual|item|recipe|fluid|entity|space-location|asteroid-chunk|quality)::[\w-]+(?:@[\w-]+)?|\$[\p{L}\p{N}_]+|[a-zA-Z_]\w*(?:-[\w]+)*(?:@[\w-]+)?|0x[\da-fA-F]+|\d+\.\d+|\d+|\.\.|\+=|&&|\|\||=>|==|!=|<=|>=|<<|>>|\S/gu))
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
  const isFn = (s) => s === "fn" || s === "circuit";
  if (!isFn(a[0]?.s))
    defs.set("main", { name: start, params: [], body: a });
  while (isFn(a[i]?.s)) {
    const name = a[i + 1] ?? fail(a[i], "Expected fn/circuit name");
    if (!/^[a-zA-Z_]\w*$/.test(name.s))
      fail(name, "Invalid fn/circuit name");
    i += 2;
    const p = block();
    if (defs.has(name.s))
      fail(name, "Duplicate fn/circuit");
    defs.set(name.s, {
      name,
      params: p.length ? split(p, ",") : [],
      body: block()
    });
  }
  if (i && i < a.length)
    fail(a[i], "Expected fn or circuit");
  return [...defs.values()];
}
var fluids = new Set("water steam crude-oil heavy-oil light-oil petroleum-gas lubricant sulfuric-acid molten-iron molten-copper lava thruster-fuel thruster-oxidizer".split(" "));
var QUALITIES = ["normal", "uncommon", "rare", "epic", "legendary"];
var SIGNAL_TYPES = [
  "item",
  "fluid",
  "virtual",
  "entity",
  "recipe",
  "space-location",
  "asteroid-chunk",
  "quality"
];
var WILDCARD_NAMES = new Set([
  "signal-each",
  "signal-anything",
  "signal-everything"
]);
var ALL_SIGNALS = (() => {
  const base = Object.keys(ICON_MANIFEST).map((k) => {
    const idx = k.indexOf(":");
    return [k.slice(0, idx), k.slice(idx + 1)];
  }).filter(([, name]) => !WILDCARD_NAMES.has(name)).sort((a, b) => {
    const ta = SIGNAL_TYPES.indexOf(a[0]);
    const tb = SIGNAL_TYPES.indexOf(b[0]);
    if (ta !== tb)
      return (ta < 0 ? 99 : ta) - (tb < 0 ? 99 : tb);
    return a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0;
  });
  const out = [];
  for (const q of QUALITIES) {
    for (const [type, name] of base) {
      out.push(q === "normal" ? `${type}::${name}` : `${type}::${name}@${q}`);
    }
  }
  return out;
})();
function signal(k) {
  const at = k.lastIndexOf("@");
  const quality = at > 0 ? k.slice(at + 1) : undefined;
  const raw = at > 0 ? k.slice(0, at) : k;
  const q = quality && quality !== "normal" ? { quality } : {};
  const [prefix, name] = raw.split("::");
  if (name)
    return prefix === "item" ? { name, ...q } : { type: prefix, name, ...q };
  let s = raw;
  if (s === "*")
    s = "each";
  if (s === "any")
    s = "anything";
  if (s === "all")
    s = "everything";
  if (/^([0-9A-Z]|red|green|blue|yellow|pink|cyan|white|grey|black|check|info|dot|everything|anything|each)$/.test(s))
    return { type: "virtual", name: "signal-" + s, ...q };
  if (fluids.has(s))
    return { type: "fluid", name: s, ...q };
  if (s.endsWith("-reprocessing"))
    return { type: "recipe", name: s, ...q };
  return { name: s, ...q };
}
var comparisons = new Map(Object.entries({
  "==": "=",
  "!=": "≠",
  "<": "<",
  ">": ">",
  "<=": "≤",
  ">=": "≥"
}));
var invertCmp = {
  "=": "≠",
  "≠": "=",
  "<": "≥",
  ">": "≤",
  "≤": ">",
  "≥": "<"
};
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
  "tag",
  "always_show",
  "player_description"
]);
var keyVarRe = /^\$[\p{L}\p{N}_]+$/u;
var keyRe = /^(?:\*|\$[\p{L}\p{N}_]+|[\w-]+(?:@[\w-]+)?|(?:virtual|item|recipe|fluid|entity|space-location|asteroid-chunk|quality)::[\w-]+(?:@[\w-]+)?)$/u;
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
  while (a[i] && ["+", "-", "*", "/", "%", "<<", ">>", "&", "|", "^"].includes(a[i].s))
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
  const accs = new WeakMap;
  const pending = new Map;
  const reservedSignals = new Set;
  for (const d of defs)
    for (const t of d.body)
      if (keyRe.test(t.s) && !t.s.startsWith("$") && t.s !== "*") {
        const s = signal(t.s);
        reservedSignals.add(`${s.type ?? "item"}:${s.name}${s.quality ? "@" + s.quality : ""}`);
      }
  let nextAutoSignal = 0;
  function allocSignal(at) {
    while (nextAutoSignal < ALL_SIGNALS.length) {
      const k = ALL_SIGNALS[nextAutoSignal++];
      const s = signal(k);
      const id = `${s.type ?? "item"}:${s.name}${s.quality ? "@" + s.quality : ""}`;
      if (!reservedSignals.has(id)) {
        reservedSignals.add(id);
        return k;
      }
    }
    return fail(at, `Out of auto-allocated signals (max ${ALL_SIGNALS.length})`);
  }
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
      if (!t)
        return;
      if (a.length === 1 || a.length === 2 && a[0].s === "-") {
        const v = lookup(scope, t.s) ?? Number(t.s);
        if (typeof v === "number" && Number.isInteger(v))
          return (a.length === 2 ? -v : v) | 0;
        return;
      }
      if (!a.every((x) => [
        "+",
        "-",
        "*",
        "/",
        "%",
        "<<",
        ">>",
        "&",
        "|",
        "^",
        "(",
        ")"
      ].includes(x.s) || typeof lookup(scope, x.s) === "number" || /^(?:0x[\da-fA-F]+|\d+)$/.test(x.s)))
        return;
      const v = evalFloat(a);
      if (Number.isFinite(v) && Number.isInteger(v))
        return v | 0;
    }
    function integer(a) {
      return num(a) ?? fail(a[0] ?? def.name, "Expected integer");
    }
    function evalConstCond(a) {
      a = strip(a);
      const or = split(a, "||");
      if (or.length > 1)
        return or.some(evalConstCond);
      const and = split(a, "&&");
      if (and.length > 1)
        return and.every(evalConstCond);
      if (a[0]?.s === "!")
        return !evalConstCond(a.slice(1));
      const ci = a.findIndex((x) => comparisons.has(x.s));
      if (ci < 0)
        return evalFloat(a) !== 0;
      const l = evalFloat(a.slice(0, ci)), r = evalFloat(a.slice(ci + 1));
      switch (a[ci].s) {
        case "==":
          return l === r;
        case "!=":
          return l !== r;
        case "<":
          return l < r;
        case ">":
          return l > r;
        case "<=":
          return l <= r;
        case ">=":
          return l >= r;
        default:
          return fail(a[ci], "Invalid comparator");
      }
    }
    function evalFloat(a) {
      a = strip(a);
      const bin = (ops, guard) => {
        let depth = 0;
        for (let i = a.length - 1;i > 0; i--) {
          const s = a[i].s;
          if (s === ")" || s === "}" || s === "]")
            depth++;
          else if (s === "(" || s === "{" || s === "[")
            depth--;
          else if (depth === 0 && ops.includes(s) && (!guard || guard(i))) {
            const l = evalFloat(a.slice(0, i)), r = evalFloat(a.slice(i + 1));
            switch (s) {
              case "|":
                return l | r | 0;
              case "^":
                return Math.pow(l, r);
              case "&":
                return l & r | 0;
              case "<<":
                return l << (r & 31) | 0;
              case ">>":
                return l >> (r & 31) | 0;
              case "+":
                return l + r;
              case "-":
                return l - r;
              case "*":
                return l * r;
              case "/":
                return l / r;
              case "%":
                return l % r;
            }
          }
        }
      };
      const prevOp = (i) => a[i].s !== "-" || ![
        "+",
        "-",
        "*",
        "/",
        "%",
        "<<",
        ">>",
        "&",
        "|",
        "^",
        "(",
        "["
      ].includes(a[i - 1].s);
      for (const [ops, g] of [
        [["|"]],
        [["&"]],
        [["<<", ">>"]],
        [["+", "-"], prevOp],
        [["*", "/", "%"]],
        [["^"]]
      ]) {
        const v = bin([...ops], g);
        if (v !== undefined)
          return v;
      }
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
      if (t.s === "[" && group(a, 0, "[") === a.length - 1) {
        const items = [];
        const inner = a.slice(1, -1);
        for (const e of split(inner, ",").filter((x) => x.length)) {
          if (e[0]?.s === "for") {
            const { pats, rows, body, next } = parseFor(e, 0);
            if (next !== e.length)
              fail(e[next], "Unexpected token after for");
            runFor(pats, rows, () => items.push(parseStaticVal(body)));
          } else if (e[0]?.s === "if" && e[1]?.s === "(") {
            const cEnd = group(e, 1);
            const bStart = cEnd + 1;
            const bEnd = group(e, bStart);
            if (bEnd !== e.length - 1)
              fail(e[bEnd + 1], "Unexpected token");
            if (evalConstCond(e.slice(2, cEnd)))
              items.push(parseStaticVal(e.slice(bStart + 1, bEnd)));
          } else {
            items.push(parseStaticVal(e));
          }
        }
        return items;
      }
      if (t.s === "signal" && a[1]?.s === "(" && group(a, 1, "(") === a.length - 1) {
        const inner = a.slice(2, -1);
        if (inner.length !== 1)
          fail(inner[0] ?? t, "Expected single signal");
        return signal(key(inner[0]));
      }
      return evalFloat(a);
    }
    function display(b) {
      return b.map((x) => x.s.startsWith("$") ? typeof lookup(scope, x.s) === "string" ? lookup(scope, x.s) : x.s : typeof lookup(scope, x.s) === "number" ? String(lookup(scope, x.s)) : x.s).join(" ").replace(/ *\. */g, ".").replace(/ +([,):])/g, "$1").replace(/\( /g, "(");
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
      function cross(parts) {
        return parts.reduce((x, y) => {
          if (x.length * y.length > 4096)
            fail(fallback, "Condition too large");
          return x.flatMap((l) => y.map((r) => l.concat(r)));
        });
      }
      function dnf(b, negate = false) {
        b = strip(b);
        const or = split(b, "||");
        if (or.length > 1)
          return negate ? cross(or.map((t) => dnf(t, true))) : or.flatMap((t) => dnf(t, false));
        const and = split(b, "&&");
        if (and.length > 1)
          return negate ? and.flatMap((t) => dnf(t, true)) : cross(and.map((t) => dnf(t, false)));
        if (b[0]?.s === "!" && b[1]?.s === "(" && group(b, 1, "(") === b.length - 1)
          return dnf(b.slice(2, -1), !negate);
        const rawWild = b[0]?.s === "any" || b[0]?.s === "all" ? b[0].s : null;
        const wild = rawWild && negate ? rawWild === "any" ? "all" : "any" : rawWild;
        if (rawWild)
          b = strip(b.slice(1));
        const i = b.findIndex((x) => comparisons.has(x.s));
        const neg = b[0]?.s === "!";
        if (neg && i >= 0)
          fail(b[0]);
        if (neg && b[1]?.s === "!")
          return dnf(b.slice(1), !negate);
        const lhs = b.slice(neg ? 1 : 0, i < 0 ? undefined : i);
        const r = wild ? { sig: signal(wild), mask: read(lhs) } : ref(lhs);
        const baseCmp = i < 0 ? neg ? "=" : "≠" : comparisons.get(b[i].s);
        const comparator = negate ? invertCmp[baseCmp] : baseCmp;
        return [
          [
            {
              first_signal: r.sig,
              first_signal_networks: r.mask,
              comparator,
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
      if (expr.length === 2 && expr[0].s === "(" && expr[1].s === ")") {
        lastNodeId = undefined;
        return () => [];
      }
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
            line: t.line,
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
        result.nodes.push({
          id,
          kind,
          line: t.line,
          behavior,
          lines,
          name: label
        });
        pending.set(id, reads);
        lastNodeId = id;
        return () => [id];
      }
      function entries(b) {
        const out = [];
        for (const e of split(b, ",").filter((x) => x.length > 0)) {
          if (e[0]?.s === "for") {
            const { pats, rows, body, next } = parseFor(e, 0);
            if (next !== e.length)
              fail(e[next], "Unexpected token after for");
            runFor(pats, rows, () => {
              for (const item of entries(body))
                out.push(item);
            });
          } else {
            if (e[1]?.s !== ":" || e.length < 3)
              fail(e[0] ?? t, "Expected key: value");
            out.push({ dst: key(e[0]), v: e.slice(2) });
          }
        }
        return out;
      }
      function outputs(b) {
        const out = [];
        for (const e of split(b, ",").filter((x) => x.length > 0)) {
          if (e[0]?.s === "for") {
            const { pats, rows, body, next } = parseFor(e, 0);
            if (next !== e.length)
              fail(e[next], "Unexpected token after for");
            runFor(pats, rows, () => {
              for (const item of outputs(body))
                out.push(item);
            });
          } else {
            if (e[1]?.s !== ":" || e.length < 3)
              fail(e[0] ?? t, "Expected key: value");
            const dst = key(e[0]), v = e.slice(2), n = num(v), dstSig = signal(dst);
            if (n === undefined) {
              const r = ref(v);
              if (r.sig.name !== "signal-each" && (r.sig.name !== dstSig.name || (r.sig.type ?? "item") !== (dstSig.type ?? "item")))
                fail(e[0], `Decider output cannot copy ${r.sig.name} into ${dstSig.name}; use an arithmetic combinator { ${dst}: ${display(v)} }`);
              out.push({ signal: dstSig, networks: r.mask });
            } else {
              out.push({
                signal: dstSig,
                copy_count_from_input: false,
                ...n === 1 ? {} : { constant: n }
              });
            }
          }
        }
        return out;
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
      function emitConst(filters, lines) {
        const sections = [];
        for (let i = 0;i < filters.length || i === 0; i += 1000) {
          sections.push({
            index: sections.length + 1,
            filters: filters.slice(i, i + 1000).map((f, j) => ({ index: j + 1, ...f }))
          });
        }
        return emit("const", { sections: { sections } }, ...lines);
      }
      if (b[0]?.s === "for") {
        const { pats, rows, body, next } = parseFor(b, 0);
        if (next !== b.length)
          fail(b[next]);
        const filters = [];
        runFor(pats, rows, () => {
          for (const { dst, v } of entries(body)) {
            filters.push({
              quality: "normal",
              comparator: "=",
              ...signal(dst),
              count: integer(v)
            });
          }
        });
        return emitConst(filters, [`${filters.length} signals`]);
      }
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
          quality: 3,
          quality_transfer: 3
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
          const idxNum = num(p[2]);
          if (idxNum !== undefined)
            behavior.index_constant = idxNum;
          else
            behavior.index_signal = signal(key(option(2)));
        }
        if (op === "count")
          behavior.count_signal = signal(key(option(1)));
        if (op === "random")
          behavior.random_update_interval = integer(p[1]);
        const qualityStr = (tok) => {
          if (!tok.s.startsWith('"'))
            fail(tok, 'Expected quality string (e.g. "rare")');
          return JSON.parse(tok.s);
        };
        if (op === "quality") {
          behavior.operation = "quality-filter";
          behavior.quality_filter = {
            quality: qualityStr(option(2)),
            comparator: comparisons.get(option(1).s) ?? fail(option(1), "Expected comparison")
          };
        }
        if (op === "quality_transfer") {
          behavior.operation = "quality-transfer";
          const srcTok = option(1);
          if (srcTok.s.startsWith('"')) {
            behavior.select_quality_from_signal = false;
            behavior.quality_source_static = { name: qualityStr(srcTok) };
          } else {
            behavior.select_quality_from_signal = true;
            behavior.quality_source_signal = signal(key(srcTok));
          }
          behavior.quality_destination_signal = signal(key(option(2)));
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
        const filters = es.map(({ dst, v }) => ({
          quality: "normal",
          comparator: "=",
          ...signal(dst),
          count: integer(v)
        }));
        return emitConst(filters, split(b, ",").map(display));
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
    function parseFor(stmts, i) {
      const tok = stmts[i];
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
      let bodyStart;
      let rows = [];
      if (stmts[listStart]?.s === "[") {
        const listEnd = group(stmts, listStart, "[");
        bodyStart = listEnd + 1;
        const items = split(stmts.slice(listStart + 1, listEnd), ",").filter((x) => x.length);
        rows = items.map((item) => {
          const vals = pats.length > 1 ? item[0]?.s === "(" && group(item, 0) === item.length - 1 ? split(item.slice(1, -1), ",") : fail(item[0], `Expected tuple of length ${pats.length}`) : [item];
          if (vals.length !== pats.length)
            fail(item[0], `Expected ${pats.length} values`);
          return vals;
        });
      } else if (stmts[listStart]?.s === "signals" && stmts[listStart + 1]?.s === "(") {
        const closeS = group(stmts, listStart + 1, "(");
        const count = integer(stmts.slice(listStart + 2, closeS));
        if (count < 0 || count > ALL_SIGNALS.length)
          fail(stmts[listStart], `signals(${count}) out of range (max ${ALL_SIGNALS.length})`);
        if (!(pats.length === 1 && pats[0].s.startsWith("$") || pats.length === 2 && !pats[0].s.startsWith("$") && pats[1].s.startsWith("$")))
          fail(pats[0], "signals(N) expects $k or (i, $k)");
        for (let n = 0;n < count; n++)
          rows.push(pats.length === 2 ? [n, ALL_SIGNALS[n]] : [ALL_SIGNALS[n]]);
        bodyStart = closeS + 1;
      } else {
        if (pats.length !== 1 || pats[0].s.startsWith("$"))
          fail(pats[0], "Range loop requires a single integer variable");
        let rEnd = listStart;
        while (rEnd < stmts.length && stmts[rEnd].s !== "(")
          rEnd++;
        if (stmts[rEnd]?.s !== "(")
          fail(tok, "Expected ( for loop body");
        const bounds = split(stmts.slice(listStart, rEnd), "..");
        if (bounds.length !== 2)
          fail(stmts[listStart] ?? tok, "Expected start..end range");
        const lo = integer(bounds[0]), hi = integer(bounds[1]);
        for (let n = lo;n < hi; n++)
          rows.push([n]);
        bodyStart = rEnd;
      }
      const bodyEnd = group(stmts, bodyStart, "(");
      return {
        pats,
        rows,
        body: stmts.slice(bodyStart + 1, bodyEnd),
        next: bodyEnd + 1
      };
    }
    function runFor(pats, rows, fn) {
      for (const vals of rows) {
        const child = {
          map: new Map,
          nodes: new Map,
          parent: scope
        };
        pats.forEach((p, idx) => {
          const v = vals[idx];
          if (typeof v === "number" || typeof v === "string") {
            child.map.set(p.s, v);
          } else if (Array.isArray(v)) {
            if (p.s.startsWith("$")) {
              child.map.set(p.s, v.length === 1 ? key(v[0]) : fail(v[0], "Expected key"));
            } else {
              const sv = parseStaticVal(v);
              child.map.set(p.s, typeof sv === "number" ? sv : wire(v, p.s, true));
            }
          }
        });
        const prev = scope;
        scope = child;
        fn();
        for (const v of child.map.values())
          if (typeof v === "function")
            bindings.push(v);
        scope = prev;
      }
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
            if (stmts[i + 3]?.s === "signal" && stmts[i + 4]?.s === "(" && stmts[i + 5]?.s === ")") {
              scope.map.set(name.s, allocSignal(stmts[i + 3]));
              i += 6;
            } else {
              scope.map.set(name.s, key(stmts[i + 3]));
              i += 4;
            }
          } else {
            const j = i + 3;
            i = scanExpr(stmts, j);
            const net = wire(stmts.slice(j, i), name.s);
            const parts = [net];
            const acc = () => parts.flatMap((p) => p());
            accs.set(acc, parts);
            scope.map.set(name.s, acc);
            if (lastNodeId !== undefined)
              scope.nodes.set(name.s, lastNodeId);
          }
        } else if (tok.s === "const") {
          const name = stmts[i + 1];
          if (!name || !identRe.test(name.s) || stmts[i + 2]?.s !== "=" || scope.map.has(name.s))
            fail(tok, "Expected const name = integer (unique name)");
          const j = i + 3;
          i = scanStaticVal(stmts, j);
          scope.map.set(name.s, integer(stmts.slice(j, i)));
        } else if (tok.s === "for") {
          const { pats, rows, body, next } = parseFor(stmts, i);
          runFor(pats, rows, () => exec(body, false));
          i = next;
        } else if (tok.s === "if" && stmts[i + 1]?.s === "(") {
          const cEnd = group(stmts, i + 1);
          const bEnd = group(stmts, cEnd + 1);
          let next = bEnd + 1;
          let elseBody;
          if (stmts[next]?.s === "else") {
            const eEnd = group(stmts, next + 1);
            elseBody = stmts.slice(next + 2, eEnd);
            next = eEnd + 1;
          }
          if (evalConstCond(stmts.slice(i + 2, cEnd)))
            exec(stmts.slice(cEnd + 2, bEnd), false);
          else if (elseBody)
            exec(elseBody, false);
          i = next;
        } else if (tok.s === "return") {
          if (!allowReturn)
            fail(tok, "return is not allowed inside for");
          return wire(stmts.slice(i + 1), "out");
        } else if (identRe.test(tok.s) && stmts[i + 1]?.s === "+=") {
          let owner = scope;
          while (owner && !owner.map.has(tok.s))
            owner = owner.parent;
          const target = owner?.map.get(tok.s);
          const parts = typeof target === "function" ? accs.get(target) : undefined;
          if (!owner || !parts)
            fail(tok, "Can only += onto a wire declared with let");
          const j = i + 2;
          i = scanExpr(stmts, j);
          parts.push(wire(stmts.slice(j, i), tok.s));
          owner.nodes.delete(tok.s);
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
    const nodeKind = result.nodes.find((n) => n.id === to)?.kind;
    const canMaskBoth = (nodeKind === "decider" || nodeKind === "arith") && !reads.some((r) => r.pinned);
    if (canMaskBoth) {
      const byKey = new Map;
      const allIds = new Set;
      const resolved = reads.map((r) => {
        const ids = [...new Set(r.net())].sort(), k = JSON.stringify(ids);
        if (ids.length) {
          byKey.set(k, ids);
          for (const id of ids)
            allIds.add(id);
        }
        return { r, ids, k };
      });
      const union = [...allIds].sort();
      const unionKey = JSON.stringify(union);
      if (byKey.has(unionKey) && byKey.size >= 2 && byKey.size <= 3) {
        const parts = [...byKey.entries()].filter(([k]) => k !== unionKey).map(([, ids]) => ids);
        let redIds;
        let greenIds;
        if (parts.length === 1) {
          redIds = parts[0];
          const inRed = new Set(redIds);
          greenIds = union.filter((id) => !inRed.has(id));
        } else if (parts.length === 2 && parts[0].length + parts[1].length === union.length) {
          [redIds, greenIds] = parts;
        }
        if (redIds?.length && greenIds?.length) {
          const rk = JSON.stringify(redIds), gk = JSON.stringify(greenIds);
          for (const from of redIds)
            result.edges.push({ from, to, color: 1 });
          for (const from of greenIds)
            result.edges.push({ from, to, color: 2 });
          for (const { r, ids, k } of resolved) {
            r.mask.red = ids.length > 0 && (k === rk || k === unionKey);
            r.mask.green = ids.length > 0 && (k === gk || k === unionKey);
          }
          continue;
        }
      }
    }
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
  const parent = new Map;
  const pinMeta = new Map;
  const addPin = (id, conn) => {
    const k = `${id}:${conn}`;
    if (pinMeta.has(k))
      return k;
    const node = c.nodes[id - 1];
    const ent = entities[id - 1];
    let { x, y } = ent.position;
    if (!singlePin(node.kind)) {
      const s = conn <= 2 ? -0.4 : 0.4;
      const d = ent.direction ?? 4;
      if (d === 4)
        x += s;
      else if (d === 12)
        x -= s;
      else if (d === 8)
        y += s;
      else if (d === 0)
        y -= s;
    }
    pinMeta.set(k, { id, c: conn, x, y });
    parent.set(k, k);
    return k;
  };
  const find = (x) => {
    let r = x;
    while (parent.get(r) !== r)
      r = parent.get(r);
    let cur = x;
    while (cur !== r) {
      const n = parent.get(cur);
      parent.set(cur, r);
      cur = n;
    }
    return r;
  };
  const connect = (a, ca, b, cb) => {
    const ra = find(addPin(a, ca)), rb = find(addPin(b, cb));
    if (ra !== rb)
      parent.set(ra, rb);
  };
  for (const { from, to, color } of c.edges)
    if (typeof from === "number")
      connect(from, singlePin(c.nodes[from - 1].kind) ? color : color + 2, to, color);
  const outputs = [
    ...new Set(c.outputs.filter((id) => typeof id === "number"))
  ];
  const color = c.edges.some((e) => typeof e.from === "number" && outputs.includes(e.from) && e.color === 1) ? 2 : 1;
  const connector = (id) => singlePin(c.nodes[id - 1].kind) ? color : color + 2;
  for (let i = 1;i < outputs.length; i++) {
    const a = outputs[i - 1], b = outputs[i];
    connect(a, connector(a), b, connector(b));
  }
  const components = new Map;
  for (const [k, meta] of pinMeta) {
    const r = find(k);
    let list = components.get(r);
    if (!list)
      components.set(r, list = []);
    list.push(meta);
  }
  const wires = [];
  for (const pts of components.values()) {
    const n = pts.length;
    if (n < 2)
      continue;
    const used = new Uint8Array(n);
    const bestDist = new Float64Array(n).fill(Infinity);
    const bestPrev = new Int32Array(n).fill(-1);
    bestDist[0] = 0;
    for (let step = 0;step < n; step++) {
      let u = -1;
      for (let i = 0;i < n; i++)
        if (!used[i] && (u < 0 || bestDist[i] < bestDist[u]))
          u = i;
      used[u] = 1;
      if (bestPrev[u] >= 0) {
        const a = pts[bestPrev[u]], b = pts[u];
        wires.push([a.id, a.c, b.id, b.c]);
      }
      const pu = pts[u];
      for (let v = 0;v < n; v++) {
        if (used[v])
          continue;
        const dx = pts[v].x - pu.x, dy = pts[v].y - pu.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestDist[v]) {
          bestDist[v] = d2;
          bestPrev[v] = u;
        }
      }
    }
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
function fromBase64(s) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0;i < bin.length; i++)
    out[i] = bin.charCodeAt(i);
  return out;
}
async function encodeBlueprint(bp) {
  const raw = new TextEncoder().encode(JSON.stringify(bp));
  const compressed = await pipeStream(raw, new CompressionStream("deflate"));
  return "0" + toBase64(compressed);
}
async function decodeBlueprint(s) {
  const compressed = fromBase64(s.slice(1));
  const raw = await pipeStream(compressed, new DecompressionStream("deflate"));
  return JSON.parse(new TextDecoder().decode(raw));
}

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
    if (node.entity !== "display-panel" || node.name !== "display-panel") {
      const label = node.name.slice(0, 14);
      const pw = Math.max(28, label.length * 6.5 + 10);
      entityOverlays += `<rect x="${(cx - pw / 2).toFixed(1)}" y="${(by + bh + 12).toFixed(1)}" width="${pw.toFixed(1)}" height="15" rx="3" fill="rgba(18,20,24,0.84)" stroke="rgba(255,255,255,0.14)" stroke-width="0.8"/><text x="${cx.toFixed(1)}" y="${(by + bh + 22.5).toFixed(1)}" text-anchor="middle" fill="#d9dfe8" font-size="9.5" font-family="Consolas,monospace">${esc(label)}</text>`;
    }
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
  const extGroups = new Map;
  const extSeen = new Set;
  for (const edge of c.edges) {
    if (typeof edge.from !== "string")
      continue;
    const src = inCoords.get(edge.from);
    if (!src)
      continue;
    const gk = `${edge.from}:${edge.color}`;
    const pk = `${gk}:${edge.to}`;
    if (extSeen.has(pk))
      continue;
    extSeen.add(pk);
    let g = extGroups.get(gk);
    if (!g) {
      g = {
        color: edge.color === 1 ? "red" : "green",
        pts: [[src[0], src[1]]]
      };
      extGroups.set(gk, g);
    }
    g.pts.push(pinPos(edge.to, edge.color, "wire"));
  }
  for (const { color, pts } of extGroups.values()) {
    const n = pts.length;
    const used = new Uint8Array(n);
    const bestDist = new Float64Array(n).fill(Infinity);
    const bestPrev = new Int32Array(n).fill(-1);
    bestDist[0] = 0;
    for (let step = 0;step < n; step++) {
      let u = -1;
      for (let i = 0;i < n; i++)
        if (!used[i] && (u < 0 || bestDist[i] < bestDist[u]))
          u = i;
      used[u] = 1;
      if (bestPrev[u] >= 0) {
        const [ax, ay] = pts[bestPrev[u]], [bx, by] = pts[u];
        wiresSvg += drawWire(wirePath(ax, ay, bx, by, 0), color);
      }
      const [ux, uy] = pts[u];
      for (let v = 0;v < n; v++) {
        if (used[v])
          continue;
        const dx = pts[v][0] - ux, dy = pts[v][1] - uy;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestDist[v]) {
          bestDist[v] = d2;
          bestPrev[v] = u;
        }
      }
    }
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
  return `${s.type ?? "item"}:${s.name}` + (s.quality && s.quality !== "normal" ? `@${s.quality}` : "");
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
  } else if (op === "quality-filter") {
    const qRank = {
      normal: 0,
      uncommon: 1,
      rare: 2,
      epic: 3,
      legendary: 4
    };
    const qf = behavior.quality_filter;
    const qName = typeof qf?.quality === "string" ? qf.quality : qf?.quality?.name ?? "normal";
    const target = qRank[qName] ?? 0;
    const qCmp = qf?.comparator ?? "=";
    for (const [k, v] of entries) {
      const at = k.lastIndexOf("@");
      const q = at > 0 ? k.slice(at + 1) : "normal";
      if (cmp(qRank[q] ?? 0, qCmp, target))
        addSig(res, k, v);
    }
  } else if (op === "quality-transfer") {
    const splitQ = (k) => {
      const at = k.lastIndexOf("@");
      return at > 0 ? [k.slice(0, at), k.slice(at + 1)] : [k, "normal"];
    };
    const withQ = (base, q) => q === "normal" ? base : `${base}@${q}`;
    const fromSig = behavior.select_quality_from_signal === true;
    const qualities = new Set;
    if (fromSig) {
      const src = behavior.quality_source_signal;
      if (src) {
        const srcBase = `${src.type ?? "item"}:${src.name}`;
        for (const [k] of entries) {
          const [base, q] = splitQ(k);
          if (base === srcBase)
            qualities.add(q);
        }
      }
    } else {
      const st = behavior.quality_source_static;
      const qName = typeof st === "string" ? st : st?.name;
      if (qName)
        qualities.add(qName);
    }
    const dst = behavior.quality_destination_signal;
    if (dst && qualities.size > 0) {
      const dstBase = `${dst.type ?? "item"}:${dst.name}`;
      const isEach = dstBase === EACH;
      for (const [k, v] of entries) {
        const [base] = splitQ(k);
        if (isEach || base === dstBase) {
          for (const q of qualities)
            addSig(res, withQ(base, q), v);
        }
      }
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
var netCache = new WeakMap;
var pinKey = (id, pin) => id * 8 + pin;
function getNetIndex(bp) {
  const cached = netCache.get(bp);
  if (cached)
    return cached;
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
  for (const e of bp.entities) {
    for (const p of [1, 2, 3, 4]) {
      const k = pinKey(e.entity_number, p);
      parent.set(k, k);
    }
  }
  for (const [a, ca, b, cb] of bp.wires) {
    union(pinKey(a, ca), pinKey(b, cb));
  }
  const rootId = new Map;
  const pinToNet = new Map;
  let count = 0;
  for (const k of parent.keys()) {
    const r = find(k);
    let id = rootId.get(r);
    if (id === undefined) {
      id = count++;
      rootId.set(r, id);
    }
    pinToNet.set(k, id);
  }
  const idx = { pinToNet, count };
  netCache.set(bp, idx);
  return idx;
}
function stepSim(state, bp, c, externalInputs = {}, overrides = {}) {
  const { pinToNet } = getNetIndex(bp.blueprint);
  const netSum = [];
  const addNet = (id, pin, sigs) => {
    if (!sigs)
      return;
    const net = pinToNet.get(pinKey(id, pin));
    if (net === undefined)
      return;
    let m = netSum[net];
    if (!m) {
      m = {};
      netSum[net] = m;
    }
    mergeInto(m, sigs);
  };
  const isTwoSided = (name) => name === "arithmetic-combinator" || name === "decider-combinator" || name === "selector-combinator";
  const evalConstWithOverride = (id, behavior) => (id in overrides) ? overrides[id] ?? {} : evalConst(behavior);
  for (const e of bp.blueprint.entities) {
    const id = e.entity_number;
    if (e.name === "constant-combinator") {
      const emitted = evalConstWithOverride(id, e.control_behavior);
      addNet(id, 1, emitted);
      addNet(id, 2, emitted);
    } else if (!isTwoSided(e.name)) {
      const emitted = overrides[id] ?? undefined;
      if (emitted) {
        addNet(id, 1, emitted);
        addNet(id, 2, emitted);
      }
    } else {
      const emitted = state.out[id] ?? {};
      addNet(id, 3, emitted);
      addNet(id, 4, emitted);
    }
  }
  for (const edge of c.edges) {
    if (typeof edge.from === "string") {
      addNet(edge.to, edge.color, externalInputs[edge.from]);
    }
  }
  const inRed = {};
  const inGreen = {};
  const nextOut = {};
  for (const e of bp.blueprint.entities) {
    const id = e.entity_number;
    const rNet = pinToNet.get(pinKey(id, 1));
    const gNet = pinToNet.get(pinKey(id, 2));
    const r = { ...rNet !== undefined ? netSum[rNet] : undefined };
    const g = { ...gNet !== undefined ? netSum[gNet] : undefined };
    inRed[id] = r;
    inGreen[id] = g;
    if (e.name === "constant-combinator")
      nextOut[id] = evalConstWithOverride(id, e.control_behavior);
    else if (e.name === "arithmetic-combinator")
      nextOut[id] = evalArith(e.control_behavior, r, g);
    else if (e.name === "decider-combinator")
      nextOut[id] = evalDecider(e.control_behavior, r, g);
    else if (e.name === "selector-combinator")
      nextOut[id] = evalSelector(e.control_behavior, r, g, state.tick);
    else
      nextOut[id] = overrides[id] ?? {};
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

// src/components/BusEditor.vue
import { defineVaporComponent as _defineVaporComponent } from "vue";
import { setStaticTemplateRef as _setStaticTemplateRef, template as _template } from "vue";
import { onMounted, onUnmounted, ref, watch } from "vue";

// node_modules/@marijn/find-cluster-break/src/index.js
var rangeFrom = [];
var rangeTo = [];
(() => {
  let numbers = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,1n,9,16,o,,x,1i,3,,i,,7,a,2,t,3,1k,,,7,2,2,2,3,9,,a,2,q,,2,3,1k,,,5,4,2,2,3,3,,u,2,3,,b,3,1k,,,8,,3,,3,k,2,m,6,,3,1k,,,7,2,2,2,3,7,3,a,2,u,,1n,5,3,3,,4,9,,14,5,1j,,,7,,3,,4,7,2,b,2,t,3,1k,,,7,,3,,4,7,2,b,2,f,,c,4,1j,2,,7,,3,,4,9,,a,2,t,3,1y,,4,6,,,,8,i,2,1p,,,8,c,8,2q,,,a,b,7,21,2,r,,,,,,4,2,1d,k,,2,5,b,,10,9,,2u,b,,6,n,4,4,3,g,4,d,,,3,6,,f,,jj,3,qa,4,s,3,t,2,u,2,1s,w,9,,19,3,,,39,2,y,,3a,c,4,c,63,5,1l,a,,,,,2,o,2,,1c,1a,2,c,k,5,1b,h,12,9,c,3,u,d,1k,e,1c,k,48,3,,l,4,,6,,2,3,5i,1s,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,n,5,4,,2b,2,1e,i,q,i,d,,12,8,p,d,18,4,1b,e,10,,1v,e,c,,8,2,1a,,1f,,,3,2,2,5,2,,,15,5,5,2,6k,8,,2,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,1t,5,8t,2,25,6,1y,b,1d,4,3e,3,1h,f,15,,2,2,a,4,19,b,7,,1p,3,10,e,g,2,18,,c,3,1c,e,8,4,,2,2k,c,6,,2,,4d,c,l,4,1j,2,,7,2,2,2,3,9,,a,2,2,7,3,5,1v,9,,,2,,,4,,5,,,e,2,2a,i,n,,29,k,6j,7,2,9,r,2,2a,h,2y,d,2t,3,2,a,74,f,6t,6,,2,2,4,,,,2,3x,7,2,7,3,,s,a,14,7,,4,8,,9,b,1a,g,5i,8,5j,8,,8,2a,m,,e,3e,6,3,,,2,,7,,,1u,5,,2,,5,9n,4,9,2,,,1c,7,3,5,n,,44l,,6,f,8ug,i,1xc,5,1n,7,t4,,,1j,7,4,29,,b,2,f57,2,3mp,1a,2,n,f2,5,3,6,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,2s,,4g,7,af,,1p,4,e4,4,72,2,6r,,2,,7,2,5,,d6,7,31,7,240,5".split(",").map((s) => s ? parseInt(s, 36) : 1);
  for (let i = 0, n = 0;i < numbers.length; i++)
    (i % 2 ? rangeTo : rangeFrom).push(n = n + numbers[i]);
})();
function isExtendingChar(code) {
  if (code < 768)
    return false;
  for (let from = 0, to = rangeFrom.length;; ) {
    let mid = from + to >> 1;
    if (code < rangeFrom[mid])
      to = mid;
    else if (code >= rangeTo[mid])
      from = mid + 1;
    else
      return true;
    if (from == to)
      return false;
  }
}
function isRegionalIndicator(code) {
  return code >= 127462 && code <= 127487;
}
var ZWJ = 8205;
function findClusterBreak(str, pos, forward = true, includeExtending = true) {
  return (forward ? nextClusterBreak : prevClusterBreak)(str, pos, includeExtending);
}
function nextClusterBreak(str, pos, includeExtending) {
  if (pos == str.length)
    return pos;
  if (pos && surrogateLow(str.charCodeAt(pos)) && surrogateHigh(str.charCodeAt(pos - 1)))
    pos--;
  let prev = codePointAt(str, pos);
  pos += codePointSize(prev);
  while (pos < str.length) {
    let next = codePointAt(str, pos);
    if (prev == ZWJ || next == ZWJ || includeExtending && isExtendingChar(next)) {
      pos += codePointSize(next);
      prev = next;
    } else if (isRegionalIndicator(next)) {
      let countBefore = 0, i = pos - 2;
      while (i >= 0 && isRegionalIndicator(codePointAt(str, i))) {
        countBefore++;
        i -= 2;
      }
      if (countBefore % 2 == 0)
        break;
      else
        pos += 2;
    } else {
      break;
    }
  }
  return pos;
}
function prevClusterBreak(str, pos, includeExtending) {
  while (pos > 1) {
    let found = nextClusterBreak(str, pos - 2, includeExtending);
    if (found < pos)
      return found;
    pos--;
  }
  return 0;
}
function codePointAt(str, pos) {
  let code0 = str.charCodeAt(pos);
  if (!surrogateHigh(code0) || pos + 1 == str.length)
    return code0;
  let code1 = str.charCodeAt(pos + 1);
  if (!surrogateLow(code1))
    return code0;
  return (code0 - 55296 << 10) + (code1 - 56320) + 65536;
}
function surrogateLow(ch) {
  return ch >= 56320 && ch < 57344;
}
function surrogateHigh(ch) {
  return ch >= 55296 && ch < 56320;
}
function codePointSize(code) {
  return code < 65536 ? 1 : 2;
}

// node_modules/@codemirror/state/dist/index.js
class Text {
  lineAt(pos) {
    if (pos < 0 || pos > this.length)
      throw new RangeError(`Invalid position ${pos} in document of length ${this.length}`);
    return this.lineInner(pos, false, 1, 0);
  }
  line(n) {
    if (n < 1 || n > this.lines)
      throw new RangeError(`Invalid line number ${n} in ${this.lines}-line document`);
    return this.lineInner(n, true, 1, 0);
  }
  replace(from, to, text) {
    [from, to] = clip(this, from, to);
    let parts = [];
    this.decompose(0, from, parts, 2);
    if (text.length)
      text.decompose(0, text.length, parts, 1 | 2);
    this.decompose(to, this.length, parts, 1);
    return TextNode.from(parts, this.length - (to - from) + text.length);
  }
  append(other) {
    return this.replace(this.length, this.length, other);
  }
  slice(from, to = this.length) {
    [from, to] = clip(this, from, to);
    let parts = [];
    this.decompose(from, to, parts, 0);
    return TextNode.from(parts, to - from);
  }
  eq(other) {
    if (other == this)
      return true;
    if (other.length != this.length || other.lines != this.lines)
      return false;
    let start = this.scanIdentical(other, 1), end = this.length - this.scanIdentical(other, -1);
    let a = new RawTextCursor(this), b = new RawTextCursor(other);
    for (let skip = start, pos = start;; ) {
      a.next(skip);
      b.next(skip);
      skip = 0;
      if (a.lineBreak != b.lineBreak || a.done != b.done || a.value != b.value)
        return false;
      pos += a.value.length;
      if (a.done || pos >= end)
        return true;
    }
  }
  iter(dir = 1) {
    return new RawTextCursor(this, dir);
  }
  iterRange(from, to = this.length) {
    return new PartialTextCursor(this, from, to);
  }
  iterLines(from, to) {
    let inner;
    if (from == null) {
      inner = this.iter();
    } else {
      if (to == null)
        to = this.lines + 1;
      let start = this.line(from).from;
      inner = this.iterRange(start, Math.max(start, to == this.lines + 1 ? this.length : to <= 1 ? 0 : this.line(to - 1).to));
    }
    return new LineCursor(inner);
  }
  toString() {
    return this.sliceString(0);
  }
  toJSON() {
    let lines = [];
    this.flatten(lines);
    return lines;
  }
  constructor() {}
  static of(text) {
    if (text.length == 0)
      throw new RangeError("A document must have at least one line");
    if (text.length == 1 && !text[0])
      return Text.empty;
    return text.length <= 32 ? new TextLeaf(text) : TextNode.from(TextLeaf.split(text, []));
  }
}

class TextLeaf extends Text {
  constructor(text, length = textLength(text)) {
    super();
    this.text = text;
    this.length = length;
  }
  get lines() {
    return this.text.length;
  }
  get children() {
    return null;
  }
  lineInner(target, isLine, line, offset) {
    for (let i = 0;; i++) {
      let string = this.text[i], end = offset + string.length;
      if ((isLine ? line : end) >= target)
        return new Line(offset, end, line, string);
      offset = end + 1;
      line++;
    }
  }
  decompose(from, to, target, open) {
    let text = from <= 0 && to >= this.length ? this : new TextLeaf(sliceText(this.text, from, to), Math.min(to, this.length) - Math.max(0, from));
    if (open & 1) {
      let prev = target.pop();
      let joined = appendText(text.text, prev.text.slice(), 0, text.length);
      if (joined.length <= 32) {
        target.push(new TextLeaf(joined, prev.length + text.length));
      } else {
        let mid = joined.length >> 1;
        target.push(new TextLeaf(joined.slice(0, mid)), new TextLeaf(joined.slice(mid)));
      }
    } else {
      target.push(text);
    }
  }
  replace(from, to, text) {
    if (!(text instanceof TextLeaf))
      return super.replace(from, to, text);
    [from, to] = clip(this, from, to);
    let lines = appendText(this.text, appendText(text.text, sliceText(this.text, 0, from)), to);
    let newLen = this.length + text.length - (to - from);
    if (lines.length <= 32)
      return new TextLeaf(lines, newLen);
    return TextNode.from(TextLeaf.split(lines, []), newLen);
  }
  sliceString(from, to = this.length, lineSep = `
`) {
    [from, to] = clip(this, from, to);
    let result = "";
    for (let pos = 0, i = 0;pos <= to && i < this.text.length; i++) {
      let line = this.text[i], end = pos + line.length;
      if (pos > from && i)
        result += lineSep;
      if (from < end && to > pos)
        result += line.slice(Math.max(0, from - pos), to - pos);
      pos = end + 1;
    }
    return result;
  }
  flatten(target) {
    for (let line of this.text)
      target.push(line);
  }
  scanIdentical() {
    return 0;
  }
  static split(text, target) {
    let part = [], len = -1;
    for (let line of text) {
      part.push(line);
      len += line.length + 1;
      if (part.length == 32) {
        target.push(new TextLeaf(part, len));
        part = [];
        len = -1;
      }
    }
    if (len > -1)
      target.push(new TextLeaf(part, len));
    return target;
  }
}

class TextNode extends Text {
  constructor(children, length) {
    super();
    this.children = children;
    this.length = length;
    this.lines = 0;
    for (let child of children)
      this.lines += child.lines;
  }
  lineInner(target, isLine, line, offset) {
    for (let i = 0;; i++) {
      let child = this.children[i], end = offset + child.length, endLine = line + child.lines - 1;
      if ((isLine ? endLine : end) >= target)
        return child.lineInner(target, isLine, line, offset);
      offset = end + 1;
      line = endLine + 1;
    }
  }
  decompose(from, to, target, open) {
    for (let i = 0, pos = 0;pos <= to && i < this.children.length; i++) {
      let child = this.children[i], end = pos + child.length;
      if (from <= end && to >= pos) {
        let childOpen = open & ((pos <= from ? 1 : 0) | (end >= to ? 2 : 0));
        if (pos >= from && end <= to && !childOpen)
          target.push(child);
        else
          child.decompose(from - pos, to - pos, target, childOpen);
      }
      pos = end + 1;
    }
  }
  replace(from, to, text) {
    [from, to] = clip(this, from, to);
    if (text.lines < this.lines)
      for (let i = 0, pos = 0;i < this.children.length; i++) {
        let child = this.children[i], end = pos + child.length;
        if (from >= pos && to <= end) {
          let updated = child.replace(from - pos, to - pos, text);
          let totalLines = this.lines - child.lines + updated.lines;
          if (updated.lines < totalLines >> 5 - 1 && updated.lines > totalLines >> 5 + 1) {
            let copy = this.children.slice();
            copy[i] = updated;
            return new TextNode(copy, this.length - (to - from) + text.length);
          }
          return super.replace(pos, end, updated);
        }
        pos = end + 1;
      }
    return super.replace(from, to, text);
  }
  sliceString(from, to = this.length, lineSep = `
`) {
    [from, to] = clip(this, from, to);
    let result = "";
    for (let i = 0, pos = 0;i < this.children.length && pos <= to; i++) {
      let child = this.children[i], end = pos + child.length;
      if (pos > from && i)
        result += lineSep;
      if (from < end && to > pos)
        result += child.sliceString(from - pos, to - pos, lineSep);
      pos = end + 1;
    }
    return result;
  }
  flatten(target) {
    for (let child of this.children)
      child.flatten(target);
  }
  scanIdentical(other, dir) {
    if (!(other instanceof TextNode))
      return 0;
    let length = 0;
    let [iA, iB, eA, eB] = dir > 0 ? [0, 0, this.children.length, other.children.length] : [this.children.length - 1, other.children.length - 1, -1, -1];
    for (;; iA += dir, iB += dir) {
      if (iA == eA || iB == eB)
        return length;
      let chA = this.children[iA], chB = other.children[iB];
      if (chA != chB)
        return length + chA.scanIdentical(chB, dir);
      length += chA.length + 1;
    }
  }
  static from(children, length = children.reduce((l, ch) => l + ch.length + 1, -1)) {
    let lines = 0;
    for (let ch of children)
      lines += ch.lines;
    if (lines < 32) {
      let flat = [];
      for (let ch of children)
        ch.flatten(flat);
      return new TextLeaf(flat, length);
    }
    let chunk = Math.max(32, lines >> 5), maxChunk = chunk << 1, minChunk = chunk >> 1;
    let chunked = [], currentLines = 0, currentLen = -1, currentChunk = [];
    function add(child) {
      let last;
      if (child.lines > maxChunk && child instanceof TextNode) {
        for (let node of child.children)
          add(node);
      } else if (child.lines > minChunk && (currentLines > minChunk || !currentLines)) {
        flush();
        chunked.push(child);
      } else if (child instanceof TextLeaf && currentLines && (last = currentChunk[currentChunk.length - 1]) instanceof TextLeaf && child.lines + last.lines <= 32) {
        currentLines += child.lines;
        currentLen += child.length + 1;
        currentChunk[currentChunk.length - 1] = new TextLeaf(last.text.concat(child.text), last.length + 1 + child.length);
      } else {
        if (currentLines + child.lines > chunk)
          flush();
        currentLines += child.lines;
        currentLen += child.length + 1;
        currentChunk.push(child);
      }
    }
    function flush() {
      if (currentLines == 0)
        return;
      chunked.push(currentChunk.length == 1 ? currentChunk[0] : TextNode.from(currentChunk, currentLen));
      currentLen = -1;
      currentLines = currentChunk.length = 0;
    }
    for (let child of children)
      add(child);
    flush();
    return chunked.length == 1 ? chunked[0] : new TextNode(chunked, length);
  }
}
Text.empty = /* @__PURE__ */ new TextLeaf([""], 0);
function textLength(text) {
  let length = -1;
  for (let line of text)
    length += line.length + 1;
  return length;
}
function appendText(text, target, from = 0, to = 1e9) {
  for (let pos = 0, i = 0, first = true;i < text.length && pos <= to; i++) {
    let line = text[i], end = pos + line.length;
    if (end >= from) {
      if (end > to)
        line = line.slice(0, to - pos);
      if (pos < from)
        line = line.slice(from - pos);
      if (first) {
        target[target.length - 1] += line;
        first = false;
      } else
        target.push(line);
    }
    pos = end + 1;
  }
  return target;
}
function sliceText(text, from, to) {
  return appendText(text, [""], from, to);
}

class RawTextCursor {
  constructor(text, dir = 1) {
    this.dir = dir;
    this.done = false;
    this.lineBreak = false;
    this.value = "";
    this.nodes = [text];
    this.offsets = [dir > 0 ? 1 : (text instanceof TextLeaf ? text.text.length : text.children.length) << 1];
  }
  nextInner(skip, dir) {
    this.done = this.lineBreak = false;
    for (;; ) {
      let last = this.nodes.length - 1;
      let top = this.nodes[last], offsetValue = this.offsets[last], offset = offsetValue >> 1;
      let size = top instanceof TextLeaf ? top.text.length : top.children.length;
      if (offset == (dir > 0 ? size : 0)) {
        if (last == 0) {
          this.done = true;
          this.value = "";
          return this;
        }
        if (dir > 0)
          this.offsets[last - 1]++;
        this.nodes.pop();
        this.offsets.pop();
      } else if ((offsetValue & 1) == (dir > 0 ? 0 : 1)) {
        this.offsets[last] += dir;
        if (skip == 0) {
          this.lineBreak = true;
          this.value = `
`;
          return this;
        }
        skip--;
      } else if (top instanceof TextLeaf) {
        let next = top.text[offset + (dir < 0 ? -1 : 0)];
        this.offsets[last] += dir;
        if (next.length > Math.max(0, skip)) {
          this.value = skip == 0 ? next : dir > 0 ? next.slice(skip) : next.slice(0, next.length - skip);
          return this;
        }
        skip -= next.length;
      } else {
        let next = top.children[offset + (dir < 0 ? -1 : 0)];
        if (skip > next.length) {
          skip -= next.length;
          this.offsets[last] += dir;
        } else {
          if (dir < 0)
            this.offsets[last]--;
          this.nodes.push(next);
          this.offsets.push(dir > 0 ? 1 : (next instanceof TextLeaf ? next.text.length : next.children.length) << 1);
        }
      }
    }
  }
  next(skip = 0) {
    if (skip < 0) {
      this.nextInner(-skip, -this.dir);
      skip = this.value.length;
    }
    return this.nextInner(skip, this.dir);
  }
}

class PartialTextCursor {
  constructor(text, start, end) {
    this.value = "";
    this.done = false;
    this.cursor = new RawTextCursor(text, start > end ? -1 : 1);
    this.pos = start > end ? text.length : 0;
    this.from = Math.min(start, end);
    this.to = Math.max(start, end);
  }
  nextInner(skip, dir) {
    if (dir < 0 ? this.pos <= this.from : this.pos >= this.to) {
      this.value = "";
      this.done = true;
      return this;
    }
    skip += Math.max(0, dir < 0 ? this.pos - this.to : this.from - this.pos);
    let limit = dir < 0 ? this.pos - this.from : this.to - this.pos;
    if (skip > limit)
      skip = limit;
    limit -= skip;
    let { value } = this.cursor.next(skip);
    this.pos += (value.length + skip) * dir;
    this.value = value.length <= limit ? value : dir < 0 ? value.slice(value.length - limit) : value.slice(0, limit);
    this.done = !this.value;
    return this;
  }
  next(skip = 0) {
    if (skip < 0)
      skip = Math.max(skip, this.from - this.pos);
    else if (skip > 0)
      skip = Math.min(skip, this.to - this.pos);
    return this.nextInner(skip, this.cursor.dir);
  }
  get lineBreak() {
    return this.cursor.lineBreak && this.value != "";
  }
}

class LineCursor {
  constructor(inner) {
    this.inner = inner;
    this.afterBreak = true;
    this.value = "";
    this.done = false;
  }
  next(skip = 0) {
    let { done, lineBreak, value } = this.inner.next(skip);
    if (done && this.afterBreak) {
      this.value = "";
      this.afterBreak = false;
    } else if (done) {
      this.done = true;
      this.value = "";
    } else if (lineBreak) {
      if (this.afterBreak) {
        this.value = "";
      } else {
        this.afterBreak = true;
        this.next();
      }
    } else {
      this.value = value;
      this.afterBreak = false;
    }
    return this;
  }
  get lineBreak() {
    return false;
  }
}
if (typeof Symbol != "undefined") {
  Text.prototype[Symbol.iterator] = function() {
    return this.iter();
  };
  RawTextCursor.prototype[Symbol.iterator] = PartialTextCursor.prototype[Symbol.iterator] = LineCursor.prototype[Symbol.iterator] = function() {
    return this;
  };
}

class Line {
  constructor(from, to, number, text) {
    this.from = from;
    this.to = to;
    this.number = number;
    this.text = text;
  }
  get length() {
    return this.to - this.from;
  }
}
function clip(text, from, to) {
  from = Math.max(0, Math.min(text.length, from));
  return [from, Math.max(from, Math.min(text.length, to))];
}
function findClusterBreak2(str, pos, forward = true, includeExtending = true) {
  return findClusterBreak(str, pos, forward, includeExtending);
}
function surrogateLow2(ch) {
  return ch >= 56320 && ch < 57344;
}
function surrogateHigh2(ch) {
  return ch >= 55296 && ch < 56320;
}
function codePointAt2(str, pos) {
  let code0 = str.charCodeAt(pos);
  if (!surrogateHigh2(code0) || pos + 1 == str.length)
    return code0;
  let code1 = str.charCodeAt(pos + 1);
  if (!surrogateLow2(code1))
    return code0;
  return (code0 - 55296 << 10) + (code1 - 56320) + 65536;
}
function fromCodePoint(code) {
  if (code <= 65535)
    return String.fromCharCode(code);
  code -= 65536;
  return String.fromCharCode((code >> 10) + 55296, (code & 1023) + 56320);
}
function codePointSize2(code) {
  return code < 65536 ? 1 : 2;
}
var DefaultSplit = /\r\n?|\n/;
var MapMode = /* @__PURE__ */ function(MapMode) {
  MapMode[MapMode["Simple"] = 0] = "Simple";
  MapMode[MapMode["TrackDel"] = 1] = "TrackDel";
  MapMode[MapMode["TrackBefore"] = 2] = "TrackBefore";
  MapMode[MapMode["TrackAfter"] = 3] = "TrackAfter";
  return MapMode;
}(MapMode || (MapMode = {}));

class ChangeDesc {
  constructor(sections) {
    this.sections = sections;
  }
  get length() {
    let result = 0;
    for (let i = 0;i < this.sections.length; i += 2)
      result += this.sections[i];
    return result;
  }
  get newLength() {
    let result = 0;
    for (let i = 0;i < this.sections.length; i += 2) {
      let ins = this.sections[i + 1];
      result += ins < 0 ? this.sections[i] : ins;
    }
    return result;
  }
  get empty() {
    return this.sections.length == 0 || this.sections.length == 2 && this.sections[1] < 0;
  }
  iterGaps(f) {
    for (let i = 0, posA = 0, posB = 0;i < this.sections.length; ) {
      let len = this.sections[i++], ins = this.sections[i++];
      if (ins < 0) {
        f(posA, posB, len);
        posB += len;
      } else {
        posB += ins;
      }
      posA += len;
    }
  }
  iterChangedRanges(f, individual = false) {
    iterChanges(this, f, individual);
  }
  get invertedDesc() {
    let sections = [];
    for (let i = 0;i < this.sections.length; ) {
      let len = this.sections[i++], ins = this.sections[i++];
      if (ins < 0)
        sections.push(len, ins);
      else
        sections.push(ins, len);
    }
    return new ChangeDesc(sections);
  }
  composeDesc(other) {
    return this.empty ? other : other.empty ? this : composeSets(this, other);
  }
  mapDesc(other, before = false) {
    return other.empty ? this : mapSet(this, other, before);
  }
  mapPos(pos, assoc = -1, mode = MapMode.Simple) {
    let posA = 0, posB = 0;
    for (let i = 0;i < this.sections.length; ) {
      let len = this.sections[i++], ins = this.sections[i++], endA = posA + len;
      if (ins < 0) {
        if (endA > pos)
          return posB + (pos - posA);
        posB += len;
      } else {
        if (mode != MapMode.Simple && endA >= pos && (mode == MapMode.TrackDel && posA < pos && endA > pos || mode == MapMode.TrackBefore && posA < pos || mode == MapMode.TrackAfter && endA > pos))
          return null;
        if (endA > pos || endA == pos && assoc < 0 && !len)
          return pos == posA || assoc < 0 ? posB : posB + ins;
        posB += ins;
      }
      posA = endA;
    }
    if (pos > posA)
      throw new RangeError(`Position ${pos} is out of range for changeset of length ${posA}`);
    return posB;
  }
  touchesRange(from, to = from) {
    for (let i = 0, pos = 0;i < this.sections.length && pos <= to; ) {
      let len = this.sections[i++], ins = this.sections[i++], end = pos + len;
      if (ins >= 0 && pos <= to && end >= from)
        return pos < from && end > to ? "cover" : true;
      pos = end;
    }
    return false;
  }
  toString() {
    let result = "";
    for (let i = 0;i < this.sections.length; ) {
      let len = this.sections[i++], ins = this.sections[i++];
      result += (result ? " " : "") + len + (ins >= 0 ? ":" + ins : "");
    }
    return result;
  }
  toJSON() {
    return this.sections;
  }
  static fromJSON(json) {
    if (!Array.isArray(json) || json.length % 2 || json.some((a) => typeof a != "number"))
      throw new RangeError("Invalid JSON representation of ChangeDesc");
    return new ChangeDesc(json);
  }
  static create(sections) {
    return new ChangeDesc(sections);
  }
}

class ChangeSet extends ChangeDesc {
  constructor(sections, inserted) {
    super(sections);
    this.inserted = inserted;
  }
  apply(doc) {
    if (this.length != doc.length)
      throw new RangeError("Applying change set to a document with the wrong length");
    iterChanges(this, (fromA, toA, fromB, _toB, text) => doc = doc.replace(fromB, fromB + (toA - fromA), text), false);
    return doc;
  }
  mapDesc(other, before = false) {
    return mapSet(this, other, before, true);
  }
  invert(doc) {
    let sections = this.sections.slice(), inserted = [];
    for (let i = 0, pos = 0;i < sections.length; i += 2) {
      let len = sections[i], ins = sections[i + 1];
      if (ins >= 0) {
        sections[i] = ins;
        sections[i + 1] = len;
        let index = i >> 1;
        while (inserted.length < index)
          inserted.push(Text.empty);
        inserted.push(len ? doc.slice(pos, pos + len) : Text.empty);
      }
      pos += len;
    }
    return new ChangeSet(sections, inserted);
  }
  compose(other) {
    return this.empty ? other : other.empty ? this : composeSets(this, other, true);
  }
  map(other, before = false) {
    return other.empty ? this : mapSet(this, other, before, true);
  }
  iterChanges(f, individual = false) {
    iterChanges(this, f, individual);
  }
  get desc() {
    return ChangeDesc.create(this.sections);
  }
  filter(ranges) {
    let resultSections = [], resultInserted = [], filteredSections = [];
    let iter = new SectionIter(this);
    done:
      for (let i = 0, pos = 0;; ) {
        let next = i == ranges.length ? 1e9 : ranges[i++];
        while (pos < next || pos == next && iter.len == 0) {
          if (iter.done)
            break done;
          let len = Math.min(iter.len, next - pos);
          addSection(filteredSections, len, -1);
          let ins = iter.ins == -1 ? -1 : iter.off == 0 ? iter.ins : 0;
          addSection(resultSections, len, ins);
          if (ins > 0)
            addInsert(resultInserted, resultSections, iter.text);
          iter.forward(len);
          pos += len;
        }
        let end = ranges[i++];
        while (pos < end) {
          if (iter.done)
            break done;
          let len = Math.min(iter.len, end - pos);
          addSection(resultSections, len, -1);
          addSection(filteredSections, len, iter.ins == -1 ? -1 : iter.off == 0 ? iter.ins : 0);
          iter.forward(len);
          pos += len;
        }
      }
    return {
      changes: new ChangeSet(resultSections, resultInserted),
      filtered: ChangeDesc.create(filteredSections)
    };
  }
  toJSON() {
    let parts = [];
    for (let i = 0;i < this.sections.length; i += 2) {
      let len = this.sections[i], ins = this.sections[i + 1];
      if (ins < 0)
        parts.push(len);
      else if (ins == 0)
        parts.push([len]);
      else
        parts.push([len].concat(this.inserted[i >> 1].toJSON()));
    }
    return parts;
  }
  static of(changes, length, lineSep) {
    let sections = [], inserted = [], pos = 0;
    let total = null;
    function flush(force = false) {
      if (!force && !sections.length)
        return;
      if (pos < length)
        addSection(sections, length - pos, -1);
      let set = new ChangeSet(sections, inserted);
      total = total ? total.compose(set.map(total)) : set;
      sections = [];
      inserted = [];
      pos = 0;
    }
    function process(spec) {
      if (Array.isArray(spec)) {
        for (let sub of spec)
          process(sub);
      } else if (spec instanceof ChangeSet) {
        if (spec.length != length)
          throw new RangeError(`Mismatched change set length (got ${spec.length}, expected ${length})`);
        flush();
        total = total ? total.compose(spec.map(total)) : spec;
      } else {
        let { from, to = from, insert } = spec;
        if (from > to || from < 0 || to > length)
          throw new RangeError(`Invalid change range ${from} to ${to} (in doc of length ${length})`);
        let insText = !insert ? Text.empty : typeof insert == "string" ? Text.of(insert.split(lineSep || DefaultSplit)) : insert;
        let insLen = insText.length;
        if (from == to && insLen == 0)
          return;
        if (from < pos)
          flush();
        if (from > pos)
          addSection(sections, from - pos, -1);
        addSection(sections, to - from, insLen);
        addInsert(inserted, sections, insText);
        pos = to;
      }
    }
    process(changes);
    flush(!total);
    return total;
  }
  static empty(length) {
    return new ChangeSet(length ? [length, -1] : [], []);
  }
  static fromJSON(json) {
    if (!Array.isArray(json))
      throw new RangeError("Invalid JSON representation of ChangeSet");
    let sections = [], inserted = [];
    for (let i = 0;i < json.length; i++) {
      let part = json[i];
      if (typeof part == "number") {
        sections.push(part, -1);
      } else if (!Array.isArray(part) || typeof part[0] != "number" || part.some((e, i) => i && typeof e != "string")) {
        throw new RangeError("Invalid JSON representation of ChangeSet");
      } else if (part.length == 1) {
        sections.push(part[0], 0);
      } else {
        while (inserted.length < i)
          inserted.push(Text.empty);
        inserted[i] = Text.of(part.slice(1));
        sections.push(part[0], inserted[i].length);
      }
    }
    return new ChangeSet(sections, inserted);
  }
  static createSet(sections, inserted) {
    return new ChangeSet(sections, inserted);
  }
}
function addSection(sections, len, ins, forceJoin = false) {
  if (len == 0 && ins <= 0)
    return;
  let last = sections.length - 2;
  if (last >= 0 && ins <= 0 && ins == sections[last + 1])
    sections[last] += len;
  else if (last >= 0 && len == 0 && sections[last] == 0)
    sections[last + 1] += ins;
  else if (forceJoin) {
    sections[last] += len;
    sections[last + 1] += ins;
  } else
    sections.push(len, ins);
}
function addInsert(values, sections, value) {
  if (value.length == 0)
    return;
  let index = sections.length - 2 >> 1;
  if (index < values.length) {
    values[values.length - 1] = values[values.length - 1].append(value);
  } else {
    while (values.length < index)
      values.push(Text.empty);
    values.push(value);
  }
}
function iterChanges(desc, f, individual) {
  let inserted = desc.inserted;
  for (let posA = 0, posB = 0, i = 0;i < desc.sections.length; ) {
    let len = desc.sections[i++], ins = desc.sections[i++];
    if (ins < 0) {
      posA += len;
      posB += len;
    } else {
      let endA = posA, endB = posB, text = Text.empty;
      for (;; ) {
        endA += len;
        endB += ins;
        if (ins && inserted)
          text = text.append(inserted[i - 2 >> 1]);
        if (individual || i == desc.sections.length || desc.sections[i + 1] < 0)
          break;
        len = desc.sections[i++];
        ins = desc.sections[i++];
      }
      f(posA, endA, posB, endB, text);
      posA = endA;
      posB = endB;
    }
  }
}
function mapSet(setA, setB, before, mkSet = false) {
  let sections = [], insert = mkSet ? [] : null;
  let a = new SectionIter(setA), b = new SectionIter(setB);
  for (let inserted = -1;; ) {
    if (a.done && b.len || b.done && a.len) {
      throw new Error("Mismatched change set lengths");
    } else if (a.ins == -1 && b.ins == -1) {
      let len = Math.min(a.len, b.len);
      addSection(sections, len, -1);
      a.forward(len);
      b.forward(len);
    } else if (b.ins >= 0 && (a.ins < 0 || inserted == a.i || a.off == 0 && (b.len < a.len || b.len == a.len && !before))) {
      let len = b.len;
      addSection(sections, b.ins, -1);
      while (len) {
        let piece = Math.min(a.len, len);
        if (a.ins >= 0 && inserted < a.i && a.len <= piece) {
          addSection(sections, 0, a.ins);
          if (insert)
            addInsert(insert, sections, a.text);
          inserted = a.i;
        }
        a.forward(piece);
        len -= piece;
      }
      b.next();
    } else if (a.ins >= 0) {
      let len = 0, left = a.len;
      while (left) {
        if (b.ins == -1) {
          let piece = Math.min(left, b.len);
          len += piece;
          left -= piece;
          b.forward(piece);
        } else if (b.ins == 0 && b.len < left) {
          left -= b.len;
          b.next();
        } else {
          break;
        }
      }
      addSection(sections, len, inserted < a.i ? a.ins : 0);
      if (insert && inserted < a.i)
        addInsert(insert, sections, a.text);
      inserted = a.i;
      a.forward(a.len - left);
    } else if (a.done && b.done) {
      return insert ? ChangeSet.createSet(sections, insert) : ChangeDesc.create(sections);
    } else {
      throw new Error("Mismatched change set lengths");
    }
  }
}
function composeSets(setA, setB, mkSet = false) {
  let sections = [];
  let insert = mkSet ? [] : null;
  let a = new SectionIter(setA), b = new SectionIter(setB);
  for (let open = false;; ) {
    if (a.done && b.done) {
      return insert ? ChangeSet.createSet(sections, insert) : ChangeDesc.create(sections);
    } else if (a.ins == 0) {
      addSection(sections, a.len, 0, open);
      a.next();
    } else if (b.len == 0 && !b.done) {
      addSection(sections, 0, b.ins, open);
      if (insert)
        addInsert(insert, sections, b.text);
      b.next();
    } else if (a.done || b.done) {
      throw new Error("Mismatched change set lengths");
    } else {
      let len = Math.min(a.len2, b.len), sectionLen = sections.length;
      if (a.ins == -1) {
        let insB = b.ins == -1 ? -1 : b.off ? 0 : b.ins;
        addSection(sections, len, insB, open);
        if (insert && insB)
          addInsert(insert, sections, b.text);
      } else if (b.ins == -1) {
        addSection(sections, a.off ? 0 : a.len, len, open);
        if (insert)
          addInsert(insert, sections, a.textBit(len));
      } else {
        addSection(sections, a.off ? 0 : a.len, b.off ? 0 : b.ins, open);
        if (insert && !b.off)
          addInsert(insert, sections, b.text);
      }
      open = (a.ins > len || b.ins >= 0 && b.len > len) && (open || sections.length > sectionLen);
      a.forward2(len);
      b.forward(len);
    }
  }
}

class SectionIter {
  constructor(set) {
    this.set = set;
    this.i = 0;
    this.next();
  }
  next() {
    let { sections } = this.set;
    if (this.i < sections.length) {
      this.len = sections[this.i++];
      this.ins = sections[this.i++];
    } else {
      this.len = 0;
      this.ins = -2;
    }
    this.off = 0;
  }
  get done() {
    return this.ins == -2;
  }
  get len2() {
    return this.ins < 0 ? this.len : this.ins;
  }
  get text() {
    let { inserted } = this.set, index = this.i - 2 >> 1;
    return index >= inserted.length ? Text.empty : inserted[index];
  }
  textBit(len) {
    let { inserted } = this.set, index = this.i - 2 >> 1;
    return index >= inserted.length && !len ? Text.empty : inserted[index].slice(this.off, len == null ? undefined : this.off + len);
  }
  forward(len) {
    if (len == this.len)
      this.next();
    else {
      this.len -= len;
      this.off += len;
    }
  }
  forward2(len) {
    if (this.ins == -1)
      this.forward(len);
    else if (len == this.ins)
      this.next();
    else {
      this.ins -= len;
      this.off += len;
    }
  }
}

class SelectionRange {
  constructor(from, to, flags, goalColumn) {
    this.from = from;
    this.to = to;
    this.flags = flags;
    this.goalColumn = goalColumn;
  }
  get anchor() {
    return this.flags & 32 ? this.to : this.from;
  }
  get head() {
    return this.flags & 32 ? this.from : this.to;
  }
  get empty() {
    return this.from == this.to;
  }
  get assoc() {
    return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0;
  }
  get undirectional() {
    return (this.flags & 64) > 0;
  }
  get bidiLevel() {
    let level = this.flags & 7;
    return level == 7 ? null : level;
  }
  map(change, assoc = -1) {
    let from, to;
    if (this.empty) {
      from = to = change.mapPos(this.from, assoc);
    } else {
      from = change.mapPos(this.from, 1);
      to = change.mapPos(this.to, -1);
    }
    return from == this.from && to == this.to ? this : new SelectionRange(from, to, this.flags, this.goalColumn);
  }
  extend(from, to = from, assoc = 0) {
    if (from <= this.anchor && to >= this.anchor)
      return EditorSelection.range(from, to, undefined, undefined, assoc);
    let head = Math.abs(from - this.anchor) > Math.abs(to - this.anchor) ? from : to;
    return EditorSelection.range(this.anchor, head, undefined, undefined, assoc);
  }
  eq(other, includeAssoc = false) {
    return this.anchor == other.anchor && this.head == other.head && this.goalColumn == other.goalColumn && (!includeAssoc || !this.empty || this.assoc == other.assoc);
  }
  toJSON() {
    return { anchor: this.anchor, head: this.head };
  }
  static fromJSON(json) {
    if (!json || typeof json.anchor != "number" || typeof json.head != "number")
      throw new RangeError("Invalid JSON representation for SelectionRange");
    return EditorSelection.range(json.anchor, json.head);
  }
  static create(from, to, flags, goalColumn) {
    return new SelectionRange(from, to, flags, goalColumn);
  }
}

class EditorSelection {
  constructor(ranges, mainIndex) {
    this.ranges = ranges;
    this.mainIndex = mainIndex;
  }
  map(change, assoc = -1) {
    if (change.empty)
      return this;
    return EditorSelection.create(this.ranges.map((r) => r.map(change, assoc)), this.mainIndex);
  }
  eq(other, includeAssoc = false) {
    if (this.ranges.length != other.ranges.length || this.mainIndex != other.mainIndex)
      return false;
    for (let i = 0;i < this.ranges.length; i++)
      if (!this.ranges[i].eq(other.ranges[i], includeAssoc))
        return false;
    return true;
  }
  get main() {
    return this.ranges[this.mainIndex];
  }
  asSingle() {
    return this.ranges.length == 1 ? this : new EditorSelection([this.main], 0);
  }
  addRange(range, main = true) {
    return EditorSelection.create([range].concat(this.ranges), main ? 0 : this.mainIndex + 1);
  }
  replaceRange(range, which = this.mainIndex) {
    let ranges = this.ranges.slice();
    ranges[which] = range;
    return EditorSelection.create(ranges, this.mainIndex);
  }
  toJSON() {
    return { ranges: this.ranges.map((r) => r.toJSON()), main: this.mainIndex };
  }
  static fromJSON(json) {
    if (!json || !Array.isArray(json.ranges) || typeof json.main != "number" || json.main >= json.ranges.length)
      throw new RangeError("Invalid JSON representation for EditorSelection");
    return new EditorSelection(json.ranges.map((r) => SelectionRange.fromJSON(r)), json.main);
  }
  static single(anchor, head = anchor) {
    return new EditorSelection([EditorSelection.range(anchor, head)], 0);
  }
  static create(ranges, mainIndex = 0) {
    if (ranges.length == 0)
      throw new RangeError("A selection needs at least one range");
    for (let pos = 0, i = 0;i < ranges.length; i++) {
      let range = ranges[i];
      if (range.empty ? range.from <= pos : range.from < pos)
        return EditorSelection.normalized(ranges.slice(), mainIndex);
      pos = range.to;
    }
    return new EditorSelection(ranges, mainIndex);
  }
  static cursor(pos, assoc = 0, bidiLevel, goalColumn) {
    return SelectionRange.create(pos, pos, (assoc == 0 ? 0 : assoc < 0 ? 8 : 16) | (bidiLevel == null ? 7 : Math.min(6, bidiLevel)), goalColumn);
  }
  static range(anchor, head, goalColumn, bidiLevel, assoc) {
    let flags = bidiLevel == null ? 7 : Math.min(6, bidiLevel);
    if (!assoc && anchor != head)
      assoc = head < anchor ? 1 : -1;
    if (assoc)
      flags |= assoc < 0 ? 8 : 16;
    return head < anchor ? SelectionRange.create(head, anchor, flags | 32, goalColumn) : SelectionRange.create(anchor, head, flags, goalColumn);
  }
  static undirectionalRange(from, to) {
    return SelectionRange.create(from, to, 64, undefined);
  }
  static normalized(ranges, mainIndex = 0) {
    let main = ranges[mainIndex];
    ranges.sort((a, b) => a.from - b.from);
    mainIndex = ranges.indexOf(main);
    for (let i = 1;i < ranges.length; i++) {
      let range = ranges[i], prev = ranges[i - 1];
      if (range.empty ? range.from <= prev.to : range.from < prev.to) {
        let from = prev.from, to = Math.max(range.to, prev.to);
        if (i <= mainIndex)
          mainIndex--;
        ranges.splice(--i, 2, range.anchor > range.head ? EditorSelection.range(to, from) : EditorSelection.range(from, to));
      }
    }
    return new EditorSelection(ranges, mainIndex);
  }
}
function checkSelection(selection, docLength) {
  for (let range of selection.ranges)
    if (range.to > docLength)
      throw new RangeError("Selection points outside of document");
}
var nextID = 0;

class Facet {
  constructor(combine, compareInput, compare, isStatic, enables) {
    this.combine = combine;
    this.compareInput = compareInput;
    this.compare = compare;
    this.isStatic = isStatic;
    this.id = nextID++;
    this.default = combine([]);
    this.extensions = typeof enables == "function" ? enables(this) : enables;
  }
  get reader() {
    return this;
  }
  static define(config = {}) {
    return new Facet(config.combine || ((a) => a), config.compareInput || ((a, b) => a === b), config.compare || (!config.combine ? sameArray : (a, b) => a === b), !!config.static, config.enables);
  }
  of(value) {
    return new FacetProvider([], this, 0, value);
  }
  compute(deps, get) {
    if (this.isStatic)
      throw new Error("Can't compute a static facet");
    return new FacetProvider(deps, this, 1, get);
  }
  computeN(deps, get) {
    if (this.isStatic)
      throw new Error("Can't compute a static facet");
    return new FacetProvider(deps, this, 2, get);
  }
  from(field, get) {
    if (!get)
      get = (x) => x;
    return this.compute([field], (state) => get(state.field(field)));
  }
}
function sameArray(a, b) {
  return a == b || a.length == b.length && a.every((e, i) => e === b[i]);
}

class FacetProvider {
  constructor(dependencies, facet, type, value) {
    this.dependencies = dependencies;
    this.facet = facet;
    this.type = type;
    this.value = value;
    this.id = nextID++;
  }
  dynamicSlot(addresses) {
    var _a;
    let getter = this.value;
    let compare = this.facet.compareInput;
    let id = this.id, idx = addresses[id] >> 1, multi = this.type == 2;
    let depDoc = false, depSel = false, depAddrs = [];
    for (let dep of this.dependencies) {
      if (dep == "doc")
        depDoc = true;
      else if (dep == "selection")
        depSel = true;
      else if ((((_a = addresses[dep.id]) !== null && _a !== undefined ? _a : 1) & 1) == 0)
        depAddrs.push(addresses[dep.id]);
    }
    return {
      create(state) {
        state.values[idx] = getter(state);
        return 1;
      },
      update(state, tr) {
        if (depDoc && tr.docChanged || depSel && (tr.docChanged || tr.selection) || ensureAll(state, depAddrs)) {
          let newVal = getter(state);
          if (multi ? !compareArray(newVal, state.values[idx], compare) : !compare(newVal, state.values[idx])) {
            state.values[idx] = newVal;
            return 1;
          }
        }
        return 0;
      },
      reconfigure: (state, oldState) => {
        let newVal, oldAddr = oldState.config.address[id];
        if (oldAddr != null) {
          let oldVal = getAddr(oldState, oldAddr);
          if (this.dependencies.every((dep) => {
            return dep instanceof Facet ? oldState.facet(dep) === state.facet(dep) : dep instanceof StateField ? oldState.field(dep, false) == state.field(dep, false) : true;
          }) || (multi ? compareArray(newVal = getter(state), oldVal, compare) : compare(newVal = getter(state), oldVal))) {
            state.values[idx] = oldVal;
            return 0;
          }
        } else {
          newVal = getter(state);
        }
        state.values[idx] = newVal;
        return 1;
      }
    };
  }
  get extension() {
    return this;
  }
}
function compareArray(a, b, compare) {
  if (a.length != b.length)
    return false;
  for (let i = 0;i < a.length; i++)
    if (!compare(a[i], b[i]))
      return false;
  return true;
}
function ensureAll(state, addrs) {
  let changed = false;
  for (let addr of addrs)
    if (ensureAddr(state, addr) & 1)
      changed = true;
  return changed;
}
function dynamicFacetSlot(addresses, facet, providers) {
  let providerAddrs = providers.map((p) => addresses[p.id]);
  let providerTypes = providers.map((p) => p.type);
  let dynamic = providerAddrs.filter((p) => !(p & 1));
  let idx = addresses[facet.id] >> 1;
  function get(state) {
    let values = [];
    for (let i = 0;i < providerAddrs.length; i++) {
      let value = getAddr(state, providerAddrs[i]);
      if (providerTypes[i] == 2)
        for (let val of value)
          values.push(val);
      else
        values.push(value);
    }
    return facet.combine(values);
  }
  return {
    create(state) {
      for (let addr of providerAddrs)
        ensureAddr(state, addr);
      state.values[idx] = get(state);
      return 1;
    },
    update(state, tr) {
      if (!ensureAll(state, dynamic))
        return 0;
      let value = get(state);
      if (facet.compare(value, state.values[idx]))
        return 0;
      state.values[idx] = value;
      return 1;
    },
    reconfigure(state, oldState) {
      let depChanged = ensureAll(state, providerAddrs);
      let oldProviders = oldState.config.facets[facet.id], oldValue = oldState.facet(facet);
      if (oldProviders && !depChanged && sameArray(providers, oldProviders)) {
        state.values[idx] = oldValue;
        return 0;
      }
      let value = get(state);
      if (facet.compare(value, oldValue)) {
        state.values[idx] = oldValue;
        return 0;
      }
      state.values[idx] = value;
      return 1;
    }
  };
}
var initField = /* @__PURE__ */ Facet.define({ static: true });

class StateField {
  constructor(id, createF, updateF, compareF, spec) {
    this.id = id;
    this.createF = createF;
    this.updateF = updateF;
    this.compareF = compareF;
    this.spec = spec;
    this.provides = undefined;
  }
  static define(config) {
    let field = new StateField(nextID++, config.create, config.update, config.compare || ((a, b) => a === b), config);
    if (config.provide)
      field.provides = config.provide(field);
    return field;
  }
  create(state) {
    let init = state.facet(initField).find((i) => i.field == this);
    return ((init === null || init === undefined ? undefined : init.create) || this.createF)(state);
  }
  slot(addresses) {
    let idx = addresses[this.id] >> 1;
    return {
      create: (state) => {
        state.values[idx] = this.create(state);
        return 1;
      },
      update: (state, tr) => {
        let oldVal = state.values[idx];
        let value = this.updateF(oldVal, tr);
        if (this.compareF(oldVal, value))
          return 0;
        state.values[idx] = value;
        return 1;
      },
      reconfigure: (state, oldState) => {
        let init = state.facet(initField), oldInit = oldState.facet(initField), reInit;
        if ((reInit = init.find((i) => i.field == this)) && reInit != oldInit.find((i) => i.field == this)) {
          state.values[idx] = reInit.create(state);
          return 1;
        }
        if (oldState.config.address[this.id] != null) {
          state.values[idx] = oldState.field(this);
          return 0;
        }
        state.values[idx] = this.create(state);
        return 1;
      }
    };
  }
  init(create) {
    return [this, initField.of({ field: this, create })];
  }
  get extension() {
    return this;
  }
}
var Prec_ = { lowest: 4, low: 3, default: 2, high: 1, highest: 0 };
function prec(value) {
  return (ext) => new PrecExtension(ext, value);
}
var Prec = {
  highest: /* @__PURE__ */ prec(Prec_.highest),
  high: /* @__PURE__ */ prec(Prec_.high),
  default: /* @__PURE__ */ prec(Prec_.default),
  low: /* @__PURE__ */ prec(Prec_.low),
  lowest: /* @__PURE__ */ prec(Prec_.lowest)
};

class PrecExtension {
  constructor(inner, prec) {
    this.inner = inner;
    this.prec = prec;
  }
  get extension() {
    return this;
  }
}

class Compartment {
  of(ext) {
    return new CompartmentInstance(this, ext);
  }
  reconfigure(content) {
    return Compartment.reconfigure.of({ compartment: this, extension: content });
  }
  get(state) {
    return state.config.compartments.get(this);
  }
}

class CompartmentInstance {
  constructor(compartment, inner) {
    this.compartment = compartment;
    this.inner = inner;
  }
  get extension() {
    return this;
  }
}

class Configuration {
  constructor(base, compartments, dynamicSlots, address, staticValues, facets) {
    this.base = base;
    this.compartments = compartments;
    this.dynamicSlots = dynamicSlots;
    this.address = address;
    this.staticValues = staticValues;
    this.facets = facets;
    this.statusTemplate = [];
    while (this.statusTemplate.length < dynamicSlots.length)
      this.statusTemplate.push(0);
  }
  staticFacet(facet) {
    let addr = this.address[facet.id];
    return addr == null ? facet.default : this.staticValues[addr >> 1];
  }
  static resolve(base, compartments, oldState) {
    let fields = [];
    let facets = Object.create(null);
    let newCompartments = new Map;
    for (let ext of flatten(base, compartments, newCompartments)) {
      if (ext instanceof StateField)
        fields.push(ext);
      else
        (facets[ext.facet.id] || (facets[ext.facet.id] = [])).push(ext);
    }
    let address = Object.create(null);
    let staticValues = [];
    let dynamicSlots = [];
    for (let field of fields) {
      address[field.id] = dynamicSlots.length << 1;
      dynamicSlots.push((a) => field.slot(a));
    }
    let oldFacets = oldState === null || oldState === undefined ? undefined : oldState.config.facets;
    for (let id in facets) {
      let providers = facets[id], facet = providers[0].facet;
      let oldProviders = oldFacets && oldFacets[id] || [];
      if (providers.every((p) => p.type == 0)) {
        address[facet.id] = staticValues.length << 1 | 1;
        if (sameArray(oldProviders, providers)) {
          staticValues.push(oldState.facet(facet));
        } else {
          let value = facet.combine(providers.map((p) => p.value));
          staticValues.push(oldState && facet.compare(value, oldState.facet(facet)) ? oldState.facet(facet) : value);
        }
      } else {
        for (let p of providers) {
          if (p.type == 0) {
            address[p.id] = staticValues.length << 1 | 1;
            staticValues.push(p.value);
          } else {
            address[p.id] = dynamicSlots.length << 1;
            dynamicSlots.push((a) => p.dynamicSlot(a));
          }
        }
        address[facet.id] = dynamicSlots.length << 1;
        dynamicSlots.push((a) => dynamicFacetSlot(a, facet, providers));
      }
    }
    let dynamic = dynamicSlots.map((f) => f(address));
    return new Configuration(base, newCompartments, dynamic, address, staticValues, facets);
  }
}
function flatten(extension, compartments, newCompartments) {
  let result = [[], [], [], [], []];
  let seen = new Map;
  function inner(ext, prec) {
    let known = seen.get(ext);
    if (known != null) {
      if (known <= prec)
        return;
      let found = result[known].indexOf(ext);
      if (found > -1)
        result[known].splice(found, 1);
      if (ext instanceof CompartmentInstance)
        newCompartments.delete(ext.compartment);
    }
    seen.set(ext, prec);
    if (Array.isArray(ext)) {
      for (let e of ext)
        inner(e, prec);
    } else if (ext instanceof CompartmentInstance) {
      if (newCompartments.has(ext.compartment))
        throw new RangeError(`Duplicate use of compartment in extensions`);
      let content = compartments.get(ext.compartment) || ext.inner;
      newCompartments.set(ext.compartment, content);
      inner(content, prec);
    } else if (ext instanceof PrecExtension) {
      inner(ext.inner, ext.prec);
    } else if (ext instanceof StateField) {
      result[prec].push(ext);
      if (ext.provides)
        inner(ext.provides, prec);
    } else if (ext instanceof FacetProvider) {
      result[prec].push(ext);
      if (ext.facet.extensions)
        inner(ext.facet.extensions, Prec_.default);
    } else {
      let content = ext.extension;
      if (!content)
        throw new Error(`Unrecognized extension value in extension set (${ext}).`);
      if (content == ext)
        throw new Error(`Unrecognized extension value in extension set (${ext}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
      inner(content, prec);
    }
  }
  inner(extension, Prec_.default);
  return result.reduce((a, b) => a.concat(b));
}
function ensureAddr(state, addr) {
  if (addr & 1)
    return 2;
  let idx = addr >> 1;
  let status = state.status[idx];
  if (status == 4)
    throw new Error("Cyclic dependency between fields and/or facets");
  if (status & 2)
    return status;
  state.status[idx] = 4;
  let changed = state.computeSlot(state, state.config.dynamicSlots[idx]);
  return state.status[idx] = 2 | changed;
}
function getAddr(state, addr) {
  return addr & 1 ? state.config.staticValues[addr >> 1] : state.values[addr >> 1];
}
var languageData = /* @__PURE__ */ Facet.define();
var allowMultipleSelections = /* @__PURE__ */ Facet.define({
  combine: (values) => values.some((v) => v),
  static: true
});
var lineSeparator = /* @__PURE__ */ Facet.define({
  combine: (values) => values.length ? values[0] : undefined,
  static: true
});
var changeFilter = /* @__PURE__ */ Facet.define();
var transactionFilter = /* @__PURE__ */ Facet.define();
var transactionExtender = /* @__PURE__ */ Facet.define();
var readOnly = /* @__PURE__ */ Facet.define({
  combine: (values) => values.length ? values[0] : false
});

class Annotation {
  constructor(type, value) {
    this.type = type;
    this.value = value;
  }
  static define() {
    return new AnnotationType;
  }
}

class AnnotationType {
  of(value) {
    return new Annotation(this, value);
  }
}

class StateEffectType {
  constructor(map) {
    this.map = map;
  }
  of(value) {
    return new StateEffect(this, value);
  }
}

class StateEffect {
  constructor(type, value) {
    this.type = type;
    this.value = value;
  }
  map(mapping) {
    let mapped = this.type.map(this.value, mapping);
    return mapped === undefined ? undefined : mapped == this.value ? this : new StateEffect(this.type, mapped);
  }
  is(type) {
    return this.type == type;
  }
  static define(spec = {}) {
    return new StateEffectType(spec.map || ((v) => v));
  }
  static mapEffects(effects, mapping) {
    if (!effects.length)
      return effects;
    let result = [];
    for (let effect of effects) {
      let mapped = effect.map(mapping);
      if (mapped)
        result.push(mapped);
    }
    return result;
  }
}
StateEffect.reconfigure = /* @__PURE__ */ StateEffect.define();
StateEffect.appendConfig = /* @__PURE__ */ StateEffect.define();

class Transaction {
  constructor(startState, changes, selection, effects, annotations, scrollIntoView) {
    this.startState = startState;
    this.changes = changes;
    this.selection = selection;
    this.effects = effects;
    this.annotations = annotations;
    this.scrollIntoView = scrollIntoView;
    this._doc = null;
    this._state = null;
    if (selection)
      checkSelection(selection, changes.newLength);
    if (!annotations.some((a) => a.type == Transaction.time))
      this.annotations = annotations.concat(Transaction.time.of(Date.now()));
  }
  static create(startState, changes, selection, effects, annotations, scrollIntoView) {
    return new Transaction(startState, changes, selection, effects, annotations, scrollIntoView);
  }
  get newDoc() {
    return this._doc || (this._doc = this.changes.apply(this.startState.doc));
  }
  get newSelection() {
    return this.selection || this.startState.selection.map(this.changes);
  }
  get state() {
    if (!this._state)
      this.startState.applyTransaction(this);
    return this._state;
  }
  annotation(type) {
    for (let ann of this.annotations)
      if (ann.type == type)
        return ann.value;
    return;
  }
  get docChanged() {
    return !this.changes.empty;
  }
  get reconfigured() {
    return this.startState.config != this.state.config;
  }
  isUserEvent(event) {
    let e = this.annotation(Transaction.userEvent);
    return !!(e && (e == event || e.length > event.length && e.slice(0, event.length) == event && e[event.length] == "."));
  }
}
Transaction.time = /* @__PURE__ */ Annotation.define();
Transaction.userEvent = /* @__PURE__ */ Annotation.define();
Transaction.addToHistory = /* @__PURE__ */ Annotation.define();
Transaction.remote = /* @__PURE__ */ Annotation.define();
function joinRanges(a, b) {
  let result = [];
  for (let iA = 0, iB = 0;; ) {
    let from, to;
    if (iA < a.length && (iB == b.length || b[iB] >= a[iA])) {
      from = a[iA++];
      to = a[iA++];
    } else if (iB < b.length) {
      from = b[iB++];
      to = b[iB++];
    } else
      return result;
    if (!result.length || result[result.length - 1] < from)
      result.push(from, to);
    else if (result[result.length - 1] < to)
      result[result.length - 1] = to;
  }
}
function mergeTransaction(a, b, sequential) {
  var _a;
  let mapForA, mapForB, changes;
  if (sequential) {
    mapForA = b.changes;
    mapForB = ChangeSet.empty(b.changes.length);
    changes = a.changes.compose(b.changes);
  } else {
    mapForA = b.changes.map(a.changes);
    mapForB = a.changes.mapDesc(b.changes, true);
    changes = a.changes.compose(mapForA);
  }
  return {
    changes,
    selection: b.selection ? b.selection.map(mapForB) : (_a = a.selection) === null || _a === undefined ? undefined : _a.map(mapForA),
    effects: StateEffect.mapEffects(a.effects, mapForA).concat(StateEffect.mapEffects(b.effects, mapForB)),
    annotations: a.annotations.length ? a.annotations.concat(b.annotations) : b.annotations,
    scrollIntoView: a.scrollIntoView || b.scrollIntoView
  };
}
function resolveTransactionInner(state, spec, docSize) {
  let sel = spec.selection, annotations = asArray(spec.annotations);
  if (spec.userEvent)
    annotations = annotations.concat(Transaction.userEvent.of(spec.userEvent));
  return {
    changes: spec.changes instanceof ChangeSet ? spec.changes : ChangeSet.of(spec.changes || [], docSize, state.facet(lineSeparator)),
    selection: sel && (sel instanceof EditorSelection ? sel : EditorSelection.single(sel.anchor, sel.head)),
    effects: asArray(spec.effects),
    annotations,
    scrollIntoView: !!spec.scrollIntoView
  };
}
function resolveTransaction(state, specs, filter) {
  let s = resolveTransactionInner(state, specs.length ? specs[0] : {}, state.doc.length);
  if (specs.length && specs[0].filter === false)
    filter = false;
  for (let i = 1;i < specs.length; i++) {
    if (specs[i].filter === false)
      filter = false;
    let seq = !!specs[i].sequential;
    s = mergeTransaction(s, resolveTransactionInner(state, specs[i], seq ? s.changes.newLength : state.doc.length), seq);
  }
  let tr = Transaction.create(state, s.changes, s.selection, s.effects, s.annotations, s.scrollIntoView);
  return extendTransaction(filter ? filterTransaction(tr) : tr);
}
function filterTransaction(tr) {
  let state = tr.startState;
  let result = true;
  for (let filter of state.facet(changeFilter)) {
    let value = filter(tr);
    if (value === false) {
      result = false;
      break;
    }
    if (Array.isArray(value))
      result = result === true ? value : joinRanges(result, value);
  }
  if (result !== true) {
    let changes, back;
    if (result === false) {
      back = tr.changes.invertedDesc;
      changes = ChangeSet.empty(state.doc.length);
    } else {
      let filtered = tr.changes.filter(result);
      changes = filtered.changes;
      back = filtered.filtered.mapDesc(filtered.changes).invertedDesc;
    }
    tr = Transaction.create(state, changes, tr.selection && tr.selection.map(back), StateEffect.mapEffects(tr.effects, back), tr.annotations, tr.scrollIntoView);
  }
  let filters = state.facet(transactionFilter);
  for (let i = filters.length - 1;i >= 0; i--) {
    let filtered = filters[i](tr);
    if (filtered instanceof Transaction)
      tr = filtered;
    else if (Array.isArray(filtered) && filtered.length == 1 && filtered[0] instanceof Transaction)
      tr = filtered[0];
    else
      tr = resolveTransaction(state, asArray(filtered), false);
  }
  return tr;
}
function extendTransaction(tr) {
  let state = tr.startState, extenders = state.facet(transactionExtender), spec = tr;
  for (let i = extenders.length - 1;i >= 0; i--) {
    let extension = extenders[i](tr);
    if (extension && Object.keys(extension).length)
      spec = mergeTransaction(spec, resolveTransactionInner(state, extension, tr.changes.newLength), true);
  }
  return spec == tr ? tr : Transaction.create(state, tr.changes, tr.selection, spec.effects, spec.annotations, spec.scrollIntoView);
}
var none = [];
function asArray(value) {
  return value == null ? none : Array.isArray(value) ? value : [value];
}
var CharCategory = /* @__PURE__ */ function(CharCategory) {
  CharCategory[CharCategory["Word"] = 0] = "Word";
  CharCategory[CharCategory["Space"] = 1] = "Space";
  CharCategory[CharCategory["Other"] = 2] = "Other";
  return CharCategory;
}(CharCategory || (CharCategory = {}));
var nonASCIISingleCaseWordChar = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
var wordChar;
try {
  wordChar = /* @__PURE__ */ new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u");
} catch (_) {}
function hasWordChar(str) {
  if (wordChar)
    return wordChar.test(str);
  for (let i = 0;i < str.length; i++) {
    let ch = str[i];
    if (/\w/.test(ch) || ch > "" && (ch.toUpperCase() != ch.toLowerCase() || nonASCIISingleCaseWordChar.test(ch)))
      return true;
  }
  return false;
}
function makeCategorizer(wordChars) {
  return (char) => {
    if (!/\S/.test(char))
      return CharCategory.Space;
    if (hasWordChar(char))
      return CharCategory.Word;
    for (let i = 0;i < wordChars.length; i++)
      if (char.indexOf(wordChars[i]) > -1)
        return CharCategory.Word;
    return CharCategory.Other;
  };
}

class EditorState {
  constructor(config, doc, selection, values, computeSlot, tr) {
    this.config = config;
    this.doc = doc;
    this.selection = selection;
    this.values = values;
    this.status = config.statusTemplate.slice();
    this.computeSlot = computeSlot;
    if (tr)
      tr._state = this;
    for (let i = 0;i < this.config.dynamicSlots.length; i++)
      ensureAddr(this, i << 1);
    this.computeSlot = null;
  }
  field(field, require2 = true) {
    let addr = this.config.address[field.id];
    if (addr == null) {
      if (require2)
        throw new RangeError("Field is not present in this state");
      return;
    }
    ensureAddr(this, addr);
    return getAddr(this, addr);
  }
  update(...specs) {
    return resolveTransaction(this, specs, true);
  }
  applyTransaction(tr) {
    let conf = this.config, { base, compartments } = conf;
    for (let effect of tr.effects) {
      if (effect.is(Compartment.reconfigure)) {
        if (conf) {
          compartments = new Map;
          conf.compartments.forEach((val, key) => compartments.set(key, val));
          conf = null;
        }
        compartments.set(effect.value.compartment, effect.value.extension);
      } else if (effect.is(StateEffect.reconfigure)) {
        conf = null;
        base = effect.value;
      } else if (effect.is(StateEffect.appendConfig)) {
        conf = null;
        base = asArray(base).concat(effect.value);
      }
    }
    let startValues;
    if (!conf) {
      conf = Configuration.resolve(base, compartments, this);
      let intermediateState = new EditorState(conf, this.doc, this.selection, conf.dynamicSlots.map(() => null), (state, slot) => slot.reconfigure(state, this), null);
      startValues = intermediateState.values;
    } else {
      startValues = tr.startState.values.slice();
    }
    let selection = tr.startState.facet(allowMultipleSelections) ? tr.newSelection : tr.newSelection.asSingle();
    new EditorState(conf, tr.newDoc, selection, startValues, (state, slot) => slot.update(state, tr), tr);
  }
  replaceSelection(text) {
    if (typeof text == "string")
      text = this.toText(text);
    return this.changeByRange((range) => ({
      changes: { from: range.from, to: range.to, insert: text },
      range: EditorSelection.cursor(range.from + text.length, -1)
    }));
  }
  changeByRange(f) {
    let sel = this.selection;
    let result1 = f(sel.ranges[0]);
    let changes = this.changes(result1.changes), ranges = [result1.range];
    let effects = asArray(result1.effects);
    for (let i = 1;i < sel.ranges.length; i++) {
      let result = f(sel.ranges[i]);
      let newChanges = this.changes(result.changes), newMapped = newChanges.map(changes);
      for (let j = 0;j < i; j++)
        ranges[j] = ranges[j].map(newMapped);
      let mapBy = changes.mapDesc(newChanges, true);
      ranges.push(result.range.map(mapBy));
      changes = changes.compose(newMapped);
      effects = StateEffect.mapEffects(effects, newMapped).concat(StateEffect.mapEffects(asArray(result.effects), mapBy));
    }
    return {
      changes,
      selection: EditorSelection.create(ranges, sel.mainIndex),
      effects
    };
  }
  changes(spec = []) {
    if (spec instanceof ChangeSet)
      return spec;
    return ChangeSet.of(spec, this.doc.length, this.facet(EditorState.lineSeparator));
  }
  toText(string) {
    return Text.of(string.split(this.facet(EditorState.lineSeparator) || DefaultSplit));
  }
  sliceDoc(from = 0, to = this.doc.length) {
    return this.doc.sliceString(from, to, this.lineBreak);
  }
  facet(facet) {
    let addr = this.config.address[facet.id];
    if (addr == null)
      return facet.default;
    ensureAddr(this, addr);
    return getAddr(this, addr);
  }
  toJSON(fields) {
    let result = {
      doc: this.sliceDoc(),
      selection: this.selection.toJSON()
    };
    if (fields)
      for (let prop in fields) {
        let value = fields[prop];
        if (value instanceof StateField && this.config.address[value.id] != null)
          result[prop] = value.spec.toJSON(this.field(fields[prop]), this);
      }
    return result;
  }
  static fromJSON(json, config = {}, fields) {
    if (!json || typeof json.doc != "string")
      throw new RangeError("Invalid JSON representation for EditorState");
    let fieldInit = [];
    if (fields)
      for (let prop in fields) {
        if (Object.prototype.hasOwnProperty.call(json, prop)) {
          let field = fields[prop], value = json[prop];
          fieldInit.push(field.init((state) => field.spec.fromJSON(value, state)));
        }
      }
    return EditorState.create({
      doc: json.doc,
      selection: EditorSelection.fromJSON(json.selection),
      extensions: config.extensions ? fieldInit.concat([config.extensions]) : fieldInit
    });
  }
  static create(config = {}) {
    let configuration = Configuration.resolve(config.extensions || [], new Map);
    let doc = config.doc instanceof Text ? config.doc : Text.of((config.doc || "").split(configuration.staticFacet(EditorState.lineSeparator) || DefaultSplit));
    let selection = !config.selection ? EditorSelection.single(0) : config.selection instanceof EditorSelection ? config.selection : EditorSelection.single(config.selection.anchor, config.selection.head);
    checkSelection(selection, doc.length);
    if (!configuration.staticFacet(allowMultipleSelections))
      selection = selection.asSingle();
    return new EditorState(configuration, doc, selection, configuration.dynamicSlots.map(() => null), (state, slot) => slot.create(state), null);
  }
  get tabSize() {
    return this.facet(EditorState.tabSize);
  }
  get lineBreak() {
    return this.facet(EditorState.lineSeparator) || `
`;
  }
  get readOnly() {
    return this.facet(readOnly);
  }
  phrase(phrase, ...insert) {
    for (let map of this.facet(EditorState.phrases))
      if (Object.prototype.hasOwnProperty.call(map, phrase)) {
        phrase = map[phrase];
        break;
      }
    if (insert.length)
      phrase = phrase.replace(/\$(\$|\d*)/g, (m, i) => {
        if (i == "$")
          return "$";
        let n = +(i || 1);
        return !n || n > insert.length ? m : insert[n - 1];
      });
    return phrase;
  }
  languageDataAt(name, pos, side = -1) {
    let values = [];
    for (let provider of this.facet(languageData)) {
      for (let result of provider(this, pos, side)) {
        if (Object.prototype.hasOwnProperty.call(result, name))
          values.push(result[name]);
      }
    }
    return values;
  }
  charCategorizer(at) {
    let chars = this.languageDataAt("wordChars", at);
    return makeCategorizer(chars.length ? chars[0] : "");
  }
  wordAt(pos) {
    let { text, from, length } = this.doc.lineAt(pos);
    let cat = this.charCategorizer(pos);
    let start = pos - from, end = pos - from;
    while (start > 0) {
      let prev = findClusterBreak2(text, start, false);
      if (cat(text.slice(prev, start)) != CharCategory.Word)
        break;
      start = prev;
    }
    while (end < length) {
      let next = findClusterBreak2(text, end);
      if (cat(text.slice(end, next)) != CharCategory.Word)
        break;
      end = next;
    }
    return start == end ? null : EditorSelection.range(start + from, end + from);
  }
}
EditorState.allowMultipleSelections = allowMultipleSelections;
EditorState.tabSize = /* @__PURE__ */ Facet.define({
  combine: (values) => values.length ? values[0] : 4
});
EditorState.lineSeparator = lineSeparator;
EditorState.readOnly = readOnly;
EditorState.phrases = /* @__PURE__ */ Facet.define({
  compare(a, b) {
    let kA = Object.keys(a), kB = Object.keys(b);
    return kA.length == kB.length && kA.every((k) => a[k] == b[k]);
  }
});
EditorState.languageData = languageData;
EditorState.changeFilter = changeFilter;
EditorState.transactionFilter = transactionFilter;
EditorState.transactionExtender = transactionExtender;
Compartment.reconfigure = /* @__PURE__ */ StateEffect.define();
function combineConfig(configs, defaults, combine = {}) {
  let result = {};
  for (let config of configs)
    for (let key of Object.keys(config)) {
      let value = config[key], current = result[key];
      if (current === undefined)
        result[key] = value;
      else if (current === value || value === undefined)
        ;
      else if (Object.hasOwnProperty.call(combine, key))
        result[key] = combine[key](current, value);
      else
        throw new Error("Config merge conflict for field " + key);
    }
  for (let key in defaults)
    if (result[key] === undefined)
      result[key] = defaults[key];
  return result;
}

class RangeValue {
  eq(other) {
    return this == other;
  }
  range(from, to = from) {
    return Range.create(from, to, this);
  }
}
RangeValue.prototype.startSide = RangeValue.prototype.endSide = 0;
RangeValue.prototype.point = false;
RangeValue.prototype.mapMode = MapMode.TrackDel;
function cmpVal(a, b) {
  return a == b || a.constructor == b.constructor && a.eq(b);
}

class Range {
  constructor(from, to, value) {
    this.from = from;
    this.to = to;
    this.value = value;
  }
  static create(from, to, value) {
    return new Range(from, to, value);
  }
}
function cmpRange(a, b) {
  return a.from - b.from || a.value.startSide - b.value.startSide;
}

class Chunk {
  constructor(from, to, value, maxPoint) {
    this.from = from;
    this.to = to;
    this.value = value;
    this.maxPoint = maxPoint;
  }
  get length() {
    return last(this.to);
  }
  findIndex(pos, side, end, startAt = 0) {
    let arr = end ? this.to : this.from;
    for (let lo = startAt, hi = arr.length;; ) {
      if (lo == hi)
        return lo;
      let mid = lo + hi >> 1;
      let diff = arr[mid] - pos || (end ? this.value[mid].endSide : this.value[mid].startSide) - side;
      if (mid == lo)
        return diff >= 0 ? lo : hi;
      if (diff >= 0)
        hi = mid;
      else
        lo = mid + 1;
    }
  }
  between(offset, from, to, f) {
    for (let i = this.findIndex(from, -1e9, true), e = this.findIndex(to, 1e9, false, i);i < e; i++)
      if (f(this.from[i] + offset, this.to[i] + offset, this.value[i]) === false)
        return false;
  }
  map(offset, changes, basePos, baseSide, spill) {
    let value = [], from = [], to = [], newPos = -1, maxPoint = -1;
    iter:
      for (let i = 0;i < this.value.length; i++) {
        let val = this.value[i], curFrom = this.from[i] + offset, curTo = this.to[i] + offset, newFrom, newTo;
        if (curFrom == curTo) {
          let mapped = changes.mapPos(curFrom, val.startSide, val.mapMode);
          if (mapped == null)
            continue;
          newFrom = newTo = mapped;
          if (val.startSide != val.endSide) {
            newTo = changes.mapPos(curFrom, val.endSide);
            if (newTo < newFrom)
              continue;
          }
        } else {
          newFrom = changes.mapPos(curFrom, val.startSide);
          newTo = changes.mapPos(curTo, val.endSide);
          if (newFrom > newTo || newFrom == newTo && val.startSide > 0 && val.endSide <= 0)
            continue;
        }
        if ((newTo - newFrom || val.endSide - val.startSide) < 0)
          continue;
        if (newPos < 0)
          newPos = newFrom;
        if (val.point)
          maxPoint = Math.max(maxPoint, newTo - newFrom);
        if ((newFrom - basePos || val.startSide - baseSide) >= 0) {
          value.push(val);
          from.push(newFrom - newPos);
          to.push(newTo - newPos);
          basePos = newTo;
          baseSide = val.endSide;
        } else {
          if (newFrom == newTo) {
            for (let i = value.length;i > 0; i--) {
              if ((newFrom - (to[i - 1] + newPos) || val.startSide - value[i - 1].endSide) >= 0) {
                value.splice(i, 0, val);
                from.splice(i, 0, newFrom - newPos);
                to.splice(i, 0, newTo - newPos);
                continue iter;
              }
              if ((newFrom - (from[i - 1] + newPos) || val.endSide - value[i - 1].startSide) > 0)
                break;
            }
          }
          spill(newFrom, newTo, val);
        }
      }
    return { mapped: value.length ? new Chunk(from, to, value, maxPoint) : null, pos: newPos };
  }
}

class RangeSet {
  constructor(chunkPos, chunk, nextLayer, maxPoint) {
    this.chunkPos = chunkPos;
    this.chunk = chunk;
    this.nextLayer = nextLayer;
    this.maxPoint = maxPoint;
  }
  static create(chunkPos, chunk, nextLayer, maxPoint) {
    return new RangeSet(chunkPos, chunk, nextLayer, maxPoint);
  }
  get length() {
    let last = this.chunk.length - 1;
    return last < 0 ? 0 : Math.max(this.chunkEnd(last), this.nextLayer.length);
  }
  get size() {
    if (this.isEmpty)
      return 0;
    let size = this.nextLayer.size;
    for (let chunk of this.chunk)
      size += chunk.value.length;
    return size;
  }
  chunkEnd(index) {
    return this.chunkPos[index] + this.chunk[index].length;
  }
  update(updateSpec) {
    let { add = [], sort = false, filterFrom = 0, filterTo = this.length } = updateSpec;
    let filter = updateSpec.filter;
    if (add.length == 0 && !filter)
      return this;
    if (sort)
      add = add.slice().sort(cmpRange);
    if (this.isEmpty)
      return add.length ? RangeSet.of(add) : this;
    let cur = new LayerCursor(this, null, -1).goto(0), i = 0, spill = [];
    let builder = new RangeSetBuilder;
    while (cur.value || i < add.length) {
      if (i < add.length && (cur.from - add[i].from || cur.startSide - add[i].value.startSide) >= 0) {
        let range = add[i++];
        if (!builder.addInner(range.from, range.to, range.value, false))
          spill.push(range);
      } else if (cur.rangeIndex == 1 && cur.chunkIndex < this.chunk.length && (i == add.length || this.chunkEnd(cur.chunkIndex) < add[i].from) && (!filter || filterFrom > this.chunkEnd(cur.chunkIndex) || filterTo < this.chunkPos[cur.chunkIndex]) && builder.addChunk(this.chunkPos[cur.chunkIndex], this.chunk[cur.chunkIndex])) {
        cur.nextChunk();
      } else {
        if (!filter || filterFrom > cur.to || filterTo < cur.from || filter(cur.from, cur.to, cur.value)) {
          if (!builder.addInner(cur.from, cur.to, cur.value, false))
            spill.push(Range.create(cur.from, cur.to, cur.value));
        }
        cur.next();
      }
    }
    return builder.finishInner(this.nextLayer.isEmpty && !spill.length ? RangeSet.empty : this.nextLayer.update({ add: spill, filter, filterFrom, filterTo }));
  }
  map(changes) {
    if (changes.empty || this.isEmpty)
      return this;
    let chunks = [], chunkPos = [], maxPoint = -1;
    let spilled;
    let spill = (from, to, value) => {
      if (!spilled)
        spilled = new RangeSetBuilder;
      spilled.addRange(from, to, value, false);
    };
    for (let i = 0;i < this.chunk.length; i++) {
      let start = this.chunkPos[i], chunk = this.chunk[i];
      let touch = changes.touchesRange(start, start + chunk.length);
      if (touch === false) {
        maxPoint = Math.max(maxPoint, chunk.maxPoint);
        chunks.push(chunk);
        chunkPos.push(changes.mapPos(start));
      } else if (touch === true) {
        let [prevPos, prevSide] = !chunks.length ? [-1, -1] : [last(chunkPos) + last(chunks).length, last(last(chunks).value).endSide];
        let { mapped, pos } = chunk.map(start, changes, prevPos, prevSide, spill);
        if (mapped) {
          maxPoint = Math.max(maxPoint, mapped.maxPoint);
          chunks.push(mapped);
          chunkPos.push(pos);
        }
      }
    }
    let next = this.nextLayer.map(changes);
    if (spilled)
      next = spilled.finishInner(next);
    return chunks.length == 0 ? next : new RangeSet(chunkPos, chunks, next || RangeSet.empty, maxPoint);
  }
  between(from, to, f) {
    if (this.isEmpty)
      return;
    for (let i = 0;i < this.chunk.length; i++) {
      let start = this.chunkPos[i], chunk = this.chunk[i];
      if (to >= start && from <= start + chunk.length && chunk.between(start, from - start, to - start, f) === false)
        return;
    }
    this.nextLayer.between(from, to, f);
  }
  iter(from = 0) {
    return HeapCursor.from([this]).goto(from);
  }
  get isEmpty() {
    return this.nextLayer == this;
  }
  static iter(sets, from = 0) {
    return HeapCursor.from(sets).goto(from);
  }
  static compare(oldSets, newSets, textDiff, comparator, minPointSize = -1) {
    let a = oldSets.filter((set) => set.maxPoint > 0 || !set.isEmpty && set.maxPoint >= minPointSize);
    let b = newSets.filter((set) => set.maxPoint > 0 || !set.isEmpty && set.maxPoint >= minPointSize);
    let sharedChunks = findSharedChunks(a, b, textDiff);
    let sideA = new SpanCursor(a, sharedChunks, minPointSize);
    let sideB = new SpanCursor(b, sharedChunks, minPointSize);
    textDiff.iterGaps((fromA, fromB, length) => compare(sideA, fromA, sideB, fromB, length, comparator));
    if (textDiff.empty && textDiff.length == 0)
      compare(sideA, 0, sideB, 0, 0, comparator);
  }
  static eq(oldSets, newSets, from = 0, to) {
    if (to == null)
      to = 1e9 - 1;
    let a = oldSets.filter((set) => !set.isEmpty && newSets.indexOf(set) < 0);
    let b = newSets.filter((set) => !set.isEmpty && oldSets.indexOf(set) < 0);
    if (a.length != b.length)
      return false;
    if (!a.length)
      return true;
    let sharedChunks = findSharedChunks(a, b);
    let sideA = new SpanCursor(a, sharedChunks, 0).goto(from), sideB = new SpanCursor(b, sharedChunks, 0).goto(from);
    for (;; ) {
      if (sideA.to != sideB.to || !sameValues(sideA.active, sideB.active) || sideA.point && (!sideB.point || !cmpVal(sideA.point, sideB.point)))
        return false;
      if (sideA.to > to)
        return true;
      sideA.next();
      sideB.next();
    }
  }
  static spans(sets, from, to, iterator, minPointSize = -1) {
    let cursor = new SpanCursor(sets, null, minPointSize).goto(from), pos = from;
    let openRanges = cursor.openStart;
    for (;; ) {
      let curTo = Math.min(cursor.to, to);
      if (cursor.point) {
        let active = cursor.activeForPoint(cursor.to);
        let openCount = cursor.pointFrom < from ? active.length + 1 : cursor.point.startSide < 0 ? active.length : Math.min(active.length, openRanges);
        iterator.point(pos, curTo, cursor.point, active, openCount, cursor.pointRank);
        openRanges = Math.min(cursor.openEnd(curTo), active.length);
      } else if (curTo > pos) {
        iterator.span(pos, curTo, cursor.active, openRanges);
        openRanges = cursor.openEnd(curTo);
      }
      if (cursor.to > to)
        return openRanges + (cursor.point && cursor.to > to ? 1 : 0);
      pos = cursor.to;
      cursor.next();
    }
  }
  static of(ranges, sort = false) {
    let build = new RangeSetBuilder;
    for (let range of ranges instanceof Range ? [ranges] : sort ? lazySort(ranges) : ranges)
      build.add(range.from, range.to, range.value);
    return build.finish();
  }
  static join(sets) {
    if (!sets.length)
      return RangeSet.empty;
    let result = last(sets);
    for (let i = sets.length - 2;i >= 0; i--) {
      for (let layer = sets[i];layer != RangeSet.empty; layer = layer.nextLayer)
        result = new RangeSet(layer.chunkPos, layer.chunk, result, Math.max(layer.maxPoint, result.maxPoint));
    }
    return result;
  }
}
RangeSet.empty = /* @__PURE__ */ new RangeSet([], [], null, -1);
function last(arr) {
  return arr[arr.length - 1];
}
function lazySort(ranges) {
  if (ranges.length > 1)
    for (let prev = ranges[0], i = 1;i < ranges.length; i++) {
      let cur = ranges[i];
      if (cmpRange(prev, cur) > 0)
        return ranges.slice().sort(cmpRange);
      prev = cur;
    }
  return ranges;
}
RangeSet.empty.nextLayer = RangeSet.empty;

class RangeSetBuilder {
  finishChunk(newArrays) {
    this.chunks.push(new Chunk(this.from, this.to, this.value, this.maxPoint));
    this.chunkPos.push(this.chunkStart);
    this.chunkStart = -1;
    this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint);
    this.maxPoint = -1;
    if (newArrays) {
      this.from = [];
      this.to = [];
      this.value = [];
    }
  }
  constructor() {
    this.chunks = [];
    this.chunkPos = [];
    this.chunkStart = -1;
    this.last = null;
    this.lastFrom = -1e9;
    this.lastTo = -1e9;
    this.from = [];
    this.to = [];
    this.value = [];
    this.maxPoint = -1;
    this.setMaxPoint = -1;
    this.nextLayer = null;
  }
  add(from, to, value) {
    this.addRange(from, to, value, true);
  }
  addRange(from, to, value, strict) {
    if (!this.addInner(from, to, value, strict))
      (this.nextLayer || (this.nextLayer = new RangeSetBuilder)).addRange(from, to, value, strict);
  }
  addInner(from, to, value, strict) {
    let diff = from - this.lastTo || value.startSide - this.last.endSide;
    if (strict && diff <= 0 && (from - this.lastFrom || value.startSide - this.last.startSide) < 0)
      throw new Error("Ranges must be added sorted by `from` position and `startSide`");
    if (diff < 0)
      return false;
    if (this.from.length == 250)
      this.finishChunk(true);
    if (this.chunkStart < 0)
      this.chunkStart = from;
    this.from.push(from - this.chunkStart);
    this.to.push(to - this.chunkStart);
    this.last = value;
    this.lastFrom = from;
    this.lastTo = to;
    this.value.push(value);
    if (value.point)
      this.maxPoint = Math.max(this.maxPoint, to - from);
    return true;
  }
  addChunk(from, chunk) {
    if ((from - this.lastTo || chunk.value[0].startSide - this.last.endSide) < 0)
      return false;
    if (this.from.length)
      this.finishChunk(true);
    this.setMaxPoint = Math.max(this.setMaxPoint, chunk.maxPoint);
    this.chunks.push(chunk);
    this.chunkPos.push(from);
    let last = chunk.value.length - 1;
    this.last = chunk.value[last];
    this.lastFrom = chunk.from[last] + from;
    this.lastTo = chunk.to[last] + from;
    return true;
  }
  finish() {
    return this.finishInner(RangeSet.empty);
  }
  finishInner(next) {
    if (this.from.length)
      this.finishChunk(false);
    if (this.chunks.length == 0)
      return next;
    let result = RangeSet.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(next) : next, this.setMaxPoint);
    this.from = null;
    return result;
  }
}
function findSharedChunks(a, b, textDiff) {
  let inA = new Map;
  for (let set of a)
    for (let i = 0;i < set.chunk.length; i++)
      if (set.chunk[i].maxPoint <= 0)
        inA.set(set.chunk[i], set.chunkPos[i]);
  let shared = new Set;
  for (let set of b)
    for (let i = 0;i < set.chunk.length; i++) {
      let known = inA.get(set.chunk[i]);
      if (known != null && (textDiff ? textDiff.mapPos(known) : known) == set.chunkPos[i] && !(textDiff === null || textDiff === undefined ? undefined : textDiff.touchesRange(known, known + set.chunk[i].length)))
        shared.add(set.chunk[i]);
    }
  return shared;
}

class LayerCursor {
  constructor(layer, skip, minPoint, rank = 0) {
    this.layer = layer;
    this.skip = skip;
    this.minPoint = minPoint;
    this.rank = rank;
  }
  get startSide() {
    return this.value ? this.value.startSide : 0;
  }
  get endSide() {
    return this.value ? this.value.endSide : 0;
  }
  goto(pos, side = -1e9) {
    this.chunkIndex = this.rangeIndex = 0;
    this.gotoInner(pos, side, false);
    return this;
  }
  gotoInner(pos, side, forward) {
    while (this.chunkIndex < this.layer.chunk.length) {
      let next = this.layer.chunk[this.chunkIndex];
      if (!(this.skip && this.skip.has(next) || this.layer.chunkEnd(this.chunkIndex) < pos || next.maxPoint < this.minPoint))
        break;
      this.chunkIndex++;
      forward = false;
    }
    if (this.chunkIndex < this.layer.chunk.length) {
      let rangeIndex = this.layer.chunk[this.chunkIndex].findIndex(pos - this.layer.chunkPos[this.chunkIndex], side, true);
      if (!forward || this.rangeIndex < rangeIndex)
        this.setRangeIndex(rangeIndex);
    }
    this.next();
  }
  forward(pos, side) {
    if ((this.to - pos || this.endSide - side) < 0)
      this.gotoInner(pos, side, true);
  }
  next() {
    for (;; ) {
      if (this.chunkIndex == this.layer.chunk.length) {
        this.from = this.to = 1e9;
        this.value = null;
        break;
      } else {
        let chunkPos = this.layer.chunkPos[this.chunkIndex], chunk = this.layer.chunk[this.chunkIndex];
        let from = chunkPos + chunk.from[this.rangeIndex];
        this.from = from;
        this.to = chunkPos + chunk.to[this.rangeIndex];
        this.value = chunk.value[this.rangeIndex];
        this.setRangeIndex(this.rangeIndex + 1);
        if (this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint)
          break;
      }
    }
  }
  setRangeIndex(index) {
    if (index == this.layer.chunk[this.chunkIndex].value.length) {
      this.chunkIndex++;
      if (this.skip) {
        while (this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]))
          this.chunkIndex++;
      }
      this.rangeIndex = 0;
    } else {
      this.rangeIndex = index;
    }
  }
  nextChunk() {
    this.chunkIndex++;
    this.rangeIndex = 0;
    this.next();
  }
  compare(other) {
    return this.from - other.from || this.startSide - other.startSide || this.rank - other.rank || this.to - other.to || this.endSide - other.endSide;
  }
}

class HeapCursor {
  constructor(heap) {
    this.heap = heap;
  }
  static from(sets, skip = null, minPoint = -1) {
    let heap = [];
    for (let i = 0;i < sets.length; i++) {
      for (let cur = sets[i];!cur.isEmpty; cur = cur.nextLayer) {
        if (cur.maxPoint >= minPoint)
          heap.push(new LayerCursor(cur, skip, minPoint, i));
      }
    }
    return heap.length == 1 ? heap[0] : new HeapCursor(heap);
  }
  get startSide() {
    return this.value ? this.value.startSide : 0;
  }
  goto(pos, side = -1e9) {
    for (let cur of this.heap)
      cur.goto(pos, side);
    for (let i = this.heap.length >> 1;i >= 0; i--)
      heapBubble(this.heap, i);
    this.next();
    return this;
  }
  forward(pos, side) {
    for (let cur of this.heap)
      cur.forward(pos, side);
    for (let i = this.heap.length >> 1;i >= 0; i--)
      heapBubble(this.heap, i);
    if ((this.to - pos || this.value.endSide - side) < 0)
      this.next();
  }
  next() {
    if (this.heap.length == 0) {
      this.from = this.to = 1e9;
      this.value = null;
      this.rank = -1;
    } else {
      let top = this.heap[0];
      this.from = top.from;
      this.to = top.to;
      this.value = top.value;
      this.rank = top.rank;
      if (top.value)
        top.next();
      heapBubble(this.heap, 0);
    }
  }
}
function heapBubble(heap, index) {
  for (let cur = heap[index];; ) {
    let childIndex = (index << 1) + 1;
    if (childIndex >= heap.length)
      break;
    let child = heap[childIndex];
    if (childIndex + 1 < heap.length && child.compare(heap[childIndex + 1]) >= 0) {
      child = heap[childIndex + 1];
      childIndex++;
    }
    if (cur.compare(child) < 0)
      break;
    heap[childIndex] = cur;
    heap[index] = child;
    index = childIndex;
  }
}

class SpanCursor {
  constructor(sets, skip, minPoint) {
    this.minPoint = minPoint;
    this.active = [];
    this.activeTo = [];
    this.activeRank = [];
    this.minActive = -1;
    this.point = null;
    this.pointFrom = 0;
    this.pointRank = 0;
    this.to = -1e9;
    this.endSide = 0;
    this.openStart = -1;
    this.cursor = HeapCursor.from(sets, skip, minPoint);
  }
  goto(pos, side = -1e9) {
    this.cursor.goto(pos, side);
    this.active.length = this.activeTo.length = this.activeRank.length = 0;
    this.minActive = -1;
    this.to = pos;
    this.endSide = side;
    this.openStart = -1;
    this.next();
    return this;
  }
  forward(pos, side) {
    while (this.minActive > -1 && (this.activeTo[this.minActive] - pos || this.active[this.minActive].endSide - side) < 0)
      this.removeActive(this.minActive);
    this.cursor.forward(pos, side);
  }
  removeActive(index) {
    remove(this.active, index);
    remove(this.activeTo, index);
    remove(this.activeRank, index);
    this.minActive = findMinIndex(this.active, this.activeTo);
  }
  addActive(trackOpen) {
    let i = 0, { value, to, rank } = this.cursor;
    while (i < this.activeRank.length && (rank - this.activeRank[i] || to - this.activeTo[i]) > 0)
      i++;
    insert(this.active, i, value);
    insert(this.activeTo, i, to);
    insert(this.activeRank, i, rank);
    if (trackOpen)
      insert(trackOpen, i, this.cursor.from);
    this.minActive = findMinIndex(this.active, this.activeTo);
  }
  next() {
    let from = this.to, wasPoint = this.point;
    this.point = null;
    let trackOpen = this.openStart < 0 ? [] : null;
    for (;; ) {
      let a = this.minActive;
      if (a > -1 && (this.activeTo[a] - this.cursor.from || this.active[a].endSide - this.cursor.startSide) < 0) {
        if (this.activeTo[a] > from) {
          this.to = this.activeTo[a];
          this.endSide = this.active[a].endSide;
          break;
        }
        this.removeActive(a);
        if (trackOpen)
          remove(trackOpen, a);
      } else if (!this.cursor.value) {
        this.to = this.endSide = 1e9;
        break;
      } else if (this.cursor.from > from) {
        this.to = this.cursor.from;
        this.endSide = this.cursor.startSide;
        break;
      } else {
        let nextVal = this.cursor.value;
        if (!nextVal.point) {
          this.addActive(trackOpen);
          this.cursor.next();
        } else if (wasPoint && this.cursor.to == this.to && this.cursor.from < this.cursor.to) {
          this.cursor.next();
        } else {
          this.point = nextVal;
          this.pointFrom = this.cursor.from;
          this.pointRank = this.cursor.rank;
          this.to = this.cursor.to;
          this.endSide = nextVal.endSide;
          this.cursor.next();
          this.forward(this.to, this.endSide);
          break;
        }
      }
    }
    if (trackOpen) {
      this.openStart = 0;
      for (let i = trackOpen.length - 1;i >= 0 && trackOpen[i] < from; i--)
        this.openStart++;
    }
  }
  activeForPoint(to) {
    if (!this.active.length)
      return this.active;
    let active = [];
    for (let i = this.active.length - 1;i >= 0; i--) {
      if (this.activeRank[i] < this.pointRank)
        break;
      if (this.activeTo[i] > to || this.activeTo[i] == to && this.active[i].endSide >= this.point.endSide)
        active.push(this.active[i]);
    }
    return active.reverse();
  }
  openEnd(to) {
    let open = 0;
    for (let i = this.activeTo.length - 1;i >= 0 && this.activeTo[i] > to; i--)
      open++;
    return open;
  }
}
function compare(a, startA, b, startB, length, comparator) {
  a.goto(startA);
  b.goto(startB);
  let endB = startB + length;
  let pos = startB, dPos = startB - startA;
  let bounds = !!comparator.boundChange;
  for (let boundChange = false;; ) {
    let dEnd = a.to + dPos - b.to, diff = dEnd || a.endSide - b.endSide;
    let end = diff < 0 ? a.to + dPos : b.to, clipEnd = Math.min(end, endB);
    let point = a.point || b.point;
    if (point) {
      if (!(a.point && b.point && cmpVal(a.point, b.point) && sameValues(a.activeForPoint(a.to), b.activeForPoint(b.to))))
        comparator.comparePoint(pos, clipEnd, a.point, b.point);
      boundChange = false;
    } else {
      if (boundChange) {
        comparator.boundChange(pos);
        boundChange = false;
      }
      if (clipEnd > pos && !sameValues(a.active, b.active))
        comparator.compareRange(pos, clipEnd, a.active, b.active);
      if (bounds && clipEnd < endB && (dEnd || a.openEnd(end) != b.openEnd(end)))
        boundChange = true;
    }
    if (end > endB)
      break;
    pos = end;
    if (diff <= 0)
      a.next();
    if (diff >= 0)
      b.next();
  }
}
function sameValues(a, b) {
  if (a.length != b.length)
    return false;
  for (let i = 0;i < a.length; i++)
    if (a[i] != b[i] && !cmpVal(a[i], b[i]))
      return false;
  return true;
}
function remove(array, index) {
  for (let i = index, e = array.length - 1;i < e; i++)
    array[i] = array[i + 1];
  array.pop();
}
function insert(array, index, value) {
  for (let i = array.length - 1;i >= index; i--)
    array[i + 1] = array[i];
  array[index] = value;
}
function findMinIndex(value, array) {
  let found = -1, foundPos = 1e9;
  for (let i = 0;i < array.length; i++)
    if ((array[i] - foundPos || value[i].endSide - value[found].endSide) < 0) {
      found = i;
      foundPos = array[i];
    }
  return found;
}
function countColumn(string, tabSize, to = string.length) {
  let n = 0;
  for (let i = 0;i < to && i < string.length; ) {
    if (string.charCodeAt(i) == 9) {
      n += tabSize - n % tabSize;
      i++;
    } else {
      n++;
      i = findClusterBreak2(string, i);
    }
  }
  return n;
}
function findColumn(string, col, tabSize, strict) {
  for (let i = 0, n = 0;; ) {
    if (n >= col)
      return i;
    if (i == string.length)
      break;
    n += string.charCodeAt(i) == 9 ? tabSize - n % tabSize : 1;
    i = findClusterBreak2(string, i);
  }
  return strict === true ? -1 : string.length;
}

// node_modules/style-mod/src/style-mod.js
var C = "ͼ";
var COUNT = typeof Symbol == "undefined" ? "__" + C : Symbol.for(C);
var SET = typeof Symbol == "undefined" ? "__styleSet" + Math.floor(Math.random() * 1e8) : Symbol("styleSet");
var top = typeof globalThis != "undefined" ? globalThis : typeof window != "undefined" ? window : {};

class StyleModule {
  constructor(spec, options) {
    this.rules = [];
    let { finish } = options || {};
    function render(selectors, spec, target, isKeyframes) {
      let local = [], isAt = /^@(\w+)\b/.exec(selectors[0]), keyframes = isAt && isAt[1] == "keyframes";
      if (isAt && spec == null)
        return target.push(selectors[0] + ";");
      for (let prop in spec) {
        let value = spec[prop];
        if (/&/.test(prop)) {
          render(prop.split(/,\s*/).map((part) => selectors.map((sel) => part.replace(/&/, sel))).reduce((a, b) => a.concat(b)), value, target);
        } else if (value && typeof value == "object") {
          if (!isAt)
            throw new RangeError("The value of a property (" + prop + ") should be a primitive value.");
          render(splitSelector(prop), value, local, keyframes);
        } else if (value != null) {
          if (!/^--/.test(prop))
            prop = prop.replace(/_.*/, "").replace(/[A-Z]/g, (l) => "-" + l.toLowerCase());
          local.push(prop + ": " + value + ";");
        }
      }
      if (local.length || keyframes) {
        target.push((finish && !isAt && !isKeyframes ? selectors.map(finish) : selectors).join(", ") + " {" + local.join(" ") + "}");
      }
    }
    for (let prop in spec)
      render(splitSelector(prop), spec[prop], this.rules);
  }
  getRules() {
    return this.rules.join(`
`);
  }
  static newName() {
    let id = top[COUNT] || 1;
    top[COUNT] = id + 1;
    return C + id.toString(36);
  }
  static mount(root, modules, options) {
    let set = root[SET], nonce = options && options.nonce;
    if (!set)
      set = new StyleSet(root, nonce);
    else if (nonce)
      set.setNonce(nonce);
    set.mount(Array.isArray(modules) ? modules : [modules], root);
  }
}
function splitSelector(selector) {
  if (/^@/.test(selector))
    return [selector];
  let result = [], depth = 0, inStr = null, lastNonSpace = 0, cut = 0;
  for (let i = 0;i < selector.length; i++) {
    let next = selector[i];
    if (next == "\\") {
      i++;
    } else if (next == '"' || next == "'") {
      if (next == inStr)
        inStr = false;
      else if (!inStr)
        inStr = next;
    } else if ((next == "[" || next == "(") && !inStr) {
      depth++;
    } else if ((next == "]" || next == ")") && !inStr) {
      depth--;
    } else if (next == "," && !depth && !inStr) {
      result.push(selector.slice(cut, lastNonSpace));
      cut = i + 1;
    }
    if (/\S/.test(next))
      lastNonSpace = i + 1;
    else if (i == cut)
      cut++;
  }
  result.push(selector.slice(cut, lastNonSpace));
  return result;
}
var adoptedSet = new Map;

class StyleSet {
  constructor(root, nonce) {
    let doc = root.ownerDocument || root, win = doc.defaultView;
    if (!root.head && root.adoptedStyleSheets && win.CSSStyleSheet) {
      let adopted = adoptedSet.get(doc);
      if (adopted)
        return root[SET] = adopted;
      this.sheet = new win.CSSStyleSheet;
      adoptedSet.set(doc, this);
    } else {
      this.styleTag = doc.createElement("style");
      if (nonce)
        this.styleTag.setAttribute("nonce", nonce);
    }
    this.modules = [];
    root[SET] = this;
  }
  mount(modules, root) {
    let sheet = this.sheet;
    let pos = 0, j = 0;
    let changed = false;
    for (let i = 0;i < modules.length; i++) {
      let mod = modules[i], index = this.modules.indexOf(mod);
      if (index < j && index > -1) {
        this.modules.splice(index, 1);
        changed = true;
        j--;
        index = -1;
      }
      if (index == -1) {
        this.modules.splice(j++, 0, mod);
        changed = true;
        if (sheet)
          for (let k = 0;k < mod.rules.length; k++)
            sheet.insertRule(mod.rules[k], pos++);
      } else {
        while (j < index)
          pos += this.modules[j++].rules.length;
        pos += mod.rules.length;
        j++;
      }
    }
    if (sheet) {
      if (root.adoptedStyleSheets.indexOf(this.sheet) < 0)
        root.adoptedStyleSheets = [this.sheet, ...root.adoptedStyleSheets];
    } else {
      if (changed) {
        let text = "";
        for (let i = 0;i < this.modules.length; i++)
          text += this.modules[i].getRules() + `
`;
        this.styleTag.textContent = text;
      }
      let target = root.head || root;
      if (this.styleTag.parentNode != target)
        target.insertBefore(this.styleTag, target.firstChild);
    }
  }
  setNonce(nonce) {
    if (this.styleTag && this.styleTag.getAttribute("nonce") != nonce)
      this.styleTag.setAttribute("nonce", nonce);
  }
}

// node_modules/w3c-keyname/index.js
var base = {
  8: "Backspace",
  9: "Tab",
  10: "Enter",
  12: "NumLock",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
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
  44: "PrintScreen",
  45: "Insert",
  46: "Delete",
  59: ";",
  61: "=",
  91: "Meta",
  92: "Meta",
  106: "*",
  107: "+",
  108: ",",
  109: "-",
  110: ".",
  111: "/",
  144: "NumLock",
  145: "ScrollLock",
  160: "Shift",
  161: "Shift",
  162: "Control",
  163: "Control",
  164: "Alt",
  165: "Alt",
  173: "-",
  186: ";",
  187: "=",
  188: ",",
  189: "-",
  190: ".",
  191: "/",
  192: "`",
  219: "[",
  220: "\\",
  221: "]",
  222: "'"
};
var shift = {
  48: ")",
  49: "!",
  50: "@",
  51: "#",
  52: "$",
  53: "%",
  54: "^",
  55: "&",
  56: "*",
  57: "(",
  59: ":",
  61: "+",
  173: "_",
  186: ":",
  187: "+",
  188: "<",
  189: "_",
  190: ">",
  191: "?",
  192: "~",
  219: "{",
  220: "|",
  221: "}",
  222: '"'
};
var mac = typeof navigator != "undefined" && /Mac/.test(navigator.platform);
var ie = typeof navigator != "undefined" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (i = 0;i < 10; i++)
  base[48 + i] = base[96 + i] = String(i);
var i;
for (i = 1;i <= 24; i++)
  base[i + 111] = "F" + i;
var i;
for (i = 65;i <= 90; i++) {
  base[i] = String.fromCharCode(i + 32);
  shift[i] = String.fromCharCode(i);
}
var i;
for (code in base)
  if (!shift.hasOwnProperty(code))
    shift[code] = base[code];
var code;
function keyName(event) {
  var ignoreKey = mac && event.metaKey && event.shiftKey && !event.ctrlKey && !event.altKey || ie && event.shiftKey && event.key && event.key.length == 1 || event.key == "Unidentified";
  var name = !ignoreKey && event.key || (event.shiftKey ? shift : base)[event.keyCode] || event.key || "Unidentified";
  if (name == "Esc")
    name = "Escape";
  if (name == "Del")
    name = "Delete";
  if (name == "Left")
    name = "ArrowLeft";
  if (name == "Up")
    name = "ArrowUp";
  if (name == "Right")
    name = "ArrowRight";
  if (name == "Down")
    name = "ArrowDown";
  return name;
}

// node_modules/crelt/index.js
function crelt() {
  var elt = arguments[0];
  if (typeof elt == "string")
    elt = document.createElement(elt);
  var i = 1, next = arguments[1];
  if (next && typeof next == "object" && next.nodeType == null && !Array.isArray(next)) {
    for (var name in next)
      if (Object.prototype.hasOwnProperty.call(next, name)) {
        var value = next[name];
        if (typeof value == "string")
          elt.setAttribute(name, value);
        else if (value != null)
          elt[name] = value;
      }
    i++;
  }
  for (;i < arguments.length; i++)
    add(elt, arguments[i]);
  return elt;
}
function add(elt, child) {
  if (typeof child == "string") {
    elt.appendChild(document.createTextNode(child));
  } else if (child == null) {} else if (child.nodeType != null) {
    elt.appendChild(child);
  } else if (Array.isArray(child)) {
    for (var i = 0;i < child.length; i++)
      add(elt, child[i]);
  } else {
    throw new RangeError("Unsupported child node: " + child);
  }
}

// node_modules/@codemirror/view/dist/index.js
var nav = typeof navigator != "undefined" ? navigator : { userAgent: "", vendor: "", platform: "" };
var doc = typeof document != "undefined" ? document : { documentElement: { style: {} } };
var ie_edge = /* @__PURE__ */ /Edge\/(\d+)/.exec(nav.userAgent);
var ie_upto10 = /* @__PURE__ */ /MSIE \d/.test(nav.userAgent);
var ie_11up = /* @__PURE__ */ /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(nav.userAgent);
var ie2 = !!(ie_upto10 || ie_11up || ie_edge);
var gecko = !ie2 && /* @__PURE__ */ /gecko\/(\d+)/i.test(nav.userAgent);
var chrome = !ie2 && /* @__PURE__ */ /Chrome\/(\d+)/.exec(nav.userAgent);
var webkit = "webkitFontSmoothing" in doc.documentElement.style;
var safari = !ie2 && /* @__PURE__ */ /Apple Computer/.test(nav.vendor);
var ios = safari && (/* @__PURE__ */ /Mobile\/\w+/.test(nav.userAgent) || nav.maxTouchPoints > 2);
var browser = {
  mac: ios || /* @__PURE__ */ /Mac/.test(nav.platform),
  windows: /* @__PURE__ */ /Win/.test(nav.platform),
  linux: /* @__PURE__ */ /Linux|X11/.test(nav.platform),
  ie: ie2,
  ie_version: ie_upto10 ? doc.documentMode || 6 : ie_11up ? +ie_11up[1] : ie_edge ? +ie_edge[1] : 0,
  gecko,
  gecko_version: gecko ? +(/* @__PURE__ */ /Firefox\/(\d+)/.exec(nav.userAgent) || [0, 0])[1] : 0,
  chrome: !!chrome,
  chrome_version: chrome ? +chrome[1] : 0,
  ios,
  android: /* @__PURE__ */ /Android\b/.test(nav.userAgent),
  webkit,
  webkit_version: webkit ? +(/* @__PURE__ */ /\bAppleWebKit\/(\d+)/.exec(nav.userAgent) || [0, 0])[1] : 0,
  safari,
  safari_version: safari ? +(/* @__PURE__ */ /\bVersion\/(\d+(\.\d+)?)/.exec(nav.userAgent) || [0, 0])[1] : 0,
  tabSize: doc.documentElement.style.tabSize != null ? "tab-size" : "-moz-tab-size"
};
function combineAttrs(source, target) {
  for (let name in source) {
    if (name == "class" && target.class)
      target.class += " " + source.class;
    else if (name == "style" && target.style)
      target.style += ";" + source.style;
    else
      target[name] = source[name];
  }
  return target;
}
var noAttrs = /* @__PURE__ */ Object.create(null);
function attrsEq(a, b, ignore) {
  if (a == b)
    return true;
  if (!a)
    a = noAttrs;
  if (!b)
    b = noAttrs;
  let keysA = Object.keys(a), keysB = Object.keys(b);
  if (keysA.length - 0 != keysB.length - 0)
    return false;
  for (let key of keysA) {
    if (key != ignore && (keysB.indexOf(key) == -1 || a[key] !== b[key]))
      return false;
  }
  return true;
}
function setAttrs(dom, attrs) {
  for (let i = dom.attributes.length - 1;i >= 0; i--) {
    let name = dom.attributes[i].name;
    if (attrs[name] == null)
      dom.removeAttribute(name);
  }
  for (let name in attrs) {
    let value = attrs[name];
    if (name == "style")
      dom.style.cssText = value;
    else if (dom.getAttribute(name) != value)
      dom.setAttribute(name, value);
  }
}
function updateAttrs(dom, prev, attrs) {
  let changed = false;
  if (prev) {
    for (let name in prev)
      if (!(attrs && (name in attrs))) {
        changed = true;
        if (name == "style")
          dom.style.cssText = "";
        else
          dom.removeAttribute(name);
      }
  }
  if (attrs) {
    for (let name in attrs)
      if (!(prev && prev[name] == attrs[name])) {
        changed = true;
        if (name == "style")
          dom.style.cssText = attrs[name];
        else
          dom.setAttribute(name, attrs[name]);
      }
  }
  return changed;
}
function getAttrs(dom) {
  let attrs = Object.create(null);
  for (let i = 0;i < dom.attributes.length; i++) {
    let attr = dom.attributes[i];
    attrs[attr.name] = attr.value;
  }
  return attrs;
}

class WidgetType {
  eq(widget) {
    return false;
  }
  updateDOM(dom, view, from) {
    return false;
  }
  compare(other) {
    return this == other || this.constructor == other.constructor && this.eq(other);
  }
  get estimatedHeight() {
    return -1;
  }
  get lineBreaks() {
    return 0;
  }
  ignoreEvent(event) {
    return true;
  }
  coordsAt(dom, pos, side) {
    return null;
  }
  get isHidden() {
    return false;
  }
  get editable() {
    return false;
  }
  destroy(dom) {}
}
var BlockType = /* @__PURE__ */ function(BlockType) {
  BlockType[BlockType["Text"] = 0] = "Text";
  BlockType[BlockType["WidgetBefore"] = 1] = "WidgetBefore";
  BlockType[BlockType["WidgetAfter"] = 2] = "WidgetAfter";
  BlockType[BlockType["WidgetRange"] = 3] = "WidgetRange";
  return BlockType;
}(BlockType || (BlockType = {}));

class Decoration extends RangeValue {
  constructor(startSide, endSide, widget, spec) {
    super();
    this.startSide = startSide;
    this.endSide = endSide;
    this.widget = widget;
    this.spec = spec;
  }
  get heightRelevant() {
    return false;
  }
  static mark(spec) {
    return new MarkDecoration(spec);
  }
  static widget(spec) {
    let side = Math.max(-1e4, Math.min(1e4, spec.side || 0)), block = !!spec.block;
    side += block && !spec.inlineOrder ? side > 0 ? 300000000 : -400000000 : side > 0 ? 1e8 : -1e8;
    return new PointDecoration(spec, side, side, block, spec.widget || null, false);
  }
  static replace(spec) {
    let block = !!spec.block, startSide, endSide;
    if (spec.isBlockGap) {
      startSide = -500000000;
      endSide = 400000000;
    } else {
      let { start, end } = getInclusive(spec, block);
      startSide = (start ? block ? -300000000 : -1 : 500000000) - 1;
      endSide = (end ? block ? 200000000 : 1 : -600000000) + 1;
    }
    return new PointDecoration(spec, startSide, endSide, block, spec.widget || null, true);
  }
  static line(spec) {
    return new LineDecoration(spec);
  }
  static set(of, sort = false) {
    return RangeSet.of(of, sort);
  }
  hasHeight() {
    return this.widget ? this.widget.estimatedHeight > -1 : false;
  }
}
Decoration.none = RangeSet.empty;

class MarkDecoration extends Decoration {
  constructor(spec) {
    let { start, end } = getInclusive(spec);
    super(start ? -1 : 500000000, end ? 1 : -600000000, null, spec);
    this.tagName = spec.tagName || "span";
    this.attrs = spec.class && spec.attributes ? combineAttrs(spec.attributes, { class: spec.class }) : spec.class ? { class: spec.class } : spec.attributes || noAttrs;
  }
  eq(other) {
    return this == other || other instanceof MarkDecoration && this.tagName == other.tagName && attrsEq(this.attrs, other.attrs);
  }
  range(from, to = from) {
    if (from >= to)
      throw new RangeError("Mark decorations may not be empty");
    return super.range(from, to);
  }
}
MarkDecoration.prototype.point = false;

class LineDecoration extends Decoration {
  constructor(spec) {
    super(-200000000, -200000000, null, spec);
  }
  eq(other) {
    return other instanceof LineDecoration && this.spec.class == other.spec.class && attrsEq(this.spec.attributes, other.spec.attributes);
  }
  range(from, to = from) {
    if (to != from)
      throw new RangeError("Line decoration ranges must be zero-length");
    return super.range(from, to);
  }
}
LineDecoration.prototype.mapMode = MapMode.TrackBefore;
LineDecoration.prototype.point = true;

class PointDecoration extends Decoration {
  constructor(spec, startSide, endSide, block, widget, isReplace) {
    super(startSide, endSide, widget, spec);
    this.block = block;
    this.isReplace = isReplace;
    this.mapMode = !block ? MapMode.TrackDel : startSide <= 0 ? MapMode.TrackBefore : MapMode.TrackAfter;
  }
  get type() {
    return this.startSide != this.endSide ? BlockType.WidgetRange : this.startSide <= 0 ? BlockType.WidgetBefore : BlockType.WidgetAfter;
  }
  get heightRelevant() {
    return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0);
  }
  eq(other) {
    return other instanceof PointDecoration && widgetsEq(this.widget, other.widget) && this.block == other.block && this.startSide == other.startSide && this.endSide == other.endSide;
  }
  range(from, to = from) {
    if (this.isReplace && (from > to || from == to && this.startSide > 0 && this.endSide <= 0))
      throw new RangeError("Invalid range for replacement decoration");
    if (!this.isReplace && to != from)
      throw new RangeError("Widget decorations can only have zero-length ranges");
    return super.range(from, to);
  }
}
PointDecoration.prototype.point = true;
function getInclusive(spec, block = false) {
  let { inclusiveStart: start, inclusiveEnd: end } = spec;
  if (start == null)
    start = spec.inclusive;
  if (end == null)
    end = spec.inclusive;
  return { start: start !== null && start !== undefined ? start : block, end: end !== null && end !== undefined ? end : block };
}
function widgetsEq(a, b) {
  return a == b || !!(a && b && a.compare(b));
}
function addRange(from, to, ranges, margin = 0) {
  let last = ranges.length - 1;
  if (last >= 0 && ranges[last] + margin >= from)
    ranges[last] = Math.max(ranges[last], to);
  else
    ranges.push(from, to);
}

class BlockWrapper extends RangeValue {
  constructor(tagName, attributes, rank) {
    super();
    this.tagName = tagName;
    this.attributes = attributes;
    this.rank = rank;
  }
  eq(other) {
    return other == this || other instanceof BlockWrapper && this.tagName == other.tagName && attrsEq(this.attributes, other.attributes);
  }
  static create(spec) {
    return new BlockWrapper(spec.tagName, spec.attributes || noAttrs, spec.rank == null ? 50 : Math.max(0, Math.min(spec.rank, 100)));
  }
  static set(of, sort = false) {
    return RangeSet.of(of, sort);
  }
}
BlockWrapper.prototype.startSide = BlockWrapper.prototype.endSide = -1;
var isElt = (node) => node.nodeType == 1;
var isText = (node) => node.nodeType == 3;
function getSelection(root) {
  let target;
  if (root.nodeType == 11) {
    target = root.getSelection ? root : root.ownerDocument;
  } else {
    target = root;
  }
  return target.getSelection();
}
function contains(dom, node) {
  return node ? dom == node || dom.contains(node.nodeType != 1 ? node.parentNode : node) : false;
}
function hasSelection(dom, selection) {
  if (!selection.anchorNode)
    return false;
  try {
    return contains(dom, selection.anchorNode);
  } catch (_) {
    return false;
  }
}
function clientRectsFor(dom) {
  if (isText(dom))
    return textRange(dom, 0, dom.nodeValue.length).getClientRects();
  else if (isElt(dom))
    return dom.getClientRects();
  else
    return [];
}
function isEquivalentPosition(node, off, targetNode, targetOff) {
  return targetNode ? scanFor(node, off, targetNode, targetOff, -1) || scanFor(node, off, targetNode, targetOff, 1) : false;
}
function domIndex(node) {
  for (var index = 0;; index++) {
    node = node.previousSibling;
    if (!node)
      return index;
  }
}
function isBlockElement(node) {
  return isElt(node) && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(node.nodeName);
}
function scanFor(node, off, targetNode, targetOff, dir) {
  for (;; ) {
    if (node == targetNode && off == targetOff)
      return true;
    if (off == (dir < 0 ? 0 : maxOffset(node))) {
      if (node.nodeName == "DIV")
        return false;
      let parent = node.parentNode;
      if (!parent || !isElt(parent))
        return false;
      off = domIndex(node) + (dir < 0 ? 0 : 1);
      node = parent;
    } else if (isElt(node)) {
      node = node.childNodes[off + (dir < 0 ? -1 : 0)];
      if (isElt(node) && (node.nodeName == "IMG" || node.nodeName == "BR" || node.contentEditable == "false"))
        return false;
      off = dir < 0 ? maxOffset(node) : 0;
    } else {
      return false;
    }
  }
}
function maxOffset(node) {
  return isText(node) ? node.nodeValue.length : node.childNodes.length;
}
function flattenRect(rect, toLeft) {
  let { left, right } = rect;
  if (left == right)
    return rect;
  let x = toLeft ? left : right;
  return { left: x, right: x, top: rect.top, bottom: rect.bottom };
}
function clipMargins(rect, margins) {
  let { left, right, top, bottom } = rect;
  for (let margin of margins) {
    if (margin.left != null)
      left = Math.max(left, margin.left);
    if (margin.right != null)
      right = Math.min(right, margin.right);
    if (margin.top != null)
      top = Math.max(top, margin.top);
    if (margin.bottom != null)
      bottom = Math.min(bottom, margin.bottom);
  }
  return { left, right, top, bottom };
}
function windowRect(win) {
  let vp = win.visualViewport;
  if (vp)
    return {
      left: 0,
      right: vp.width,
      top: 0,
      bottom: vp.height
    };
  return {
    left: 0,
    right: win.innerWidth,
    top: 0,
    bottom: win.innerHeight
  };
}
function getScale(elt, rect) {
  let scaleX = rect.width / elt.offsetWidth;
  let scaleY = rect.height / elt.offsetHeight;
  if (scaleX > 0.995 && scaleX < 1.005 || !isFinite(scaleX) || Math.abs(rect.width - elt.offsetWidth) < 1)
    scaleX = 1;
  if (scaleY > 0.995 && scaleY < 1.005 || !isFinite(scaleY) || Math.abs(rect.height - elt.offsetHeight) < 1)
    scaleY = 1;
  return { scaleX, scaleY };
}
function scrollRectIntoView(dom, rect, margins, side, x, y, xMargin, yMargin, ltr) {
  let doc = dom.ownerDocument, win = doc.defaultView || window;
  for (let cur = dom, stop = false;cur && !stop; ) {
    if (isElt(cur)) {
      let bounding, top = cur == doc.body;
      let scaleX = 1, scaleY = 1, xScroll = true, yScroll = true;
      if (top) {
        bounding = windowRect(win);
      } else {
        let style = getComputedStyle(cur);
        if (/^(fixed|sticky)$/.test(style.position))
          stop = true;
        if (cur.scrollHeight <= cur.clientHeight || !/auto|scroll/.test(style.overflowY))
          yScroll = false;
        if (cur.scrollWidth <= cur.clientWidth || !/auto|scroll/.test(style.overflowX))
          xScroll = false;
        if (!xScroll && !yScroll) {
          cur = cur.assignedSlot || cur.parentNode;
          continue;
        }
        let eltRect = cur.getBoundingClientRect();
        ({ scaleX, scaleY } = getScale(cur, eltRect));
        bounding = {
          left: eltRect.left,
          right: eltRect.left + cur.clientWidth * scaleX,
          top: eltRect.top,
          bottom: eltRect.top + cur.clientHeight * scaleY
        };
      }
      let clip = clipMargins(bounding, margins);
      let moveX = 0, moveY = 0;
      if (!yScroll)
        ;
      else if (y == "nearest") {
        if (rect.top < clip.top + yMargin) {
          moveY = rect.top - (clip.top + yMargin);
          if (side > 0 && rect.bottom > clip.bottom + moveY)
            moveY = rect.bottom - clip.bottom + yMargin;
        } else if (rect.bottom > clip.bottom - yMargin) {
          moveY = rect.bottom - clip.bottom + yMargin;
          if (side < 0 && rect.top - moveY < clip.top)
            moveY = rect.top - (clip.top + yMargin);
        }
      } else {
        let rectHeight = rect.bottom - rect.top, boundingHeight = clip.bottom - clip.top;
        let targetTop = y == "center" && rectHeight <= boundingHeight ? rect.top + rectHeight / 2 - boundingHeight / 2 : y == "start" || y == "center" && side < 0 ? rect.top - yMargin : rect.bottom - boundingHeight + yMargin;
        moveY = targetTop - clip.top;
      }
      if (!xScroll)
        ;
      else if (x == "nearest") {
        if (rect.left < clip.left + xMargin) {
          moveX = rect.left - (clip.left + xMargin);
          if (side > 0 && rect.right > clip.right + moveX)
            moveX = rect.right - clip.right + xMargin;
        } else if (rect.right > clip.right - xMargin) {
          moveX = rect.right - clip.right + xMargin;
          if (side < 0 && rect.left < clip.left + moveX)
            moveX = rect.left - (clip.left + xMargin);
        }
      } else {
        let targetLeft = x == "center" ? rect.left + (rect.right - rect.left) / 2 - (clip.right - clip.left) / 2 : x == "start" == ltr ? rect.left - xMargin : rect.right - (clip.right - clip.left) + xMargin;
        moveX = targetLeft - clip.left;
      }
      if (moveX || moveY) {
        if (top) {
          win.scrollBy(moveX, moveY);
        } else {
          let movedX = 0, movedY = 0;
          if (moveY) {
            let start = cur.scrollTop;
            cur.scrollTop += moveY / scaleY;
            movedY = (cur.scrollTop - start) * scaleY;
          }
          if (moveX) {
            let start = cur.scrollLeft;
            cur.scrollLeft += moveX / scaleX;
            movedX = (cur.scrollLeft - start) * scaleX;
          }
          rect = {
            left: rect.left - movedX,
            top: rect.top - movedY,
            right: rect.right - movedX,
            bottom: rect.bottom - movedY
          };
          if (movedX && Math.abs(movedX - moveX) < 1)
            x = "nearest";
          if (movedY && Math.abs(movedY - moveY) < 1)
            y = "nearest";
        }
      }
      if (top)
        break;
      if (rect.top < bounding.top || rect.bottom > bounding.bottom || rect.left < bounding.left || rect.right > bounding.right)
        rect = {
          left: Math.max(rect.left, bounding.left),
          right: Math.min(rect.right, bounding.right),
          top: Math.max(rect.top, bounding.top),
          bottom: Math.min(rect.bottom, bounding.bottom)
        };
      margins = margins.filter((m) => !cur.contains(m.elt));
      cur = cur.assignedSlot || cur.parentNode;
    } else if (cur.nodeType == 11) {
      cur = cur.host;
    } else {
      break;
    }
  }
}
function scrollableParents(dom, getX = true) {
  let doc = dom.ownerDocument, x = null, y = null;
  for (let cur = dom.parentNode;cur; ) {
    if (cur == doc.body || (!getX || x) && y) {
      break;
    } else if (isElt(cur)) {
      if (!y && cur.scrollHeight > cur.clientHeight && /scroll|auto/.test(getComputedStyle(cur).overflowY))
        y = cur;
      if (getX && !x && cur.scrollWidth > cur.clientWidth && /scroll|auto/.test(getComputedStyle(cur).overflowX))
        x = cur;
      cur = cur.assignedSlot || cur.parentNode;
    } else if (cur.nodeType == 11) {
      cur = cur.host;
    } else {
      break;
    }
  }
  return { x, y };
}

class DOMSelectionState {
  constructor() {
    this.anchorNode = null;
    this.anchorOffset = 0;
    this.focusNode = null;
    this.focusOffset = 0;
  }
  eq(domSel) {
    return this.anchorNode == domSel.anchorNode && this.anchorOffset == domSel.anchorOffset && this.focusNode == domSel.focusNode && this.focusOffset == domSel.focusOffset;
  }
  setRange(range) {
    let { anchorNode, focusNode } = range;
    this.set(anchorNode, Math.min(range.anchorOffset, anchorNode ? maxOffset(anchorNode) : 0), focusNode, Math.min(range.focusOffset, focusNode ? maxOffset(focusNode) : 0));
  }
  set(anchorNode, anchorOffset, focusNode, focusOffset) {
    this.anchorNode = anchorNode;
    this.anchorOffset = anchorOffset;
    this.focusNode = focusNode;
    this.focusOffset = focusOffset;
  }
}
function getScrollStack(target) {
  let stack = [];
  for (let cur = target;cur; cur = cur.nodeType == 11 ? cur.host : cur.parentNode) {
    if (isElt(cur))
      stack.push({ node: cur, left: cur.scrollLeft, top: cur.scrollTop });
  }
  return stack;
}
function restoreScrollStack(stack, vert = true) {
  for (let { node, left, top } of stack) {
    if (vert && node.scrollTop != top)
      node.scrollTop = top;
    if (node.scrollLeft != left)
      node.scrollLeft = left;
  }
}
var preventScrollSupported = null;
if (browser.safari && browser.safari_version >= 26)
  preventScrollSupported = false;
function focusPreventScroll(dom) {
  if (dom.setActive)
    return dom.setActive();
  if (preventScrollSupported)
    return dom.focus(preventScrollSupported);
  let stack = getScrollStack(dom);
  dom.focus(preventScrollSupported == null ? {
    get preventScroll() {
      preventScrollSupported = { preventScroll: true };
      return true;
    }
  } : undefined);
  if (!preventScrollSupported) {
    preventScrollSupported = false;
    restoreScrollStack(stack);
  }
}
var scratchRange;
function textRange(node, from, to = from) {
  let range = scratchRange || (scratchRange = document.createRange());
  range.setEnd(node, to);
  range.setStart(node, from);
  return range;
}
function dispatchKey(elt, name, code, mods) {
  let options = { key: name, code: name, keyCode: code, which: code, cancelable: true };
  if (mods)
    ({ altKey: options.altKey, ctrlKey: options.ctrlKey, shiftKey: options.shiftKey, metaKey: options.metaKey } = mods);
  let down = new KeyboardEvent("keydown", options);
  down.synthetic = true;
  elt.dispatchEvent(down);
  let up = new KeyboardEvent("keyup", options);
  up.synthetic = true;
  elt.dispatchEvent(up);
  return down.defaultPrevented || up.defaultPrevented;
}
function getRoot(node) {
  while (node) {
    if (node && (node.nodeType == 9 || node.nodeType == 11 && node.host))
      return node;
    node = node.assignedSlot || node.parentNode;
  }
  return null;
}
function atElementStart(doc, selection) {
  let { focusNode: node, focusOffset: offset } = selection;
  if (!node || selection.anchorNode != node || selection.anchorOffset != offset)
    return false;
  offset = Math.min(offset, maxOffset(node));
  for (;; ) {
    if (offset) {
      if (!isElt(node))
        return false;
      let prev = node.childNodes[offset - 1];
      if (prev.contentEditable == "false")
        offset--;
      else {
        node = prev;
        offset = maxOffset(node);
      }
    } else if (node == doc) {
      return true;
    } else {
      offset = domIndex(node);
      node = node.parentNode;
    }
  }
}
function isScrolledToBottom(elt) {
  if (elt instanceof Window)
    return elt.pageYOffset > Math.max(0, elt.document.documentElement.scrollHeight - elt.innerHeight - 4);
  return elt.scrollTop > Math.max(1, elt.scrollHeight - elt.clientHeight - 4);
}
function textNodeBefore(startNode, startOffset) {
  for (let node = startNode, offset = startOffset;; ) {
    if (isText(node) && offset > 0) {
      return { node, offset };
    } else if (isElt(node) && offset > 0) {
      if (node.contentEditable == "false")
        return null;
      node = node.childNodes[offset - 1];
      offset = maxOffset(node);
    } else if (node.parentNode && !isBlockElement(node)) {
      offset = domIndex(node);
      node = node.parentNode;
    } else {
      return null;
    }
  }
}
function textNodeAfter(startNode, startOffset) {
  for (let node = startNode, offset = startOffset;; ) {
    if (isText(node) && offset < node.nodeValue.length) {
      return { node, offset };
    } else if (isElt(node) && offset < node.childNodes.length) {
      if (node.contentEditable == "false")
        return null;
      node = node.childNodes[offset];
      offset = 0;
    } else if (node.parentNode && !isBlockElement(node)) {
      offset = domIndex(node) + 1;
      node = node.parentNode;
    } else {
      return null;
    }
  }
}

class DOMPos {
  constructor(node, offset, precise = true) {
    this.node = node;
    this.offset = offset;
    this.precise = precise;
  }
  static before(dom, precise) {
    return new DOMPos(dom.parentNode, domIndex(dom), precise);
  }
  static after(dom, precise) {
    return new DOMPos(dom.parentNode, domIndex(dom) + 1, precise);
  }
}
var Direction = /* @__PURE__ */ function(Direction) {
  Direction[Direction["LTR"] = 0] = "LTR";
  Direction[Direction["RTL"] = 1] = "RTL";
  return Direction;
}(Direction || (Direction = {}));
var LTR = Direction.LTR;
var RTL = Direction.RTL;
function dec(str) {
  let result = [];
  for (let i = 0;i < str.length; i++)
    result.push(1 << +str[i]);
  return result;
}
var LowTypes = /* @__PURE__ */ dec("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008");
var ArabicTypes = /* @__PURE__ */ dec("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333");
var Brackets = /* @__PURE__ */ Object.create(null);
var BracketStack = [];
for (let p of ["()", "[]", "{}"]) {
  let l = /* @__PURE__ */ p.charCodeAt(0), r = /* @__PURE__ */ p.charCodeAt(1);
  Brackets[l] = r;
  Brackets[r] = -l;
}
function charType(ch) {
  return ch <= 247 ? LowTypes[ch] : 1424 <= ch && ch <= 1524 ? 2 : 1536 <= ch && ch <= 1785 ? ArabicTypes[ch - 1536] : 1774 <= ch && ch <= 2220 ? 4 : 8192 <= ch && ch <= 8204 ? 256 : 64336 <= ch && ch <= 65023 ? 4 : 1;
}
var BidiRE = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;

class BidiSpan {
  get dir() {
    return this.level % 2 ? RTL : LTR;
  }
  constructor(from, to, level) {
    this.from = from;
    this.to = to;
    this.level = level;
  }
  side(end, dir) {
    return this.dir == dir == end ? this.to : this.from;
  }
  forward(forward, dir) {
    return forward == (this.dir == dir);
  }
  static find(order, index, level, assoc) {
    let maybe = -1;
    for (let i = 0;i < order.length; i++) {
      let span = order[i];
      if (span.from <= index && span.to >= index) {
        if (span.level == level)
          return i;
        if (maybe < 0 || (assoc != 0 ? assoc < 0 ? span.from < index : span.to > index : order[maybe].level > span.level))
          maybe = i;
      }
    }
    if (maybe < 0)
      throw new RangeError("Index out of range");
    return maybe;
  }
}
function isolatesEq(a, b) {
  if (a.length != b.length)
    return false;
  for (let i = 0;i < a.length; i++) {
    let iA = a[i], iB = b[i];
    if (iA.from != iB.from || iA.to != iB.to || iA.direction != iB.direction || !isolatesEq(iA.inner, iB.inner))
      return false;
  }
  return true;
}
var types = [];
function computeCharTypes(line, rFrom, rTo, isolates, outerType) {
  for (let iI = 0;iI <= isolates.length; iI++) {
    let from = iI ? isolates[iI - 1].to : rFrom, to = iI < isolates.length ? isolates[iI].from : rTo;
    let prevType = iI ? 256 : outerType;
    for (let i = from, prev = prevType, prevStrong = prevType;i < to; i++) {
      let type = charType(line.charCodeAt(i));
      if (type == 512)
        type = prev;
      else if (type == 8 && prevStrong == 4)
        type = 16;
      types[i] = type == 4 ? 2 : type;
      if (type & 7)
        prevStrong = type;
      prev = type;
    }
    for (let i = from, prev = prevType, prevStrong = prevType;i < to; i++) {
      let type = types[i];
      if (type == 128) {
        if (i < to - 1 && prev == types[i + 1] && prev & 24)
          type = types[i] = prev;
        else
          types[i] = 256;
      } else if (type == 64) {
        let end = i + 1;
        while (end < to && types[end] == 64)
          end++;
        let replace = i && prev == 8 || end < rTo && types[end] == 8 ? prevStrong == 1 ? 1 : 8 : 256;
        for (let j = i;j < end; j++)
          types[j] = replace;
        i = end - 1;
      } else if (type == 8 && prevStrong == 1) {
        types[i] = 1;
      }
      prev = type;
      if (type & 7)
        prevStrong = type;
    }
  }
}
function processBracketPairs(line, rFrom, rTo, isolates, outerType) {
  let oppositeType = outerType == 1 ? 2 : 1;
  for (let iI = 0, sI = 0, context = 0;iI <= isolates.length; iI++) {
    let from = iI ? isolates[iI - 1].to : rFrom, to = iI < isolates.length ? isolates[iI].from : rTo;
    for (let i = from, ch, br, type;i < to; i++) {
      if (br = Brackets[ch = line.charCodeAt(i)]) {
        if (br < 0) {
          for (let sJ = sI - 3;sJ >= 0; sJ -= 3) {
            if (BracketStack[sJ + 1] == -br) {
              let flags = BracketStack[sJ + 2];
              let type = flags & 2 ? outerType : !(flags & 4) ? 0 : flags & 1 ? oppositeType : outerType;
              if (type)
                types[i] = types[BracketStack[sJ]] = type;
              sI = sJ;
              break;
            }
          }
        } else if (BracketStack.length == 189) {
          break;
        } else {
          BracketStack[sI++] = i;
          BracketStack[sI++] = ch;
          BracketStack[sI++] = context;
        }
      } else if ((type = types[i]) == 2 || type == 1) {
        let embed = type == outerType;
        context = embed ? 0 : 1;
        for (let sJ = sI - 3;sJ >= 0; sJ -= 3) {
          let cur = BracketStack[sJ + 2];
          if (cur & 2)
            break;
          if (embed) {
            BracketStack[sJ + 2] |= 2;
          } else {
            if (cur & 4)
              break;
            BracketStack[sJ + 2] |= 4;
          }
        }
      }
    }
  }
}
function processNeutrals(rFrom, rTo, isolates, outerType) {
  for (let iI = 0, prev = outerType;iI <= isolates.length; iI++) {
    let from = iI ? isolates[iI - 1].to : rFrom, to = iI < isolates.length ? isolates[iI].from : rTo;
    for (let i = from;i < to; ) {
      let type = types[i];
      if (type == 256) {
        let end = i + 1;
        for (;; ) {
          if (end == to) {
            if (iI == isolates.length)
              break;
            end = isolates[iI++].to;
            to = iI < isolates.length ? isolates[iI].from : rTo;
          } else if (types[end] == 256) {
            end++;
          } else {
            break;
          }
        }
        let beforeL = prev == 1;
        let afterL = (end < rTo ? types[end] : outerType) == 1;
        let replace = beforeL == afterL ? beforeL ? 1 : 2 : outerType;
        for (let j = end, jI = iI, fromJ = jI ? isolates[jI - 1].to : rFrom;j > i; ) {
          if (j == fromJ) {
            j = isolates[--jI].from;
            fromJ = jI ? isolates[jI - 1].to : rFrom;
          }
          types[--j] = replace;
        }
        i = end;
      } else {
        prev = type;
        i++;
      }
    }
  }
}
function emitSpans(line, from, to, level, baseLevel, isolates, order) {
  let ourType = level % 2 ? 2 : 1;
  if (level % 2 == baseLevel % 2) {
    for (let iCh = from, iI = 0;iCh < to; ) {
      let sameDir = true, isNum = false;
      if (iI == isolates.length || iCh < isolates[iI].from) {
        let next = types[iCh];
        if (next != ourType) {
          sameDir = false;
          isNum = next == 16;
        }
      }
      let recurse = !sameDir && ourType == 1 ? [] : null;
      let localLevel = sameDir ? level : level + 1;
      let iScan = iCh;
      run:
        for (;; ) {
          if (iI < isolates.length && iScan == isolates[iI].from) {
            if (isNum)
              break run;
            let iso = isolates[iI];
            if (!sameDir)
              for (let upto = iso.to, jI = iI + 1;; ) {
                if (upto == to)
                  break run;
                if (jI < isolates.length && isolates[jI].from == upto)
                  upto = isolates[jI++].to;
                else if (types[upto] == ourType)
                  break run;
                else
                  break;
              }
            iI++;
            if (recurse) {
              recurse.push(iso);
            } else {
              if (iso.from > iCh)
                order.push(new BidiSpan(iCh, iso.from, localLevel));
              let dirSwap = iso.direction == LTR != !(localLevel % 2);
              computeSectionOrder(line, dirSwap ? level + 1 : level, baseLevel, iso.inner, iso.from, iso.to, order);
              iCh = iso.to;
            }
            iScan = iso.to;
          } else if (iScan == to || (sameDir ? types[iScan] != ourType : types[iScan] == ourType)) {
            break;
          } else {
            iScan++;
          }
        }
      if (recurse)
        emitSpans(line, iCh, iScan, level + 1, baseLevel, recurse, order);
      else if (iCh < iScan)
        order.push(new BidiSpan(iCh, iScan, localLevel));
      iCh = iScan;
    }
  } else {
    for (let iCh = to, iI = isolates.length;iCh > from; ) {
      let sameDir = true, isNum = false;
      if (!iI || iCh > isolates[iI - 1].to) {
        let next = types[iCh - 1];
        if (next != ourType) {
          sameDir = false;
          isNum = next == 16;
        }
      }
      let recurse = !sameDir && ourType == 1 ? [] : null;
      let localLevel = sameDir ? level : level + 1;
      let iScan = iCh;
      run:
        for (;; ) {
          if (iI && iScan == isolates[iI - 1].to) {
            if (isNum)
              break run;
            let iso = isolates[--iI];
            if (!sameDir)
              for (let upto = iso.from, jI = iI;; ) {
                if (upto == from)
                  break run;
                if (jI && isolates[jI - 1].to == upto)
                  upto = isolates[--jI].from;
                else if (types[upto - 1] == ourType)
                  break run;
                else
                  break;
              }
            if (recurse) {
              recurse.push(iso);
            } else {
              if (iso.to < iCh)
                order.push(new BidiSpan(iso.to, iCh, localLevel));
              let dirSwap = iso.direction == LTR != !(localLevel % 2);
              computeSectionOrder(line, dirSwap ? level + 1 : level, baseLevel, iso.inner, iso.from, iso.to, order);
              iCh = iso.from;
            }
            iScan = iso.from;
          } else if (iScan == from || (sameDir ? types[iScan - 1] != ourType : types[iScan - 1] == ourType)) {
            break;
          } else {
            iScan--;
          }
        }
      if (recurse)
        emitSpans(line, iScan, iCh, level + 1, baseLevel, recurse, order);
      else if (iScan < iCh)
        order.push(new BidiSpan(iScan, iCh, localLevel));
      iCh = iScan;
    }
  }
}
function computeSectionOrder(line, level, baseLevel, isolates, from, to, order) {
  let outerType = level % 2 ? 2 : 1;
  computeCharTypes(line, from, to, isolates, outerType);
  processBracketPairs(line, from, to, isolates, outerType);
  processNeutrals(from, to, isolates, outerType);
  emitSpans(line, from, to, level, baseLevel, isolates, order);
}
function computeOrder(line, direction, isolates) {
  if (!line)
    return [new BidiSpan(0, 0, direction == RTL ? 1 : 0)];
  if (direction == LTR && !isolates.length && !BidiRE.test(line))
    return trivialOrder(line.length);
  if (isolates.length)
    while (line.length > types.length)
      types[types.length] = 256;
  let order = [], level = direction == LTR ? 0 : 1;
  computeSectionOrder(line, level, level, isolates, 0, line.length, order);
  return order;
}
function trivialOrder(length) {
  return [new BidiSpan(0, length, 0)];
}
var movedOver = "";
function moveVisually(line, order, dir, start, forward) {
  var _a;
  if (!line.length)
    return null;
  let startIndex = start.head - line.from, spanI;
  if (start.head == line.from && start.assoc < 0) {
    if (!forward)
      return null;
    startIndex = order[spanI = 0].side(false, dir);
  } else if (start.head == line.to && start.assoc > 0) {
    if (forward)
      return null;
    startIndex = order[spanI = order.length - 1].side(true, dir);
  } else {
    spanI = BidiSpan.find(order, startIndex, (_a = start.bidiLevel) !== null && _a !== undefined ? _a : -1, start.assoc);
  }
  let span = order[spanI], spanEnd = span.side(forward, dir);
  if (startIndex == spanEnd) {
    let nextI = spanI += forward ? 1 : -1;
    if (nextI < 0 || nextI >= order.length)
      return null;
    span = order[spanI = nextI];
    startIndex = span.side(!forward, dir);
    spanEnd = span.side(forward, dir);
  }
  let nextIndex = findClusterBreak2(line.text, startIndex, span.forward(forward, dir));
  if (nextIndex < span.from || nextIndex > span.to)
    nextIndex = spanEnd;
  movedOver = line.text.slice(Math.min(startIndex, nextIndex), Math.max(startIndex, nextIndex));
  let nextSpan = spanI == (forward ? order.length - 1 : 0) ? null : order[spanI + (forward ? 1 : -1)];
  if (nextIndex == spanEnd) {
    if (!nextSpan)
      return forward ? EditorSelection.cursor(line.to, 1) : EditorSelection.cursor(line.from, -1);
    if (nextSpan.level + (forward ? 0 : 1) < span.level)
      return EditorSelection.cursor(nextSpan.side(!forward, dir) + line.from, nextSpan.forward(forward, dir) ? 1 : -1, nextSpan.level);
  }
  return EditorSelection.cursor(nextIndex + line.from, span.forward(forward, dir) ? -1 : 1, span.level);
}
function autoDirection(text, from, to) {
  for (let i = from;i < to; i++) {
    let type = charType(text.charCodeAt(i));
    if (type == 1)
      return LTR;
    if (type == 2 || type == 4)
      return RTL;
  }
}
var clickAddsSelectionRange = /* @__PURE__ */ Facet.define();
var dragMovesSelection$1 = /* @__PURE__ */ Facet.define();
var mouseSelectionStyle = /* @__PURE__ */ Facet.define();
var exceptionSink = /* @__PURE__ */ Facet.define();
var updateListener = /* @__PURE__ */ Facet.define();
var inputHandler = /* @__PURE__ */ Facet.define();
var focusChangeEffect = /* @__PURE__ */ Facet.define();
var clipboardInputFilter = /* @__PURE__ */ Facet.define();
var clipboardOutputFilter = /* @__PURE__ */ Facet.define();
var perLineTextDirection = /* @__PURE__ */ Facet.define({
  combine: (values) => values.some((x) => x)
});
var nativeSelectionHidden = /* @__PURE__ */ Facet.define({
  combine: (values) => values.some((x) => x)
});
var scrollHandler = /* @__PURE__ */ Facet.define();

class ScrollTarget {
  constructor(range, y, x, yMargin, xMargin, isSnapshot = false) {
    this.range = range;
    this.y = y;
    this.x = x;
    this.yMargin = yMargin;
    this.xMargin = xMargin;
    this.isSnapshot = isSnapshot;
  }
  map(changes) {
    return changes.empty ? this : new ScrollTarget(this.range.map(changes), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
  }
  clip(state) {
    return this.range.to <= state.doc.length ? this : new ScrollTarget(EditorSelection.cursor(state.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
  }
}
var scrollIntoView = /* @__PURE__ */ StateEffect.define({ map: (t, ch) => t.map(ch) });
var setEditContextFormatting = /* @__PURE__ */ StateEffect.define();
function logException(state, exception, context) {
  let handler = state.facet(exceptionSink);
  if (handler.length)
    handler[0](exception);
  else if (window.onerror && window.onerror(String(exception), context, undefined, undefined, exception))
    ;
  else if (context)
    console.error(context + ":", exception);
  else
    console.error(exception);
}
var editable = /* @__PURE__ */ Facet.define({ combine: (values) => values.length ? values[0] : true });
var nextPluginID = 0;
var viewPlugin = /* @__PURE__ */ Facet.define({
  combine(plugins) {
    return plugins.filter((p, i) => {
      for (let j = 0;j < i; j++)
        if (plugins[j].plugin == p.plugin)
          return false;
      return true;
    });
  }
});

class ViewPlugin {
  constructor(id, create, domEventHandlers, domEventObservers, buildExtensions) {
    this.id = id;
    this.create = create;
    this.domEventHandlers = domEventHandlers;
    this.domEventObservers = domEventObservers;
    this.baseExtensions = buildExtensions(this);
    this.extension = this.baseExtensions.concat(viewPlugin.of({ plugin: this, arg: undefined }));
  }
  of(arg) {
    return this.baseExtensions.concat(viewPlugin.of({ plugin: this, arg }));
  }
  static define(create, spec) {
    const { eventHandlers, eventObservers, provide, decorations: deco } = spec || {};
    return new ViewPlugin(nextPluginID++, create, eventHandlers, eventObservers, (plugin) => {
      let ext = [];
      if (deco)
        ext.push(decorations.of((view) => {
          let pluginInst = view.plugin(plugin);
          return pluginInst ? deco(pluginInst) : Decoration.none;
        }));
      if (provide)
        ext.push(provide(plugin));
      return ext;
    });
  }
  static fromClass(cls, spec) {
    return ViewPlugin.define((view, arg) => new cls(view, arg), spec);
  }
}

class PluginInstance {
  constructor(spec) {
    this.spec = spec;
    this.mustUpdate = null;
    this.value = null;
  }
  get plugin() {
    return this.spec && this.spec.plugin;
  }
  update(view) {
    if (!this.value) {
      if (this.spec) {
        try {
          this.value = this.spec.plugin.create(view, this.spec.arg);
        } catch (e) {
          logException(view.state, e, "CodeMirror plugin crashed");
          this.deactivate();
        }
      }
    } else if (this.mustUpdate) {
      let update = this.mustUpdate;
      this.mustUpdate = null;
      if (this.value.update) {
        try {
          this.value.update(update);
        } catch (e) {
          logException(update.state, e, "CodeMirror plugin crashed");
          if (this.value.destroy)
            try {
              this.value.destroy();
            } catch (_) {}
          this.deactivate();
        }
      }
    }
    return this;
  }
  destroy(view) {
    var _a;
    if ((_a = this.value) === null || _a === undefined ? undefined : _a.destroy) {
      try {
        this.value.destroy();
      } catch (e) {
        logException(view.state, e, "CodeMirror plugin crashed");
      }
    }
  }
  deactivate() {
    this.spec = this.value = null;
  }
}
var editorAttributes = /* @__PURE__ */ Facet.define();
var contentAttributes = /* @__PURE__ */ Facet.define();
var decorations = /* @__PURE__ */ Facet.define();
var blockWrappers = /* @__PURE__ */ Facet.define();
var outerDecorations = /* @__PURE__ */ Facet.define();
var atomicRanges = /* @__PURE__ */ Facet.define();
var bidiIsolatedRanges = /* @__PURE__ */ Facet.define();
function getIsolatedRanges(view, line) {
  let isolates = view.state.facet(bidiIsolatedRanges);
  if (!isolates.length)
    return isolates;
  let sets = isolates.map((i) => i instanceof Function ? i(view) : i);
  let result = [];
  RangeSet.spans(sets, line.from, line.to, {
    point() {},
    span(fromDoc, toDoc, active, open) {
      let from = fromDoc - line.from, to = toDoc - line.from;
      let level = result;
      for (let i = active.length - 1;i >= 0; i--, open--) {
        let direction = active[i].spec.bidiIsolate, update;
        if (open > 0 && level.length && (update = level[level.length - 1]).to == from && update.direction == direction) {
          update.to = to;
          level = update.inner;
        } else {
          let add = { from, to, direction, inner: [] };
          level.push(add);
          level = add.inner;
        }
      }
    }
  });
  return resolveIsolates(line.text, result);
}
function resolveIsolates(text, isolates) {
  for (let i of isolates) {
    if (i.direction == null) {
      for (let pos = i.from, j = 0;pos < i.to; j++) {
        let nextInner = j < i.inner.length ? i.inner[j] : null;
        let dir = autoDirection(text, pos, nextInner ? nextInner.from : i.to);
        if (dir != null) {
          i.direction = dir;
          break;
        }
        if (!nextInner)
          break;
        pos = nextInner.to;
      }
      if (i.direction == null)
        i.direction = Direction.LTR;
    }
    resolveIsolates(text, i.inner);
  }
  return isolates;
}
var scrollMargins = /* @__PURE__ */ Facet.define();
var coveredMargins = /* @__PURE__ */ Facet.define();
function getCoveredMargins(view) {
  let margins = [];
  for (let f of view.state.facet(coveredMargins)) {
    let m = f(view);
    if (m)
      margins.push(m);
  }
  for (let f of view.state.facet(scrollMargins)) {
    let m = f(view);
    if (m) {
      let { win } = view;
      let left = 0, right = win.innerWidth, top = 0, bottom = win.innerHeight;
      if (view.viewState.scrollParent) {
        let rect = view.viewState.scrollParent.getBoundingClientRect();
        left = Math.max(rect.left, left);
        right = Math.min(rect.right, right);
        top = Math.max(rect.top, top);
        bottom = Math.min(rect.bottom, bottom);
      }
      let margin = { elt: view.dom };
      if (m.left != null)
        margin.left = left + m.left;
      if (m.right != null)
        margin.right = right - m.right;
      if (m.top != null)
        margin.top = top + m.top;
      if (m.bottom != null)
        margin.bottom = bottom - m.bottom;
      margins.push(margin);
    }
  }
  return margins;
}
var styleModule = /* @__PURE__ */ Facet.define();

class ChangedRange {
  constructor(fromA, toA, fromB, toB) {
    this.fromA = fromA;
    this.toA = toA;
    this.fromB = fromB;
    this.toB = toB;
  }
  join(other) {
    return new ChangedRange(Math.min(this.fromA, other.fromA), Math.max(this.toA, other.toA), Math.min(this.fromB, other.fromB), Math.max(this.toB, other.toB));
  }
  addToSet(set) {
    let i = set.length, me = this;
    for (;i > 0; i--) {
      let range = set[i - 1];
      if (range.fromA > me.toA)
        continue;
      if (range.toA < me.fromA)
        break;
      me = me.join(range);
      set.splice(i - 1, 1);
    }
    set.splice(i, 0, me);
    return set;
  }
  static extendWithRanges(diff, ranges) {
    if (ranges.length == 0)
      return diff;
    let result = [];
    for (let dI = 0, rI = 0, off = 0;; ) {
      let nextD = dI < diff.length ? diff[dI].fromB : 1e9;
      let nextR = rI < ranges.length ? ranges[rI] : 1e9;
      let fromB = Math.min(nextD, nextR);
      if (fromB == 1e9)
        break;
      let fromA = fromB + off, toB = fromB, toA = fromA;
      for (;; ) {
        if (rI < ranges.length && ranges[rI] <= toB) {
          let end = ranges[rI + 1];
          rI += 2;
          toB = Math.max(toB, end);
          for (let i = dI;i < diff.length && diff[i].fromB <= toB; i++)
            off = diff[i].toA - diff[i].toB;
          toA = Math.max(toA, end + off);
        } else if (dI < diff.length && diff[dI].fromB <= toB) {
          let next = diff[dI++];
          toB = Math.max(toB, next.toB);
          toA = Math.max(toA, next.toA);
          off = next.toA - next.toB;
        } else {
          break;
        }
      }
      result.push(new ChangedRange(fromA, toA, fromB, toB));
    }
    return result;
  }
}

class ViewUpdate {
  constructor(view, state, transactions) {
    this.view = view;
    this.state = state;
    this.transactions = transactions;
    this.flags = 0;
    this.startState = view.state;
    this.changes = ChangeSet.empty(this.startState.doc.length);
    for (let tr of transactions)
      this.changes = this.changes.compose(tr.changes);
    let changedRanges = [];
    this.changes.iterChangedRanges((fromA, toA, fromB, toB) => changedRanges.push(new ChangedRange(fromA, toA, fromB, toB)));
    this.changedRanges = changedRanges;
  }
  static create(view, state, transactions) {
    return new ViewUpdate(view, state, transactions);
  }
  get viewportChanged() {
    return (this.flags & 4) > 0;
  }
  get viewportMoved() {
    return (this.flags & 8) > 0;
  }
  get heightChanged() {
    return (this.flags & 2) > 0;
  }
  get geometryChanged() {
    return this.docChanged || (this.flags & (16 | 2)) > 0;
  }
  get focusChanged() {
    return (this.flags & 1) > 0;
  }
  get docChanged() {
    return !this.changes.empty;
  }
  get selectionSet() {
    return this.transactions.some((tr) => tr.selection);
  }
  get empty() {
    return this.flags == 0 && this.transactions.length == 0;
  }
}
var noChildren = [];

class Tile {
  constructor(dom, length, flags = 0) {
    this.dom = dom;
    this.length = length;
    this.flags = flags;
    this.parent = null;
    dom.cmTile = this;
  }
  get breakAfter() {
    return this.flags & 1;
  }
  get children() {
    return noChildren;
  }
  isWidget() {
    return false;
  }
  get isHidden() {
    return false;
  }
  isComposite() {
    return false;
  }
  isLine() {
    return false;
  }
  isText() {
    return false;
  }
  isBlock() {
    return false;
  }
  get domAttrs() {
    return null;
  }
  sync(track) {
    this.flags |= 2;
    if (this.flags & 4) {
      this.flags &= -5;
      let attrs = this.domAttrs;
      if (attrs)
        setAttrs(this.dom, attrs);
    }
  }
  toString() {
    return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "");
  }
  destroy() {
    this.parent = null;
  }
  setDOM(dom) {
    this.dom = dom;
    dom.cmTile = this;
  }
  get posAtStart() {
    return this.parent ? this.parent.posBefore(this) : 0;
  }
  get posAtEnd() {
    return this.posAtStart + this.length;
  }
  posBefore(tile, start = this.posAtStart) {
    let pos = start;
    for (let child of this.children) {
      if (child == tile)
        return pos;
      pos += child.length + child.breakAfter;
    }
    throw new RangeError("Invalid child in posBefore");
  }
  posAfter(tile) {
    return this.posBefore(tile) + tile.length;
  }
  covers(side) {
    return true;
  }
  coordsIn(pos, side, rtl) {
    return null;
  }
  domPosFor(off, side) {
    let index = domIndex(this.dom);
    let after = this.length ? off > 0 : side > 0;
    return new DOMPos(this.parent.dom, index + (after ? 1 : 0), off == 0 || off == this.length);
  }
  markDirty(attrs) {
    this.flags &= -3;
    if (attrs)
      this.flags |= 4;
    if (this.parent && this.parent.flags & 2)
      this.parent.markDirty(false);
  }
  get overrideDOMText() {
    return null;
  }
  get root() {
    for (let t = this;t; t = t.parent)
      if (t instanceof DocTile)
        return t;
    return null;
  }
  static get(dom) {
    return dom.cmTile;
  }
}

class CompositeTile extends Tile {
  constructor(dom) {
    super(dom, 0);
    this._children = [];
  }
  isComposite() {
    return true;
  }
  get children() {
    return this._children;
  }
  get lastChild() {
    return this.children.length ? this.children[this.children.length - 1] : null;
  }
  append(child) {
    this.children.push(child);
    child.parent = this;
  }
  sync(track) {
    if (this.flags & 2)
      return;
    super.sync(track);
    let parent = this.dom, prev = null, next;
    let tracking = (track === null || track === undefined ? undefined : track.node) == parent ? track : null;
    let length = 0;
    for (let child of this.children) {
      child.sync(track);
      length += child.length + child.breakAfter;
      next = prev ? prev.nextSibling : parent.firstChild;
      if (tracking && next != child.dom)
        tracking.written = true;
      if (child.dom.parentNode == parent) {
        while (next && next != child.dom)
          next = rm$1(next);
      } else {
        parent.insertBefore(child.dom, next);
      }
      prev = child.dom;
    }
    next = prev ? prev.nextSibling : parent.firstChild;
    if (tracking && next)
      tracking.written = true;
    while (next)
      next = rm$1(next);
    this.length = length;
  }
}
function rm$1(dom) {
  let next = dom.nextSibling;
  dom.parentNode.removeChild(dom);
  return next;
}

class DocTile extends CompositeTile {
  constructor(view, dom) {
    super(dom);
    this.view = view;
  }
  owns(tile) {
    for (;tile; tile = tile.parent)
      if (tile == this)
        return true;
    return false;
  }
  isBlock() {
    return true;
  }
  nearest(dom) {
    for (;; ) {
      if (!dom)
        return null;
      let tile = Tile.get(dom);
      if (tile && this.owns(tile))
        return tile;
      dom = dom.parentNode;
    }
  }
  blockTiles(f) {
    for (let stack = [], cur = this, i = 0, pos = 0;; ) {
      if (i == cur.children.length) {
        if (!stack.length)
          return;
        cur = cur.parent;
        if (cur.breakAfter)
          pos++;
        i = stack.pop();
      } else {
        let next = cur.children[i++];
        if (next instanceof BlockWrapperTile) {
          stack.push(i);
          cur = next;
          i = 0;
        } else {
          let end = pos + next.length;
          let result = f(next, pos);
          if (result !== undefined)
            return result;
          pos = end + next.breakAfter;
        }
      }
    }
  }
  resolveBlock(pos, side) {
    let before, beforeOff = -1, after, afterOff = -1;
    this.blockTiles((tile, off) => {
      let end = off + tile.length;
      if (pos >= off && pos <= end) {
        if (tile.isWidget() && side >= -1 && side <= 1) {
          if (tile.flags & 32)
            return true;
          if (tile.flags & 16)
            before = undefined;
        }
        if ((off < pos || pos == end && (side < -1 ? tile.length : tile.covers(1))) && (!before || !tile.isWidget() && before.isWidget())) {
          before = tile;
          beforeOff = pos - off;
        }
        if ((end > pos || pos == off && (side > 1 ? tile.length : tile.covers(-1))) && (!after || !tile.isWidget() && after.isWidget())) {
          after = tile;
          afterOff = pos - off;
        }
      }
    });
    if (!before && !after)
      throw new Error("No tile at position " + pos);
    return before && side < 0 || !after ? { tile: before, offset: beforeOff } : { tile: after, offset: afterOff };
  }
}

class BlockWrapperTile extends CompositeTile {
  constructor(dom, wrapper, partial) {
    super(dom);
    this.wrapper = wrapper;
    this._attrs = partial ? combineAttrs(this.wrapper.attributes, { class: "cm-wrapper-partial-top" }) : this.wrapper.attributes;
  }
  isBlock() {
    return true;
  }
  covers(side) {
    if (!this.children.length)
      return false;
    return side < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1);
  }
  get domAttrs() {
    return this._attrs;
  }
  static of(wrapper, partial, dom) {
    let tile = new BlockWrapperTile(dom || document.createElement(wrapper.tagName), wrapper, partial);
    if (!dom)
      tile.flags |= 4;
    return tile;
  }
}

class LineTile extends CompositeTile {
  constructor(dom, attrs) {
    super(dom);
    this.attrs = attrs;
  }
  isLine() {
    return true;
  }
  static start(attrs, dom, keepAttrs) {
    let line = new LineTile(dom || document.createElement("div"), attrs);
    if (!dom || !keepAttrs)
      line.flags |= 4;
    return line;
  }
  get domAttrs() {
    return this.attrs;
  }
  resolveInline(pos, side, forCoords = false) {
    let before = null, beforeOff = -1, after = null, afterOff = -1;
    function scan(tile, pos) {
      for (let i = 0, off = 0;i < tile.children.length && off <= pos; i++) {
        let child = tile.children[i], end = off + child.length;
        if (end >= pos) {
          if (child.isComposite()) {
            scan(child, pos - off);
          } else if ((!after || forCoords && after.isHidden && (side > 0 && !(after.flags & 32) || forCoords && onSameLine(after, child))) && (end > pos || child.flags & 32 && side <= 1)) {
            after = child;
            afterOff = pos - off;
          } else if (off < pos || child.flags & 16 && !(forCoords && child.isHidden) && side >= -1) {
            before = child;
            beforeOff = pos - off;
          }
        }
        off = end;
      }
    }
    scan(this, pos);
    let target = (side < 0 ? before : after) || before || after;
    return target ? { tile: target, offset: target == before ? beforeOff : afterOff } : null;
  }
  coordsIn(pos, side, rtl) {
    let found = this.resolveInline(pos, side, true);
    if (!found)
      return fallbackRect(this);
    return found.tile.coordsIn(Math.max(0, found.offset), side, rtl);
  }
  domIn(pos, side) {
    let found = this.resolveInline(pos, side);
    if (found) {
      let { tile, offset } = found;
      if (this.dom.contains(tile.dom)) {
        if (tile.isText())
          return new DOMPos(tile.dom, Math.min(tile.dom.nodeValue.length, offset));
        return tile.domPosFor(offset, tile.flags & 16 ? 1 : tile.flags & 32 ? -1 : side);
      }
      let parent = found.tile.parent, saw = false;
      for (let ch of parent.children) {
        if (saw)
          return new DOMPos(ch.dom, 0);
        if (ch == found.tile) {
          saw = true;
        }
      }
    }
    return new DOMPos(this.dom, 0);
  }
}
function fallbackRect(tile) {
  let last = tile.dom.lastChild;
  if (!last)
    return tile.dom.getBoundingClientRect();
  let rects = clientRectsFor(last);
  return rects[rects.length - 1] || null;
}
function onSameLine(a, b) {
  let posA = a.coordsIn(0, 1), posB = b.coordsIn(0, 1);
  return posA && posB && posB.top < posA.bottom;
}

class MarkTile extends CompositeTile {
  constructor(dom, mark) {
    super(dom);
    this.mark = mark;
  }
  get domAttrs() {
    return this.mark.attrs;
  }
  static of(mark, dom) {
    let tile = new MarkTile(dom || document.createElement(mark.tagName), mark);
    if (!dom)
      tile.flags |= 4;
    return tile;
  }
}

class TextTile extends Tile {
  constructor(dom, text) {
    super(dom, text.length);
    this.text = text;
  }
  sync(track) {
    if (this.flags & 2)
      return;
    super.sync(track);
    if (this.dom.nodeValue != this.text) {
      if (track && track.node == this.dom)
        track.written = true;
      this.dom.nodeValue = this.text;
    }
  }
  isText() {
    return true;
  }
  toString() {
    return JSON.stringify(this.text);
  }
  coordsIn(pos, side, rtl) {
    let length = this.dom.nodeValue.length;
    if (pos > length)
      pos = length;
    let from = pos, to = pos, flatten = 0;
    if (pos == 0 && side < 0 || pos == length && side >= 0) {
      if (!(browser.chrome || browser.gecko)) {
        if (pos) {
          from--;
          flatten = 1;
        } else if (to < length) {
          to++;
          flatten = -1;
        }
      }
    } else {
      if (side < 0)
        from--;
      else if (to < length)
        to++;
    }
    let rects = textRange(this.dom, from, to).getClientRects();
    if (!rects.length)
      return null;
    let rect = rects[(flatten ? flatten < 0 : side >= 0) ? 0 : rects.length - 1];
    if (browser.safari && !flatten && rect.width == 0)
      rect = Array.prototype.find.call(rects, (r) => r.width) || rect;
    return rtl == null ? rect : flattenRect(rect, (flatten ? flatten > 0 : side < 0) == rtl);
  }
  static of(text, dom) {
    let tile = new TextTile(dom || document.createTextNode(text), text);
    if (!dom)
      tile.flags |= 2;
    return tile;
  }
}

class WidgetTile extends Tile {
  constructor(dom, length, widget, flags) {
    super(dom, length, flags);
    this.widget = widget;
  }
  isWidget() {
    return true;
  }
  get isHidden() {
    return this.widget.isHidden;
  }
  covers(side) {
    if (this.flags & 48)
      return false;
    return (this.flags & (side < 0 ? 64 : 128)) > 0;
  }
  coordsIn(pos, side) {
    return this.coordsInWidget(pos, side, false);
  }
  coordsInWidget(pos, side, block) {
    let custom = this.widget.coordsAt(this.dom, pos, side);
    if (custom)
      return custom;
    if (block) {
      return flattenRect(this.dom.getBoundingClientRect(), this.length ? pos == 0 : side <= 0);
    } else {
      let rects = this.dom.getClientRects(), rect = null;
      if (!rects.length)
        return null;
      let fromBack = this.flags & 16 ? true : this.flags & 32 ? false : pos > 0;
      for (let i = fromBack ? rects.length - 1 : 0;; i += fromBack ? -1 : 1) {
        rect = rects[i];
        if (pos > 0 ? i == 0 : i == rects.length - 1 || rect.top < rect.bottom)
          break;
      }
      return flattenRect(rect, !fromBack);
    }
  }
  get overrideDOMText() {
    if (!this.length)
      return Text.empty;
    let { root } = this;
    if (!root)
      return Text.empty;
    let start = this.posAtStart;
    return root.view.state.doc.slice(start, start + this.length);
  }
  destroy() {
    super.destroy();
    this.widget.destroy(this.dom);
  }
  static of(widget, view, length, flags, dom) {
    if (!dom) {
      dom = widget.toDOM(view);
      if (!widget.editable)
        dom.contentEditable = "false";
    }
    return new WidgetTile(dom, length, widget, flags);
  }
}

class WidgetBufferTile extends Tile {
  constructor(flags) {
    let img = document.createElement("img");
    img.className = "cm-widgetBuffer";
    img.setAttribute("aria-hidden", "true");
    super(img, 0, flags);
  }
  get isHidden() {
    return true;
  }
  get overrideDOMText() {
    return Text.empty;
  }
  coordsIn(pos, side, rtl) {
    let rect = this.dom.getBoundingClientRect();
    return rtl == null ? rect : flattenRect(rect, side > 0 == rtl);
  }
}

class TilePointer {
  constructor(top) {
    this.index = 0;
    this.beforeBreak = false;
    this.parents = [];
    this.tile = top;
  }
  advance(dist, side, walker) {
    let { tile, index, beforeBreak, parents } = this;
    while (dist || side > 0) {
      if (!tile.isComposite()) {
        let len = tile.length;
        if (index < len && dist) {
          let take = Math.min(dist, len - index);
          if (walker)
            walker.skip(tile, index, index + take);
          dist -= take;
          index += take;
        }
        if (index == len) {
          beforeBreak = !!tile.breakAfter;
          ({ tile, index } = parents.pop());
          index++;
        } else if (!dist) {
          break;
        }
      } else if (beforeBreak) {
        if (!dist)
          break;
        if (walker)
          walker.break();
        dist--;
        beforeBreak = false;
      } else if (index == tile.children.length) {
        if (!dist && !parents.length)
          break;
        if (walker)
          walker.leave(tile);
        beforeBreak = !!tile.breakAfter;
        ({ tile, index } = parents.pop());
        index++;
      } else {
        let next = tile.children[index], brk = next.breakAfter;
        if ((side > 0 ? next.length <= dist : next.length < dist) && (!walker || walker.skip(next, 0, next.length) !== false || !next.isComposite)) {
          beforeBreak = !!brk;
          index++;
          dist -= next.length;
        } else {
          parents.push({ tile, index });
          tile = next;
          index = 0;
          if (walker && next.isComposite())
            walker.enter(next);
        }
      }
    }
    this.tile = tile;
    this.index = index;
    this.beforeBreak = beforeBreak;
    return this;
  }
  get root() {
    return this.parents.length ? this.parents[0].tile : this.tile;
  }
}

class OpenWrapper {
  constructor(from, to, wrapper, rank) {
    this.from = from;
    this.to = to;
    this.wrapper = wrapper;
    this.rank = rank;
  }
}

class TileBuilder {
  constructor(cache, root, blockWrappers) {
    this.cache = cache;
    this.root = root;
    this.blockWrappers = blockWrappers;
    this.curLine = null;
    this.lastBlock = null;
    this.afterWidget = null;
    this.pos = 0;
    this.wrappers = [];
    this.wrapperPos = 0;
    this.lastGapEnd = 0;
  }
  addText(text, marks, openStart, tile) {
    var _a;
    this.flushBuffer();
    let parent = this.ensureMarks(marks, openStart);
    let prev = parent.lastChild;
    if (prev && prev.isText() && !(prev.flags & 8) && prev.length + text.length < 512) {
      this.cache.reused.set(prev, 2);
      let tile = parent.children[parent.children.length - 1] = new TextTile(prev.dom, prev.text + text);
      tile.parent = parent;
    } else {
      parent.append(tile || TextTile.of(text, (_a = this.cache.find(TextTile)) === null || _a === undefined ? undefined : _a.dom));
    }
    this.pos += text.length;
    this.afterWidget = null;
  }
  addComposition(composition, context) {
    let line = this.curLine;
    if (line.dom != context.line.dom) {
      line.setDOM(this.cache.reused.has(context.line) ? freeNode(context.line.dom) : context.line.dom);
      this.cache.reused.set(context.line, 2);
    }
    let head = line;
    for (let i = context.marks.length - 1;i >= 0; i--) {
      let mark = context.marks[i];
      let last = head.lastChild;
      if (last instanceof MarkTile && last.mark.eq(mark.mark)) {
        if (last.dom != mark.dom)
          last.setDOM(freeNode(mark.dom));
        head = last;
      } else {
        let { dom } = mark;
        if (this.cache.reused.get(mark)) {
          let tile = Tile.get(mark.dom);
          if (tile)
            dom = freeNode(mark.dom);
        }
        let nw = MarkTile.of(mark.mark, dom);
        head.append(nw);
        head = nw;
      }
      this.cache.reused.set(mark, 2);
    }
    let oldTile = Tile.get(composition.text);
    if (oldTile)
      this.cache.reused.set(oldTile, 2);
    let text = new TextTile(composition.text, composition.text.nodeValue);
    text.flags |= 8;
    this.pos = composition.range.toB;
    head.append(text);
  }
  addInlineWidget(widget, marks, openStart) {
    let noSpace = this.afterWidget && widget.flags & 48 && (this.afterWidget.flags & 48) == (widget.flags & 48);
    if (!noSpace)
      this.flushBuffer();
    let parent = this.ensureMarks(marks, openStart);
    if (!noSpace && !(widget.flags & 16))
      parent.append(this.getBuffer(1));
    parent.append(widget);
    this.pos += widget.length;
    this.afterWidget = widget;
  }
  addMark(tile, marks, openStart) {
    this.flushBuffer();
    let parent = this.ensureMarks(marks, openStart);
    parent.append(tile);
    this.pos += tile.length;
    this.afterWidget = null;
  }
  addBlockWidget(widget) {
    this.getBlockPos().append(widget);
    this.pos += widget.length;
    if (widget.widget instanceof BlockGapWidget)
      this.lastGapEnd = this.pos;
    this.lastBlock = widget;
    this.endLine();
  }
  continueWidget(length) {
    let widget = this.afterWidget || this.lastBlock;
    widget.length += length;
    this.pos += length;
  }
  addLineStart(attrs, dom) {
    var _a;
    if (!attrs)
      attrs = lineBaseAttrs;
    let tile = LineTile.start(attrs, dom || ((_a = this.cache.find(LineTile)) === null || _a === undefined ? undefined : _a.dom), !!dom);
    this.getBlockPos().append(this.lastBlock = this.curLine = tile);
  }
  addLine(tile) {
    this.getBlockPos().append(tile);
    this.pos += tile.length;
    this.lastBlock = tile;
    this.endLine();
  }
  addBreak() {
    this.lastBlock.flags |= 1;
    this.endLine();
    this.pos++;
  }
  addLineStartIfNotCovered(attrs) {
    if (!this.blockPosCovered())
      this.addLineStart(attrs);
  }
  ensureLine(attrs) {
    if (!this.curLine)
      this.addLineStart(attrs);
  }
  ensureMarks(marks, openStart) {
    var _a;
    let parent = this.curLine;
    for (let i = marks.length - 1;i >= 0; i--) {
      let mark = marks[i], last;
      if (openStart > 0 && (last = parent.lastChild) && last instanceof MarkTile && last.mark.eq(mark)) {
        parent = last;
        openStart--;
      } else {
        let tile = MarkTile.of(mark, (_a = this.cache.find(MarkTile, (m) => m.mark.eq(mark))) === null || _a === undefined ? undefined : _a.dom);
        parent.append(tile);
        parent = tile;
        openStart = 0;
      }
    }
    return parent;
  }
  endLine() {
    if (this.curLine) {
      this.flushBuffer();
      let last = this.curLine.lastChild;
      if (!last || !hasContent(this.curLine, false) || last.dom.nodeName != "BR" && last.isWidget() && !(browser.ios && hasContent(this.curLine, true)))
        this.curLine.append(this.cache.findWidget(BreakWidget, 0, 32) || new WidgetTile(BreakWidget.toDOM(), 0, BreakWidget, 32));
      this.curLine = this.afterWidget = null;
    }
  }
  updateBlockWrappers() {
    if (this.wrapperPos > this.pos + 1e4) {
      this.blockWrappers.goto(this.pos);
      this.wrappers.length = 0;
    }
    for (let i = this.wrappers.length - 1;i >= 0; i--)
      if (this.wrappers[i].to < this.pos)
        this.wrappers.splice(i, 1);
    for (let cur = this.blockWrappers;cur.value && cur.from <= this.pos; cur.next())
      if (cur.to >= this.pos) {
        let rank = cur.rank * 102 + cur.value.rank;
        let wrap = new OpenWrapper(cur.from, cur.to, cur.value, rank), i = this.wrappers.length;
        while (i > 0 && (this.wrappers[i - 1].rank - wrap.rank || this.wrappers[i - 1].to - wrap.to) < 0)
          i--;
        this.wrappers.splice(i, 0, wrap);
      }
    this.wrapperPos = this.pos;
  }
  getBlockPos() {
    var _a;
    this.updateBlockWrappers();
    let parent = this.root;
    for (let wrap of this.wrappers) {
      let last = parent.lastChild;
      if (wrap.from < this.pos && last instanceof BlockWrapperTile && last.wrapper.eq(wrap.wrapper)) {
        parent = last;
      } else {
        let tile = BlockWrapperTile.of(wrap.wrapper, wrap.from < this.lastGapEnd, (_a = this.cache.find(BlockWrapperTile, (t) => t.wrapper.eq(wrap.wrapper))) === null || _a === undefined ? undefined : _a.dom);
        parent.append(tile);
        parent = tile;
      }
    }
    return parent;
  }
  blockPosCovered() {
    let last = this.lastBlock;
    return last != null && !last.breakAfter && (!last.isWidget() || (last.flags & (32 | 128)) > 0);
  }
  getBuffer(side) {
    let flags = 2 | (side < 0 ? 16 : 32);
    let found = this.cache.find(WidgetBufferTile, undefined, 1);
    if (found)
      found.flags = flags;
    return found || new WidgetBufferTile(flags);
  }
  flushBuffer() {
    if (this.afterWidget && !(this.afterWidget.flags & 32)) {
      this.afterWidget.parent.append(this.getBuffer(-1));
      this.afterWidget = null;
    }
  }
}

class TextStream {
  constructor(doc) {
    this.skipCount = 0;
    this.text = "";
    this.textOff = 0;
    this.cursor = doc.iter();
  }
  skip(len) {
    if (this.textOff + len <= this.text.length) {
      this.textOff += len;
    } else {
      this.skipCount += len - (this.text.length - this.textOff);
      this.text = "";
      this.textOff = 0;
    }
  }
  next(maxLen) {
    if (this.textOff == this.text.length) {
      let { value, lineBreak, done } = this.cursor.next(this.skipCount);
      this.skipCount = 0;
      if (done)
        throw new Error("Ran out of text content when drawing inline views");
      this.text = value;
      let len = this.textOff = Math.min(maxLen, value.length);
      return lineBreak ? null : value.slice(0, len);
    }
    let end = Math.min(this.text.length, this.textOff + maxLen);
    let chars = this.text.slice(this.textOff, end);
    this.textOff = end;
    return chars;
  }
}
var buckets = [WidgetTile, LineTile, TextTile, MarkTile, WidgetBufferTile, BlockWrapperTile, DocTile];
for (let i = 0;i < buckets.length; i++)
  buckets[i].bucket = i;

class TileCache {
  constructor(view) {
    this.view = view;
    this.buckets = buckets.map(() => []);
    this.index = buckets.map(() => 0);
    this.reused = new Map;
    this.dir = 1;
  }
  add(tile) {
    let i = tile.constructor.bucket, bucket = this.buckets[i];
    if (bucket.length < 6)
      bucket.push(tile);
    else
      bucket[this.index[i] = (this.index[i] + 1) % 6] = tile;
  }
  find(cls, test, type = 2) {
    let i = cls.bucket;
    let bucket = this.buckets[i], off = this.index[i];
    let [start, end, step] = this.dir > 0 ? [0, bucket.length, 1] : [bucket.length - 1, -1, -1];
    for (let j = start;j != end; j += step) {
      let index = (j + off) % bucket.length, tile = bucket[index];
      if ((!test || test(tile)) && !this.reused.has(tile)) {
        bucket.splice(index, 1);
        if (index < off)
          this.index[i]--;
        this.reused.set(tile, type);
        return tile;
      }
    }
    return null;
  }
  findWidget(widget, length, flags) {
    let widgets = this.buckets[0];
    if (widgets.length)
      for (let i = 0, pass = 0;; i++) {
        if (i == widgets.length) {
          if (pass)
            return null;
          pass = 1;
          i = 0;
        }
        let tile = widgets[i];
        if (!this.reused.has(tile) && (pass == 0 ? tile.widget.compare(widget) : tile.widget.constructor == widget.constructor && widget.updateDOM(tile.dom, this.view, tile.widget))) {
          widgets.splice(i, 1);
          if (i < this.index[0])
            this.index[0]--;
          if (tile.widget == widget && tile.length == length && (tile.flags & (496 | 1)) == flags) {
            this.reused.set(tile, 1);
            return tile;
          } else {
            this.reused.set(tile, 2);
            return new WidgetTile(tile.dom, length, widget, tile.flags & -498 | flags);
          }
        }
      }
  }
  reuse(tile) {
    this.reused.set(tile, 1);
    return tile;
  }
  maybeReuse(tile, type = 2) {
    if (this.reused.has(tile))
      return;
    this.reused.set(tile, type);
    return tile.dom;
  }
  clear() {
    for (let i = 0;i < this.buckets.length; i++)
      this.buckets[i].length = this.index[i] = 0;
  }
}

class TileUpdate {
  constructor(view, old, blockWrappers, decorations, disallowBlockEffectsFor) {
    this.view = view;
    this.decorations = decorations;
    this.disallowBlockEffectsFor = disallowBlockEffectsFor;
    this.openWidget = false;
    this.openMarks = 0;
    this.cache = new TileCache(view);
    this.text = new TextStream(view.state.doc);
    this.builder = new TileBuilder(this.cache, new DocTile(view, view.contentDOM), RangeSet.iter(blockWrappers));
    this.cache.reused.set(old, 2);
    this.old = new TilePointer(old);
    this.reuseWalker = {
      skip: (tile, from, to) => {
        this.cache.add(tile);
        if (tile.isComposite())
          return false;
      },
      enter: (tile) => this.cache.add(tile),
      leave: () => {},
      break: () => {}
    };
  }
  run(changes, composition) {
    let compositionContext = composition && this.getCompositionContext(composition.text);
    for (let posA = 0, posB = 0, i = 0;; ) {
      let next = i < changes.length ? changes[i++] : null;
      let skipA = next ? next.fromA : this.old.root.length;
      if (skipA > posA) {
        let len = skipA - posA;
        this.cache.dir = -1;
        this.preserve(len, !i, !next);
        this.cache.dir = 1;
        posA = skipA;
        posB += len;
      }
      if (!next)
        break;
      if (composition && next.fromA <= composition.range.fromA && next.toA >= composition.range.toA) {
        this.forward(next.fromA, composition.range.fromA, composition.range.fromA < composition.range.toA ? 1 : -1);
        this.emit(posB, composition.range.fromB);
        this.builder.flushBuffer();
        this.cache.clear();
        this.builder.addComposition(composition, compositionContext);
        this.text.skip(composition.range.toB - composition.range.fromB);
        this.forward(composition.range.fromA, next.toA);
        this.emit(composition.range.toB, next.toB);
      } else {
        this.forward(next.fromA, next.toA);
        this.emit(posB, next.toB);
      }
      posB = next.toB;
      posA = next.toA;
    }
    if (this.builder.curLine)
      this.builder.endLine();
    return this.builder.root;
  }
  preserve(length, incStart, incEnd) {
    let activeMarks = getMarks(this.old), openMarks = this.openMarks;
    this.old.advance(length, incEnd ? 1 : -1, {
      skip: (tile, from, to) => {
        if (tile.isWidget()) {
          if (this.openWidget) {
            this.builder.continueWidget(to - from);
          } else {
            let widget = to > 0 || from < tile.length ? WidgetTile.of(tile.widget, this.view, to - from, tile.flags & 496, this.cache.maybeReuse(tile)) : this.cache.reuse(tile);
            if (widget.flags & 256) {
              widget.flags &= -2;
              this.builder.addBlockWidget(widget);
            } else {
              this.builder.ensureLine(null);
              this.builder.addInlineWidget(widget, activeMarks, openMarks);
              openMarks = activeMarks.length;
            }
          }
        } else if (tile.isText()) {
          this.builder.ensureLine(null);
          if (!from && to == tile.length && !this.cache.reused.has(tile)) {
            this.builder.addText(tile.text, activeMarks, openMarks, this.cache.reuse(tile));
          } else {
            this.cache.add(tile);
            this.builder.addText(tile.text.slice(from, to), activeMarks, openMarks);
          }
          openMarks = activeMarks.length;
        } else if (tile.isLine()) {
          tile.flags &= -2;
          this.cache.reused.set(tile, 1);
          this.builder.addLine(tile);
        } else if (tile instanceof WidgetBufferTile) {
          this.cache.add(tile);
        } else if (tile instanceof MarkTile) {
          this.builder.ensureLine(null);
          this.builder.addMark(tile, activeMarks, openMarks);
          this.cache.reused.set(tile, 1);
          openMarks = activeMarks.length;
        } else {
          return false;
        }
        this.openWidget = false;
      },
      enter: (tile) => {
        if (tile.isLine()) {
          this.builder.addLineStart(tile.attrs, this.cache.maybeReuse(tile));
        } else {
          this.cache.add(tile);
          if (tile instanceof MarkTile)
            activeMarks.unshift(tile.mark);
        }
        this.openWidget = false;
      },
      leave: (tile) => {
        if (tile.isLine()) {
          if (activeMarks.length)
            activeMarks.length = openMarks = 0;
        } else if (tile instanceof MarkTile) {
          activeMarks.shift();
          openMarks = Math.min(openMarks, activeMarks.length);
        }
      },
      break: () => {
        this.builder.addBreak();
        this.openWidget = false;
      }
    });
    this.text.skip(length);
  }
  emit(from, to) {
    let pendingLineAttrs = null;
    let b = this.builder, markCount = -1;
    let openEnd = RangeSet.spans(this.decorations, from, to, {
      point: (from, to, deco, active, openStart, index) => {
        if (deco instanceof PointDecoration) {
          if (this.disallowBlockEffectsFor[index]) {
            if (deco.block)
              throw new RangeError("Block decorations may not be specified via plugins");
            if (to > this.view.state.doc.lineAt(from).to)
              throw new RangeError("Decorations that replace line breaks may not be specified via plugins");
          }
          markCount = active.length;
          if (openStart > active.length) {
            b.continueWidget(to - from);
          } else {
            let widget = deco.widget || (deco.block ? NullWidget.block : NullWidget.inline);
            let flags = widgetFlags(deco);
            let tile = this.cache.findWidget(widget, to - from, flags) || WidgetTile.of(widget, this.view, to - from, flags);
            if (deco.block) {
              if (deco.startSide > 0)
                b.addLineStartIfNotCovered(pendingLineAttrs);
              b.addBlockWidget(tile);
            } else {
              b.ensureLine(pendingLineAttrs);
              b.addInlineWidget(tile, active, openStart);
            }
          }
          pendingLineAttrs = null;
        } else {
          pendingLineAttrs = addLineDeco(pendingLineAttrs, deco);
        }
        if (to > from)
          this.text.skip(to - from);
      },
      span: (from, to, active, openStart) => {
        for (let pos = from;pos < to; ) {
          let chars = this.text.next(Math.min(512, to - pos));
          if (chars == null) {
            b.addLineStartIfNotCovered(pendingLineAttrs);
            b.addBreak();
            pos++;
          } else {
            b.ensureLine(pendingLineAttrs);
            b.addText(chars, active, pos == from ? openStart : active.length);
            pos += chars.length;
          }
          pendingLineAttrs = null;
        }
        markCount = active.length;
      }
    });
    if (markCount > -1)
      this.openWidget = openEnd > markCount;
    if (!this.openWidget)
      b.addLineStartIfNotCovered(pendingLineAttrs);
    this.openMarks = openEnd;
  }
  forward(from, to, side = 1) {
    if (to - from <= 10) {
      this.old.advance(to - from, side, this.reuseWalker);
    } else {
      this.old.advance(5, -1, this.reuseWalker);
      this.old.advance(to - from - 10, -1);
      this.old.advance(5, side, this.reuseWalker);
    }
  }
  getCompositionContext(text) {
    let marks = [], line = null;
    for (let parent = text.parentNode;; parent = parent.parentNode) {
      let tile = Tile.get(parent);
      if (parent == this.view.contentDOM)
        break;
      if (tile instanceof MarkTile)
        marks.push(tile);
      else if (tile === null || tile === undefined ? undefined : tile.isLine())
        line = tile;
      else if (tile instanceof BlockWrapperTile)
        ;
      else if (parent.nodeName == "DIV" && !line)
        line = new LineTile(parent, lineBaseAttrs);
      else if (!line)
        marks.push(MarkTile.of(new MarkDecoration({ tagName: parent.nodeName.toLowerCase(), attributes: getAttrs(parent) }), parent));
    }
    if (!line)
      return null;
    return { line, marks };
  }
}
function hasContent(tile, requireText) {
  let scan = (tile) => {
    for (let ch of tile.children)
      if ((requireText ? ch.isText() : ch.length) || scan(ch))
        return true;
    return false;
  };
  return scan(tile);
}
function widgetFlags(deco) {
  let flags = deco.isReplace ? (deco.startSide < 0 ? 64 : 0) | (deco.endSide > 0 ? 128 : 0) : deco.startSide > 0 ? 32 : 16;
  if (deco.block)
    flags |= 256;
  return flags;
}
var lineBaseAttrs = { class: "cm-line" };
function addLineDeco(value, deco) {
  let attrs = deco.spec.attributes, cls = deco.spec.class;
  if (!attrs && !cls)
    return value;
  if (!value)
    value = { class: "cm-line" };
  if (attrs)
    combineAttrs(attrs, value);
  if (cls)
    value.class += " " + cls;
  return value;
}
function getMarks(ptr) {
  let found = [];
  for (let i = ptr.parents.length;i > 1; i--) {
    let tile = i == ptr.parents.length ? ptr.tile : ptr.parents[i].tile;
    if (tile instanceof MarkTile)
      found.push(tile.mark);
  }
  return found;
}
function freeNode(node) {
  let tile = Tile.get(node);
  if (tile)
    tile.setDOM(node.cloneNode());
  return node;
}

class NullWidget extends WidgetType {
  constructor(tag) {
    super();
    this.tag = tag;
  }
  eq(other) {
    return other.tag == this.tag;
  }
  toDOM() {
    return document.createElement(this.tag);
  }
  updateDOM(elt) {
    return elt.nodeName.toLowerCase() == this.tag;
  }
  get isHidden() {
    return true;
  }
}
NullWidget.inline = /* @__PURE__ */ new NullWidget("span");
NullWidget.block = /* @__PURE__ */ new NullWidget("div");
var BreakWidget = /* @__PURE__ */ new class extends WidgetType {
  toDOM() {
    return document.createElement("br");
  }
  get isHidden() {
    return true;
  }
  get editable() {
    return true;
  }
};

class BlockGapWidget extends WidgetType {
  constructor(height) {
    super();
    this.height = height;
  }
  toDOM() {
    let elt = document.createElement("div");
    elt.className = "cm-gap";
    this.updateDOM(elt);
    return elt;
  }
  eq(other) {
    return other.height == this.height;
  }
  updateDOM(elt) {
    elt.style.height = this.height + "px";
    return true;
  }
  get editable() {
    return true;
  }
  get estimatedHeight() {
    return this.height;
  }
  ignoreEvent() {
    return false;
  }
}

class DocView {
  constructor(view) {
    this.view = view;
    this.decorations = [];
    this.blockWrappers = [];
    this.dynamicDecorationMap = [false];
    this.domChanged = null;
    this.hasComposition = null;
    this.editContextFormatting = Decoration.none;
    this.lastCompositionAfterCursor = false;
    this.minWidth = 0;
    this.minWidthFrom = 0;
    this.minWidthTo = 0;
    this.impreciseAnchor = null;
    this.impreciseHead = null;
    this.forceSelection = false;
    this.lastUpdate = Date.now();
    this.updateDeco();
    this.tile = new DocTile(view, view.contentDOM);
    this.updateInner([new ChangedRange(0, 0, 0, view.state.doc.length)], null);
  }
  update(update) {
    var _a;
    let changedRanges = update.changedRanges;
    if (this.minWidth > 0 && changedRanges.length) {
      if (!changedRanges.every(({ fromA, toA }) => toA < this.minWidthFrom || fromA > this.minWidthTo)) {
        this.minWidth = this.minWidthFrom = this.minWidthTo = 0;
      } else {
        this.minWidthFrom = update.changes.mapPos(this.minWidthFrom, 1);
        this.minWidthTo = update.changes.mapPos(this.minWidthTo, 1);
      }
    }
    this.updateEditContextFormatting(update);
    let readCompositionAt = -1;
    if (this.view.inputState.composing >= 0 && !this.view.observer.editContext) {
      if ((_a = this.domChanged) === null || _a === undefined ? undefined : _a.newSel)
        readCompositionAt = this.domChanged.newSel.head;
      else if (!touchesComposition(update.changes, this.hasComposition) && !update.selectionSet)
        readCompositionAt = update.state.selection.main.head;
    }
    let composition = readCompositionAt > -1 ? findCompositionRange(this.view, update.changes, readCompositionAt) : null;
    this.domChanged = null;
    if (this.hasComposition) {
      let { from, to } = this.hasComposition;
      changedRanges = new ChangedRange(from, to, update.changes.mapPos(from, -1), update.changes.mapPos(to, 1)).addToSet(changedRanges.slice());
    }
    this.hasComposition = composition ? { from: composition.range.fromB, to: composition.range.toB } : null;
    if ((browser.ie || browser.chrome) && !composition && update && update.state.doc.lines != update.startState.doc.lines)
      this.forceSelection = true;
    let prevDeco = this.decorations, prevWrappers = this.blockWrappers;
    this.updateDeco();
    let decoDiff = findChangedDeco(prevDeco, this.decorations, update.changes);
    if (decoDiff.length)
      changedRanges = ChangedRange.extendWithRanges(changedRanges, decoDiff);
    let blockDiff = findChangedWrappers(prevWrappers, this.blockWrappers, update.changes);
    if (blockDiff.length)
      changedRanges = ChangedRange.extendWithRanges(changedRanges, blockDiff);
    if (composition && !changedRanges.some((r) => r.fromA <= composition.range.fromA && r.toA >= composition.range.toA))
      changedRanges = composition.range.addToSet(changedRanges.slice());
    if (this.tile.flags & 2 && changedRanges.length == 0) {
      return false;
    } else {
      this.updateInner(changedRanges, composition);
      if (update.transactions.length)
        this.lastUpdate = Date.now();
      return true;
    }
  }
  updateInner(changes, composition) {
    this.view.viewState.setMustMeasure();
    let { observer } = this.view;
    observer.ignore(() => {
      if (composition || changes.length) {
        let oldTile = this.tile;
        let builder = new TileUpdate(this.view, oldTile, this.blockWrappers, this.decorations, this.dynamicDecorationMap);
        if (composition && Tile.get(composition.text))
          builder.cache.reused.set(Tile.get(composition.text), 2);
        this.tile = builder.run(changes, composition);
        destroyDropped(oldTile, builder.cache.reused);
      }
      this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px";
      this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
      let track = browser.chrome || browser.ios ? { node: observer.selectionRange.focusNode, written: false } : undefined;
      this.tile.sync(track);
      if (track && (track.written || observer.selectionRange.focusNode != track.node || !this.tile.dom.contains(track.node)))
        this.forceSelection = true;
      this.tile.dom.style.height = "";
    });
    let gaps = [];
    if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length) {
      for (let child of this.tile.children)
        if (child.isWidget() && child.widget instanceof BlockGapWidget)
          gaps.push(child.dom);
    }
    observer.updateGaps(gaps);
  }
  updateEditContextFormatting(update) {
    this.editContextFormatting = this.editContextFormatting.map(update.changes);
    for (let tr of update.transactions)
      for (let effect of tr.effects)
        if (effect.is(setEditContextFormatting)) {
          this.editContextFormatting = effect.value;
        }
  }
  updateSelection(mustRead = false, fromPointer = false) {
    let { view } = this;
    if (mustRead || !view.observer.selectionRange.focusNode)
      view.observer.readSelectionRange();
    let { dom } = this.tile;
    let activeElt = view.root.activeElement, focused = activeElt == dom;
    let selectionNotFocus = !focused && !(view.state.facet(editable) || dom.tabIndex > -1) && hasSelection(dom, view.observer.selectionRange) && !(activeElt && dom.contains(activeElt));
    if (!(focused || fromPointer || selectionNotFocus))
      return;
    if (view.inputState.androidSelection > -1) {
      view.inputState.androidSelectionNeedsFlush = true;
      return;
    }
    let force = this.forceSelection;
    this.forceSelection = false;
    let main = view.state.selection.main, anchor, head;
    if (main.empty) {
      head = anchor = this.inlineDOMNearPos(main.anchor, main.assoc || 1);
    } else {
      head = this.inlineDOMNearPos(main.head, main.head == main.from ? 1 : -1);
      anchor = this.inlineDOMNearPos(main.anchor, main.anchor == main.from ? 1 : -1);
    }
    if (browser.gecko && main.empty && !this.hasComposition && betweenUneditable(anchor)) {
      let dummy = document.createTextNode("");
      view.observer.ignore(() => anchor.node.insertBefore(dummy, anchor.node.childNodes[anchor.offset] || null));
      anchor = head = new DOMPos(dummy, 0);
      force = true;
    }
    let domSel = view.observer.selectionRange;
    if (force || !domSel.focusNode || (!isEquivalentPosition(anchor.node, anchor.offset, domSel.anchorNode, domSel.anchorOffset) || !isEquivalentPosition(head.node, head.offset, domSel.focusNode, domSel.focusOffset)) && !this.suppressWidgetCursorChange(domSel, main)) {
      view.observer.ignore(() => {
        if (browser.android && browser.chrome && dom.contains(domSel.focusNode) && inUneditable(domSel.focusNode, dom)) {
          dom.blur();
          dom.focus({ preventScroll: true });
        }
        let rawSel = getSelection(view.root);
        if (!rawSel)
          ;
        else if (main.empty) {
          if (browser.gecko) {
            let nextTo = nextToUneditable(anchor.node, anchor.offset);
            if (nextTo && nextTo != (1 | 2)) {
              let text = (nextTo == 1 ? textNodeBefore : textNodeAfter)(anchor.node, anchor.offset);
              if (text)
                anchor = new DOMPos(text.node, text.offset);
            }
          }
          rawSel.collapse(anchor.node, anchor.offset);
          if (main.bidiLevel != null && rawSel.caretBidiLevel !== undefined)
            rawSel.caretBidiLevel = main.bidiLevel;
        } else if (rawSel.extend) {
          rawSel.collapse(anchor.node, anchor.offset);
          try {
            rawSel.extend(head.node, head.offset);
          } catch (_) {}
        } else {
          let range = document.createRange();
          if (main.anchor > main.head)
            [anchor, head] = [head, anchor];
          range.setEnd(head.node, head.offset);
          range.setStart(anchor.node, anchor.offset);
          rawSel.removeAllRanges();
          rawSel.addRange(range);
        }
        if (selectionNotFocus && view.root.activeElement == dom) {
          dom.blur();
          if (activeElt)
            activeElt.focus();
        }
      });
      view.observer.setSelectionRange(anchor, head);
    }
    this.impreciseAnchor = anchor.precise ? null : new DOMPos(domSel.anchorNode, domSel.anchorOffset);
    this.impreciseHead = head.precise ? null : new DOMPos(domSel.focusNode, domSel.focusOffset);
  }
  suppressWidgetCursorChange(sel, cursor) {
    return this.hasComposition && cursor.empty && isEquivalentPosition(sel.focusNode, sel.focusOffset, sel.anchorNode, sel.anchorOffset) && this.posFromDOM(sel.focusNode, sel.focusOffset) == cursor.head;
  }
  enforceCursorAssoc() {
    if (this.hasComposition)
      return;
    let { view } = this, cursor = view.state.selection.main;
    let sel = getSelection(view.root);
    let { anchorNode, anchorOffset } = view.observer.selectionRange;
    if (!sel || !cursor.empty || !cursor.assoc || !sel.modify)
      return;
    let line = this.lineAt(cursor.head, cursor.assoc);
    if (!line)
      return;
    let lineStart = line.posAtStart;
    if (cursor.head == lineStart || cursor.head == lineStart + line.length)
      return;
    let before = this.coordsAt(cursor.head, -1), after = this.coordsAt(cursor.head, 1);
    if (!before || !after || before.bottom > after.top)
      return;
    let dom = this.domAtPos(cursor.head + cursor.assoc, cursor.assoc);
    sel.collapse(dom.node, dom.offset);
    sel.modify("move", cursor.assoc < 0 ? "forward" : "backward", "lineboundary");
    view.observer.readSelectionRange();
    let newRange = view.observer.selectionRange;
    if (view.docView.posFromDOM(newRange.anchorNode, newRange.anchorOffset) != cursor.from)
      sel.collapse(anchorNode, anchorOffset);
  }
  posFromDOM(node, offset) {
    let tile = this.tile.nearest(node);
    if (!tile)
      return this.tile.dom.compareDocumentPosition(node) & 2 ? 0 : this.view.state.doc.length;
    let start = tile.posAtStart;
    if (tile.isComposite()) {
      let after;
      if (node == tile.dom) {
        after = tile.dom.childNodes[offset];
      } else {
        let bias = maxOffset(node) == 0 ? 0 : offset == 0 ? -1 : 1;
        for (;; ) {
          let parent = node.parentNode;
          if (parent == tile.dom)
            break;
          if (bias == 0 && parent.firstChild != parent.lastChild) {
            if (node == parent.firstChild)
              bias = -1;
            else
              bias = 1;
          }
          node = parent;
        }
        if (bias < 0)
          after = node;
        else
          after = node.nextSibling;
      }
      if (after == tile.dom.firstChild)
        return start;
      while (after && !Tile.get(after))
        after = after.nextSibling;
      if (!after)
        return start + tile.length;
      for (let i = 0, pos = start;; i++) {
        let child = tile.children[i];
        if (child.dom == after)
          return pos;
        pos += child.length + child.breakAfter;
      }
    } else if (tile.isText()) {
      return node == tile.dom ? start + offset : start + (offset ? tile.length : 0);
    } else {
      return start;
    }
  }
  domAtPos(pos, side) {
    let { tile, offset } = this.tile.resolveBlock(pos, side);
    if (tile.isWidget())
      return tile.domPosFor(offset, side);
    return tile.domIn(offset, side);
  }
  inlineDOMNearPos(pos, side) {
    let before, beforeOff = -1, beforeBad = false;
    let after, afterOff = -1, afterBad = false;
    this.tile.blockTiles((tile, off) => {
      if (tile.isWidget()) {
        if (tile.flags & 32 && off >= pos)
          return true;
        if (tile.flags & 16)
          beforeBad = true;
      } else {
        let end = off + tile.length;
        if (off <= pos) {
          before = tile;
          beforeOff = pos - off;
          beforeBad = end < pos;
        }
        if (end >= pos && !after) {
          after = tile;
          afterOff = pos - off;
          afterBad = off > pos;
        }
        if (off > pos && after)
          return true;
      }
    });
    if (!before && !after)
      return this.domAtPos(pos, side);
    if (beforeBad && after)
      before = null;
    else if (afterBad && before)
      after = null;
    return before && side < 0 || !after ? before.domIn(beforeOff, side) : after.domIn(afterOff, side);
  }
  coordsAt(pos, side, rtl) {
    let { tile, offset } = this.tile.resolveBlock(pos, side);
    if (tile.isWidget()) {
      if (tile.widget instanceof BlockGapWidget)
        return null;
      return tile.coordsInWidget(offset, side, true);
    }
    return tile.coordsIn(offset, side, rtl);
  }
  lineAt(pos, side) {
    let { tile } = this.tile.resolveBlock(pos, side);
    return tile.isLine() ? tile : null;
  }
  coordsForChar(pos) {
    let { tile, offset } = this.tile.resolveBlock(pos, 1);
    if (!tile.isLine())
      return null;
    function scan(tile, offset) {
      if (tile.isComposite()) {
        for (let ch of tile.children) {
          if (ch.length >= offset) {
            let found = scan(ch, offset);
            if (found)
              return found;
          }
          offset -= ch.length;
          if (offset < 0)
            break;
        }
      } else if (tile.isText() && offset < tile.length) {
        let end = findClusterBreak2(tile.text, offset);
        if (end == offset)
          return null;
        let rects = textRange(tile.dom, offset, end).getClientRects();
        for (let i = 0;i < rects.length; i++) {
          let rect = rects[i];
          if (i == rects.length - 1 || rect.top < rect.bottom && rect.left < rect.right)
            return rect;
        }
      }
      return null;
    }
    return scan(tile, offset);
  }
  measureVisibleLineHeights(viewport) {
    let result = [], { from, to } = viewport;
    let contentWidth = this.view.contentDOM.clientWidth;
    let isWider = contentWidth > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1;
    let widest = -1, ltr = this.view.textDirection == Direction.LTR;
    let spaceAbove = 0;
    let scan = (tile, pos, measureBounds) => {
      for (let i = 0;i < tile.children.length; i++) {
        if (pos > to)
          break;
        let child = tile.children[i], end = pos + child.length;
        let childRect = child.dom.getBoundingClientRect(), { height } = childRect;
        if (measureBounds && !i)
          spaceAbove += childRect.top - measureBounds.top;
        if (child instanceof BlockWrapperTile) {
          if (end > from)
            scan(child, pos, childRect);
        } else if (pos >= from) {
          if (spaceAbove > 0)
            result.push(-spaceAbove);
          result.push(height + spaceAbove);
          spaceAbove = 0;
          if (isWider) {
            let last = child.dom.lastChild;
            let rects = last ? clientRectsFor(last) : [];
            if (rects.length) {
              let rect = rects[rects.length - 1];
              let width = ltr ? rect.right - childRect.left : childRect.right - rect.left;
              if (width > widest) {
                widest = width;
                this.minWidth = contentWidth;
                this.minWidthFrom = pos;
                this.minWidthTo = end;
              }
            }
          }
        }
        if (measureBounds && i == tile.children.length - 1)
          spaceAbove += measureBounds.bottom - childRect.bottom;
        pos = end + child.breakAfter;
      }
    };
    scan(this.tile, 0, null);
    return result;
  }
  textDirectionAt(pos) {
    let { tile } = this.tile.resolveBlock(pos, 1);
    return getComputedStyle(tile.dom).direction == "rtl" ? Direction.RTL : Direction.LTR;
  }
  measureTextSize() {
    let lineMeasure = this.tile.blockTiles((tile) => {
      if (tile.isLine() && tile.children.length && tile.length <= 20) {
        let totalWidth = 0, textHeight;
        for (let child of tile.children) {
          if (!child.isText() || /[^ -~]/.test(child.text))
            return;
          let rects = clientRectsFor(child.dom);
          if (rects.length != 1)
            return;
          totalWidth += rects[0].width;
          textHeight = rects[0].height;
        }
        if (totalWidth)
          return {
            lineHeight: tile.dom.getBoundingClientRect().height,
            charWidth: totalWidth / tile.length,
            textHeight
          };
      }
    });
    if (lineMeasure)
      return lineMeasure;
    let dummy = document.createElement("div"), lineHeight, charWidth, textHeight;
    dummy.className = "cm-line";
    dummy.style.width = "99999px";
    dummy.style.position = "absolute";
    dummy.textContent = "abc def ghi jkl mno pqr stu";
    this.view.observer.ignore(() => {
      this.tile.dom.appendChild(dummy);
      let rect = clientRectsFor(dummy.firstChild)[0];
      lineHeight = dummy.getBoundingClientRect().height;
      charWidth = rect && rect.width ? rect.width / 27 : 7;
      textHeight = rect && rect.height ? rect.height : lineHeight;
      dummy.remove();
    });
    return { lineHeight, charWidth, textHeight };
  }
  computeBlockGapDeco() {
    let deco = [], vs = this.view.viewState;
    for (let pos = 0, i = 0;; i++) {
      let next = i == vs.viewports.length ? null : vs.viewports[i];
      let end = next ? next.from - 1 : this.view.state.doc.length;
      if (end > pos) {
        let height = (vs.lineBlockAt(end).bottom - vs.lineBlockAt(pos).top) / this.view.scaleY;
        deco.push(Decoration.replace({
          widget: new BlockGapWidget(height),
          block: true,
          inclusive: true,
          isBlockGap: true
        }).range(pos, end));
      }
      if (!next)
        break;
      pos = next.to + 1;
    }
    return Decoration.set(deco);
  }
  updateDeco() {
    let i = 1;
    let allDeco = this.view.state.facet(decorations).map((d) => {
      let dynamic = this.dynamicDecorationMap[i++] = typeof d == "function";
      return dynamic ? d(this.view) : d;
    });
    let dynamicOuter = false, outerDeco = this.view.state.facet(outerDecorations).map((d, i) => {
      let dynamic = typeof d == "function";
      if (dynamic)
        dynamicOuter = true;
      return dynamic ? d(this.view) : d;
    });
    if (outerDeco.length) {
      this.dynamicDecorationMap[i++] = dynamicOuter;
      allDeco.push(RangeSet.join(outerDeco));
    }
    this.decorations = [
      this.editContextFormatting,
      ...allDeco,
      this.computeBlockGapDeco(),
      this.view.viewState.lineGapDeco
    ];
    while (i < this.decorations.length)
      this.dynamicDecorationMap[i++] = false;
    this.blockWrappers = this.view.state.facet(blockWrappers).map((v) => typeof v == "function" ? v(this.view) : v);
  }
  scrollIntoView(target) {
    if (target.isSnapshot) {
      let ref = this.view.viewState.lineBlockAt(target.range.head);
      this.view.scrollDOM.scrollTop = ref.top - target.yMargin;
      this.view.scrollDOM.scrollLeft = target.xMargin;
      return;
    }
    for (let handler of this.view.state.facet(scrollHandler)) {
      try {
        if (handler(this.view, target.range, target))
          return true;
      } catch (e) {
        logException(this.view.state, e, "scroll handler");
      }
    }
    let { range } = target;
    let rect = this.coordsAt(range.head, range.assoc || (range.head > range.anchor ? -1 : 1)), other;
    if (!rect)
      return;
    if (!range.empty && (other = this.coordsAt(range.anchor, range.anchor > range.head ? -1 : 1)))
      rect = {
        left: Math.min(rect.left, other.left),
        top: Math.min(rect.top, other.top),
        right: Math.max(rect.right, other.right),
        bottom: Math.max(rect.bottom, other.bottom)
      };
    let { offsetWidth, offsetHeight } = this.view.scrollDOM;
    scrollRectIntoView(this.view.scrollDOM, rect, getCoveredMargins(this.view), range.head < range.anchor ? -1 : 1, target.x, target.y, Math.max(Math.min(target.xMargin, offsetWidth), -offsetWidth), Math.max(Math.min(target.yMargin, offsetHeight), -offsetHeight), this.view.textDirection == Direction.LTR);
    if (window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (rect.top > window.visualViewport.offsetTop + window.visualViewport.height || rect.bottom < window.visualViewport.offsetTop)) {
      let line = this.view.docView.lineAt(range.head, 1);
      if (line) {
        let stack = getScrollStack(line.dom);
        line.dom.scrollIntoView({ block: "nearest" });
        restoreScrollStack(stack, false);
      }
    }
  }
  lineHasWidget(pos) {
    let scan = (child) => child.isWidget() || child.children.some(scan);
    return scan(this.tile.resolveBlock(pos, 1).tile);
  }
  destroy() {
    destroyDropped(this.tile);
  }
}
function destroyDropped(tile, reused) {
  let r = reused === null || reused === undefined ? undefined : reused.get(tile);
  if (r != 1) {
    if (r == null)
      tile.destroy();
    for (let ch of tile.children)
      destroyDropped(ch, reused);
  }
}
function betweenUneditable(pos) {
  return isElt(pos.node) && pos.node.firstChild && (pos.offset == 0 || pos.node.childNodes[pos.offset - 1].contentEditable == "false") && (pos.offset == pos.node.childNodes.length || pos.node.childNodes[pos.offset].contentEditable == "false");
}
function findCompositionNode(view, headPos) {
  let sel = view.observer.selectionRange;
  if (!sel.focusNode)
    return null;
  let textBefore = textNodeBefore(sel.focusNode, sel.focusOffset);
  let textAfter = textNodeAfter(sel.focusNode, sel.focusOffset);
  let textNode = textBefore || textAfter;
  if (textAfter && textBefore && textAfter.node != textBefore.node) {
    let tileAfter = Tile.get(textAfter.node);
    if (!tileAfter || tileAfter.isText() && tileAfter.text != textAfter.node.nodeValue) {
      textNode = textAfter;
    } else if (view.docView.lastCompositionAfterCursor) {
      let tileBefore = Tile.get(textBefore.node);
      if (!(!tileBefore || tileBefore.isText() && tileBefore.text != textBefore.node.nodeValue))
        textNode = textAfter;
    }
  }
  view.docView.lastCompositionAfterCursor = textNode != textBefore;
  if (!textNode)
    return null;
  let from = headPos - textNode.offset;
  return { from, to: from + textNode.node.nodeValue.length, node: textNode.node };
}
function findCompositionRange(view, changes, headPos) {
  let found = findCompositionNode(view, headPos);
  if (!found)
    return null;
  let { node: textNode, from, to } = found, text = textNode.nodeValue;
  if (/[\n\r]/.test(text))
    return null;
  if (view.state.doc.sliceString(found.from, found.to) != text)
    return null;
  let inv = changes.invertedDesc;
  return { range: new ChangedRange(inv.mapPos(from), inv.mapPos(to), from, to), text: textNode };
}
function nextToUneditable(node, offset) {
  if (!isElt(node))
    return 0;
  return (offset && node.childNodes[offset - 1].contentEditable == "false" ? 1 : 0) | (offset < node.childNodes.length && node.childNodes[offset].contentEditable == "false" ? 2 : 0);
}
var DecorationComparator$1 = class DecorationComparator {
  constructor() {
    this.changes = [];
  }
  compareRange(from, to) {
    addRange(from, to, this.changes);
  }
  comparePoint(from, to) {
    addRange(from, to, this.changes);
  }
  boundChange(pos) {
    addRange(pos, pos, this.changes);
  }
};
function findChangedDeco(a, b, diff) {
  let comp = new DecorationComparator$1;
  RangeSet.compare(a, b, diff, comp);
  return comp.changes;
}

class WrapperComparator {
  constructor() {
    this.changes = [];
  }
  compareRange(from, to) {
    addRange(from, to, this.changes);
  }
  comparePoint() {}
  boundChange(pos) {
    addRange(pos, pos, this.changes);
  }
}
function findChangedWrappers(a, b, diff) {
  let comp = new WrapperComparator;
  RangeSet.compare(a, b, diff, comp);
  return comp.changes;
}
function inUneditable(node, inside) {
  for (let cur = node;cur && cur != inside; cur = cur.assignedSlot || cur.parentNode) {
    if (isElt(cur) && cur.contentEditable == "false")
      return true;
  }
  return false;
}
function touchesComposition(changes, composition) {
  let touched = false;
  if (composition)
    changes.iterChangedRanges((from, to) => {
      if (from < composition.to && to > composition.from)
        touched = true;
    });
  return touched;
}
function groupAt(state, pos, bias = 1) {
  let categorize = state.charCategorizer(pos);
  let line = state.doc.lineAt(pos), linePos = pos - line.from;
  if (line.length == 0)
    return EditorSelection.cursor(pos);
  if (linePos == 0)
    bias = 1;
  else if (linePos == line.length)
    bias = -1;
  let from = linePos, to = linePos;
  if (bias < 0)
    from = findClusterBreak2(line.text, linePos, false);
  else
    to = findClusterBreak2(line.text, linePos);
  let cat = categorize(line.text.slice(from, to));
  while (from > 0) {
    let prev = findClusterBreak2(line.text, from, false);
    if (categorize(line.text.slice(prev, from)) != cat)
      break;
    from = prev;
  }
  while (to < line.length) {
    let next = findClusterBreak2(line.text, to);
    if (categorize(line.text.slice(to, next)) != cat)
      break;
    to = next;
  }
  return EditorSelection.undirectionalRange(from + line.from, to + line.from);
}
function posAtCoordsImprecise(view, contentRect, block, x, y) {
  let into = Math.round((x - contentRect.left) * view.defaultCharacterWidth);
  if (view.lineWrapping && block.height > view.defaultLineHeight * 1.5) {
    let textHeight = view.viewState.heightOracle.textHeight;
    let line = Math.floor((y - block.top - (view.defaultLineHeight - textHeight) * 0.5) / textHeight);
    into += line * view.viewState.heightOracle.lineLength;
  }
  let content = view.state.sliceDoc(block.from, block.to);
  return block.from + findColumn(content, into, view.state.tabSize);
}
function blockAt(view, pos, side) {
  let line = view.lineBlockAt(pos);
  if (Array.isArray(line.type)) {
    let best;
    for (let l of line.type) {
      if (l.from > pos)
        break;
      if (l.to < pos)
        continue;
      if (l.from < pos && l.to > pos)
        return l;
      if (!best || l.type == BlockType.Text && (best.type != l.type || (side < 0 ? l.from < pos : l.to > pos)))
        best = l;
    }
    return best || line;
  }
  return line;
}
function moveToLineBoundary(view, start, forward, includeWrap) {
  let block = blockAt(view, start.head, start.assoc || -1);
  let coords = !includeWrap || block.type != BlockType.Text || !(view.lineWrapping || block.widgetLineBreaks) ? null : view.coordsAtPos(start.assoc < 0 && start.head > block.from ? start.head - 1 : start.head);
  if (coords) {
    let editorRect = view.dom.getBoundingClientRect();
    let direction = view.textDirectionAt(block.from);
    let pos = view.posAndSideAtCoords({
      x: forward == (direction == Direction.LTR) ? editorRect.right - 1 : editorRect.left + 1,
      y: (coords.top + coords.bottom) / 2
    });
    if (pos)
      return EditorSelection.cursor(pos.pos, pos.assoc);
  }
  return EditorSelection.cursor(forward ? block.to : block.from, forward ? 1 : -1);
}
function moveByChar(view, start, forward, by) {
  let line = view.state.doc.lineAt(start.head), spans = view.bidiSpans(line);
  let direction = view.textDirectionAt(line.from);
  for (let cur = start, check = null;; ) {
    let next = moveVisually(line, spans, direction, cur, forward), char = movedOver;
    if (!next) {
      if (line.number == (forward ? view.state.doc.lines : 1))
        return cur;
      char = `
`;
      line = view.state.doc.line(line.number + (forward ? 1 : -1));
      spans = view.bidiSpans(line);
      next = forward ? EditorSelection.cursor(line.from, -1) : EditorSelection.cursor(line.to, 1);
    }
    if (!check) {
      if (!by)
        return next;
      check = by(char);
    } else if (!check(char)) {
      return cur;
    }
    cur = next;
  }
}
function byGroup(view, pos, start) {
  let categorize = view.state.charCategorizer(pos);
  let cat = categorize(start);
  return (next) => {
    let nextCat = categorize(next);
    if (cat == CharCategory.Space)
      cat = nextCat;
    return cat == nextCat;
  };
}
function moveVertically(view, start, forward, distance) {
  let startPos = start.head, dir = forward ? 1 : -1;
  if (startPos == (forward ? view.state.doc.length : 0))
    return EditorSelection.cursor(startPos, start.assoc);
  let goal = start.goalColumn, startY;
  let rect = view.contentDOM.getBoundingClientRect();
  let startCoords = view.coordsAtPos(startPos, start.assoc || ((start.empty ? forward : start.head == start.from) ? 1 : -1));
  let docTop = view.documentTop;
  if (startCoords) {
    if (goal == null)
      goal = startCoords.left - rect.left;
    startY = dir < 0 ? startCoords.top : startCoords.bottom;
  } else {
    let line = view.viewState.lineBlockAt(startPos);
    if (goal == null)
      goal = Math.min(rect.right - rect.left, view.defaultCharacterWidth * (startPos - line.from));
    startY = (dir < 0 ? line.top : line.bottom) + docTop;
  }
  let resolvedGoal = rect.left + goal;
  let halfText = view.viewState.heightOracle.textHeight >> 1, dist = distance !== null && distance !== undefined ? distance : halfText;
  for (let scan = 0;; scan += halfText) {
    let y = startY + (dist + scan) * dir;
    let pos = posAtCoords(view, { x: resolvedGoal, y }, false, dir);
    if (forward ? y > rect.bottom : y < rect.top)
      return EditorSelection.cursor(pos.pos, pos.assoc);
    let posCoords = view.coordsAtPos(pos.pos, pos.assoc), mid = posCoords ? (posCoords.top + posCoords.bottom) / 2 : 0;
    if (!posCoords || (forward ? mid > startY : mid < startY))
      return EditorSelection.cursor(pos.pos, pos.assoc, undefined, goal);
  }
}
function skipAtomicRanges(atoms, pos, bias) {
  for (;; ) {
    let moved = 0;
    for (let set of atoms) {
      set.between(pos - 1, pos + 1, (from, to, value) => {
        if (pos > from && pos < to) {
          let side = moved || bias || (pos - from < to - pos ? -1 : 1);
          pos = side < 0 ? from : to;
          moved = side;
        }
      });
    }
    if (!moved)
      return pos;
  }
}
function skipAtomsForSelection(atoms, sel) {
  let ranges = null;
  for (let i = 0;i < sel.ranges.length; i++) {
    let range = sel.ranges[i], updated = null;
    if (range.empty) {
      let pos = skipAtomicRanges(atoms, range.from, 0);
      if (pos != range.from)
        updated = EditorSelection.cursor(pos, -1);
    } else {
      let from = skipAtomicRanges(atoms, range.from, -1);
      let to = skipAtomicRanges(atoms, range.to, 1);
      if (from != range.from || to != range.to) {
        if (range.undirectional)
          updated = EditorSelection.undirectionalRange(range.from, range.to);
        else
          updated = EditorSelection.range(range.from == range.anchor ? from : to, range.from == range.head ? from : to);
      }
    }
    if (updated) {
      if (!ranges)
        ranges = sel.ranges.slice();
      ranges[i] = updated;
    }
  }
  return ranges ? EditorSelection.create(ranges, sel.mainIndex) : sel;
}
function skipAtoms(view, oldPos, pos) {
  let newPos = skipAtomicRanges(view.state.facet(atomicRanges).map((f) => f(view)), pos.from, oldPos.head > pos.from ? -1 : 1);
  return newPos == pos.from ? pos : EditorSelection.cursor(newPos, newPos < pos.from ? 1 : -1);
}

class PosAssoc {
  constructor(pos, assoc) {
    this.pos = pos;
    this.assoc = assoc;
  }
}
function posAtCoords(view, coords, precise, scanY) {
  let content = view.contentDOM.getBoundingClientRect(), docTop = content.top + view.viewState.paddingTop;
  let { x, y } = coords, yOffset = y - docTop, block;
  for (;; ) {
    if (yOffset < 0)
      return new PosAssoc(0, 1);
    if (yOffset > view.viewState.docHeight)
      return new PosAssoc(view.state.doc.length, -1);
    block = view.elementAtHeight(yOffset);
    if (scanY == null)
      break;
    if (block.type == BlockType.Text) {
      if (scanY < 0 ? block.to < view.viewport.from : block.from > view.viewport.to)
        break;
      let rect = view.docView.coordsAt(scanY < 0 ? block.from : block.to, scanY > 0 ? -1 : 1);
      if (rect && (scanY < 0 ? rect.top <= yOffset + docTop : rect.bottom >= yOffset + docTop))
        break;
    }
    let halfLine = view.viewState.heightOracle.textHeight / 2;
    yOffset = scanY > 0 ? block.bottom + halfLine : block.top - halfLine;
  }
  if (view.viewport.from >= block.to || view.viewport.to <= block.from) {
    if (precise)
      return null;
    if (block.type == BlockType.Text) {
      let pos = posAtCoordsImprecise(view, content, block, x, y);
      return new PosAssoc(pos, pos == block.from ? 1 : -1);
    }
  }
  if (block.type != BlockType.Text)
    return yOffset < (block.top + block.bottom) / 2 ? new PosAssoc(block.from, 1) : new PosAssoc(block.to, -1);
  let line = view.docView.lineAt(block.from, 2);
  if (!line || line.length != block.length)
    line = view.docView.lineAt(block.from, -2);
  return new InlineCoordsScan(view, x, y, view.textDirectionAt(block.from)).scanTile(line, block.from);
}

class InlineCoordsScan {
  constructor(view, x, y, baseDir) {
    this.view = view;
    this.x = x;
    this.y = y;
    this.baseDir = baseDir;
    this.line = null;
    this.spans = null;
  }
  bidiSpansAt(pos) {
    if (!this.line || this.line.from > pos || this.line.to < pos) {
      this.line = this.view.state.doc.lineAt(pos);
      this.spans = this.view.bidiSpans(this.line);
    }
    return this;
  }
  baseDirAt(pos, side) {
    let { line, spans } = this.bidiSpansAt(pos);
    let level = spans[BidiSpan.find(spans, pos - line.from, -1, side)].level;
    return level == this.baseDir;
  }
  dirAt(pos, side) {
    let { line, spans } = this.bidiSpansAt(pos);
    return spans[BidiSpan.find(spans, pos - line.from, -1, side)].dir;
  }
  bidiIn(from, to) {
    let { spans, line } = this.bidiSpansAt(from);
    return spans.length > 1 || spans.length && (spans[0].level != this.baseDir || spans[0].to + line.from < to);
  }
  scan(positions, getRects, recursed = false) {
    let lo = 0, hi = positions.length - 1, seen = new Set;
    let bidi = this.bidiIn(positions[0], positions[hi]);
    let above, below;
    let closestI = -1, closestDx = 1e9, closestRect;
    search:
      while (lo < hi) {
        let dist = hi - lo, mid = lo + hi >> 1;
        adjust:
          if (seen.has(mid)) {
            for (let i = 1;i < dist; i++) {
              let scan = mid + i;
              if (scan >= hi)
                scan -= dist;
              if (!seen.has(scan)) {
                mid = scan;
                break adjust;
              }
            }
            break search;
          }
        seen.add(mid);
        let rects = getRects(mid), side = 0;
        if (rects)
          for (let i = 0;i < rects.length; i++) {
            let rect = rects[i];
            if (rect.width == 0 && rects.length > 1)
              continue;
            if (rect.bottom < this.y) {
              if (!above || above.bottom < rect.bottom)
                above = rect;
              side = 1;
            } else if (rect.top > this.y) {
              if (!below || below.top > rect.top)
                below = rect;
              side = -1;
            } else {
              let off = rect.left > this.x ? this.x - rect.left : rect.right < this.x ? this.x - rect.right : 0;
              let dx = Math.abs(off);
              if (dx < closestDx) {
                closestI = mid;
                closestDx = dx;
                closestRect = rect;
              }
              if (off)
                side = off < 0 == (this.baseDir == Direction.LTR) ? -1 : 1;
            }
          }
        if (side == -1 && (!bidi || this.baseDirAt(positions[mid], 1)))
          hi = mid;
        else if (side == 1 && (!bidi || this.baseDirAt(positions[mid + 1], -1)))
          lo = mid + 1;
      }
    if (!closestRect) {
      if (!below && !above)
        return { i: 0, after: false };
      let side = above && (!below || this.y - above.bottom < below.top - this.y) ? above : below;
      this.y = (side.top + side.bottom) / 2;
      return this.scan(positions, getRects, true);
    }
    if (closestDx && !recursed) {
      let { top, bottom } = closestRect;
      if (above && above.bottom > (top + top + bottom) / 3) {
        this.y = above.bottom - 1;
        return this.scan(positions, getRects, true);
      }
      if (below && below.top < (top + bottom + bottom) / 3) {
        this.y = below.top + 1;
        return this.scan(positions, getRects, true);
      }
    }
    let ltr = (bidi ? this.dirAt(positions[closestI], 1) : this.baseDir) == Direction.LTR;
    return {
      i: closestI,
      after: this.x > (closestRect.left + closestRect.right) / 2 == ltr
    };
  }
  scanText(tile, offset) {
    let positions = [];
    for (let i = 0;i < tile.length; i = findClusterBreak2(tile.text, i))
      positions.push(offset + i);
    positions.push(offset + tile.length);
    let scan = this.scan(positions, (i) => {
      let off = positions[i] - offset, end = positions[i + 1] - offset;
      return textRange(tile.dom, off, end).getClientRects();
    });
    return scan.after ? new PosAssoc(positions[scan.i + 1], -1) : new PosAssoc(positions[scan.i], 1);
  }
  scanTile(tile, offset) {
    if (!tile.length)
      return new PosAssoc(offset, 1);
    if (tile.children.length == 1) {
      let child = tile.children[0];
      if (child.isText())
        return this.scanText(child, offset);
      else if (child.isComposite())
        return this.scanTile(child, offset);
    }
    let positions = [offset];
    for (let i = 0, pos = offset;i < tile.children.length; i++)
      positions.push(pos += tile.children[i].length);
    let scan = this.scan(positions, (i) => {
      let child = tile.children[i];
      if (child.flags & 48)
        return null;
      return (isElt(child.dom) ? child.dom : textRange(child.dom, 0, child.length)).getClientRects();
    });
    let child = tile.children[scan.i], pos = positions[scan.i];
    if (child.isText())
      return this.scanText(child, pos);
    if (child.isComposite())
      return this.scanTile(child, pos);
    return scan.after ? new PosAssoc(positions[scan.i + 1], -1) : new PosAssoc(pos, 1);
  }
}
var LineBreakPlaceholder = "￿";

class DOMReader {
  constructor(points, view) {
    this.points = points;
    this.text = "";
    this.afterBreak = true;
    this.lineSeparator = view.state.facet(EditorState.lineSeparator);
  }
  append(text) {
    this.text += text;
    if (text.length)
      this.afterBreak = false;
  }
  lineBreak() {
    this.text += LineBreakPlaceholder;
    this.afterBreak = true;
  }
  readRange(start, after, end) {
    for (let cur = start;cur; ) {
      if (after) {
        let next = cur.nextSibling;
        if (!next) {
          cur = cur.parentNode;
          let tile = Tile.get(cur);
          if (tile && !tile.parent)
            break;
          this.findPointAtEnd(cur);
          if ((tile ? tile.breakAfter : isBlockElement(cur)) && !isEmptyToEnd(cur, end))
            this.lineBreak();
        } else if (next == end) {
          break;
        } else {
          cur = next;
          after = false;
        }
      } else {
        this.findPointBefore(cur);
        let tile = Tile.get(cur), fromTile = tile && tile.overrideDOMText;
        if (fromTile != null) {
          this.findPointInside(cur, fromTile.length);
          for (let i = fromTile.iter();!i.next().done; ) {
            if (i.lineBreak)
              this.lineBreak();
            else
              this.append(i.value);
          }
        } else if (isText(cur)) {
          this.readTextNode(cur);
        } else if (cur.nodeName == "BR") {
          if (cur.nextSibling)
            this.lineBreak();
        } else if (isElt(cur)) {
          if ((tile ? tile.isBlock() : isBlockElement(cur)) && !this.afterBreak)
            this.lineBreak();
          let child = cur.firstChild;
          if (child) {
            if (child == end)
              break;
            cur = child;
            continue;
          } else if (tile ? tile.breakAfter : isBlockElement(cur) && !isEmptyToEnd(cur, end)) {
            this.lineBreak();
          }
        }
        after = true;
      }
    }
    return this;
  }
  readTextNode(node) {
    let text = node.nodeValue;
    for (let point of this.points)
      if (point.node == node)
        point.pos = this.text.length + Math.min(point.offset, text.length);
    for (let off = 0, re = this.lineSeparator ? null : /\r\n?|\n/g;; ) {
      let nextBreak = -1, breakSize = 1, m;
      if (this.lineSeparator) {
        nextBreak = text.indexOf(this.lineSeparator, off);
        breakSize = this.lineSeparator.length;
      } else if (m = re.exec(text)) {
        nextBreak = m.index;
        breakSize = m[0].length;
      }
      this.append(text.slice(off, nextBreak < 0 ? text.length : nextBreak));
      if (nextBreak < 0)
        break;
      this.lineBreak();
      if (breakSize > 1) {
        for (let point of this.points)
          if (point.node == node && point.pos > this.text.length)
            point.pos -= breakSize - 1;
      }
      off = nextBreak + breakSize;
    }
  }
  findPointBefore(node) {
    let parent = node.parentNode;
    for (let point of this.points)
      if (point.node == parent && parent.childNodes[point.offset] == node)
        point.pos = this.text.length;
  }
  findPointAtEnd(node) {
    for (let point of this.points)
      if (point.node == node && point.offset == node.childNodes.length)
        point.pos = this.text.length;
  }
  findPointInside(node, length) {
    for (let point of this.points)
      if (isText(node) ? point.node == node : node.contains(point.node))
        point.pos = this.text.length + (isAtEnd(node, point.node, point.offset) ? length : 0);
  }
}
function isAtEnd(parent, node, offset) {
  for (;; ) {
    if (!node || offset < maxOffset(node))
      return false;
    if (node == parent)
      return true;
    offset = domIndex(node) + 1;
    node = node.parentNode;
  }
}
function isEmptyToEnd(node, end) {
  let widgets;
  for (let cur = node.nextSibling;cur && node != end; cur = cur.nextSibling) {
    let tile = Tile.get(node);
    if (!(tile === null || tile === undefined ? undefined : tile.isWidget()))
      return false;
    if (tile)
      (widgets || (widgets = [])).push(tile);
  }
  if (widgets)
    for (let w of widgets) {
      let override = w.overrideDOMText;
      if (override === null || override === undefined ? undefined : override.length)
        return false;
    }
  return true;
}

class DOMPoint {
  constructor(node, offset) {
    this.node = node;
    this.offset = offset;
    this.pos = -1;
  }
}

class DOMChange {
  constructor(view, start, end, typeOver) {
    this.typeOver = typeOver;
    this.bounds = null;
    this.text = "";
    this.domChanged = start > -1;
    let { impreciseHead: iHead, impreciseAnchor: iAnchor } = view.docView, curSel = view.state.selection;
    if (view.state.readOnly && start > -1) {
      this.newSel = null;
    } else if (start > -1 && (this.bounds = domBoundsFor(view.docView.tile, start, end))) {
      let selPoints = iHead || iAnchor ? [] : selectionPoints(view);
      let reader = new DOMReader(selPoints, view);
      if (this.bounds.startDOM)
        reader.readRange(this.bounds.startDOM, true, this.bounds.endDOM);
      else if (view.contentDOM.firstChild)
        reader.readRange(view.contentDOM.firstChild, false, this.bounds.endDOM);
      this.text = reader.text;
      this.newSel = selectionFromPoints(selPoints, this.bounds.from);
    } else {
      let domSel = view.observer.selectionRange;
      let head = iHead && iHead.node == domSel.focusNode && iHead.offset == domSel.focusOffset || !contains(view.contentDOM, domSel.focusNode) ? curSel.main.head : view.docView.posFromDOM(domSel.focusNode, domSel.focusOffset);
      let anchor = iAnchor && iAnchor.node == domSel.anchorNode && iAnchor.offset == domSel.anchorOffset || !contains(view.contentDOM, domSel.anchorNode) ? curSel.main.anchor : view.docView.posFromDOM(domSel.anchorNode, domSel.anchorOffset);
      let vp = view.viewport;
      if ((browser.ios || browser.chrome) && head != anchor && Math.min(head, anchor) <= curSel.main.from && Math.max(head, anchor) >= curSel.main.to && (vp.from > 0 || vp.to < view.state.doc.length)) {
        let from = Math.min(head, anchor), to = Math.max(head, anchor);
        let offFrom = vp.from - from, offTo = vp.to - to;
        if ((offFrom == 0 || offFrom == 1 || from == 0) && (offTo == 0 || offTo == -1 || to == view.state.doc.length)) {
          head = 0;
          anchor = view.state.doc.length;
        }
      }
      if (view.inputState.composing > -1 && curSel.ranges.length > 1) {
        this.newSel = curSel.replaceRange(EditorSelection.range(anchor, head));
      } else if (view.lineWrapping && anchor == head && !(curSel.main.empty && curSel.main.head == head) && view.inputState.lastTouchTime > Date.now() - 100) {
        let before = view.coordsAtPos(head, -1), assoc = 0;
        if (before)
          assoc = view.inputState.lastTouchY <= before.bottom ? -1 : 1;
        this.newSel = EditorSelection.create([EditorSelection.cursor(head, assoc)]);
      } else {
        this.newSel = EditorSelection.single(anchor, head);
      }
    }
  }
}
function domBoundsFor(docTile, from, to) {
  let before = null, after = null;
  let scan = (tile, off) => {
    for (let i = 0;i < tile.children.length && !after; i++) {
      let next = tile.children[i], end = off + next.length;
      if (next.dom.parentNode == tile.dom) {
        if (end < from)
          before = next;
        else if (off > to)
          after = next;
        else if (off < from || end > to)
          scan(next, off);
      }
      off = end + next.breakAfter;
    }
  };
  scan(docTile, 0);
  return {
    from: before ? before.posAtEnd + before.breakAfter : 0,
    to: after ? after.posAtStart : docTile.length,
    startDOM: before ? before.dom : null,
    endDOM: after ? after.dom : null
  };
}
function applyDOMChange(view, domChange) {
  let change;
  let { newSel } = domChange, { state } = view, sel = state.selection.main;
  let lastKey = view.inputState.lastKeyTime > Date.now() - 100 ? view.inputState.lastKeyCode : -1;
  if (domChange.bounds) {
    let { from, to } = domChange.bounds;
    let preferredPos = sel.from, preferredSide = null;
    if (lastKey === 8 || browser.android && domChange.text.length < to - from) {
      preferredPos = sel.to;
      preferredSide = "end";
    }
    let cmp = state.doc.sliceString(from, to, LineBreakPlaceholder), selEnd, diff;
    if (!sel.empty && sel.from >= from && sel.to <= to && (domChange.typeOver || cmp != domChange.text) && cmp.slice(0, sel.from - from) == domChange.text.slice(0, sel.from - from) && cmp.slice(sel.to - from) == domChange.text.slice(selEnd = domChange.text.length - (cmp.length - (sel.to - from)))) {
      change = {
        from: sel.from,
        to: sel.to,
        insert: Text.of(domChange.text.slice(sel.from - from, selEnd).split(LineBreakPlaceholder))
      };
    } else if (diff = findDiff(cmp, domChange.text, preferredPos - from, preferredSide)) {
      if (browser.chrome && lastKey == 13 && diff.toB == diff.from + 2 && domChange.text.slice(diff.from, diff.toB) == LineBreakPlaceholder + LineBreakPlaceholder)
        diff.toB--;
      change = {
        from: from + diff.from,
        to: from + diff.toA,
        insert: Text.of(domChange.text.slice(diff.from, diff.toB).split(LineBreakPlaceholder))
      };
    }
  } else if (newSel && (!view.hasFocus && state.facet(editable) || sameSelPos(newSel, sel))) {
    newSel = null;
  }
  if (!change && !newSel)
    return false;
  if ((browser.mac || browser.android) && change && change.from == change.to && change.from == sel.head - 1 && /^\. ?$/.test(change.insert.toString()) && view.contentDOM.getAttribute("autocorrect") == "off") {
    if (newSel && change.insert.length == 2)
      newSel = EditorSelection.single(newSel.main.anchor - 1, newSel.main.head - 1);
    change = { from: change.from, to: change.to, insert: Text.of([change.insert.toString().replace(".", " ")]) };
  } else if (state.doc.lineAt(sel.from).to < sel.to && view.docView.lineHasWidget(sel.to) && view.inputState.insertingTextAt > Date.now() - 50) {
    change = {
      from: sel.from,
      to: sel.to,
      insert: state.toText(view.inputState.insertingText)
    };
  } else if (browser.chrome && change && change.from == change.to && change.from == sel.head && change.insert.toString() == `
 ` && view.lineWrapping) {
    if (newSel)
      newSel = EditorSelection.single(newSel.main.anchor - 1, newSel.main.head - 1);
    change = { from: sel.from, to: sel.to, insert: Text.of([" "]) };
  }
  if (change) {
    return applyDOMChangeInner(view, change, newSel, lastKey);
  } else if (newSel && !sameSelPos(newSel, sel)) {
    let scrollIntoView = false, userEvent = "select";
    if (view.inputState.lastSelectionTime > Date.now() - 50) {
      if (view.inputState.lastSelectionOrigin == "select")
        scrollIntoView = true;
      userEvent = view.inputState.lastSelectionOrigin;
      if (userEvent == "select.pointer")
        newSel = skipAtomsForSelection(state.facet(atomicRanges).map((f) => f(view)), newSel);
    }
    view.dispatch({ selection: newSel, scrollIntoView, userEvent });
    return true;
  } else {
    return false;
  }
}
function applyDOMChangeInner(view, change, newSel, lastKey = -1) {
  if (browser.ios && view.inputState.flushIOSKey(change))
    return true;
  let sel = view.state.selection.main;
  if (browser.android && (change.to == sel.to && (change.from == sel.from || change.from == sel.from - 1 && view.state.sliceDoc(change.from, sel.from) == " ") && change.insert.length == 1 && change.insert.lines == 2 && dispatchKey(view.contentDOM, "Enter", 13) || (change.from == sel.from - 1 && change.to == sel.to && change.insert.length == 0 || lastKey == 8 && change.insert.length < change.to - change.from && change.to > sel.head) && dispatchKey(view.contentDOM, "Backspace", 8) || change.from == sel.from && change.to == sel.to + 1 && change.insert.length == 0 && dispatchKey(view.contentDOM, "Delete", 46)))
    return true;
  let text = change.insert.toString();
  if (view.inputState.composing >= 0)
    view.inputState.composing++;
  let defaultTr;
  let defaultInsert = () => defaultTr || (defaultTr = applyDefaultInsert(view, change, newSel));
  if (!view.state.facet(inputHandler).some((h) => h(view, change.from, change.to, text, defaultInsert)))
    view.dispatch(defaultInsert());
  return true;
}
function applyDefaultInsert(view, change, newSel) {
  let tr, startState = view.state, sel = startState.selection.main, inAtomic = -1;
  if (change.from == change.to && change.from < sel.from || change.from > sel.to) {
    let side = change.from < sel.from ? -1 : 1, pos = side < 0 ? sel.from : sel.to;
    let moved = skipAtomicRanges(startState.facet(atomicRanges).map((f) => f(view)), pos, side);
    if (change.from == moved)
      inAtomic = moved;
  }
  if (inAtomic > -1) {
    tr = {
      changes: change,
      selection: EditorSelection.cursor(change.from + change.insert.length, -1)
    };
  } else if (change.from >= sel.from && change.to <= sel.to && change.to - change.from >= (sel.to - sel.from) / 3 && (!newSel || newSel.main.empty && newSel.main.from == change.from + change.insert.length) && view.inputState.composing < 0) {
    let before = sel.from < change.from ? startState.sliceDoc(sel.from, change.from) : "";
    let after = sel.to > change.to ? startState.sliceDoc(change.to, sel.to) : "";
    tr = startState.replaceSelection(view.state.toText(before + change.insert.sliceString(0, undefined, view.state.lineBreak) + after));
  } else {
    let changes = startState.changes(change);
    let mainSel = newSel && newSel.main.to <= changes.newLength ? newSel.main : undefined;
    if (startState.selection.ranges.length > 1 && (view.inputState.composing >= 0 || view.inputState.compositionPendingChange) && change.to <= sel.to + 10 && change.to >= sel.to - 10) {
      let replaced = view.state.sliceDoc(change.from, change.to);
      let compositionRange, composition = newSel && findCompositionNode(view, newSel.main.head);
      if (composition) {
        let dLen = change.insert.length - (change.to - change.from);
        compositionRange = { from: composition.from, to: composition.to - dLen };
      } else {
        compositionRange = view.state.doc.lineAt(sel.head);
      }
      let offset = sel.to - change.to;
      tr = startState.changeByRange((range) => {
        if (range.from == sel.from && range.to == sel.to)
          return { changes, range: mainSel || range.map(changes) };
        let to = range.to - offset, from = to - replaced.length;
        if (view.state.sliceDoc(from, to) != replaced || to >= compositionRange.from && from <= compositionRange.to)
          return { range };
        let rangeChanges = startState.changes({ from, to, insert: change.insert }), selOff = range.to - sel.to;
        return {
          changes: rangeChanges,
          range: !mainSel ? range.map(rangeChanges) : EditorSelection.range(Math.max(0, mainSel.anchor + selOff), Math.max(0, mainSel.head + selOff))
        };
      });
    } else {
      tr = {
        changes,
        selection: mainSel && startState.selection.replaceRange(mainSel)
      };
    }
  }
  let userEvent = "input.type";
  if (view.composing || view.inputState.compositionPendingChange && view.inputState.compositionEndedAt > Date.now() - 50) {
    view.inputState.compositionPendingChange = false;
    userEvent += ".compose";
    if (view.inputState.compositionFirstChange) {
      userEvent += ".start";
      view.inputState.compositionFirstChange = false;
    }
  }
  return startState.update(tr, { userEvent, scrollIntoView: true });
}
function findDiff(a, b, preferredPos, preferredSide) {
  let minLen = Math.min(a.length, b.length);
  let from = 0;
  while (from < minLen && a.charCodeAt(from) == b.charCodeAt(from))
    from++;
  if (from == minLen && a.length == b.length)
    return null;
  let toA = a.length, toB = b.length;
  while (toA > 0 && toB > 0 && a.charCodeAt(toA - 1) == b.charCodeAt(toB - 1)) {
    toA--;
    toB--;
  }
  if (preferredSide == "end") {
    let adjust = Math.max(0, from - Math.min(toA, toB));
    preferredPos -= toA + adjust - from;
  }
  if (toA < from && a.length < b.length) {
    let move = preferredPos <= from && preferredPos >= toA ? from - preferredPos : 0;
    from -= move;
    toB = from + (toB - toA);
    toA = from;
  } else if (toB < from) {
    let move = preferredPos <= from && preferredPos >= toB ? from - preferredPos : 0;
    from -= move;
    toA = from + (toA - toB);
    toB = from;
  }
  return { from, toA, toB };
}
function selectionPoints(view) {
  let result = [];
  if (view.root.activeElement != view.contentDOM)
    return result;
  let { anchorNode, anchorOffset, focusNode, focusOffset } = view.observer.selectionRange;
  if (anchorNode) {
    result.push(new DOMPoint(anchorNode, anchorOffset));
    if (focusNode != anchorNode || focusOffset != anchorOffset)
      result.push(new DOMPoint(focusNode, focusOffset));
  }
  return result;
}
function selectionFromPoints(points, base) {
  if (points.length == 0)
    return null;
  let anchor = points[0].pos, head = points.length == 2 ? points[1].pos : anchor;
  return anchor < 0 || head < 0 ? null : anchor == head ? EditorSelection.create([EditorSelection.cursor(head + base, -1)]) : EditorSelection.single(anchor + base, head + base);
}
function sameSelPos(selection, range) {
  return range.head == selection.main.head && range.anchor == selection.main.anchor;
}

class InputState {
  setSelectionOrigin(origin) {
    this.lastSelectionOrigin = origin;
    this.lastSelectionTime = Date.now();
  }
  constructor(view) {
    this.view = view;
    this.lastKeyCode = 0;
    this.lastKeyTime = 0;
    this.touchActive = false;
    this.lastTouchTime = 0;
    this.lastTouchX = 0;
    this.lastTouchY = 0;
    this.lastFocusTime = 0;
    this.lastScrollTop = 0;
    this.lastScrollLeft = 0;
    this.lastWheelEvent = 0;
    this.pendingIOSKey = undefined;
    this.lastIOSMomentumScroll = 0;
    this.tabFocusMode = -1;
    this.lastSelectionOrigin = null;
    this.lastSelectionTime = 0;
    this.lastContextMenu = 0;
    this.scrollHandlers = [];
    this.handlers = Object.create(null);
    this.composing = -1;
    this.compositionFirstChange = null;
    this.compositionEndedAt = 0;
    this.compositionPendingKey = false;
    this.compositionPendingChange = false;
    this.insertingText = "";
    this.insertingTextAt = 0;
    this.mouseSelection = null;
    this.draggedContent = null;
    this.androidSelection = -1;
    this.androidSelectionNeedsFlush = false;
    this.contentOffset = null;
    this.handleEvent = this.handleEvent.bind(this);
    this.notifiedFocused = view.hasFocus;
    if (browser.safari)
      view.contentDOM.addEventListener("input", () => null);
    if (browser.gecko)
      firefoxCopyCutHack(view.contentDOM.ownerDocument);
  }
  handleEvent(event) {
    if (!eventBelongsToEditor(this.view, event) || this.ignoreDuringComposition(event))
      return;
    if (event.type == "keydown" && this.keydown(event))
      return;
    if (this.view.updateState != 0)
      Promise.resolve().then(() => this.runHandlers(event.type, event));
    else
      this.runHandlers(event.type, event);
  }
  runHandlers(type, event) {
    let handlers = this.handlers[type];
    if (handlers) {
      for (let observer of handlers.observers)
        observer(this.view, event);
      for (let handler of handlers.handlers) {
        if (event.defaultPrevented)
          break;
        if (handler(this.view, event)) {
          event.preventDefault();
          break;
        }
      }
    }
  }
  ensureHandlers(plugins) {
    let handlers = computeHandlers(plugins), prev = this.handlers, dom = this.view.contentDOM;
    for (let type in handlers)
      if (type != "scroll") {
        let passive = !handlers[type].handlers.length;
        let exists = prev[type];
        if (exists && passive != !exists.handlers.length) {
          dom.removeEventListener(type, this.handleEvent);
          exists = null;
        }
        if (!exists)
          dom.addEventListener(type, this.handleEvent, { passive });
      }
    for (let type in prev)
      if (type != "scroll" && !handlers[type])
        dom.removeEventListener(type, this.handleEvent);
    this.handlers = handlers;
  }
  keydown(event) {
    this.lastKeyCode = event.keyCode;
    this.lastKeyTime = Date.now();
    if (this.composing >= 0 && event.isComposing === false)
      compositionEnd(this.view);
    if (event.keyCode == 9 && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode))
      return true;
    if (this.tabFocusMode > 0 && event.keyCode != 27 && modifierCodes.indexOf(event.keyCode) < 0)
      this.tabFocusMode = -1;
    if (browser.android && browser.chrome && !event.synthetic && (event.keyCode == 13 || event.keyCode == 8)) {
      this.view.observer.delayAndroidKey(event.key, event.keyCode);
      return true;
    }
    if (browser.ios && !event.synthetic && !event.altKey && !event.metaKey && (PendingKeys.some((key) => key.keyCode == event.keyCode) && !event.ctrlKey || EmacsyPendingKeys.indexOf(event.key) > -1 && event.ctrlKey)) {
      let mods = { ctrlKey: event.ctrlKey, altKey: event.altKey, metaKey: event.metaKey, shiftKey: event.shiftKey };
      if (mods.shiftKey && browser.ios && !/^(off|none)$/.test(this.view.contentDOM.autocapitalize) && iosVirtualKeyboardOpen(this.view.win))
        mods.shiftKey = false;
      let pending = this.pendingIOSKey = { key: event.key, keyCode: event.keyCode, mods };
      setTimeout(() => {
        if (this.pendingIOSKey == pending)
          this.flushIOSKey();
      }, 50);
      return true;
    }
    if (event.keyCode != 229)
      this.view.observer.forceFlush();
    return false;
  }
  flushIOSKey(change) {
    let key = this.pendingIOSKey;
    if (!key || this.view.observer.pendingRecords().length)
      return false;
    if (key.key == "Enter" && change && change.from < change.to && /^\S+$/.test(change.insert.toString()))
      return false;
    this.pendingIOSKey = undefined;
    return dispatchKey(this.view.contentDOM, key.key, key.keyCode, key.mods);
  }
  offsetContentBy(offset, scroller) {
    if (this.contentOffset)
      this.contentOffset.offset += offset;
    else
      this.contentOffset = { offset, scroller, timeout: 0 };
    this.view.scrollDOM.style.setProperty("--scroll-offset", -offset + "px");
    this.scheduleContentOffsetClear();
  }
  scheduleContentOffsetClear() {
    if (this.contentOffset) {
      this.view.win.clearTimeout(this.contentOffset.timeout);
      this.contentOffset.timeout = this.view.win.setTimeout(() => this.clearContentOffset(), 300);
    }
  }
  clearContentOffset() {
    let offset = this.contentOffset;
    if (offset) {
      this.contentOffset = null;
      this.view.win.clearTimeout(offset.timeout);
      this.view.scrollDOM.style.removeProperty("--scroll-offset");
      if (offset.scroller)
        offset.scroller.scrollTop += offset.offset;
      else
        this.view.win.scrollBy(0, offset.offset);
    }
  }
  ignoreDuringComposition(event) {
    if (!/^key/.test(event.type) || event.synthetic)
      return false;
    if (this.composing > 0)
      return true;
    if (browser.safari && !browser.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) {
      this.compositionPendingKey = false;
      return true;
    }
    return false;
  }
  startMouseSelection(mouseSelection) {
    if (this.mouseSelection)
      this.mouseSelection.destroy();
    this.mouseSelection = mouseSelection;
  }
  update(update) {
    this.view.observer.update(update);
    if (this.mouseSelection)
      this.mouseSelection.update(update);
    if (this.draggedContent && update.docChanged)
      this.draggedContent = this.draggedContent.map(update.changes);
    if (update.transactions.length)
      this.lastKeyCode = this.lastSelectionTime = 0;
  }
  destroy() {
    if (this.mouseSelection)
      this.mouseSelection.destroy();
    if (this.contentOffset)
      this.view.win.clearTimeout(this.contentOffset.timeout);
  }
  scheduleAndroidSelectionEnd() {
    this.view.win.clearTimeout(this.androidSelection);
    this.androidSelection = this.view.win.setTimeout(() => this.endAndroidSelection(), 1000);
  }
  endAndroidSelection() {
    if (this.androidSelection > -1) {
      this.view.win.clearTimeout(this.androidSelection);
      this.androidSelection = -1;
      if (this.androidSelectionNeedsFlush) {
        this.androidSelectionNeedsFlush = false;
        this.view.docView.updateSelection(true);
      }
    }
  }
}
function iosVirtualKeyboardOpen(win) {
  if (!win.visualViewport)
    return false;
  return win.visualViewport.height * win.visualViewport.scale / win.document.documentElement.clientHeight < 0.85;
}
function bindHandler(plugin, handler) {
  return (view, event) => {
    try {
      return handler.call(plugin, event, view);
    } catch (e) {
      logException(view.state, e);
    }
  };
}
function computeHandlers(plugins) {
  let result = Object.create(null);
  function record(type) {
    return result[type] || (result[type] = { observers: [], handlers: [] });
  }
  for (let plugin of plugins) {
    let spec = plugin.spec, handlers = spec && spec.plugin.domEventHandlers, observers = spec && spec.plugin.domEventObservers;
    if (handlers)
      for (let type in handlers) {
        let f = handlers[type];
        if (f)
          record(type).handlers.push(bindHandler(plugin.value, f));
      }
    if (observers)
      for (let type in observers) {
        let f = observers[type];
        if (f)
          record(type).observers.push(bindHandler(plugin.value, f));
      }
  }
  for (let type in handlers)
    record(type).handlers.push(handlers[type]);
  for (let type in observers)
    record(type).observers.push(observers[type]);
  return result;
}
var PendingKeys = [
  { key: "Backspace", keyCode: 8, inputType: "deleteContentBackward" },
  { key: "Enter", keyCode: 13, inputType: "insertParagraph" },
  { key: "Enter", keyCode: 13, inputType: "insertLineBreak" },
  { key: "Delete", keyCode: 46, inputType: "deleteContentForward" }
];
var EmacsyPendingKeys = "dthko";
var modifierCodes = [16, 17, 18, 20, 91, 92, 224, 225];
var dragScrollMargin = 6;
function dragScrollSpeed(dist) {
  return Math.max(0, dist) * 0.7 + 8;
}
function dist(a, b) {
  return Math.max(Math.abs(a.clientX - b.clientX), Math.abs(a.clientY - b.clientY));
}

class MouseSelection {
  constructor(view, startEvent, style, mustSelect) {
    this.view = view;
    this.startEvent = startEvent;
    this.style = style;
    this.mustSelect = mustSelect;
    this.scrollSpeed = { x: 0, y: 0 };
    this.scrolling = -1;
    this.lastEvent = startEvent;
    this.scrollParents = scrollableParents(view.contentDOM);
    this.atoms = view.state.facet(atomicRanges).map((f) => f(view));
    let doc = view.contentDOM.ownerDocument;
    doc.addEventListener("mousemove", this.move = this.move.bind(this));
    doc.addEventListener("mouseup", this.up = this.up.bind(this));
    this.extend = startEvent.shiftKey;
    this.multiple = view.state.facet(EditorState.allowMultipleSelections) && addsSelectionRange(view, startEvent);
    this.dragging = isInPrimarySelection(view, startEvent) && getClickType(startEvent) == 1 ? null : false;
  }
  start(event) {
    if (this.dragging === false)
      this.select(event);
  }
  move(event) {
    if (event.buttons == 0)
      return this.destroy();
    if (this.dragging || this.dragging == null && dist(this.startEvent, event) < 10)
      return;
    this.select(this.lastEvent = event);
    let sx = 0, sy = 0;
    let left = 0, top = 0, right = this.view.win.innerWidth, bottom = this.view.win.innerHeight;
    if (this.scrollParents.x)
      ({ left, right } = this.scrollParents.x.getBoundingClientRect());
    if (this.scrollParents.y)
      ({ top, bottom } = this.scrollParents.y.getBoundingClientRect());
    let scrollRect = clipMargins({ left, right, top, bottom }, getCoveredMargins(this.view));
    if (event.clientX <= scrollRect.left + dragScrollMargin)
      sx = -dragScrollSpeed(scrollRect.left - event.clientX);
    else if (event.clientX >= scrollRect.right - dragScrollMargin)
      sx = dragScrollSpeed(event.clientX - scrollRect.right);
    if (event.clientY <= scrollRect.top + dragScrollMargin)
      sy = -dragScrollSpeed(scrollRect.top - event.clientY);
    else if (event.clientY >= scrollRect.bottom - dragScrollMargin)
      sy = dragScrollSpeed(event.clientY - scrollRect.bottom);
    this.setScrollSpeed(sx, sy);
  }
  up(event) {
    if (this.dragging == null)
      this.select(this.lastEvent);
    if (!this.dragging)
      event.preventDefault();
    this.destroy();
  }
  destroy() {
    this.setScrollSpeed(0, 0);
    let doc = this.view.contentDOM.ownerDocument;
    doc.removeEventListener("mousemove", this.move);
    doc.removeEventListener("mouseup", this.up);
    this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null;
  }
  setScrollSpeed(sx, sy) {
    this.scrollSpeed = { x: sx, y: sy };
    if (sx || sy) {
      if (this.scrolling < 0)
        this.scrolling = setInterval(() => this.scroll(), 50);
    } else if (this.scrolling > -1) {
      clearInterval(this.scrolling);
      this.scrolling = -1;
    }
  }
  scroll() {
    let { x, y } = this.scrollSpeed;
    if (x && this.scrollParents.x) {
      this.scrollParents.x.scrollLeft += x;
      x = 0;
    }
    if (y && this.scrollParents.y) {
      this.scrollParents.y.scrollTop += y;
      y = 0;
    }
    if (x || y)
      this.view.win.scrollBy(x, y);
    if (this.dragging === false)
      this.select(this.lastEvent);
  }
  select(event) {
    let { view } = this, selection = skipAtomsForSelection(this.atoms, this.style.get(event, this.extend, this.multiple));
    if (this.mustSelect || !selection.eq(view.state.selection, this.dragging === false))
      this.view.dispatch({
        selection,
        userEvent: "select.pointer"
      });
    this.mustSelect = false;
  }
  update(update) {
    if (update.transactions.some((tr) => tr.isUserEvent("input.type")))
      this.destroy();
    else if (this.style.update(update))
      setTimeout(() => this.select(this.lastEvent), 20);
  }
}
function addsSelectionRange(view, event) {
  let facet = view.state.facet(clickAddsSelectionRange);
  return facet.length ? facet[0](event) : browser.mac ? event.metaKey : event.ctrlKey;
}
function dragMovesSelection(view, event) {
  let facet = view.state.facet(dragMovesSelection$1);
  return facet.length ? facet[0](event) : browser.mac ? !event.altKey : !event.ctrlKey;
}
function isInPrimarySelection(view, event) {
  let { main } = view.state.selection;
  if (main.empty)
    return false;
  let sel = getSelection(view.root);
  if (!sel || sel.rangeCount == 0)
    return true;
  let rects = sel.getRangeAt(0).getClientRects();
  for (let i = 0;i < rects.length; i++) {
    let rect = rects[i];
    if (rect.left <= event.clientX && rect.right >= event.clientX && rect.top <= event.clientY && rect.bottom >= event.clientY)
      return true;
  }
  return false;
}
function eventBelongsToEditor(view, event) {
  if (!event.bubbles)
    return true;
  if (event.defaultPrevented)
    return false;
  for (let node = event.target, tile;node != view.contentDOM; node = node.parentNode)
    if (!node || node.nodeType == 11 || (tile = Tile.get(node)) && tile.isWidget() && !tile.isHidden && tile.widget.ignoreEvent(event))
      return false;
  return true;
}
var handlers = /* @__PURE__ */ Object.create(null);
var observers = /* @__PURE__ */ Object.create(null);
var brokenClipboardAPI = browser.ie && browser.ie_version < 15 || browser.ios && browser.webkit_version < 604;
function capturePaste(view) {
  let parent = view.dom.parentNode;
  if (!parent)
    return;
  let target = parent.appendChild(document.createElement("textarea"));
  target.style.cssText = "position: fixed; left: -10000px; top: 10px";
  target.focus();
  setTimeout(() => {
    view.focus();
    target.remove();
    doPaste(view, target.value);
  }, 50);
}
function textFilter(state, facet, text) {
  for (let filter of state.facet(facet))
    text = filter(text, state);
  return text;
}
function doPaste(view, input) {
  input = textFilter(view.state, clipboardInputFilter, input);
  let { state } = view, changes, i = 1, text = state.toText(input);
  let byLine = text.lines == state.selection.ranges.length;
  let linewise = lastLinewiseCopy != null && state.selection.ranges.every((r) => r.empty) && lastLinewiseCopy == text.toString();
  if (linewise) {
    let lastLine = -1;
    changes = state.changeByRange((range) => {
      let line = state.doc.lineAt(range.from);
      if (line.from == lastLine)
        return { range };
      lastLine = line.from;
      let insert = state.toText((byLine ? text.line(i++).text : input) + state.lineBreak);
      return {
        changes: { from: line.from, insert },
        range: EditorSelection.cursor(range.from + insert.length, -1)
      };
    });
  } else if (byLine) {
    changes = state.changeByRange((range) => {
      let line = text.line(i++);
      return {
        changes: { from: range.from, to: range.to, insert: line.text },
        range: EditorSelection.cursor(range.from + line.length, -1)
      };
    });
  } else {
    changes = state.replaceSelection(text);
  }
  view.dispatch(changes, {
    userEvent: "input.paste",
    scrollIntoView: true
  });
}
observers.scroll = (view) => {
  let iState = view.inputState;
  iState.lastScrollTop = view.scrollDOM.scrollTop;
  iState.lastScrollLeft = view.scrollDOM.scrollLeft;
  if (browser.ios) {
    if (!iState.touchActive)
      iState.lastIOSMomentumScroll = Date.now();
    view.inputState.scheduleContentOffsetClear();
  }
};
observers.wheel = observers.mousewheel = (view) => {
  view.inputState.lastWheelEvent = Date.now();
};
handlers.keydown = (view, event) => {
  view.inputState.setSelectionOrigin("select");
  if (event.keyCode == 27 && view.inputState.tabFocusMode != 0)
    view.inputState.tabFocusMode = Date.now() + 2000;
  return false;
};
observers.touchstart = (view, e) => {
  let iState = view.inputState, touch = e.targetTouches[0];
  iState.touchActive = true;
  iState.lastTouchTime = Date.now();
  if (touch) {
    iState.lastTouchX = touch.clientX;
    iState.lastTouchY = touch.clientY;
  }
  iState.setSelectionOrigin("select.pointer");
};
observers.touchmove = (view) => {
  view.inputState.setSelectionOrigin("select.pointer");
};
observers.touchend = observers.touchcancel = (view, e) => {
  view.inputState.touchActive = false;
};
handlers.mousedown = (view, event) => {
  view.observer.flush();
  if (view.inputState.lastTouchTime > Date.now() - 2000)
    return false;
  let style = null;
  for (let makeStyle of view.state.facet(mouseSelectionStyle)) {
    style = makeStyle(view, event);
    if (style)
      break;
  }
  if (!style && event.button == 0)
    style = basicMouseSelection(view, event);
  if (style) {
    let mustFocus = !view.hasFocus;
    view.inputState.startMouseSelection(new MouseSelection(view, event, style, mustFocus));
    if (mustFocus)
      view.observer.ignore(() => {
        focusPreventScroll(view.contentDOM);
        let active = view.root.activeElement;
        if (active && !active.contains(view.contentDOM))
          active.blur();
      });
    let mouseSel = view.inputState.mouseSelection;
    if (mouseSel) {
      mouseSel.start(event);
      return mouseSel.dragging === false;
    }
  } else {
    view.inputState.setSelectionOrigin("select.pointer");
  }
  return false;
};
function rangeForClick(view, pos, bias, type) {
  if (type == 1) {
    return EditorSelection.cursor(pos, bias);
  } else if (type == 2) {
    return groupAt(view.state, pos, bias);
  } else {
    let visual = view.docView.lineAt(pos, bias), line = view.state.doc.lineAt(visual ? visual.posAtEnd : pos);
    let from = visual ? visual.posAtStart : line.from, to = visual ? visual.posAtEnd : line.to;
    if (to < view.state.doc.length && to == line.to)
      to++;
    return EditorSelection.undirectionalRange(from, to);
  }
}
var BadMouseDetail = browser.ie && browser.ie_version <= 11;
var lastMouseDown = null;
var lastMouseDownCount = 0;
var lastMouseDownTime = 0;
function getClickType(event) {
  if (!BadMouseDetail)
    return event.detail;
  let last = lastMouseDown, lastTime = lastMouseDownTime;
  lastMouseDown = event;
  lastMouseDownTime = Date.now();
  return lastMouseDownCount = !last || lastTime > Date.now() - 400 && Math.abs(last.clientX - event.clientX) < 2 && Math.abs(last.clientY - event.clientY) < 2 ? (lastMouseDownCount + 1) % 3 : 1;
}
function basicMouseSelection(view, event) {
  let start = view.posAndSideAtCoords({ x: event.clientX, y: event.clientY }, false), type = getClickType(event);
  let startSel = view.state.selection;
  return {
    update(update) {
      if (update.docChanged) {
        start.pos = update.changes.mapPos(start.pos);
        startSel = startSel.map(update.changes);
      }
    },
    get(event, extend, multiple) {
      let cur = view.posAndSideAtCoords({ x: event.clientX, y: event.clientY }, false), removed;
      let range = rangeForClick(view, cur.pos, cur.assoc, type);
      if (start.pos != cur.pos && !extend) {
        let startRange = rangeForClick(view, start.pos, start.assoc, type);
        let from = Math.min(startRange.from, range.from), to = Math.max(startRange.to, range.to);
        range = from < range.from ? EditorSelection.range(from, to, range.assoc) : EditorSelection.range(to, from, range.assoc);
      }
      if (extend)
        return startSel.replaceRange(startSel.main.extend(range.from, range.to, range.assoc));
      else if (multiple && type == 1 && startSel.ranges.length > 1 && (removed = removeRangeAround(startSel, cur.pos)))
        return removed;
      else if (multiple)
        return startSel.addRange(range);
      else
        return EditorSelection.create([range]);
    }
  };
}
function removeRangeAround(sel, pos) {
  for (let i = 0;i < sel.ranges.length; i++) {
    let { from, to } = sel.ranges[i];
    if (from <= pos && to >= pos)
      return EditorSelection.create(sel.ranges.slice(0, i).concat(sel.ranges.slice(i + 1)), sel.mainIndex == i ? 0 : sel.mainIndex - (sel.mainIndex > i ? 1 : 0));
  }
  return null;
}
handlers.dragstart = (view, event) => {
  let { selection: { main: range } } = view.state;
  if (event.target.draggable) {
    let tile = view.docView.tile.nearest(event.target);
    if (tile && tile.isWidget()) {
      let from = tile.posAtStart, to = from + tile.length;
      if (from >= range.to || to <= range.from)
        range = EditorSelection.undirectionalRange(from, to);
    }
  }
  let { inputState } = view;
  if (inputState.mouseSelection)
    inputState.mouseSelection.dragging = true;
  inputState.draggedContent = range;
  if (event.dataTransfer) {
    event.dataTransfer.setData("Text", textFilter(view.state, clipboardOutputFilter, view.state.sliceDoc(range.from, range.to)));
    event.dataTransfer.effectAllowed = "copyMove";
  }
  return false;
};
handlers.dragend = (view) => {
  view.inputState.draggedContent = null;
  return false;
};
function dropText(view, event, text, direct) {
  text = textFilter(view.state, clipboardInputFilter, text);
  if (!text)
    return;
  let dropPos = view.posAtCoords({ x: event.clientX, y: event.clientY }, false);
  let { draggedContent } = view.inputState;
  let del = direct && draggedContent && dragMovesSelection(view, event) ? { from: draggedContent.from, to: draggedContent.to } : null;
  let ins = { from: dropPos, insert: text };
  let changes = view.state.changes(del ? [del, ins] : ins);
  view.focus();
  view.dispatch({
    changes,
    selection: { anchor: changes.mapPos(dropPos, -1), head: changes.mapPos(dropPos, 1) },
    userEvent: del ? "move.drop" : "input.drop"
  });
  view.inputState.draggedContent = null;
}
handlers.drop = (view, event) => {
  if (!event.dataTransfer)
    return false;
  if (view.state.readOnly)
    return true;
  let files = event.dataTransfer.files;
  if (files && files.length) {
    let text = Array(files.length), read = 0;
    let finishFile = () => {
      if (++read == files.length)
        dropText(view, event, text.filter((s) => s != null).join(view.state.lineBreak), false);
    };
    for (let i = 0;i < files.length; i++) {
      let reader = new FileReader;
      reader.onerror = finishFile;
      reader.onload = () => {
        if (!/[\x00-\x08\x0e-\x1f]{2}/.test(reader.result))
          text[i] = reader.result;
        finishFile();
      };
      reader.readAsText(files[i]);
    }
    return true;
  } else {
    let text = event.dataTransfer.getData("Text");
    if (text) {
      dropText(view, event, text, true);
      return true;
    }
  }
  return false;
};
handlers.paste = (view, event) => {
  if (view.state.readOnly)
    return true;
  view.observer.flush();
  let data = brokenClipboardAPI ? null : event.clipboardData;
  if (data) {
    doPaste(view, data.getData("text/plain") || data.getData("text/uri-list"));
    return true;
  } else {
    capturePaste(view);
    return false;
  }
};
function captureCopy(view, text) {
  let parent = view.dom.parentNode;
  if (!parent)
    return;
  let target = parent.appendChild(document.createElement("textarea"));
  target.style.cssText = "position: fixed; left: -10000px; top: 10px";
  target.value = text;
  target.focus();
  target.selectionEnd = text.length;
  target.selectionStart = 0;
  setTimeout(() => {
    target.remove();
    view.focus();
  }, 50);
}
function copiedRange(state) {
  let content = [], ranges = [], linewise = false;
  for (let range of state.selection.ranges)
    if (!range.empty) {
      content.push(state.sliceDoc(range.from, range.to));
      ranges.push(range);
    }
  if (!content.length) {
    let upto = -1;
    for (let { from } of state.selection.ranges) {
      let line = state.doc.lineAt(from);
      if (line.number > upto) {
        content.push(line.text);
        ranges.push({ from: line.from, to: Math.min(state.doc.length, line.to + 1) });
      }
      upto = line.number;
    }
    linewise = true;
  }
  return { text: textFilter(state, clipboardOutputFilter, content.join(state.lineBreak)), ranges, linewise };
}
var lastLinewiseCopy = null;
handlers.copy = handlers.cut = (view, event) => {
  if (!hasSelection(view.contentDOM, view.observer.selectionRange))
    return false;
  let { text, ranges, linewise } = copiedRange(view.state);
  if (!text && !linewise)
    return false;
  lastLinewiseCopy = linewise ? text : null;
  if (event.type == "cut" && !view.state.readOnly)
    view.dispatch({
      changes: ranges,
      scrollIntoView: true,
      userEvent: "delete.cut"
    });
  let data = brokenClipboardAPI ? null : event.clipboardData;
  if (data) {
    data.clearData();
    data.setData("text/plain", text);
    return true;
  } else {
    captureCopy(view, text);
    return false;
  }
};
var isFocusChange = /* @__PURE__ */ Annotation.define();
function focusChangeTransaction(state, focus) {
  let effects = [];
  for (let getEffect of state.facet(focusChangeEffect)) {
    let effect = getEffect(state, focus);
    if (effect)
      effects.push(effect);
  }
  return effects.length ? state.update({ effects, annotations: isFocusChange.of(true) }) : null;
}
function updateForFocusChange(view) {
  setTimeout(() => {
    let focus = view.hasFocus;
    if (focus != view.inputState.notifiedFocused) {
      let tr = focusChangeTransaction(view.state, focus);
      if (tr)
        view.dispatch(tr);
      else
        view.update([]);
    }
  }, 10);
}
observers.focus = (view) => {
  view.inputState.lastFocusTime = Date.now();
  if (!view.scrollDOM.scrollTop && (view.inputState.lastScrollTop || view.inputState.lastScrollLeft)) {
    view.scrollDOM.scrollTop = view.inputState.lastScrollTop;
    view.scrollDOM.scrollLeft = view.inputState.lastScrollLeft;
  }
  updateForFocusChange(view);
};
observers.blur = (view) => {
  view.observer.clearSelectionRange();
  updateForFocusChange(view);
};
observers.compositionstart = observers.compositionupdate = (view, event) => {
  if (view.observer.editContext)
    return;
  if (view.inputState.compositionFirstChange == null)
    view.inputState.compositionFirstChange = true;
  if (view.inputState.composing < 0) {
    let { main } = view.state.selection;
    if (!main.empty && view.lineBlockAt(main.from).from != view.lineBlockAt(main.to).from && !view.state.readOnly) {
      view.dispatch({
        changes: view.state.selection.ranges.filter((r) => !r.empty).map((r) => ({ from: r.from, to: r.to })),
        userEvent: "input"
      });
    }
    view.inputState.composing = 0;
  }
};
var compositionEnd = observers.compositionend = (view) => {
  if (view.observer.editContext)
    return;
  view.inputState.composing = -1;
  view.inputState.compositionEndedAt = Date.now();
  view.inputState.compositionPendingKey = true;
  view.inputState.compositionPendingChange = view.observer.pendingRecords().length > 0;
  view.inputState.compositionFirstChange = null;
  if (browser.chrome && browser.android) {
    view.observer.flushSoon();
  } else if (view.inputState.compositionPendingChange) {
    Promise.resolve().then(() => view.observer.flush());
  } else {
    setTimeout(() => {
      if (view.inputState.composing < 0 && view.docView.hasComposition)
        view.update([]);
    }, 50);
  }
};
observers.contextmenu = (view) => {
  view.inputState.endAndroidSelection();
  view.inputState.lastContextMenu = Date.now();
};
handlers.beforeinput = (view, event) => {
  var _a, _b;
  if (view.inputState.composing >= 0 && event.isComposing === false)
    compositionEnd(view);
  if (event.inputType == "insertText" || event.inputType == "insertCompositionText") {
    view.inputState.insertingText = event.data;
    view.inputState.insertingTextAt = Date.now();
  }
  if (event.inputType == "insertReplacementText" && view.observer.editContext) {
    let text = (_a = event.dataTransfer) === null || _a === undefined ? undefined : _a.getData("text/plain"), ranges = event.getTargetRanges();
    if (text && ranges.length) {
      let r = ranges[0];
      let from = view.posAtDOM(r.startContainer, r.startOffset), to = view.posAtDOM(r.endContainer, r.endOffset);
      applyDOMChangeInner(view, { from, to, insert: view.state.toText(text) }, null);
      return true;
    }
  }
  let pending;
  if (browser.chrome && browser.android && (pending = PendingKeys.find((key) => key.inputType == event.inputType))) {
    view.observer.delayAndroidKey(pending.key, pending.keyCode);
    if (pending.key == "Backspace" || pending.key == "Delete") {
      let startViewHeight = ((_b = window.visualViewport) === null || _b === undefined ? undefined : _b.height) || 0;
      setTimeout(() => {
        var _a;
        if ((((_a = window.visualViewport) === null || _a === undefined ? undefined : _a.height) || 0) > startViewHeight + 10 && view.hasFocus) {
          view.contentDOM.blur();
          view.focus();
        }
      }, 100);
    }
  }
  if (browser.ios && event.inputType == "deleteContentForward") {
    view.observer.flushSoon();
  }
  if (browser.safari && event.inputType == "insertText" && view.inputState.composing >= 0) {
    setTimeout(() => observers.compositionend(view, event), 20);
  }
  return false;
};
var appliedFirefoxHack = /* @__PURE__ */ new Set;
function firefoxCopyCutHack(doc) {
  if (!appliedFirefoxHack.has(doc)) {
    appliedFirefoxHack.add(doc);
    doc.addEventListener("copy", () => {});
    doc.addEventListener("cut", () => {});
  }
}
var wrappingWhiteSpace = ["pre-wrap", "normal", "pre-line", "break-spaces"];
var heightChangeFlag = false;
function clearHeightChangeFlag() {
  heightChangeFlag = false;
}

class HeightOracle {
  constructor(lineWrapping) {
    this.lineWrapping = lineWrapping;
    this.doc = Text.empty;
    this.heightSamples = {};
    this.lineHeight = 14;
    this.charWidth = 7;
    this.textHeight = 14;
    this.lineLength = 30;
  }
  heightForGap(from, to) {
    let lines = this.doc.lineAt(to).number - this.doc.lineAt(from).number + 1;
    if (this.lineWrapping)
      lines += Math.max(0, Math.ceil((to - from - lines * this.lineLength * 0.5) / this.lineLength));
    return this.lineHeight * lines;
  }
  heightForLine(length) {
    if (!this.lineWrapping)
      return this.lineHeight;
    let lines = 1 + Math.max(0, Math.ceil((length - this.lineLength) / Math.max(1, this.lineLength - 5)));
    return lines * this.lineHeight;
  }
  setDoc(doc) {
    this.doc = doc;
    return this;
  }
  mustRefreshForWrapping(whiteSpace) {
    return wrappingWhiteSpace.indexOf(whiteSpace) > -1 != this.lineWrapping;
  }
  mustRefreshForHeights(lineHeights) {
    let newHeight = false;
    for (let i = 0;i < lineHeights.length; i++) {
      let h = lineHeights[i];
      if (h < 0) {
        i++;
      } else if (!this.heightSamples[Math.floor(h * 10)]) {
        newHeight = true;
        this.heightSamples[Math.floor(h * 10)] = true;
      }
    }
    return newHeight;
  }
  refresh(whiteSpace, lineHeight, charWidth, textHeight, lineLength, knownHeights) {
    let lineWrapping = wrappingWhiteSpace.indexOf(whiteSpace) > -1;
    let changed = Math.abs(lineHeight - this.lineHeight) > 0.3 || this.lineWrapping != lineWrapping;
    this.lineWrapping = lineWrapping;
    this.lineHeight = lineHeight;
    this.charWidth = charWidth;
    this.textHeight = textHeight;
    this.lineLength = lineLength;
    if (changed) {
      this.heightSamples = {};
      for (let i = 0;i < knownHeights.length; i++) {
        let h = knownHeights[i];
        if (h < 0)
          i++;
        else
          this.heightSamples[Math.floor(h * 10)] = true;
      }
    }
    return changed;
  }
}

class MeasuredHeights {
  constructor(from, heights, gaps) {
    this.from = from;
    this.heights = heights;
    this.gaps = gaps;
    this.index = 0;
  }
  get more() {
    return this.index < this.heights.length;
  }
  hasGap(from, to) {
    if (this.gaps) {
      for (let g of this.gaps)
        if (g.from < to && g.to > from)
          return true;
    }
    return false;
  }
}

class BlockInfo {
  constructor(from, length, top, height, _content) {
    this.from = from;
    this.length = length;
    this.top = top;
    this.height = height;
    this._content = _content;
  }
  get type() {
    return typeof this._content == "number" ? BlockType.Text : Array.isArray(this._content) ? this._content : this._content.type;
  }
  get to() {
    return this.from + this.length;
  }
  get bottom() {
    return this.top + this.height;
  }
  get widget() {
    return this._content instanceof PointDecoration ? this._content.widget : null;
  }
  get widgetLineBreaks() {
    return typeof this._content == "number" ? this._content : 0;
  }
  join(other) {
    let content = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(other._content) ? other._content : [other]);
    return new BlockInfo(this.from, this.length + other.length, this.top, this.height + other.height, content);
  }
}
var QueryType = /* @__PURE__ */ function(QueryType) {
  QueryType[QueryType["ByPos"] = 0] = "ByPos";
  QueryType[QueryType["ByHeight"] = 1] = "ByHeight";
  QueryType[QueryType["ByPosNoHeight"] = 2] = "ByPosNoHeight";
  return QueryType;
}(QueryType || (QueryType = {}));
var Epsilon = 0.001;

class HeightMap {
  constructor(length, height, flags = 2) {
    this.length = length;
    this.height = height;
    this.flags = flags;
  }
  get outdated() {
    return (this.flags & 2) > 0;
  }
  set outdated(value) {
    this.flags = (value ? 2 : 0) | this.flags & -3;
  }
  setHeight(height) {
    if (this.height != height) {
      if (Math.abs(this.height - height) > Epsilon)
        heightChangeFlag = true;
      this.height = height;
    }
  }
  replace(_from, _to, nodes) {
    return HeightMap.of(nodes);
  }
  decomposeLeft(_to, result) {
    result.push(this);
  }
  decomposeRight(_from, result) {
    result.push(this);
  }
  applyChanges(decorations, oldDoc, oracle, changes) {
    let me = this, doc = oracle.doc;
    for (let i = changes.length - 1;i >= 0; i--) {
      let { fromA, toA, fromB, toB } = changes[i];
      let start = me.lineAt(fromA, QueryType.ByPosNoHeight, oracle.setDoc(oldDoc), 0, 0);
      let end = start.to >= toA ? start : me.lineAt(toA, QueryType.ByPosNoHeight, oracle, 0, 0);
      toB += end.to - toA;
      toA = end.to;
      while (i > 0 && start.from <= changes[i - 1].toA) {
        fromA = changes[i - 1].fromA;
        fromB = changes[i - 1].fromB;
        i--;
        if (fromA < start.from)
          start = me.lineAt(fromA, QueryType.ByPosNoHeight, oracle, 0, 0);
      }
      fromB += start.from - fromA;
      fromA = start.from;
      let nodes = NodeBuilder.build(oracle.setDoc(doc), decorations, fromB, toB);
      me = replace(me, me.replace(fromA, toA, nodes));
    }
    return me.updateHeight(oracle, 0);
  }
  static empty() {
    return new HeightMapText(0, 0, 0);
  }
  static of(nodes) {
    if (nodes.length == 1)
      return nodes[0];
    let i = 0, j = nodes.length, before = 0, after = 0;
    for (;; ) {
      if (i == j) {
        if (before > after * 2) {
          let split = nodes[i - 1];
          if (split.break)
            nodes.splice(--i, 1, split.left, null, split.right);
          else
            nodes.splice(--i, 1, split.left, split.right);
          j += 1 + split.break;
          before -= split.size;
        } else if (after > before * 2) {
          let split = nodes[j];
          if (split.break)
            nodes.splice(j, 1, split.left, null, split.right);
          else
            nodes.splice(j, 1, split.left, split.right);
          j += 2 + split.break;
          after -= split.size;
        } else {
          break;
        }
      } else if (before < after) {
        let next = nodes[i++];
        if (next)
          before += next.size;
      } else {
        let next = nodes[--j];
        if (next)
          after += next.size;
      }
    }
    let brk = false;
    if (nodes[i - 1] == null) {
      brk = true;
      i--;
    } else if (nodes[i] == null) {
      brk = true;
      j++;
    }
    return new HeightMapBranch(HeightMap.of(nodes.slice(0, i)), brk, HeightMap.of(nodes.slice(j)));
  }
}
function replace(old, val) {
  if (old == val)
    return old;
  if (old.constructor != val.constructor)
    heightChangeFlag = true;
  return val;
}
HeightMap.prototype.size = 1;
var SpaceDeco = /* @__PURE__ */ Decoration.replace({});

class HeightMapBlock extends HeightMap {
  constructor(length, height, deco) {
    super(length, height);
    this.deco = deco;
    this.spaceAbove = 0;
  }
  mainBlock(top, offset) {
    return new BlockInfo(offset, this.length, top + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0);
  }
  blockAt(height, _oracle, top, offset) {
    return this.spaceAbove && height < top + this.spaceAbove ? new BlockInfo(offset, 0, top, this.spaceAbove, SpaceDeco) : this.mainBlock(top, offset);
  }
  lineAt(_value, _type, oracle, top, offset) {
    let main = this.mainBlock(top, offset);
    return this.spaceAbove ? this.blockAt(0, oracle, top, offset).join(main) : main;
  }
  forEachLine(from, to, oracle, top, offset, f) {
    if (from <= offset + this.length && to >= offset)
      f(this.lineAt(0, QueryType.ByPos, oracle, top, offset));
  }
  setMeasuredHeight(measured) {
    let next = measured.heights[measured.index++];
    if (next < 0) {
      this.spaceAbove = -next;
      next = measured.heights[measured.index++];
    } else {
      this.spaceAbove = 0;
    }
    this.setHeight(next);
  }
  updateHeight(oracle, offset = 0, _force = false, measured) {
    if (measured && measured.from <= offset && measured.more)
      this.setMeasuredHeight(measured);
    this.outdated = false;
    return this;
  }
  toString() {
    return `block(${this.length})`;
  }
}

class HeightMapText extends HeightMapBlock {
  constructor(length, height, above) {
    super(length, height, null);
    this.collapsed = 0;
    this.widgetHeight = 0;
    this.breaks = 0;
    this.spaceAbove = above;
  }
  mainBlock(top, offset) {
    return new BlockInfo(offset, this.length, top + this.spaceAbove, this.height - this.spaceAbove, this.breaks);
  }
  replace(_from, _to, nodes) {
    let node = nodes[0];
    if (nodes.length == 1 && (node instanceof HeightMapText || node instanceof HeightMapGap && node.flags & 4) && Math.abs(this.length - node.length) < 10) {
      if (node instanceof HeightMapGap)
        node = new HeightMapText(node.length, this.height, this.spaceAbove);
      else
        node.height = this.height;
      if (!this.outdated)
        node.outdated = false;
      return node;
    } else {
      return HeightMap.of(nodes);
    }
  }
  updateHeight(oracle, offset = 0, force = false, measured) {
    let estimate = false;
    if (measured && measured.from <= offset && measured.more) {
      this.setMeasuredHeight(measured);
      estimate = measured.hasGap(offset, offset + this.length);
    } else if (force || this.outdated) {
      estimate = true;
    }
    if (estimate) {
      this.spaceAbove = 0;
      this.setHeight(Math.max(this.widgetHeight, oracle.heightForLine(this.length - this.collapsed)) + this.breaks * oracle.lineHeight);
    }
    this.outdated = false;
    return this;
  }
  toString() {
    return `line(${this.length}${this.collapsed ? -this.collapsed : ""}${this.widgetHeight ? ":" + this.widgetHeight : ""})`;
  }
}

class HeightMapGap extends HeightMap {
  constructor(length) {
    super(length, 0);
  }
  heightMetrics(oracle, offset) {
    let firstLine = oracle.doc.lineAt(offset).number, lastLine = oracle.doc.lineAt(offset + this.length).number;
    let lines = lastLine - firstLine + 1;
    let perLine, perChar = 0;
    if (oracle.lineWrapping) {
      let totalPerLine = Math.min(this.height, oracle.lineHeight * lines);
      perLine = totalPerLine / lines;
      if (this.length > lines + 1)
        perChar = (this.height - totalPerLine) / (this.length - lines - 1);
    } else {
      perLine = this.height / lines;
    }
    return { firstLine, lastLine, perLine, perChar };
  }
  blockAt(height, oracle, top, offset) {
    let { firstLine, lastLine, perLine, perChar } = this.heightMetrics(oracle, offset);
    if (oracle.lineWrapping) {
      let guess = offset + (height < oracle.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (height - top) / this.height)) * this.length));
      let line = oracle.doc.lineAt(guess), lineHeight = perLine + line.length * perChar;
      let lineTop = Math.max(top, height - lineHeight / 2);
      return new BlockInfo(line.from, line.length, lineTop, lineHeight, 0);
    } else {
      let line = Math.max(0, Math.min(lastLine - firstLine, Math.floor((height - top) / perLine)));
      let { from, length } = oracle.doc.line(firstLine + line);
      return new BlockInfo(from, length, top + perLine * line, perLine, 0);
    }
  }
  lineAt(value, type, oracle, top, offset) {
    if (type == QueryType.ByHeight)
      return this.blockAt(value, oracle, top, offset);
    if (type == QueryType.ByPosNoHeight) {
      let { from, to } = oracle.doc.lineAt(value);
      return new BlockInfo(from, to - from, 0, 0, 0);
    }
    let { firstLine, perLine, perChar } = this.heightMetrics(oracle, offset);
    let line = oracle.doc.lineAt(value), lineHeight = perLine + line.length * perChar;
    let linesAbove = line.number - firstLine;
    let lineTop = top + perLine * linesAbove + perChar * (line.from - offset - linesAbove);
    return new BlockInfo(line.from, line.length, Math.max(top, Math.min(lineTop, top + this.height - lineHeight)), lineHeight, 0);
  }
  forEachLine(from, to, oracle, top, offset, f) {
    from = Math.max(from, offset);
    to = Math.min(to, offset + this.length);
    let { firstLine, perLine, perChar } = this.heightMetrics(oracle, offset);
    for (let pos = from, lineTop = top;pos <= to; ) {
      let line = oracle.doc.lineAt(pos);
      if (pos == from) {
        let linesAbove = line.number - firstLine;
        lineTop += perLine * linesAbove + perChar * (from - offset - linesAbove);
      }
      let lineHeight = perLine + perChar * line.length;
      f(new BlockInfo(line.from, line.length, lineTop, lineHeight, 0));
      lineTop += lineHeight;
      pos = line.to + 1;
    }
  }
  replace(from, to, nodes) {
    let after = this.length - to;
    if (after > 0) {
      let last = nodes[nodes.length - 1];
      if (last instanceof HeightMapGap)
        nodes[nodes.length - 1] = new HeightMapGap(last.length + after);
      else
        nodes.push(null, new HeightMapGap(after - 1));
    }
    if (from > 0) {
      let first = nodes[0];
      if (first instanceof HeightMapGap)
        nodes[0] = new HeightMapGap(from + first.length);
      else
        nodes.unshift(new HeightMapGap(from - 1), null);
    }
    return HeightMap.of(nodes);
  }
  decomposeLeft(to, result) {
    result.push(new HeightMapGap(to - 1), null);
  }
  decomposeRight(from, result) {
    result.push(null, new HeightMapGap(this.length - from - 1));
  }
  updateHeight(oracle, offset = 0, force = false, measured) {
    let end = offset + this.length;
    if (measured && measured.from <= offset + this.length && measured.more) {
      let nodes = [], pos = Math.max(offset, measured.from), singleHeight = -1;
      if (measured.from > offset)
        nodes.push(new HeightMapGap(measured.from - offset - 1).updateHeight(oracle, offset));
      while (pos <= end && measured.more) {
        let len = oracle.doc.lineAt(pos).length;
        if (nodes.length)
          nodes.push(null);
        let height = measured.heights[measured.index++], above = 0;
        if (height < 0) {
          above = -height;
          height = measured.heights[measured.index++];
        }
        if (singleHeight == -1)
          singleHeight = height;
        else if (Math.abs(height - singleHeight) >= Epsilon)
          singleHeight = -2;
        let line = new HeightMapText(len, height, above);
        line.outdated = false;
        nodes.push(line);
        pos += len + 1;
      }
      if (pos <= end)
        nodes.push(null, new HeightMapGap(end - pos).updateHeight(oracle, pos));
      let result = HeightMap.of(nodes);
      if (singleHeight < 0 || Math.abs(result.height - this.height) >= Epsilon || Math.abs(singleHeight - this.heightMetrics(oracle, offset).perLine) >= Epsilon)
        heightChangeFlag = true;
      return replace(this, result);
    } else if (force || this.outdated) {
      this.setHeight(oracle.heightForGap(offset, offset + this.length));
      this.outdated = false;
    }
    return this;
  }
  toString() {
    return `gap(${this.length})`;
  }
}

class HeightMapBranch extends HeightMap {
  constructor(left, brk, right) {
    super(left.length + (brk ? 1 : 0) + right.length, left.height + right.height, (brk ? 1 : 0) | (left.outdated || right.outdated ? 2 : 0));
    this.left = left;
    this.right = right;
    this.size = left.size + right.size;
  }
  get break() {
    return this.flags & 1;
  }
  blockAt(height, oracle, top, offset) {
    let mid = top + this.left.height;
    return height < mid ? this.left.blockAt(height, oracle, top, offset) : this.right.blockAt(height, oracle, mid, offset + this.left.length + this.break);
  }
  lineAt(value, type, oracle, top, offset) {
    let rightTop = top + this.left.height, rightOffset = offset + this.left.length + this.break;
    let left = type == QueryType.ByHeight ? value < rightTop : value < rightOffset;
    let base = left ? this.left.lineAt(value, type, oracle, top, offset) : this.right.lineAt(value, type, oracle, rightTop, rightOffset);
    if (this.break || (left ? base.to < rightOffset : base.from > rightOffset))
      return base;
    let subQuery = type == QueryType.ByPosNoHeight ? QueryType.ByPosNoHeight : QueryType.ByPos;
    if (left)
      return base.join(this.right.lineAt(rightOffset, subQuery, oracle, rightTop, rightOffset));
    else
      return this.left.lineAt(rightOffset, subQuery, oracle, top, offset).join(base);
  }
  forEachLine(from, to, oracle, top, offset, f) {
    let rightTop = top + this.left.height, rightOffset = offset + this.left.length + this.break;
    if (this.break) {
      if (from < rightOffset)
        this.left.forEachLine(from, to, oracle, top, offset, f);
      if (to >= rightOffset)
        this.right.forEachLine(from, to, oracle, rightTop, rightOffset, f);
    } else {
      let mid = this.lineAt(rightOffset, QueryType.ByPos, oracle, top, offset);
      if (from < mid.from)
        this.left.forEachLine(from, Math.min(to, mid.from - 1), oracle, top, offset, f);
      if (mid.to >= from && mid.from <= to)
        f(mid);
      if (to > mid.to)
        this.right.forEachLine(Math.max(from, mid.to + 1), to, oracle, rightTop, rightOffset, f);
    }
  }
  replace(from, to, nodes) {
    let rightStart = this.left.length + this.break;
    if (to < rightStart)
      return this.balanced(this.left.replace(from, to, nodes), this.right);
    if (from > this.left.length)
      return this.balanced(this.left, this.right.replace(from - rightStart, to - rightStart, nodes));
    let result = [];
    if (from > 0)
      this.decomposeLeft(from, result);
    let left = result.length;
    for (let node of nodes)
      result.push(node);
    if (from > 0)
      mergeGaps(result, left - 1);
    if (to < this.length) {
      let right = result.length;
      this.decomposeRight(to, result);
      mergeGaps(result, right);
    }
    return HeightMap.of(result);
  }
  decomposeLeft(to, result) {
    let left = this.left.length;
    if (to <= left)
      return this.left.decomposeLeft(to, result);
    result.push(this.left);
    if (this.break) {
      left++;
      if (to >= left)
        result.push(null);
    }
    if (to > left)
      this.right.decomposeLeft(to - left, result);
  }
  decomposeRight(from, result) {
    let left = this.left.length, right = left + this.break;
    if (from >= right)
      return this.right.decomposeRight(from - right, result);
    if (from < left)
      this.left.decomposeRight(from, result);
    if (this.break && from < right)
      result.push(null);
    result.push(this.right);
  }
  balanced(left, right) {
    if (left.size > 2 * right.size || right.size > 2 * left.size)
      return HeightMap.of(this.break ? [left, null, right] : [left, right]);
    this.left = replace(this.left, left);
    this.right = replace(this.right, right);
    this.setHeight(left.height + right.height);
    this.outdated = left.outdated || right.outdated;
    this.size = left.size + right.size;
    this.length = left.length + this.break + right.length;
    return this;
  }
  updateHeight(oracle, offset = 0, force = false, measured) {
    let { left, right } = this, rightStart = offset + left.length + this.break, rebalance = null;
    if (measured && measured.from <= offset + left.length && measured.more)
      rebalance = left = left.updateHeight(oracle, offset, force, measured);
    else
      left.updateHeight(oracle, offset, force);
    if (measured && measured.from <= rightStart + right.length && measured.more)
      rebalance = right = right.updateHeight(oracle, rightStart, force, measured);
    else
      right.updateHeight(oracle, rightStart, force);
    if (rebalance)
      return this.balanced(left, right);
    this.height = this.left.height + this.right.height;
    this.outdated = false;
    return this;
  }
  toString() {
    return this.left + (this.break ? " " : "-") + this.right;
  }
}
function mergeGaps(nodes, around) {
  let before, after;
  if (nodes[around] == null && (before = nodes[around - 1]) instanceof HeightMapGap && (after = nodes[around + 1]) instanceof HeightMapGap)
    nodes.splice(around - 1, 3, new HeightMapGap(before.length + 1 + after.length));
}
var relevantWidgetHeight = 5;

class NodeBuilder {
  constructor(pos, oracle) {
    this.pos = pos;
    this.oracle = oracle;
    this.nodes = [];
    this.lineStart = -1;
    this.lineEnd = -1;
    this.covering = null;
    this.writtenTo = pos;
  }
  get isCovered() {
    return this.covering && this.nodes[this.nodes.length - 1] == this.covering;
  }
  span(_from, to) {
    if (this.lineStart > -1) {
      let end = Math.min(to, this.lineEnd), last = this.nodes[this.nodes.length - 1];
      if (last instanceof HeightMapText)
        last.length += end - this.pos;
      else if (end > this.pos || !this.isCovered)
        this.nodes.push(new HeightMapText(end - this.pos, -1, 0));
      this.writtenTo = end;
      if (to > end) {
        this.nodes.push(null);
        this.writtenTo++;
        this.lineStart = -1;
      }
    }
    this.pos = to;
  }
  point(from, to, deco) {
    if (from < to || deco.heightRelevant) {
      let height = deco.widget ? deco.widget.estimatedHeight : 0;
      let breaks = deco.widget ? deco.widget.lineBreaks : 0;
      if (height < 0)
        height = this.oracle.lineHeight;
      let len = to - from;
      if (deco.block) {
        this.addBlock(new HeightMapBlock(len, height, deco));
      } else if (len || breaks || height >= relevantWidgetHeight) {
        this.addLineDeco(height, breaks, len);
      }
    } else if (to > from) {
      this.span(from, to);
    }
    if (this.lineEnd > -1 && this.lineEnd < this.pos)
      this.lineEnd = this.oracle.doc.lineAt(this.pos).to;
  }
  enterLine() {
    if (this.lineStart > -1)
      return;
    let { from, to } = this.oracle.doc.lineAt(this.pos);
    this.lineStart = from;
    this.lineEnd = to;
    if (this.writtenTo < from) {
      if (this.writtenTo < from - 1 || this.nodes[this.nodes.length - 1] == null)
        this.nodes.push(this.blankContent(this.writtenTo, from - 1));
      this.nodes.push(null);
    }
    if (this.pos > from)
      this.nodes.push(new HeightMapText(this.pos - from, -1, 0));
    this.writtenTo = this.pos;
  }
  blankContent(from, to) {
    let gap = new HeightMapGap(to - from);
    if (this.oracle.doc.lineAt(from).to == to)
      gap.flags |= 4;
    return gap;
  }
  ensureLine() {
    this.enterLine();
    let last = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
    if (last instanceof HeightMapText)
      return last;
    let line = new HeightMapText(0, -1, 0);
    this.nodes.push(line);
    return line;
  }
  addBlock(block) {
    this.enterLine();
    let deco = block.deco;
    if (deco && deco.startSide > 0 && !this.isCovered)
      this.ensureLine();
    this.nodes.push(block);
    this.writtenTo = this.pos = this.pos + block.length;
    if (deco && deco.endSide > 0)
      this.covering = block;
  }
  addLineDeco(height, breaks, length) {
    let line = this.ensureLine();
    line.length += length;
    line.collapsed += length;
    line.widgetHeight = Math.max(line.widgetHeight, height);
    line.breaks += breaks;
    this.writtenTo = this.pos = this.pos + length;
  }
  finish(from) {
    let last = this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1];
    if (this.lineStart > -1 && !(last instanceof HeightMapText) && !this.isCovered)
      this.nodes.push(new HeightMapText(0, -1, 0));
    else if (this.writtenTo < this.pos || last == null)
      this.nodes.push(this.blankContent(this.writtenTo, this.pos));
    let pos = from;
    for (let node of this.nodes) {
      if (node instanceof HeightMapText)
        node.updateHeight(this.oracle, pos);
      pos += node ? node.length : 1;
    }
    return this.nodes;
  }
  static build(oracle, decorations, from, to) {
    let builder = new NodeBuilder(from, oracle);
    RangeSet.spans(decorations, from, to, builder, 0);
    return builder.finish(from);
  }
}
function heightRelevantDecoChanges(a, b, diff) {
  let comp = new DecorationComparator;
  RangeSet.compare(a, b, diff, comp, 0);
  return comp.changes;
}

class DecorationComparator {
  constructor() {
    this.changes = [];
  }
  compareRange() {}
  comparePoint(from, to, a, b) {
    if (from < to || a && a.heightRelevant || b && b.heightRelevant)
      addRange(from, to, this.changes, 5);
  }
}
function visiblePixelRange(dom, paddingTop) {
  let rect = dom.getBoundingClientRect();
  let doc = dom.ownerDocument, win = doc.defaultView || window;
  let left = Math.max(0, rect.left), right = Math.min(win.innerWidth, rect.right);
  let top = Math.max(0, rect.top), bottom = Math.min(win.innerHeight, rect.bottom);
  for (let parent = dom.parentNode;parent && parent != doc.body; ) {
    if (isElt(parent)) {
      let style = window.getComputedStyle(parent);
      if ((parent.scrollHeight > parent.clientHeight || parent.scrollWidth > parent.clientWidth) && style.overflow != "visible") {
        let parentRect = parent.getBoundingClientRect();
        left = Math.max(left, parentRect.left);
        right = Math.min(right, parentRect.right);
        top = Math.max(top, parentRect.top);
        bottom = Math.min(parent == dom.parentNode ? win.innerHeight : bottom, parentRect.bottom);
      }
      parent = style.position == "absolute" || style.position == "fixed" ? parent.offsetParent : parent.parentNode;
    } else if (parent.nodeType == 11) {
      parent = parent.host;
    } else {
      break;
    }
  }
  return {
    left: left - rect.left,
    right: Math.max(left, right) - rect.left,
    top: top - (rect.top + paddingTop),
    bottom: Math.max(top, bottom) - (rect.top + paddingTop)
  };
}
function inWindow(elt) {
  let rect = elt.getBoundingClientRect(), win = elt.ownerDocument.defaultView || window;
  return rect.left < win.innerWidth && rect.right > 0 && rect.top < win.innerHeight && rect.bottom > 0;
}
function fullPixelRange(dom, paddingTop) {
  let rect = dom.getBoundingClientRect();
  return {
    left: 0,
    right: rect.right - rect.left,
    top: paddingTop,
    bottom: rect.bottom - (rect.top + paddingTop)
  };
}

class LineGap {
  constructor(from, to, size, displaySize) {
    this.from = from;
    this.to = to;
    this.size = size;
    this.displaySize = displaySize;
  }
  static same(a, b) {
    if (a.length != b.length)
      return false;
    for (let i = 0;i < a.length; i++) {
      let gA = a[i], gB = b[i];
      if (gA.from != gB.from || gA.to != gB.to || gA.size != gB.size)
        return false;
    }
    return true;
  }
  draw(viewState, wrapping) {
    return Decoration.replace({
      widget: new LineGapWidget(this.displaySize * (wrapping ? viewState.scaleY : viewState.scaleX), wrapping)
    }).range(this.from, this.to);
  }
}

class LineGapWidget extends WidgetType {
  constructor(size, vertical) {
    super();
    this.size = size;
    this.vertical = vertical;
  }
  eq(other) {
    return other.size == this.size && other.vertical == this.vertical;
  }
  toDOM() {
    let elt = document.createElement("div");
    if (this.vertical) {
      elt.style.height = this.size + "px";
    } else {
      elt.style.width = this.size + "px";
      elt.style.height = "2px";
      elt.style.display = "inline-block";
    }
    return elt;
  }
  get estimatedHeight() {
    return this.vertical ? this.size : -1;
  }
}

class ViewState {
  constructor(view, state) {
    this.view = view;
    this.state = state;
    this.pixelViewport = { left: 0, right: window.innerWidth, top: 0, bottom: 0 };
    this.inView = true;
    this.paddingTop = 0;
    this.paddingBottom = 0;
    this.contentDOMWidth = 0;
    this.contentDOMHeight = 0;
    this.editorHeight = 0;
    this.editorWidth = 0;
    this.scaleX = 1;
    this.scaleY = 1;
    this.scrollOffset = 0;
    this.scrolledToBottom = false;
    this.scrollAnchorPos = 0;
    this.scrollAnchorHeight = -1;
    this.scaler = IdScaler;
    this.scrollTarget = null;
    this.printing = false;
    this.mustMeasureContent = true;
    this.defaultTextDirection = Direction.LTR;
    this.visibleRanges = [];
    this.mustEnforceCursorAssoc = false;
    let guessWrapping = state.facet(contentAttributes).some((v) => typeof v != "function" && v.class == "cm-lineWrapping");
    this.heightOracle = new HeightOracle(guessWrapping);
    this.stateDeco = staticDeco(state);
    this.heightMap = HeightMap.empty().applyChanges(this.stateDeco, Text.empty, this.heightOracle.setDoc(state.doc), [new ChangedRange(0, 0, 0, state.doc.length)]);
    for (let i = 0;i < 2; i++) {
      this.viewport = this.getViewport(0, null);
      if (!this.updateForViewport())
        break;
    }
    this.updateViewportLines();
    this.lineGaps = this.ensureLineGaps([]);
    this.lineGapDeco = Decoration.set(this.lineGaps.map((gap) => gap.draw(this, guessWrapping)));
    this.scrollParent = view.scrollDOM;
    this.computeVisibleRanges();
  }
  updateForViewport() {
    let viewports = [this.viewport], { main } = this.state.selection;
    for (let i = 0;i <= 1; i++) {
      let pos = i ? main.head : main.anchor;
      if (!viewports.some(({ from, to }) => pos >= from && pos <= to)) {
        let { from, to } = this.lineBlockAt(pos);
        viewports.push(new Viewport(from, to));
      }
    }
    this.viewports = viewports.sort((a, b) => a.from - b.from);
    return this.updateScaler();
  }
  updateScaler() {
    let scaler = this.scaler;
    this.scaler = this.heightMap.height <= 7000000 ? IdScaler : BigScaler.get(this.heightOracle, this.heightMap, this.viewports);
    return scaler.eq(this.scaler) ? 0 : 2;
  }
  updateViewportLines() {
    this.viewportLines = [];
    this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (block) => {
      this.viewportLines.push(scaleBlock(block, this.scaler));
    });
  }
  update(update, scrollTarget = null) {
    this.state = update.state;
    let prevDeco = this.stateDeco;
    this.stateDeco = staticDeco(this.state);
    let contentChanges = update.changedRanges;
    let heightChanges = ChangedRange.extendWithRanges(contentChanges, heightRelevantDecoChanges(prevDeco, this.stateDeco, update ? update.changes : ChangeSet.empty(this.state.doc.length)));
    let prevHeight = this.heightMap.height;
    let scrollAnchor = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
    clearHeightChangeFlag();
    this.heightMap = this.heightMap.applyChanges(this.stateDeco, update.startState.doc, this.heightOracle.setDoc(this.state.doc), heightChanges);
    if (this.heightMap.height != prevHeight || heightChangeFlag)
      update.flags |= 2;
    if (scrollAnchor) {
      this.scrollAnchorPos = update.changes.mapPos(scrollAnchor.from, -1);
      this.scrollAnchorHeight = scrollAnchor.top;
    } else {
      this.scrollAnchorPos = -1;
      this.scrollAnchorHeight = prevHeight;
    }
    let viewport = heightChanges.length ? this.mapViewport(this.viewport, update.changes) : this.viewport;
    if (scrollTarget && (scrollTarget.range.head < viewport.from || scrollTarget.range.head > viewport.to) || !this.viewportIsAppropriate(viewport))
      viewport = this.getViewport(0, scrollTarget);
    let viewportChange = viewport.from != this.viewport.from || viewport.to != this.viewport.to;
    this.viewport = viewport;
    update.flags |= this.updateForViewport();
    if (viewportChange || !update.changes.empty || update.flags & 2)
      this.updateViewportLines();
    if (this.lineGaps.length || this.viewport.to - this.viewport.from > 2000 << 1)
      this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, update.changes)));
    update.flags |= this.computeVisibleRanges(update.changes);
    if (scrollTarget)
      this.scrollTarget = scrollTarget;
    if (!this.mustEnforceCursorAssoc && (update.selectionSet || update.focusChanged) && update.view.lineWrapping && update.state.selection.main.empty && update.state.selection.main.assoc && !update.state.facet(nativeSelectionHidden))
      this.mustEnforceCursorAssoc = true;
  }
  measure() {
    let { view } = this, dom = view.contentDOM, style = window.getComputedStyle(dom);
    let oracle = this.heightOracle;
    let whiteSpace = style.whiteSpace;
    this.defaultTextDirection = style.direction == "rtl" ? Direction.RTL : Direction.LTR;
    let refresh = this.heightOracle.mustRefreshForWrapping(whiteSpace) || this.mustMeasureContent === "refresh";
    let domRect = dom.getBoundingClientRect();
    let measureContent = refresh || this.mustMeasureContent || this.contentDOMHeight != domRect.height;
    this.contentDOMHeight = domRect.height;
    this.mustMeasureContent = false;
    let result = 0, bias = 0;
    if (domRect.width && domRect.height) {
      let { scaleX, scaleY } = getScale(dom, domRect);
      if (scaleX > 0.005 && Math.abs(this.scaleX - scaleX) > 0.005 || scaleY > 0.005 && Math.abs(this.scaleY - scaleY) > 0.005) {
        this.scaleX = scaleX;
        this.scaleY = scaleY;
        result |= 16;
        refresh = measureContent = true;
      }
    }
    let paddingTop = (parseInt(style.paddingTop) || 0) * this.scaleY;
    let paddingBottom = (parseInt(style.paddingBottom) || 0) * this.scaleY;
    if (this.paddingTop != paddingTop || this.paddingBottom != paddingBottom) {
      this.paddingTop = paddingTop;
      this.paddingBottom = paddingBottom;
      result |= 16 | 2;
    }
    if (this.editorWidth != view.scrollDOM.clientWidth) {
      if (oracle.lineWrapping)
        measureContent = true;
      this.editorWidth = view.scrollDOM.clientWidth;
      result |= 16;
    }
    let scrollParent = scrollableParents(this.view.contentDOM, false).y;
    if (scrollParent != this.scrollParent) {
      this.scrollParent = scrollParent;
      this.scrollAnchorHeight = -1;
      this.scrollOffset = 0;
    }
    let scrollOffset = this.getScrollOffset();
    if (this.scrollOffset != scrollOffset) {
      this.scrollAnchorHeight = -1;
      this.scrollOffset = scrollOffset;
    }
    this.scrolledToBottom = isScrolledToBottom(this.scrollParent || view.win);
    let pixelViewport = (this.printing ? fullPixelRange : visiblePixelRange)(dom, this.paddingTop);
    let dTop = pixelViewport.top - this.pixelViewport.top, dBottom = pixelViewport.bottom - this.pixelViewport.bottom;
    this.pixelViewport = pixelViewport;
    let inView = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
    if (inView != this.inView) {
      this.inView = inView;
      if (inView)
        measureContent = true;
    }
    if (!this.inView && !this.scrollTarget && !inWindow(view.dom))
      return 0;
    let contentWidth = domRect.width, oldContentWidth = this.contentDOMWidth;
    if (oldContentWidth != contentWidth || this.editorHeight != view.scrollDOM.clientHeight) {
      this.contentDOMWidth = domRect.width;
      this.editorHeight = view.scrollDOM.clientHeight;
      result |= 16;
    }
    if (measureContent) {
      let lineHeights = view.docView.measureVisibleLineHeights(this.viewport);
      if (oracle.mustRefreshForHeights(lineHeights))
        refresh = true;
      if (refresh || oracle.lineWrapping && Math.abs(contentWidth - oldContentWidth) > oracle.charWidth) {
        let { lineHeight, charWidth, textHeight } = view.docView.measureTextSize();
        refresh = lineHeight > 0 && oracle.refresh(whiteSpace, lineHeight, charWidth, textHeight, Math.max(5, contentWidth / charWidth), lineHeights);
        if (refresh) {
          view.docView.minWidth = 0;
          result |= 16;
        }
      }
      if (dTop > 0 && dBottom > 0)
        bias = Math.max(dTop, dBottom);
      else if (dTop < 0 && dBottom < 0)
        bias = Math.min(dTop, dBottom);
      clearHeightChangeFlag();
      for (let vp of this.viewports) {
        let heights = vp.from == this.viewport.from ? lineHeights : view.docView.measureVisibleLineHeights(vp);
        let wrapGaps = this.lineGaps.length && this.heightOracle.lineWrapping ? this.lineGaps : null;
        this.heightMap = (refresh ? HeightMap.empty().applyChanges(this.stateDeco, Text.empty, this.heightOracle, [new ChangedRange(0, 0, 0, view.state.doc.length)]) : this.heightMap).updateHeight(oracle, 0, refresh, new MeasuredHeights(vp.from, heights, wrapGaps));
      }
      if (heightChangeFlag)
        result |= 2;
    }
    let viewportChange = !this.viewportIsAppropriate(this.viewport, bias) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
    if (viewportChange) {
      if (result & 2)
        result |= this.updateScaler();
      this.viewport = this.getViewport(bias, this.scrollTarget);
      result |= this.updateForViewport();
    }
    if (result & 2 || viewportChange)
      this.updateViewportLines();
    if (this.lineGaps.length || this.viewport.to - this.viewport.from > 2000 << 1)
      this.updateLineGaps(this.ensureLineGaps(refresh ? [] : this.lineGaps, view));
    result |= this.computeVisibleRanges();
    if (this.mustEnforceCursorAssoc && this.view.hasFocus) {
      this.mustEnforceCursorAssoc = false;
      view.docView.enforceCursorAssoc();
    }
    return result;
  }
  setMustMeasure() {
    if (!this.mustMeasureContent)
      this.mustMeasureContent = true;
  }
  get visibleTop() {
    return this.scaler.fromDOM(this.pixelViewport.top);
  }
  get visibleBottom() {
    return this.scaler.fromDOM(this.pixelViewport.bottom);
  }
  getViewport(bias, scrollTarget) {
    let marginTop = 0.5 - Math.max(-0.5, Math.min(0.5, bias / 1000 / 2));
    let map = this.heightMap, oracle = this.heightOracle;
    let { visibleTop, visibleBottom } = this;
    let viewport = new Viewport(map.lineAt(visibleTop - marginTop * 1000, QueryType.ByHeight, oracle, 0, 0).from, map.lineAt(visibleBottom + (1 - marginTop) * 1000, QueryType.ByHeight, oracle, 0, 0).to);
    if (scrollTarget) {
      let { head } = scrollTarget.range;
      if (head < viewport.from || head > viewport.to) {
        let viewHeight = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top);
        let block = map.lineAt(head, QueryType.ByPos, oracle, 0, 0), topPos;
        if (scrollTarget.y == "center")
          topPos = (block.top + block.bottom) / 2 - viewHeight / 2;
        else if (scrollTarget.y == "start" || scrollTarget.y == "nearest" && head < viewport.from)
          topPos = block.top;
        else
          topPos = block.bottom - viewHeight;
        viewport = new Viewport(map.lineAt(topPos - 1000 / 2, QueryType.ByHeight, oracle, 0, 0).from, map.lineAt(topPos + viewHeight + 1000 / 2, QueryType.ByHeight, oracle, 0, 0).to);
      }
    }
    return viewport;
  }
  mapViewport(viewport, changes) {
    let from = changes.mapPos(viewport.from, -1), to = changes.mapPos(viewport.to, 1);
    return new Viewport(this.heightMap.lineAt(from, QueryType.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(to, QueryType.ByPos, this.heightOracle, 0, 0).to);
  }
  viewportIsAppropriate({ from, to }, bias = 0) {
    if (!this.inView)
      return true;
    let { top } = this.heightMap.lineAt(from, QueryType.ByPos, this.heightOracle, 0, 0);
    let { bottom } = this.heightMap.lineAt(to, QueryType.ByPos, this.heightOracle, 0, 0);
    let { visibleTop, visibleBottom } = this;
    return (from == 0 || top <= visibleTop - Math.max(10, Math.min(-bias, 250))) && (to == this.state.doc.length || bottom >= visibleBottom + Math.max(10, Math.min(bias, 250))) && (top > visibleTop - 2 * 1000 && bottom < visibleBottom + 2 * 1000);
  }
  mapLineGaps(gaps, changes) {
    if (!gaps.length || changes.empty)
      return gaps;
    let mapped = [];
    for (let gap of gaps)
      if (!changes.touchesRange(gap.from, gap.to))
        mapped.push(new LineGap(changes.mapPos(gap.from), changes.mapPos(gap.to), gap.size, gap.displaySize));
    return mapped;
  }
  ensureLineGaps(current, mayMeasure) {
    let wrapping = this.heightOracle.lineWrapping;
    let margin = wrapping ? 1e4 : 2000, halfMargin = margin >> 1, doubleMargin = margin << 1;
    if (this.defaultTextDirection != Direction.LTR && !wrapping)
      return [];
    let gaps = [];
    let addGap = (from, to, line, structure) => {
      if (to - from < halfMargin)
        return;
      let sel = this.state.selection.main, avoid = [sel.from];
      if (!sel.empty)
        avoid.push(sel.to);
      for (let pos of avoid) {
        if (pos > from && pos < to) {
          addGap(from, pos - 10, line, structure);
          addGap(pos + 10, to, line, structure);
          return;
        }
      }
      let gap = find(current, (gap) => gap.from >= line.from && gap.to <= line.to && Math.abs(gap.from - from) < halfMargin && Math.abs(gap.to - to) < halfMargin && !avoid.some((pos) => gap.from < pos && gap.to > pos));
      if (!gap) {
        if (to < line.to && mayMeasure && wrapping && mayMeasure.visibleRanges.some((r) => r.from <= to && r.to >= to)) {
          let lineStart = mayMeasure.moveToLineBoundary(EditorSelection.cursor(to), false, true).head;
          if (lineStart > from)
            to = lineStart;
        }
        let size = this.gapSize(line, from, to, structure);
        let displaySize = wrapping || size < 2000000 ? size : 2000000;
        gap = new LineGap(from, to, size, displaySize);
      }
      gaps.push(gap);
    };
    let checkLine = (line) => {
      if (line.length < doubleMargin || line.type != BlockType.Text)
        return;
      let structure = lineStructure(line.from, line.to, this.stateDeco);
      if (structure.total < doubleMargin)
        return;
      let target = this.scrollTarget ? this.scrollTarget.range.head : null;
      let viewFrom, viewTo;
      if (wrapping) {
        let marginHeight = margin / this.heightOracle.lineLength * this.heightOracle.lineHeight;
        let top, bot;
        if (target != null) {
          let targetFrac = findFraction(structure, target);
          let spaceFrac = ((this.visibleBottom - this.visibleTop) / 2 + marginHeight) / line.height;
          top = targetFrac - spaceFrac;
          bot = targetFrac + spaceFrac;
        } else {
          top = (this.visibleTop - line.top - marginHeight) / line.height;
          bot = (this.visibleBottom - line.top + marginHeight) / line.height;
        }
        viewFrom = findPosition(structure, top);
        viewTo = findPosition(structure, bot);
      } else {
        let totalWidth = structure.total * this.heightOracle.charWidth;
        let marginWidth = margin * this.heightOracle.charWidth;
        let horizOffset = 0;
        if (totalWidth > 2000000)
          for (let old of current) {
            if (old.from >= line.from && old.from < line.to && old.size != old.displaySize && old.from * this.heightOracle.charWidth + horizOffset < this.pixelViewport.left)
              horizOffset = old.size - old.displaySize;
          }
        let pxLeft = this.pixelViewport.left + horizOffset, pxRight = this.pixelViewport.right + horizOffset;
        let left, right;
        if (target != null) {
          let targetFrac = findFraction(structure, target);
          let spaceFrac = ((pxRight - pxLeft) / 2 + marginWidth) / totalWidth;
          left = targetFrac - spaceFrac;
          right = targetFrac + spaceFrac;
        } else {
          left = (pxLeft - marginWidth) / totalWidth;
          right = (pxRight + marginWidth) / totalWidth;
        }
        viewFrom = findPosition(structure, left);
        viewTo = findPosition(structure, right);
      }
      if (viewFrom > line.from)
        addGap(line.from, viewFrom, line, structure);
      if (viewTo < line.to)
        addGap(viewTo, line.to, line, structure);
    };
    for (let line of this.viewportLines) {
      if (Array.isArray(line.type))
        line.type.forEach(checkLine);
      else
        checkLine(line);
    }
    return gaps;
  }
  gapSize(line, from, to, structure) {
    let fraction = findFraction(structure, to) - findFraction(structure, from);
    if (this.heightOracle.lineWrapping) {
      return line.height * fraction;
    } else {
      return structure.total * this.heightOracle.charWidth * fraction;
    }
  }
  updateLineGaps(gaps) {
    if (!LineGap.same(gaps, this.lineGaps)) {
      this.lineGaps = gaps;
      this.lineGapDeco = Decoration.set(gaps.map((gap) => gap.draw(this, this.heightOracle.lineWrapping)));
    }
  }
  computeVisibleRanges(changes) {
    let deco = this.stateDeco;
    if (this.lineGaps.length)
      deco = deco.concat(this.lineGapDeco);
    let ranges = [];
    RangeSet.spans(deco, this.viewport.from, this.viewport.to, {
      span(from, to) {
        ranges.push({ from, to });
      },
      point() {}
    }, 20);
    let changed = 0;
    if (ranges.length != this.visibleRanges.length) {
      changed = 8 | 4;
    } else {
      for (let i = 0;i < ranges.length && !(changed & 8); i++) {
        let old = this.visibleRanges[i], nw = ranges[i];
        if (old.from != nw.from || old.to != nw.to) {
          changed |= 4;
          if (!(changes && changes.mapPos(old.from, -1) == nw.from && changes.mapPos(old.to, 1) == nw.to))
            changed |= 8;
        }
      }
    }
    this.visibleRanges = ranges;
    return changed;
  }
  lineBlockAt(pos) {
    return pos >= this.viewport.from && pos <= this.viewport.to && this.viewportLines.find((b) => b.from <= pos && b.to >= pos) || scaleBlock(this.heightMap.lineAt(pos, QueryType.ByPos, this.heightOracle, 0, 0), this.scaler);
  }
  lineBlockAtHeight(height) {
    return height >= this.viewportLines[0].top && height <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((l) => l.top <= height && l.bottom >= height) || scaleBlock(this.heightMap.lineAt(this.scaler.fromDOM(height), QueryType.ByHeight, this.heightOracle, 0, 0), this.scaler);
  }
  getScrollOffset() {
    return this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop * this.scaleY : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top;
  }
  scrollAnchorAt(scrollOffset) {
    let block = this.lineBlockAtHeight(scrollOffset + 12 - this.paddingTop);
    return block.from >= this.viewport.from || this.viewportLines[0].top - scrollOffset > 200 ? block : this.viewportLines[0];
  }
  elementAtHeight(height) {
    return scaleBlock(this.heightMap.blockAt(this.scaler.fromDOM(height), this.heightOracle, 0, 0), this.scaler);
  }
  get docHeight() {
    return this.scaler.toDOM(this.heightMap.height);
  }
  get contentHeight() {
    return this.docHeight + this.paddingTop + this.paddingBottom;
  }
}
class Viewport {
  constructor(from, to) {
    this.from = from;
    this.to = to;
  }
}
function lineStructure(from, to, stateDeco) {
  let ranges = [], pos = from, total = 0;
  RangeSet.spans(stateDeco, from, to, {
    span() {},
    point(from, to) {
      if (from > pos) {
        ranges.push({ from: pos, to: from });
        total += from - pos;
      }
      pos = to;
    }
  }, 20);
  if (pos < to) {
    ranges.push({ from: pos, to });
    total += to - pos;
  }
  return { total, ranges };
}
function findPosition({ total, ranges }, ratio) {
  if (ratio <= 0)
    return ranges[0].from;
  if (ratio >= 1)
    return ranges[ranges.length - 1].to;
  let dist = Math.floor(total * ratio);
  for (let i = 0;; i++) {
    let { from, to } = ranges[i], size = to - from;
    if (dist <= size)
      return from + dist;
    dist -= size;
  }
}
function findFraction(structure, pos) {
  let counted = 0;
  for (let { from, to } of structure.ranges) {
    if (pos <= to) {
      counted += pos - from;
      break;
    }
    counted += to - from;
  }
  return counted / structure.total;
}
function find(array, f) {
  for (let val of array)
    if (f(val))
      return val;
  return;
}
var IdScaler = {
  toDOM(n) {
    return n;
  },
  fromDOM(n) {
    return n;
  },
  scale: 1,
  eq(other) {
    return other == this;
  }
};
function staticDeco(state) {
  let deco = state.facet(decorations).filter((d) => typeof d != "function");
  let outer = state.facet(outerDecorations).filter((d) => typeof d != "function");
  if (outer.length)
    deco.push(RangeSet.join(outer));
  return deco;
}

class BigScaler {
  constructor(scale, viewports) {
    this.scale = scale;
    this.viewports = viewports;
  }
  static get(oracle, heightMap, viewports) {
    let vpHeight = 0, base = 0, domBase = 0;
    let vps = viewports.map(({ from, to }) => {
      let top = heightMap.lineAt(from, QueryType.ByPos, oracle, 0, 0).top;
      let bottom = heightMap.lineAt(to, QueryType.ByPos, oracle, 0, 0).bottom;
      vpHeight += bottom - top;
      return { from, to, top, bottom, domTop: 0, domBottom: 0 };
    });
    if (heightMap.height - vpHeight < 10)
      return IdScaler;
    let scale = (7000000 - vpHeight) / (heightMap.height - vpHeight);
    for (let obj of vps) {
      obj.domTop = domBase + (obj.top - base) * scale;
      domBase = obj.domBottom = obj.domTop + (obj.bottom - obj.top);
      base = obj.bottom;
    }
    return new BigScaler(scale, vps);
  }
  toDOM(n) {
    for (let i = 0, base = 0, domBase = 0;; i++) {
      let vp = i < this.viewports.length ? this.viewports[i] : null;
      if (!vp || n < vp.top)
        return domBase + (n - base) * this.scale;
      if (n <= vp.bottom)
        return vp.domTop + (n - vp.top);
      base = vp.bottom;
      domBase = vp.domBottom;
    }
  }
  fromDOM(n) {
    for (let i = 0, base = 0, domBase = 0;; i++) {
      let vp = i < this.viewports.length ? this.viewports[i] : null;
      if (!vp || n < vp.domTop)
        return base + (n - domBase) / this.scale;
      if (n <= vp.domBottom)
        return vp.top + (n - vp.domTop);
      base = vp.bottom;
      domBase = vp.domBottom;
    }
  }
  eq(other) {
    if (!(other instanceof BigScaler))
      return false;
    return this.scale == other.scale && this.viewports.length == other.viewports.length && this.viewports.every((vp, i) => vp.from == other.viewports[i].from && vp.to == other.viewports[i].to);
  }
}
function scaleBlock(block, scaler) {
  if (scaler.scale == 1)
    return block;
  let bTop = scaler.toDOM(block.top), bBottom = scaler.toDOM(block.bottom);
  return new BlockInfo(block.from, block.length, bTop, bBottom - bTop, Array.isArray(block._content) ? block._content.map((b) => scaleBlock(b, scaler)) : block._content);
}
var theme = /* @__PURE__ */ Facet.define({ combine: (strs) => strs.join(" ") });
var darkTheme = /* @__PURE__ */ Facet.define({ combine: (values) => values.indexOf(true) > -1 });
var baseThemeID = /* @__PURE__ */ StyleModule.newName();
var baseLightID = /* @__PURE__ */ StyleModule.newName();
var baseDarkID = /* @__PURE__ */ StyleModule.newName();
var lightDarkIDs = { "&light": "." + baseLightID, "&dark": "." + baseDarkID };
function buildTheme(main, spec, scopes) {
  return new StyleModule(spec, {
    finish(sel) {
      return /&/.test(sel) ? sel.replace(/&\w*/, (m) => {
        if (m == "&")
          return main;
        if (!scopes || !scopes[m])
          throw new RangeError(`Unsupported selector: ${m}`);
        return scopes[m];
      }) : main + " " + sel;
    }
  });
}
var baseTheme$1 = /* @__PURE__ */ buildTheme("." + baseThemeID, {
  "&": {
    position: "relative !important",
    boxSizing: "border-box",
    "&.cm-focused": {
      outline: "1px dotted #212121"
    },
    display: "flex !important",
    flexDirection: "column"
  },
  ".cm-scroller": {
    display: "flex !important",
    alignItems: "flex-start !important",
    fontFamily: "monospace",
    lineHeight: 1.4,
    height: "100%",
    overflowX: "auto",
    position: "relative",
    zIndex: 0,
    overflowAnchor: "none",
    "--scroll-offset": "",
    "& > *": {
      transform: "translateY(var(--scroll-offset))"
    }
  },
  ".cm-content": {
    margin: 0,
    flexGrow: 2,
    flexShrink: 0,
    display: "block",
    whiteSpace: "pre",
    wordWrap: "normal",
    boxSizing: "border-box",
    minHeight: "100%",
    padding: "4px 0",
    outline: "none",
    "&[contenteditable=true]": {
      WebkitUserModify: "read-write-plaintext-only"
    }
  },
  ".cm-lineWrapping": {
    whiteSpace_fallback: "pre-wrap",
    whiteSpace: "break-spaces",
    wordBreak: "break-word",
    overflowWrap: "anywhere",
    flexShrink: 1
  },
  "&light .cm-content": { caretColor: "black" },
  "&dark .cm-content": { caretColor: "white" },
  ".cm-line": {
    display: "block",
    padding: "0 2px 0 6px"
  },
  ".cm-wrapper-partial-top": {
    borderTopWidth: "0 !important",
    paddingTop: "0 !important"
  },
  ".cm-layer": {
    userSelect: "none",
    position: "absolute",
    left: 0,
    top: 0,
    contain: "size style",
    "& > *": {
      position: "absolute"
    }
  },
  "&light .cm-selectionBackground": {
    background: "#d9d9d9"
  },
  "&dark .cm-selectionBackground": {
    background: "#222"
  },
  "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
    background: "#d7d4f0"
  },
  "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
    background: "#233"
  },
  ".cm-cursorLayer": {
    pointerEvents: "none"
  },
  "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
    animation: "steps(1) cm-blink 1.2s infinite"
  },
  "@keyframes cm-blink": { "0%": {}, "50%": { opacity: 0 }, "100%": {} },
  "@keyframes cm-blink2": { "0%": {}, "50%": { opacity: 0 }, "100%": {} },
  ".cm-cursor, .cm-dropCursor": {
    borderLeft: "1.2px solid black",
    marginLeft: "-0.6px",
    pointerEvents: "none"
  },
  ".cm-cursor": {
    display: "none"
  },
  "&dark .cm-cursor": {
    borderLeftColor: "#ddd"
  },
  ".cm-selectionHandle": {
    backgroundColor: "currentColor",
    width: "1.5px",
    display: "none"
  },
  ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
    content: '""',
    backgroundColor: "inherit",
    borderRadius: "50%",
    width: "8px",
    height: "8px",
    position: "absolute",
    left: "-3.25px"
  },
  ".cm-selectionHandle-start::before": { top: "-8px" },
  ".cm-selectionHandle-end::before": { bottom: "-8px" },
  ".cm-dropCursor": {
    position: "absolute"
  },
  "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
    display: "block"
  },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionHandle": {
    display: "block"
  },
  ".cm-iso": {
    unicodeBidi: "isolate"
  },
  ".cm-announced": {
    position: "fixed",
    top: "-10000px"
  },
  "@media print": {
    ".cm-announced": { display: "none" }
  },
  "&light .cm-activeLine": { backgroundColor: "#cceeff44" },
  "&dark .cm-activeLine": { backgroundColor: "#99eeff33" },
  "&light .cm-specialChar": { color: "red" },
  "&dark .cm-specialChar": { color: "#f78" },
  ".cm-gutters": {
    flexShrink: 0,
    display: "flex",
    height: "100%",
    boxSizing: "border-box",
    zIndex: 200
  },
  ".cm-gutters-before": { insetInlineStart: 0 },
  ".cm-gutters-after": { insetInlineEnd: 0 },
  "&light .cm-gutters": {
    backgroundColor: "#f5f5f5",
    color: "#6c6c6c",
    border: "0px solid #ddd",
    "&.cm-gutters-before": { borderRightWidth: "1px" },
    "&.cm-gutters-after": { borderLeftWidth: "1px" }
  },
  "&dark .cm-gutters": {
    backgroundColor: "#333338",
    color: "#ccc"
  },
  ".cm-gutter": {
    display: "flex !important",
    flexDirection: "column",
    flexShrink: 0,
    boxSizing: "border-box",
    minHeight: "100%",
    overflow: "hidden"
  },
  ".cm-gutterElement": {
    boxSizing: "border-box"
  },
  ".cm-lineNumbers .cm-gutterElement": {
    padding: "0 3px 0 5px",
    minWidth: "20px",
    textAlign: "right",
    whiteSpace: "nowrap"
  },
  "&light .cm-activeLineGutter": {
    backgroundColor: "#e2f2ff"
  },
  "&dark .cm-activeLineGutter": {
    backgroundColor: "#222227"
  },
  ".cm-panels": {
    boxSizing: "border-box",
    position: "sticky",
    left: 0,
    right: 0,
    zIndex: 300
  },
  "&light .cm-panels": {
    backgroundColor: "#f5f5f5",
    color: "black"
  },
  ".cm-panels-top": { top: "0" },
  ".cm-panels-bottom": { bottom: "0" },
  "&light .cm-panels-top": {
    borderBottom: "1px solid #ddd"
  },
  "&light .cm-panels-bottom": {
    borderTop: "1px solid #ddd"
  },
  "&dark .cm-panels": {
    backgroundColor: "#333338",
    color: "white"
  },
  ".cm-dialog": {
    padding: "2px 19px 4px 6px",
    position: "relative",
    "& label": { fontSize: "80%" }
  },
  ".cm-dialog-close": {
    position: "absolute",
    top: "3px",
    right: "4px",
    backgroundColor: "inherit",
    border: "none",
    font: "inherit",
    fontSize: "14px",
    padding: "0"
  },
  ".cm-tab": {
    display: "inline-block",
    overflow: "hidden",
    verticalAlign: "bottom"
  },
  ".cm-widgetBuffer": {
    verticalAlign: "baseline",
    height: "1em",
    width: 0,
    display: "inline"
  },
  ".cm-placeholder": {
    color: "#888",
    display: "inline-block",
    verticalAlign: "top",
    userSelect: "none"
  },
  ".cm-highlightSpace": {
    background: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 0) no-repeat",
    backgroundSize: ".4em",
    backgroundPosition: "calc(min(50%, 0px)) center"
  },
  ".cm-highlightTab": {
    backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,
    backgroundSize: "auto 100%",
    backgroundPosition: "right 90%",
    backgroundRepeat: "no-repeat"
  },
  ".cm-trailingSpace": {
    backgroundColor: "#ff332255"
  },
  ".cm-button": {
    verticalAlign: "middle",
    color: "inherit",
    fontSize: "70%",
    padding: ".2em 1em",
    borderRadius: "1px"
  },
  "&light .cm-button": {
    backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
    border: "1px solid #888",
    "&:active": {
      backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)"
    }
  },
  "&dark .cm-button": {
    backgroundImage: "linear-gradient(#393939, #111)",
    border: "1px solid #888",
    "&:active": {
      backgroundImage: "linear-gradient(#111, #333)"
    }
  },
  ".cm-textfield": {
    verticalAlign: "middle",
    color: "inherit",
    fontSize: "70%",
    border: "1px solid silver",
    padding: ".2em .5em"
  },
  "&light .cm-textfield": {
    backgroundColor: "white"
  },
  "&dark .cm-textfield": {
    border: "1px solid #555",
    backgroundColor: "inherit"
  }
}, lightDarkIDs);
var observeOptions = {
  childList: true,
  characterData: true,
  subtree: true,
  attributes: true,
  characterDataOldValue: true
};
var useCharData = browser.ie && browser.ie_version <= 11;

class DOMObserver {
  constructor(view) {
    this.view = view;
    this.active = false;
    this.editContext = null;
    this.selectionRange = new DOMSelectionState;
    this.selectionChanged = false;
    this.delayedFlush = -1;
    this.resizeTimeout = -1;
    this.queue = [];
    this.delayedAndroidKey = null;
    this.flushingAndroidKey = -1;
    this.lastChange = 0;
    this.scrollTargets = [];
    this.intersection = null;
    this.resizeScroll = null;
    this.intersecting = false;
    this.gapIntersection = null;
    this.gaps = [];
    this.printQuery = null;
    this.parentCheck = -1;
    this.dom = view.contentDOM;
    this.observer = new MutationObserver((mutations) => {
      for (let mut of mutations)
        this.queue.push(mut);
      if ((browser.ie && browser.ie_version <= 11 || browser.ios && view.composing) && mutations.some((m) => m.type == "childList" && m.removedNodes.length || m.type == "characterData" && m.oldValue.length > m.target.nodeValue.length))
        this.flushSoon();
      else if (browser.ios && mutations.some((m) => m.type == "childList" && Array.prototype.some.call(m.addedNodes, isBlockElement)))
        this.flushSoon();
      else
        this.flush();
    });
    if (window.EditContext && browser.android && view.constructor.EDIT_CONTEXT !== false && !(browser.chrome && browser.chrome_version < 126)) {
      this.editContext = new EditContextManager(view);
      if (view.state.facet(editable))
        view.contentDOM.editContext = this.editContext.editContext;
    }
    if (useCharData)
      this.onCharData = (event) => {
        this.queue.push({
          target: event.target,
          type: "characterData",
          oldValue: event.prevValue
        });
        this.flushSoon();
      };
    this.onSelectionChange = this.onSelectionChange.bind(this);
    this.onResize = this.onResize.bind(this);
    this.onPrint = this.onPrint.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.onScrollEnd = this.onScrollEnd.bind(this);
    if (window.matchMedia)
      this.printQuery = window.matchMedia("print");
    if (typeof ResizeObserver == "function") {
      this.resizeScroll = new ResizeObserver(() => {
        var _a;
        if (((_a = this.view.docView) === null || _a === undefined ? undefined : _a.lastUpdate) < Date.now() - 75)
          this.onResize();
      });
      this.resizeScroll.observe(view.scrollDOM);
    }
    this.addWindowListeners(this.win = view.win);
    this.start();
    if (typeof IntersectionObserver == "function") {
      this.intersection = new IntersectionObserver((entries) => {
        if (this.parentCheck < 0)
          this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1000);
        if (entries.length > 0 && entries[entries.length - 1].intersectionRatio > 0 != this.intersecting) {
          this.intersecting = !this.intersecting;
          if (this.intersecting != this.view.inView)
            this.onScrollChanged(document.createEvent("Event"));
        }
      }, { threshold: [0, 0.001] });
      this.intersection.observe(this.dom);
      this.gapIntersection = new IntersectionObserver((entries) => {
        if (entries.length > 0 && entries[entries.length - 1].intersectionRatio > 0)
          this.onScrollChanged(document.createEvent("Event"));
      }, {});
    }
    this.listenForScroll();
    this.readSelectionRange();
  }
  onScrollChanged(e) {
    this.view.inputState.runHandlers("scroll", e);
    if (this.intersecting)
      this.view.measure();
  }
  onScroll(e) {
    if (this.intersecting)
      this.flush(this.pendingRecords().length > 0);
    if (this.editContext)
      this.view.requestMeasure(this.editContext.measureReq);
    this.onScrollChanged(e);
  }
  onScrollEnd(e) {
    if (browser.ios)
      this.view.inputState.clearContentOffset();
  }
  onResize() {
    if (this.resizeTimeout < 0)
      this.resizeTimeout = setTimeout(() => {
        this.resizeTimeout = -1;
        this.view.requestMeasure();
      }, 50);
  }
  onPrint(event) {
    if ((event.type == "change" || !event.type) && !event.matches)
      return;
    this.view.viewState.printing = true;
    this.view.measure();
    setTimeout(() => {
      this.view.viewState.printing = false;
      this.view.requestMeasure();
    }, 500);
  }
  updateGaps(gaps) {
    if (this.gapIntersection && (gaps.length != this.gaps.length || this.gaps.some((g, i) => g != gaps[i]))) {
      this.gapIntersection.disconnect();
      for (let gap of gaps)
        this.gapIntersection.observe(gap);
      this.gaps = gaps;
    }
  }
  onSelectionChange(event) {
    let wasChanged = this.selectionChanged;
    if (!this.readSelectionRange() || this.delayedAndroidKey)
      return;
    let { view } = this, sel = this.selectionRange;
    if (view.state.facet(editable) ? view.root.activeElement != this.dom : !hasSelection(this.dom, sel))
      return;
    let context = sel.anchorNode && view.docView.tile.nearest(sel.anchorNode);
    if (context && context.isWidget() && context.widget.ignoreEvent(event)) {
      if (!wasChanged)
        this.selectionChanged = false;
      return;
    }
    if ((browser.ie && browser.ie_version <= 11 || browser.android && browser.chrome) && !view.state.selection.main.empty && sel.focusNode && isEquivalentPosition(sel.focusNode, sel.focusOffset, sel.anchorNode, sel.anchorOffset))
      this.flushSoon();
    else
      this.flush(false);
  }
  readSelectionRange() {
    let { view } = this;
    let selection = view.dom.isConnected ? getSelection(view.root) : null;
    if (!selection)
      return false;
    let range = browser.safari && view.root.nodeType == 11 && view.root.activeElement == this.dom && safariSelectionRangeHack(this.view, selection) || selection;
    if (!range || this.selectionRange.eq(range))
      return false;
    let local = hasSelection(this.dom, range);
    if (local && !this.selectionChanged && view.inputState.lastFocusTime > Date.now() - 200 && view.inputState.lastTouchTime < Date.now() - 300 && atElementStart(this.dom, range) && this.view.updateState == 0) {
      this.view.inputState.lastFocusTime = 0;
      view.docView.updateSelection();
      return false;
    }
    this.selectionRange.setRange(range);
    if (local)
      this.selectionChanged = true;
    return true;
  }
  setSelectionRange(anchor, head) {
    this.selectionRange.set(anchor.node, anchor.offset, head.node, head.offset);
    this.selectionChanged = false;
  }
  clearSelectionRange() {
    this.selectionRange.set(null, 0, null, 0);
  }
  listenForScroll() {
    this.parentCheck = -1;
    let i = 0, changed = null;
    for (let dom = this.dom;dom; ) {
      if (isElt(dom)) {
        if (!changed && i < this.scrollTargets.length && this.scrollTargets[i] == dom)
          i++;
        else if (!changed)
          changed = this.scrollTargets.slice(0, i);
        if (changed)
          changed.push(dom);
        dom = dom.assignedSlot || dom.parentNode;
      } else if (dom.nodeType == 11) {
        dom = dom.host;
      } else {
        break;
      }
    }
    if (i < this.scrollTargets.length && !changed)
      changed = this.scrollTargets.slice(0, i);
    if (changed) {
      for (let dom of this.scrollTargets) {
        dom.removeEventListener("scroll", this.onScroll);
        dom.removeEventListener("scrollend", this.onScrollEnd);
      }
      for (let dom of this.scrollTargets = changed) {
        dom.addEventListener("scroll", this.onScroll);
        dom.addEventListener("scrollend", this.onScrollEnd);
      }
    }
  }
  ignore(f) {
    if (!this.active)
      return f();
    try {
      this.stop();
      return f();
    } finally {
      this.start();
      this.clear();
    }
  }
  start() {
    if (this.active)
      return;
    this.observer.observe(this.dom, observeOptions);
    if (useCharData)
      this.dom.addEventListener("DOMCharacterDataModified", this.onCharData);
    this.active = true;
  }
  stop() {
    if (!this.active)
      return;
    this.active = false;
    this.observer.disconnect();
    if (useCharData)
      this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData);
  }
  clear() {
    this.processRecords();
    this.queue.length = 0;
    this.selectionChanged = false;
  }
  delayAndroidKey(key, keyCode) {
    var _a;
    if (!this.delayedAndroidKey) {
      let flush = () => {
        let key = this.delayedAndroidKey;
        if (key) {
          this.clearDelayedAndroidKey();
          this.view.inputState.lastKeyCode = key.keyCode;
          this.view.inputState.lastKeyTime = Date.now();
          let flushed = this.flush();
          if (!flushed && key.force)
            dispatchKey(this.dom, key.key, key.keyCode);
        }
      };
      this.flushingAndroidKey = this.view.win.requestAnimationFrame(flush);
    }
    if (!this.delayedAndroidKey || key == "Enter")
      this.delayedAndroidKey = {
        key,
        keyCode,
        force: this.lastChange < Date.now() - 50 || !!((_a = this.delayedAndroidKey) === null || _a === undefined ? undefined : _a.force)
      };
  }
  clearDelayedAndroidKey() {
    this.win.cancelAnimationFrame(this.flushingAndroidKey);
    this.delayedAndroidKey = null;
    this.flushingAndroidKey = -1;
  }
  flushSoon() {
    if (this.delayedFlush < 0)
      this.delayedFlush = this.view.win.requestAnimationFrame(() => {
        this.delayedFlush = -1;
        this.flush();
      });
  }
  clearDelayedFlush() {
    if (this.delayedFlush >= 0) {
      this.view.win.cancelAnimationFrame(this.delayedFlush);
      this.delayedFlush = -1;
    }
  }
  forceFlush() {
    this.clearDelayedFlush();
    this.flush();
  }
  pendingRecords() {
    for (let mut of this.observer.takeRecords())
      this.queue.push(mut);
    return this.queue;
  }
  processRecords() {
    let records = this.pendingRecords();
    if (records.length) {
      this.queue = [];
      this.view.viewState.setMustMeasure();
    }
    let from = -1, to = -1, typeOver = false;
    for (let record of records) {
      let range = this.readMutation(record);
      if (!range)
        continue;
      if (range.typeOver)
        typeOver = true;
      if (from == -1) {
        ({ from, to } = range);
      } else {
        from = Math.min(range.from, from);
        to = Math.max(range.to, to);
      }
    }
    return { from, to, typeOver };
  }
  readChange() {
    let { from, to, typeOver } = this.processRecords();
    let newSel = this.selectionChanged && hasSelection(this.dom, this.selectionRange);
    if (from < 0 && !newSel)
      return null;
    if (from > -1)
      this.lastChange = Date.now();
    this.view.inputState.lastFocusTime = 0;
    this.selectionChanged = false;
    let change = new DOMChange(this.view, from, to, typeOver);
    this.view.docView.domChanged = { newSel: change.newSel ? change.newSel.main : null };
    return change;
  }
  flush(readSelection = true) {
    if (this.delayedFlush >= 0 || this.delayedAndroidKey)
      return false;
    if (readSelection)
      this.readSelectionRange();
    let selChange = this.selectionChanged, domChange = this.readChange();
    if (!domChange) {
      this.view.requestMeasure();
      return false;
    }
    let startState = this.view.state;
    if (browser.android && browser.chrome && !domChange.domChanged && domChange.newSel && (domChange.newSel.main.from == startState.selection.main.from || domChange.newSel.main.to == startState.selection.main.to))
      this.view.inputState.scheduleAndroidSelectionEnd();
    let handled = applyDOMChange(this.view, domChange);
    if (this.view.state == startState && (domChange.domChanged || selChange))
      this.view.update([]);
    return handled;
  }
  readMutation(rec) {
    let tile = this.view.docView.tile.nearest(rec.target);
    if (!tile || tile.isWidget())
      return null;
    tile.markDirty(rec.type == "attributes");
    if (rec.type == "childList") {
      let childBefore = findChild(tile, rec.previousSibling || rec.target.previousSibling, -1);
      let childAfter = findChild(tile, rec.nextSibling || rec.target.nextSibling, 1);
      return {
        from: childBefore ? tile.posAfter(childBefore) : tile.posAtStart,
        to: childAfter ? tile.posBefore(childAfter) : tile.posAtEnd,
        typeOver: false
      };
    } else if (rec.type == "characterData") {
      return { from: tile.posAtStart, to: tile.posAtEnd, typeOver: rec.target.nodeValue == rec.oldValue };
    } else {
      return null;
    }
  }
  setWindow(win) {
    if (win != this.win) {
      this.removeWindowListeners(this.win);
      this.win = win;
      this.addWindowListeners(this.win);
    }
  }
  addWindowListeners(win) {
    win.addEventListener("resize", this.onResize);
    if (this.printQuery) {
      if (this.printQuery.addEventListener)
        this.printQuery.addEventListener("change", this.onPrint);
      else
        this.printQuery.addListener(this.onPrint);
    } else
      win.addEventListener("beforeprint", this.onPrint);
    win.addEventListener("scroll", this.onScroll);
    win.addEventListener("scrollend", this.onScrollEnd);
    win.document.addEventListener("selectionchange", this.onSelectionChange);
  }
  removeWindowListeners(win) {
    win.removeEventListener("scroll", this.onScroll);
    win.removeEventListener("scrollend", this.onScrollEnd);
    win.removeEventListener("resize", this.onResize);
    if (this.printQuery) {
      if (this.printQuery.removeEventListener)
        this.printQuery.removeEventListener("change", this.onPrint);
      else
        this.printQuery.removeListener(this.onPrint);
    } else
      win.removeEventListener("beforeprint", this.onPrint);
    win.document.removeEventListener("selectionchange", this.onSelectionChange);
  }
  update(update) {
    if (this.editContext) {
      this.editContext.update(update);
      if (update.startState.facet(editable) != update.state.facet(editable))
        update.view.contentDOM.editContext = update.state.facet(editable) ? this.editContext.editContext : null;
    }
  }
  destroy() {
    var _a, _b, _c;
    this.stop();
    (_a = this.intersection) === null || _a === undefined || _a.disconnect();
    (_b = this.gapIntersection) === null || _b === undefined || _b.disconnect();
    (_c = this.resizeScroll) === null || _c === undefined || _c.disconnect();
    for (let dom of this.scrollTargets) {
      dom.removeEventListener("scroll", this.onScroll);
      dom.removeEventListener("scrollend", this.onScrollEnd);
    }
    this.removeWindowListeners(this.win);
    clearTimeout(this.parentCheck);
    clearTimeout(this.resizeTimeout);
    this.win.cancelAnimationFrame(this.delayedFlush);
    this.win.cancelAnimationFrame(this.flushingAndroidKey);
    if (this.editContext) {
      this.view.contentDOM.editContext = null;
      this.editContext.destroy();
    }
  }
}
function findChild(tile, dom, dir) {
  while (dom) {
    let curTile = Tile.get(dom);
    if (curTile && curTile.parent == tile)
      return curTile;
    let parent = dom.parentNode;
    dom = parent != tile.dom ? parent : dir > 0 ? dom.nextSibling : dom.previousSibling;
  }
  return null;
}
function buildSelectionRangeFromRange(view, range) {
  let { startContainer: anchorNode, startOffset: anchorOffset } = range;
  let { endContainer: focusNode, endOffset: focusOffset } = range;
  let curAnchor = view.docView.domAtPos(view.state.selection.main.anchor, 1);
  if (isEquivalentPosition(curAnchor.node, curAnchor.offset, focusNode, focusOffset))
    [anchorNode, anchorOffset, focusNode, focusOffset] = [focusNode, focusOffset, anchorNode, anchorOffset];
  return { anchorNode, anchorOffset, focusNode, focusOffset };
}
function safariSelectionRangeHack(view, selection) {
  if (selection.getComposedRanges) {
    let range = selection.getComposedRanges(view.root)[0];
    if (range)
      return buildSelectionRangeFromRange(view, range);
  }
  let found = null;
  function read(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    found = event.getTargetRanges()[0];
  }
  view.contentDOM.addEventListener("beforeinput", read, true);
  view.dom.ownerDocument.execCommand("indent");
  view.contentDOM.removeEventListener("beforeinput", read, true);
  return found ? buildSelectionRangeFromRange(view, found) : null;
}

class EditContextManager {
  constructor(view) {
    this.from = 0;
    this.to = 0;
    this.pendingContextChange = null;
    this.handlers = Object.create(null);
    this.composing = null;
    this.resetRange(view.state);
    let context = this.editContext = new window.EditContext({
      text: view.state.doc.sliceString(this.from, this.to),
      selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, view.state.selection.main.anchor))),
      selectionEnd: this.toContextPos(view.state.selection.main.head)
    });
    this.handlers.textupdate = (e) => {
      let main = view.state.selection.main, { anchor, head } = main;
      let from = this.toEditorPos(e.updateRangeStart), to = this.toEditorPos(e.updateRangeEnd);
      if (view.inputState.composing >= 0 && !this.composing)
        this.composing = { contextBase: e.updateRangeStart, editorBase: from, drifted: false };
      let deletes = to - from > e.text.length;
      if (from == this.from && anchor < this.from)
        from = anchor;
      else if (to == this.to && anchor > this.to)
        to = anchor;
      let diff = findDiff(view.state.sliceDoc(from, to), e.text, (deletes ? main.from : main.to) - from, deletes ? "end" : null);
      if (!diff) {
        let newSel = EditorSelection.single(this.toEditorPos(e.selectionStart), this.toEditorPos(e.selectionEnd));
        if (!sameSelPos(newSel, main))
          view.dispatch({ selection: newSel, userEvent: "select" });
        return;
      }
      let change = {
        from: diff.from + from,
        to: diff.toA + from,
        insert: Text.of(e.text.slice(diff.from, diff.toB).split(`
`))
      };
      if ((browser.mac || browser.android) && change.from == head - 1 && /^\. ?$/.test(e.text) && view.contentDOM.getAttribute("autocorrect") == "off")
        change = { from, to, insert: Text.of([e.text.replace(".", " ")]) };
      this.pendingContextChange = change;
      if (!view.state.readOnly) {
        let newLen = this.to - this.from + (change.to - change.from + change.insert.length);
        applyDOMChangeInner(view, change, EditorSelection.single(this.toEditorPos(e.selectionStart, newLen), this.toEditorPos(e.selectionEnd, newLen)));
      }
      if (this.pendingContextChange) {
        this.revertPending(view.state);
        this.setSelection(view.state);
      }
      if (change.from < change.to && !change.insert.length && view.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(context.text.slice(Math.max(0, e.updateRangeStart - 1), Math.min(context.text.length, e.updateRangeStart + 1))))
        this.handlers.compositionend(e);
    };
    this.handlers.characterboundsupdate = (e) => {
      let rects = [], prev = null;
      for (let i = this.toEditorPos(e.rangeStart), end = this.toEditorPos(e.rangeEnd);i < end; i++) {
        let rect = view.coordsForChar(i);
        prev = rect && new DOMRect(rect.left, rect.top, rect.right - rect.left, rect.bottom - rect.top) || prev || new DOMRect;
        rects.push(prev);
      }
      context.updateCharacterBounds(e.rangeStart, rects);
    };
    this.handlers.textformatupdate = (e) => {
      let deco = [];
      for (let format of e.getTextFormats()) {
        let { underlineStyle: lineStyle, underlineThickness: thickness } = format;
        if (!/none/i.test(lineStyle) && !/none/i.test(thickness)) {
          let from = this.toEditorPos(format.rangeStart), to = this.toEditorPos(format.rangeEnd);
          if (from < to) {
            let style = `text-decoration: underline ${/^[a-z]/.test(lineStyle) ? lineStyle + " " : lineStyle == "Dashed" ? "dashed " : lineStyle == "Squiggle" ? "wavy " : ""}${/thin/i.test(thickness) ? 1 : 2}px`;
            deco.push(Decoration.mark({ attributes: { style } }).range(from, to));
          }
        }
      }
      view.dispatch({ effects: setEditContextFormatting.of(Decoration.set(deco)) });
    };
    this.handlers.compositionstart = () => {
      if (view.inputState.composing < 0) {
        view.inputState.composing = 0;
        view.inputState.compositionFirstChange = true;
      }
    };
    this.handlers.compositionend = () => {
      view.inputState.composing = -1;
      view.inputState.compositionFirstChange = null;
      if (this.composing) {
        let { drifted } = this.composing;
        this.composing = null;
        if (drifted)
          this.reset(view.state);
      }
    };
    for (let event in this.handlers)
      context.addEventListener(event, this.handlers[event]);
    this.measureReq = { read: (view) => {
      let sel = getSelection(view.root);
      if (sel && sel.rangeCount)
        this.editContext.updateSelectionBounds(sel.getRangeAt(0).getBoundingClientRect());
    } };
  }
  applyEdits(update) {
    let off = 0, abort = false, pending = this.pendingContextChange;
    update.changes.iterChanges((fromA, toA, _fromB, _toB, insert) => {
      if (abort)
        return;
      let dLen = insert.length - (toA - fromA);
      if (pending && toA >= pending.to) {
        if (pending.from == fromA && pending.to == toA && pending.insert.eq(insert)) {
          pending = this.pendingContextChange = null;
          off += dLen;
          this.to += dLen;
          return;
        } else {
          pending = null;
          this.revertPending(update.state);
        }
      }
      fromA += off;
      toA += off;
      if (toA <= this.from) {
        this.from += dLen;
        this.to += dLen;
      } else if (fromA < this.to) {
        if (fromA < this.from || toA > this.to || this.to - this.from + insert.length > 30000) {
          abort = true;
          return;
        }
        this.editContext.updateText(this.toContextPos(fromA), this.toContextPos(toA), insert.toString());
        this.to += dLen;
      }
      off += dLen;
    });
    if (pending && !abort)
      this.revertPending(update.state);
    return !abort;
  }
  update(update) {
    let reverted = this.pendingContextChange, startSel = update.startState.selection.main;
    if (this.composing && (this.composing.drifted || !update.changes.touchesRange(startSel.from, startSel.to) && update.transactions.some((tr) => !tr.isUserEvent("input.type") && tr.changes.touchesRange(this.from, this.to)))) {
      this.composing.drifted = true;
      this.composing.editorBase = update.changes.mapPos(this.composing.editorBase);
    } else if (!this.applyEdits(update) || !this.rangeIsValid(update.state)) {
      this.pendingContextChange = null;
      this.reset(update.state);
    } else if (update.docChanged || update.selectionSet || reverted) {
      this.setSelection(update.state);
    }
    if (update.geometryChanged || update.docChanged || update.selectionSet)
      update.view.requestMeasure(this.measureReq);
  }
  resetRange(state) {
    let { head } = state.selection.main;
    this.from = Math.max(0, head - 1e4);
    this.to = Math.min(state.doc.length, head + 1e4);
  }
  reset(state) {
    this.resetRange(state);
    this.editContext.updateText(0, this.editContext.text.length, state.doc.sliceString(this.from, this.to));
    this.setSelection(state);
  }
  revertPending(state) {
    let pending = this.pendingContextChange;
    this.pendingContextChange = null;
    this.editContext.updateText(this.toContextPos(pending.from), this.toContextPos(pending.from + pending.insert.length), state.doc.sliceString(pending.from, pending.to));
  }
  setSelection(state) {
    let { main } = state.selection;
    let start = this.toContextPos(Math.max(this.from, Math.min(this.to, main.anchor)));
    let end = this.toContextPos(main.head);
    if (this.editContext.selectionStart != start || this.editContext.selectionEnd != end)
      this.editContext.updateSelection(start, end);
  }
  rangeIsValid(state) {
    let { head } = state.selection.main;
    return !(this.from > 0 && head - this.from < 500 || this.to < state.doc.length && this.to - head < 500 || this.to - this.from > 1e4 * 3);
  }
  toEditorPos(contextPos, clipLen = this.to - this.from) {
    contextPos = Math.min(contextPos, clipLen);
    let c = this.composing;
    return c && c.drifted ? c.editorBase + (contextPos - c.contextBase) : contextPos + this.from;
  }
  toContextPos(editorPos) {
    let c = this.composing;
    return c && c.drifted ? c.contextBase + (editorPos - c.editorBase) : editorPos - this.from;
  }
  destroy() {
    for (let event in this.handlers)
      this.editContext.removeEventListener(event, this.handlers[event]);
  }
}

class EditorView {
  get state() {
    return this.viewState.state;
  }
  get viewport() {
    return this.viewState.viewport;
  }
  get visibleRanges() {
    return this.viewState.visibleRanges;
  }
  get inView() {
    return this.viewState.inView;
  }
  get composing() {
    return !!this.inputState && this.inputState.composing > 0;
  }
  get compositionStarted() {
    return !!this.inputState && this.inputState.composing >= 0;
  }
  get root() {
    return this._root;
  }
  get win() {
    return this.dom.ownerDocument.defaultView || window;
  }
  constructor(config = {}) {
    var _a;
    this.plugins = [];
    this.pluginMap = new Map;
    this.editorAttrs = {};
    this.contentAttrs = {};
    this.bidiCache = [];
    this.destroyed = false;
    this.updateState = 2;
    this.measureScheduled = -1;
    this.measureRequests = [];
    this.clearAnnouncement = -1;
    this.contentDOM = document.createElement("div");
    this.scrollDOM = document.createElement("div");
    this.scrollDOM.tabIndex = -1;
    this.scrollDOM.className = "cm-scroller";
    this.scrollDOM.appendChild(this.contentDOM);
    this.announceDOM = document.createElement("div");
    this.announceDOM.className = "cm-announced";
    this.announceDOM.setAttribute("aria-live", "polite");
    this.dom = document.createElement("div");
    this.dom.appendChild(this.announceDOM);
    this.dom.appendChild(this.scrollDOM);
    if (config.parent)
      config.parent.appendChild(this.dom);
    let { dispatch } = config;
    this.dispatchTransactions = config.dispatchTransactions || dispatch && ((trs) => trs.forEach((tr) => dispatch(tr, this))) || ((trs) => this.update(trs));
    this.dispatch = this.dispatch.bind(this);
    this._root = config.root || getRoot(config.parent) || document;
    this.viewState = new ViewState(this, config.state || EditorState.create(config));
    if (config.scrollTo && config.scrollTo.is(scrollIntoView))
      this.viewState.scrollTarget = config.scrollTo.value.clip(this.viewState.state);
    this.plugins = this.state.facet(viewPlugin).map((spec) => new PluginInstance(spec));
    for (let plugin of this.plugins)
      plugin.update(this);
    this.observer = new DOMObserver(this);
    this.inputState = new InputState(this);
    this.inputState.ensureHandlers(this.plugins);
    this.docView = new DocView(this);
    this.mountStyles();
    this.updateAttrs();
    this.updateState = 0;
    this.requestMeasure();
    if ((_a = document.fonts) === null || _a === undefined ? undefined : _a.ready)
      document.fonts.ready.then(() => {
        this.viewState.mustMeasureContent = "refresh";
        this.requestMeasure();
      });
  }
  dispatch(...input) {
    let trs = input.length == 1 && input[0] instanceof Transaction ? input : input.length == 1 && Array.isArray(input[0]) ? input[0] : [this.state.update(...input)];
    this.dispatchTransactions(trs, this);
  }
  update(transactions) {
    if (this.updateState != 0)
      throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
    let redrawn = false, attrsChanged = false, update;
    let state = this.state;
    for (let tr of transactions) {
      if (tr.startState != state)
        throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
      state = tr.state;
    }
    if (this.destroyed) {
      this.viewState.state = state;
      return;
    }
    let focus = this.hasFocus, focusFlag = 0, dispatchFocus = null;
    if (transactions.some((tr) => tr.annotation(isFocusChange))) {
      this.inputState.notifiedFocused = focus;
      focusFlag = 1;
    } else if (focus != this.inputState.notifiedFocused) {
      this.inputState.notifiedFocused = focus;
      dispatchFocus = focusChangeTransaction(state, focus);
      if (!dispatchFocus)
        focusFlag = 1;
    }
    let pendingKey = this.observer.delayedAndroidKey, domChange = null;
    if (pendingKey) {
      this.observer.clearDelayedAndroidKey();
      domChange = this.observer.readChange();
    } else if (this.observer.delayedFlush > -1) {
      this.observer.clearDelayedFlush();
      domChange = this.observer.readChange();
    } else {
      this.observer.clear();
    }
    if (domChange && !this.state.doc.eq(state.doc) || !this.state.selection.eq(state.selection))
      domChange = null;
    if (state.facet(EditorState.phrases) != this.state.facet(EditorState.phrases))
      return this.setState(state);
    update = ViewUpdate.create(this, state, transactions);
    update.flags |= focusFlag;
    let scrollTarget = this.viewState.scrollTarget;
    try {
      this.updateState = 2;
      for (let tr of transactions) {
        if (scrollTarget)
          scrollTarget = scrollTarget.map(tr.changes);
        if (tr.scrollIntoView) {
          let { main } = tr.state.selection;
          let { x, y } = this.state.facet(EditorView.cursorScrollMargin);
          scrollTarget = new ScrollTarget(main.empty ? main : EditorSelection.cursor(main.head, main.head > main.anchor ? -1 : 1), "nearest", "nearest", y, x);
        }
        for (let e of tr.effects)
          if (e.is(scrollIntoView))
            scrollTarget = e.value.clip(this.state);
      }
      this.viewState.update(update, scrollTarget);
      this.bidiCache = CachedOrder.update(this.bidiCache, update.changes);
      if (!update.empty) {
        this.updatePlugins(update);
        this.inputState.update(update);
      }
      redrawn = this.docView.update(update);
      if (this.state.facet(styleModule) != this.styleModules)
        this.mountStyles();
      attrsChanged = this.updateAttrs();
      this.showAnnouncements(transactions);
      this.docView.updateSelection(redrawn, transactions.some((tr) => tr.isUserEvent("select.pointer")));
    } finally {
      this.updateState = 0;
    }
    if (update.startState.facet(theme) != update.state.facet(theme))
      this.viewState.setMustMeasure();
    if (redrawn || attrsChanged || scrollTarget || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent)
      this.requestMeasure();
    if (redrawn)
      this.docViewUpdate();
    if (!update.empty)
      for (let listener of this.state.facet(updateListener)) {
        try {
          listener(update);
        } catch (e) {
          logException(this.state, e, "update listener");
        }
      }
    if (dispatchFocus || domChange)
      Promise.resolve().then(() => {
        if (dispatchFocus && this.state == dispatchFocus.startState)
          this.dispatch(dispatchFocus);
        if (domChange) {
          if (!applyDOMChange(this, domChange) && pendingKey.force)
            dispatchKey(this.contentDOM, pendingKey.key, pendingKey.keyCode);
        }
      });
  }
  setState(newState) {
    var _a;
    if (this.updateState != 0)
      throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
    if (this.destroyed) {
      this.viewState.state = newState;
      return;
    }
    this.updateState = 2;
    let hadFocus = this.hasFocus;
    try {
      for (let plugin of this.plugins)
        plugin.destroy(this);
      this.measureRequests = [];
      this.viewState = new ViewState(this, newState);
      this.plugins = newState.facet(viewPlugin).map((spec) => new PluginInstance(spec));
      this.pluginMap.clear();
      for (let plugin of this.plugins)
        plugin.update(this);
      this.docView.destroy();
      this.docView = new DocView(this);
      this.inputState.ensureHandlers(this.plugins);
      (_a = this.inputState.mouseSelection) === null || _a === undefined || _a.destroy();
      this.inputState.draggedContent = null;
      this.mountStyles();
      this.updateAttrs();
      this.bidiCache = [];
    } finally {
      this.updateState = 0;
    }
    if (hadFocus)
      this.focus();
    this.requestMeasure();
  }
  updatePlugins(update) {
    let prevSpecs = update.startState.facet(viewPlugin), specs = update.state.facet(viewPlugin);
    if (prevSpecs != specs) {
      let newPlugins = [];
      for (let spec of specs) {
        let found = prevSpecs.indexOf(spec);
        if (found < 0) {
          newPlugins.push(new PluginInstance(spec));
        } else {
          let plugin = this.plugins[found];
          plugin.mustUpdate = update;
          newPlugins.push(plugin);
        }
      }
      for (let plugin of this.plugins)
        if (plugin.mustUpdate != update)
          plugin.destroy(this);
      this.plugins = newPlugins;
      this.pluginMap.clear();
    } else {
      for (let p of this.plugins)
        p.mustUpdate = update;
    }
    for (let i = 0;i < this.plugins.length; i++)
      this.plugins[i].update(this);
    if (prevSpecs != specs)
      this.inputState.ensureHandlers(this.plugins);
  }
  docViewUpdate() {
    for (let plugin of this.plugins) {
      let val = plugin.value;
      if (val && val.docViewUpdate) {
        try {
          val.docViewUpdate(this);
        } catch (e) {
          logException(this.state, e, "doc view update listener");
        }
      }
    }
  }
  measure(flush = true) {
    if (this.destroyed)
      return;
    if (this.measureScheduled > -1)
      this.win.cancelAnimationFrame(this.measureScheduled);
    if (this.observer.delayedAndroidKey) {
      this.measureScheduled = -1;
      this.requestMeasure();
      return;
    }
    this.measureScheduled = 0;
    if (flush)
      this.observer.forceFlush();
    let updated = null;
    let scroll = this.viewState.scrollParent, scrollOffset = this.viewState.getScrollOffset();
    let { scrollAnchorPos, scrollAnchorHeight, scaleY: scrollScale } = this.viewState;
    if (Math.abs(scrollOffset - this.viewState.scrollOffset) > 1)
      scrollAnchorHeight = -1;
    this.viewState.scrollAnchorHeight = -1;
    try {
      for (let i = 0;; i++) {
        if (scrollAnchorHeight < 0) {
          if (isScrolledToBottom(scroll || this.win)) {
            scrollAnchorPos = -1;
            scrollAnchorHeight = this.viewState.heightMap.height / this.viewState.scaleY;
          } else {
            let block = this.viewState.scrollAnchorAt(scrollOffset);
            scrollAnchorPos = block.from;
            scrollAnchorHeight = block.top;
          }
          scrollScale = this.viewState.scaleY;
        }
        this.updateState = 1;
        let changed = this.viewState.measure();
        if (!changed && !this.measureRequests.length && this.viewState.scrollTarget == null)
          break;
        if (i > 5) {
          console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
          break;
        }
        let measuring = [];
        if (!(changed & 4))
          [this.measureRequests, measuring] = [measuring, this.measureRequests];
        let measured = measuring.map((m) => {
          try {
            return m.read(this);
          } catch (e) {
            logException(this.state, e);
            return BadMeasure;
          }
        });
        let update = ViewUpdate.create(this, this.state, []), redrawn = false;
        update.flags |= changed;
        if (!updated)
          updated = update;
        else
          updated.flags |= changed;
        this.updateState = 2;
        if (!update.empty) {
          this.updatePlugins(update);
          this.inputState.update(update);
          this.updateAttrs();
          redrawn = this.docView.update(update);
          if (redrawn)
            this.docViewUpdate();
        }
        for (let i = 0;i < measuring.length; i++)
          if (measured[i] != BadMeasure) {
            try {
              let m = measuring[i];
              if (m.write)
                m.write(measured[i], this);
            } catch (e) {
              logException(this.state, e);
            }
          }
        if (redrawn)
          this.docView.updateSelection(true);
        if (!update.viewportChanged && this.measureRequests.length == 0) {
          if (this.viewState.editorHeight) {
            if (this.viewState.scrollTarget) {
              this.docView.scrollIntoView(this.viewState.scrollTarget);
              this.viewState.scrollTarget = null;
              scrollAnchorHeight = -1;
              continue;
            } else {
              let newAnchorHeight = scrollAnchorPos < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(scrollAnchorPos).top;
              let diff = newAnchorHeight / this.viewState.scaleY - scrollAnchorHeight / scrollScale;
              if ((diff > 1 || diff < -1) && (scroll == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                scrollOffset = scrollOffset + diff;
                if (browser.ios && this.inputState.lastIOSMomentumScroll > Date.now() - 100) {
                  this.inputState.offsetContentBy(diff, scroll);
                } else {
                  if (!scroll)
                    this.win.scrollBy(0, diff);
                  else if (scrollAnchorPos < 0)
                    scroll.scrollTop = scroll.scrollHeight;
                  else
                    scroll.scrollTop += diff;
                }
                scrollAnchorHeight = -1;
                continue;
              }
            }
          }
          break;
        }
      }
    } finally {
      this.updateState = 0;
      this.measureScheduled = -1;
    }
    if (updated && !updated.empty)
      for (let listener of this.state.facet(updateListener))
        listener(updated);
  }
  get themeClasses() {
    return baseThemeID + " " + (this.state.facet(darkTheme) ? baseDarkID : baseLightID) + " " + this.state.facet(theme);
  }
  updateAttrs() {
    let editorAttrs = attrsFromFacet(this, editorAttributes, {
      class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
    });
    let contentAttrs = {
      spellcheck: "false",
      autocorrect: "off",
      autocapitalize: "off",
      writingsuggestions: "false",
      translate: "no",
      contenteditable: !this.state.facet(editable) ? "false" : "true",
      class: "cm-content",
      style: `${browser.tabSize}: ${this.state.tabSize}`,
      role: "textbox",
      "aria-multiline": "true"
    };
    if (this.state.readOnly)
      contentAttrs["aria-readonly"] = "true";
    attrsFromFacet(this, contentAttributes, contentAttrs);
    let changed = this.observer.ignore(() => {
      let changedContent = updateAttrs(this.contentDOM, this.contentAttrs, contentAttrs);
      let changedEditor = updateAttrs(this.dom, this.editorAttrs, editorAttrs);
      return changedContent || changedEditor;
    });
    this.editorAttrs = editorAttrs;
    this.contentAttrs = contentAttrs;
    return changed;
  }
  showAnnouncements(trs) {
    let first = true;
    for (let tr of trs)
      for (let effect of tr.effects)
        if (effect.is(EditorView.announce)) {
          if (first) {
            this.announceDOM.textContent = "";
            this.win.clearTimeout(this.clearAnnouncement);
            this.clearAnnouncement = this.win.setTimeout(() => {
              this.announceDOM.textContent = " ";
            }, 200);
            first = false;
          }
          let div = this.announceDOM.appendChild(document.createElement("div"));
          div.textContent = effect.value;
        }
  }
  mountStyles() {
    this.styleModules = this.state.facet(styleModule);
    let nonce = this.state.facet(EditorView.cspNonce);
    StyleModule.mount(this.root, this.styleModules.concat(baseTheme$1).reverse(), nonce ? { nonce } : undefined);
  }
  readMeasured() {
    if (this.updateState == 2)
      throw new Error("Reading the editor layout isn't allowed during an update");
    if (this.updateState == 0 && this.measureScheduled > -1)
      this.measure(false);
  }
  requestMeasure(request) {
    if (this.measureScheduled < 0)
      this.measureScheduled = this.win.requestAnimationFrame(() => this.measure());
    if (request) {
      if (this.measureRequests.indexOf(request) > -1)
        return;
      if (request.key != null)
        for (let i = 0;i < this.measureRequests.length; i++) {
          if (this.measureRequests[i].key === request.key) {
            this.measureRequests[i] = request;
            return;
          }
        }
      this.measureRequests.push(request);
    }
  }
  plugin(plugin) {
    let known = this.pluginMap.get(plugin);
    if (known === undefined || known && known.plugin != plugin)
      this.pluginMap.set(plugin, known = this.plugins.find((p) => p.plugin == plugin) || null);
    return known && known.update(this).value;
  }
  get documentTop() {
    return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop;
  }
  get documentPadding() {
    return { top: this.viewState.paddingTop, bottom: this.viewState.paddingBottom };
  }
  get scaleX() {
    return this.viewState.scaleX;
  }
  get scaleY() {
    return this.viewState.scaleY;
  }
  elementAtHeight(height) {
    this.readMeasured();
    return this.viewState.elementAtHeight(height);
  }
  lineBlockAtHeight(height) {
    this.readMeasured();
    return this.viewState.lineBlockAtHeight(height);
  }
  get viewportLineBlocks() {
    return this.viewState.viewportLines;
  }
  lineBlockAt(pos) {
    return this.viewState.lineBlockAt(pos);
  }
  get contentHeight() {
    return this.viewState.contentHeight;
  }
  moveByChar(start, forward, by) {
    return skipAtoms(this, start, moveByChar(this, start, forward, by));
  }
  moveByGroup(start, forward) {
    return skipAtoms(this, start, moveByChar(this, start, forward, (initial) => byGroup(this, start.head, initial)));
  }
  visualLineSide(line, end) {
    return end ? EditorSelection.cursor(line.to, 1) : EditorSelection.cursor(line.from, -1);
  }
  moveToLineBoundary(start, forward, includeWrap = true) {
    return moveToLineBoundary(this, start, forward, includeWrap);
  }
  moveVertically(start, forward, distance) {
    return skipAtoms(this, start, moveVertically(this, start, forward, distance));
  }
  domAtPos(pos, side = 1) {
    return this.docView.domAtPos(pos, side);
  }
  posAtDOM(node, offset = 0) {
    return this.docView.posFromDOM(node, offset);
  }
  posAtCoords(coords, precise = true) {
    this.readMeasured();
    let found = posAtCoords(this, coords, precise);
    return found && found.pos;
  }
  posAndSideAtCoords(coords, precise = true) {
    this.readMeasured();
    return posAtCoords(this, coords, precise);
  }
  coordsAtPos(pos, side = 1) {
    this.readMeasured();
    let line = this.state.doc.lineAt(pos), order = this.bidiSpans(line);
    let span = order[BidiSpan.find(order, pos - line.from, -1, side)];
    if (line.length && (pos == line.from && side < 0 || pos == line.to && side > 0) && span.dir != this.textDirectionAt(line.from)) {
      if (pos == line.to) {
        pos = line.from + span.from;
        side = 1;
      } else {
        pos = line.from + span.to;
        side = -1;
      }
    }
    return this.docView.coordsAt(pos, side, span.dir == Direction.RTL);
  }
  coordsForChar(pos) {
    this.readMeasured();
    return this.docView.coordsForChar(pos);
  }
  get defaultCharacterWidth() {
    return this.viewState.heightOracle.charWidth;
  }
  get defaultLineHeight() {
    return this.viewState.heightOracle.lineHeight;
  }
  get textDirection() {
    return this.viewState.defaultTextDirection;
  }
  textDirectionAt(pos) {
    let perLine = this.state.facet(perLineTextDirection);
    if (!perLine || pos < this.viewport.from || pos > this.viewport.to)
      return this.textDirection;
    this.readMeasured();
    return this.docView.textDirectionAt(pos);
  }
  get lineWrapping() {
    return this.viewState.heightOracle.lineWrapping;
  }
  bidiSpans(line) {
    if (line.length > MaxBidiLine)
      return trivialOrder(line.length);
    let dir = this.textDirectionAt(line.from), isolates;
    for (let entry of this.bidiCache) {
      if (entry.from == line.from && entry.dir == dir && (entry.fresh || isolatesEq(entry.isolates, isolates = getIsolatedRanges(this, line))))
        return entry.order;
    }
    if (!isolates)
      isolates = getIsolatedRanges(this, line);
    let order = computeOrder(line.text, dir, isolates);
    this.bidiCache.push(new CachedOrder(line.from, line.to, dir, isolates, true, order));
    return order;
  }
  get hasFocus() {
    var _a;
    return (this.dom.ownerDocument.hasFocus() || browser.safari && ((_a = this.inputState) === null || _a === undefined ? undefined : _a.lastContextMenu) > Date.now() - 30000) && this.root.activeElement == this.contentDOM;
  }
  focus() {
    this.observer.ignore(() => {
      focusPreventScroll(this.contentDOM);
      this.docView.updateSelection();
    });
  }
  setRoot(root) {
    if (this._root != root) {
      this._root = root;
      this.observer.setWindow((root.nodeType == 9 ? root : root.ownerDocument).defaultView || window);
      this.mountStyles();
    }
  }
  destroy() {
    if (this.root.activeElement == this.contentDOM)
      this.contentDOM.blur();
    for (let plugin of this.plugins)
      plugin.destroy(this);
    this.plugins = [];
    this.inputState.destroy();
    this.docView.destroy();
    this.dom.remove();
    this.observer.destroy();
    this.win.clearTimeout(this.clearAnnouncement);
    if (this.measureScheduled > -1)
      this.win.cancelAnimationFrame(this.measureScheduled);
    this.destroyed = true;
  }
  static scrollIntoView(pos, options = {}) {
    var _a, _b, _c, _d;
    return scrollIntoView.of(new ScrollTarget(typeof pos == "number" ? EditorSelection.cursor(pos) : pos, (_a = options.y) !== null && _a !== undefined ? _a : "nearest", (_b = options.x) !== null && _b !== undefined ? _b : "nearest", (_c = options.yMargin) !== null && _c !== undefined ? _c : 5, (_d = options.xMargin) !== null && _d !== undefined ? _d : 5));
  }
  scrollSnapshot() {
    let { scrollTop, scrollLeft } = this.scrollDOM;
    let ref = this.viewState.scrollAnchorAt(scrollTop);
    return scrollIntoView.of(new ScrollTarget(EditorSelection.cursor(ref.from), "start", "start", ref.top - scrollTop, scrollLeft, true));
  }
  setTabFocusMode(to) {
    if (to == null)
      this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1;
    else if (typeof to == "boolean")
      this.inputState.tabFocusMode = to ? 0 : -1;
    else if (this.inputState.tabFocusMode != 0)
      this.inputState.tabFocusMode = Date.now() + to;
  }
  static domEventHandlers(handlers) {
    return ViewPlugin.define(() => ({}), { eventHandlers: handlers });
  }
  static domEventObservers(observers) {
    return ViewPlugin.define(() => ({}), { eventObservers: observers });
  }
  static theme(spec, options) {
    let prefix = StyleModule.newName();
    let result = [theme.of(prefix), styleModule.of(buildTheme(`.${prefix}`, spec))];
    if (options && options.dark)
      result.push(darkTheme.of(true));
    return result;
  }
  static baseTheme(spec) {
    return Prec.lowest(styleModule.of(buildTheme("." + baseThemeID, spec, lightDarkIDs)));
  }
  static findFromDOM(dom) {
    var _a;
    let content = dom.querySelector(".cm-content");
    let tile = content && Tile.get(content) || Tile.get(dom);
    return ((_a = tile === null || tile === undefined ? undefined : tile.root) === null || _a === undefined ? undefined : _a.view) || null;
  }
}
EditorView.styleModule = styleModule;
EditorView.inputHandler = inputHandler;
EditorView.clipboardInputFilter = clipboardInputFilter;
EditorView.clipboardOutputFilter = clipboardOutputFilter;
EditorView.scrollHandler = scrollHandler;
EditorView.focusChangeEffect = focusChangeEffect;
EditorView.perLineTextDirection = perLineTextDirection;
EditorView.exceptionSink = exceptionSink;
EditorView.updateListener = updateListener;
EditorView.editable = editable;
EditorView.mouseSelectionStyle = mouseSelectionStyle;
EditorView.dragMovesSelection = dragMovesSelection$1;
EditorView.clickAddsSelectionRange = clickAddsSelectionRange;
EditorView.decorations = decorations;
EditorView.blockWrappers = blockWrappers;
EditorView.outerDecorations = outerDecorations;
EditorView.atomicRanges = atomicRanges;
EditorView.bidiIsolatedRanges = bidiIsolatedRanges;
EditorView.cursorScrollMargin = /* @__PURE__ */ Facet.define({
  combine: (inputs) => {
    let x = 5, y = 5;
    for (let i of inputs) {
      if (typeof i == "number")
        x = y = i;
      else
        ({ x, y } = i);
    }
    return { x, y };
  }
});
EditorView.coveredMargins = coveredMargins;
EditorView.scrollMargins = scrollMargins;
EditorView.darkTheme = darkTheme;
EditorView.cspNonce = /* @__PURE__ */ Facet.define({ combine: (values) => values.length ? values[0] : "" });
EditorView.contentAttributes = contentAttributes;
EditorView.editorAttributes = editorAttributes;
EditorView.lineWrapping = /* @__PURE__ */ EditorView.contentAttributes.of({ class: "cm-lineWrapping" });
EditorView.announce = /* @__PURE__ */ StateEffect.define();
var MaxBidiLine = 4096;
var BadMeasure = {};

class CachedOrder {
  constructor(from, to, dir, isolates, fresh, order) {
    this.from = from;
    this.to = to;
    this.dir = dir;
    this.isolates = isolates;
    this.fresh = fresh;
    this.order = order;
  }
  static update(cache, changes) {
    if (changes.empty && !cache.some((c) => c.fresh))
      return cache;
    let result = [], lastDir = cache.length ? cache[cache.length - 1].dir : Direction.LTR;
    for (let i = Math.max(0, cache.length - 10);i < cache.length; i++) {
      let entry = cache[i];
      if (entry.dir == lastDir && !changes.touchesRange(entry.from, entry.to))
        result.push(new CachedOrder(changes.mapPos(entry.from, 1), changes.mapPos(entry.to, -1), entry.dir, entry.isolates, false, entry.order));
    }
    return result;
  }
}
function attrsFromFacet(view, facet, base) {
  for (let sources = view.state.facet(facet), i = sources.length - 1;i >= 0; i--) {
    let source = sources[i], value = typeof source == "function" ? source(view) : source;
    if (value)
      combineAttrs(value, base);
  }
  return base;
}
var currentPlatform = browser.mac ? "mac" : browser.windows ? "win" : browser.linux ? "linux" : "key";
function normalizeKeyName(name, platform) {
  const parts = name.split(/-(?!$)/);
  let result = parts[parts.length - 1];
  if (result == "Space")
    result = " ";
  let alt, ctrl, shift, meta;
  for (let i = 0;i < parts.length - 1; ++i) {
    const mod = parts[i];
    if (/^(cmd|meta|m)$/i.test(mod))
      meta = true;
    else if (/^a(lt)?$/i.test(mod))
      alt = true;
    else if (/^(c|ctrl|control)$/i.test(mod))
      ctrl = true;
    else if (/^s(hift)?$/i.test(mod))
      shift = true;
    else if (/^mod$/i.test(mod)) {
      if (platform == "mac")
        meta = true;
      else
        ctrl = true;
    } else
      throw new Error("Unrecognized modifier name: " + mod);
  }
  if (alt)
    result = "Alt-" + result;
  if (ctrl)
    result = "Ctrl-" + result;
  if (meta)
    result = "Meta-" + result;
  if (shift)
    result = "Shift-" + result;
  return result;
}
function modifiers(name, event, shift) {
  if (event.altKey)
    name = "Alt-" + name;
  if (event.ctrlKey)
    name = "Ctrl-" + name;
  if (event.metaKey)
    name = "Meta-" + name;
  if (shift !== false && event.shiftKey)
    name = "Shift-" + name;
  return name;
}
var handleKeyEvents = /* @__PURE__ */ Prec.default(/* @__PURE__ */ EditorView.domEventHandlers({
  keydown(event, view) {
    return runHandlers(getKeymap(view.state), event, view, "editor");
  }
}));
var keymap = /* @__PURE__ */ Facet.define({ enables: handleKeyEvents });
var Keymaps = /* @__PURE__ */ new WeakMap;
function getKeymap(state) {
  let bindings = state.facet(keymap);
  let map = Keymaps.get(bindings);
  if (!map)
    Keymaps.set(bindings, map = buildKeymap(bindings.reduce((a, b) => a.concat(b), [])));
  return map;
}
function runScopeHandlers(view, event, scope) {
  return runHandlers(getKeymap(view.state), event, view, scope);
}
var storedPrefix = null;
var PrefixTimeout = 4000;
function buildKeymap(bindings, platform = currentPlatform) {
  let bound = Object.create(null);
  let isPrefix = Object.create(null);
  let checkPrefix = (name, is) => {
    let current = isPrefix[name];
    if (current == null)
      isPrefix[name] = is;
    else if (current != is)
      throw new Error("Key binding " + name + " is used both as a regular binding and as a multi-stroke prefix");
  };
  let add = (scope, key, command, preventDefault, stopPropagation) => {
    var _a, _b;
    let scopeObj = bound[scope] || (bound[scope] = Object.create(null));
    let parts = key.split(/ (?!$)/).map((k) => normalizeKeyName(k, platform));
    for (let i = 1;i < parts.length; i++) {
      let prefix = parts.slice(0, i).join(" ");
      checkPrefix(prefix, true);
      if (!scopeObj[prefix])
        scopeObj[prefix] = {
          preventDefault: true,
          stopPropagation: false,
          run: [(view) => {
            let ourObj = storedPrefix = { view, prefix, scope };
            setTimeout(() => {
              if (storedPrefix == ourObj)
                storedPrefix = null;
            }, PrefixTimeout);
            return true;
          }]
        };
    }
    let full = parts.join(" ");
    checkPrefix(full, false);
    let binding = scopeObj[full] || (scopeObj[full] = {
      preventDefault: false,
      stopPropagation: false,
      run: ((_b = (_a = scopeObj._any) === null || _a === undefined ? undefined : _a.run) === null || _b === undefined ? undefined : _b.slice()) || []
    });
    if (command)
      binding.run.push(command);
    if (preventDefault)
      binding.preventDefault = true;
    if (stopPropagation)
      binding.stopPropagation = true;
  };
  for (let b of bindings) {
    let scopes = b.scope ? b.scope.split(" ") : ["editor"];
    if (b.any)
      for (let scope of scopes) {
        let scopeObj = bound[scope] || (bound[scope] = Object.create(null));
        if (!scopeObj._any)
          scopeObj._any = { preventDefault: false, stopPropagation: false, run: [] };
        let { any } = b;
        for (let key in scopeObj)
          scopeObj[key].run.push((view) => any(view, currentKeyEvent));
      }
    let name = b[platform] || b.key;
    if (!name)
      continue;
    for (let scope of scopes) {
      add(scope, name, b.run, b.preventDefault, b.stopPropagation);
      if (b.shift)
        add(scope, "Shift-" + name, b.shift, b.preventDefault, b.stopPropagation);
    }
  }
  return bound;
}
var currentKeyEvent = null;
function runHandlers(map, event, view, scope) {
  currentKeyEvent = event;
  let name = keyName(event);
  let charCode = codePointAt2(name, 0), isChar = codePointSize2(charCode) == name.length && name != " ";
  let prefix = "", handled = false, prevented = false, stopPropagation = false;
  if (storedPrefix && storedPrefix.view == view && storedPrefix.scope == scope) {
    prefix = storedPrefix.prefix + " ";
    if (modifierCodes.indexOf(event.keyCode) < 0) {
      prevented = true;
      storedPrefix = null;
    }
  }
  let ran = new Set;
  let runFor = (binding) => {
    if (binding) {
      for (let cmd of binding.run)
        if (!ran.has(cmd)) {
          ran.add(cmd);
          if (cmd(view)) {
            if (binding.stopPropagation)
              stopPropagation = true;
            return true;
          }
        }
      if (binding.preventDefault) {
        if (binding.stopPropagation)
          stopPropagation = true;
        prevented = true;
      }
    }
    return false;
  };
  let scopeObj = map[scope], baseName, shiftName;
  if (scopeObj) {
    if (runFor(scopeObj[prefix + modifiers(name, event, !isChar)])) {
      handled = true;
    } else if (isChar && (event.altKey || event.metaKey || event.ctrlKey) && !(browser.windows && event.ctrlKey && event.altKey) && !(browser.mac && event.altKey && !(event.ctrlKey || event.metaKey)) && (baseName = base[event.keyCode]) && baseName != name) {
      if (runFor(scopeObj[prefix + modifiers(baseName, event, true)])) {
        handled = true;
      } else if (event.shiftKey && (shiftName = shift[event.keyCode]) != name && shiftName != baseName && runFor(scopeObj[prefix + modifiers(shiftName, event, false)])) {
        handled = true;
      }
    } else if (isChar && event.shiftKey && runFor(scopeObj[prefix + modifiers(name, event, true)])) {
      handled = true;
    }
    if (!handled && runFor(scopeObj._any))
      handled = true;
  }
  if (prevented)
    handled = true;
  if (handled && stopPropagation)
    event.stopPropagation();
  currentKeyEvent = null;
  return handled;
}

class RectangleMarker {
  constructor(className, left, top, width, height) {
    this.className = className;
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
  }
  draw() {
    let elt = document.createElement("div");
    elt.className = this.className;
    this.adjust(elt);
    return elt;
  }
  update(elt, prev) {
    if (prev.className != this.className)
      return false;
    this.adjust(elt);
    return true;
  }
  adjust(elt) {
    elt.style.left = this.left + "px";
    elt.style.top = this.top + "px";
    if (this.width != null)
      elt.style.width = this.width + "px";
    elt.style.height = this.height + "px";
  }
  eq(p) {
    return this.left == p.left && this.top == p.top && this.width == p.width && this.height == p.height && this.className == p.className;
  }
  static forRange(view, className, range) {
    if (range.empty) {
      let pos = view.coordsAtPos(range.head, range.assoc || 1);
      if (!pos)
        return [];
      let base = getBase(view);
      return [new RectangleMarker(className, pos.left - base.left, pos.top - base.top, null, pos.bottom - pos.top)];
    } else {
      return rectanglesForRange(view, className, range);
    }
  }
}
function getBase(view) {
  let rect = view.scrollDOM.getBoundingClientRect();
  let left = view.textDirection == Direction.LTR ? rect.left : rect.right - view.scrollDOM.clientWidth * view.scaleX;
  return { left: left - view.scrollDOM.scrollLeft * view.scaleX, top: rect.top - view.scrollDOM.scrollTop * view.scaleY };
}
function wrappedLine(view, pos, side, inside) {
  let coords = view.coordsAtPos(pos, side * 2);
  if (!coords)
    return inside;
  let editorRect = view.dom.getBoundingClientRect();
  let y = (coords.top + coords.bottom) / 2;
  let left = view.posAtCoords({ x: editorRect.left + 1, y });
  let right = view.posAtCoords({ x: editorRect.right - 1, y });
  if (left == null || right == null)
    return inside;
  return { from: Math.max(inside.from, Math.min(left, right)), to: Math.min(inside.to, Math.max(left, right)) };
}
function rectanglesForRange(view, className, range) {
  if (range.to <= view.viewport.from || range.from >= view.viewport.to)
    return [];
  let from = Math.max(range.from, view.viewport.from), to = Math.min(range.to, view.viewport.to);
  let ltr = view.textDirection == Direction.LTR;
  let content = view.contentDOM, contentRect = content.getBoundingClientRect(), base = getBase(view);
  let lineElt = content.querySelector(".cm-line"), lineStyle = lineElt && window.getComputedStyle(lineElt);
  let leftSide = contentRect.left + (lineStyle ? parseInt(lineStyle.paddingLeft) + Math.min(0, parseInt(lineStyle.textIndent)) : 0);
  let rightSide = contentRect.right - (lineStyle ? parseInt(lineStyle.paddingRight) : 0);
  let startBlock = blockAt(view, from, 1), endBlock = blockAt(view, to, -1);
  let visualStart = startBlock.type == BlockType.Text ? startBlock : null;
  let visualEnd = endBlock.type == BlockType.Text ? endBlock : null;
  if (visualStart && (view.lineWrapping || startBlock.widgetLineBreaks))
    visualStart = wrappedLine(view, from, 1, visualStart);
  if (visualEnd && (view.lineWrapping || endBlock.widgetLineBreaks))
    visualEnd = wrappedLine(view, to, -1, visualEnd);
  if (visualStart && visualEnd && visualStart.from == visualEnd.from && visualStart.to == visualEnd.to) {
    return pieces(drawForLine(range.from, range.to, visualStart));
  } else {
    let top = visualStart ? drawForLine(range.from, null, visualStart) : drawForWidget(startBlock, false);
    let bottom = visualEnd ? drawForLine(null, range.to, visualEnd) : drawForWidget(endBlock, true);
    let between = [];
    if ((visualStart || startBlock).to < (visualEnd || endBlock).from - (visualStart && visualEnd ? 1 : 0) || startBlock.widgetLineBreaks > 1 && top.bottom + view.defaultLineHeight / 2 < bottom.top)
      between.push(piece(leftSide, top.bottom, rightSide, bottom.top));
    else if (top.bottom < bottom.top && view.elementAtHeight((top.bottom + bottom.top) / 2).type == BlockType.Text)
      top.bottom = bottom.top = (top.bottom + bottom.top) / 2;
    return pieces(top).concat(between).concat(pieces(bottom));
  }
  function piece(left, top, right, bottom) {
    return new RectangleMarker(className, left - base.left, top - base.top, Math.max(0, right - left), bottom - top);
  }
  function pieces({ top, bottom, horizontal }) {
    let pieces = [];
    for (let i = 0;i < horizontal.length; i += 2)
      pieces.push(piece(horizontal[i], top, horizontal[i + 1], bottom));
    return pieces;
  }
  function drawForLine(from, to, line) {
    let top = 1e9, bottom = -1e9, horizontal = [];
    function addSpan(from, fromOpen, to, toOpen, dir) {
      let fromCoords = view.coordsAtPos(from, from == line.to ? -2 : 2);
      let toCoords = view.coordsAtPos(to, to == line.from ? 2 : -2);
      if (!fromCoords || !toCoords)
        return;
      top = Math.min(fromCoords.top, toCoords.top, top);
      bottom = Math.max(fromCoords.bottom, toCoords.bottom, bottom);
      if (dir == Direction.LTR)
        horizontal.push(ltr && fromOpen ? leftSide : fromCoords.left, ltr && toOpen ? rightSide : toCoords.right);
      else
        horizontal.push(!ltr && toOpen ? leftSide : toCoords.left, !ltr && fromOpen ? rightSide : fromCoords.right);
    }
    let start = from !== null && from !== undefined ? from : line.from, end = to !== null && to !== undefined ? to : line.to;
    for (let r of view.visibleRanges)
      if (r.to > start && r.from < end) {
        for (let pos = Math.max(r.from, start), endPos = Math.min(r.to, end);; ) {
          let docLine = view.state.doc.lineAt(pos);
          for (let span of view.bidiSpans(docLine)) {
            let spanFrom = span.from + docLine.from, spanTo = span.to + docLine.from;
            if (spanFrom >= endPos)
              break;
            if (spanTo > pos)
              addSpan(Math.max(spanFrom, pos), from == null && spanFrom <= start, Math.min(spanTo, endPos), to == null && spanTo >= end, span.dir);
          }
          pos = docLine.to + 1;
          if (pos >= endPos)
            break;
        }
      }
    if (horizontal.length == 0)
      addSpan(start, from == null, end, to == null, view.textDirection);
    return { top, bottom, horizontal };
  }
  function drawForWidget(block, top) {
    let y = contentRect.top + (top ? block.top : block.bottom);
    return { top: y, bottom: y, horizontal: [] };
  }
}
function sameMarker(a, b) {
  return a.constructor == b.constructor && a.eq(b);
}

class LayerView {
  constructor(view, layer) {
    this.view = view;
    this.layer = layer;
    this.drawn = [];
    this.scaleX = 1;
    this.scaleY = 1;
    this.measureReq = { read: this.measure.bind(this), write: this.draw.bind(this) };
    this.dom = view.scrollDOM.appendChild(document.createElement("div"));
    this.dom.classList.add("cm-layer");
    if (layer.above)
      this.dom.classList.add("cm-layer-above");
    if (layer.class)
      this.dom.classList.add(layer.class);
    this.scale();
    this.dom.setAttribute("aria-hidden", "true");
    this.setOrder(view.state);
    view.requestMeasure(this.measureReq);
    if (layer.mount)
      layer.mount(this.dom, view);
  }
  update(update) {
    if (update.startState.facet(layerOrder) != update.state.facet(layerOrder))
      this.setOrder(update.state);
    if (this.layer.update(update, this.dom) || update.geometryChanged) {
      this.scale();
      update.view.requestMeasure(this.measureReq);
    }
  }
  docViewUpdate(view) {
    if (this.layer.updateOnDocViewUpdate !== false)
      view.requestMeasure(this.measureReq);
  }
  setOrder(state) {
    let pos = 0, order = state.facet(layerOrder);
    while (pos < order.length && order[pos] != this.layer)
      pos++;
    this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - pos);
  }
  measure() {
    return this.layer.markers(this.view);
  }
  scale() {
    let { scaleX, scaleY } = this.view;
    if (scaleX != this.scaleX || scaleY != this.scaleY) {
      this.scaleX = scaleX;
      this.scaleY = scaleY;
      this.dom.style.transform = `scale(${1 / scaleX}, ${1 / scaleY})`;
    }
  }
  draw(markers) {
    if (markers.length != this.drawn.length || markers.some((p, i) => !sameMarker(p, this.drawn[i]))) {
      let old = this.dom.firstChild, oldI = 0;
      for (let marker of markers) {
        if (marker.update && old && marker.constructor && this.drawn[oldI].constructor && marker.update(old, this.drawn[oldI])) {
          old = old.nextSibling;
          oldI++;
        } else {
          this.dom.insertBefore(marker.draw(), old);
        }
      }
      while (old) {
        let next = old.nextSibling;
        old.remove();
        old = next;
      }
      this.drawn = markers;
      if (browser.webkit)
        this.dom.style.display = this.dom.firstChild ? "" : "none";
    }
  }
  destroy() {
    if (this.layer.destroy)
      this.layer.destroy(this.dom, this.view);
    this.dom.remove();
  }
}
var layerOrder = /* @__PURE__ */ Facet.define();
function layer(config) {
  return [
    ViewPlugin.define((v) => new LayerView(v, config)),
    layerOrder.of(config)
  ];
}
var drawMainRange = !browser.ios;
var selectionConfig = /* @__PURE__ */ Facet.define({
  combine(configs) {
    return combineConfig(configs, {
      cursorBlinkRate: 1200,
      drawRangeCursor: true,
      iosSelectionHandles: true
    }, {
      cursorBlinkRate: (a, b) => Math.min(a, b),
      drawRangeCursor: (a, b) => a || b
    });
  }
});
function drawSelection(config = {}) {
  return [
    selectionConfig.of(config),
    cursorLayer,
    selectionLayer,
    hideNativeSelection,
    nativeSelectionHidden.of(true)
  ];
}
function configChanged(update) {
  return update.startState.facet(selectionConfig) != update.state.facet(selectionConfig);
}
var cursorLayer = /* @__PURE__ */ layer({
  above: true,
  markers(view) {
    let { state } = view, conf = state.facet(selectionConfig);
    let cursors = [];
    for (let r of state.selection.ranges) {
      let prim = r == state.selection.main;
      if (r.empty || conf.drawRangeCursor && !(prim && browser.ios && conf.iosSelectionHandles)) {
        let className = prim ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary";
        let cursor = r.empty ? r : EditorSelection.cursor(r.head, r.assoc);
        for (let piece of RectangleMarker.forRange(view, className, cursor))
          cursors.push(piece);
      }
    }
    return cursors;
  },
  update(update, dom) {
    if (update.transactions.some((tr) => tr.selection))
      dom.style.animationName = dom.style.animationName == "cm-blink" ? "cm-blink2" : "cm-blink";
    let confChange = configChanged(update);
    if (confChange)
      setBlinkRate(update.state, dom);
    return update.docChanged || update.selectionSet || confChange;
  },
  mount(dom, view) {
    setBlinkRate(view.state, dom);
  },
  class: "cm-cursorLayer"
});
function setBlinkRate(state, dom) {
  dom.style.animationDuration = state.facet(selectionConfig).cursorBlinkRate + "ms";
}
var selectionLayer = /* @__PURE__ */ layer({
  above: false,
  markers(view) {
    let markers = [], { main, ranges } = view.state.selection;
    for (let r of ranges)
      if (!r.empty && (drawMainRange || r != main)) {
        for (let marker of RectangleMarker.forRange(view, "cm-selectionBackground", r))
          markers.push(marker);
      }
    if (browser.ios && !main.empty && view.state.facet(selectionConfig).iosSelectionHandles) {
      for (let piece of RectangleMarker.forRange(view, "cm-selectionHandle cm-selectionHandle-start", EditorSelection.cursor(main.from, 1)))
        markers.push(piece);
      for (let piece of RectangleMarker.forRange(view, "cm-selectionHandle cm-selectionHandle-end", EditorSelection.cursor(main.to, 1)))
        markers.push(piece);
    }
    return markers;
  },
  update(update, dom) {
    return update.docChanged || update.selectionSet || update.viewportChanged || configChanged(update);
  },
  class: "cm-selectionLayer"
});
var selectionBg = browser.gecko && browser.gecko_version == 153 ? "#ffffff01" : "transparent";
var hideNativeSelection = /* @__PURE__ */ Prec.highest(/* @__PURE__ */ EditorView.theme({
  ".cm-line": {
    ...drawMainRange ? {
      "& ::selection, &::selection": { backgroundColor: `${selectionBg} !important` }
    } : {},
    caretColor: "transparent !important"
  },
  ".cm-content": {
    caretColor: "transparent !important",
    "& :focus": {
      caretColor: "initial !important",
      ...drawMainRange ? {
        "&::selection, & ::selection": {
          backgroundColor: "Highlight !important"
        }
      } : {}
    }
  }
}));
var UnicodeRegexpSupport = /x/.unicode != null ? "gu" : "g";
function highlightActiveLine() {
  return activeLineHighlighter;
}
var lineDeco = /* @__PURE__ */ Decoration.line({ class: "cm-activeLine" });
var activeLineHighlighter = /* @__PURE__ */ ViewPlugin.fromClass(class {
  constructor(view) {
    this.decorations = this.getDeco(view);
  }
  update(update) {
    if (update.docChanged || update.selectionSet)
      this.decorations = this.getDeco(update.view);
  }
  getDeco(view) {
    let lastLineStart = -1, deco = [];
    for (let r of view.state.selection.ranges) {
      let line = view.lineBlockAt(r.head);
      if (line.from > lastLineStart) {
        deco.push(lineDeco.range(line.from));
        lastLineStart = line.from;
      }
    }
    return Decoration.set(deco);
  }
}, {
  decorations: (v) => v.decorations
});
var Outside = "-10000px";

class TooltipViewManager {
  constructor(view, facet, createTooltipView, removeTooltipView) {
    this.facet = facet;
    this.createTooltipView = createTooltipView;
    this.removeTooltipView = removeTooltipView;
    this.input = view.state.facet(facet);
    this.tooltips = this.input.filter((t) => t);
    let prev = null;
    this.tooltipViews = this.tooltips.map((t) => prev = createTooltipView(t, prev));
  }
  update(update, above) {
    var _a;
    let input = update.state.facet(this.facet);
    let tooltips = input.filter((x) => x);
    if (input === this.input) {
      for (let t of this.tooltipViews)
        if (t.update)
          t.update(update);
      return false;
    }
    let tooltipViews = [], newAbove = above ? [] : null;
    for (let i = 0;i < tooltips.length; i++) {
      let tip = tooltips[i], known = -1;
      if (!tip)
        continue;
      for (let i = 0;i < this.tooltips.length; i++) {
        let other = this.tooltips[i];
        if (other && other.create == tip.create)
          known = i;
      }
      if (known < 0) {
        tooltipViews[i] = this.createTooltipView(tip, i ? tooltipViews[i - 1] : null);
        if (newAbove)
          newAbove[i] = !!tip.above;
      } else {
        let tooltipView = tooltipViews[i] = this.tooltipViews[known];
        if (newAbove)
          newAbove[i] = above[known];
        if (tooltipView.update)
          tooltipView.update(update);
      }
    }
    for (let t of this.tooltipViews)
      if (tooltipViews.indexOf(t) < 0) {
        this.removeTooltipView(t);
        (_a = t.destroy) === null || _a === undefined || _a.call(t);
      }
    if (above) {
      newAbove.forEach((val, i) => above[i] = val);
      above.length = newAbove.length;
    }
    this.input = input;
    this.tooltips = tooltips;
    this.tooltipViews = tooltipViews;
    return true;
  }
}
function fixedRange(view) {
  let docElt = view.dom.ownerDocument.documentElement, width = docElt.clientWidth;
  let style = getComputedStyle(docElt);
  if (!/stable/.test(style.scrollbarGutter || ""))
    return { left: 0, right: width };
  let rect = docElt.getBoundingClientRect(), scrollX = view.win.scrollX;
  return {
    left: Math.max(0, rect.left + scrollX - parseFloat(style.marginLeft)),
    right: Math.min(width, rect.right + scrollX + parseFloat(style.marginRight))
  };
}
function windowSpace(view) {
  let { left, right } = fixedRange(view);
  return { top: 0, left, right, bottom: view.dom.ownerDocument.documentElement.clientHeight };
}
var tooltipConfig = /* @__PURE__ */ Facet.define({
  combine: (values) => {
    var _a, _b, _c;
    return {
      position: browser.ios ? "absolute" : ((_a = values.find((conf) => conf.position)) === null || _a === undefined ? undefined : _a.position) || "fixed",
      parent: ((_b = values.find((conf) => conf.parent)) === null || _b === undefined ? undefined : _b.parent) || null,
      tooltipSpace: ((_c = values.find((conf) => conf.tooltipSpace)) === null || _c === undefined ? undefined : _c.tooltipSpace) || windowSpace
    };
  }
});
var knownHeight = /* @__PURE__ */ new WeakMap;
var tooltipPlugin = /* @__PURE__ */ ViewPlugin.fromClass(class {
  constructor(view) {
    this.view = view;
    this.above = [];
    this.inView = true;
    this.madeAbsolute = false;
    this.lastTransaction = 0;
    this.measureTimeout = -1;
    let config = view.state.facet(tooltipConfig);
    this.position = config.position;
    this.parent = config.parent;
    this.classes = view.themeClasses;
    this.createContainer();
    this.measureReq = { read: this.readMeasure.bind(this), write: this.writeMeasure.bind(this), key: this };
    this.resizeObserver = typeof ResizeObserver == "function" ? new ResizeObserver(() => this.measureSoon()) : null;
    this.manager = new TooltipViewManager(view, showTooltip, (t, p) => this.createTooltip(t, p), (t) => {
      if (this.resizeObserver)
        this.resizeObserver.unobserve(t.dom);
      t.dom.remove();
    });
    this.above = this.manager.tooltips.map((t) => !!t.above);
    this.intersectionObserver = typeof IntersectionObserver == "function" ? new IntersectionObserver((entries) => {
      if (Date.now() > this.lastTransaction - 50 && entries.length > 0 && entries[entries.length - 1].intersectionRatio < 1)
        this.measureSoon();
    }, { threshold: [1] }) : null;
    this.observeIntersection();
    view.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this));
    this.maybeMeasure();
  }
  createContainer() {
    if (this.parent) {
      this.container = document.createElement("div");
      this.container.style.position = "relative";
      this.container.className = this.view.themeClasses;
      this.parent.appendChild(this.container);
    } else {
      this.container = this.view.dom;
    }
  }
  observeIntersection() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      for (let tooltip of this.manager.tooltipViews)
        this.intersectionObserver.observe(tooltip.dom);
    }
  }
  measureSoon() {
    if (this.measureTimeout < 0)
      this.measureTimeout = setTimeout(() => {
        this.measureTimeout = -1;
        this.maybeMeasure();
      }, 50);
  }
  update(update) {
    if (update.transactions.length)
      this.lastTransaction = Date.now();
    let updated = this.manager.update(update, this.above);
    if (updated)
      this.observeIntersection();
    let shouldMeasure = updated || update.geometryChanged;
    let newConfig = update.state.facet(tooltipConfig);
    if (newConfig.position != this.position && !this.madeAbsolute) {
      this.position = newConfig.position;
      for (let t of this.manager.tooltipViews)
        t.dom.style.position = this.position;
      shouldMeasure = true;
    }
    if (newConfig.parent != this.parent) {
      if (this.parent)
        this.container.remove();
      this.parent = newConfig.parent;
      this.createContainer();
      for (let t of this.manager.tooltipViews)
        this.container.appendChild(t.dom);
      shouldMeasure = true;
    } else if (this.parent && this.view.themeClasses != this.classes) {
      this.classes = this.container.className = this.view.themeClasses;
    }
    if (shouldMeasure)
      this.maybeMeasure();
  }
  createTooltip(tooltip, prev) {
    let tooltipView = tooltip.create(this.view);
    let before = prev ? prev.dom : null;
    tooltipView.dom.classList.add("cm-tooltip");
    if (tooltip.arrow && !tooltipView.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
      let arrow = document.createElement("div");
      arrow.className = "cm-tooltip-arrow";
      tooltipView.dom.appendChild(arrow);
    }
    tooltipView.dom.style.position = this.position;
    tooltipView.dom.style.top = Outside;
    tooltipView.dom.style.left = "0px";
    this.container.insertBefore(tooltipView.dom, before);
    if (tooltipView.mount)
      tooltipView.mount(this.view);
    if (this.resizeObserver)
      this.resizeObserver.observe(tooltipView.dom);
    return tooltipView;
  }
  destroy() {
    var _a, _b, _c;
    this.view.win.removeEventListener("resize", this.measureSoon);
    for (let tooltipView of this.manager.tooltipViews) {
      tooltipView.dom.remove();
      (_a = tooltipView.destroy) === null || _a === undefined || _a.call(tooltipView);
    }
    if (this.parent)
      this.container.remove();
    (_b = this.resizeObserver) === null || _b === undefined || _b.disconnect();
    (_c = this.intersectionObserver) === null || _c === undefined || _c.disconnect();
    clearTimeout(this.measureTimeout);
  }
  readMeasure() {
    let scaleX = 1, scaleY = 1, makeAbsolute = false, fixedLeft = 0;
    if (this.position == "fixed" && this.manager.tooltipViews.length) {
      let { dom } = this.manager.tooltipViews[0];
      if (browser.safari) {
        if (dom.style.top == Outside && dom.style.left == "0px") {
          let rect = dom.getBoundingClientRect();
          makeAbsolute = Math.abs(rect.top + 1e4) > 1 || Math.abs(rect.left) > 1;
        }
      } else {
        makeAbsolute = !!dom.offsetParent && dom.offsetParent != this.container.ownerDocument.body;
      }
    }
    if (makeAbsolute || this.position == "absolute") {
      if (this.parent) {
        let rect = this.parent.getBoundingClientRect();
        if (rect.width && rect.height) {
          scaleX = rect.width / this.parent.offsetWidth;
          scaleY = rect.height / this.parent.offsetHeight;
        }
      } else {
        ({ scaleX, scaleY } = this.view.viewState);
      }
    } else {
      fixedLeft = fixedRange(this.view).left;
    }
    return {
      visible: clipMargins(this.view.scrollDOM.getBoundingClientRect(), getCoveredMargins(this.view)),
      parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
      pos: this.manager.tooltips.map((t, i) => {
        let tv = this.manager.tooltipViews[i];
        return tv.getCoords ? tv.getCoords(t.pos) : this.view.coordsAtPos(t.pos);
      }),
      size: this.manager.tooltipViews.map(({ dom }) => dom.getBoundingClientRect()),
      space: this.view.state.facet(tooltipConfig).tooltipSpace(this.view),
      scaleX,
      scaleY,
      makeAbsolute,
      fixedLeft
    };
  }
  writeMeasure(measured) {
    var _a;
    if (measured.makeAbsolute) {
      this.madeAbsolute = true;
      this.position = "absolute";
      for (let t of this.manager.tooltipViews)
        t.dom.style.position = "absolute";
    }
    let { visible, space, scaleX, scaleY } = measured;
    let others = [];
    for (let i = 0;i < this.manager.tooltips.length; i++) {
      let tooltip = this.manager.tooltips[i], tView = this.manager.tooltipViews[i], { dom } = tView;
      let pos = measured.pos[i], size = measured.size[i];
      if (!pos || tooltip.clip !== false && (pos.bottom <= Math.max(visible.top, space.top) || pos.top >= Math.min(visible.bottom, space.bottom) || pos.right < Math.max(visible.left, space.left) - 0.1 || pos.left > Math.min(visible.right, space.right) + 0.1)) {
        dom.style.top = Outside;
        continue;
      }
      let arrow = tooltip.arrow ? tView.dom.querySelector(".cm-tooltip-arrow") : null;
      let arrowHeight = arrow ? 7 : 0;
      let width = size.right - size.left, height = (_a = knownHeight.get(tView)) !== null && _a !== undefined ? _a : size.bottom - size.top;
      let offset = tView.offset || noOffset, ltr = this.view.textDirection == Direction.LTR;
      let left = size.width > space.right - space.left ? ltr ? space.left : space.right - size.width : ltr ? Math.max(space.left, Math.min(pos.left - (arrow ? 14 : 0) + offset.x, space.right - width)) : Math.min(Math.max(space.left, pos.left - width + (arrow ? 14 : 0) - offset.x), space.right - width);
      let above = this.above[i];
      if (!tooltip.strictSide && (above ? pos.top - height - arrowHeight - offset.y < space.top : pos.bottom + height + arrowHeight + offset.y > space.bottom) && above == space.bottom - pos.bottom > pos.top - space.top)
        above = this.above[i] = !above;
      let spaceVert = (above ? pos.top - space.top : space.bottom - pos.bottom) - arrowHeight;
      if (spaceVert < height && tView.resize !== false) {
        if (spaceVert < this.view.defaultLineHeight) {
          dom.style.top = Outside;
          continue;
        }
        knownHeight.set(tView, height);
        dom.style.height = (height = spaceVert) / scaleY + "px";
      } else if (dom.style.height) {
        dom.style.height = "";
      }
      let top = above ? pos.top - height - arrowHeight - offset.y : pos.bottom + arrowHeight + offset.y;
      let right = left + width;
      if (tView.overlap !== true) {
        for (let r of others)
          if (r.left < right && r.right > left && r.top < top + height && r.bottom > top)
            top = above ? r.top - height - 2 - arrowHeight : r.bottom + arrowHeight + 2;
      }
      if (this.position == "absolute") {
        dom.style.top = (top - measured.parent.top) / scaleY + "px";
        setLeftStyle(dom, (left - measured.parent.left) / scaleX);
      } else {
        dom.style.top = top / scaleY + "px";
        setLeftStyle(dom, (left - measured.fixedLeft) / scaleX);
      }
      if (arrow) {
        let arrowLeft = pos.left + (ltr ? offset.x : -offset.x) - (left + 14 - 7);
        arrow.style.left = arrowLeft / scaleX + "px";
      }
      if (tView.overlap !== true)
        others.push({ left, top, right, bottom: top + height });
      dom.classList.toggle("cm-tooltip-above", above);
      dom.classList.toggle("cm-tooltip-below", !above);
      if (tView.positioned)
        tView.positioned(measured.space);
    }
  }
  maybeMeasure() {
    if (this.manager.tooltips.length) {
      if (this.view.inView)
        this.view.requestMeasure(this.measureReq);
      if (this.inView != this.view.inView) {
        this.inView = this.view.inView;
        if (!this.inView)
          for (let tv of this.manager.tooltipViews)
            tv.dom.style.top = Outside;
      }
    }
  }
}, {
  eventObservers: {
    scroll() {
      this.maybeMeasure();
    }
  }
});
function setLeftStyle(elt, value) {
  let current = parseInt(elt.style.left, 10);
  if (isNaN(current) || Math.abs(value - current) > 1)
    elt.style.left = value + "px";
}
var baseTheme = /* @__PURE__ */ EditorView.baseTheme({
  ".cm-tooltip": {
    zIndex: 500,
    boxSizing: "border-box"
  },
  "&light .cm-tooltip": {
    border: "1px solid #bbb",
    backgroundColor: "#f5f5f5"
  },
  "&light .cm-tooltip-section:not(:first-child)": {
    borderTop: "1px solid #bbb"
  },
  "&dark .cm-tooltip": {
    backgroundColor: "#333338",
    color: "white"
  },
  ".cm-tooltip-arrow": {
    height: `${7}px`,
    width: `${7 * 2}px`,
    position: "absolute",
    zIndex: -1,
    overflow: "hidden",
    "&:before, &:after": {
      content: "''",
      position: "absolute",
      width: 0,
      height: 0,
      borderLeft: `${7}px solid transparent`,
      borderRight: `${7}px solid transparent`
    },
    ".cm-tooltip-above &": {
      bottom: `-${7}px`,
      "&:before": {
        borderTop: `${7}px solid #bbb`
      },
      "&:after": {
        borderTop: `${7}px solid #f5f5f5`,
        bottom: "1px"
      }
    },
    ".cm-tooltip-below &": {
      top: `-${7}px`,
      "&:before": {
        borderBottom: `${7}px solid #bbb`
      },
      "&:after": {
        borderBottom: `${7}px solid #f5f5f5`,
        top: "1px"
      }
    }
  },
  "&dark .cm-tooltip .cm-tooltip-arrow": {
    "&:before": {
      borderTopColor: "#333338",
      borderBottomColor: "#333338"
    },
    "&:after": {
      borderTopColor: "transparent",
      borderBottomColor: "transparent"
    }
  }
});
var noOffset = { x: 0, y: 0 };
var showTooltip = /* @__PURE__ */ Facet.define({
  enables: [tooltipPlugin, baseTheme]
});
var showHoverTooltip = /* @__PURE__ */ Facet.define({
  combine: (inputs) => inputs.reduce((a, i) => a.concat(i), [])
});

class HoverTooltipHost {
  static create(view) {
    return new HoverTooltipHost(view);
  }
  constructor(view) {
    this.view = view;
    this.mounted = false;
    this.dom = document.createElement("div");
    this.dom.classList.add("cm-tooltip-hover");
    this.manager = new TooltipViewManager(view, showHoverTooltip, (t, p) => this.createHostedView(t, p), (t) => t.dom.remove());
  }
  createHostedView(tooltip, prev) {
    let hostedView = tooltip.create(this.view);
    hostedView.dom.classList.add("cm-tooltip-section");
    this.dom.insertBefore(hostedView.dom, prev ? prev.dom.nextSibling : this.dom.firstChild);
    if (this.mounted && hostedView.mount)
      hostedView.mount(this.view);
    return hostedView;
  }
  mount(view) {
    for (let hostedView of this.manager.tooltipViews) {
      if (hostedView.mount)
        hostedView.mount(view);
    }
    this.mounted = true;
  }
  positioned(space) {
    for (let hostedView of this.manager.tooltipViews) {
      if (hostedView.positioned)
        hostedView.positioned(space);
    }
  }
  update(update) {
    this.manager.update(update);
  }
  destroy() {
    var _a;
    for (let t of this.manager.tooltipViews)
      (_a = t.destroy) === null || _a === undefined || _a.call(t);
  }
  passProp(name) {
    let value = undefined;
    for (let view of this.manager.tooltipViews) {
      let given = view[name];
      if (given !== undefined) {
        if (value === undefined)
          value = given;
        else if (value !== given)
          return;
      }
    }
    return value;
  }
  get offset() {
    return this.passProp("offset");
  }
  get getCoords() {
    return this.passProp("getCoords");
  }
  get overlap() {
    return this.passProp("overlap");
  }
  get resize() {
    return this.passProp("resize");
  }
}
var showHoverTooltipHost = /* @__PURE__ */ showTooltip.compute([showHoverTooltip], (state) => {
  let tooltips = state.facet(showHoverTooltip);
  if (tooltips.length === 0)
    return null;
  return {
    pos: Math.min(...tooltips.map((t) => t.pos)),
    end: Math.max(...tooltips.map((t) => {
      var _a;
      return (_a = t.end) !== null && _a !== undefined ? _a : t.pos;
    })),
    create: HoverTooltipHost.create,
    above: tooltips[0].above,
    arrow: tooltips.some((t) => t.arrow)
  };
});
var hoverPlugin = /* @__PURE__ */ Facet.define();

class HoverPlugin {
  constructor(view, source, field, locked, setHover, hoverTime) {
    this.view = view;
    this.source = source;
    this.field = field;
    this.locked = locked;
    this.setHover = setHover;
    this.hoverTime = hoverTime;
    this.hoverTimeout = -1;
    this.restartTimeout = -1;
    this.pending = null;
    this.lastMove = { x: 0, y: 0, target: view.dom, time: 0 };
    this.checkHover = this.checkHover.bind(this);
    view.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this));
    view.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this));
  }
  update(update) {
    if (this.pending) {
      this.pending = null;
      clearTimeout(this.restartTimeout);
      this.restartTimeout = setTimeout(() => this.startHover(), 20);
    }
  }
  get active() {
    return this.view.state.field(this.field);
  }
  checkHover() {
    this.hoverTimeout = -1;
    if (this.active.length)
      return;
    let hovered = Date.now() - this.lastMove.time;
    if (hovered < this.hoverTime)
      this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - hovered);
    else
      this.startHover();
  }
  startHover() {
    clearTimeout(this.restartTimeout);
    let { view, lastMove } = this;
    let tile = view.docView.tile.nearest(lastMove.target);
    if (!tile)
      return;
    let pos, side = 1;
    if (tile.isWidget()) {
      pos = tile.posAtStart;
    } else {
      pos = view.posAtCoords(lastMove);
      if (pos == null)
        return;
      let posCoords = view.coordsAtPos(pos);
      if (!posCoords || lastMove.y < posCoords.top || lastMove.y > posCoords.bottom)
        return;
      let bidi = view.bidiSpans(view.state.doc.lineAt(pos)).find((s) => s.from <= pos && s.to >= pos);
      let rtl = bidi && bidi.dir == Direction.RTL ? -1 : 1;
      side = lastMove.x < posCoords.left ? -rtl : rtl;
      let charRect = side < 0 ? pos ? view.coordsForChar(pos - 1) : null : pos < view.state.doc.length ? view.coordsForChar(pos) : null;
      let width = Math.max(charRect ? charRect.right - charRect.left : 0, view.defaultCharacterWidth);
      if (lastMove.x < posCoords.left - width || lastMove.x > posCoords.right + width)
        return;
    }
    this.activateHover(view, pos, side);
  }
  activateHover(view, pos, side, locked) {
    let open = this.source(view, pos, side);
    let done = (value) => {
      if (value && !(Array.isArray(value) && !value.length)) {
        let tooltips = Array.isArray(value) ? value : [value];
        if (locked)
          this.locked.set(tooltips, locked);
        view.dispatch({ effects: this.setHover.of(tooltips) });
      }
    };
    if (open && "then" in open) {
      let pending = this.pending = { pos };
      open.then((result) => {
        if (this.pending == pending) {
          this.pending = null;
          done(result);
        }
      }, (e) => logException(view.state, e, "hover tooltip"));
    } else {
      done(open);
    }
  }
  get tooltip() {
    let plugin = this.view.plugin(tooltipPlugin);
    let index = plugin ? plugin.manager.tooltips.findIndex((t) => t.create == HoverTooltipHost.create) : -1;
    return index > -1 ? plugin.manager.tooltipViews[index] : null;
  }
  mousemove(event) {
    var _a, _b;
    this.lastMove = { x: event.clientX, y: event.clientY, target: event.target, time: Date.now() };
    if (this.hoverTimeout < 0)
      this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime);
    let { active, tooltip } = this;
    if (active.length && !this.locked.has(active) && tooltip && !isInTooltip(tooltip.dom, event) || this.pending) {
      let { pos } = active[0] || this.pending, end = (_b = (_a = active[0]) === null || _a === undefined ? undefined : _a.end) !== null && _b !== undefined ? _b : pos;
      if (pos == end ? this.view.posAtCoords(this.lastMove) != pos : !isOverRange(this.view, pos, end, event.clientX, event.clientY)) {
        this.view.dispatch({ effects: this.setHover.of([]) });
        this.pending = null;
      }
    }
  }
  mouseleave(event) {
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = -1;
    let { active } = this;
    if (active.length && !this.locked.has(active)) {
      let { tooltip } = this;
      let inTooltip = tooltip && tooltip.dom.contains(event.relatedTarget);
      if (!inTooltip)
        this.view.dispatch({ effects: this.setHover.of([]) });
      else
        this.watchTooltipLeave(tooltip.dom);
    }
  }
  watchTooltipLeave(tooltip) {
    let watch = (event) => {
      tooltip.removeEventListener("mouseleave", watch);
      let { active } = this;
      if (active.length && !this.locked.has(active) && !this.view.dom.contains(event.relatedTarget))
        this.view.dispatch({ effects: this.setHover.of([]) });
    };
    tooltip.addEventListener("mouseleave", watch);
  }
  destroy() {
    clearTimeout(this.hoverTimeout);
    clearTimeout(this.restartTimeout);
    this.view.dom.removeEventListener("mouseleave", this.mouseleave);
    this.view.dom.removeEventListener("mousemove", this.mousemove);
  }
}
var tooltipMargin = 4;
function isInTooltip(tooltip, event) {
  let { left, right, top, bottom } = tooltip.getBoundingClientRect(), arrow;
  if (arrow = tooltip.querySelector(".cm-tooltip-arrow")) {
    let arrowRect = arrow.getBoundingClientRect();
    top = Math.min(arrowRect.top, top);
    bottom = Math.max(arrowRect.bottom, bottom);
  }
  return event.clientX >= left - tooltipMargin && event.clientX <= right + tooltipMargin && event.clientY >= top - tooltipMargin && event.clientY <= bottom + tooltipMargin;
}
function isOverRange(view, from, to, x, y, margin) {
  let rect = view.scrollDOM.getBoundingClientRect();
  let docBottom = view.documentTop + view.documentPadding.top + view.contentHeight;
  if (rect.left > x || rect.right < x || rect.top > y || Math.min(rect.bottom, docBottom) < y)
    return false;
  let pos = view.posAtCoords({ x, y }, false);
  return pos >= from && pos <= to;
}
function hoverTooltip(source, options = {}) {
  let setHover = StateEffect.define();
  let locked = new WeakMap;
  let hoverState = StateField.define({
    create() {
      return [];
    },
    update(value, tr) {
      let lock = locked.get(value);
      if (value.length) {
        if (options.hideOnChange && (tr.docChanged || tr.selection))
          value = [];
        else if (lock && lock(tr))
          value = [];
        else if (options.hideOn)
          value = value.filter((v) => !options.hideOn(tr, v));
      }
      if (tr.docChanged && value.length) {
        let mapped = [];
        for (let tooltip of value) {
          let newPos = tr.changes.mapPos(tooltip.pos, -1, MapMode.TrackDel);
          if (newPos != null) {
            let copy = Object.assign(Object.create(null), tooltip);
            copy.pos = newPos;
            if (copy.end != null)
              copy.end = tr.changes.mapPos(copy.end);
            mapped.push(copy);
          }
        }
        value = mapped;
      }
      for (let effect of tr.effects) {
        if (effect.is(setHover)) {
          value = effect.value;
          lock = undefined;
        }
        if (effect.is(closeHoverTooltipEffect) && !effect.value || effect.value == hoverState)
          value = [];
      }
      if (value.length && lock)
        locked.set(value, lock);
      return value;
    },
    provide: (f) => showHoverTooltip.from(f)
  });
  const plugin = ViewPlugin.define((view) => new HoverPlugin(view, source, hoverState, locked, setHover, options.hoverTime || 300));
  return {
    active: hoverState,
    extension: [
      hoverState,
      plugin,
      hoverPlugin.of(plugin),
      showHoverTooltipHost
    ]
  };
}
var closeHoverTooltipEffect = /* @__PURE__ */ StateEffect.define();
var panelConfig = /* @__PURE__ */ Facet.define({
  combine(configs) {
    let topContainer, bottomContainer;
    for (let c of configs) {
      topContainer = topContainer || c.topContainer;
      bottomContainer = bottomContainer || c.bottomContainer;
    }
    return { topContainer, bottomContainer };
  }
});
function getPanel(view, panel) {
  let plugin = view.plugin(panelPlugin);
  let index = plugin ? plugin.specs.indexOf(panel) : -1;
  return index > -1 ? plugin.panels[index] : null;
}
var panelPlugin = /* @__PURE__ */ ViewPlugin.fromClass(class {
  constructor(view) {
    this.input = view.state.facet(showPanel);
    this.specs = this.input.filter((s) => s);
    this.panels = this.specs.map((spec) => spec(view));
    let conf = view.state.facet(panelConfig);
    this.top = new PanelGroup(view, true, conf.topContainer);
    this.bottom = new PanelGroup(view, false, conf.bottomContainer);
    this.top.sync(this.panels.filter((p) => p.top));
    this.bottom.sync(this.panels.filter((p) => !p.top));
    for (let p of this.panels) {
      p.dom.classList.add("cm-panel");
      if (p.mount)
        p.mount();
    }
  }
  update(update) {
    let conf = update.state.facet(panelConfig);
    if (this.top.container != conf.topContainer) {
      this.top.sync([]);
      this.top = new PanelGroup(update.view, true, conf.topContainer);
    }
    if (this.bottom.container != conf.bottomContainer) {
      this.bottom.sync([]);
      this.bottom = new PanelGroup(update.view, false, conf.bottomContainer);
    }
    this.top.syncClasses();
    this.bottom.syncClasses();
    let input = update.state.facet(showPanel);
    if (input != this.input) {
      let specs = input.filter((x) => x);
      let panels = [], top = [], bottom = [], mount = [];
      for (let spec of specs) {
        let known = this.specs.indexOf(spec), panel;
        if (known < 0) {
          panel = spec(update.view);
          mount.push(panel);
        } else {
          panel = this.panels[known];
          if (panel.update)
            panel.update(update);
        }
        panels.push(panel);
        (panel.top ? top : bottom).push(panel);
      }
      this.specs = specs;
      this.panels = panels;
      this.top.sync(top);
      this.bottom.sync(bottom);
      for (let p of mount) {
        p.dom.classList.add("cm-panel");
        if (p.mount)
          p.mount();
      }
    } else {
      for (let p of this.panels)
        if (p.update)
          p.update(update);
    }
  }
  destroy() {
    this.top.sync([]);
    this.bottom.sync([]);
  }
}, {
  provide: (plugin) => EditorView.coveredMargins.of((view) => {
    let value = view.plugin(plugin);
    if (!value)
      return null;
    let top, bottom, elt;
    if (value.top.dom && !value.top.container) {
      top = value.top.dom.getBoundingClientRect().bottom;
      elt = value.top.dom;
    }
    if (value.bottom.dom && !value.bottom.container) {
      bottom = value.bottom.dom.getBoundingClientRect().top;
      elt = value.bottom.dom;
    }
    return elt ? { top, bottom, elt } : null;
  })
});

class PanelGroup {
  constructor(view, top, container) {
    this.view = view;
    this.top = top;
    this.container = container;
    this.dom = undefined;
    this.classes = "";
    this.panels = [];
    this.syncClasses();
  }
  sync(panels) {
    for (let p of this.panels)
      if (p.destroy && panels.indexOf(p) < 0)
        p.destroy();
    this.panels = panels;
    this.syncDOM();
  }
  syncDOM() {
    if (this.panels.length == 0) {
      if (this.dom) {
        this.dom.remove();
        this.dom = undefined;
      }
      return;
    }
    if (!this.dom) {
      this.dom = document.createElement("div");
      this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom";
      let parent = this.container || this.view.dom;
      parent.insertBefore(this.dom, this.top ? parent.firstChild : null);
    }
    let curDOM = this.dom.firstChild;
    for (let panel of this.panels) {
      if (panel.dom.parentNode == this.dom) {
        while (curDOM != panel.dom)
          curDOM = rm(curDOM);
        curDOM = curDOM.nextSibling;
      } else {
        this.dom.insertBefore(panel.dom, curDOM);
      }
    }
    while (curDOM)
      curDOM = rm(curDOM);
  }
  syncClasses() {
    if (!this.container || this.classes == this.view.themeClasses)
      return;
    for (let cls of this.classes.split(" "))
      if (cls)
        this.container.classList.remove(cls);
    for (let cls of (this.classes = this.view.themeClasses).split(" "))
      if (cls)
        this.container.classList.add(cls);
  }
}
function rm(node) {
  let next = node.nextSibling;
  node.remove();
  return next;
}
var showPanel = /* @__PURE__ */ Facet.define({
  enables: panelPlugin
});
function showDialog(view, config) {
  let resolve;
  let promise = new Promise((r) => resolve = r);
  let panelCtor = (view) => createDialog(view, config, resolve);
  if (view.state.field(dialogField, false)) {
    view.dispatch({ effects: openDialogEffect.of(panelCtor) });
  } else {
    view.dispatch({ effects: StateEffect.appendConfig.of(dialogField.init(() => [panelCtor])) });
  }
  let close = closeDialogEffect.of(panelCtor);
  return { close, result: promise.then((form) => {
    let queue = view.win.queueMicrotask || ((f) => view.win.setTimeout(f, 10));
    queue(() => {
      if (view.state.field(dialogField).indexOf(panelCtor) > -1)
        view.dispatch({ effects: close });
    });
    return form;
  }) };
}
function getDialog(view, className) {
  let dialogs = view.state.field(dialogField, false) || [];
  for (let open of dialogs) {
    let panel = getPanel(view, open);
    if (panel && panel.dom.classList.contains(className))
      return panel;
  }
  return null;
}
var dialogField = /* @__PURE__ */ StateField.define({
  create() {
    return [];
  },
  update(dialogs, tr) {
    for (let e of tr.effects) {
      if (e.is(openDialogEffect))
        dialogs = [e.value].concat(dialogs);
      else if (e.is(closeDialogEffect))
        dialogs = dialogs.filter((d) => d != e.value);
    }
    return dialogs;
  },
  provide: (f) => showPanel.computeN([f], (state) => state.field(f))
});
var openDialogEffect = /* @__PURE__ */ StateEffect.define();
var closeDialogEffect = /* @__PURE__ */ StateEffect.define();
function createDialog(view, config, result) {
  let content = config.content ? config.content(view, () => done(null)) : null;
  if (!content) {
    content = crelt("form");
    if (config.input) {
      let input = crelt("input", config.input);
      if (/^(text|password|number|email|tel|url)$/.test(input.type))
        input.classList.add("cm-textfield");
      if (!input.name)
        input.name = "input";
      content.appendChild(crelt("label", (config.label || "") + ": ", input));
    } else {
      content.appendChild(document.createTextNode(config.label || ""));
    }
    content.appendChild(document.createTextNode(" "));
    content.appendChild(crelt("button", { class: "cm-button", type: "submit" }, config.submitLabel || "OK"));
  }
  let forms = content.nodeName == "FORM" ? [content] : content.querySelectorAll("form");
  for (let i = 0;i < forms.length; i++) {
    let form = forms[i];
    form.addEventListener("keydown", (event) => {
      if (event.keyCode == 27) {
        event.preventDefault();
        done(null);
      } else if (event.keyCode == 13) {
        event.preventDefault();
        done(form);
      }
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      done(form);
    });
  }
  let panel = crelt("div", content, crelt("button", {
    onclick: () => done(null),
    "aria-label": view.state.phrase("close"),
    class: "cm-dialog-close",
    type: "button"
  }, ["×"]));
  if (config.class)
    panel.className = config.class;
  panel.classList.add("cm-dialog");
  let focus = typeof config.focus == "string" ? content.querySelector(config.focus) : config.focus ? content.querySelector("input") || content.querySelector("button") : null;
  function done(form) {
    if (panel.contains(panel.ownerDocument.activeElement))
      view.focus();
    result(form);
  }
  return {
    dom: panel,
    top: config.top,
    mount: () => {
      if (focus) {
        if ("select" in focus)
          focus.select();
        else if ("focus" in focus)
          focus.focus();
      }
    },
    destroy: () => result(null)
  };
}

class GutterMarker extends RangeValue {
  compare(other) {
    return this == other || this.constructor == other.constructor && this.eq(other);
  }
  eq(other) {
    return false;
  }
  destroy(dom) {}
}
GutterMarker.prototype.elementClass = "";
GutterMarker.prototype.toDOM = undefined;
GutterMarker.prototype.mapMode = MapMode.TrackBefore;
GutterMarker.prototype.startSide = GutterMarker.prototype.endSide = -1;
GutterMarker.prototype.point = true;
var gutterLineClass = /* @__PURE__ */ Facet.define();
var gutterWidgetClass = /* @__PURE__ */ Facet.define();
var defaults = {
  class: "",
  renderEmptyElements: false,
  elementStyle: "",
  markers: () => RangeSet.empty,
  lineMarker: () => null,
  widgetMarker: () => null,
  lineMarkerChange: null,
  initialSpacer: null,
  updateSpacer: null,
  domEventHandlers: {},
  side: "before"
};
var activeGutters = /* @__PURE__ */ Facet.define();
function gutter(config) {
  return [gutters(), activeGutters.of({ ...defaults, ...config })];
}
var unfixGutters = /* @__PURE__ */ Facet.define({
  combine: (values) => values.some((x) => x)
});
function gutters(config) {
  let result = [
    gutterView
  ];
  if (config && config.fixed === false)
    result.push(unfixGutters.of(true));
  return result;
}
var gutterView = /* @__PURE__ */ ViewPlugin.fromClass(class {
  constructor(view) {
    this.view = view;
    this.domAfter = null;
    this.prevViewport = view.viewport;
    this.dom = document.createElement("div");
    this.dom.className = "cm-gutters cm-gutters-before";
    this.dom.setAttribute("aria-hidden", "true");
    this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px";
    this.gutters = view.state.facet(activeGutters).map((conf) => new SingleGutterView(view, conf));
    this.fixed = !view.state.facet(unfixGutters);
    for (let gutter of this.gutters) {
      if (gutter.config.side == "after")
        this.getDOMAfter().appendChild(gutter.dom);
      else
        this.dom.appendChild(gutter.dom);
    }
    if (this.fixed) {
      this.dom.style.position = "sticky";
    }
    this.syncGutters(false);
    view.scrollDOM.insertBefore(this.dom, view.contentDOM);
  }
  getDOMAfter() {
    if (!this.domAfter) {
      this.domAfter = document.createElement("div");
      this.domAfter.className = "cm-gutters cm-gutters-after";
      this.domAfter.setAttribute("aria-hidden", "true");
      this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px";
      this.domAfter.style.position = this.fixed ? "sticky" : "";
      this.view.scrollDOM.appendChild(this.domAfter);
    }
    return this.domAfter;
  }
  update(update) {
    if (this.updateGutters(update)) {
      let vpA = this.prevViewport, vpB = update.view.viewport;
      let vpOverlap = Math.min(vpA.to, vpB.to) - Math.max(vpA.from, vpB.from);
      this.syncGutters(vpOverlap < (vpB.to - vpB.from) * 0.8);
    }
    if (update.geometryChanged) {
      let min = this.view.contentHeight / this.view.scaleY + "px";
      this.dom.style.minHeight = min;
      if (this.domAfter)
        this.domAfter.style.minHeight = min;
    }
    if (this.view.state.facet(unfixGutters) != !this.fixed) {
      this.fixed = !this.fixed;
      this.dom.style.position = this.fixed ? "sticky" : "";
      if (this.domAfter)
        this.domAfter.style.position = this.fixed ? "sticky" : "";
    }
    this.prevViewport = update.view.viewport;
  }
  syncGutters(detach) {
    let after = this.dom.nextSibling;
    if (detach) {
      this.dom.remove();
      if (this.domAfter)
        this.domAfter.remove();
    }
    let lineClasses = RangeSet.iter(this.view.state.facet(gutterLineClass), this.view.viewport.from);
    let classSet = [];
    let contexts = this.gutters.map((gutter) => new UpdateContext(gutter, this.view.viewport, -this.view.documentPadding.top));
    for (let line of this.view.viewportLineBlocks) {
      if (classSet.length)
        classSet = [];
      if (Array.isArray(line.type)) {
        let first = true;
        for (let b of line.type) {
          if (b.type == BlockType.Text && first) {
            advanceCursor(lineClasses, classSet, b.from);
            for (let cx of contexts)
              cx.line(this.view, b, classSet);
            first = false;
          } else if (b.widget) {
            for (let cx of contexts)
              cx.widget(this.view, b);
          }
        }
      } else if (line.type == BlockType.Text) {
        advanceCursor(lineClasses, classSet, line.from);
        for (let cx of contexts)
          cx.line(this.view, line, classSet);
      } else if (line.widget) {
        for (let cx of contexts)
          cx.widget(this.view, line);
      }
    }
    for (let cx of contexts)
      cx.finish();
    if (detach) {
      this.view.scrollDOM.insertBefore(this.dom, after);
      if (this.domAfter)
        this.view.scrollDOM.appendChild(this.domAfter);
    }
  }
  updateGutters(update) {
    let prev = update.startState.facet(activeGutters), cur = update.state.facet(activeGutters);
    let change = update.docChanged || update.heightChanged || update.viewportChanged || !RangeSet.eq(update.startState.facet(gutterLineClass), update.state.facet(gutterLineClass), update.view.viewport.from, update.view.viewport.to);
    if (prev == cur) {
      for (let gutter of this.gutters)
        if (gutter.update(update))
          change = true;
    } else {
      change = true;
      let gutters = [];
      for (let conf of cur) {
        let known = prev.indexOf(conf);
        if (known < 0) {
          gutters.push(new SingleGutterView(this.view, conf));
        } else {
          this.gutters[known].update(update);
          gutters.push(this.gutters[known]);
        }
      }
      for (let g of this.gutters) {
        g.dom.remove();
        if (gutters.indexOf(g) < 0)
          g.destroy();
      }
      for (let g of gutters) {
        if (g.config.side == "after")
          this.getDOMAfter().appendChild(g.dom);
        else
          this.dom.appendChild(g.dom);
      }
      this.gutters = gutters;
    }
    return change;
  }
  destroy() {
    for (let view of this.gutters)
      view.destroy();
    this.dom.remove();
    if (this.domAfter)
      this.domAfter.remove();
  }
}, {
  provide: (plugin) => EditorView.coveredMargins.of((view) => {
    var _a;
    let value = view.plugin(plugin);
    if (!value || value.gutters.length == 0 || !value.fixed)
      return null;
    let before = value.dom.getBoundingClientRect();
    let after = (_a = value.domAfter) === null || _a === undefined ? undefined : _a.getBoundingClientRect();
    return view.textDirection == Direction.LTR ? { left: before.right, right: after === null || after === undefined ? undefined : after.left, elt: value.dom } : { right: before.left, left: after === null || after === undefined ? undefined : after.right, elt: value.dom };
  })
});
function asArray2(val) {
  return Array.isArray(val) ? val : [val];
}
function advanceCursor(cursor, collect, pos) {
  while (cursor.value && cursor.from <= pos) {
    if (cursor.from == pos)
      collect.push(cursor.value);
    cursor.next();
  }
}

class UpdateContext {
  constructor(gutter, viewport, height) {
    this.gutter = gutter;
    this.height = height;
    this.i = 0;
    this.cursor = RangeSet.iter(gutter.markers, viewport.from);
  }
  addElement(view, block, markers) {
    let { gutter } = this, above = (block.top - this.height) / view.scaleY, height = block.height / view.scaleY;
    if (this.i == gutter.elements.length) {
      let newElt = new GutterElement(view, height, above, markers);
      gutter.elements.push(newElt);
      gutter.dom.appendChild(newElt.dom);
    } else {
      gutter.elements[this.i].update(view, height, above, markers);
    }
    this.height = block.bottom;
    this.i++;
  }
  line(view, line, extraMarkers) {
    let localMarkers = [];
    advanceCursor(this.cursor, localMarkers, line.from);
    if (extraMarkers.length)
      localMarkers = localMarkers.concat(extraMarkers);
    let forLine = this.gutter.config.lineMarker(view, line, localMarkers);
    if (forLine)
      localMarkers.unshift(forLine);
    let gutter = this.gutter;
    if (localMarkers.length == 0 && !gutter.config.renderEmptyElements)
      return;
    this.addElement(view, line, localMarkers);
  }
  widget(view, block) {
    let marker = this.gutter.config.widgetMarker(view, block.widget, block), markers = marker ? [marker] : null;
    for (let cls of view.state.facet(gutterWidgetClass)) {
      let marker = cls(view, block.widget, block);
      if (marker)
        (markers || (markers = [])).push(marker);
    }
    if (markers)
      this.addElement(view, block, markers);
  }
  finish() {
    let gutter = this.gutter;
    while (gutter.elements.length > this.i) {
      let last = gutter.elements.pop();
      gutter.dom.removeChild(last.dom);
      last.destroy();
    }
  }
}

class SingleGutterView {
  constructor(view, config) {
    this.view = view;
    this.config = config;
    this.elements = [];
    this.spacer = null;
    this.dom = document.createElement("div");
    this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
    for (let prop in config.domEventHandlers) {
      this.dom.addEventListener(prop, (event) => {
        let target = event.target, y;
        if (target != this.dom && this.dom.contains(target)) {
          while (target.parentNode != this.dom)
            target = target.parentNode;
          let rect = target.getBoundingClientRect();
          y = (rect.top + rect.bottom) / 2;
        } else {
          y = event.clientY;
        }
        let line = view.lineBlockAtHeight(y - view.documentTop);
        if (config.domEventHandlers[prop](view, line, event))
          event.preventDefault();
      });
    }
    this.markers = asArray2(config.markers(view));
    if (config.initialSpacer) {
      this.spacer = new GutterElement(view, 0, 0, [config.initialSpacer(view)]);
      this.dom.appendChild(this.spacer.dom);
      this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none";
    }
  }
  update(update) {
    let prevMarkers = this.markers;
    this.markers = asArray2(this.config.markers(update.view));
    if (this.spacer && this.config.updateSpacer) {
      let updated = this.config.updateSpacer(this.spacer.markers[0], update);
      if (updated != this.spacer.markers[0])
        this.spacer.update(update.view, 0, 0, [updated]);
    }
    let vp = update.view.viewport;
    return !RangeSet.eq(this.markers, prevMarkers, vp.from, vp.to) || (this.config.lineMarkerChange ? this.config.lineMarkerChange(update) : false);
  }
  destroy() {
    for (let elt of this.elements)
      elt.destroy();
  }
}

class GutterElement {
  constructor(view, height, above, markers) {
    this.height = -1;
    this.above = 0;
    this.markers = [];
    this.dom = document.createElement("div");
    this.dom.className = "cm-gutterElement";
    this.update(view, height, above, markers);
  }
  update(view, height, above, markers) {
    if (this.height != height) {
      this.height = height;
      this.dom.style.height = height + "px";
    }
    if (this.above != above)
      this.dom.style.marginTop = (this.above = above) ? above + "px" : "";
    if (!sameMarkers(this.markers, markers))
      this.setMarkers(view, markers);
  }
  setMarkers(view, markers) {
    let cls = "cm-gutterElement", domPos = this.dom.firstChild;
    for (let iNew = 0, iOld = 0;; ) {
      let skipTo = iOld, marker = iNew < markers.length ? markers[iNew++] : null, matched = false;
      if (marker) {
        let c = marker.elementClass;
        if (c)
          cls += " " + c;
        for (let i = iOld;i < this.markers.length; i++)
          if (this.markers[i].compare(marker)) {
            skipTo = i;
            matched = true;
            break;
          }
      } else {
        skipTo = this.markers.length;
      }
      while (iOld < skipTo) {
        let next = this.markers[iOld++];
        if (next.toDOM) {
          next.destroy(domPos);
          let after = domPos.nextSibling;
          domPos.remove();
          domPos = after;
        }
      }
      if (!marker)
        break;
      if (marker.toDOM) {
        if (matched)
          domPos = domPos.nextSibling;
        else
          this.dom.insertBefore(marker.toDOM(view), domPos);
      }
      if (matched)
        iOld++;
    }
    this.dom.className = cls;
    this.markers = markers;
  }
  destroy() {
    this.setMarkers(null, []);
  }
}
function sameMarkers(a, b) {
  if (a.length != b.length)
    return false;
  for (let i = 0;i < a.length; i++)
    if (!a[i].compare(b[i]))
      return false;
  return true;
}
var lineNumberMarkers = /* @__PURE__ */ Facet.define();
var lineNumberWidgetMarker = /* @__PURE__ */ Facet.define();
var lineNumberConfig = /* @__PURE__ */ Facet.define({
  combine(values) {
    return combineConfig(values, { formatNumber: String, domEventHandlers: {} }, {
      domEventHandlers(a, b) {
        let result = Object.assign({}, a);
        for (let event in b) {
          let exists = result[event], add = b[event];
          result[event] = exists ? (view, line, event) => exists(view, line, event) || add(view, line, event) : add;
        }
        return result;
      }
    });
  }
});

class NumberMarker extends GutterMarker {
  constructor(number) {
    super();
    this.number = number;
  }
  eq(other) {
    return this.number == other.number;
  }
  toDOM() {
    return document.createTextNode(this.number);
  }
}
function formatNumber(view, number) {
  return view.state.facet(lineNumberConfig).formatNumber(number, view.state);
}
var lineNumberGutter = /* @__PURE__ */ activeGutters.compute([lineNumberConfig], (state) => ({
  class: "cm-lineNumbers",
  renderEmptyElements: false,
  markers(view) {
    return view.state.facet(lineNumberMarkers);
  },
  lineMarker(view, line, others) {
    if (others.some((m) => m.toDOM))
      return null;
    return new NumberMarker(formatNumber(view, view.state.doc.lineAt(line.from).number));
  },
  widgetMarker: (view, widget, block) => {
    for (let m of view.state.facet(lineNumberWidgetMarker)) {
      let result = m(view, widget, block);
      if (result)
        return result;
    }
    return null;
  },
  lineMarkerChange: (update) => update.startState.facet(lineNumberConfig) != update.state.facet(lineNumberConfig),
  initialSpacer(view) {
    return new NumberMarker(formatNumber(view, maxLineNumber(view.state.doc.lines)));
  },
  updateSpacer(spacer, update) {
    let max = formatNumber(update.view, maxLineNumber(update.view.state.doc.lines));
    return max == spacer.number ? spacer : new NumberMarker(max);
  },
  domEventHandlers: state.facet(lineNumberConfig).domEventHandlers,
  side: "before"
}));
function lineNumbers(config = {}) {
  return [
    lineNumberConfig.of(config),
    gutters(),
    lineNumberGutter
  ];
}
function maxLineNumber(lines) {
  let last = 9;
  while (last < lines)
    last = last * 10 + 9;
  return last;
}
var activeLineGutterMarker = /* @__PURE__ */ new class extends GutterMarker {
  constructor() {
    super(...arguments);
    this.elementClass = "cm-activeLineGutter";
  }
};
var activeLineGutterHighlighter = /* @__PURE__ */ gutterLineClass.compute(["selection"], (state) => {
  let marks = [], last = -1;
  for (let range of state.selection.ranges) {
    let linePos = state.doc.lineAt(range.head).from;
    if (linePos > last) {
      last = linePos;
      marks.push(activeLineGutterMarker.range(linePos));
    }
  }
  return RangeSet.of(marks);
});
function highlightActiveLineGutter() {
  return activeLineGutterHighlighter;
}

// node_modules/@lezer/common/dist/index.js
var DefaultBufferLength = 1024;
var nextPropID = 0;

class Range2 {
  constructor(from, to) {
    this.from = from;
    this.to = to;
  }
}

class NodeProp {
  constructor(config = {}) {
    this.id = nextPropID++;
    this.perNode = !!config.perNode;
    this.deserialize = config.deserialize || (() => {
      throw new Error("This node type doesn't define a deserialize function");
    });
    this.combine = config.combine || null;
  }
  add(match) {
    if (this.perNode)
      throw new RangeError("Can't add per-node props to node types");
    if (typeof match != "function")
      match = NodeType.match(match);
    return (type) => {
      let result = match(type);
      return result === undefined ? null : [this, result];
    };
  }
}
NodeProp.closedBy = new NodeProp({ deserialize: (str) => str.split(" ") });
NodeProp.openedBy = new NodeProp({ deserialize: (str) => str.split(" ") });
NodeProp.group = new NodeProp({ deserialize: (str) => str.split(" ") });
NodeProp.isolate = new NodeProp({ deserialize: (value) => {
  if (value && value != "rtl" && value != "ltr" && value != "auto")
    throw new RangeError("Invalid value for isolate: " + value);
  return value || "auto";
} });
NodeProp.contextHash = new NodeProp({ perNode: true });
NodeProp.lookAhead = new NodeProp({ perNode: true });
NodeProp.mounted = new NodeProp({ perNode: true });

class MountedTree {
  constructor(tree, overlay, parser, bracketed = false) {
    this.tree = tree;
    this.overlay = overlay;
    this.parser = parser;
    this.bracketed = bracketed;
  }
  static get(tree) {
    return tree && tree.props && tree.props[NodeProp.mounted.id];
  }
}
var noProps = Object.create(null);

class NodeType {
  constructor(name, props, id, flags = 0) {
    this.name = name;
    this.props = props;
    this.id = id;
    this.flags = flags;
  }
  static define(spec) {
    let props = spec.props && spec.props.length ? Object.create(null) : noProps;
    let flags = (spec.top ? 1 : 0) | (spec.skipped ? 2 : 0) | (spec.error ? 4 : 0) | (spec.name == null ? 8 : 0);
    let type = new NodeType(spec.name || "", props, spec.id, flags);
    if (spec.props)
      for (let src of spec.props) {
        if (!Array.isArray(src))
          src = src(type);
        if (src) {
          if (src[0].perNode)
            throw new RangeError("Can't store a per-node prop on a node type");
          props[src[0].id] = src[1];
        }
      }
    return type;
  }
  prop(prop) {
    return this.props[prop.id];
  }
  get isTop() {
    return (this.flags & 1) > 0;
  }
  get isSkipped() {
    return (this.flags & 2) > 0;
  }
  get isError() {
    return (this.flags & 4) > 0;
  }
  get isAnonymous() {
    return (this.flags & 8) > 0;
  }
  is(name) {
    if (typeof name == "string") {
      if (this.name == name)
        return true;
      let group = this.prop(NodeProp.group);
      return group ? group.indexOf(name) > -1 : false;
    }
    return this.id == name;
  }
  static match(map) {
    let direct = Object.create(null);
    for (let prop in map)
      for (let name of prop.split(" "))
        direct[name] = map[prop];
    return (node) => {
      for (let groups = node.prop(NodeProp.group), i = -1;i < (groups ? groups.length : 0); i++) {
        let found = direct[i < 0 ? node.name : groups[i]];
        if (found)
          return found;
      }
    };
  }
}
NodeType.none = new NodeType("", Object.create(null), 0, 8);

class NodeSet {
  constructor(types) {
    this.types = types;
    for (let i = 0;i < types.length; i++)
      if (types[i].id != i)
        throw new RangeError("Node type ids should correspond to array positions when creating a node set");
  }
  extend(...props) {
    let newTypes = [];
    for (let type of this.types) {
      let newProps = null;
      for (let source of props) {
        let add = source(type);
        if (add) {
          if (!newProps)
            newProps = Object.assign({}, type.props);
          let value = add[1], prop = add[0];
          if (prop.combine && prop.id in newProps)
            value = prop.combine(newProps[prop.id], value);
          newProps[prop.id] = value;
        }
      }
      newTypes.push(newProps ? new NodeType(type.name, newProps, type.id, type.flags) : type);
    }
    return new NodeSet(newTypes);
  }
}
var CachedNode = new WeakMap;
var CachedInnerNode = new WeakMap;
var IterMode;
(function(IterMode) {
  IterMode[IterMode["ExcludeBuffers"] = 1] = "ExcludeBuffers";
  IterMode[IterMode["IncludeAnonymous"] = 2] = "IncludeAnonymous";
  IterMode[IterMode["IgnoreMounts"] = 4] = "IgnoreMounts";
  IterMode[IterMode["IgnoreOverlays"] = 8] = "IgnoreOverlays";
  IterMode[IterMode["EnterBracketed"] = 16] = "EnterBracketed";
})(IterMode || (IterMode = {}));

class Tree {
  constructor(type, children, positions, length, props) {
    this.type = type;
    this.children = children;
    this.positions = positions;
    this.length = length;
    this.props = null;
    if (props && props.length) {
      this.props = Object.create(null);
      for (let [prop, value] of props)
        this.props[typeof prop == "number" ? prop : prop.id] = value;
    }
  }
  toString() {
    let mounted = MountedTree.get(this);
    if (mounted && !mounted.overlay)
      return mounted.tree.toString();
    let children = "";
    for (let ch of this.children) {
      let str = ch.toString();
      if (str) {
        if (children)
          children += ",";
        children += str;
      }
    }
    return !this.type.name ? children : (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (children.length ? "(" + children + ")" : "");
  }
  cursor(mode = 0) {
    return new TreeCursor(this.topNode, mode);
  }
  cursorAt(pos, side = 0, mode = 0) {
    let scope = CachedNode.get(this) || this.topNode;
    let cursor = new TreeCursor(scope);
    cursor.moveTo(pos, side);
    CachedNode.set(this, cursor._tree);
    return cursor;
  }
  get topNode() {
    return new TreeNode(this, 0, 0, null);
  }
  resolve(pos, side = 0) {
    let node = resolveNode(CachedNode.get(this) || this.topNode, pos, side, false);
    CachedNode.set(this, node);
    return node;
  }
  resolveInner(pos, side = 0) {
    let node = resolveNode(CachedInnerNode.get(this) || this.topNode, pos, side, true);
    CachedInnerNode.set(this, node);
    return node;
  }
  resolveStack(pos, side = 0) {
    return stackIterator(this, pos, side);
  }
  iterate(spec) {
    let { enter, leave, from = 0, to = this.length } = spec;
    let mode = spec.mode || 0, anon = (mode & IterMode.IncludeAnonymous) > 0;
    for (let c = this.cursor(mode | IterMode.IncludeAnonymous);; ) {
      let entered = false;
      if (c.from <= to && c.to >= from && (!anon && c.type.isAnonymous || enter(c) !== false)) {
        if (c.firstChild())
          continue;
        entered = true;
      }
      for (;; ) {
        if (entered && leave && (anon || !c.type.isAnonymous))
          leave(c);
        if (c.nextSibling())
          break;
        if (!c.parent())
          return;
        entered = true;
      }
    }
  }
  prop(prop) {
    return !prop.perNode ? this.type.prop(prop) : this.props ? this.props[prop.id] : undefined;
  }
  get propValues() {
    let result = [];
    if (this.props)
      for (let id in this.props)
        result.push([+id, this.props[id]]);
    return result;
  }
  balance(config = {}) {
    return this.children.length <= 8 ? this : balanceRange(NodeType.none, this.children, this.positions, 0, this.children.length, 0, this.length, (children, positions, length) => new Tree(this.type, children, positions, length, this.propValues), config.makeTree || ((children, positions, length) => new Tree(NodeType.none, children, positions, length)));
  }
  static build(data) {
    return buildTree(data);
  }
}
Tree.empty = new Tree(NodeType.none, [], [], 0);

class FlatBufferCursor {
  constructor(buffer, index) {
    this.buffer = buffer;
    this.index = index;
  }
  get id() {
    return this.buffer[this.index - 4];
  }
  get start() {
    return this.buffer[this.index - 3];
  }
  get end() {
    return this.buffer[this.index - 2];
  }
  get size() {
    return this.buffer[this.index - 1];
  }
  get pos() {
    return this.index;
  }
  next() {
    this.index -= 4;
  }
  fork() {
    return new FlatBufferCursor(this.buffer, this.index);
  }
}

class TreeBuffer {
  constructor(buffer, length, set) {
    this.buffer = buffer;
    this.length = length;
    this.set = set;
  }
  get type() {
    return NodeType.none;
  }
  toString() {
    let result = [];
    for (let index = 0;index < this.buffer.length; ) {
      result.push(this.childString(index));
      index = this.buffer[index + 3];
    }
    return result.join(",");
  }
  childString(index) {
    let id = this.buffer[index], endIndex = this.buffer[index + 3];
    let type = this.set.types[id], result = type.name;
    if (/\W/.test(result) && !type.isError)
      result = JSON.stringify(result);
    index += 4;
    if (endIndex == index)
      return result;
    let children = [];
    while (index < endIndex) {
      children.push(this.childString(index));
      index = this.buffer[index + 3];
    }
    return result + "(" + children.join(",") + ")";
  }
  findChild(startIndex, endIndex, dir, pos, side) {
    let { buffer } = this, pick = -1;
    for (let i = startIndex;i != endIndex; i = buffer[i + 3]) {
      if (checkSide(side, pos, buffer[i + 1], buffer[i + 2])) {
        pick = i;
        if (dir > 0)
          break;
      }
    }
    return pick;
  }
  slice(startI, endI, from) {
    let b = this.buffer;
    let copy = new Uint16Array(endI - startI), len = 0;
    for (let i = startI, j = 0;i < endI; ) {
      copy[j++] = b[i++];
      copy[j++] = b[i++] - from;
      let to = copy[j++] = b[i++] - from;
      copy[j++] = b[i++] - startI;
      len = Math.max(len, to);
    }
    return new TreeBuffer(copy, len, this.set);
  }
}
function checkSide(side, pos, from, to) {
  switch (side) {
    case -2:
      return from < pos;
    case -1:
      return to >= pos && from < pos;
    case 0:
      return from < pos && to > pos;
    case 1:
      return from <= pos && to > pos;
    case 2:
      return to > pos;
    case 4:
      return true;
  }
}
function resolveNode(node, pos, side, overlays) {
  var _a;
  while (node.from == node.to || (side < 1 ? node.from >= pos : node.from > pos) || (side > -1 ? node.to <= pos : node.to < pos)) {
    let parent = !overlays && node instanceof TreeNode && node.index < 0 ? null : node.parent;
    if (!parent)
      return node;
    node = parent;
  }
  let mode = overlays ? 0 : IterMode.IgnoreOverlays;
  if (overlays)
    for (let scan = node, parent = scan.parent;parent; scan = parent, parent = scan.parent) {
      if (scan instanceof TreeNode && scan.index < 0 && ((_a = parent.enter(pos, side, mode)) === null || _a === undefined ? undefined : _a.from) != scan.from)
        node = parent;
    }
  for (;; ) {
    let inner = node.enter(pos, side, mode);
    if (!inner)
      return node;
    node = inner;
  }
}

class BaseNode {
  cursor(mode = 0) {
    return new TreeCursor(this, mode);
  }
  getChild(type, before = null, after = null) {
    let r = getChildren(this, type, before, after);
    return r.length ? r[0] : null;
  }
  getChildren(type, before = null, after = null) {
    return getChildren(this, type, before, after);
  }
  resolve(pos, side = 0) {
    return resolveNode(this, pos, side, false);
  }
  resolveInner(pos, side = 0) {
    return resolveNode(this, pos, side, true);
  }
  matchContext(context) {
    return matchNodeContext(this.parent, context);
  }
  enterUnfinishedNodesBefore(pos) {
    let scan = this.childBefore(pos), node = this;
    while (scan) {
      let last = scan.lastChild;
      if (!last || last.to != scan.to)
        break;
      if (last.type.isError && last.from == last.to) {
        node = scan;
        scan = last.prevSibling;
      } else {
        scan = last;
      }
    }
    return node;
  }
  get node() {
    return this;
  }
  get next() {
    return this.parent;
  }
}

class TreeNode extends BaseNode {
  constructor(_tree, from, index, _parent) {
    super();
    this._tree = _tree;
    this.from = from;
    this.index = index;
    this._parent = _parent;
  }
  get type() {
    return this._tree.type;
  }
  get name() {
    return this._tree.type.name;
  }
  get to() {
    return this.from + this._tree.length;
  }
  nextChild(i, dir, pos, side, mode = 0) {
    for (let parent = this;; ) {
      for (let { children, positions } = parent._tree, e = dir > 0 ? children.length : -1;i != e; i += dir) {
        let next = children[i], start = positions[i] + parent.from, mounted;
        if (!(mode & IterMode.EnterBracketed && next instanceof Tree && (mounted = MountedTree.get(next)) && !mounted.overlay && mounted.bracketed && pos >= start && pos <= start + next.length) && !checkSide(side, pos, start, start + next.length))
          continue;
        if (next instanceof TreeBuffer) {
          if (mode & IterMode.ExcludeBuffers)
            continue;
          let index = next.findChild(0, next.buffer.length, dir, pos - start, side);
          if (index > -1)
            return new BufferNode(new BufferContext(parent, next, i, start), null, index);
        } else if (mode & IterMode.IncludeAnonymous || (!next.type.isAnonymous || hasChild(next))) {
          let mounted;
          if (!(mode & IterMode.IgnoreMounts) && (mounted = MountedTree.get(next)) && !mounted.overlay)
            return new TreeNode(mounted.tree, start, i, parent);
          let inner = new TreeNode(next, start, i, parent);
          return mode & IterMode.IncludeAnonymous || !inner.type.isAnonymous ? inner : inner.nextChild(dir < 0 ? next.children.length - 1 : 0, dir, pos, side, mode);
        }
      }
      if (mode & IterMode.IncludeAnonymous || !parent.type.isAnonymous)
        return null;
      if (parent.index >= 0)
        i = parent.index + dir;
      else
        i = dir < 0 ? -1 : parent._parent._tree.children.length;
      parent = parent._parent;
      if (!parent)
        return null;
    }
  }
  get firstChild() {
    return this.nextChild(0, 1, 0, 4);
  }
  get lastChild() {
    return this.nextChild(this._tree.children.length - 1, -1, 0, 4);
  }
  childAfter(pos) {
    return this.nextChild(0, 1, pos, 2);
  }
  childBefore(pos) {
    return this.nextChild(this._tree.children.length - 1, -1, pos, -2);
  }
  prop(prop) {
    return this._tree.prop(prop);
  }
  enter(pos, side, mode = 0) {
    let mounted;
    if (!(mode & IterMode.IgnoreOverlays) && (mounted = MountedTree.get(this._tree)) && mounted.overlay) {
      let rPos = pos - this.from, enterBracketed = mode & IterMode.EnterBracketed && mounted.bracketed;
      for (let { from, to } of mounted.overlay) {
        if ((side > 0 || enterBracketed ? from <= rPos : from < rPos) && (side < 0 || enterBracketed ? to >= rPos : to > rPos))
          return new TreeNode(mounted.tree, mounted.overlay[0].from + this.from, -1, this);
      }
    }
    return this.nextChild(0, 1, pos, side, mode);
  }
  nextSignificantParent() {
    let val = this;
    while (val.type.isAnonymous && val._parent)
      val = val._parent;
    return val;
  }
  get parent() {
    return this._parent ? this._parent.nextSignificantParent() : null;
  }
  get nextSibling() {
    return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null;
  }
  get prevSibling() {
    return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null;
  }
  get tree() {
    return this._tree;
  }
  toTree() {
    return this._tree;
  }
  toString() {
    return this._tree.toString();
  }
}
function getChildren(node, type, before, after) {
  let cur = node.cursor(), result = [];
  if (!cur.firstChild())
    return result;
  if (before != null)
    for (let found = false;!found; ) {
      found = cur.type.is(before);
      if (!cur.nextSibling())
        return result;
    }
  for (;; ) {
    if (after != null && cur.type.is(after))
      return result;
    if (cur.type.is(type))
      result.push(cur.node);
    if (!cur.nextSibling())
      return after == null ? result : [];
  }
}
function matchNodeContext(node, context, i = context.length - 1) {
  for (let p = node;i >= 0; p = p.parent) {
    if (!p)
      return false;
    if (!p.type.isAnonymous) {
      if (context[i] && context[i] != p.name)
        return false;
      i--;
    }
  }
  return true;
}

class BufferContext {
  constructor(parent, buffer, index, start) {
    this.parent = parent;
    this.buffer = buffer;
    this.index = index;
    this.start = start;
  }
}

class BufferNode extends BaseNode {
  get name() {
    return this.type.name;
  }
  get from() {
    return this.context.start + this.context.buffer.buffer[this.index + 1];
  }
  get to() {
    return this.context.start + this.context.buffer.buffer[this.index + 2];
  }
  constructor(context, _parent, index) {
    super();
    this.context = context;
    this._parent = _parent;
    this.index = index;
    this.type = context.buffer.set.types[context.buffer.buffer[index]];
  }
  child(dir, pos, side) {
    let { buffer } = this.context;
    let index = buffer.findChild(this.index + 4, buffer.buffer[this.index + 3], dir, pos - this.context.start, side);
    return index < 0 ? null : new BufferNode(this.context, this, index);
  }
  get firstChild() {
    return this.child(1, 0, 4);
  }
  get lastChild() {
    return this.child(-1, 0, 4);
  }
  childAfter(pos) {
    return this.child(1, pos, 2);
  }
  childBefore(pos) {
    return this.child(-1, pos, -2);
  }
  prop(prop) {
    return this.type.prop(prop);
  }
  enter(pos, side, mode = 0) {
    if (mode & IterMode.ExcludeBuffers)
      return null;
    let { buffer } = this.context;
    let index = buffer.findChild(this.index + 4, buffer.buffer[this.index + 3], side > 0 ? 1 : -1, pos - this.context.start, side);
    return index < 0 ? null : new BufferNode(this.context, this, index);
  }
  get parent() {
    return this._parent || this.context.parent.nextSignificantParent();
  }
  externalSibling(dir) {
    return this._parent ? null : this.context.parent.nextChild(this.context.index + dir, dir, 0, 4);
  }
  get nextSibling() {
    let { buffer } = this.context;
    let after = buffer.buffer[this.index + 3];
    if (after < (this._parent ? buffer.buffer[this._parent.index + 3] : buffer.buffer.length))
      return new BufferNode(this.context, this._parent, after);
    return this.externalSibling(1);
  }
  get prevSibling() {
    let { buffer } = this.context;
    let parentStart = this._parent ? this._parent.index + 4 : 0;
    if (this.index == parentStart)
      return this.externalSibling(-1);
    return new BufferNode(this.context, this._parent, buffer.findChild(parentStart, this.index, -1, 0, 4));
  }
  get tree() {
    return null;
  }
  toTree() {
    let children = [], positions = [];
    let { buffer } = this.context;
    let startI = this.index + 4, endI = buffer.buffer[this.index + 3];
    if (endI > startI) {
      let from = buffer.buffer[this.index + 1];
      children.push(buffer.slice(startI, endI, from));
      positions.push(0);
    }
    return new Tree(this.type, children, positions, this.to - this.from);
  }
  toString() {
    return this.context.buffer.childString(this.index);
  }
}
function iterStack(heads) {
  if (!heads.length)
    return null;
  let pick = 0, picked = heads[0];
  for (let i = 1;i < heads.length; i++) {
    let node = heads[i];
    if (node.from > picked.from || node.to < picked.to) {
      picked = node;
      pick = i;
    }
  }
  let next = picked instanceof TreeNode && picked.index < 0 ? null : picked.parent;
  let newHeads = heads.slice();
  if (next)
    newHeads[pick] = next;
  else
    newHeads.splice(pick, 1);
  return new StackIterator(newHeads, picked);
}

class StackIterator {
  constructor(heads, node) {
    this.heads = heads;
    this.node = node;
  }
  get next() {
    return iterStack(this.heads);
  }
}
function stackIterator(tree, pos, side) {
  let inner = tree.resolveInner(pos, side), layers = null;
  for (let scan = inner instanceof TreeNode ? inner : inner.context.parent;scan; scan = scan.parent) {
    if (scan.index < 0) {
      let parent = scan.parent;
      (layers || (layers = [inner])).push(parent.resolve(pos, side));
      scan = parent;
    } else {
      let mount = MountedTree.get(scan.tree);
      if (mount && mount.overlay && mount.overlay[0].from <= pos && mount.overlay[mount.overlay.length - 1].to >= pos) {
        let root = new TreeNode(mount.tree, mount.overlay[0].from + scan.from, -1, scan);
        (layers || (layers = [inner])).push(resolveNode(root, pos, side, false));
      }
    }
  }
  return layers ? iterStack(layers) : inner;
}

class TreeCursor {
  get name() {
    return this.type.name;
  }
  constructor(node, mode = 0) {
    this.buffer = null;
    this.stack = [];
    this.index = 0;
    this.bufferNode = null;
    this.mode = mode & ~IterMode.EnterBracketed;
    if (node instanceof TreeNode) {
      this.yieldNode(node);
    } else {
      this._tree = node.context.parent;
      this.buffer = node.context;
      for (let n = node._parent;n; n = n._parent)
        this.stack.unshift(n.index);
      this.bufferNode = node;
      this.yieldBuf(node.index);
    }
  }
  yieldNode(node) {
    if (!node)
      return false;
    this._tree = node;
    this.type = node.type;
    this.from = node.from;
    this.to = node.to;
    return true;
  }
  yieldBuf(index, type) {
    this.index = index;
    let { start, buffer } = this.buffer;
    this.type = type || buffer.set.types[buffer.buffer[index]];
    this.from = start + buffer.buffer[index + 1];
    this.to = start + buffer.buffer[index + 2];
    return true;
  }
  yield(node) {
    if (!node)
      return false;
    if (node instanceof TreeNode) {
      this.buffer = null;
      return this.yieldNode(node);
    }
    this.buffer = node.context;
    return this.yieldBuf(node.index, node.type);
  }
  toString() {
    return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString();
  }
  enterChild(dir, pos, side) {
    if (!this.buffer)
      return this.yield(this._tree.nextChild(dir < 0 ? this._tree._tree.children.length - 1 : 0, dir, pos, side, this.mode));
    let { buffer } = this.buffer;
    let index = buffer.findChild(this.index + 4, buffer.buffer[this.index + 3], dir, pos - this.buffer.start, side);
    if (index < 0)
      return false;
    this.stack.push(this.index);
    return this.yieldBuf(index);
  }
  firstChild() {
    return this.enterChild(1, 0, 4);
  }
  lastChild() {
    return this.enterChild(-1, 0, 4);
  }
  childAfter(pos) {
    return this.enterChild(1, pos, 2);
  }
  childBefore(pos) {
    return this.enterChild(-1, pos, -2);
  }
  enter(pos, side, mode = this.mode) {
    if (!this.buffer)
      return this.yield(this._tree.enter(pos, side, mode));
    return mode & IterMode.ExcludeBuffers ? false : this.enterChild(1, pos, side);
  }
  parent() {
    if (!this.buffer)
      return this.yieldNode(this.mode & IterMode.IncludeAnonymous ? this._tree._parent : this._tree.parent);
    if (this.stack.length)
      return this.yieldBuf(this.stack.pop());
    let parent = this.mode & IterMode.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
    this.buffer = null;
    return this.yieldNode(parent);
  }
  sibling(dir) {
    if (!this.buffer)
      return !this._tree._parent ? false : this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + dir, dir, 0, 4, this.mode));
    let { buffer } = this.buffer, d = this.stack.length - 1;
    if (dir < 0) {
      let parentStart = d < 0 ? 0 : this.stack[d] + 4;
      if (this.index != parentStart)
        return this.yieldBuf(buffer.findChild(parentStart, this.index, -1, 0, 4));
    } else {
      let after = buffer.buffer[this.index + 3];
      if (after < (d < 0 ? buffer.buffer.length : buffer.buffer[this.stack[d] + 3]))
        return this.yieldBuf(after);
    }
    return d < 0 ? this.yield(this.buffer.parent.nextChild(this.buffer.index + dir, dir, 0, 4, this.mode)) : false;
  }
  nextSibling() {
    return this.sibling(1);
  }
  prevSibling() {
    return this.sibling(-1);
  }
  atLastNode(dir) {
    let index, parent, { buffer } = this;
    if (buffer) {
      if (dir > 0) {
        if (this.index < buffer.buffer.buffer.length)
          return false;
      } else {
        for (let i = 0;i < this.index; i++)
          if (buffer.buffer.buffer[i + 3] < this.index)
            return false;
      }
      ({ index, parent } = buffer);
    } else {
      ({ index, _parent: parent } = this._tree);
    }
    for (;parent; { index, _parent: parent } = parent) {
      if (index > -1)
        for (let i = index + dir, e = dir < 0 ? -1 : parent._tree.children.length;i != e; i += dir) {
          let child = parent._tree.children[i];
          if (this.mode & IterMode.IncludeAnonymous || child instanceof TreeBuffer || !child.type.isAnonymous || hasChild(child))
            return false;
        }
    }
    return true;
  }
  move(dir, enter) {
    if (enter && this.enterChild(dir, 0, 4))
      return true;
    for (;; ) {
      if (this.sibling(dir))
        return true;
      if (this.atLastNode(dir) || !this.parent())
        return false;
    }
  }
  next(enter = true) {
    return this.move(1, enter);
  }
  prev(enter = true) {
    return this.move(-1, enter);
  }
  moveTo(pos, side = 0) {
    while (this.from == this.to || (side < 1 ? this.from >= pos : this.from > pos) || (side > -1 ? this.to <= pos : this.to < pos))
      if (!this.parent())
        break;
    while (this.enterChild(1, pos, side)) {}
    return this;
  }
  get node() {
    if (!this.buffer)
      return this._tree;
    let cache = this.bufferNode, result = null, depth = 0;
    if (cache && cache.context == this.buffer) {
      scan:
        for (let index = this.index, d = this.stack.length;d >= 0; ) {
          for (let c = cache;c; c = c._parent)
            if (c.index == index) {
              if (index == this.index)
                return c;
              result = c;
              depth = d + 1;
              break scan;
            }
          index = this.stack[--d];
        }
    }
    for (let i = depth;i < this.stack.length; i++)
      result = new BufferNode(this.buffer, result, this.stack[i]);
    return this.bufferNode = new BufferNode(this.buffer, result, this.index);
  }
  get tree() {
    return this.buffer ? null : this._tree._tree;
  }
  iterate(enter, leave) {
    for (let depth = 0;; ) {
      let mustLeave = false;
      if (this.type.isAnonymous || enter(this) !== false) {
        if (this.firstChild()) {
          depth++;
          continue;
        }
        if (!this.type.isAnonymous)
          mustLeave = true;
      }
      for (;; ) {
        if (mustLeave && leave)
          leave(this);
        mustLeave = this.type.isAnonymous;
        if (!depth)
          return;
        if (this.nextSibling())
          break;
        this.parent();
        depth--;
        mustLeave = true;
      }
    }
  }
  matchContext(context) {
    if (!this.buffer)
      return matchNodeContext(this.node.parent, context);
    let { buffer } = this.buffer, { types } = buffer.set;
    for (let i = context.length - 1, d = this.stack.length - 1;i >= 0; d--) {
      if (d < 0)
        return matchNodeContext(this._tree, context, i);
      let type = types[buffer.buffer[this.stack[d]]];
      if (!type.isAnonymous) {
        if (context[i] && context[i] != type.name)
          return false;
        i--;
      }
    }
    return true;
  }
}
function hasChild(tree) {
  return tree.children.some((ch) => ch instanceof TreeBuffer || !ch.type.isAnonymous || hasChild(ch));
}
function buildTree(data) {
  var _a;
  let { buffer, nodeSet, maxBufferLength = DefaultBufferLength, reused = [], minRepeatType = nodeSet.types.length } = data;
  let cursor = Array.isArray(buffer) ? new FlatBufferCursor(buffer, buffer.length) : buffer;
  let types = nodeSet.types;
  let contextHash = 0, lookAhead = 0;
  function takeNode(parentStart, minPos, children, positions, inRepeat, depth) {
    let { id, start, end, size } = cursor;
    if (size < 0) {
      cursor.next();
      if (size == -1) {
        let node = reused[id];
        children.push(node);
        positions.push(start - parentStart);
        return;
      } else if (size == -3) {
        contextHash = id;
        return;
      } else if (size == -4) {
        lookAhead = id;
        return;
      } else {
        throw new RangeError(`Unrecognized record size: ${size}`);
      }
    }
    let type = types[id], node, buffer;
    let startPos = start - parentStart;
    if (end - start <= maxBufferLength && (buffer = findBufferSize(cursor.pos - minPos, inRepeat))) {
      let data = new Uint16Array(buffer.size - buffer.skip);
      let endPos = cursor.pos - buffer.size, index = data.length;
      while (cursor.pos > endPos)
        index = copyToBuffer(buffer.start, data, index);
      node = new TreeBuffer(data, end - buffer.start, nodeSet);
      startPos = buffer.start - parentStart;
    } else {
      let lookAheadAtStart = lookAhead, contextAtStart = contextHash;
      let endPos = cursor.pos - size;
      cursor.next();
      let localChildren = [], localPositions = [];
      let localInRepeat = id >= minRepeatType ? id : -1;
      let lastGroup = 0, lastEnd = end, groupLookAhead = lookAheadAtStart;
      while (cursor.pos > endPos) {
        if (localInRepeat >= 0 && cursor.id == localInRepeat && cursor.size >= 0) {
          if (cursor.end <= lastEnd - maxBufferLength) {
            makeRepeatLeaf(localChildren, localPositions, start, lastGroup, cursor.end, lastEnd, localInRepeat, groupLookAhead, contextHash);
            lastGroup = localChildren.length;
            lastEnd = cursor.end;
            groupLookAhead = lookAhead;
          }
          cursor.next();
        } else if (depth > 2500) {
          takeFlatNode(start, endPos, localChildren, localPositions);
        } else {
          if (localInRepeat >= 0 && cursor.size == -1 && reused[cursor.id].type == nodeSet.types[localInRepeat]) {
            if (lastGroup < localChildren.length)
              makeRepeatLeaf(localChildren, localPositions, start, lastGroup, cursor.end, lastEnd, localInRepeat, groupLookAhead, contextHash);
            lastGroup = localChildren.length + 1;
            lastEnd = cursor.start;
            groupLookAhead = lookAhead;
          }
          takeNode(start, endPos, localChildren, localPositions, localInRepeat, depth + 1);
        }
      }
      if (localInRepeat >= 0 && lastGroup > 0 && lastGroup < localChildren.length)
        makeRepeatLeaf(localChildren, localPositions, start, lastGroup, start, lastEnd, localInRepeat, groupLookAhead, contextHash);
      localChildren.reverse();
      localPositions.reverse();
      if (localInRepeat > -1 && lastGroup > 0) {
        let make = makeBalanced(type);
        node = balanceRange(type, localChildren, localPositions, 0, localChildren.length, 0, end - start, make, make);
      } else {
        node = makeTree(type, localChildren, localPositions, end - start, lookAheadAtStart - end, contextAtStart);
      }
    }
    children.push(node);
    positions.push(startPos);
  }
  function takeFlatNode(parentStart, minPos, children, positions) {
    let nodes = [];
    let nodeCount = 0, stopAt = -1;
    while (cursor.pos > minPos) {
      let { id, start, end, size } = cursor;
      if (size > 4) {
        cursor.next();
      } else if (stopAt > -1 && start < stopAt) {
        break;
      } else {
        if (stopAt < 0)
          stopAt = end - maxBufferLength;
        nodes.push(id, start, end);
        nodeCount++;
        cursor.next();
      }
    }
    if (nodeCount) {
      let buffer = new Uint16Array(nodeCount * 4);
      let start = nodes[nodes.length - 2];
      for (let i = nodes.length - 3, j = 0;i >= 0; i -= 3) {
        buffer[j++] = nodes[i];
        buffer[j++] = nodes[i + 1] - start;
        buffer[j++] = nodes[i + 2] - start;
        buffer[j++] = j;
      }
      children.push(new TreeBuffer(buffer, nodes[2] - start, nodeSet));
      positions.push(start - parentStart);
    }
  }
  function makeBalanced(type) {
    return (children, positions, length) => {
      var _a;
      let lookAhead = 0, lastI = children.length - 1, last, lookAheadProp;
      if (lastI >= 0 && (last = children[lastI]) instanceof Tree) {
        if (!lastI && last.type == type && last.length == length)
          return last;
        if (lookAheadProp = last.prop(NodeProp.lookAhead))
          lookAhead = positions[lastI] + last.length + lookAheadProp - length;
      }
      let contextHash = 0;
      for (let i = 0;i < children.length; i++)
        if (children[i] instanceof Tree) {
          contextHash = (_a = children[i].prop(NodeProp.contextHash)) !== null && _a !== undefined ? _a : 0;
          break;
        }
      return makeTree(type, children, positions, length, lookAhead, contextHash);
    };
  }
  function makeRepeatLeaf(children, positions, base, i, from, to, type, lookAhead, contextHash) {
    let localChildren = [], localPositions = [];
    while (children.length > i) {
      localChildren.push(children.pop());
      localPositions.push(positions.pop() + base - from);
    }
    children.push(makeTree(nodeSet.types[type], localChildren, localPositions, to - from, lookAhead - to, contextHash));
    positions.push(from - base);
  }
  function makeTree(type, children, positions, length, lookAhead, contextHash, props) {
    if (contextHash) {
      let pair = [NodeProp.contextHash, contextHash];
      props = props ? [pair].concat(props) : [pair];
    }
    if (lookAhead > 25) {
      let pair = [NodeProp.lookAhead, lookAhead];
      props = props ? [pair].concat(props) : [pair];
    }
    return new Tree(type, children, positions, length, props);
  }
  function findBufferSize(maxSize, inRepeat) {
    let fork = cursor.fork();
    let size = 0, start = 0, skip = 0, minStart = fork.end - maxBufferLength;
    let result = { size: 0, start: 0, skip: 0 };
    scan:
      for (let minPos = fork.pos - maxSize;fork.pos > minPos; ) {
        let nodeSize = fork.size;
        if (fork.id == inRepeat && nodeSize >= 0) {
          result.size = size;
          result.start = start;
          result.skip = skip;
          skip += 4;
          size += 4;
          fork.next();
          continue;
        }
        let startPos = fork.pos - nodeSize;
        if (nodeSize < 0 || startPos < minPos || fork.start < minStart)
          break;
        let localSkipped = fork.id >= minRepeatType ? 4 : 0;
        let nodeStart = fork.start;
        fork.next();
        while (fork.pos > startPos) {
          if (fork.size < 0) {
            if (fork.size == -3 || fork.size == -4)
              localSkipped += 4;
            else
              break scan;
          } else if (fork.id >= minRepeatType) {
            localSkipped += 4;
          }
          fork.next();
        }
        start = nodeStart;
        size += nodeSize;
        skip += localSkipped;
      }
    if (inRepeat < 0 || size == maxSize) {
      result.size = size;
      result.start = start;
      result.skip = skip;
    }
    return result.size > 4 ? result : undefined;
  }
  function copyToBuffer(bufferStart, buffer, index) {
    let { id, start, end, size } = cursor;
    cursor.next();
    if (size >= 0 && id < minRepeatType) {
      let startIndex = index;
      if (size > 4) {
        let endPos = cursor.pos - (size - 4);
        while (cursor.pos > endPos)
          index = copyToBuffer(bufferStart, buffer, index);
      }
      buffer[--index] = startIndex;
      buffer[--index] = end - bufferStart;
      buffer[--index] = start - bufferStart;
      buffer[--index] = id;
    } else if (size == -3) {
      contextHash = id;
    } else if (size == -4) {
      lookAhead = id;
    }
    return index;
  }
  let children = [], positions = [];
  while (cursor.pos > 0)
    takeNode(data.start || 0, data.bufferStart || 0, children, positions, -1, 0);
  let length = (_a = data.length) !== null && _a !== undefined ? _a : children.length ? positions[0] + children[0].length : 0;
  return new Tree(types[data.topID], children.reverse(), positions.reverse(), length);
}
var nodeSizeCache = new WeakMap;
function nodeSize(balanceType, node) {
  if (!balanceType.isAnonymous || node instanceof TreeBuffer || node.type != balanceType)
    return 1;
  let size = nodeSizeCache.get(node);
  if (size == null) {
    size = 1;
    for (let child of node.children) {
      if (child.type != balanceType || !(child instanceof Tree)) {
        size = 1;
        break;
      }
      size += nodeSize(balanceType, child);
    }
    nodeSizeCache.set(node, size);
  }
  return size;
}
function balanceRange(balanceType, children, positions, from, to, start, length, mkTop, mkTree) {
  let total = 0;
  for (let i = from;i < to; i++)
    total += nodeSize(balanceType, children[i]);
  let maxChild = Math.ceil(total * 1.5 / 8);
  let localChildren = [], localPositions = [];
  function divide(children, positions, from, to, offset) {
    for (let i = from;i < to; ) {
      let groupFrom = i, groupStart = positions[i], groupSize = nodeSize(balanceType, children[i]);
      i++;
      for (;i < to; i++) {
        let nextSize = nodeSize(balanceType, children[i]);
        if (groupSize + nextSize >= maxChild)
          break;
        groupSize += nextSize;
      }
      if (i == groupFrom + 1) {
        if (groupSize > maxChild) {
          let only = children[groupFrom];
          divide(only.children, only.positions, 0, only.children.length, positions[groupFrom] + offset);
          continue;
        }
        localChildren.push(children[groupFrom]);
      } else {
        let length = positions[i - 1] + children[i - 1].length - groupStart;
        localChildren.push(balanceRange(balanceType, children, positions, groupFrom, i, groupStart, length, null, mkTree));
      }
      localPositions.push(groupStart + offset - start);
    }
  }
  divide(children, positions, from, to, 0);
  return (mkTop || mkTree)(localChildren, localPositions, length);
}
class TreeFragment {
  constructor(from, to, tree, offset, openStart = false, openEnd = false) {
    this.from = from;
    this.to = to;
    this.tree = tree;
    this.offset = offset;
    this.open = (openStart ? 1 : 0) | (openEnd ? 2 : 0);
  }
  get openStart() {
    return (this.open & 1) > 0;
  }
  get openEnd() {
    return (this.open & 2) > 0;
  }
  static addTree(tree, fragments = [], partial = false) {
    let result = [new TreeFragment(0, tree.length, tree, 0, false, partial)];
    for (let f of fragments)
      if (f.to > tree.length)
        result.push(f);
    return result;
  }
  static applyChanges(fragments, changes, minGap = 128) {
    if (!changes.length)
      return fragments;
    let result = [];
    let fI = 1, nextF = fragments.length ? fragments[0] : null;
    for (let cI = 0, pos = 0, off = 0;; cI++) {
      let nextC = cI < changes.length ? changes[cI] : null;
      let nextPos = nextC ? nextC.fromA : 1e9;
      if (nextPos - pos >= minGap)
        while (nextF && nextF.from < nextPos) {
          let cut = nextF;
          if (pos >= cut.from || nextPos <= cut.to || off) {
            let fFrom = Math.max(cut.from, pos) - off, fTo = Math.min(cut.to, nextPos) - off;
            cut = fFrom >= fTo ? null : new TreeFragment(fFrom, fTo, cut.tree, cut.offset + off, cut.openStart || cI > 0, cut.openEnd || !!nextC);
          }
          if (cut)
            result.push(cut);
          if (nextF.to > nextPos)
            break;
          nextF = fI < fragments.length ? fragments[fI++] : null;
        }
      if (!nextC)
        break;
      pos = nextC.toA;
      off = nextC.toA - nextC.toB;
    }
    return result;
  }
}

class Parser {
  startParse(input, fragments, ranges) {
    if (typeof input == "string")
      input = new StringInput(input);
    ranges = !ranges ? [new Range2(0, input.length)] : ranges.length ? ranges.map((r) => new Range2(r.from, r.to)) : [new Range2(0, 0)];
    return this.createParse(input, fragments || [], ranges);
  }
  parse(input, fragments, ranges) {
    let parse = this.startParse(input, fragments, ranges);
    for (;; ) {
      let done = parse.advance();
      if (done)
        return done;
    }
  }
}

class StringInput {
  constructor(string) {
    this.string = string;
  }
  get length() {
    return this.string.length;
  }
  chunk(from) {
    return this.string.slice(from);
  }
  get lineChunks() {
    return false;
  }
  read(from, to) {
    return this.string.slice(from, to);
  }
}
var stoppedInner = new NodeProp({ perNode: true });

// node_modules/@lezer/highlight/dist/index.js
var nextTagID = 0;

class Tag {
  constructor(name, set, base, modified) {
    this.name = name;
    this.set = set;
    this.base = base;
    this.modified = modified;
    this.id = nextTagID++;
  }
  toString() {
    let { name } = this;
    for (let mod of this.modified)
      if (mod.name)
        name = `${mod.name}(${name})`;
    return name;
  }
  static define(nameOrParent, parent) {
    let name = typeof nameOrParent == "string" ? nameOrParent : "?";
    if (nameOrParent instanceof Tag)
      parent = nameOrParent;
    if (parent === null || parent === undefined ? undefined : parent.base)
      throw new Error("Can not derive from a modified tag");
    let tag = new Tag(name, [], null, []);
    tag.set.push(tag);
    if (parent)
      for (let t of parent.set)
        tag.set.push(t);
    return tag;
  }
  static defineModifier(name) {
    let mod = new Modifier(name);
    return (tag) => {
      if (tag.modified.indexOf(mod) > -1)
        return tag;
      return Modifier.get(tag.base || tag, tag.modified.concat(mod).sort((a, b) => a.id - b.id));
    };
  }
}
var nextModifierID = 0;

class Modifier {
  constructor(name) {
    this.name = name;
    this.instances = [];
    this.id = nextModifierID++;
  }
  static get(base, mods) {
    if (!mods.length)
      return base;
    let exists = mods[0].instances.find((t) => t.base == base && sameArray2(mods, t.modified));
    if (exists)
      return exists;
    let set = [], tag = new Tag(base.name, set, base, mods);
    for (let m of mods)
      m.instances.push(tag);
    let configs = powerSet(mods);
    for (let parent of base.set)
      if (!parent.modified.length)
        for (let config of configs)
          set.push(Modifier.get(parent, config));
    return tag;
  }
}
function sameArray2(a, b) {
  return a.length == b.length && a.every((x, i) => x == b[i]);
}
function powerSet(array) {
  let sets = [[]];
  for (let i = 0;i < array.length; i++) {
    for (let j = 0, e = sets.length;j < e; j++) {
      sets.push(sets[j].concat(array[i]));
    }
  }
  return sets.sort((a, b) => b.length - a.length);
}
function styleTags(spec) {
  let byName = Object.create(null);
  for (let prop in spec) {
    let tags = spec[prop];
    if (!Array.isArray(tags))
      tags = [tags];
    for (let part of prop.split(" "))
      if (part) {
        let pieces = [], mode = 2, rest = part;
        for (let pos = 0;; ) {
          if (rest == "..." && pos > 0 && pos + 3 == part.length) {
            mode = 1;
            break;
          }
          let m = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(rest);
          if (!m)
            throw new RangeError("Invalid path: " + part);
          pieces.push(m[0] == "*" ? "" : m[0][0] == '"' ? JSON.parse(m[0]) : m[0]);
          pos += m[0].length;
          if (pos == part.length)
            break;
          let next = part[pos++];
          if (pos == part.length && next == "!") {
            mode = 0;
            break;
          }
          if (next != "/")
            throw new RangeError("Invalid path: " + part);
          rest = part.slice(pos);
        }
        let last = pieces.length - 1, inner = pieces[last];
        if (!inner)
          throw new RangeError("Invalid path: " + part);
        let rule = new Rule(tags, mode, last > 0 ? pieces.slice(0, last) : null);
        byName[inner] = rule.sort(byName[inner]);
      }
  }
  return ruleNodeProp.add(byName);
}
var ruleNodeProp = new NodeProp({
  combine(a, b) {
    let cur, root, take;
    while (a || b) {
      if (!a || b && a.depth <= b.depth) {
        take = b;
        b = b.next;
      } else {
        take = a;
        a = a.next;
      }
      if (cur && cur.mode == take.mode && !take.context && !cur.context)
        continue;
      let copy = new Rule(take.tags, take.mode, take.context);
      if (cur)
        cur.next = copy;
      else
        root = copy;
      cur = copy;
    }
    return root;
  }
});

class Rule {
  constructor(tags, mode, context, next) {
    this.tags = tags;
    this.mode = mode;
    this.context = context;
    this.next = next;
  }
  get opaque() {
    return this.mode == 0;
  }
  get inherit() {
    return this.mode == 1;
  }
  sort(other) {
    if (!other || other.depth < this.depth) {
      this.next = other;
      return this;
    }
    other.next = this.sort(other.next);
    return other;
  }
  get depth() {
    return this.context ? this.context.length : 0;
  }
}
Rule.empty = new Rule([], 2, null);
function tagHighlighter(tags, options) {
  let map = Object.create(null);
  for (let style of tags) {
    if (!Array.isArray(style.tag))
      map[style.tag.id] = style.class;
    else
      for (let tag of style.tag)
        map[tag.id] = style.class;
  }
  let { scope, all = null } = options || {};
  return {
    style: (tags) => {
      let cls = all;
      for (let tag of tags) {
        for (let sub of tag.set) {
          let tagClass = map[sub.id];
          if (tagClass) {
            cls = cls ? cls + " " + tagClass : tagClass;
            break;
          }
        }
      }
      return cls;
    },
    scope
  };
}
function highlightTags(highlighters, tags) {
  let result = null;
  for (let highlighter of highlighters) {
    let value = highlighter.style(tags);
    if (value)
      result = result ? result + " " + value : value;
  }
  return result;
}
function highlightTree(tree, highlighter, putStyle, from = 0, to = tree.length) {
  let builder = new HighlightBuilder(from, Array.isArray(highlighter) ? highlighter : [highlighter], putStyle);
  builder.highlightRange(tree.cursor(), from, to, "", builder.highlighters);
  builder.flush(to);
}
class HighlightBuilder {
  constructor(at, highlighters, span) {
    this.at = at;
    this.highlighters = highlighters;
    this.span = span;
    this.class = "";
  }
  startSpan(at, cls) {
    if (cls != this.class) {
      this.flush(at);
      if (at > this.at)
        this.at = at;
      this.class = cls;
    }
  }
  flush(to) {
    if (to > this.at && this.class)
      this.span(this.at, to, this.class);
  }
  highlightRange(cursor, from, to, inheritedClass, highlighters) {
    let { type, from: start, to: end } = cursor;
    if (start >= to || end <= from)
      return;
    if (type.isTop)
      highlighters = this.highlighters.filter((h) => !h.scope || h.scope(type));
    let cls = inheritedClass;
    let rule = getStyleTags(cursor) || Rule.empty;
    let tagCls = highlightTags(highlighters, rule.tags);
    if (tagCls) {
      if (cls)
        cls += " ";
      cls += tagCls;
      if (rule.mode == 1)
        inheritedClass += (inheritedClass ? " " : "") + tagCls;
    }
    this.startSpan(Math.max(from, start), cls);
    if (rule.opaque)
      return;
    let mounted = cursor.tree && cursor.tree.prop(NodeProp.mounted);
    if (mounted && mounted.overlay) {
      let inner = cursor.node.enter(mounted.overlay[0].from + start, 1);
      let innerHighlighters = this.highlighters.filter((h) => !h.scope || h.scope(mounted.tree.type));
      let hasChild = cursor.firstChild();
      for (let i = 0, pos = start;; i++) {
        let next = i < mounted.overlay.length ? mounted.overlay[i] : null;
        let nextPos = next ? next.from + start : end;
        let rangeFrom = Math.max(from, pos), rangeTo = Math.min(to, nextPos);
        if (rangeFrom < rangeTo && hasChild) {
          while (cursor.from < rangeTo) {
            this.highlightRange(cursor, rangeFrom, rangeTo, inheritedClass, highlighters);
            this.startSpan(Math.min(rangeTo, cursor.to), cls);
            if (cursor.to >= nextPos || !cursor.nextSibling())
              break;
          }
        }
        if (!next || nextPos > to)
          break;
        pos = next.to + start;
        if (pos > from) {
          this.highlightRange(inner.cursor(), Math.max(from, next.from + start), Math.min(to, pos), "", innerHighlighters);
          this.startSpan(Math.min(to, pos), cls);
        }
      }
      if (hasChild)
        cursor.parent();
    } else if (cursor.firstChild()) {
      if (mounted)
        inheritedClass = "";
      do {
        if (cursor.to <= from)
          continue;
        if (cursor.from >= to)
          break;
        this.highlightRange(cursor, from, to, inheritedClass, highlighters);
        this.startSpan(Math.min(to, cursor.to), cls);
      } while (cursor.nextSibling());
      cursor.parent();
    }
  }
}
function getStyleTags(node) {
  let rule = node.type.prop(ruleNodeProp);
  while (rule && rule.context && !node.matchContext(rule.context))
    rule = rule.next;
  return rule || null;
}
var t = Tag.define;
var comment = t();
var name = t();
var typeName = t(name);
var propertyName = t(name);
var literal = t();
var string = t(literal);
var number = t(literal);
var content = t();
var heading = t(content);
var keyword = t();
var operator = t();
var punctuation = t();
var bracket = t(punctuation);
var meta = t();
var tags = {
  comment,
  lineComment: t(comment),
  blockComment: t(comment),
  docComment: t(comment),
  name,
  variableName: t(name),
  typeName,
  tagName: t(typeName),
  propertyName,
  attributeName: t(propertyName),
  className: t(name),
  labelName: t(name),
  namespace: t(name),
  macroName: t(name),
  literal,
  string,
  docString: t(string),
  character: t(string),
  attributeValue: t(string),
  number,
  integer: t(number),
  float: t(number),
  bool: t(literal),
  regexp: t(literal),
  escape: t(literal),
  color: t(literal),
  url: t(literal),
  keyword,
  self: t(keyword),
  null: t(keyword),
  atom: t(keyword),
  unit: t(keyword),
  modifier: t(keyword),
  operatorKeyword: t(keyword),
  controlKeyword: t(keyword),
  definitionKeyword: t(keyword),
  moduleKeyword: t(keyword),
  operator,
  derefOperator: t(operator),
  arithmeticOperator: t(operator),
  logicOperator: t(operator),
  bitwiseOperator: t(operator),
  compareOperator: t(operator),
  updateOperator: t(operator),
  definitionOperator: t(operator),
  typeOperator: t(operator),
  controlOperator: t(operator),
  punctuation,
  separator: t(punctuation),
  bracket,
  angleBracket: t(bracket),
  squareBracket: t(bracket),
  paren: t(bracket),
  brace: t(bracket),
  content,
  heading,
  heading1: t(heading),
  heading2: t(heading),
  heading3: t(heading),
  heading4: t(heading),
  heading5: t(heading),
  heading6: t(heading),
  contentSeparator: t(content),
  list: t(content),
  quote: t(content),
  emphasis: t(content),
  strong: t(content),
  link: t(content),
  monospace: t(content),
  strikethrough: t(content),
  inserted: t(),
  deleted: t(),
  changed: t(),
  invalid: t(),
  meta,
  documentMeta: t(meta),
  annotation: t(meta),
  processingInstruction: t(meta),
  definition: Tag.defineModifier("definition"),
  constant: Tag.defineModifier("constant"),
  function: Tag.defineModifier("function"),
  standard: Tag.defineModifier("standard"),
  local: Tag.defineModifier("local"),
  special: Tag.defineModifier("special")
};
for (let name in tags) {
  let val = tags[name];
  if (val instanceof Tag)
    val.name = name;
}
var classHighlighter = tagHighlighter([
  { tag: tags.link, class: "tok-link" },
  { tag: tags.heading, class: "tok-heading" },
  { tag: tags.emphasis, class: "tok-emphasis" },
  { tag: tags.strong, class: "tok-strong" },
  { tag: tags.keyword, class: "tok-keyword" },
  { tag: tags.atom, class: "tok-atom" },
  { tag: tags.bool, class: "tok-bool" },
  { tag: tags.url, class: "tok-url" },
  { tag: tags.labelName, class: "tok-labelName" },
  { tag: tags.inserted, class: "tok-inserted" },
  { tag: tags.deleted, class: "tok-deleted" },
  { tag: tags.literal, class: "tok-literal" },
  { tag: tags.string, class: "tok-string" },
  { tag: tags.number, class: "tok-number" },
  { tag: [tags.regexp, tags.escape, tags.special(tags.string)], class: "tok-string2" },
  { tag: tags.variableName, class: "tok-variableName" },
  { tag: tags.local(tags.variableName), class: "tok-variableName tok-local" },
  { tag: tags.definition(tags.variableName), class: "tok-variableName tok-definition" },
  { tag: tags.special(tags.variableName), class: "tok-variableName2" },
  { tag: tags.definition(tags.propertyName), class: "tok-propertyName tok-definition" },
  { tag: tags.typeName, class: "tok-typeName" },
  { tag: tags.namespace, class: "tok-namespace" },
  { tag: tags.className, class: "tok-className" },
  { tag: tags.macroName, class: "tok-macroName" },
  { tag: tags.propertyName, class: "tok-propertyName" },
  { tag: tags.operator, class: "tok-operator" },
  { tag: tags.comment, class: "tok-comment" },
  { tag: tags.meta, class: "tok-meta" },
  { tag: tags.invalid, class: "tok-invalid" },
  { tag: tags.punctuation, class: "tok-punctuation" }
]);

// node_modules/@codemirror/streamparser/dist/index.js
function countCol(string, end, tabSize, startIndex = 0, startValue = 0) {
  if (end == null) {
    end = string.search(/[^\s\u00a0]/);
    if (end == -1)
      end = string.length;
  }
  let n = startValue;
  for (let i = startIndex;i < end; i++) {
    if (string.charCodeAt(i) == 9)
      n += tabSize - n % tabSize;
    else
      n++;
  }
  return n;
}

class StringStream {
  constructor(string, tabSize, indentUnit, overrideIndent) {
    this.string = string;
    this.tabSize = tabSize;
    this.indentUnit = indentUnit;
    this.overrideIndent = overrideIndent;
    this.pos = 0;
    this.start = 0;
    this.lastColumnPos = 0;
    this.lastColumnValue = 0;
  }
  eol() {
    return this.pos >= this.string.length;
  }
  sol() {
    return this.pos == 0;
  }
  peek() {
    return this.string.charAt(this.pos) || undefined;
  }
  next() {
    if (this.pos < this.string.length)
      return this.string.charAt(this.pos++);
  }
  eat(match) {
    let ch = this.string.charAt(this.pos);
    let ok;
    if (typeof match == "string")
      ok = ch == match;
    else
      ok = ch && (match instanceof RegExp ? match.test(ch) : match(ch));
    if (ok) {
      ++this.pos;
      return ch;
    }
  }
  eatWhile(match) {
    let start = this.pos;
    while (this.eat(match)) {}
    return this.pos > start;
  }
  eatSpace() {
    let start = this.pos;
    while (/[\s\u00a0]/.test(this.string.charAt(this.pos)))
      ++this.pos;
    return this.pos > start;
  }
  skipToEnd() {
    this.pos = this.string.length;
  }
  skipTo(ch) {
    let found = this.string.indexOf(ch, this.pos);
    if (found > -1) {
      this.pos = found;
      return true;
    }
  }
  backUp(n) {
    this.pos -= n;
  }
  column() {
    if (this.lastColumnPos < this.start) {
      this.lastColumnValue = countCol(this.string, this.start, this.tabSize, this.lastColumnPos, this.lastColumnValue);
      this.lastColumnPos = this.start;
    }
    return this.lastColumnValue;
  }
  indentation() {
    var _a;
    return (_a = this.overrideIndent) !== null && _a !== undefined ? _a : countCol(this.string, null, this.tabSize);
  }
  match(pattern, consume, caseInsensitive) {
    if (typeof pattern == "string") {
      let cased = (str) => caseInsensitive ? str.toLowerCase() : str;
      let substr = this.string.substr(this.pos, pattern.length);
      if (cased(substr) == cased(pattern)) {
        if (consume !== false)
          this.pos += pattern.length;
        return true;
      } else
        return null;
    } else {
      let match = this.string.slice(this.pos).match(pattern);
      if (match && match.index > 0)
        return null;
      if (match && consume !== false)
        this.pos += match[0].length;
      return match;
    }
  }
  current() {
    return this.string.slice(this.start, this.pos);
  }
}

// node_modules/@codemirror/language/dist/index.js
var _a;
var languageDataProp = /* @__PURE__ */ new NodeProp;
function defineLanguageFacet(baseData) {
  return Facet.define({
    combine: baseData ? (values) => values.concat(baseData) : undefined
  });
}
var sublanguageProp = /* @__PURE__ */ new NodeProp;

class Language {
  constructor(data, parser, extraExtensions = [], name = "") {
    this.data = data;
    this.name = name;
    if (!EditorState.prototype.hasOwnProperty("tree"))
      Object.defineProperty(EditorState.prototype, "tree", { get() {
        return syntaxTree(this);
      } });
    this.parser = parser;
    this.extension = [
      language.of(this),
      EditorState.languageData.of((state, pos, side) => {
        let top = topNodeAt(state, pos, side), data = top.type.prop(languageDataProp);
        if (!data)
          return [];
        let base = state.facet(data), sub = top.type.prop(sublanguageProp);
        if (sub) {
          let innerNode = top.resolve(pos - top.from, side);
          for (let sublang of sub)
            if (sublang.test(innerNode, state)) {
              let data = state.facet(sublang.facet);
              return sublang.type == "replace" ? data : data.concat(base);
            }
        }
        return base;
      })
    ].concat(extraExtensions);
  }
  isActiveAt(state, pos, side = -1) {
    return topNodeAt(state, pos, side).type.prop(languageDataProp) == this.data;
  }
  findRegions(state) {
    let lang = state.facet(language);
    if ((lang === null || lang === undefined ? undefined : lang.data) == this.data)
      return [{ from: 0, to: state.doc.length }];
    if (!lang || !lang.allowsNesting)
      return [];
    let result = [];
    let explore = (tree, from) => {
      if (tree.prop(languageDataProp) == this.data) {
        result.push({ from, to: from + tree.length });
        return;
      }
      let mount = tree.prop(NodeProp.mounted);
      if (mount) {
        if (mount.tree.prop(languageDataProp) == this.data) {
          if (mount.overlay)
            for (let r of mount.overlay)
              result.push({ from: r.from + from, to: r.to + from });
          else
            result.push({ from, to: from + tree.length });
          return;
        } else if (mount.overlay) {
          let size = result.length;
          explore(mount.tree, mount.overlay[0].from + from);
          if (result.length > size)
            return;
        }
      }
      for (let i = 0;i < tree.children.length; i++) {
        let ch = tree.children[i];
        if (ch instanceof Tree)
          explore(ch, tree.positions[i] + from);
      }
    };
    explore(syntaxTree(state), 0);
    return result;
  }
  get allowsNesting() {
    return true;
  }
}
Language.setState = /* @__PURE__ */ StateEffect.define();
function topNodeAt(state, pos, side) {
  let topLang = state.facet(language), tree = syntaxTree(state).topNode;
  if (!topLang || topLang.allowsNesting) {
    for (let node = tree;node; node = node.enter(pos, side, IterMode.ExcludeBuffers | IterMode.EnterBracketed))
      if (node.type.isTop)
        tree = node;
  }
  return tree;
}
function syntaxTree(state) {
  let field = state.field(Language.state, false);
  return field ? field.tree : Tree.empty;
}
class DocInput {
  constructor(doc) {
    this.doc = doc;
    this.cursorPos = 0;
    this.string = "";
    this.cursor = doc.iter();
  }
  get length() {
    return this.doc.length;
  }
  syncTo(pos) {
    this.string = this.cursor.next(pos - this.cursorPos).value;
    this.cursorPos = pos + this.string.length;
    return this.cursorPos - this.string.length;
  }
  chunk(pos) {
    this.syncTo(pos);
    return this.string;
  }
  get lineChunks() {
    return true;
  }
  read(from, to) {
    let stringStart = this.cursorPos - this.string.length;
    if (from < stringStart || to >= this.cursorPos)
      return this.doc.sliceString(from, to);
    else
      return this.string.slice(from - stringStart, to - stringStart);
  }
}
var currentContext = null;

class ParseContext {
  constructor(parser, state, fragments = [], tree, treeLen, viewport, skipped, scheduleOn) {
    this.parser = parser;
    this.state = state;
    this.fragments = fragments;
    this.tree = tree;
    this.treeLen = treeLen;
    this.viewport = viewport;
    this.skipped = skipped;
    this.scheduleOn = scheduleOn;
    this.parse = null;
    this.tempSkipped = [];
  }
  static create(parser, state, viewport) {
    return new ParseContext(parser, state, [], Tree.empty, 0, viewport, [], null);
  }
  startParse() {
    return this.parser.startParse(new DocInput(this.state.doc), this.fragments);
  }
  work(until, upto) {
    if (upto != null && upto >= this.state.doc.length)
      upto = undefined;
    if (this.tree != Tree.empty && this.isDone(upto !== null && upto !== undefined ? upto : this.state.doc.length)) {
      this.takeTree();
      return true;
    }
    return this.withContext(() => {
      var _a;
      if (typeof until == "number") {
        let endTime = Date.now() + until;
        until = () => Date.now() > endTime;
      }
      if (!this.parse)
        this.parse = this.startParse();
      if (upto != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > upto) && upto < this.state.doc.length)
        this.parse.stopAt(upto);
      for (;; ) {
        let done = this.parse.advance();
        if (done) {
          this.fragments = this.withoutTempSkipped(TreeFragment.addTree(done, this.fragments, this.parse.stoppedAt != null));
          this.treeLen = (_a = this.parse.stoppedAt) !== null && _a !== undefined ? _a : this.state.doc.length;
          this.tree = done;
          this.parse = null;
          if (this.treeLen < (upto !== null && upto !== undefined ? upto : this.state.doc.length))
            this.parse = this.startParse();
          else
            return true;
        }
        if (until())
          return false;
      }
    });
  }
  takeTree() {
    let pos, tree;
    if (this.parse && (pos = this.parse.parsedPos) >= this.treeLen) {
      if (this.parse.stoppedAt == null || this.parse.stoppedAt > pos)
        this.parse.stopAt(pos);
      this.withContext(() => {
        while (!(tree = this.parse.advance())) {}
      });
      this.treeLen = pos;
      this.tree = tree;
      this.fragments = this.withoutTempSkipped(TreeFragment.addTree(this.tree, this.fragments, true));
      this.parse = null;
    }
  }
  withContext(f) {
    let prev = currentContext;
    currentContext = this;
    try {
      return f();
    } finally {
      currentContext = prev;
    }
  }
  withoutTempSkipped(fragments) {
    for (let r;r = this.tempSkipped.pop(); )
      fragments = cutFragments(fragments, r.from, r.to);
    return fragments;
  }
  changes(changes, newState) {
    let { fragments, tree, treeLen, viewport, skipped } = this;
    this.takeTree();
    if (!changes.empty) {
      let ranges = [];
      changes.iterChangedRanges((fromA, toA, fromB, toB) => ranges.push({ fromA, toA, fromB, toB }));
      fragments = TreeFragment.applyChanges(fragments, ranges);
      tree = Tree.empty;
      treeLen = 0;
      viewport = { from: changes.mapPos(viewport.from, -1), to: changes.mapPos(viewport.to, 1) };
      if (this.skipped.length) {
        skipped = [];
        for (let r of this.skipped) {
          let from = changes.mapPos(r.from, 1), to = changes.mapPos(r.to, -1);
          if (from < to)
            skipped.push({ from, to });
        }
      }
    }
    return new ParseContext(this.parser, newState, fragments, tree, treeLen, viewport, skipped, this.scheduleOn);
  }
  updateViewport(viewport) {
    if (this.viewport.from == viewport.from && this.viewport.to == viewport.to)
      return false;
    this.viewport = viewport;
    let startLen = this.skipped.length;
    for (let i = 0;i < this.skipped.length; i++) {
      let { from, to } = this.skipped[i];
      if (from < viewport.to && to > viewport.from) {
        this.fragments = cutFragments(this.fragments, from, to);
        this.skipped.splice(i--, 1);
      }
    }
    if (this.skipped.length >= startLen)
      return false;
    this.reset();
    return true;
  }
  reset() {
    if (this.parse) {
      this.takeTree();
      this.parse = null;
    }
  }
  skipUntilInView(from, to) {
    this.skipped.push({ from, to });
  }
  static getSkippingParser(until) {
    return new class extends Parser {
      createParse(input, fragments, ranges) {
        let from = ranges[0].from, to = ranges[ranges.length - 1].to;
        let parser = {
          parsedPos: from,
          advance() {
            let cx = currentContext;
            if (cx) {
              for (let r of ranges)
                cx.tempSkipped.push(r);
              if (until)
                cx.scheduleOn = cx.scheduleOn ? Promise.all([cx.scheduleOn, until]) : until;
            }
            this.parsedPos = to;
            return new Tree(NodeType.none, [], [], to - from);
          },
          stoppedAt: null,
          stopAt() {}
        };
        return parser;
      }
    };
  }
  isDone(upto) {
    upto = Math.min(upto, this.state.doc.length);
    let frags = this.fragments;
    return this.treeLen >= upto && frags.length && frags[0].from == 0 && frags[0].to >= upto;
  }
  static get() {
    return currentContext;
  }
}
function cutFragments(fragments, from, to) {
  return TreeFragment.applyChanges(fragments, [{ fromA: from, toA: to, fromB: from, toB: to }]);
}

class LanguageState {
  constructor(context) {
    this.context = context;
    this.tree = context.tree;
  }
  apply(tr) {
    if (!tr.docChanged && this.tree == this.context.tree)
      return this;
    let newCx = this.context.changes(tr.changes, tr.state);
    let upto = this.context.treeLen == tr.startState.doc.length ? undefined : Math.max(tr.changes.mapPos(this.context.treeLen), newCx.viewport.to);
    if (!newCx.work(20, upto))
      newCx.takeTree();
    return new LanguageState(newCx);
  }
  static init(state) {
    let vpTo = Math.min(3000, state.doc.length);
    let parseState = ParseContext.create(state.facet(language).parser, state, { from: 0, to: vpTo });
    if (!parseState.work(20, vpTo))
      parseState.takeTree();
    return new LanguageState(parseState);
  }
}
Language.state = /* @__PURE__ */ StateField.define({
  create: LanguageState.init,
  update(value, tr) {
    for (let e of tr.effects)
      if (e.is(Language.setState))
        return e.value;
    if (tr.startState.facet(language) != tr.state.facet(language))
      return LanguageState.init(tr.state);
    return value.apply(tr);
  }
});
var requestIdle = (callback) => {
  let timeout = setTimeout(() => callback(), 500);
  return () => clearTimeout(timeout);
};
if (typeof requestIdleCallback != "undefined")
  requestIdle = (callback) => {
    let idle = -1, timeout = setTimeout(() => {
      idle = requestIdleCallback(callback, { timeout: 500 - 100 });
    }, 100);
    return () => idle < 0 ? clearTimeout(timeout) : cancelIdleCallback(idle);
  };
var isInputPending = typeof navigator != "undefined" && ((_a = navigator.scheduling) === null || _a === undefined ? undefined : _a.isInputPending) ? () => navigator.scheduling.isInputPending() : null;
var parseWorker = /* @__PURE__ */ ViewPlugin.fromClass(class ParseWorker {
  constructor(view) {
    this.view = view;
    this.working = null;
    this.workScheduled = 0;
    this.chunkEnd = -1;
    this.chunkBudget = -1;
    this.work = this.work.bind(this);
    this.scheduleWork();
  }
  update(update) {
    let cx = this.view.state.field(Language.state).context;
    if (cx.updateViewport(update.view.viewport) || this.view.viewport.to > cx.treeLen)
      this.scheduleWork();
    if (update.docChanged || update.selectionSet) {
      if (this.view.hasFocus)
        this.chunkBudget += 50;
      this.scheduleWork();
    }
    this.checkAsyncSchedule(cx);
  }
  scheduleWork() {
    if (this.working)
      return;
    let { state } = this.view, field = state.field(Language.state);
    if (field.tree != field.context.tree || !field.context.isDone(state.doc.length))
      this.working = requestIdle(this.work);
  }
  work(deadline) {
    this.working = null;
    let now = Date.now();
    if (this.chunkEnd < now && (this.chunkEnd < 0 || this.view.hasFocus)) {
      this.chunkEnd = now + 30000;
      this.chunkBudget = 3000;
    }
    if (this.chunkBudget <= 0)
      return;
    let { state, viewport: { to: vpTo } } = this.view, field = state.field(Language.state);
    if (field.tree == field.context.tree && field.context.isDone(vpTo + 1e5))
      return;
    let endTime = Date.now() + Math.min(this.chunkBudget, 100, deadline && !isInputPending ? Math.max(25, deadline.timeRemaining() - 5) : 1e9);
    let viewportFirst = field.context.treeLen < vpTo && state.doc.length > vpTo + 1000;
    let done = field.context.work(() => {
      return isInputPending && isInputPending() || Date.now() > endTime;
    }, vpTo + (viewportFirst ? 0 : 1e5));
    this.chunkBudget -= Date.now() - now;
    if (done || this.chunkBudget <= 0) {
      field.context.takeTree();
      this.view.dispatch({ effects: Language.setState.of(new LanguageState(field.context)) });
    }
    if (this.chunkBudget > 0 && !(done && !viewportFirst))
      this.scheduleWork();
    this.checkAsyncSchedule(field.context);
  }
  checkAsyncSchedule(cx) {
    if (cx.scheduleOn) {
      this.workScheduled++;
      cx.scheduleOn.then(() => this.scheduleWork()).catch((err) => logException(this.view.state, err)).then(() => this.workScheduled--);
      cx.scheduleOn = null;
    }
  }
  destroy() {
    if (this.working)
      this.working();
  }
  isWorking() {
    return !!(this.working || this.workScheduled > 0);
  }
}, {
  eventHandlers: { focus() {
    this.scheduleWork();
  } }
});
var language = /* @__PURE__ */ Facet.define({
  combine(languages) {
    return languages.length ? languages[0] : null;
  },
  enables: (language) => [
    Language.state,
    parseWorker,
    EditorView.contentAttributes.compute([language], (state) => {
      let lang = state.facet(language);
      return lang && lang.name ? { "data-language": lang.name } : {};
    })
  ]
});
var indentService = /* @__PURE__ */ Facet.define();
var indentUnit = /* @__PURE__ */ Facet.define({
  combine: (values) => {
    if (!values.length)
      return "  ";
    let unit = values[0];
    if (!unit || /\S/.test(unit) || Array.from(unit).some((e) => e != unit[0]))
      throw new Error("Invalid indent unit: " + JSON.stringify(values[0]));
    return unit;
  }
});
function getIndentUnit(state) {
  let unit = state.facet(indentUnit);
  return unit.charCodeAt(0) == 9 ? state.tabSize * unit.length : unit.length;
}
function indentString(state, cols) {
  let result = "", ts = state.tabSize, ch = state.facet(indentUnit)[0];
  if (ch == "\t") {
    while (cols >= ts) {
      result += "\t";
      cols -= ts;
    }
    ch = " ";
  }
  for (let i = 0;i < cols; i++)
    result += ch;
  return result;
}
function getIndentation(context, pos) {
  if (context instanceof EditorState)
    context = new IndentContext(context);
  for (let service of context.state.facet(indentService)) {
    let result = service(context, pos);
    if (result !== undefined)
      return result;
  }
  let tree = syntaxTree(context.state);
  return tree.length >= pos ? syntaxIndentation(context, tree, pos) : null;
}
class IndentContext {
  constructor(state, options = {}) {
    this.state = state;
    this.options = options;
    this.unit = getIndentUnit(state);
  }
  lineAt(pos, bias = 1) {
    let line = this.state.doc.lineAt(pos);
    let { simulateBreak, simulateDoubleBreak } = this.options;
    if (simulateBreak != null && simulateBreak >= line.from && simulateBreak <= line.to) {
      if (simulateDoubleBreak && simulateBreak == pos)
        return { text: "", from: pos };
      else if (bias < 0 ? simulateBreak < pos : simulateBreak <= pos)
        return { text: line.text.slice(simulateBreak - line.from), from: simulateBreak };
      else
        return { text: line.text.slice(0, simulateBreak - line.from), from: line.from };
    }
    return line;
  }
  textAfterPos(pos, bias = 1) {
    if (this.options.simulateDoubleBreak && pos == this.options.simulateBreak)
      return "";
    let { text, from } = this.lineAt(pos, bias);
    return text.slice(pos - from, Math.min(text.length, pos + 100 - from));
  }
  column(pos, bias = 1) {
    let { text, from } = this.lineAt(pos, bias);
    let result = this.countColumn(text, pos - from);
    let override = this.options.overrideIndentation ? this.options.overrideIndentation(from) : -1;
    if (override > -1)
      result += override - this.countColumn(text, text.search(/\S|$/));
    return result;
  }
  countColumn(line, pos = line.length) {
    return countColumn(line, this.state.tabSize, pos);
  }
  lineIndent(pos, bias = 1) {
    let { text, from } = this.lineAt(pos, bias);
    let override = this.options.overrideIndentation;
    if (override) {
      let overriden = override(from);
      if (overriden > -1)
        return overriden;
    }
    return this.countColumn(text, text.search(/\S|$/));
  }
  get simulatedBreak() {
    return this.options.simulateBreak || null;
  }
}
var indentNodeProp = /* @__PURE__ */ new NodeProp;
function syntaxIndentation(cx, ast, pos) {
  let stack = ast.resolveStack(pos);
  let inner = ast.resolveInner(pos, -1).resolve(pos, 0).enterUnfinishedNodesBefore(pos);
  if (inner != stack.node) {
    let add = [];
    for (let cur = inner;cur && !(cur.from < stack.node.from || cur.to > stack.node.to || cur.from == stack.node.from && cur.type == stack.node.type); cur = cur.parent)
      add.push(cur);
    for (let i = add.length - 1;i >= 0; i--)
      stack = { node: add[i], next: stack };
  }
  return indentFor(stack, cx, pos);
}
function indentFor(stack, cx, pos) {
  for (let cur = stack;cur; cur = cur.next) {
    let strategy = indentStrategy(cur.node);
    if (strategy)
      return strategy(TreeIndentContext.create(cx, pos, cur));
  }
  return 0;
}
function ignoreClosed(cx) {
  return cx.pos == cx.options.simulateBreak && cx.options.simulateDoubleBreak;
}
function indentStrategy(tree) {
  let strategy = tree.type.prop(indentNodeProp);
  if (strategy)
    return strategy;
  let first = tree.firstChild, close;
  if (first && (close = first.type.prop(NodeProp.closedBy))) {
    let last = tree.lastChild, closed = last && close.indexOf(last.name) > -1;
    return (cx) => delimitedStrategy(cx, true, 1, undefined, closed && !ignoreClosed(cx) ? last.from : undefined);
  }
  return tree.parent == null ? topIndent : null;
}
function topIndent() {
  return 0;
}

class TreeIndentContext extends IndentContext {
  constructor(base, pos, context) {
    super(base.state, base.options);
    this.base = base;
    this.pos = pos;
    this.context = context;
  }
  get node() {
    return this.context.node;
  }
  static create(base, pos, context) {
    return new TreeIndentContext(base, pos, context);
  }
  get textAfter() {
    return this.textAfterPos(this.pos);
  }
  get baseIndent() {
    return this.baseIndentFor(this.node);
  }
  baseIndentFor(node) {
    let line = this.state.doc.lineAt(node.from);
    for (;; ) {
      let atBreak = node.resolve(line.from);
      while (atBreak.parent && atBreak.parent.from == atBreak.from)
        atBreak = atBreak.parent;
      if (isParent(atBreak, node))
        break;
      line = this.state.doc.lineAt(atBreak.from);
    }
    return this.lineIndent(line.from);
  }
  continue() {
    return indentFor(this.context.next, this.base, this.pos);
  }
}
function isParent(parent, of) {
  for (let cur = of;cur; cur = cur.parent)
    if (parent == cur)
      return true;
  return false;
}
function bracketedAligned(context) {
  let tree = context.node;
  let openToken = tree.childAfter(tree.from), last = tree.lastChild;
  if (!openToken)
    return null;
  let sim = context.options.simulateBreak;
  let openLine = context.state.doc.lineAt(openToken.from);
  let lineEnd = sim == null || sim <= openLine.from ? openLine.to : Math.min(openLine.to, sim);
  for (let pos = openToken.to;; ) {
    let next = tree.childAfter(pos);
    if (!next || next == last)
      return null;
    if (!next.type.isSkipped) {
      if (next.from >= lineEnd)
        return null;
      let space = /^ */.exec(openLine.text.slice(openToken.to - openLine.from))[0].length;
      return { from: openToken.from, to: openToken.to + space };
    }
    pos = next.to;
  }
}
function delimitedStrategy(context, align, units, closing, closedAt) {
  let after = context.textAfter, space = after.match(/^\s*/)[0].length;
  let closed = closing && after.slice(space, space + closing.length) == closing || closedAt == context.pos + space;
  let aligned = align ? bracketedAligned(context) : null;
  if (aligned)
    return closed ? context.column(aligned.from) : context.column(aligned.to);
  return context.baseIndent + (closed ? 0 : context.unit * units);
}
var DontIndentBeyond = 200;
function indentOnInput() {
  return EditorState.transactionFilter.of((tr) => {
    if (!tr.docChanged || !tr.isUserEvent("input.type") && !tr.isUserEvent("input.complete"))
      return tr;
    let rules = tr.startState.languageDataAt("indentOnInput", tr.startState.selection.main.head);
    if (!rules.length)
      return tr;
    let doc = tr.newDoc, { head } = tr.newSelection.main, line = doc.lineAt(head);
    if (head > line.from + DontIndentBeyond)
      return tr;
    let lineStart = doc.sliceString(line.from, head);
    if (!rules.some((r) => r.test(lineStart)))
      return tr;
    let { state } = tr, last = -1, changes = [];
    for (let { head } of state.selection.ranges) {
      let line = state.doc.lineAt(head);
      if (line.from == last)
        continue;
      last = line.from;
      let indent = getIndentation(state, line.from);
      if (indent == null)
        continue;
      let cur = /^\s*/.exec(line.text)[0];
      let norm = indentString(state, indent);
      if (cur != norm)
        changes.push({ from: line.from, to: line.from + cur.length, insert: norm });
    }
    return changes.length ? [tr, { changes, sequential: true }] : tr;
  });
}
class HighlightStyle {
  constructor(specs, options) {
    this.specs = specs;
    let modSpec;
    function def(spec) {
      let cls = StyleModule.newName();
      (modSpec || (modSpec = Object.create(null)))["." + cls] = spec;
      return cls;
    }
    const all = typeof options.all == "string" ? options.all : options.all ? def(options.all) : undefined;
    const scopeOpt = options.scope;
    this.scope = scopeOpt instanceof Language ? (type) => type.prop(languageDataProp) == scopeOpt.data : scopeOpt ? (type) => type == scopeOpt : undefined;
    this.style = tagHighlighter(specs.map((style) => ({
      tag: style.tag,
      class: style.class || def(Object.assign({}, style, { tag: null }))
    })), {
      all
    }).style;
    this.module = modSpec ? new StyleModule(modSpec) : null;
    this.themeType = options.themeType;
  }
  static define(specs, options) {
    return new HighlightStyle(specs, options || {});
  }
}
var highlighterFacet = /* @__PURE__ */ Facet.define();
var fallbackHighlighter = /* @__PURE__ */ Facet.define({
  combine(values) {
    return values.length ? [values[0]] : null;
  }
});
function getHighlighters(state) {
  let main = state.facet(highlighterFacet);
  return main.length ? main : state.facet(fallbackHighlighter);
}
function syntaxHighlighting(highlighter, options) {
  let ext = [treeHighlighter], themeType;
  if (highlighter instanceof HighlightStyle) {
    if (highlighter.module)
      ext.push(EditorView.styleModule.of(highlighter.module));
    themeType = highlighter.themeType;
  }
  if (options === null || options === undefined ? undefined : options.fallback)
    ext.push(fallbackHighlighter.of(highlighter));
  else if (themeType)
    ext.push(highlighterFacet.computeN([EditorView.darkTheme], (state) => {
      return state.facet(EditorView.darkTheme) == (themeType == "dark") ? [highlighter] : [];
    }));
  else
    ext.push(highlighterFacet.of(highlighter));
  return ext;
}
class TreeHighlighter {
  constructor(view) {
    this.markCache = Object.create(null);
    this.tree = syntaxTree(view.state);
    this.decorations = this.buildDeco(view, getHighlighters(view.state));
    this.decoratedTo = view.viewport.to;
  }
  update(update) {
    let tree = syntaxTree(update.state), highlighters = getHighlighters(update.state);
    let styleChange = highlighters != getHighlighters(update.startState);
    let { viewport } = update.view, decoratedToMapped = update.changes.mapPos(this.decoratedTo, 1);
    if (tree.length < viewport.to && !styleChange && tree.type == this.tree.type && decoratedToMapped >= viewport.to) {
      this.decorations = this.decorations.map(update.changes);
      this.decoratedTo = decoratedToMapped;
    } else if (tree != this.tree || update.viewportChanged || styleChange) {
      this.tree = tree;
      this.decorations = this.buildDeco(update.view, highlighters);
      this.decoratedTo = viewport.to;
    }
  }
  buildDeco(view, highlighters) {
    if (!highlighters || !this.tree.length)
      return Decoration.none;
    let builder = new RangeSetBuilder;
    for (let { from, to } of view.visibleRanges) {
      highlightTree(this.tree, highlighters, (from, to, style) => {
        builder.add(from, to, this.markCache[style] || (this.markCache[style] = Decoration.mark({ class: style })));
      }, from, to);
    }
    return builder.finish();
  }
}
var treeHighlighter = /* @__PURE__ */ Prec.high(/* @__PURE__ */ ViewPlugin.fromClass(TreeHighlighter, {
  decorations: (v) => v.decorations
}));
var defaultHighlightStyle = /* @__PURE__ */ HighlightStyle.define([
  {
    tag: tags.meta,
    color: "#404740"
  },
  {
    tag: tags.link,
    textDecoration: "underline"
  },
  {
    tag: tags.heading,
    textDecoration: "underline",
    fontWeight: "bold"
  },
  {
    tag: tags.emphasis,
    fontStyle: "italic"
  },
  {
    tag: tags.strong,
    fontWeight: "bold"
  },
  {
    tag: tags.strikethrough,
    textDecoration: "line-through"
  },
  {
    tag: tags.keyword,
    color: "#708"
  },
  {
    tag: [tags.atom, tags.bool, tags.url, tags.contentSeparator, tags.labelName],
    color: "#219"
  },
  {
    tag: [tags.literal, tags.inserted],
    color: "#164"
  },
  {
    tag: [tags.string, tags.deleted],
    color: "#a11"
  },
  {
    tag: [tags.regexp, tags.escape, /* @__PURE__ */ tags.special(tags.string)],
    color: "#e40"
  },
  {
    tag: /* @__PURE__ */ tags.definition(tags.variableName),
    color: "#00f"
  },
  {
    tag: /* @__PURE__ */ tags.local(tags.variableName),
    color: "#30a"
  },
  {
    tag: [tags.typeName, tags.namespace],
    color: "#085"
  },
  {
    tag: tags.className,
    color: "#167"
  },
  {
    tag: [/* @__PURE__ */ tags.special(tags.variableName), tags.macroName],
    color: "#256"
  },
  {
    tag: /* @__PURE__ */ tags.definition(tags.propertyName),
    color: "#00c"
  },
  {
    tag: tags.comment,
    color: "#940"
  },
  {
    tag: tags.invalid,
    color: "#f00"
  }
]);
var baseTheme2 = /* @__PURE__ */ EditorView.baseTheme({
  "&.cm-focused .cm-matchingBracket": { backgroundColor: "#328c8252" },
  "&.cm-focused .cm-nonmatchingBracket": { backgroundColor: "#bb555544" }
});
var DefaultScanDist = 1e4;
var DefaultBrackets = "()[]{}";
var bracketMatchingConfig = /* @__PURE__ */ Facet.define({
  combine(configs) {
    return combineConfig(configs, {
      afterCursor: true,
      brackets: DefaultBrackets,
      maxScanDistance: DefaultScanDist,
      renderMatch: defaultRenderMatch
    });
  }
});
var matchingMark = /* @__PURE__ */ Decoration.mark({ class: "cm-matchingBracket" });
var nonmatchingMark = /* @__PURE__ */ Decoration.mark({ class: "cm-nonmatchingBracket" });
function defaultRenderMatch(match) {
  let decorations = [];
  let mark = match.matched ? matchingMark : nonmatchingMark;
  decorations.push(mark.range(match.start.from, match.start.to));
  if (match.end)
    decorations.push(mark.range(match.end.from, match.end.to));
  return decorations;
}
function bracketDeco(state) {
  let decorations = [];
  let config = state.facet(bracketMatchingConfig);
  for (let range of state.selection.ranges) {
    if (!range.empty)
      continue;
    let match = matchBrackets(state, range.head, -1, config) || range.head > 0 && matchBrackets(state, range.head - 1, 1, config) || config.afterCursor && (matchBrackets(state, range.head, 1, config) || range.head < state.doc.length && matchBrackets(state, range.head + 1, -1, config));
    if (match)
      decorations = decorations.concat(config.renderMatch(match, state));
  }
  return Decoration.set(decorations, true);
}
var bracketMatcher = /* @__PURE__ */ ViewPlugin.fromClass(class {
  constructor(view) {
    this.paused = false;
    this.decorations = bracketDeco(view.state);
  }
  update(update) {
    if (update.docChanged || update.selectionSet || this.paused) {
      if (update.view.composing) {
        this.decorations = this.decorations.map(update.changes);
        this.paused = true;
      } else {
        this.decorations = bracketDeco(update.state);
        this.paused = false;
      }
    }
  }
}, {
  decorations: (v) => v.decorations
});
var bracketMatchingUnique = [
  bracketMatcher,
  baseTheme2
];
function bracketMatching(config = {}) {
  return [bracketMatchingConfig.of(config), bracketMatchingUnique];
}
var bracketMatchingHandle = /* @__PURE__ */ new NodeProp;
function matchingNodes(node, dir, brackets) {
  let byProp = node.prop(dir < 0 ? NodeProp.openedBy : NodeProp.closedBy);
  if (byProp)
    return byProp;
  if (node.name.length == 1) {
    let index = brackets.indexOf(node.name);
    if (index > -1 && index % 2 == (dir < 0 ? 1 : 0))
      return [brackets[index + dir]];
  }
  return null;
}
function findHandle(node) {
  let hasHandle = node.type.prop(bracketMatchingHandle);
  return hasHandle ? hasHandle(node.node) : node;
}
function matchBrackets(state, pos, dir, config = {}) {
  let maxScanDistance = config.maxScanDistance || DefaultScanDist, brackets = config.brackets || DefaultBrackets;
  let tree = syntaxTree(state), node = tree.resolveInner(pos, dir);
  for (let cur = node;cur; cur = cur.parent) {
    let matches = matchingNodes(cur.type, dir, brackets);
    if (matches && cur.from < cur.to) {
      let handle = findHandle(cur);
      if (handle && (dir > 0 ? pos >= handle.from && pos < handle.to : pos > handle.from && pos <= handle.to))
        return matchMarkedBrackets(state, pos, dir, cur, handle, matches, brackets);
    }
  }
  return matchPlainBrackets(state, pos, dir, tree, node.type, maxScanDistance, brackets);
}
function matchMarkedBrackets(_state, _pos, dir, token, handle, matching, brackets) {
  let parent = token.parent, firstToken = { from: handle.from, to: handle.to };
  let depth = 0, cursor = parent === null || parent === undefined ? undefined : parent.cursor();
  if (cursor && (dir < 0 ? cursor.childBefore(token.from) : cursor.childAfter(token.to)))
    do {
      if (dir < 0 ? cursor.to <= token.from : cursor.from >= token.to) {
        if (depth == 0 && matching.indexOf(cursor.type.name) > -1 && cursor.from < cursor.to) {
          let endHandle = findHandle(cursor);
          return { start: firstToken, end: endHandle ? { from: endHandle.from, to: endHandle.to } : undefined, matched: true };
        } else if (matchingNodes(cursor.type, dir, brackets)) {
          depth++;
        } else if (matchingNodes(cursor.type, -dir, brackets)) {
          if (depth == 0) {
            let endHandle = findHandle(cursor);
            return {
              start: firstToken,
              end: endHandle && endHandle.from < endHandle.to ? { from: endHandle.from, to: endHandle.to } : undefined,
              matched: false
            };
          }
          depth--;
        }
      }
    } while (dir < 0 ? cursor.prevSibling() : cursor.nextSibling());
  return { start: firstToken, matched: false };
}
function matchPlainBrackets(state, pos, dir, tree, tokenType, maxScanDistance, brackets) {
  if (dir < 0 ? !pos : pos == state.doc.length)
    return null;
  let startCh = dir < 0 ? state.sliceDoc(pos - 1, pos) : state.sliceDoc(pos, pos + 1);
  let bracket = brackets.indexOf(startCh);
  if (bracket < 0 || bracket % 2 == 0 != dir > 0)
    return null;
  let startToken = { from: dir < 0 ? pos - 1 : pos, to: dir > 0 ? pos + 1 : pos };
  let iter = state.doc.iterRange(pos, dir > 0 ? state.doc.length : 0), depth = 0;
  for (let distance = 0;!iter.next().done && distance <= maxScanDistance; ) {
    let text = iter.value;
    if (dir < 0)
      distance += text.length;
    let basePos = pos + distance * dir;
    for (let pos = dir > 0 ? 0 : text.length - 1, end = dir > 0 ? text.length : -1;pos != end; pos += dir) {
      let found = brackets.indexOf(text[pos]);
      if (found < 0 || tree.resolveInner(basePos + pos, 1).type != tokenType)
        continue;
      if (found % 2 == 0 == dir > 0) {
        depth++;
      } else if (depth == 1) {
        return { start: startToken, end: { from: basePos + pos, to: basePos + pos + 1 }, matched: found >> 1 == bracket >> 1 };
      } else {
        depth--;
      }
    }
    if (dir > 0)
      distance += text.length;
  }
  return iter.done ? { start: startToken, matched: false } : null;
}
function fullParser(spec) {
  return {
    name: spec.name || "",
    token: spec.token,
    blankLine: spec.blankLine || (() => {}),
    startState: spec.startState || (() => true),
    copyState: spec.copyState || defaultCopyState,
    indent: spec.indent || (() => null),
    languageData: spec.languageData || {},
    tokenTable: spec.tokenTable || noTokens,
    mergeTokens: spec.mergeTokens !== false
  };
}
function defaultCopyState(state) {
  if (typeof state != "object")
    return state;
  let newState = {};
  for (let prop in state) {
    let val = state[prop];
    newState[prop] = val instanceof Array ? val.slice() : val;
  }
  return newState;
}
var IndentedFrom = /* @__PURE__ */ new WeakMap;

class StreamLanguage extends Language {
  constructor(parser) {
    let data = defineLanguageFacet(parser.languageData);
    let p = fullParser(parser), self;
    let impl = new class extends Parser {
      createParse(input, fragments, ranges) {
        return new Parse(self, input, fragments, ranges);
      }
    };
    super(data, impl, [], parser.name);
    this.topNode = docID(data, this);
    self = this;
    this.streamParser = p;
    this.stateAfter = new NodeProp({ perNode: true });
    this.tokenTable = parser.tokenTable ? new TokenTable(p.tokenTable) : defaultTokenTable;
  }
  static define(spec) {
    return new StreamLanguage(spec);
  }
  getIndent(cx) {
    let from = undefined;
    let { overrideIndentation } = cx.options;
    if (overrideIndentation) {
      from = IndentedFrom.get(cx.state);
      if (from != null && from < cx.pos - 1e4)
        from = undefined;
    }
    let start = findState(this, cx.node.tree, cx.node.from, cx.node.from, from !== null && from !== undefined ? from : cx.pos), statePos, state;
    if (start) {
      state = start.state;
      statePos = start.pos + 1;
    } else {
      state = this.streamParser.startState(cx.unit);
      statePos = cx.node.from;
    }
    if (cx.pos - statePos > 1e4)
      return null;
    while (statePos < cx.pos) {
      let line = cx.state.doc.lineAt(statePos), end = Math.min(cx.pos, line.to);
      if (line.length) {
        let indentation = overrideIndentation ? overrideIndentation(line.from) : -1;
        let stream = new StringStream(line.text, cx.state.tabSize, cx.unit, indentation < 0 ? undefined : indentation);
        while (stream.pos < end - line.from)
          readToken(this.streamParser.token, stream, state);
      } else {
        this.streamParser.blankLine(state, cx.unit);
      }
      if (end == cx.pos)
        break;
      statePos = line.to + 1;
    }
    let line = cx.lineAt(cx.pos);
    if (overrideIndentation && from == null)
      IndentedFrom.set(cx.state, line.from);
    return this.streamParser.indent(state, /^\s*(.*)/.exec(line.text)[1], cx);
  }
  get allowsNesting() {
    return false;
  }
}
function findState(lang, tree, off, startPos, before) {
  let state = off >= startPos && off + tree.length <= before && tree.prop(lang.stateAfter);
  if (state)
    return { state: lang.streamParser.copyState(state), pos: off + tree.length };
  for (let i = tree.children.length - 1;i >= 0; i--) {
    let child = tree.children[i], pos = off + tree.positions[i];
    let found = child instanceof Tree && pos < before && findState(lang, child, pos, startPos, before);
    if (found)
      return found;
  }
  return null;
}
function cutTree(lang, tree, from, to, inside) {
  if (inside && from <= 0 && to >= tree.length)
    return tree;
  if (!inside && from == 0 && tree.type == lang.topNode)
    inside = true;
  for (let i = tree.children.length - 1;i >= 0; i--) {
    let pos = tree.positions[i], child = tree.children[i], inner;
    if (pos < to && child instanceof Tree) {
      if (!(inner = cutTree(lang, child, from - pos, to - pos, inside)))
        break;
      return !inside ? inner : new Tree(tree.type, tree.children.slice(0, i).concat(inner), tree.positions.slice(0, i + 1), pos + inner.length);
    }
  }
  return null;
}
function findStartInFragments(lang, fragments, startPos, endPos, editorState) {
  for (let f of fragments) {
    let from = f.from + (f.openStart ? 25 : 0), to = f.to - (f.openEnd ? 25 : 0);
    let found = from <= startPos && to > startPos && findState(lang, f.tree, 0 - f.offset, startPos, to), tree;
    if (found && found.pos <= endPos && (tree = cutTree(lang, f.tree, startPos + f.offset, found.pos + f.offset, false)))
      return { state: found.state, tree };
  }
  return { state: lang.streamParser.startState(editorState ? getIndentUnit(editorState) : 4), tree: Tree.empty };
}

class Parse {
  constructor(lang, input, fragments, ranges) {
    this.lang = lang;
    this.input = input;
    this.fragments = fragments;
    this.ranges = ranges;
    this.stoppedAt = null;
    this.chunks = [];
    this.chunkPos = [];
    this.chunk = [];
    this.chunkReused = undefined;
    this.rangeIndex = 0;
    this.to = ranges[ranges.length - 1].to;
    let context = ParseContext.get(), from = ranges[0].from;
    let { state, tree } = findStartInFragments(lang, fragments, from, this.to, context === null || context === undefined ? undefined : context.state);
    this.state = state;
    this.parsedPos = this.chunkStart = from + tree.length;
    for (let i = 0;i < tree.children.length; i++) {
      this.chunks.push(tree.children[i]);
      this.chunkPos.push(tree.positions[i]);
    }
    if (context && this.parsedPos < context.viewport.from - 1e5 && ranges.some((r) => r.from <= context.viewport.from && r.to >= context.viewport.from)) {
      this.state = this.lang.streamParser.startState(getIndentUnit(context.state));
      context.skipUntilInView(this.parsedPos, context.viewport.from);
      this.parsedPos = context.viewport.from;
    }
    this.moveRangeIndex();
  }
  advance() {
    let context = ParseContext.get();
    let parseEnd = this.stoppedAt == null ? this.to : Math.min(this.to, this.stoppedAt);
    let end = Math.min(parseEnd, this.chunkStart + 512);
    if (context)
      end = Math.min(end, context.viewport.to);
    while (this.parsedPos < end)
      this.parseLine(context);
    if (this.chunkStart < this.parsedPos)
      this.finishChunk();
    if (this.parsedPos >= parseEnd)
      return this.finish();
    if (context && this.parsedPos >= context.viewport.to) {
      context.skipUntilInView(this.parsedPos, parseEnd);
      return this.finish();
    }
    return null;
  }
  stopAt(pos) {
    this.stoppedAt = pos;
  }
  lineAfter(pos) {
    let chunk = this.input.chunk(pos);
    if (!this.input.lineChunks) {
      let eol = chunk.indexOf(`
`);
      if (eol > -1)
        chunk = chunk.slice(0, eol);
    } else if (chunk == `
`) {
      chunk = "";
    }
    return pos + chunk.length <= this.to ? chunk : chunk.slice(0, this.to - pos);
  }
  nextLine() {
    let from = this.parsedPos, line = this.lineAfter(from), end = from + line.length;
    for (let index = this.rangeIndex;; ) {
      let rangeEnd = this.ranges[index].to;
      if (rangeEnd >= end)
        break;
      line = line.slice(0, rangeEnd - (end - line.length));
      index++;
      if (index == this.ranges.length)
        break;
      let rangeStart = this.ranges[index].from;
      let after = this.lineAfter(rangeStart);
      line += after;
      end = rangeStart + after.length;
    }
    return { line, end };
  }
  skipGapsTo(pos, offset, side) {
    for (;; ) {
      let end = this.ranges[this.rangeIndex].to, offPos = pos + offset;
      if (side > 0 ? end > offPos : end >= offPos)
        break;
      let start = this.ranges[++this.rangeIndex].from;
      offset += start - end;
    }
    return offset;
  }
  moveRangeIndex() {
    while (this.ranges[this.rangeIndex].to < this.parsedPos)
      this.rangeIndex++;
  }
  emitToken(id, from, to, offset) {
    let size = 4;
    if (this.ranges.length > 1) {
      offset = this.skipGapsTo(from, offset, 1);
      from += offset;
      let len0 = this.chunk.length;
      offset = this.skipGapsTo(to, offset, -1);
      to += offset;
      size += this.chunk.length - len0;
    }
    let last = this.chunk.length - 4;
    if (this.lang.streamParser.mergeTokens && size == 4 && last >= 0 && this.chunk[last] == id && this.chunk[last + 2] == from)
      this.chunk[last + 2] = to;
    else
      this.chunk.push(id, from, to, size);
    return offset;
  }
  parseLine(context) {
    let { line, end } = this.nextLine(), offset = 0, { streamParser } = this.lang;
    let stream = new StringStream(line, context ? context.state.tabSize : 4, context ? getIndentUnit(context.state) : 2);
    if (stream.eol()) {
      streamParser.blankLine(this.state, stream.indentUnit);
    } else {
      while (!stream.eol()) {
        let token = readToken(streamParser.token, stream, this.state);
        if (token)
          offset = this.emitToken(this.lang.tokenTable.resolve(token), this.parsedPos + stream.start, this.parsedPos + stream.pos, offset);
        if (stream.start > 1e4)
          break;
      }
    }
    this.parsedPos = end;
    this.moveRangeIndex();
    if (this.parsedPos < this.to)
      this.parsedPos++;
  }
  finishChunk() {
    let tree = Tree.build({
      buffer: this.chunk,
      start: this.chunkStart,
      length: this.parsedPos - this.chunkStart,
      nodeSet,
      topID: 0,
      maxBufferLength: 512,
      reused: this.chunkReused
    });
    tree = new Tree(tree.type, tree.children, tree.positions, tree.length, [[this.lang.stateAfter, this.lang.streamParser.copyState(this.state)]]);
    this.chunks.push(tree);
    this.chunkPos.push(this.chunkStart - this.ranges[0].from);
    this.chunk = [];
    this.chunkReused = undefined;
    this.chunkStart = this.parsedPos;
  }
  finish() {
    return new Tree(this.lang.topNode, this.chunks, this.chunkPos, this.parsedPos - this.ranges[0].from).balance();
  }
}
function readToken(token, stream, state) {
  stream.start = stream.pos;
  for (let i = 0;i < 10; i++) {
    let result = token(stream, state);
    if (stream.pos > stream.start)
      return result;
  }
  throw new Error("Stream parser failed to advance stream.");
}
var noTokens = /* @__PURE__ */ Object.create(null);
var typeArray = [NodeType.none];
var nodeSet = /* @__PURE__ */ new NodeSet(typeArray);
var warned = [];
var byTag = /* @__PURE__ */ Object.create(null);
var defaultTable = /* @__PURE__ */ Object.create(null);
for (let [legacyName, name] of [
  ["variable", "variableName"],
  ["variable-2", "variableName.special"],
  ["string-2", "string.special"],
  ["def", "variableName.definition"],
  ["tag", "tagName"],
  ["attribute", "attributeName"],
  ["type", "typeName"],
  ["builtin", "variableName.standard"],
  ["qualifier", "modifier"],
  ["error", "invalid"],
  ["header", "heading"],
  ["property", "propertyName"]
])
  defaultTable[legacyName] = /* @__PURE__ */ createTokenType(noTokens, name);

class TokenTable {
  constructor(extra) {
    this.extra = extra;
    this.table = Object.assign(Object.create(null), defaultTable);
  }
  resolve(tag) {
    return !tag ? 0 : this.table[tag] || (this.table[tag] = createTokenType(this.extra, tag));
  }
}
var defaultTokenTable = /* @__PURE__ */ new TokenTable(noTokens);
function warnForPart(part, msg) {
  if (warned.indexOf(part) > -1)
    return;
  warned.push(part);
  console.warn(msg);
}
function createTokenType(extra, tagStr) {
  let tags$1 = [];
  for (let name of tagStr.split(" ")) {
    let found = [];
    for (let part of name.split(".")) {
      let value = extra[part] || tags[part];
      if (!value) {
        warnForPart(part, `Unknown highlighting tag ${part}`);
      } else if (typeof value == "function") {
        if (!found.length)
          warnForPart(part, `Modifier ${part} used at start of tag`);
        else
          found = found.map(value);
      } else {
        if (found.length)
          warnForPart(part, `Tag ${part} used as modifier`);
        else
          found = Array.isArray(value) ? value : [value];
      }
    }
    for (let tag of found)
      tags$1.push(tag);
  }
  if (!tags$1.length)
    return 0;
  let name = tagStr.replace(/ /g, "_"), key = name + " " + tags$1.map((t) => t.id);
  let known = byTag[key];
  if (known)
    return known.id;
  let type = byTag[key] = NodeType.define({
    id: typeArray.length,
    name,
    props: [styleTags({ [name]: tags$1 })]
  });
  typeArray.push(type);
  return type.id;
}
function docID(data, lang) {
  let type = NodeType.define({ id: typeArray.length, name: "Document", props: [
    languageDataProp.add(() => data),
    indentNodeProp.add(() => (cx) => lang.getIndent(cx))
  ], top: true });
  typeArray.push(type);
  return type;
}
var marks = {
  rtl: /* @__PURE__ */ Decoration.mark({ class: "cm-iso", inclusive: true, attributes: { dir: "rtl" }, bidiIsolate: Direction.RTL }),
  ltr: /* @__PURE__ */ Decoration.mark({ class: "cm-iso", inclusive: true, attributes: { dir: "ltr" }, bidiIsolate: Direction.LTR }),
  auto: /* @__PURE__ */ Decoration.mark({ class: "cm-iso", inclusive: true, attributes: { dir: "auto" }, bidiIsolate: null })
};

// node_modules/@codemirror/commands/dist/index.js
var toggleComment = (target) => {
  let { state } = target, line = state.doc.lineAt(state.selection.main.from), config = getConfig(target.state, line.from);
  return config.line ? toggleLineComment(target) : config.block ? toggleBlockCommentByLine(target) : false;
};
function command(f, option) {
  return ({ state, dispatch }) => {
    if (state.readOnly)
      return false;
    let tr = f(option, state);
    if (!tr)
      return false;
    dispatch(state.update(tr));
    return true;
  };
}
var toggleLineComment = /* @__PURE__ */ command(changeLineComment, 0);
var toggleBlockComment = /* @__PURE__ */ command(changeBlockComment, 0);
var toggleBlockCommentByLine = /* @__PURE__ */ command((o, s) => changeBlockComment(o, s, selectedLineRanges(s)), 0);
function getConfig(state, pos) {
  let data = state.languageDataAt("commentTokens", pos, 1);
  return data.length ? data[0] : {};
}
var SearchMargin = 50;
function findBlockComment(state, { open, close }, from, to) {
  let textBefore = state.sliceDoc(from - SearchMargin, from);
  let textAfter = state.sliceDoc(to, to + SearchMargin);
  let spaceBefore = /\s*$/.exec(textBefore)[0].length, spaceAfter = /^\s*/.exec(textAfter)[0].length;
  let beforeOff = textBefore.length - spaceBefore;
  if (textBefore.slice(beforeOff - open.length, beforeOff) == open && textAfter.slice(spaceAfter, spaceAfter + close.length) == close) {
    return {
      open: { pos: from - spaceBefore, margin: spaceBefore && 1 },
      close: { pos: to + spaceAfter, margin: spaceAfter && 1 }
    };
  }
  let startText, endText;
  if (to - from <= 2 * SearchMargin) {
    startText = endText = state.sliceDoc(from, to);
  } else {
    startText = state.sliceDoc(from, from + SearchMargin);
    endText = state.sliceDoc(to - SearchMargin, to);
  }
  let startSpace = /^\s*/.exec(startText)[0].length, endSpace = /\s*$/.exec(endText)[0].length;
  let endOff = endText.length - endSpace - close.length;
  if (startText.slice(startSpace, startSpace + open.length) == open && endText.slice(endOff, endOff + close.length) == close) {
    return {
      open: {
        pos: from + startSpace + open.length,
        margin: /\s/.test(startText.charAt(startSpace + open.length)) ? 1 : 0
      },
      close: {
        pos: to - endSpace - close.length,
        margin: /\s/.test(endText.charAt(endOff - 1)) ? 1 : 0
      }
    };
  }
  return null;
}
function selectedLineRanges(state) {
  let ranges = [];
  for (let r of state.selection.ranges) {
    let fromLine = state.doc.lineAt(r.from);
    let toLine = r.to <= fromLine.to ? fromLine : state.doc.lineAt(r.to);
    if (toLine.from > fromLine.from && toLine.from == r.to)
      toLine = r.to == fromLine.to + 1 ? fromLine : state.doc.lineAt(r.to - 1);
    let last = ranges.length - 1;
    if (last >= 0 && ranges[last].to > fromLine.from)
      ranges[last].to = toLine.to;
    else
      ranges.push({ from: fromLine.from + /^\s*/.exec(fromLine.text)[0].length, to: toLine.to });
  }
  return ranges;
}
function changeBlockComment(option, state, ranges = state.selection.ranges) {
  let tokens = ranges.map((r) => getConfig(state, r.from).block);
  if (!tokens.every((c) => c))
    return null;
  let comments = ranges.map((r, i) => findBlockComment(state, tokens[i], r.from, r.to));
  if (option != 2 && !comments.every((c) => c)) {
    return { changes: state.changes(ranges.map((range, i) => {
      if (comments[i])
        return [];
      return [{ from: range.from, insert: tokens[i].open + " " }, { from: range.to, insert: " " + tokens[i].close }];
    })) };
  } else if (option != 1 && comments.some((c) => c)) {
    let changes = [];
    for (let i = 0, comment;i < comments.length; i++)
      if (comment = comments[i]) {
        let token = tokens[i], { open, close } = comment;
        changes.push({ from: open.pos - token.open.length, to: open.pos + open.margin }, { from: close.pos - close.margin, to: close.pos + token.close.length });
      }
    return { changes };
  }
  return null;
}
function changeLineComment(option, state, ranges = state.selection.ranges) {
  let lines = [];
  let prevLine = -1;
  ranges:
    for (let { from, to } of ranges) {
      let startI = lines.length, minIndent = 1e9, token;
      for (let pos = from;pos <= to; ) {
        let line = state.doc.lineAt(pos);
        if (token == undefined) {
          token = getConfig(state, line.from).line;
          if (!token)
            continue ranges;
        }
        if (line.from > prevLine && (from == to || to > line.from)) {
          prevLine = line.from;
          let indent = /^\s*/.exec(line.text)[0].length;
          let empty = indent == line.length;
          let comment = line.text.slice(indent, indent + token.length) == token ? indent : -1;
          if (indent < line.text.length && indent < minIndent)
            minIndent = indent;
          lines.push({ line, comment, token, indent, empty, single: false });
        }
        pos = line.to + 1;
      }
      if (minIndent < 1e9) {
        for (let i = startI;i < lines.length; i++)
          if (lines[i].indent < lines[i].line.text.length)
            lines[i].indent = minIndent;
      }
      if (lines.length == startI + 1)
        lines[startI].single = true;
    }
  if (option != 2 && lines.some((l) => l.comment < 0 && (!l.empty || l.single))) {
    let changes = [];
    for (let { line, token, indent, empty, single } of lines)
      if (single || !empty)
        changes.push({ from: line.from + indent, insert: token + " " });
    let changeSet = state.changes(changes);
    return { changes: changeSet, selection: state.selection.map(changeSet, 1) };
  } else if (option != 1 && lines.some((l) => l.comment >= 0)) {
    let changes = [];
    for (let { line, comment, token } of lines)
      if (comment >= 0) {
        let from = line.from + comment, to = from + token.length;
        if (line.text[to - line.from] == " ")
          to++;
        changes.push({ from, to });
      }
    return { changes };
  }
  return null;
}
var fromHistory = /* @__PURE__ */ Annotation.define();
var isolateHistory = /* @__PURE__ */ Annotation.define();
var invertedEffects = /* @__PURE__ */ Facet.define();
var historyConfig = /* @__PURE__ */ Facet.define({
  combine(configs) {
    return combineConfig(configs, {
      minDepth: 100,
      newGroupDelay: 500,
      joinToEvent: (_t, isAdjacent) => isAdjacent
    }, {
      minDepth: Math.max,
      newGroupDelay: Math.min,
      joinToEvent: (a, b) => (tr, adj) => a(tr, adj) || b(tr, adj)
    });
  }
});
var historyField_ = /* @__PURE__ */ StateField.define({
  create() {
    return HistoryState.empty;
  },
  update(state, tr) {
    let config = tr.state.facet(historyConfig);
    let fromHist = tr.annotation(fromHistory);
    if (fromHist) {
      let item = HistEvent.fromTransaction(tr, fromHist.selection), from = fromHist.side;
      let other = from == 0 ? state.undone : state.done;
      if (item)
        other = updateBranch(other, other.length, config.minDepth, item);
      else
        other = addSelection(other, tr.startState.selection);
      return new HistoryState(from == 0 ? fromHist.rest : other, from == 0 ? other : fromHist.rest);
    }
    let isolate = tr.annotation(isolateHistory);
    if (isolate == "full" || isolate == "before")
      state = state.isolate();
    if (tr.annotation(Transaction.addToHistory) === false)
      return !tr.changes.empty ? state.addMapping(tr.changes.desc) : state;
    let event = HistEvent.fromTransaction(tr);
    let time = tr.annotation(Transaction.time), userEvent = tr.annotation(Transaction.userEvent);
    if (event)
      state = state.addChanges(event, time, userEvent, config, tr);
    else if (tr.selection)
      state = state.addSelection(tr.startState.selection, time, userEvent, config.newGroupDelay);
    if (isolate == "full" || isolate == "after")
      state = state.isolate();
    return state;
  },
  toJSON(value) {
    return { done: value.done.map((e) => e.toJSON()), undone: value.undone.map((e) => e.toJSON()) };
  },
  fromJSON(json) {
    return new HistoryState(json.done.map(HistEvent.fromJSON), json.undone.map(HistEvent.fromJSON));
  }
});
function history2(config = {}) {
  return [
    historyField_,
    historyConfig.of(config),
    EditorView.domEventHandlers({
      beforeinput(e, view) {
        let command = e.inputType == "historyUndo" ? undo : e.inputType == "historyRedo" ? redo : null;
        if (!command)
          return false;
        e.preventDefault();
        return command(view);
      }
    })
  ];
}
function cmd(side, selection) {
  return function({ state, dispatch }) {
    if (!selection && state.readOnly)
      return false;
    let historyState = state.field(historyField_, false);
    if (!historyState)
      return false;
    let tr = historyState.pop(side, state, selection);
    if (!tr)
      return false;
    dispatch(tr);
    return true;
  };
}
var undo = /* @__PURE__ */ cmd(0, false);
var redo = /* @__PURE__ */ cmd(1, false);
var undoSelection = /* @__PURE__ */ cmd(0, true);
var redoSelection = /* @__PURE__ */ cmd(1, true);
class HistEvent {
  constructor(changes, effects, mapped, startSelection, selectionsAfter) {
    this.changes = changes;
    this.effects = effects;
    this.mapped = mapped;
    this.startSelection = startSelection;
    this.selectionsAfter = selectionsAfter;
  }
  setSelAfter(after) {
    return new HistEvent(this.changes, this.effects, this.mapped, this.startSelection, after);
  }
  toJSON() {
    var _a, _b, _c;
    return {
      changes: (_a = this.changes) === null || _a === undefined ? undefined : _a.toJSON(),
      mapped: (_b = this.mapped) === null || _b === undefined ? undefined : _b.toJSON(),
      startSelection: (_c = this.startSelection) === null || _c === undefined ? undefined : _c.toJSON(),
      selectionsAfter: this.selectionsAfter.map((s) => s.toJSON())
    };
  }
  static fromJSON(json) {
    return new HistEvent(json.changes && ChangeSet.fromJSON(json.changes), [], json.mapped && ChangeDesc.fromJSON(json.mapped), json.startSelection && EditorSelection.fromJSON(json.startSelection), json.selectionsAfter.map(EditorSelection.fromJSON));
  }
  static fromTransaction(tr, selection) {
    let effects = none2;
    for (let invert of tr.startState.facet(invertedEffects)) {
      let result = invert(tr);
      if (result.length)
        effects = effects.concat(result);
    }
    if (!effects.length && tr.changes.empty)
      return null;
    return new HistEvent(tr.changes.invert(tr.startState.doc), effects, undefined, selection || tr.startState.selection, none2);
  }
  static selection(selections) {
    return new HistEvent(undefined, none2, undefined, undefined, selections);
  }
}
function updateBranch(branch, to, maxLen, newEvent) {
  let start = to + 1 > maxLen + 20 ? to - maxLen - 1 : 0;
  let newBranch = branch.slice(start, to);
  newBranch.push(newEvent);
  return newBranch;
}
function isAdjacent(a, b) {
  let ranges = [], isAdjacent = false;
  a.iterChangedRanges((f, t) => ranges.push(f, t));
  b.iterChangedRanges((_f, _t, f, t) => {
    for (let i = 0;i < ranges.length; ) {
      let from = ranges[i++], to = ranges[i++];
      if (t >= from && f <= to)
        isAdjacent = true;
    }
  });
  return isAdjacent;
}
function eqSelectionShape(a, b) {
  return a.ranges.length == b.ranges.length && a.ranges.filter((r, i) => r.empty != b.ranges[i].empty).length === 0;
}
function conc(a, b) {
  return !a.length ? b : !b.length ? a : a.concat(b);
}
var none2 = [];
var MaxSelectionsPerEvent = 200;
function addSelection(branch, selection) {
  if (!branch.length) {
    return [HistEvent.selection([selection])];
  } else {
    let lastEvent = branch[branch.length - 1];
    let sels = lastEvent.selectionsAfter.slice(Math.max(0, lastEvent.selectionsAfter.length - MaxSelectionsPerEvent));
    if (sels.length && sels[sels.length - 1].eq(selection))
      return branch;
    sels.push(selection);
    return updateBranch(branch, branch.length - 1, 1e9, lastEvent.setSelAfter(sels));
  }
}
function popSelection(branch) {
  let last = branch[branch.length - 1];
  let newBranch = branch.slice();
  newBranch[branch.length - 1] = last.setSelAfter(last.selectionsAfter.slice(0, last.selectionsAfter.length - 1));
  return newBranch;
}
function addMappingToBranch(branch, mapping) {
  if (!branch.length)
    return branch;
  let length = branch.length, selections = none2;
  while (length) {
    let event = mapEvent(branch[length - 1], mapping, selections);
    if (event.changes && !event.changes.empty || event.effects.length) {
      let result = branch.slice(0, length);
      result[length - 1] = event;
      return result;
    } else {
      mapping = event.mapped;
      length--;
      selections = event.selectionsAfter;
    }
  }
  return selections.length ? [HistEvent.selection(selections)] : none2;
}
function mapEvent(event, mapping, extraSelections) {
  let selections = conc(event.selectionsAfter.length ? event.selectionsAfter.map((s) => s.map(mapping)) : none2, extraSelections);
  if (!event.changes)
    return HistEvent.selection(selections);
  let mappedChanges = event.changes.map(mapping), before = mapping.mapDesc(event.changes, true);
  let fullMapping = event.mapped ? event.mapped.composeDesc(before) : before;
  return new HistEvent(mappedChanges, StateEffect.mapEffects(event.effects, mapping), fullMapping, event.startSelection.map(before), selections);
}
var joinableUserEvent = /^(input\.type|delete)($|\.)/;

class HistoryState {
  constructor(done, undone, prevTime = 0, prevUserEvent = undefined) {
    this.done = done;
    this.undone = undone;
    this.prevTime = prevTime;
    this.prevUserEvent = prevUserEvent;
  }
  isolate() {
    return this.prevTime ? new HistoryState(this.done, this.undone) : this;
  }
  addChanges(event, time, userEvent, config, tr) {
    let done = this.done, lastEvent = done[done.length - 1];
    if (lastEvent && lastEvent.changes && !lastEvent.changes.empty && event.changes && (!userEvent || joinableUserEvent.test(userEvent)) && (!lastEvent.selectionsAfter.length && time - this.prevTime < config.newGroupDelay && config.joinToEvent(tr, isAdjacent(lastEvent.changes, event.changes)) || userEvent == "input.type.compose")) {
      done = updateBranch(done, done.length - 1, config.minDepth, new HistEvent(event.changes.compose(lastEvent.changes), conc(StateEffect.mapEffects(event.effects, lastEvent.changes), lastEvent.effects), lastEvent.mapped, lastEvent.startSelection, none2));
    } else {
      done = updateBranch(done, done.length, config.minDepth, event);
    }
    return new HistoryState(done, none2, time, userEvent);
  }
  addSelection(selection, time, userEvent, newGroupDelay) {
    let last = this.done.length ? this.done[this.done.length - 1].selectionsAfter : none2;
    if (last.length > 0 && time - this.prevTime < newGroupDelay && userEvent == this.prevUserEvent && userEvent && /^select($|\.)/.test(userEvent) && eqSelectionShape(last[last.length - 1], selection))
      return this;
    return new HistoryState(addSelection(this.done, selection), this.undone, time, userEvent);
  }
  addMapping(mapping) {
    return new HistoryState(addMappingToBranch(this.done, mapping), addMappingToBranch(this.undone, mapping), this.prevTime, this.prevUserEvent);
  }
  pop(side, state, onlySelection) {
    let branch = side == 0 ? this.done : this.undone;
    if (branch.length == 0)
      return null;
    let event = branch[branch.length - 1], selection = event.selectionsAfter[0] || (event.startSelection ? event.startSelection.map(event.changes.invertedDesc, 1) : state.selection);
    if (onlySelection && event.selectionsAfter.length) {
      return state.update({
        selection: event.selectionsAfter[event.selectionsAfter.length - 1],
        annotations: fromHistory.of({ side, rest: popSelection(branch), selection }),
        userEvent: side == 0 ? "select.undo" : "select.redo",
        scrollIntoView: true
      });
    } else if (!event.changes) {
      return null;
    } else {
      let rest = branch.length == 1 ? none2 : branch.slice(0, branch.length - 1);
      if (event.mapped)
        rest = addMappingToBranch(rest, event.mapped);
      return state.update({
        changes: event.changes,
        selection: event.startSelection,
        effects: event.effects,
        annotations: fromHistory.of({ side, rest, selection }),
        filter: false,
        userEvent: side == 0 ? "undo" : "redo",
        scrollIntoView: true
      });
    }
  }
}
HistoryState.empty = /* @__PURE__ */ new HistoryState(none2, none2);
var historyKeymap = [
  { key: "Mod-z", run: undo, preventDefault: true },
  { key: "Mod-y", mac: "Mod-Shift-z", run: redo, preventDefault: true },
  { linux: "Ctrl-Shift-z", run: redo, preventDefault: true },
  { key: "Mod-u", run: undoSelection, preventDefault: true },
  { key: "Alt-u", mac: "Mod-Shift-u", run: redoSelection, preventDefault: true }
];
function updateSel(sel, by) {
  return EditorSelection.create(sel.ranges.map(by), sel.mainIndex);
}
function setSel(state, selection) {
  return state.update({ selection, scrollIntoView: true, userEvent: "select" });
}
function moveSel({ state, dispatch }, how) {
  let selection = updateSel(state.selection, how);
  if (selection.eq(state.selection, true))
    return false;
  dispatch(setSel(state, selection));
  return true;
}
function rangeEnd(range, forward) {
  return EditorSelection.cursor(forward ? range.to : range.from);
}
function cursorByChar(view, forward) {
  return moveSel(view, (range) => range.empty ? view.moveByChar(range, forward) : rangeEnd(range, forward));
}
function ltrAtCursor(view) {
  return view.textDirectionAt(view.state.selection.main.head) == Direction.LTR;
}
var cursorCharLeft = (view) => cursorByChar(view, !ltrAtCursor(view));
var cursorCharRight = (view) => cursorByChar(view, ltrAtCursor(view));
function cursorByGroup(view, forward) {
  return moveSel(view, (range) => range.empty ? view.moveByGroup(range, forward) : rangeEnd(range, forward));
}
var cursorGroupLeft = (view) => cursorByGroup(view, !ltrAtCursor(view));
var cursorGroupRight = (view) => cursorByGroup(view, ltrAtCursor(view));
var segmenter = typeof Intl != "undefined" && Intl.Segmenter ? /* @__PURE__ */ new Intl.Segmenter(undefined, { granularity: "word" }) : null;
function interestingNode(state, node, bracketProp) {
  if (node.type.prop(bracketProp))
    return true;
  let len = node.to - node.from;
  return len && (len > 2 || /[^\s,.;:]/.test(state.sliceDoc(node.from, node.to))) || node.firstChild;
}
function moveBySyntax(state, start, forward) {
  let pos = syntaxTree(state).resolveInner(start.head);
  let bracketProp = forward ? NodeProp.closedBy : NodeProp.openedBy;
  for (let at = start.head;; ) {
    let next = forward ? pos.childAfter(at) : pos.childBefore(at);
    if (!next)
      break;
    if (interestingNode(state, next, bracketProp))
      pos = next;
    else
      at = forward ? next.to : next.from;
  }
  let bracket = pos.type.prop(bracketProp), match, newPos;
  if (bracket && (match = forward ? matchBrackets(state, pos.from, 1) : matchBrackets(state, pos.to, -1)) && match.matched)
    newPos = forward ? match.end.to : match.end.from;
  else
    newPos = forward ? pos.to : pos.from;
  return EditorSelection.cursor(newPos, forward ? -1 : 1);
}
var cursorSyntaxLeft = (view) => moveSel(view, (range) => moveBySyntax(view.state, range, !ltrAtCursor(view)));
var cursorSyntaxRight = (view) => moveSel(view, (range) => moveBySyntax(view.state, range, ltrAtCursor(view)));
function cursorByLine(view, forward) {
  return moveSel(view, (range) => {
    if (!range.empty)
      return rangeEnd(range, forward);
    let moved = view.moveVertically(range, forward);
    return moved.head != range.head ? moved : view.moveToLineBoundary(range, forward);
  });
}
var cursorLineUp = (view) => cursorByLine(view, false);
var cursorLineDown = (view) => cursorByLine(view, true);
function pageInfo(view) {
  let selfScroll = view.scrollDOM.clientHeight < view.scrollDOM.scrollHeight - 2;
  let marginTop = 0, marginBottom = 0, height;
  if (selfScroll) {
    for (let source of view.state.facet(EditorView.scrollMargins)) {
      let margins = source(view);
      if (margins === null || margins === undefined ? undefined : margins.top)
        marginTop = Math.max(margins === null || margins === undefined ? undefined : margins.top, marginTop);
      if (margins === null || margins === undefined ? undefined : margins.bottom)
        marginBottom = Math.max(margins === null || margins === undefined ? undefined : margins.bottom, marginBottom);
    }
    height = view.scrollDOM.clientHeight - marginTop - marginBottom;
  } else {
    height = (view.dom.ownerDocument.defaultView || window).innerHeight;
  }
  return {
    marginTop,
    marginBottom,
    selfScroll,
    height: Math.max(view.defaultLineHeight, height - 5)
  };
}
function cursorByPage(view, forward) {
  let page = pageInfo(view);
  let { state } = view, selection = updateSel(state.selection, (range) => {
    return range.empty ? view.moveVertically(range, forward, page.height) : rangeEnd(range, forward);
  });
  if (selection.eq(state.selection))
    return false;
  let effect;
  if (page.selfScroll) {
    let startPos = view.coordsAtPos(state.selection.main.head);
    let scrollRect = view.scrollDOM.getBoundingClientRect();
    let scrollTop = scrollRect.top + page.marginTop, scrollBottom = scrollRect.bottom - page.marginBottom;
    if (startPos && startPos.top > scrollTop && startPos.bottom < scrollBottom)
      effect = EditorView.scrollIntoView(selection.main.head, { y: "start", yMargin: startPos.top - scrollTop });
  }
  view.dispatch(setSel(state, selection), { effects: effect });
  return true;
}
var cursorPageUp = (view) => cursorByPage(view, false);
var cursorPageDown = (view) => cursorByPage(view, true);
function moveByLineBoundary(view, start, forward) {
  let line = view.lineBlockAt(start.head), moved = view.moveToLineBoundary(start, forward);
  if (moved.head == start.head && moved.head != (forward ? line.to : line.from))
    moved = view.moveToLineBoundary(start, forward, false);
  if (!forward && moved.head == line.from && line.length) {
    let space = /^\s*/.exec(view.state.sliceDoc(line.from, Math.min(line.from + 100, line.to)))[0].length;
    if (space && start.head != line.from + space)
      moved = EditorSelection.cursor(line.from + space);
  }
  return moved;
}
var cursorLineBoundaryForward = (view) => moveSel(view, (range) => moveByLineBoundary(view, range, true));
var cursorLineBoundaryBackward = (view) => moveSel(view, (range) => moveByLineBoundary(view, range, false));
var cursorLineBoundaryLeft = (view) => moveSel(view, (range) => moveByLineBoundary(view, range, !ltrAtCursor(view)));
var cursorLineBoundaryRight = (view) => moveSel(view, (range) => moveByLineBoundary(view, range, ltrAtCursor(view)));
var cursorLineStart = (view) => moveSel(view, (range) => view.moveToLineBoundary(range, false, false));
var cursorLineEnd = (view) => moveSel(view, (range) => view.moveToLineBoundary(range, true, false));
function toMatchingBracket(state, dispatch, extend) {
  let found = false, selection = updateSel(state.selection, (range) => {
    let matching = matchBrackets(state, range.head, -1) || matchBrackets(state, range.head, 1) || range.head > 0 && matchBrackets(state, range.head - 1, 1) || range.head < state.doc.length && matchBrackets(state, range.head + 1, -1);
    if (!matching || !matching.end)
      return range;
    found = true;
    let head = matching.start.from == range.head ? matching.end.to : matching.end.from;
    return extend ? EditorSelection.range(range.anchor, head) : EditorSelection.cursor(head);
  });
  if (!found)
    return false;
  dispatch(setSel(state, selection));
  return true;
}
var cursorMatchingBracket = ({ state, dispatch }) => toMatchingBracket(state, dispatch, false);
function extendSel(target, forward, how) {
  let selection = updateSel(target.state.selection, (range) => {
    if (range.undirectional && range.head >= range.anchor != forward)
      range = EditorSelection.range(range.head, range.anchor);
    let head = how(range);
    return EditorSelection.range(range.anchor, head.head, head.goalColumn, head.bidiLevel || undefined, head.assoc);
  });
  if (selection.eq(target.state.selection))
    return false;
  target.dispatch(setSel(target.state, selection));
  return true;
}
function selectByChar(view, forward) {
  return extendSel(view, forward, (range) => view.moveByChar(range, forward));
}
var selectCharLeft = (view) => selectByChar(view, !ltrAtCursor(view));
var selectCharRight = (view) => selectByChar(view, ltrAtCursor(view));
function selectByGroup(view, forward) {
  return extendSel(view, forward, (range) => view.moveByGroup(range, forward));
}
var selectGroupLeft = (view) => selectByGroup(view, !ltrAtCursor(view));
var selectGroupRight = (view) => selectByGroup(view, ltrAtCursor(view));
var selectSyntaxLeft = (view) => {
  let forward = !ltrAtCursor(view);
  return extendSel(view, forward, (range) => moveBySyntax(view.state, range, forward));
};
var selectSyntaxRight = (view) => {
  let forward = ltrAtCursor(view);
  return extendSel(view, forward, (range) => moveBySyntax(view.state, range, forward));
};
function selectByLine(view, forward) {
  return extendSel(view, forward, (range) => view.moveVertically(range, forward));
}
var selectLineUp = (view) => selectByLine(view, false);
var selectLineDown = (view) => selectByLine(view, true);
function selectByPage(view, forward) {
  return extendSel(view, forward, (range) => view.moveVertically(range, forward, pageInfo(view).height));
}
var selectPageUp = (view) => selectByPage(view, false);
var selectPageDown = (view) => selectByPage(view, true);
var selectLineBoundaryForward = (view) => extendSel(view, true, (range) => moveByLineBoundary(view, range, true));
var selectLineBoundaryBackward = (view) => extendSel(view, false, (range) => moveByLineBoundary(view, range, false));
var selectLineBoundaryLeft = (view) => {
  let forward = !ltrAtCursor(view);
  return extendSel(view, forward, (range) => moveByLineBoundary(view, range, forward));
};
var selectLineBoundaryRight = (view) => {
  let forward = ltrAtCursor(view);
  return extendSel(view, forward, (range) => moveByLineBoundary(view, range, forward));
};
var selectLineStart = (view) => extendSel(view, false, (range) => EditorSelection.cursor(view.lineBlockAt(range.head).from));
var selectLineEnd = (view) => extendSel(view, true, (range) => EditorSelection.cursor(view.lineBlockAt(range.head).to));
var cursorDocStart = ({ state, dispatch }) => {
  dispatch(setSel(state, { anchor: 0 }));
  return true;
};
var cursorDocEnd = ({ state, dispatch }) => {
  dispatch(setSel(state, { anchor: state.doc.length }));
  return true;
};
var selectDocStart = ({ state, dispatch }) => {
  dispatch(setSel(state, { anchor: state.selection.main.anchor, head: 0 }));
  return true;
};
var selectDocEnd = ({ state, dispatch }) => {
  dispatch(setSel(state, { anchor: state.selection.main.anchor, head: state.doc.length }));
  return true;
};
var selectAll = ({ state, dispatch }) => {
  dispatch(state.update({ selection: { anchor: 0, head: state.doc.length }, userEvent: "select" }));
  return true;
};
var selectLine = ({ state, dispatch }) => {
  let ranges = selectedLineBlocks(state).map(({ from, to }) => EditorSelection.undirectionalRange(from, Math.min(to + 1, state.doc.length)));
  dispatch(state.update({ selection: EditorSelection.create(ranges), userEvent: "select" }));
  return true;
};
var selectParentSyntax = ({ state, dispatch }) => {
  let selection = updateSel(state.selection, (range) => {
    let tree = syntaxTree(state), stack = tree.resolveStack(range.from, 1);
    if (range.empty) {
      let stackBefore = tree.resolveStack(range.from, -1);
      if (stackBefore.node.from >= stack.node.from && stackBefore.node.to <= stack.node.to)
        stack = stackBefore;
    }
    for (let cur = stack;cur; cur = cur.next) {
      let { node } = cur;
      if ((node.from < range.from && node.to >= range.to || node.to > range.to && node.from <= range.from) && cur.next)
        return EditorSelection.undirectionalRange(node.from, node.to);
    }
    return range;
  });
  if (selection.eq(state.selection))
    return false;
  dispatch(setSel(state, selection));
  return true;
};
function addCursorVertically(view, forward) {
  let { state } = view, sel = state.selection, ranges = state.selection.ranges.slice();
  for (let range of state.selection.ranges) {
    let line = state.doc.lineAt(range.head);
    if (forward ? line.to < view.state.doc.length : line.from > 0)
      for (let cur = range;; ) {
        let next = view.moveVertically(cur, forward);
        if (next.head < line.from || next.head > line.to) {
          if (!ranges.some((r) => r.head == next.head))
            ranges.push(next);
          break;
        } else if (next.head == cur.head) {
          break;
        } else {
          cur = next;
        }
      }
  }
  if (ranges.length == sel.ranges.length)
    return false;
  view.dispatch(setSel(state, EditorSelection.create(ranges, ranges.length - 1)));
  return true;
}
var addCursorAbove = (view) => addCursorVertically(view, false);
var addCursorBelow = (view) => addCursorVertically(view, true);
var simplifySelection = ({ state, dispatch }) => {
  let cur = state.selection, selection = null;
  if (cur.ranges.length > 1)
    selection = EditorSelection.create([cur.main]);
  else if (!cur.main.empty)
    selection = EditorSelection.create([EditorSelection.cursor(cur.main.head)]);
  if (!selection)
    return false;
  dispatch(setSel(state, selection));
  return true;
};
function deleteBy(target, by) {
  if (target.state.readOnly)
    return false;
  let event = "delete.selection", { state } = target;
  let changes = state.changeByRange((range) => {
    let { from, to } = range;
    if (from == to) {
      let towards = by(range);
      if (towards < from) {
        event = "delete.backward";
        towards = skipAtomic(target, towards, false);
      } else if (towards > from) {
        event = "delete.forward";
        towards = skipAtomic(target, towards, true);
      }
      from = Math.min(from, towards);
      to = Math.max(to, towards);
    } else {
      from = skipAtomic(target, from, false);
      to = skipAtomic(target, to, true);
    }
    return from == to ? { range } : { changes: { from, to }, range: EditorSelection.cursor(from, from < range.head ? -1 : 1) };
  });
  if (changes.changes.empty)
    return false;
  target.dispatch(state.update(changes, {
    scrollIntoView: true,
    userEvent: event,
    effects: event == "delete.selection" ? EditorView.announce.of(state.phrase("Selection deleted")) : undefined
  }));
  return true;
}
function skipAtomic(target, pos, forward) {
  if (target instanceof EditorView)
    for (let ranges of target.state.facet(EditorView.atomicRanges).map((f) => f(target)))
      ranges.between(pos, pos, (from, to) => {
        if (from < pos && to > pos)
          pos = forward ? to : from;
      });
  return pos;
}
var deleteByChar = (target, forward, byIndentUnit) => deleteBy(target, (range) => {
  let pos = range.from, { state } = target, line = state.doc.lineAt(pos), before, targetPos;
  if (byIndentUnit && !forward && pos > line.from && pos < line.from + 200 && !/[^ \t]/.test(before = line.text.slice(0, pos - line.from))) {
    if (before[before.length - 1] == "\t")
      return pos - 1;
    let col = countColumn(before, state.tabSize), drop = col % getIndentUnit(state) || getIndentUnit(state);
    for (let i = 0;i < drop && before[before.length - 1 - i] == " "; i++)
      pos--;
    targetPos = pos;
  } else {
    targetPos = findClusterBreak2(line.text, pos - line.from, forward, forward) + line.from;
    if (targetPos == pos && line.number != (forward ? state.doc.lines : 1))
      targetPos += forward ? 1 : -1;
    else if (!forward && /[\ufe00-\ufe0f]/.test(line.text.slice(targetPos - line.from, pos - line.from)))
      targetPos = findClusterBreak2(line.text, targetPos - line.from, false, false) + line.from;
  }
  return targetPos;
});
var deleteCharBackward = (view) => deleteByChar(view, false, true);
var deleteCharForward = (view) => deleteByChar(view, true, false);
var deleteByGroup = (target, forward) => deleteBy(target, (range) => {
  let pos = range.head, { state } = target, line = state.doc.lineAt(pos);
  let categorize = state.charCategorizer(pos);
  for (let cat = null;; ) {
    if (pos == (forward ? line.to : line.from)) {
      if (pos == range.head && line.number != (forward ? state.doc.lines : 1))
        pos += forward ? 1 : -1;
      break;
    }
    let next = findClusterBreak2(line.text, pos - line.from, forward) + line.from;
    let nextChar = line.text.slice(Math.min(pos, next) - line.from, Math.max(pos, next) - line.from);
    let nextCat = categorize(nextChar);
    if (cat != null && nextCat != cat)
      break;
    if (nextChar != " " || pos != range.head)
      cat = nextCat;
    pos = next;
  }
  return pos;
});
var deleteGroupBackward = (target) => deleteByGroup(target, false);
var deleteGroupForward = (target) => deleteByGroup(target, true);
var deleteToLineEnd = (view) => deleteBy(view, (range) => {
  let lineEnd = view.lineBlockAt(range.head).to;
  return range.head < lineEnd ? lineEnd : Math.min(view.state.doc.length, range.head + 1);
});
var deleteLineBoundaryBackward = (view) => deleteBy(view, (range) => {
  let lineStart = view.moveToLineBoundary(range, false).head;
  return range.head > lineStart ? lineStart : Math.max(0, range.head - 1);
});
var deleteLineBoundaryForward = (view) => deleteBy(view, (range) => {
  let lineStart = view.moveToLineBoundary(range, true).head;
  return range.head < lineStart ? lineStart : Math.min(view.state.doc.length, range.head + 1);
});
var splitLine = ({ state, dispatch }) => {
  if (state.readOnly)
    return false;
  let changes = state.changeByRange((range) => {
    return {
      changes: { from: range.from, to: range.to, insert: Text.of(["", ""]) },
      range: EditorSelection.cursor(range.from)
    };
  });
  dispatch(state.update(changes, { scrollIntoView: true, userEvent: "input" }));
  return true;
};
var transposeChars = ({ state, dispatch }) => {
  if (state.readOnly)
    return false;
  let changes = state.changeByRange((range) => {
    if (!range.empty || range.from == 0 || range.from == state.doc.length)
      return { range };
    let pos = range.from, line = state.doc.lineAt(pos);
    let from = pos == line.from ? pos - 1 : findClusterBreak2(line.text, pos - line.from, false) + line.from;
    let to = pos == line.to ? pos + 1 : findClusterBreak2(line.text, pos - line.from, true) + line.from;
    return {
      changes: { from, to, insert: state.doc.slice(pos, to).append(state.doc.slice(from, pos)) },
      range: EditorSelection.cursor(to)
    };
  });
  if (changes.changes.empty)
    return false;
  dispatch(state.update(changes, { scrollIntoView: true, userEvent: "move.character" }));
  return true;
};
function selectedLineBlocks(state) {
  let blocks = [], upto = -1;
  for (let range of state.selection.ranges) {
    let startLine = state.doc.lineAt(range.from), endLine = state.doc.lineAt(range.to);
    if (!range.empty && range.to == endLine.from)
      endLine = state.doc.lineAt(range.to - 1);
    if (upto >= startLine.number) {
      let prev = blocks[blocks.length - 1];
      prev.to = endLine.to;
      prev.ranges.push(range);
    } else {
      blocks.push({ from: startLine.from, to: endLine.to, ranges: [range] });
    }
    upto = endLine.number + 1;
  }
  return blocks;
}
function moveLine(state, dispatch, forward) {
  if (state.readOnly)
    return false;
  let changes = [], ranges = [];
  for (let block of selectedLineBlocks(state)) {
    if (forward ? block.to == state.doc.length : block.from == 0)
      continue;
    let nextLine = state.doc.lineAt(forward ? block.to + 1 : block.from - 1);
    let size = nextLine.length + 1;
    if (forward) {
      changes.push({ from: block.to, to: nextLine.to }, { from: block.from, insert: nextLine.text + state.lineBreak });
      for (let r of block.ranges)
        ranges.push(EditorSelection.range(Math.min(state.doc.length, r.anchor + size), Math.min(state.doc.length, r.head + size)));
    } else {
      changes.push({ from: nextLine.from, to: block.from }, { from: block.to, insert: state.lineBreak + nextLine.text });
      for (let r of block.ranges)
        ranges.push(EditorSelection.range(r.anchor - size, r.head - size));
    }
  }
  if (!changes.length)
    return false;
  dispatch(state.update({
    changes,
    scrollIntoView: true,
    selection: EditorSelection.create(ranges, state.selection.mainIndex),
    userEvent: "move.line"
  }));
  return true;
}
var moveLineUp = ({ state, dispatch }) => moveLine(state, dispatch, false);
var moveLineDown = ({ state, dispatch }) => moveLine(state, dispatch, true);
function copyLine(state, dispatch, forward) {
  if (state.readOnly)
    return false;
  let changes = [];
  for (let block of selectedLineBlocks(state)) {
    if (forward)
      changes.push({ from: block.from, insert: state.doc.slice(block.from, block.to) + state.lineBreak });
    else
      changes.push({ from: block.to, insert: state.lineBreak + state.doc.slice(block.from, block.to) });
  }
  let changeSet = state.changes(changes);
  dispatch(state.update({
    changes: changeSet,
    selection: state.selection.map(changeSet, forward ? 1 : -1),
    scrollIntoView: true,
    userEvent: "input.copyline"
  }));
  return true;
}
var copyLineUp = ({ state, dispatch }) => copyLine(state, dispatch, false);
var copyLineDown = ({ state, dispatch }) => copyLine(state, dispatch, true);
var deleteLine = (view) => {
  if (view.state.readOnly)
    return false;
  let { state } = view, changes = state.changes(selectedLineBlocks(state).map(({ from, to }) => {
    if (from > 0)
      from--;
    else if (to < state.doc.length)
      to++;
    return { from, to };
  }));
  let selection = updateSel(state.selection, (range) => {
    let dist = undefined;
    if (view.lineWrapping) {
      let block = view.lineBlockAt(range.head), pos = view.coordsAtPos(range.head, range.assoc || 1);
      if (pos)
        dist = block.bottom + view.documentTop - pos.bottom + view.defaultLineHeight / 2;
    }
    return view.moveVertically(range, true, dist);
  }).map(changes);
  view.dispatch({ changes, selection, scrollIntoView: true, userEvent: "delete.line" });
  return true;
};
function isBetweenBrackets(state, pos) {
  if (/\(\)|\[\]|\{\}/.test(state.sliceDoc(pos - 1, pos + 1)))
    return { from: pos, to: pos };
  let context = syntaxTree(state).resolveInner(pos);
  let before = context.childBefore(pos), after = context.childAfter(pos), closedBy;
  if (before && after && before.to <= pos && after.from >= pos && (closedBy = before.type.prop(NodeProp.closedBy)) && closedBy.indexOf(after.name) > -1 && state.doc.lineAt(before.to).from == state.doc.lineAt(after.from).from && !/\S/.test(state.sliceDoc(before.to, after.from)))
    return { from: before.to, to: after.from };
  return null;
}
var insertNewlineAndIndent = /* @__PURE__ */ newlineAndIndent(false);
var insertBlankLine = /* @__PURE__ */ newlineAndIndent(true);
function newlineAndIndent(atEof) {
  return ({ state, dispatch }) => {
    if (state.readOnly)
      return false;
    let changes = state.changeByRange((range) => {
      let { from, to } = range, line = state.doc.lineAt(from);
      let explode = !atEof && from == to && isBetweenBrackets(state, from);
      if (atEof)
        from = to = (to <= line.to ? line : state.doc.lineAt(to)).to;
      let cx = new IndentContext(state, { simulateBreak: from, simulateDoubleBreak: !!explode });
      let indent = getIndentation(cx, from);
      if (indent == null)
        indent = countColumn(/^\s*/.exec(state.doc.lineAt(from).text)[0], state.tabSize);
      while (to < line.to && /\s/.test(line.text[to - line.from]))
        to++;
      if (explode)
        ({ from, to } = explode);
      else if (from > line.from && from < line.from + 100 && !/\S/.test(line.text.slice(0, from)))
        from = line.from;
      let insert = ["", indentString(state, indent)];
      if (explode)
        insert.push(indentString(state, cx.lineIndent(line.from, -1)));
      return {
        changes: { from, to, insert: Text.of(insert) },
        range: EditorSelection.cursor(from + 1 + insert[1].length)
      };
    });
    dispatch(state.update(changes, { scrollIntoView: true, userEvent: "input" }));
    return true;
  };
}
function changeBySelectedLine(state, f) {
  let atLine = -1;
  return state.changeByRange((range) => {
    let changes = [];
    for (let pos = range.from;pos <= range.to; ) {
      let line = state.doc.lineAt(pos);
      if (line.number > atLine && (range.empty || range.to > line.from)) {
        f(line, changes, range);
        atLine = line.number;
      }
      pos = line.to + 1;
    }
    let changeSet = state.changes(changes);
    return {
      changes,
      range: EditorSelection.range(changeSet.mapPos(range.anchor, 1), changeSet.mapPos(range.head, 1))
    };
  });
}
var indentSelection = ({ state, dispatch }) => {
  if (state.readOnly)
    return false;
  let updated = Object.create(null);
  let context = new IndentContext(state, { overrideIndentation: (start) => {
    let found = updated[start];
    return found == null ? -1 : found;
  } });
  let changes = changeBySelectedLine(state, (line, changes, range) => {
    let indent = getIndentation(context, line.from);
    if (indent == null)
      return;
    if (!/\S/.test(line.text))
      indent = 0;
    let cur = /^\s*/.exec(line.text)[0];
    let norm = indentString(state, indent);
    if (cur != norm || range.from < line.from + cur.length) {
      updated[line.from] = indent;
      changes.push({ from: line.from, to: line.from + cur.length, insert: norm });
    }
  });
  if (!changes.changes.empty)
    dispatch(state.update(changes, { userEvent: "indent" }));
  return true;
};
var indentMore = ({ state, dispatch }) => {
  if (state.readOnly)
    return false;
  dispatch(state.update(changeBySelectedLine(state, (line, changes) => {
    changes.push({ from: line.from, insert: state.facet(indentUnit) });
  }), { userEvent: "input.indent" }));
  return true;
};
var indentLess = ({ state, dispatch }) => {
  if (state.readOnly)
    return false;
  dispatch(state.update(changeBySelectedLine(state, (line, changes) => {
    let space = /^\s*/.exec(line.text)[0];
    if (!space)
      return;
    let col = countColumn(space, state.tabSize), keep = 0;
    let insert = indentString(state, Math.max(0, col - getIndentUnit(state)));
    while (keep < space.length && keep < insert.length && space.charCodeAt(keep) == insert.charCodeAt(keep))
      keep++;
    changes.push({ from: line.from + keep, to: line.from + space.length, insert: insert.slice(keep) });
  }), { userEvent: "delete.dedent" }));
  return true;
};
var toggleTabFocusMode = (view) => {
  view.setTabFocusMode();
  return true;
};
var emacsStyleKeymap = [
  { key: "Ctrl-b", run: cursorCharLeft, shift: selectCharLeft, preventDefault: true },
  { key: "Ctrl-f", run: cursorCharRight, shift: selectCharRight },
  { key: "Ctrl-p", run: cursorLineUp, shift: selectLineUp },
  { key: "Ctrl-n", run: cursorLineDown, shift: selectLineDown },
  { key: "Ctrl-a", run: cursorLineStart, shift: selectLineStart },
  { key: "Ctrl-e", run: cursorLineEnd, shift: selectLineEnd },
  { key: "Ctrl-d", run: deleteCharForward },
  { key: "Ctrl-h", run: deleteCharBackward },
  { key: "Ctrl-k", run: deleteToLineEnd },
  { key: "Ctrl-Alt-h", run: deleteGroupBackward },
  { key: "Ctrl-o", run: splitLine },
  { key: "Ctrl-t", run: transposeChars },
  { key: "Ctrl-v", run: cursorPageDown }
];
var standardKeymap = /* @__PURE__ */ [
  { key: "ArrowLeft", run: cursorCharLeft, shift: selectCharLeft, preventDefault: true },
  { key: "Mod-ArrowLeft", mac: "Alt-ArrowLeft", run: cursorGroupLeft, shift: selectGroupLeft, preventDefault: true },
  { mac: "Cmd-ArrowLeft", run: cursorLineBoundaryLeft, shift: selectLineBoundaryLeft, preventDefault: true },
  { key: "ArrowRight", run: cursorCharRight, shift: selectCharRight, preventDefault: true },
  { key: "Mod-ArrowRight", mac: "Alt-ArrowRight", run: cursorGroupRight, shift: selectGroupRight, preventDefault: true },
  { mac: "Cmd-ArrowRight", run: cursorLineBoundaryRight, shift: selectLineBoundaryRight, preventDefault: true },
  { key: "ArrowUp", run: cursorLineUp, shift: selectLineUp, preventDefault: true },
  { mac: "Cmd-ArrowUp", run: cursorDocStart, shift: selectDocStart },
  { mac: "Ctrl-ArrowUp", run: cursorPageUp, shift: selectPageUp },
  { key: "ArrowDown", run: cursorLineDown, shift: selectLineDown, preventDefault: true },
  { mac: "Cmd-ArrowDown", run: cursorDocEnd, shift: selectDocEnd },
  { mac: "Ctrl-ArrowDown", run: cursorPageDown, shift: selectPageDown },
  { key: "PageUp", run: cursorPageUp, shift: selectPageUp },
  { key: "PageDown", run: cursorPageDown, shift: selectPageDown },
  { key: "Home", run: cursorLineBoundaryBackward, shift: selectLineBoundaryBackward, preventDefault: true },
  { key: "Mod-Home", run: cursorDocStart, shift: selectDocStart },
  { key: "End", run: cursorLineBoundaryForward, shift: selectLineBoundaryForward, preventDefault: true },
  { key: "Mod-End", run: cursorDocEnd, shift: selectDocEnd },
  { key: "Enter", run: insertNewlineAndIndent, shift: insertNewlineAndIndent },
  { key: "Mod-a", run: selectAll },
  { key: "Backspace", run: deleteCharBackward, shift: deleteCharBackward, preventDefault: true },
  { key: "Delete", run: deleteCharForward, preventDefault: true },
  { key: "Mod-Backspace", mac: "Alt-Backspace", run: deleteGroupBackward, preventDefault: true },
  { key: "Mod-Delete", mac: "Alt-Delete", run: deleteGroupForward, preventDefault: true },
  { mac: "Mod-Backspace", run: deleteLineBoundaryBackward, preventDefault: true },
  { mac: "Mod-Delete", run: deleteLineBoundaryForward, preventDefault: true }
].concat(/* @__PURE__ */ emacsStyleKeymap.map((b) => ({ mac: b.key, run: b.run, shift: b.shift })));
var defaultKeymap = /* @__PURE__ */ [
  { key: "Alt-ArrowLeft", mac: "Ctrl-ArrowLeft", run: cursorSyntaxLeft, shift: selectSyntaxLeft },
  { key: "Alt-ArrowRight", mac: "Ctrl-ArrowRight", run: cursorSyntaxRight, shift: selectSyntaxRight },
  { key: "Alt-ArrowUp", run: moveLineUp },
  { key: "Shift-Alt-ArrowUp", run: copyLineUp },
  { key: "Alt-ArrowDown", run: moveLineDown },
  { key: "Shift-Alt-ArrowDown", run: copyLineDown },
  { key: "Mod-Alt-ArrowUp", run: addCursorAbove },
  { key: "Mod-Alt-ArrowDown", run: addCursorBelow },
  { key: "Escape", run: simplifySelection },
  { key: "Mod-Enter", run: insertBlankLine },
  { key: "Alt-l", mac: "Ctrl-l", run: selectLine },
  { key: "Mod-i", run: selectParentSyntax, preventDefault: true },
  { key: "Mod-[", run: indentLess },
  { key: "Mod-]", run: indentMore },
  { key: "Mod-Alt-\\", run: indentSelection },
  { key: "Shift-Mod-k", run: deleteLine },
  { key: "Shift-Mod-\\", run: cursorMatchingBracket },
  { key: "Mod-/", run: toggleComment },
  { key: "Alt-A", mac: "Ctrl-A", run: toggleBlockComment },
  { key: "Ctrl-m", mac: "Shift-Alt-m", run: toggleTabFocusMode }
].concat(standardKeymap);
var indentWithTab = { key: "Tab", run: indentMore, shift: indentLess };

// node_modules/@codemirror/lint/dist/index.js
class SelectedDiagnostic {
  constructor(from, to, diagnostic) {
    this.from = from;
    this.to = to;
    this.diagnostic = diagnostic;
  }
}

class LintState {
  constructor(diagnostics, panel, selected) {
    this.diagnostics = diagnostics;
    this.panel = panel;
    this.selected = selected;
  }
  static init(diagnostics, panel, state) {
    let diagnosticFilter = state.facet(lintConfig).markerFilter;
    if (diagnosticFilter)
      diagnostics = diagnosticFilter(diagnostics, state);
    let sorted = diagnostics.slice().sort((a, b) => a.from - b.from || a.to - b.to);
    let deco = new RangeSetBuilder, active = [], pos = 0;
    let scan = state.doc.iter(), scanPos = 0, docLen = state.doc.length;
    for (let i = 0;; ) {
      let next = i == sorted.length ? null : sorted[i];
      if (!next && !active.length)
        break;
      let from, to;
      if (active.length) {
        from = pos;
        to = active.reduce((p, d) => Math.min(p, d.to), next && next.from > from ? next.from : 1e8);
      } else {
        from = next.from;
        if (from > docLen)
          break;
        to = next.to;
        active.push(next);
        i++;
      }
      while (i < sorted.length) {
        let next = sorted[i];
        if (next.from == from && (next.to > next.from || next.to == from)) {
          active.push(next);
          i++;
          to = Math.min(next.to, to);
        } else {
          to = Math.min(next.from, to);
          break;
        }
      }
      to = Math.min(to, docLen);
      let widget = false;
      if (active.some((d) => d.from == from && (d.to == to || to == docLen))) {
        widget = from == to;
        if (!widget && to - from < 10) {
          let behind = from - (scanPos + scan.value.length);
          if (behind > 0) {
            scan.next(behind);
            scanPos = from;
          }
          for (let check = from;; ) {
            if (check >= to) {
              widget = true;
              break;
            }
            if (!scan.lineBreak && scanPos + scan.value.length > check)
              break;
            check = scanPos + scan.value.length;
            scanPos += scan.value.length;
            scan.next();
          }
        }
      }
      let sev = maxSeverity(active);
      if (widget) {
        deco.add(from, from, Decoration.widget({
          widget: new DiagnosticWidget(sev),
          diagnostics: active.slice()
        }));
      } else {
        let markClass = active.reduce((c, d) => d.markClass ? c + " " + d.markClass : c, "");
        deco.add(from, to, Decoration.mark({
          class: "cm-lintRange cm-lintRange-" + sev + markClass,
          diagnostics: active.slice(),
          inclusiveEnd: active.some((a) => a.to > to)
        }));
      }
      pos = to;
      if (pos == docLen)
        break;
      for (let i = 0;i < active.length; i++)
        if (active[i].to <= pos)
          active.splice(i--, 1);
    }
    let set = deco.finish();
    return new LintState(set, panel, findDiagnostic(set));
  }
}
function findDiagnostic(diagnostics, diagnostic = null, after = 0) {
  let found = null;
  diagnostics.between(after, 1e9, (from, to, { spec }) => {
    if (diagnostic && spec.diagnostics.indexOf(diagnostic) < 0)
      return;
    if (!found)
      found = new SelectedDiagnostic(from, to, diagnostic || spec.diagnostics[0]);
    else if (spec.diagnostics.indexOf(found.diagnostic) < 0)
      return false;
    else
      found = new SelectedDiagnostic(found.from, to, found.diagnostic);
  });
  return found;
}
function hideTooltip(tr, tooltip) {
  let from = tooltip.pos, to = tooltip.end || from;
  let result = tr.state.facet(lintConfig).hideOn(tr, from, to);
  if (result != null)
    return result;
  let line = tr.startState.doc.lineAt(tooltip.pos);
  return !!(tr.effects.some((e) => e.is(setDiagnosticsEffect)) || tr.changes.touchesRange(line.from, Math.max(line.to, to)));
}
function maybeEnableLint(state, effects) {
  return state.field(lintState, false) ? effects : effects.concat(StateEffect.appendConfig.of(lintExtensions));
}
function setDiagnostics(state, diagnostics) {
  return {
    effects: maybeEnableLint(state, [setDiagnosticsEffect.of(diagnostics)])
  };
}
var setDiagnosticsEffect = /* @__PURE__ */ StateEffect.define();
var togglePanel = /* @__PURE__ */ StateEffect.define();
var movePanelSelection = /* @__PURE__ */ StateEffect.define();
var lintState = /* @__PURE__ */ StateField.define({
  create() {
    return new LintState(Decoration.none, null, null);
  },
  update(value, tr) {
    if (tr.docChanged && value.diagnostics.size) {
      let mapped = value.diagnostics.map(tr.changes), selected = null, panel = value.panel;
      if (value.selected) {
        let selPos = tr.changes.mapPos(value.selected.from, 1);
        selected = findDiagnostic(mapped, value.selected.diagnostic, selPos) || findDiagnostic(mapped, null, selPos);
      }
      if (!mapped.size && panel && tr.state.facet(lintConfig).autoPanel)
        panel = null;
      value = new LintState(mapped, panel, selected);
    }
    for (let effect of tr.effects) {
      if (effect.is(setDiagnosticsEffect)) {
        let panel = !tr.state.facet(lintConfig).autoPanel ? value.panel : effect.value.length ? LintPanel.open : null;
        value = LintState.init(effect.value, panel, tr.state);
      } else if (effect.is(togglePanel)) {
        value = new LintState(value.diagnostics, effect.value ? LintPanel.open : null, value.selected);
      } else if (effect.is(movePanelSelection)) {
        value = new LintState(value.diagnostics, value.panel, effect.value);
      }
    }
    return value;
  },
  provide: (f) => [
    showPanel.from(f, (val) => val.panel),
    EditorView.decorations.from(f, (s) => s.diagnostics)
  ]
});
var activeMark = /* @__PURE__ */ Decoration.mark({ class: "cm-lintRange cm-lintRange-active" });
function lintTooltip(view, pos, side) {
  let { diagnostics } = view.state.field(lintState);
  let found, start = -1, end = -1;
  diagnostics.between(pos - (side < 0 ? 1 : 0), pos + (side > 0 ? 1 : 0), (from, to, { spec }) => {
    if (pos >= from && pos <= to && (from == to || (pos > from || side > 0) && (pos < to || side < 0))) {
      found = spec.diagnostics;
      start = from;
      end = to;
      return false;
    }
  });
  let diagnosticFilter = view.state.facet(lintConfig).tooltipFilter;
  if (found && diagnosticFilter)
    found = diagnosticFilter(found, view.state);
  if (!found)
    return null;
  return {
    pos: start,
    end,
    above: true,
    create() {
      return { dom: diagnosticsTooltip(view, found) };
    }
  };
}
function diagnosticsTooltip(view, diagnostics) {
  return crelt("ul", { class: "cm-tooltip-lint" }, diagnostics.map((d) => renderDiagnostic(view, d, false)));
}
var closeLintPanel = (view) => {
  let field = view.state.field(lintState, false);
  if (!field || !field.panel)
    return false;
  view.dispatch({ effects: togglePanel.of(false) });
  return true;
};
var lintConfig = /* @__PURE__ */ Facet.define({
  combine(input) {
    return {
      sources: input.map((i) => i.source).filter((x) => x != null),
      ...combineConfig(input.map((i) => i.config), {
        delay: 750,
        markerFilter: null,
        tooltipFilter: null,
        needsRefresh: null,
        hideOn: () => null
      }, {
        delay: Math.max,
        markerFilter: combineFilter,
        tooltipFilter: combineFilter,
        needsRefresh: (a, b) => !a ? b : !b ? a : (u) => a(u) || b(u),
        hideOn: (a, b) => !a ? b : !b ? a : (t, x, y) => a(t, x, y) || b(t, x, y),
        autoPanel: (a, b) => a || b
      })
    };
  }
});
function combineFilter(a, b) {
  return !a ? b : !b ? a : (d, s) => b(a(d, s), s);
}
function assignKeys(actions) {
  let assigned = [];
  if (actions)
    actions:
      for (let { name } of actions) {
        for (let i = 0;i < name.length; i++) {
          let ch = name[i];
          if (/[a-zA-Z]/.test(ch) && !assigned.some((c) => c.toLowerCase() == ch.toLowerCase())) {
            assigned.push(ch);
            continue actions;
          }
        }
        assigned.push("");
      }
  return assigned;
}
function renderDiagnostic(view, diagnostic, inPanel) {
  var _a;
  let keys = inPanel ? assignKeys(diagnostic.actions) : [];
  return crelt("li", { class: "cm-diagnostic cm-diagnostic-" + diagnostic.severity }, crelt("span", { class: "cm-diagnosticText" }, diagnostic.renderMessage ? diagnostic.renderMessage(view) : diagnostic.message), (_a = diagnostic.actions) === null || _a === undefined ? undefined : _a.map((action, i) => {
    let fired = 0, click = (e) => {
      e.preventDefault();
      if (fired > Date.now() - 100)
        return;
      let found = findDiagnostic(view.state.field(lintState).diagnostics, diagnostic);
      if (found)
        action.apply(view, found.from, found.to);
      fired = Date.now();
    };
    let { name } = action, keyIndex = keys[i] ? name.indexOf(keys[i]) : -1;
    let nameElt = keyIndex < 0 ? name : [
      name.slice(0, keyIndex),
      crelt("u", name.slice(keyIndex, keyIndex + 1)),
      name.slice(keyIndex + 1)
    ];
    let markClass = action.markClass ? " " + action.markClass : "";
    return crelt("button", {
      type: "button",
      class: "cm-diagnosticAction" + markClass,
      onclick: click,
      onmousedown: click,
      "aria-label": ` Action: ${name}${keyIndex < 0 ? "" : ` (access key "${keys[i]})"`}.`
    }, nameElt);
  }), diagnostic.source && crelt("div", { class: "cm-diagnosticSource" }, diagnostic.source));
}

class DiagnosticWidget extends WidgetType {
  constructor(sev) {
    super();
    this.sev = sev;
  }
  eq(other) {
    return other.sev == this.sev;
  }
  toDOM() {
    return crelt("span", { class: "cm-lintPoint cm-lintPoint-" + this.sev });
  }
}

class PanelItem {
  constructor(view, diagnostic) {
    this.diagnostic = diagnostic;
    this.id = "item_" + Math.floor(Math.random() * 4294967295).toString(16);
    this.dom = renderDiagnostic(view, diagnostic, true);
    this.dom.id = this.id;
    this.dom.setAttribute("role", "option");
  }
}

class LintPanel {
  constructor(view) {
    this.view = view;
    this.items = [];
    let onkeydown = (event) => {
      if (event.ctrlKey || event.altKey || event.metaKey)
        return;
      if (event.keyCode == 27) {
        closeLintPanel(this.view);
        this.view.focus();
      } else if (event.keyCode == 38 || event.keyCode == 33) {
        this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
      } else if (event.keyCode == 40 || event.keyCode == 34) {
        this.moveSelection((this.selectedIndex + 1) % this.items.length);
      } else if (event.keyCode == 36) {
        this.moveSelection(0);
      } else if (event.keyCode == 35) {
        this.moveSelection(this.items.length - 1);
      } else if (event.keyCode == 13) {
        this.view.focus();
      } else if (event.keyCode >= 65 && event.keyCode <= 90 && this.selectedIndex >= 0) {
        let { diagnostic } = this.items[this.selectedIndex], keys = assignKeys(diagnostic.actions);
        for (let i = 0;i < keys.length; i++)
          if (keys[i].toUpperCase().charCodeAt(0) == event.keyCode) {
            let found = findDiagnostic(this.view.state.field(lintState).diagnostics, diagnostic);
            if (found)
              diagnostic.actions[i].apply(view, found.from, found.to);
          }
      } else {
        return;
      }
      event.preventDefault();
    };
    let onclick = (event) => {
      for (let i = 0;i < this.items.length; i++) {
        if (this.items[i].dom.contains(event.target))
          this.moveSelection(i);
      }
    };
    this.list = crelt("ul", {
      tabIndex: 0,
      role: "listbox",
      "aria-label": this.view.state.phrase("Diagnostics"),
      onkeydown,
      onclick
    });
    this.dom = crelt("div", { class: "cm-panel-lint" }, this.list, crelt("button", {
      type: "button",
      name: "close",
      "aria-label": this.view.state.phrase("close"),
      onclick: () => closeLintPanel(this.view)
    }, "×"));
    this.update();
  }
  get selectedIndex() {
    let selected = this.view.state.field(lintState).selected;
    if (!selected)
      return -1;
    for (let i = 0;i < this.items.length; i++)
      if (this.items[i].diagnostic == selected.diagnostic)
        return i;
    return -1;
  }
  update() {
    let { diagnostics, selected } = this.view.state.field(lintState);
    let i = 0, needsSync = false, newSelectedItem = null;
    let seen = new Set;
    diagnostics.between(0, this.view.state.doc.length, (_start, _end, { spec }) => {
      for (let diagnostic of spec.diagnostics) {
        if (seen.has(diagnostic))
          continue;
        seen.add(diagnostic);
        let found = -1, item;
        for (let j = i;j < this.items.length; j++)
          if (this.items[j].diagnostic == diagnostic) {
            found = j;
            break;
          }
        if (found < 0) {
          item = new PanelItem(this.view, diagnostic);
          this.items.splice(i, 0, item);
          needsSync = true;
        } else {
          item = this.items[found];
          if (found > i) {
            this.items.splice(i, found - i);
            needsSync = true;
          }
        }
        if (selected && item.diagnostic == selected.diagnostic) {
          if (!item.dom.hasAttribute("aria-selected")) {
            item.dom.setAttribute("aria-selected", "true");
            newSelectedItem = item;
          }
        } else if (item.dom.hasAttribute("aria-selected")) {
          item.dom.removeAttribute("aria-selected");
        }
        i++;
      }
    });
    while (i < this.items.length && !(this.items.length == 1 && this.items[0].diagnostic.from < 0)) {
      needsSync = true;
      this.items.pop();
    }
    if (this.items.length == 0) {
      this.items.push(new PanelItem(this.view, {
        from: -1,
        to: -1,
        severity: "info",
        message: this.view.state.phrase("No diagnostics")
      }));
      needsSync = true;
    }
    if (newSelectedItem) {
      this.list.setAttribute("aria-activedescendant", newSelectedItem.id);
      this.view.requestMeasure({
        key: this,
        read: () => ({ sel: newSelectedItem.dom.getBoundingClientRect(), panel: this.list.getBoundingClientRect() }),
        write: ({ sel, panel }) => {
          let scaleY = panel.height / this.list.offsetHeight;
          if (sel.top < panel.top)
            this.list.scrollTop -= (panel.top - sel.top) / scaleY;
          else if (sel.bottom > panel.bottom)
            this.list.scrollTop += (sel.bottom - panel.bottom) / scaleY;
        }
      });
    } else if (this.selectedIndex < 0) {
      this.list.removeAttribute("aria-activedescendant");
    }
    if (needsSync)
      this.sync();
  }
  sync() {
    let domPos = this.list.firstChild;
    function rm() {
      let prev = domPos;
      domPos = prev.nextSibling;
      prev.remove();
    }
    for (let item of this.items) {
      if (item.dom.parentNode == this.list) {
        while (domPos != item.dom)
          rm();
        domPos = item.dom.nextSibling;
      } else {
        this.list.insertBefore(item.dom, domPos);
      }
    }
    while (domPos)
      rm();
  }
  moveSelection(selectedIndex) {
    if (this.selectedIndex < 0)
      return;
    let field = this.view.state.field(lintState);
    let selection = findDiagnostic(field.diagnostics, this.items[selectedIndex].diagnostic);
    if (!selection)
      return;
    this.view.dispatch({
      selection: { anchor: selection.from, head: selection.to },
      scrollIntoView: true,
      effects: movePanelSelection.of(selection)
    });
  }
  static open(view) {
    return new LintPanel(view);
  }
}
function svg(content, attrs = `viewBox="0 0 40 40"`) {
  return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${encodeURIComponent(content)}</svg>')`;
}
function underline(color) {
  return svg(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${color}" fill="none" stroke-width=".7"/>`, `width="6" height="3"`);
}
var baseTheme3 = /* @__PURE__ */ EditorView.baseTheme({
  ".cm-diagnostic": {
    padding: "3px 6px 3px 8px",
    marginLeft: "-1px",
    display: "block",
    whiteSpace: "pre-wrap"
  },
  ".cm-diagnostic-error": { borderLeft: "5px solid #d11" },
  ".cm-diagnostic-warning": { borderLeft: "5px solid orange" },
  ".cm-diagnostic-info": { borderLeft: "5px solid #999" },
  ".cm-diagnostic-hint": { borderLeft: "5px solid #66d" },
  ".cm-diagnosticAction": {
    font: "inherit",
    border: "none",
    padding: "2px 4px",
    backgroundColor: "#444",
    color: "white",
    borderRadius: "3px",
    marginLeft: "8px",
    cursor: "pointer"
  },
  ".cm-diagnosticSource": {
    fontSize: "70%",
    opacity: 0.7
  },
  ".cm-lintRange": {
    backgroundPosition: "left bottom",
    backgroundRepeat: "repeat-x",
    paddingBottom: "0.7px"
  },
  ".cm-lintRange-error": { backgroundImage: /* @__PURE__ */ underline("#f11") },
  ".cm-lintRange-warning": { backgroundImage: /* @__PURE__ */ underline("orange") },
  ".cm-lintRange-info": { backgroundImage: /* @__PURE__ */ underline("#999") },
  ".cm-lintRange-hint": { backgroundImage: /* @__PURE__ */ underline("#66d") },
  ".cm-lintRange-active": { backgroundColor: "#ffdd9980" },
  ".cm-tooltip-lint": {
    padding: 0,
    margin: 0
  },
  ".cm-lintPoint": {
    position: "relative",
    "&:after": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: "-2px",
      borderLeft: "3px solid transparent",
      borderRight: "3px solid transparent",
      borderBottom: "4px solid #d11"
    }
  },
  ".cm-lintPoint-warning": {
    "&:after": { borderBottomColor: "orange" }
  },
  ".cm-lintPoint-info": {
    "&:after": { borderBottomColor: "#999" }
  },
  ".cm-lintPoint-hint": {
    "&:after": { borderBottomColor: "#66d" }
  },
  ".cm-panel.cm-panel-lint": {
    position: "relative",
    "& ul": {
      maxHeight: "100px",
      overflowY: "auto",
      "& [aria-selected]": {
        backgroundColor: "#ddd",
        "& u": { textDecoration: "underline" }
      },
      "&:focus [aria-selected]": {
        background_fallback: "#bdf",
        backgroundColor: "Highlight",
        color_fallback: "white",
        color: "HighlightText"
      },
      "& u": { textDecoration: "none" },
      padding: 0,
      margin: 0
    },
    "& [name=close]": {
      position: "absolute",
      top: "0",
      right: "2px",
      background: "inherit",
      border: "none",
      font: "inherit",
      padding: 0,
      margin: 0
    }
  },
  "&dark .cm-lintRange-active": { backgroundColor: "#86714a80" },
  "&dark .cm-panel.cm-panel-lint ul": {
    "& [aria-selected]": {
      backgroundColor: "#2e343e"
    }
  }
});
function severityWeight(sev) {
  return sev == "error" ? 4 : sev == "warning" ? 3 : sev == "info" ? 2 : 1;
}
function maxSeverity(diagnostics) {
  let sev = "hint", weight = 1;
  for (let d of diagnostics) {
    let w = severityWeight(d.severity);
    if (w > weight) {
      weight = w;
      sev = d.severity;
    }
  }
  return sev;
}

class LintGutterMarker extends GutterMarker {
  constructor(diagnostics) {
    super();
    this.diagnostics = diagnostics;
    this.severity = maxSeverity(diagnostics);
  }
  toDOM(view) {
    let elt = document.createElement("div");
    elt.className = "cm-lint-marker cm-lint-marker-" + this.severity;
    let diagnostics = this.diagnostics;
    let diagnosticsFilter = view.state.facet(lintGutterConfig).tooltipFilter;
    if (diagnosticsFilter)
      diagnostics = diagnosticsFilter(diagnostics, view.state);
    if (diagnostics.length)
      elt.onmouseover = () => gutterMarkerMouseOver(view, elt, diagnostics);
    return elt;
  }
}
function trackHoverOn(view, marker) {
  let mousemove = (event) => {
    let rect = marker.getBoundingClientRect();
    if (event.clientX > rect.left - 10 && event.clientX < rect.right + 10 && event.clientY > rect.top - 10 && event.clientY < rect.bottom + 10)
      return;
    for (let target = event.target;target; target = target.parentNode) {
      if (target.nodeType == 1 && target.classList.contains("cm-tooltip-lint"))
        return;
    }
    window.removeEventListener("mousemove", mousemove);
    if (view.state.field(lintGutterTooltip))
      view.dispatch({ effects: setLintGutterTooltip.of(null) });
  };
  window.addEventListener("mousemove", mousemove);
}
function gutterMarkerMouseOver(view, marker, diagnostics) {
  function hovered() {
    let line = view.elementAtHeight(marker.getBoundingClientRect().top + 5 - view.documentTop);
    const linePos = view.coordsAtPos(line.from);
    if (linePos) {
      view.dispatch({ effects: setLintGutterTooltip.of({
        pos: line.from,
        above: false,
        clip: false,
        create() {
          return {
            dom: diagnosticsTooltip(view, diagnostics),
            getCoords: () => marker.getBoundingClientRect()
          };
        }
      }) });
    }
    marker.onmouseout = marker.onmousemove = null;
    trackHoverOn(view, marker);
  }
  let { hoverTime } = view.state.facet(lintGutterConfig);
  let hoverTimeout = setTimeout(hovered, hoverTime);
  marker.onmouseout = () => {
    clearTimeout(hoverTimeout);
    marker.onmouseout = marker.onmousemove = null;
  };
  marker.onmousemove = () => {
    clearTimeout(hoverTimeout);
    hoverTimeout = setTimeout(hovered, hoverTime);
  };
}
function markersForDiagnostics(doc, diagnostics) {
  let byLine = Object.create(null);
  for (let diagnostic of diagnostics) {
    let line = doc.lineAt(diagnostic.from);
    (byLine[line.from] || (byLine[line.from] = [])).push(diagnostic);
  }
  let markers = [];
  for (let line in byLine) {
    markers.push(new LintGutterMarker(byLine[line]).range(+line));
  }
  return RangeSet.of(markers, true);
}
var lintGutterExtension = /* @__PURE__ */ gutter({
  class: "cm-gutter-lint",
  markers: (view) => view.state.field(lintGutterMarkers),
  widgetMarker: (view, widget, block) => {
    let diagnostics = [];
    view.state.field(lintGutterMarkers).between(block.from, block.to, (from, to, value) => {
      if (from > block.from && from < block.to)
        diagnostics.push(...value.diagnostics);
    });
    return diagnostics.length ? new LintGutterMarker(diagnostics) : null;
  }
});
var lintGutterMarkers = /* @__PURE__ */ StateField.define({
  create() {
    return RangeSet.empty;
  },
  update(markers, tr) {
    markers = markers.map(tr.changes);
    let diagnosticFilter = tr.state.facet(lintGutterConfig).markerFilter;
    for (let effect of tr.effects) {
      if (effect.is(setDiagnosticsEffect)) {
        let diagnostics = effect.value;
        if (diagnosticFilter)
          diagnostics = diagnosticFilter(diagnostics || [], tr.state);
        markers = markersForDiagnostics(tr.state.doc, diagnostics.slice(0));
      }
    }
    return markers;
  }
});
var setLintGutterTooltip = /* @__PURE__ */ StateEffect.define();
var lintGutterTooltip = /* @__PURE__ */ StateField.define({
  create() {
    return null;
  },
  update(tooltip, tr) {
    if (tooltip && tr.docChanged)
      tooltip = hideTooltip(tr, tooltip) ? null : { ...tooltip, pos: tr.changes.mapPos(tooltip.pos) };
    return tr.effects.reduce((t, e) => e.is(setLintGutterTooltip) ? e.value : t, tooltip);
  },
  provide: (field) => showTooltip.from(field)
});
var lintGutterTheme = /* @__PURE__ */ EditorView.baseTheme({
  ".cm-gutter-lint": {
    width: "1.4em",
    "& .cm-gutterElement": {
      padding: ".2em"
    }
  },
  ".cm-lint-marker": {
    width: "1em",
    height: "1em"
  },
  ".cm-lint-marker-info": {
    content: /* @__PURE__ */ svg(`<path fill="#aaf" stroke="#77e" stroke-width="6" stroke-linejoin="round" d="M5 5L35 5L35 35L5 35Z"/>`)
  },
  ".cm-lint-marker-warning": {
    content: /* @__PURE__ */ svg(`<path fill="#fe8" stroke="#fd7" stroke-width="6" stroke-linejoin="round" d="M20 6L37 35L3 35Z"/>`)
  },
  ".cm-lint-marker-error": {
    content: /* @__PURE__ */ svg(`<circle cx="20" cy="20" r="15" fill="#f87" stroke="#f43" stroke-width="6"/>`)
  }
});
var lintHover = /* @__PURE__ */ hoverTooltip(lintTooltip, { hideOn: hideTooltip });
var lintExtensions = [
  lintState,
  /* @__PURE__ */ EditorView.decorations.compute([lintState], (state) => {
    let { selected, panel } = state.field(lintState);
    return !selected || !panel || selected.from == selected.to ? Decoration.none : Decoration.set([
      activeMark.range(selected.from, selected.to)
    ]);
  }),
  lintHover,
  baseTheme3
];
var lintGutterConfig = /* @__PURE__ */ Facet.define({
  combine(configs) {
    return combineConfig(configs, {
      hoverTime: 300,
      markerFilter: null,
      tooltipFilter: null
    });
  }
});
function lintGutter(config = {}) {
  return [lintGutterConfig.of(config), lintGutterMarkers, lintGutterExtension, lintGutterTheme, lintGutterTooltip];
}

// node_modules/@codemirror/search/dist/index.js
var basicNormalize = typeof String.prototype.normalize == "function" ? (x) => x.normalize("NFKD") : (x) => x;

class SearchCursor {
  constructor(text, query, from = 0, to = text.length, normalize, test) {
    this.test = test;
    this.value = { from: 0, to: 0, precise: false };
    this.done = false;
    this.matches = [];
    this.buffer = "";
    this.bufferPos = 0;
    this.iter = text.iterRange(from, to);
    this.bufferStart = from;
    this.normalize = normalize ? (x) => normalize(basicNormalize(x)) : basicNormalize;
    this.query = this.normalize(query);
  }
  peek() {
    if (this.bufferPos == this.buffer.length) {
      this.bufferStart += this.buffer.length;
      this.iter.next();
      if (this.iter.done)
        return -1;
      this.bufferPos = 0;
      this.buffer = this.iter.value;
    }
    return codePointAt2(this.buffer, this.bufferPos);
  }
  next() {
    while (this.matches.length)
      this.matches.pop();
    return this.nextOverlapping();
  }
  nextOverlapping() {
    for (;; ) {
      let next = this.peek();
      if (next < 0) {
        this.done = true;
        return this;
      }
      let str = fromCodePoint(next), start = this.bufferStart + this.bufferPos;
      this.bufferPos += codePointSize2(next);
      let norm = this.normalize(str);
      if (norm.length)
        for (let i = 0, pos = start, posPrecise = true;; i++) {
          let code = norm.charCodeAt(i);
          let match = this.match(code, pos, posPrecise, this.bufferPos + this.bufferStart, i == norm.length - 1);
          if (match) {
            this.value = match;
            return this;
          }
          if (i == norm.length - 1)
            break;
          if (posPrecise && i < str.length && str.charCodeAt(i) == code)
            pos++;
          else
            posPrecise = false;
        }
    }
  }
  match(code, pos, posPrecise, end, endPrecise) {
    let match = null;
    for (let i = 0;i < this.matches.length; ) {
      let partial = this.matches[i], keep = false;
      if (this.query.charCodeAt(partial.index) == code) {
        if (partial.index == this.query.length - 1) {
          match = { from: partial.from, to: end, precise: endPrecise && partial.precise };
        } else {
          partial.index++;
          keep = true;
        }
      }
      if (keep)
        i++;
      else
        this.matches.splice(i, 1);
    }
    if (this.query.charCodeAt(0) == code) {
      if (this.query.length == 1)
        match = { from: pos, to: end, precise: posPrecise && endPrecise };
      else
        this.matches.push({ from: pos, index: 1, precise: posPrecise });
    }
    if (match && this.test && !this.test(match.from, match.to, this.buffer, this.bufferStart))
      match = null;
    return match;
  }
}
if (typeof Symbol != "undefined")
  SearchCursor.prototype[Symbol.iterator] = function() {
    return this;
  };
var empty = { from: -1, to: -1, match: /* @__PURE__ */ /.*/.exec(""), precise: true };
var baseFlags = "gm" + (/x/.unicode == null ? "" : "u");

class RegExpCursor {
  constructor(text, query, options, from = 0, to = text.length) {
    this.text = text;
    this.to = to;
    this.curLine = "";
    this.done = false;
    this.value = empty;
    if (/\\[sWDnr]|\n|\r|\[\^/.test(query))
      return new MultilineRegExpCursor(text, query, options, from, to);
    this.re = new RegExp(query, baseFlags + ((options === null || options === undefined ? undefined : options.ignoreCase) ? "i" : ""));
    this.test = options === null || options === undefined ? undefined : options.test;
    this.iter = text.iter();
    let startLine = text.lineAt(from);
    this.curLineStart = startLine.from;
    this.matchPos = toCharEnd(text, from);
    this.getLine(this.curLineStart);
  }
  getLine(skip) {
    this.iter.next(skip);
    if (this.iter.lineBreak) {
      this.curLine = "";
    } else {
      this.curLine = this.iter.value;
      if (this.curLineStart + this.curLine.length > this.to)
        this.curLine = this.curLine.slice(0, this.to - this.curLineStart);
      this.iter.next();
    }
  }
  nextLine() {
    this.curLineStart = this.curLineStart + this.curLine.length + 1;
    if (this.curLineStart > this.to)
      this.curLine = "";
    else
      this.getLine(0);
  }
  next() {
    for (let off = this.matchPos - this.curLineStart;; ) {
      this.re.lastIndex = off;
      let match = this.matchPos <= this.to && this.re.exec(this.curLine);
      if (match) {
        let from = this.curLineStart + match.index, to = from + match[0].length;
        this.matchPos = toCharEnd(this.text, to + (from == to ? 1 : 0));
        if (from == this.curLineStart + this.curLine.length)
          this.nextLine();
        if ((from < to || from > this.value.to) && (!this.test || this.test(from, to, match))) {
          this.value = { from, to, precise: true, match };
          return this;
        }
        off = this.matchPos - this.curLineStart;
      } else if (this.curLineStart + this.curLine.length < this.to) {
        this.nextLine();
        off = 0;
      } else {
        this.done = true;
        return this;
      }
    }
  }
}
var flattened = /* @__PURE__ */ new WeakMap;

class FlattenedDoc {
  constructor(from, text) {
    this.from = from;
    this.text = text;
  }
  get to() {
    return this.from + this.text.length;
  }
  static get(doc, from, to) {
    let cached = flattened.get(doc);
    if (!cached || cached.from >= to || cached.to <= from) {
      let flat = new FlattenedDoc(from, doc.sliceString(from, to));
      flattened.set(doc, flat);
      return flat;
    }
    if (cached.from == from && cached.to == to)
      return cached;
    let { text, from: cachedFrom } = cached;
    if (cachedFrom > from) {
      text = doc.sliceString(from, cachedFrom) + text;
      cachedFrom = from;
    }
    if (cached.to < to)
      text += doc.sliceString(cached.to, to);
    flattened.set(doc, new FlattenedDoc(cachedFrom, text));
    return new FlattenedDoc(from, text.slice(from - cachedFrom, to - cachedFrom));
  }
}

class MultilineRegExpCursor {
  constructor(text, query, options, from, to) {
    this.text = text;
    this.to = to;
    this.done = false;
    this.value = empty;
    this.matchPos = toCharEnd(text, from);
    this.re = new RegExp(query, baseFlags + ((options === null || options === undefined ? undefined : options.ignoreCase) ? "i" : ""));
    this.test = options === null || options === undefined ? undefined : options.test;
    this.flat = FlattenedDoc.get(text, from, this.chunkEnd(from + 5000));
  }
  chunkEnd(pos) {
    return pos >= this.to ? this.to : this.text.lineAt(pos).to;
  }
  next() {
    for (;; ) {
      let off = this.re.lastIndex = this.matchPos - this.flat.from;
      let match = this.re.exec(this.flat.text);
      if (match && !match[0] && match.index == off) {
        this.re.lastIndex = off + 1;
        match = this.re.exec(this.flat.text);
      }
      if (match) {
        let from = this.flat.from + match.index, to = from + match[0].length;
        if (this.flat.to >= this.to || match.index + match[0].length <= this.flat.text.length - 10) {
          this.matchPos = toCharEnd(this.text, to + (from == to ? 1 : 0));
          if (this.test && !this.test(from, to, match))
            continue;
          this.value = { from, to, precise: true, match };
          return this;
        }
      }
      if (this.flat.to == this.to) {
        this.done = true;
        return this;
      }
      this.flat = FlattenedDoc.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + this.flat.text.length * 2));
    }
  }
}
if (typeof Symbol != "undefined") {
  RegExpCursor.prototype[Symbol.iterator] = MultilineRegExpCursor.prototype[Symbol.iterator] = function() {
    return this;
  };
}
function validRegExp(source) {
  try {
    new RegExp(source, baseFlags);
    return true;
  } catch (_a) {
    return false;
  }
}
function toCharEnd(text, pos) {
  if (pos >= text.length)
    return pos;
  let line = text.lineAt(pos), next;
  while (pos < line.to && (next = line.text.charCodeAt(pos - line.from)) >= 56320 && next < 57344)
    pos++;
  return pos;
}
var gotoLine = (view) => {
  let open = getDialog(view, "cm-goto-line");
  if (open) {
    let field = open.dom.querySelector("input[type=text]");
    if (field)
      field.select();
    return true;
  }
  let { state } = view;
  let line = String(state.doc.lineAt(view.state.selection.main.head).number);
  let { close, result } = showDialog(view, {
    class: "cm-goto-line",
    label: state.phrase("Go to line"),
    input: { type: "text", name: "line", value: line },
    focus: true,
    submitLabel: state.phrase("go")
  });
  result.then((form) => {
    let match = form && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(form.elements["line"].value);
    if (!match) {
      view.dispatch({ effects: close });
      return;
    }
    let startLine = state.doc.lineAt(state.selection.main.head);
    let [, sign, ln, cl, percent] = match;
    let col = cl ? +cl.slice(1) : 0;
    let line = ln ? +ln : startLine.number;
    if (ln && percent) {
      let pc = line / 100;
      if (sign)
        pc = pc * (sign == "-" ? -1 : 1) + startLine.number / state.doc.lines;
      line = Math.round(state.doc.lines * pc);
    } else if (ln && sign) {
      line = line * (sign == "-" ? -1 : 1) + startLine.number;
    }
    let docLine = state.doc.line(Math.max(1, Math.min(state.doc.lines, line)));
    let selection = EditorSelection.cursor(docLine.from + Math.max(0, Math.min(col, docLine.length)));
    view.dispatch({
      effects: [close, EditorView.scrollIntoView(selection.from, { y: "center" })],
      selection
    });
  });
  return true;
};
var defaultHighlightOptions = {
  highlightWordAroundCursor: false,
  minSelectionLength: 1,
  maxMatches: 100,
  wholeWords: false
};
var highlightConfig = /* @__PURE__ */ Facet.define({
  combine(options) {
    return combineConfig(options, defaultHighlightOptions, {
      highlightWordAroundCursor: (a, b) => a || b,
      minSelectionLength: Math.min,
      maxMatches: Math.min
    });
  }
});
function highlightSelectionMatches(options) {
  let ext = [defaultTheme, matchHighlighter];
  if (options)
    ext.push(highlightConfig.of(options));
  return ext;
}
var matchDeco = /* @__PURE__ */ Decoration.mark({ class: "cm-selectionMatch" });
var mainMatchDeco = /* @__PURE__ */ Decoration.mark({ class: "cm-selectionMatch cm-selectionMatch-main" });
function insideWordBoundaries(check, state, from, to) {
  return (from == 0 || check(state.sliceDoc(from - 1, from)) != CharCategory.Word) && (to == state.doc.length || check(state.sliceDoc(to, to + 1)) != CharCategory.Word);
}
function insideWord(check, state, from, to) {
  return check(state.sliceDoc(from, from + 1)) == CharCategory.Word && check(state.sliceDoc(to - 1, to)) == CharCategory.Word;
}
var matchHighlighter = /* @__PURE__ */ ViewPlugin.fromClass(class {
  constructor(view) {
    this.decorations = this.getDeco(view);
  }
  update(update) {
    if (update.selectionSet || update.docChanged || update.viewportChanged)
      this.decorations = this.getDeco(update.view);
  }
  getDeco(view) {
    let conf = view.state.facet(highlightConfig);
    let { state } = view, sel = state.selection;
    if (sel.ranges.length > 1)
      return Decoration.none;
    let range = sel.main, query, check = null;
    if (range.empty) {
      if (!conf.highlightWordAroundCursor)
        return Decoration.none;
      let word = state.wordAt(range.head);
      if (!word)
        return Decoration.none;
      check = state.charCategorizer(range.head);
      query = state.sliceDoc(word.from, word.to);
    } else {
      let len = range.to - range.from;
      if (len < conf.minSelectionLength || len > 200)
        return Decoration.none;
      if (conf.wholeWords) {
        query = state.sliceDoc(range.from, range.to);
        check = state.charCategorizer(range.head);
        if (!(insideWordBoundaries(check, state, range.from, range.to) && insideWord(check, state, range.from, range.to)))
          return Decoration.none;
      } else {
        query = state.sliceDoc(range.from, range.to);
        if (!query)
          return Decoration.none;
      }
    }
    let deco = [];
    for (let part of view.visibleRanges) {
      let cursor = new SearchCursor(state.doc, query, part.from, part.to);
      while (!cursor.next().done) {
        let { from, to } = cursor.value;
        if (!check || insideWordBoundaries(check, state, from, to)) {
          if (range.empty && from <= range.from && to >= range.to)
            deco.push(mainMatchDeco.range(from, to));
          else if (from >= range.to || to <= range.from)
            deco.push(matchDeco.range(from, to));
          if (deco.length > conf.maxMatches)
            return Decoration.none;
        }
      }
    }
    return Decoration.set(deco);
  }
}, {
  decorations: (v) => v.decorations
});
var defaultTheme = /* @__PURE__ */ EditorView.baseTheme({
  ".cm-selectionMatch": { backgroundColor: "#99ff7780" },
  ".cm-searchMatch .cm-selectionMatch": { backgroundColor: "transparent" }
});
var selectWord = ({ state, dispatch }) => {
  let { selection } = state;
  let newSel = EditorSelection.create(selection.ranges.map((range) => state.wordAt(range.head) || EditorSelection.cursor(range.head)), selection.mainIndex);
  if (newSel.eq(selection))
    return false;
  dispatch(state.update({ selection: newSel }));
  return true;
};
function findNextOccurrence(state, query) {
  let { main, ranges } = state.selection;
  let word = state.wordAt(main.head), fullWord = word && word.from == main.from && word.to == main.to;
  for (let cycled = false, cursor = new SearchCursor(state.doc, query, ranges[ranges.length - 1].to);; ) {
    cursor.next();
    if (cursor.done) {
      if (cycled)
        return null;
      cursor = new SearchCursor(state.doc, query, 0, Math.max(0, ranges[ranges.length - 1].from - 1));
      cycled = true;
    } else {
      if (cycled && ranges.some((r) => r.from == cursor.value.from))
        continue;
      if (fullWord) {
        let word = state.wordAt(cursor.value.from);
        if (!word || word.from != cursor.value.from || word.to != cursor.value.to)
          continue;
      }
      return cursor.value;
    }
  }
}
var selectNextOccurrence = ({ state, dispatch }) => {
  let { ranges } = state.selection;
  if (ranges.some((sel) => sel.from === sel.to))
    return selectWord({ state, dispatch });
  let searchedText = state.sliceDoc(ranges[0].from, ranges[0].to);
  if (state.selection.ranges.some((r) => state.sliceDoc(r.from, r.to) != searchedText))
    return false;
  let range = findNextOccurrence(state, searchedText);
  if (!range)
    return false;
  dispatch(state.update({
    selection: state.selection.addRange(EditorSelection.range(range.from, range.to), false),
    effects: EditorView.scrollIntoView(range.to)
  }));
  return true;
};
var searchConfigFacet = /* @__PURE__ */ Facet.define({
  combine(configs) {
    return combineConfig(configs, {
      top: false,
      caseSensitive: false,
      literal: false,
      regexp: false,
      wholeWord: false,
      createPanel: (view) => new SearchPanel(view),
      scrollToMatch: (range) => EditorView.scrollIntoView(range)
    });
  }
});
class SearchQuery {
  constructor(config) {
    this.search = config.search;
    this.caseSensitive = !!config.caseSensitive;
    this.literal = !!config.literal;
    this.regexp = !!config.regexp;
    this.replace = config.replace || "";
    this.valid = !!this.search && (!this.regexp || validRegExp(this.search));
    this.unquoted = this.unquote(this.search);
    this.wholeWord = !!config.wholeWord;
    this.test = config.test;
  }
  unquote(text) {
    return this.literal ? text : text.replace(/\\([nrt\\])/g, (_, ch) => ch == "n" ? `
` : ch == "r" ? "\r" : ch == "t" ? "\t" : "\\");
  }
  eq(other) {
    return this.search == other.search && this.replace == other.replace && this.caseSensitive == other.caseSensitive && this.regexp == other.regexp && this.wholeWord == other.wholeWord && this.test == other.test;
  }
  create() {
    return this.regexp ? new RegExpQuery(this) : new StringQuery(this);
  }
  getCursor(state, from = 0, to) {
    let st = state.doc ? state : EditorState.create({ doc: state });
    if (to == null)
      to = st.doc.length;
    return this.regexp ? regexpCursor(this, st, from, to) : stringCursor(this, st, from, to);
  }
}

class QueryType2 {
  constructor(spec) {
    this.spec = spec;
  }
}
function wrapStringTest(test, state, inner) {
  return (from, to, buffer, bufferPos) => {
    if (inner && !inner(from, to, buffer, bufferPos))
      return false;
    let match = from >= bufferPos && to <= bufferPos + buffer.length ? buffer.slice(from - bufferPos, to - bufferPos) : state.doc.sliceString(from, to);
    return test(match, state, from, to);
  };
}
function stringCursor(spec, state, from, to) {
  let test;
  if (spec.wholeWord)
    test = stringWordTest(state.doc, state.charCategorizer(state.selection.main.head));
  if (spec.test)
    test = wrapStringTest(spec.test, state, test);
  return new SearchCursor(state.doc, spec.unquoted, from, to, spec.caseSensitive ? undefined : (x) => x.toLowerCase(), test);
}
function stringWordTest(doc, categorizer) {
  return (from, to, buf, bufPos) => {
    if (bufPos >= from || bufPos + buf.length <= to) {
      bufPos = Math.max(0, from - 2);
      buf = doc.sliceString(bufPos, Math.min(doc.length, to + 2));
    }
    return (categorizer(charBefore(buf, from - bufPos)) != CharCategory.Word || categorizer(charAfter(buf, from - bufPos)) != CharCategory.Word) && (categorizer(charAfter(buf, to - bufPos)) != CharCategory.Word || categorizer(charBefore(buf, to - bufPos)) != CharCategory.Word);
  };
}

class StringQuery extends QueryType2 {
  constructor(spec) {
    super(spec);
  }
  nextMatch(state, curFrom, curTo) {
    let cursor = stringCursor(this.spec, state, curTo, state.doc.length).nextOverlapping();
    if (cursor.done) {
      let end = Math.min(state.doc.length, curFrom + this.spec.unquoted.length);
      cursor = stringCursor(this.spec, state, 0, end).nextOverlapping();
    }
    return cursor.done || cursor.value.from == curFrom && cursor.value.to == curTo ? null : cursor.value;
  }
  prevMatchInRange(state, from, to) {
    for (let pos = to;; ) {
      let start = Math.max(from, pos - 1e4 - this.spec.unquoted.length);
      let cursor = stringCursor(this.spec, state, start, pos), range = null;
      while (!cursor.nextOverlapping().done)
        range = cursor.value;
      if (range)
        return range;
      if (start == from)
        return null;
      pos -= 1e4;
    }
  }
  prevMatch(state, curFrom, curTo) {
    let found = this.prevMatchInRange(state, 0, curFrom);
    if (!found)
      found = this.prevMatchInRange(state, Math.max(0, curTo - this.spec.unquoted.length), state.doc.length);
    return found && (found.from != curFrom || found.to != curTo) ? found : null;
  }
  getReplacement(_result) {
    return this.spec.unquote(this.spec.replace);
  }
  matchAll(state, limit) {
    let cursor = stringCursor(this.spec, state, 0, state.doc.length), ranges = [];
    while (!cursor.next().done) {
      if (ranges.length >= limit)
        return null;
      ranges.push(cursor.value);
    }
    return ranges;
  }
  highlight(state, from, to, add) {
    let cursor = stringCursor(this.spec, state, Math.max(0, from - this.spec.unquoted.length), Math.min(to + this.spec.unquoted.length, state.doc.length));
    while (!cursor.next().done)
      add(cursor.value.from, cursor.value.to);
  }
}
function wrapRegexpTest(test, state, inner) {
  return (from, to, match) => {
    return (!inner || inner(from, to, match)) && test(match[0], state, from, to);
  };
}
function regexpCursor(spec, state, from, to) {
  let test;
  if (spec.wholeWord)
    test = regexpWordTest(state.charCategorizer(state.selection.main.head));
  if (spec.test)
    test = wrapRegexpTest(spec.test, state, test);
  return new RegExpCursor(state.doc, spec.search, { ignoreCase: !spec.caseSensitive, test }, from, to);
}
function charBefore(str, index) {
  return str.slice(findClusterBreak2(str, index, false), index);
}
function charAfter(str, index) {
  return str.slice(index, findClusterBreak2(str, index));
}
function regexpWordTest(categorizer) {
  return (_from, _to, match) => !match[0].length || (categorizer(charBefore(match.input, match.index)) != CharCategory.Word || categorizer(charAfter(match.input, match.index)) != CharCategory.Word) && (categorizer(charAfter(match.input, match.index + match[0].length)) != CharCategory.Word || categorizer(charBefore(match.input, match.index + match[0].length)) != CharCategory.Word);
}

class RegExpQuery extends QueryType2 {
  nextMatch(state, curFrom, curTo) {
    let cursor = regexpCursor(this.spec, state, curTo, state.doc.length).next();
    if (cursor.done)
      cursor = regexpCursor(this.spec, state, 0, curFrom).next();
    return cursor.done ? null : cursor.value;
  }
  prevMatchInRange(state, from, to) {
    for (let size = 1;; size++) {
      let start = Math.max(from, to - size * 1e4);
      let cursor = regexpCursor(this.spec, state, start, to), range = null;
      while (!cursor.next().done)
        range = cursor.value;
      if (range && (start == from || range.from > start + 10))
        return range;
      if (start == from)
        return null;
    }
  }
  prevMatch(state, curFrom, curTo) {
    return this.prevMatchInRange(state, 0, curFrom) || this.prevMatchInRange(state, curTo, state.doc.length);
  }
  getReplacement(result) {
    return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, (m, i) => {
      if (i == "&")
        return result.match[0];
      if (i == "$")
        return "$";
      for (let l = i.length;l > 0; l--) {
        let n = +i.slice(0, l);
        if (n > 0 && n < result.match.length)
          return result.match[n] + i.slice(l);
      }
      return m;
    });
  }
  matchAll(state, limit) {
    let cursor = regexpCursor(this.spec, state, 0, state.doc.length), ranges = [];
    while (!cursor.next().done) {
      if (ranges.length >= limit)
        return null;
      ranges.push(cursor.value);
    }
    return ranges;
  }
  highlight(state, from, to, add) {
    let cursor = regexpCursor(this.spec, state, Math.max(0, from - 250), Math.min(to + 250, state.doc.length));
    while (!cursor.next().done)
      add(cursor.value.from, cursor.value.to);
  }
}
var setSearchQuery = /* @__PURE__ */ StateEffect.define();
var togglePanel2 = /* @__PURE__ */ StateEffect.define();
var searchState = /* @__PURE__ */ StateField.define({
  create(state) {
    return new SearchState(defaultQuery(state).create(), null);
  },
  update(value, tr) {
    for (let effect of tr.effects) {
      if (effect.is(setSearchQuery))
        value = new SearchState(effect.value.create(), value.panel);
      else if (effect.is(togglePanel2))
        value = new SearchState(value.query, effect.value ? createSearchPanel : null);
    }
    return value;
  },
  provide: (f) => showPanel.from(f, (val) => val.panel)
});
class SearchState {
  constructor(query, panel) {
    this.query = query;
    this.panel = panel;
  }
}
var matchMark = /* @__PURE__ */ Decoration.mark({ class: "cm-searchMatch" });
var selectedMatchMark = /* @__PURE__ */ Decoration.mark({ class: "cm-searchMatch cm-searchMatch-selected" });
var searchHighlighter = /* @__PURE__ */ ViewPlugin.fromClass(class {
  constructor(view) {
    this.view = view;
    this.decorations = this.highlight(view.state.field(searchState));
  }
  update(update) {
    let state = update.state.field(searchState);
    if (state != update.startState.field(searchState) || update.docChanged || update.selectionSet || update.viewportChanged)
      this.decorations = this.highlight(state);
  }
  highlight({ query, panel }) {
    if (!panel || !query.spec.valid)
      return Decoration.none;
    let { view } = this;
    let builder = new RangeSetBuilder;
    for (let i = 0, ranges = view.visibleRanges, l = ranges.length;i < l; i++) {
      let { from, to } = ranges[i];
      while (i < l - 1 && to > ranges[i + 1].from - 2 * 250)
        to = ranges[++i].to;
      query.highlight(view.state, from, to, (from, to) => {
        let selected = view.state.selection.ranges.some((r) => r.from == from && r.to == to);
        builder.add(from, to, selected ? selectedMatchMark : matchMark);
      });
    }
    return builder.finish();
  }
}, {
  decorations: (v) => v.decorations
});
function searchCommand(f) {
  return (view) => {
    let state = view.state.field(searchState, false);
    return state && state.query.spec.valid ? f(view, state) : openSearchPanel(view);
  };
}
var findNext = /* @__PURE__ */ searchCommand((view, { query }) => {
  let { to } = view.state.selection.main;
  let next = query.nextMatch(view.state, to, to);
  if (!next)
    return false;
  let selection = EditorSelection.single(next.from, next.to);
  let config = view.state.facet(searchConfigFacet);
  view.dispatch({
    selection,
    effects: [announceMatch(view, next), config.scrollToMatch(selection.main, view)],
    userEvent: "select.search"
  });
  selectSearchInput(view);
  return true;
});
var findPrevious = /* @__PURE__ */ searchCommand((view, { query }) => {
  let { state } = view, { from } = state.selection.main;
  let prev = query.prevMatch(state, from, from);
  if (!prev)
    return false;
  let selection = EditorSelection.single(prev.from, prev.to);
  let config = view.state.facet(searchConfigFacet);
  view.dispatch({
    selection,
    effects: [announceMatch(view, prev), config.scrollToMatch(selection.main, view)],
    userEvent: "select.search"
  });
  selectSearchInput(view);
  return true;
});
var selectMatches = /* @__PURE__ */ searchCommand((view, { query }) => {
  let ranges = query.matchAll(view.state, 1000);
  if (!ranges || !ranges.length)
    return false;
  view.dispatch({
    selection: EditorSelection.create(ranges.map((r) => EditorSelection.range(r.from, r.to))),
    userEvent: "select.search.matches"
  });
  return true;
});
var selectSelectionMatches = ({ state, dispatch }) => {
  let sel = state.selection;
  if (sel.ranges.length > 1 || sel.main.empty)
    return false;
  let { from, to } = sel.main;
  let ranges = [], main = 0;
  for (let cur = new SearchCursor(state.doc, state.sliceDoc(from, to));!cur.next().done; ) {
    if (ranges.length > 1000)
      return false;
    if (cur.value.from == from)
      main = ranges.length;
    ranges.push(EditorSelection.range(cur.value.from, cur.value.to));
  }
  dispatch(state.update({
    selection: EditorSelection.create(ranges, main),
    userEvent: "select.search.matches"
  }));
  return true;
};
var replaceNext = /* @__PURE__ */ searchCommand((view, { query }) => {
  let { state } = view, { from, to } = state.selection.main;
  if (state.readOnly)
    return false;
  let match = query.nextMatch(state, from, from);
  if (!match)
    return false;
  let next = match;
  let changes = [], selection, replacement;
  let effects = [];
  if (!next.precise) {
    next = query.nextMatch(state, next.from, next.to);
  } else if (next.from == from && next.to == to) {
    replacement = state.toText(query.getReplacement(next));
    changes.push({ from: next.from, to: next.to, insert: replacement });
    next = query.nextMatch(state, next.from, next.to);
    effects.push(EditorView.announce.of(state.phrase("replaced match on line $", state.doc.lineAt(from).number) + "."));
  }
  let changeSet = view.state.changes(changes);
  if (next) {
    selection = EditorSelection.single(next.from, next.to).map(changeSet);
    effects.push(announceMatch(view, next));
    effects.push(state.facet(searchConfigFacet).scrollToMatch(selection.main, view));
  }
  view.dispatch({
    changes: changeSet,
    selection,
    effects,
    userEvent: "input.replace"
  });
  return true;
});
var replaceAll = /* @__PURE__ */ searchCommand((view, { query }) => {
  if (view.state.readOnly)
    return false;
  let changes = [];
  for (let match of query.matchAll(view.state, 1e9)) {
    let { from, to, precise } = match;
    if (precise)
      changes.push({ from, to, insert: query.getReplacement(match) });
  }
  if (!changes.length)
    return false;
  let announceText = view.state.phrase("replaced $ matches", changes.length) + ".";
  view.dispatch({
    changes,
    effects: EditorView.announce.of(announceText),
    userEvent: "input.replace.all"
  });
  return true;
});
function createSearchPanel(view) {
  return view.state.facet(searchConfigFacet).createPanel(view);
}
function defaultQuery(state, fallback) {
  var _a, _b, _c, _d, _e;
  let sel = state.selection.main;
  let selText = sel.empty || sel.to > sel.from + 100 ? "" : state.sliceDoc(sel.from, sel.to);
  if (fallback && !selText)
    return fallback;
  let config = state.facet(searchConfigFacet);
  return new SearchQuery({
    search: ((_a = fallback === null || fallback === undefined ? undefined : fallback.literal) !== null && _a !== undefined ? _a : config.literal) ? selText : selText.replace(/\n/g, "\\n"),
    caseSensitive: (_b = fallback === null || fallback === undefined ? undefined : fallback.caseSensitive) !== null && _b !== undefined ? _b : config.caseSensitive,
    literal: (_c = fallback === null || fallback === undefined ? undefined : fallback.literal) !== null && _c !== undefined ? _c : config.literal,
    regexp: (_d = fallback === null || fallback === undefined ? undefined : fallback.regexp) !== null && _d !== undefined ? _d : config.regexp,
    wholeWord: (_e = fallback === null || fallback === undefined ? undefined : fallback.wholeWord) !== null && _e !== undefined ? _e : config.wholeWord
  });
}
function getSearchInput(view) {
  let panel = getPanel(view, createSearchPanel);
  return panel && panel.dom.querySelector("[main-field]");
}
function selectSearchInput(view) {
  let input = getSearchInput(view);
  if (input && input == view.root.activeElement)
    input.select();
}
var openSearchPanel = (view) => {
  let state = view.state.field(searchState, false);
  if (state && state.panel) {
    let searchInput = getSearchInput(view);
    if (searchInput && searchInput != view.root.activeElement) {
      let query = defaultQuery(view.state, state.query.spec);
      if (query.valid)
        view.dispatch({ effects: setSearchQuery.of(query) });
      searchInput.focus();
      searchInput.select();
    }
  } else {
    view.dispatch({ effects: [
      togglePanel2.of(true),
      state ? setSearchQuery.of(defaultQuery(view.state, state.query.spec)) : StateEffect.appendConfig.of(searchExtensions)
    ] });
  }
  return true;
};
var closeSearchPanel = (view) => {
  let state = view.state.field(searchState, false);
  if (!state || !state.panel)
    return false;
  let panel = getPanel(view, createSearchPanel);
  if (panel && panel.dom.contains(view.root.activeElement))
    view.focus();
  view.dispatch({ effects: togglePanel2.of(false) });
  return true;
};
var searchKeymap = [
  { key: "Mod-f", run: openSearchPanel, scope: "editor search-panel" },
  { key: "F3", run: findNext, shift: findPrevious, scope: "editor search-panel", preventDefault: true },
  { key: "Mod-g", run: findNext, shift: findPrevious, scope: "editor search-panel", preventDefault: true },
  { key: "Escape", run: closeSearchPanel, scope: "editor search-panel" },
  { key: "Mod-Shift-l", run: selectSelectionMatches },
  { key: "Mod-Alt-g", run: gotoLine },
  { key: "Mod-d", run: selectNextOccurrence, preventDefault: true }
];

class SearchPanel {
  constructor(view) {
    this.view = view;
    let query = this.query = view.state.field(searchState).query.spec;
    this.commit = this.commit.bind(this);
    this.searchField = crelt("input", {
      value: query.search,
      placeholder: phrase(view, "Find"),
      "aria-label": phrase(view, "Find"),
      class: "cm-textfield",
      name: "search",
      form: "",
      "main-field": "true",
      onchange: this.commit,
      onkeyup: this.commit
    });
    this.replaceField = crelt("input", {
      value: query.replace,
      placeholder: phrase(view, "Replace"),
      "aria-label": phrase(view, "Replace"),
      class: "cm-textfield",
      name: "replace",
      form: "",
      onchange: this.commit,
      onkeyup: this.commit
    });
    this.caseField = crelt("input", {
      type: "checkbox",
      name: "case",
      form: "",
      checked: query.caseSensitive,
      onchange: this.commit
    });
    this.reField = crelt("input", {
      type: "checkbox",
      name: "re",
      form: "",
      checked: query.regexp,
      onchange: this.commit
    });
    this.wordField = crelt("input", {
      type: "checkbox",
      name: "word",
      form: "",
      checked: query.wholeWord,
      onchange: this.commit
    });
    function button(name, onclick, content) {
      return crelt("button", { class: "cm-button", name, onclick, type: "button" }, content);
    }
    this.dom = crelt("div", { onkeydown: (e) => this.keydown(e), class: "cm-search" }, [
      this.searchField,
      button("next", () => findNext(view), [phrase(view, "next")]),
      button("prev", () => findPrevious(view), [phrase(view, "previous")]),
      button("select", () => selectMatches(view), [phrase(view, "all")]),
      crelt("label", null, [this.caseField, phrase(view, "match case")]),
      crelt("label", null, [this.reField, phrase(view, "regexp")]),
      crelt("label", null, [this.wordField, phrase(view, "by word")]),
      ...view.state.readOnly ? [] : [
        crelt("br"),
        this.replaceField,
        button("replace", () => replaceNext(view), [phrase(view, "replace")]),
        button("replaceAll", () => replaceAll(view), [phrase(view, "replace all")])
      ],
      crelt("button", {
        name: "close",
        onclick: () => closeSearchPanel(view),
        "aria-label": phrase(view, "close"),
        type: "button"
      }, ["×"])
    ]);
  }
  commit() {
    let query = new SearchQuery({
      search: this.searchField.value,
      caseSensitive: this.caseField.checked,
      regexp: this.reField.checked,
      wholeWord: this.wordField.checked,
      replace: this.replaceField.value
    });
    if (!query.eq(this.query)) {
      this.query = query;
      this.view.dispatch({ effects: setSearchQuery.of(query) });
    }
  }
  keydown(e) {
    if (runScopeHandlers(this.view, e, "search-panel")) {
      e.preventDefault();
    } else if (e.keyCode == 13 && e.target == this.searchField) {
      e.preventDefault();
      (e.shiftKey ? findPrevious : findNext)(this.view);
    } else if (e.keyCode == 13 && e.target == this.replaceField) {
      e.preventDefault();
      replaceNext(this.view);
    }
  }
  update(update) {
    for (let tr of update.transactions)
      for (let effect of tr.effects) {
        if (effect.is(setSearchQuery) && !effect.value.eq(this.query))
          this.setQuery(effect.value);
      }
  }
  setQuery(query) {
    this.query = query;
    this.searchField.value = query.search;
    this.replaceField.value = query.replace;
    this.caseField.checked = query.caseSensitive;
    this.reField.checked = query.regexp;
    this.wordField.checked = query.wholeWord;
  }
  mount() {
    this.searchField.select();
  }
  get pos() {
    return 80;
  }
  get top() {
    return this.view.state.facet(searchConfigFacet).top;
  }
}
function phrase(view, phrase) {
  return view.state.phrase(phrase);
}
var AnnounceMargin = 30;
var Break = /[\s\.,:;?!]/;
function announceMatch(view, { from, to }) {
  let line = view.state.doc.lineAt(from), lineEnd = view.state.doc.lineAt(to).to;
  let start = Math.max(line.from, from - AnnounceMargin), end = Math.min(lineEnd, to + AnnounceMargin);
  let text = view.state.sliceDoc(start, end);
  if (start != line.from) {
    for (let i = 0;i < AnnounceMargin; i++)
      if (!Break.test(text[i + 1]) && Break.test(text[i])) {
        text = text.slice(i);
        break;
      }
  }
  if (end != lineEnd) {
    for (let i = text.length - 1;i > text.length - AnnounceMargin; i--)
      if (!Break.test(text[i - 1]) && Break.test(text[i])) {
        text = text.slice(0, i);
        break;
      }
  }
  return EditorView.announce.of(`${view.state.phrase("current match")}. ${text} ${view.state.phrase("on line")} ${line.number}.`);
}
var baseTheme4 = /* @__PURE__ */ EditorView.baseTheme({
  ".cm-panel.cm-search": {
    padding: "2px 6px 4px",
    position: "relative",
    "& [name=close]": {
      position: "absolute",
      top: "0",
      right: "4px",
      backgroundColor: "inherit",
      border: "none",
      font: "inherit",
      padding: 0,
      margin: 0
    },
    "& input, & button, & label": {
      margin: ".2em .6em .2em 0"
    },
    "& input[type=checkbox]": {
      marginRight: ".2em"
    },
    "& label": {
      fontSize: "80%",
      whiteSpace: "pre"
    }
  },
  "&light .cm-searchMatch": { backgroundColor: "#ffff0054" },
  "&dark .cm-searchMatch": { backgroundColor: "#00ffff8a" },
  "&light .cm-searchMatch-selected": { backgroundColor: "#ff6a0054" },
  "&dark .cm-searchMatch-selected": { backgroundColor: "#ff00ff8a" }
});
var searchExtensions = [
  searchState,
  /* @__PURE__ */ Prec.low(searchHighlighter),
  baseTheme4
];

// src/components/BusEditor.vue
var t0 = _template('<div class="w-full h-full min-h-0 overflow-hidden">', 1);
var __visleChild = /* @__PURE__ */ _defineVaporComponent({
  __name: "BusEditor",
  props: {
    modelValue: {},
    error: {},
    activeLine: {}
  },
  emits: ["update:modelValue", "compile", "cursorLine"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const host = ref(null);
    let view = null;
    let syncing = false;
    const busLanguage = StreamLanguage.define({
      startState: () => ({}),
      token(stream) {
        if (stream.eatSpace())
          return null;
        if (stream.match("//")) {
          stream.skipToEnd();
          return "comment";
        }
        if (stream.match(/"(?:\\.|[^"\\])*"/))
          return "string";
        if (stream.match(/[{}]/))
          return "brace";
        if (stream.match(/[()[\]]/))
          return "bracket";
        if (stream.match(/(?:virtual|item|recipe|fluid)::/))
          return "namespace";
        if (stream.match(/\$[\p{L}\p{N}_]+/u))
          return "variableName.special";
        if (stream.match(/0x[\da-fA-F]+|\d+\.\d+|\d+/))
          return "number";
        if (stream.match(/=>|&&|\|\||==|!=|<=|>=|<<|>>|[+\-*/%^<>=!&|]/))
          return "operator";
        if (stream.match(/[:,.]/))
          return "punctuation";
        if (stream.match(/\b(?:fn|circuit|let|return|if|else|for|in|const|true|false)\b/))
          return "keyword";
        if (stream.match(/\b(?:select|count|random|stack_size|rocket_capacity|quality|quality_transfer)\b/))
          return "function.variableName";
        if (stream.match(/\b(?:any|all|asc|desc)\b/))
          return "atom";
        if (stream.match(/\b(?:AND|OR|XOR)\b/))
          return "operatorKeyword";
        if (stream.match(/\b[RG](?=:)/))
          return "labelName";
        if (stream.match(/[a-zA-Z_][\w-]*/))
          return "variableName";
        stream.next();
        return null;
      },
      languageData: {
        commentTokens: { line: "//" }
      }
    });
    const busHighlight = HighlightStyle.define([
      { tag: tags.comment, color: "#68707d", fontStyle: "italic" },
      { tag: tags.keyword, color: "#e5895a", fontWeight: "600" },
      { tag: tags.operatorKeyword, color: "#e5895a" },
      { tag: tags.brace, color: "#f5b83d", fontWeight: "700" },
      { tag: tags.bracket, color: "#9aa3b2" },
      { tag: tags.special(tags.variableName), color: "#56d4dd", fontWeight: "600" },
      { tag: tags.namespace, color: "#b78bfa" },
      { tag: tags.function(tags.variableName), color: "#72b6ff" },
      { tag: tags.atom, color: "#6cd984", fontWeight: "600" },
      { tag: tags.labelName, color: "#ff7b72", fontWeight: "700" },
      { tag: tags.number, color: "#d9a966" },
      { tag: tags.string, color: "#98d483" },
      { tag: tags.operator, color: "#c9d1d9" },
      { tag: tags.punctuation, color: "#7d8590" },
      { tag: tags.variableName, color: "#e2e6ec" }
    ]);
    const busTheme = EditorView.theme({
      "&": {
        height: "100%",
        backgroundColor: "#141518",
        color: "#e2e6ec",
        fontSize: "13px",
        fontFamily: "Consolas, 'JetBrains Mono', 'Fira Code', monospace"
      },
      ".cm-scroller": {
        overflow: "auto",
        lineHeight: "1.55",
        padding: "8px 0"
      },
      ".cm-content": {
        caretColor: "#f5b83d",
        paddingRight: "24px"
      },
      ".cm-cursor, .cm-dropCursor": {
        borderLeftColor: "#f5b83d",
        borderLeftWidth: "2px"
      },
      ".cm-gutters": {
        backgroundColor: "#141518",
        color: "#545b66",
        borderRight: "1px solid #24272e",
        minWidth: "42px",
        userSelect: "none"
      },
      ".cm-activeLineGutter": {
        backgroundColor: "#1d2026",
        color: "#c9a85c"
      },
      ".cm-activeLine": {
        backgroundColor: "#1b1d22"
      },
      ".cm-selectionBackground, ::selection": {
        backgroundColor: "#3a4559 !important"
      },
      "&.cm-focused .cm-selectionBackground": {
        backgroundColor: "#3f4f6b !important"
      },
      ".cm-matchingBracket": {
        backgroundColor: "rgba(245, 184, 61, 0.25)",
        outline: "1px solid rgba(245, 184, 61, 0.65)",
        borderRadius: "2px"
      },
      ".cm-bus-linked-line": {
        backgroundColor: "rgba(245, 184, 61, 0.14)"
      },
      ".cm-lintRange-error": {
        backgroundImage: "none",
        textDecoration: "underline wavy #f85149",
        textUnderlineOffset: "2px"
      },
      ".cm-tooltip-lint": {
        backgroundColor: "#212328",
        border: "1px solid #5c2828",
        color: "#ffd0cd"
      },
      ".cm-panels": {
        backgroundColor: "#1b1d22",
        color: "#d0d5dd",
        borderTop: "1px solid #2d3038"
      },
      ".cm-textfield": {
        backgroundColor: "#121316",
        border: "1px solid #353842",
        color: "#e2e6ec"
      }
    }, { dark: true });
    const setLinkedLine = StateEffect.define();
    const linkedLineField = StateField.define({
      create: () => Decoration.none,
      update(decos, tr) {
        for (const e of tr.effects) {
          if (e.is(setLinkedLine)) {
            if (!e.value || e.value < 1 || e.value > tr.state.doc.lines)
              return Decoration.none;
            const line = tr.state.doc.line(e.value);
            return Decoration.set([
              Decoration.line({ class: "cm-bus-linked-line" }).range(line.from)
            ]);
          }
        }
        return decos.map(tr.changes);
      },
      provide: (f) => EditorView.decorations.from(f)
    });
    function applyError(err) {
      if (!view)
        return;
      const diags = [];
      if (err) {
        const m = /Line (\d+), column (\d+):?\s*(.*)/.exec(err);
        const doc = view.state.doc;
        if (m) {
          const ln = Math.min(Math.max(1, Number(m[1])), doc.lines);
          const line = doc.line(ln);
          const col = Math.min(Math.max(1, Number(m[2])), line.length + 1);
          const from = line.from + col - 1;
          const to = Math.min(line.to, Math.max(from + 1, line.to));
          diags.push({
            from,
            to: Math.max(from, to),
            severity: "error",
            message: m[3] || err
          });
        } else if (doc.length > 0) {
          diags.push({
            from: 0,
            to: Math.min(doc.length, 1),
            severity: "error",
            message: err
          });
        }
      }
      view.dispatch(setDiagnostics(view.state, diags));
    }
    function jumpTo(lineNum, colNum = 1) {
      if (!view)
        return;
      const doc = view.state.doc;
      const ln = Math.min(Math.max(1, lineNum), doc.lines);
      const line = doc.line(ln);
      const pos = line.from + Math.min(Math.max(0, colNum - 1), line.length);
      view.dispatch({
        selection: { anchor: pos },
        scrollIntoView: true
      });
      view.focus();
    }
    __expose({ jumpTo });
    onMounted(() => {
      if (!host.value)
        return;
      view = new EditorView({
        parent: host.value,
        state: EditorState.create({
          doc: props.modelValue,
          extensions: [
            lineNumbers(),
            highlightActiveLineGutter(),
            highlightActiveLine(),
            history2(),
            drawSelection(),
            indentOnInput(),
            bracketMatching(),
            highlightSelectionMatches(),
            lintGutter(),
            busLanguage,
            syntaxHighlighting(busHighlight),
            busTheme,
            linkedLineField,
            EditorState.tabSize.of(2),
            keymap.of([
              {
                key: "Mod-Enter",
                run: () => {
                  emit("compile");
                  return true;
                }
              },
              { key: "Mod-/", run: toggleComment },
              indentWithTab,
              ...searchKeymap,
              ...defaultKeymap,
              ...historyKeymap
            ]),
            EditorView.updateListener.of((u) => {
              if (u.docChanged && !syncing) {
                emit("update:modelValue", u.state.doc.toString());
              }
              if (u.selectionSet) {
                const pos = u.state.selection.main.head;
                emit("cursorLine", u.state.doc.lineAt(pos).number);
              }
            })
          ]
        })
      });
      applyError(props.error);
    });
    watch(() => props.modelValue, (val) => {
      if (!view || view.state.doc.toString() === val)
        return;
      syncing = true;
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: val }
      });
      syncing = false;
    });
    watch(() => props.error, applyError);
    watch(() => props.activeLine, (ln) => {
      view?.dispatch({ effects: setLinkedLine.of(ln) });
    });
    onUnmounted(() => {
      view?.destroy();
      view = null;
    });
    const n0 = t0();
    _setStaticTemplateRef(n0, host, null, "host");
    return n0;
  }
});
var BusEditor_default = __visleChild;

// src/components/BlueprintCanvas.vue
import { defineVaporComponent as _defineVaporComponent2 } from "vue";
import { child as _child, setClass as _setClass, renderEffect as _renderEffect, setInsertionState as _setInsertionState, next as _next, setStyle as _setStyle, setProp as _setProp, setAttr as _setAttr, createIf as _createIf, on as _on, createFor as _createFor, nthChild as _nthChild, txt as _txt, toDisplayString as _toDisplayString, setText as _setText, withModifiers as _withModifiers, setStaticTemplateRef as _setStaticTemplateRef2, template as _template2 } from "vue";
import { computed as computed2, nextTick, onMounted as onMounted2, ref as ref2, watch as watch2 } from "vue";
var t02 = _template2('<rect rx=3 fill="rgba(245, 184, 61, 0.1)" stroke="rgba(245, 184, 61, 0.65)" stroke-width=2 stroke-dasharray="5 3">', 0, 1);
var t1 = _template2("<g fill=none stroke-linecap=square><path></path><path></path><path></path><path>", 0, 1);
var t2 = _template2("<g class=cursor-pointer><rect fill=transparent></rect>", 0, 1);
var t3 = _template2('<div class="absolute top-0 left-0 origin-top-left"><img draggable=false class="block pointer-events-none max-w-none"><svg class="absolute inset-0">');
var t4 = _template2('<div class="w-full h-full flex items-center justify-center text-xs text-[#8b93a1] font-mono"> No blueprint rendered ', 2);
var t5 = _template2('<div class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#18191d]/90 border border-[#3a3d46] text-[11px] font-mono text-[#f5b83d]"> Rendering… ', 2);
var t6 = _template2('<a download=bus.svg class="px-1.5 py-0.5 rounded hover:bg-[#2a2d35] cursor-pointer text-[#d0d5dd] no-underline" title="Download SVG"> SVG </a>');
var t7 = _template2('<button class="px-1.5 py-0.5 rounded hover:bg-[#2a2d35] cursor-pointer" title="Download PNG (2×)"> PNG ');
var t8 = _template2(`<div style="
      background-image:
        linear-gradient(
          to right,
          rgba(255, 255, 255, 0.035) 1px,
          transparent 1px
        ),
        linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.035) 1px,
          transparent 1px
        );
      background-size: 32px 32px;
    "><!><!><div class="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded bg-[#18191d]/92 border border-[#3a3d46] px-1.5 py-1 text-[11px] font-mono text-[#d0d5dd] shadow-lg"><button title="Toggle Factorio Alt-mode"> ALT </button><span class="w-px h-3.5 bg-[#353842] mx-0.5"></span><button class="px-1.5 py-0.5 rounded hover:bg-[#2a2d35] cursor-pointer" title="Fit to viewport"> Fit </button><button class="px-1.5 py-0.5 rounded hover:bg-[#2a2d35] cursor-pointer" title="Zoom out"> − </button><button class="px-1.5 py-0.5 rounded hover:bg-[#2a2d35] cursor-pointer min-w-[42px] text-center" title="Reset to 100%"> </button><button class="px-1.5 py-0.5 rounded hover:bg-[#2a2d35] cursor-pointer" title="Zoom in"> + </button><span class="w-px h-3.5 bg-[#353842] mx-0.5"></span>`, 1);
var __visleChild2 = /* @__PURE__ */ _defineVaporComponent2({
  __name: "BlueprintCanvas",
  props: {
    svg: {},
    width: {},
    height: {},
    boxes: {},
    selectedId: {},
    hoveredId: {},
    linkedLine: {},
    nodes: {},
    altMode: { type: Boolean },
    loading: { type: Boolean }
  },
  emits: ["select", "hover", "update:altMode"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const viewport = ref2(null);
    const tx = ref2(0);
    const ty = ref2(0);
    const scale = ref2(1);
    const dragging = ref2(false);
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOrigTx = 0;
    let dragOrigTy = 0;
    let didDrag = false;
    let hasFitted = false;
    const svgDataUrl = computed2(() => props.svg ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(props.svg) : "");
    const nodeById = computed2(() => {
      const m = new Map;
      for (const n of props.nodes)
        m.set(n.id, n);
      return m;
    });
    function isLinked(id) {
      if (!props.linkedLine)
        return false;
      return nodeById.value.get(id)?.line === props.linkedLine;
    }
    function clampScale(s) {
      return Math.min(4, Math.max(0.25, s));
    }
    function fit() {
      const el = viewport.value;
      if (!el || !props.width || !props.height)
        return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10)
        return;
      const pad = 32;
      const sx = (rect.width - pad) / props.width;
      const sy = (rect.height - pad) / props.height;
      const next = clampScale(Math.min(sx, sy, 1.25));
      scale.value = next;
      tx.value = (rect.width - props.width * next) / 2;
      ty.value = (rect.height - props.height * next) / 2;
      hasFitted = true;
    }
    function zoomBy(factor) {
      const el = viewport.value;
      if (!el)
        return;
      const rect = el.getBoundingClientRect();
      zoomAt(rect.width / 2, rect.height / 2, factor);
    }
    function zoomAt(cx, cy, factor) {
      const prev = scale.value;
      const next = clampScale(prev * factor);
      if (next === prev)
        return;
      const ratio = next / prev;
      tx.value = cx - (cx - tx.value) * ratio;
      ty.value = cy - (cy - ty.value) * ratio;
      scale.value = next;
    }
    function resetZoom() {
      const el = viewport.value;
      if (!el)
        return;
      const rect = el.getBoundingClientRect();
      scale.value = 1;
      tx.value = (rect.width - props.width) / 2;
      ty.value = (rect.height - props.height) / 2;
    }
    function onWheel(e) {
      const el = viewport.value;
      if (!el)
        return;
      const rect = el.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      zoomAt(cx, cy, factor);
    }
    function onPointerDown(e) {
      if (e.button !== 0)
        return;
      const el = viewport.value;
      if (!el)
        return;
      el.setPointerCapture(e.pointerId);
      dragging.value = true;
      didDrag = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragOrigTx = tx.value;
      dragOrigTy = ty.value;
    }
    function onPointerMove(e) {
      if (!dragging.value)
        return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (!didDrag && Math.hypot(dx, dy) > 4)
        didDrag = true;
      tx.value = dragOrigTx + dx;
      ty.value = dragOrigTy + dy;
    }
    function onPointerUp(e) {
      if (!dragging.value)
        return;
      const el = viewport.value;
      if (el?.hasPointerCapture(e.pointerId))
        el.releasePointerCapture(e.pointerId);
      dragging.value = false;
    }
    function onCanvasClick() {
      if (!didDrag)
        emit("select", null);
    }
    function onBoxClick(id, e) {
      e.stopPropagation();
      if (!didDrag)
        emit("select", id);
    }
    function downloadPng() {
      if (!svgDataUrl.value || !props.width || !props.height)
        return;
      const img = new Image;
      img.onload = () => {
        const mult = 2;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(props.width * mult);
        canvas.height = Math.round(props.height * mult);
        const ctx = canvas.getContext("2d");
        if (!ctx)
          return;
        ctx.fillStyle = "#2a2c30";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.scale(mult, mult);
        ctx.drawImage(img, 0, 0, props.width, props.height);
        const a = document.createElement("a");
        a.href = canvas.toDataURL("image/png");
        a.download = "bus.png";
        a.click();
      };
      img.src = svgDataUrl.value;
    }
    watch2(() => [props.width, props.height], async ([w, h], [pw, ph]) => {
      if (!w || !h)
        return;
      if (!hasFitted || !pw || !ph || Math.abs(w - pw) > 32 || Math.abs(h - ph) > 32) {
        await nextTick();
        fit();
      }
    });
    onMounted2(() => {
      if (props.width && props.height)
        fit();
    });
    __expose({ fit });
    const n37 = t8();
    const n36 = _child(n37);
    const n38 = _next(n36);
    const n35 = _next(n38);
    const n24 = _child(n35);
    const n25 = _nthChild(n35, 2);
    const n26 = _next(n25);
    const n27 = _next(n26);
    const n28 = _next(n27);
    _renderEffect(() => _setClass(n37, ["relative w-full h-full overflow-hidden select-none bg-[#2a2c30]", dragging.value ? "cursor-grabbing" : "cursor-grab"]));
    _setInsertionState(n37, n36);
    const n0 = _createIf(() => svgDataUrl.value, () => {
      const n18 = t3();
      const n2 = _child(n18);
      const n17 = _next(n2);
      _renderEffect(() => {
        const _width = __props.width;
        const _height = __props.height;
        _setStyle(n18, {
          width: `${_width}px`,
          height: `${_height}px`,
          transform: `translate(${tx.value}px, ${ty.value}px) scale(${scale.value})`
        });
        _setProp(n2, "src", svgDataUrl.value);
        _setAttr(n2, "width", _width);
        _setAttr(n2, "height", _height);
        _setAttr(n17, "width", _width, true);
        _setAttr(n17, "height", _height, true);
        _setAttr(n17, "viewBox", `0 0 ${_width} ${_height}`, true);
      });
      _setInsertionState(n17);
      const n3 = _createFor(() => __props.boxes, (_for_item0) => {
        const n16 = t2();
        const n5 = _child(n16);
        _renderEffect(() => {
          const _b = _for_item0.value;
          _setAttr(n5, "x", _b.x, true);
          _setAttr(n5, "y", _b.y, true);
          _setAttr(n5, "width", _b.w, true);
          _setAttr(n5, "height", _b.h, true);
        });
        _setInsertionState(n16, 1);
        const n6 = _createIf(() => isLinked(_for_item0.value.id) && __props.selectedId !== _for_item0.value.id, () => {
          const n8 = t02();
          _renderEffect(() => {
            const _b = _for_item0.value;
            _setAttr(n8, "x", _b.x - 2, true);
            _setAttr(n8, "y", _b.y - 2, true);
            _setAttr(n8, "width", _b.w + 4, true);
            _setAttr(n8, "height", _b.h + 4, true);
          });
          return n8;
        });
        _setInsertionState(n16, 2);
        const n9 = _createIf(() => __props.selectedId === _for_item0.value.id || __props.hoveredId === _for_item0.value.id, () => {
          const n15 = t1();
          const n11 = _child(n15);
          const n12 = _next(n11);
          const n13 = _next(n12);
          const n14 = _next(n13);
          _renderEffect(() => {
            const _b = _for_item0.value;
            const _b_id = _b.id;
            const _b_x = _b.x;
            const _b_y = _b.y;
            const _b_w = _b.w;
            const _b_h = _b.h;
            _setAttr(n15, "stroke", __props.selectedId === _b_id ? "#ffd84d" : "rgba(255, 216, 77, 0.65)", true);
            _setAttr(n15, "stroke-width", __props.selectedId === _b_id ? 3 : 2, true);
            _setAttr(n11, "d", `M ${_b_x - 3} ${_b_y + 10} L ${_b_x - 3} ${_b_y - 3} L ${_b_x + 10} ${_b_y - 3}`, true);
            _setAttr(n12, "d", `M ${_b_x + _b_w - 10} ${_b_y - 3} L ${_b_x + _b_w + 3} ${_b_y - 3} L ${_b_x + _b_w + 3} ${_b_y + 10}`, true);
            _setAttr(n13, "d", `M ${_b_x - 3} ${_b_y + _b_h - 10} L ${_b_x - 3} ${_b_y + _b_h + 3} L ${_b_x + 10} ${_b_y + _b_h + 3}`, true);
            _setAttr(n14, "d", `M ${_b_x + _b_w - 10} ${_b_y + _b_h + 3} L ${_b_x + _b_w + 3} ${_b_y + _b_h + 3} L ${_b_x + _b_w + 3} ${_b_y + _b_h - 10}`, true);
          });
          return n15;
        });
        _on(n16, "mouseenter", () => emit("hover", _for_item0.value.id));
        _on(n16, "mouseleave", () => emit("hover", null));
        _on(n16, "click", ($event) => onBoxClick(_for_item0.value.id, $event));
        return n16;
      }, (b) => b.id, 9);
      return n18;
    }, () => _createIf(() => !__props.loading, () => {
      const n20 = t4();
      return n20;
    }, null, 33), 781);
    _setInsertionState(n37, n38);
    const n21 = _createIf(() => __props.loading, () => {
      const n23 = t5();
      return n23;
    }, null, 33);
    _on(n24, "click", () => emit("update:altMode", !__props.altMode));
    _on(n25, "click", fit);
    _on(n26, "click", () => zoomBy(1 / 1.25));
    const x27 = _txt(n27);
    _on(n27, "click", resetZoom);
    _on(n28, "click", () => zoomBy(1.25));
    _renderEffect(() => {
      _setClass(n24, [
        "px-1.5 py-0.5 rounded cursor-pointer transition-colors",
        __props.altMode ? "bg-[#f5b83d] text-[#141518] font-bold" : "hover:bg-[#2a2d35] text-[#9aa3b2]"
      ]);
      _setText(x27, _toDisplayString(Math.round(scale.value * 100)) + "% ");
    });
    _setInsertionState(n35, 7);
    const n29 = _createIf(() => svgDataUrl.value, () => {
      const n31 = t6();
      _renderEffect(() => _setProp(n31, "href", svgDataUrl.value));
      return n31;
    });
    _setInsertionState(n35, 8);
    const n32 = _createIf(() => svgDataUrl.value, () => {
      const n34 = t7();
      _on(n34, "click", downloadPng);
      return n34;
    });
    _on(n35, "pointerdown", _withModifiers(() => {}, ["stop"]));
    _on(n35, "click", _withModifiers(() => {}, ["stop"]));
    _on(n37, "wheel", _withModifiers(onWheel, ["prevent"]));
    _on(n37, "pointerdown", onPointerDown);
    _on(n37, "pointermove", onPointerMove);
    _on(n37, "pointerup", onPointerUp);
    _on(n37, "pointercancel", onPointerUp);
    _on(n37, "click", onCanvasClick);
    _setStaticTemplateRef2(n37, viewport, null, "viewport");
    return n37;
  }
});
var BlueprintCanvas_default = __visleChild2;

// src/components/CombinatorInspector.vue
import { defineVaporComponent as _defineVaporComponent4 } from "vue";
import { child as _child3, next as _next2, txt as _txt3, toDisplayString as _toDisplayString3, setText as _setText3, renderEffect as _renderEffect3, setInsertionState as _setInsertionState3, createIf as _createIf3, on as _on2, setClass as _setClass3, setClassName as _setClassName, createComponent as _createComponent, setValue as _setValue, createFor as _createFor2, withModifiers as _withModifiers2, applyTextModel as _applyTextModel, unref as _unref, template as _template4 } from "vue";
import { computed as computed4, ref as ref3 } from "vue";

// src/components/SignalSlot.vue
import { defineVaporComponent as _defineVaporComponent3 } from "vue";
import { setProp as _setProp2, setClass as _setClass2, renderEffect as _renderEffect2, setInsertionState as _setInsertionState2, child as _child2, txt as _txt2, toDisplayString as _toDisplayString2, setText as _setText2, createIf as _createIf2, template as _template3 } from "vue";
import { computed as computed3 } from "vue";
var t03 = _template3('<span class="w-4/5 h-4/5 overflow-hidden flex items-center justify-start"><img class="h-full w-auto max-w-none">');
var t12 = _template3('<span class="text-[9px] font-mono font-bold text-[#e6e2dc] leading-none text-center px-0.5 truncate"> ');
var t22 = _template3('<span class="absolute bottom-0 right-0.5 text-[9px] font-mono font-bold leading-none text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.95)]"> ');
var t32 = _template3("<span>", 1);
var __visleChild3 = /* @__PURE__ */ _defineVaporComponent3({
  __name: "SignalSlot",
  props: {
    sigKey: {},
    count: {},
    icons: {},
    size: {},
    dim: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const iconUrl = computed3(() => props.icons[props.sigKey]);
    const shortLabel = computed3(() => {
      const name = props.sigKey.split(":")[1] ?? props.sigKey;
      if (name === "signal-each")
        return "*";
      if (name === "signal-anything")
        return "any";
      if (name === "signal-everything")
        return "all";
      return name.replace(/^signal-/, "").slice(0, 6);
    });
    const fmtCount = computed3(() => {
      const n = props.count;
      if (n === undefined)
        return "";
      const a = Math.abs(n);
      if (a >= 1e9)
        return (n / 1e9).toFixed(1).replace(/\.0$/, "") + "G";
      if (a >= 1e6)
        return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
      if (a >= 1e4)
        return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
      return String(n);
    });
    const boxClass = computed3(() => props.size === "sm" ? "w-7 h-7" : "w-9 h-9");
    const n9 = t32();
    _renderEffect2(() => {
      const _count = __props.count;
      _setProp2(n9, "title", `${__props.sigKey}${_count !== undefined ? ` = ${_count}` : ""}`);
      _setClass2(n9, ["relative inline-flex items-center justify-center rounded-[2px] bg-[#2a292b] border border-[#49484b] shadow-inner select-none shrink-0", [boxClass.value, __props.dim ? "opacity-45" : ""]]);
    });
    _setInsertionState2(n9);
    const n0 = _createIf2(() => iconUrl.value, () => {
      const n3 = t03();
      const n2 = _child2(n3);
      _renderEffect2(() => {
        _setProp2(n2, "src", iconUrl.value);
        _setProp2(n2, "alt", shortLabel.value);
      });
      return n3;
    }, () => {
      const n5 = t12();
      const x5 = _txt2(n5);
      _renderEffect2(() => _setText2(x5, _toDisplayString2(shortLabel.value)));
      return n5;
    }, 261);
    _setInsertionState2(n9, 1);
    const n6 = _createIf2(() => __props.count !== undefined, () => {
      const n8 = t22();
      const x8 = _txt2(n8);
      _renderEffect2(() => _setText2(x8, _toDisplayString2(fmtCount.value)));
      return n8;
    });
    return n9;
  }
});
var SignalSlot_default = __visleChild3;

// src/components/CombinatorInspector.vue
var t04 = _template4('<span class="text-[10px] font-mono text-[#8b93a1]"> ');
var t13 = _template4('<button class="px-2 py-1 rounded text-[11px] bg-[#202024] border border-[#4c4a48] text-[#c7c2ba] hover:text-white cursor-pointer"> Reset to code </button>');
var t23 = _template4('<div class="flex items-center gap-1.5 rounded bg-[#1d1d20] border border-[#3d3c3f] px-1.5 py-1"><!><span class="text-[11px] font-mono truncate flex-1"> </span><input type=number class="w-20 rounded bg-[#141417] border border-[#3a3a40] px-1.5 py-0.5 text-right font-mono text-[11px] focus:outline-none focus:border-[#f5b83d]"><button class="text-[#7c828d] hover:text-[#ff8b85] px-0.5 cursor-pointer" title="Remove signal"> × </button>');
var t33 = _template4('<div class="grid gap-2"><div class="flex items-center gap-2"><button> </button><!><span class="text-[11px] text-[#8b93a1] ml-auto">Live sim override</div><div></div><form class="flex items-center gap-1.5 pt-0.5"><input placeholder="Add signal (e.g. A, iron-plate)" class="w-48 rounded bg-[#141417] border border-[#3a3a40] px-2 py-1 font-mono text-[11px] focus:outline-none focus:border-[#f5b83d]"><input type=number class="w-20 rounded bg-[#141417] border border-[#3a3a40] px-1.5 py-1 text-right font-mono text-[11px] focus:outline-none focus:border-[#f5b83d]"><button type=submit class="px-2 py-1 rounded bg-[#36353a] hover:bg-[#44434a] border border-[#525055] text-[11px] cursor-pointer"> + Add </button></form>');
var t42 = _template4("<!-- ARITHMETIC COMBINATOR -->", 2);
var t52 = _template4('<span class="px-2.5 py-1.5 rounded bg-[#141417] border border-[#3a3a40] font-mono text-xs text-[#d9a966]"> ');
var t62 = _template4('<span class="flex flex-col text-[9px] font-mono leading-tight"><span>R</span><span>G</span>');
var t72 = _template4('<div class="flex flex-wrap items-center gap-2 bg-[#1d1d20] border border-[#3d3c3f] rounded p-2.5"><div class="flex items-center gap-1"></div><span class="px-2.5 py-1 rounded bg-[#2d2c30] border border-[#52504c] font-mono font-bold text-[#ffe6c0]"> </span><div class="flex items-center gap-1"></div><span class="text-[#8b93a1] font-bold px-1">→');
var t82 = _template4("<!-- DECIDER COMBINATOR -->", 2);
var t9 = _template4("<span> ");
var t10 = _template4('<span class="text-[9px] font-mono"><span>R</span><span>G</span>');
var t11 = _template4('<span class="font-mono text-[#d9a966]"> ');
var t122 = _template4('<div class="flex items-center gap-2 bg-[#1d1d20] border border-[#3d3c3f] rounded px-2 py-1"><!><!><span class="text-[9px] font-mono"><span>R</span><span>G</span></span><span class="font-mono font-bold text-[#ffe6c0] px-1"> </span>');
var t132 = _template4('<div class="flex items-center gap-1.5 bg-[#1d1d20] border border-[#3d3c3f] rounded px-1.5 py-1"><!><span class="font-mono text-[11px] text-[#cfd6e0]"> ');
var t14 = _template4('<div class="flex items-center gap-1.5 bg-[#1d1d20] border border-[#5a4522] rounded px-1.5 py-1"><!><span class="font-mono text-[11px] text-[#cfd6e0]"> ');
var t15 = _template4('<div class="grid gap-1"><div class="text-[10px] uppercase tracking-wider text-[#f5b83d]"> Else outputs · 2.1 </div><div class="flex flex-wrap gap-1.5"></div>');
var t16 = _template4('<div class="grid gap-2"><div class="grid gap-1"><div class="text-[10px] uppercase tracking-wider text-[#9aa3b2]"> Conditions </div></div><div class="flex flex-wrap gap-4"><div class="grid gap-1"><div class="text-[10px] uppercase tracking-wider text-[#9aa3b2]"> Outputs </div><div class="flex flex-wrap gap-1.5"></div></div></div>');
var t17 = _template4("<!-- SELECTOR COMBINATOR -->", 2);
var t18 = _template4(" ");
var t19 = _template4("<span>→", 2);
var t20 = _template4('<div class="flex flex-wrap items-center gap-2 bg-[#1d1d20] border border-[#3d3c3f] rounded p-2.5 font-mono text-[11px]"><span class="px-2 py-0.5 rounded bg-[#2d2c30] border border-[#52504c] text-[#72b6ff] font-bold"> </span>');
var t21 = _template4("<!-- ENTITY / CHEST -->", 2);
var t222 = _template4('<button class="text-[11px] text-[#9aa3b2] hover:text-white cursor-pointer"> Clear </button>');
var t232 = _template4('<div class="flex items-center gap-1.5 rounded bg-[#1d1d20] border border-[#3d3c3f] px-1.5 py-1"><!><span class="text-[11px] font-mono"> </span><input type=number class="w-20 rounded bg-[#141417] border border-[#3a3a40] px-1.5 py-0.5 text-right font-mono text-[11px]"><button class="text-[#7c828d] hover:text-[#ff8b85] px-0.5 cursor-pointer"> × </button>');
var t24 = _template4('<div class="grid gap-2"><div class="flex items-center justify-between"><span class="text-[10px] uppercase tracking-wider text-[#9aa3b2]"> Live emitted signals / chest contents </span></div><div class="flex flex-wrap gap-1.5"></div><form class="flex items-center gap-1.5"><input placeholder="Add item/signal (e.g. iron-plate)" class="w-52 rounded bg-[#141417] border border-[#3a3a40] px-2 py-1 font-mono text-[11px] focus:outline-none focus:border-[#f5b83d]"><input type=number class="w-20 rounded bg-[#141417] border border-[#3a3a40] px-1.5 py-1 text-right font-mono text-[11px]"><button type=submit class="px-2 py-1 rounded bg-[#36353a] hover:bg-[#44434a] border border-[#525055] text-[11px] cursor-pointer"> + Add </button></form><pre class="max-h-32 overflow-auto rounded bg-[#151518] border border-[#323237] p-2 text-[10px] font-mono text-[#b8c0cc]"> ');
var t25 = _template4('<span class="text-[11px] text-[#666b75] self-center">—', 2);
var t26 = _template4('<div class="grid grid-cols-1 md:grid-cols-3 gap-2 pt-2 border-t border-[#3c3b3e]"><div class="grid gap-1"><span class="text-[10px] font-mono font-bold tracking-wider text-[#ff7b72]">INPUT RED</span><div class="flex flex-wrap gap-1 min-h-[28px]"></div></div><div class="grid gap-1"><span class="text-[10px] font-mono font-bold tracking-wider text-[#5cd675]">INPUT GREEN</span><div class="flex flex-wrap gap-1 min-h-[28px]"></div></div><div class="grid gap-1"><span class="text-[10px] font-mono font-bold tracking-wider text-[#f5b83d]">OUTPUT</span><div class="flex flex-wrap gap-1 min-h-[28px]">');
var t27 = _template4('<div class="h-full overflow-auto bg-[#232326] text-[#e4e7ec] p-2.5 text-xs"><div class="rounded border border-[#4c4a48] bg-[#2a292c] shadow-inner overflow-hidden"><!-- Factorio beveled header --><div class="flex items-center justify-between gap-2 px-3 py-1.5 bg-[#333235] border-b border-[#4c4a48]"><div class="flex items-center gap-2 min-w-0"><span class="font-semibold text-[#ffe6c0] truncate"> </span><span class="text-[11px] font-mono text-[#9aa3b2]"> </span><span class="text-[10px] px-1.5 py-0.5 rounded bg-[#232225] border border-[#494745] text-[#c7c2ba]"> </span></div><button> </button></div><div class="p-3 grid gap-3"><!-- CONSTANT COMBINATOR --><!><!-- LIVE READOUTS -->', 1);
var __visleChild4 = /* @__PURE__ */ _defineVaporComponent4({
  __name: "CombinatorInspector",
  props: {
    node: {},
    simState: {},
    icons: {},
    override: {},
    pinned: { type: Boolean }
  },
  emits: ["update:override", "togglePin", "ensureIcon"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const newSig = ref3("");
    const newCount = ref3(1);
    const kindTitle = computed4(() => {
      switch (props.node.kind) {
        case "const":
          return "Constant combinator";
        case "arith":
          return "Arithmetic combinator";
        case "decider":
          return "Decider combinator";
        case "selector":
          return "Selector combinator";
        case "entity":
          return props.node.entity ?? "Entity";
      }
    });
    const baseConstMap = computed4(() => {
      const out = {};
      const secs = props.node.behavior.sections?.sections ?? [];
      for (const sec of secs) {
        for (const f of sec.filters ?? []) {
          const k = sigKey(f);
          out[k] = (out[k] ?? 0) + (f.count ?? 0);
        }
      }
      return out;
    });
    const constEnabled = computed4(() => props.override !== null);
    const activeConstEntries = computed4(() => {
      const src = props.override && typeof props.override === "object" ? props.override : baseConstMap.value;
      return Object.entries(src);
    });
    const entityOverrideEntries = computed4(() => {
      if (!props.override || typeof props.override !== "object")
        return [];
      return Object.entries(props.override);
    });
    function toggleConst() {
      if (props.override === null)
        emit("update:override", undefined);
      else
        emit("update:override", null);
    }
    function setConstVal(key, val) {
      const next = {
        ...props.override && typeof props.override === "object" ? props.override : baseConstMap.value
      };
      next[key] = Number.isFinite(val) ? val | 0 : 0;
      emit("update:override", next);
    }
    function removeConstKey(key) {
      const next = {
        ...props.override && typeof props.override === "object" ? props.override : baseConstMap.value
      };
      delete next[key];
      emit("update:override", next);
    }
    function addOverrideSignal(isConst) {
      const raw = newSig.value.trim();
      if (!raw)
        return;
      const k = sigKey(signal(raw));
      emit("ensureIcon", k);
      const base = props.override && typeof props.override === "object" ? props.override : isConst ? baseConstMap.value : {};
      emit("update:override", { ...base, [k]: newCount.value | 0 || 1 });
      newSig.value = "";
    }
    function setEntityVal(key, val) {
      const next = {
        ...props.override && typeof props.override === "object" ? props.override : {}
      };
      next[key] = Number.isFinite(val) ? val | 0 : 0;
      emit("update:override", next);
    }
    function removeEntityKey(key) {
      const next = {
        ...props.override && typeof props.override === "object" ? props.override : {}
      };
      delete next[key];
      emit("update:override", Object.keys(next).length ? next : undefined);
    }
    function shortName(k) {
      return (k.split(":")[1] ?? k).replace(/^signal-/, "");
    }
    const ac = computed4(() => props.node.behavior.arithmetic_conditions);
    const dc = computed4(() => props.node.behavior.decider_conditions);
    const inRed = computed4(() => Object.entries(props.simState?.inRed[props.node.id] ?? {}));
    const inGreen = computed4(() => Object.entries(props.simState?.inGreen[props.node.id] ?? {}));
    const outSigs = computed4(() => Object.entries(props.simState?.out[props.node.id] ?? {}));
    const entityJson = computed4(() => JSON.stringify({
      ...props.node.props ? { props: props.node.props } : {},
      control_behavior: props.node.behavior
    }, null, 2));
    const n185 = t27();
    let p0 = _next2(_child3(_child3(n185)));
    const n6 = _child3(p0);
    const n0 = _child3(n6);
    const n1 = _next2(n0);
    const n2 = _next2(n1);
    const n7 = _next2(n6);
    const n184 = _next2(p0);
    const n183 = _next2(_child3(n184));
    const x0 = _txt3(n0);
    const x1 = _txt3(n1);
    const x2 = _txt3(n2);
    _renderEffect3(() => {
      const _node = __props.node;
      _setText3(x0, _toDisplayString3(_node.name));
      _setText3(x1, "#" + _toDisplayString3(_node.id));
      _setText3(x2, _toDisplayString3(kindTitle.value));
    });
    _setInsertionState3(n6, 3);
    const n3 = _createIf3(() => __props.node.line, () => {
      const n5 = t04();
      const x5 = _txt3(n5);
      _renderEffect3(() => _setText3(x5, "L" + _toDisplayString3(__props.node.line)));
      return n5;
    });
    const x7 = _txt3(n7);
    _on2(n7, "click", () => emit("togglePin"));
    _renderEffect3(() => {
      const _pinned = __props.pinned;
      _setClass3(n7, [
        "px-2 py-0.5 rounded text-[11px] border cursor-pointer transition-colors",
        _pinned ? "bg-[#f5b83d]/20 border-[#f5b83d] text-[#ffd875]" : "bg-[#262528] border-[#4c4a48] text-[#c0c5ce] hover:border-[#78746f]"
      ]);
      _setText3(x7, _toDisplayString3(_pinned ? "★ Watched" : "☆ Watch"));
    });
    _setInsertionState3(n184, n183);
    const n8 = _createIf3(() => __props.node.kind === "const", () => {
      const n28 = t33();
      const n15 = _child3(n28);
      const n10 = _child3(n15);
      const n14 = _next2(n10);
      const n24 = _next2(n15);
      const n27 = _next2(n24);
      const n25 = _child3(n27);
      const n26 = _next2(n25);
      const x10 = _txt3(n10);
      _on2(n10, "click", toggleConst);
      _renderEffect3(() => {
        const _constEnabled = constEnabled.value;
        _setClass3(n10, [
          "px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer",
          _constEnabled ? "bg-[#26422c] border-[#4a8f58] text-[#a9f0b8]" : "bg-[#422626] border-[#8f4a4a] text-[#f0a9a9]"
        ]);
        _setText3(x10, _toDisplayString3(_constEnabled ? "ON" : "OFF"));
      });
      _setInsertionState3(n15, n14);
      const n11 = _createIf3(() => __props.override !== undefined, () => {
        const n13 = t13();
        _on2(n13, "click", () => emit("update:override", undefined));
        return n13;
      });
      _renderEffect3(() => _setClassName(n24, !constEnabled.value ? 1 : 0, " opacity-45 pointer-events-none", "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5"));
      _setInsertionState3(n24);
      const n16 = _createFor2(() => activeConstEntries.value, (_for_item0) => {
        const n23 = t23();
        const n22 = _child3(n23);
        const n19 = _next2(n22);
        const n20 = _next2(n19);
        const n21 = _next2(n20);
        _setInsertionState3(n23, n22);
        const n18 = _createComponent(SignalSlot_default, {
          "sig-key": () => _for_item0.value[0],
          icons: () => __props.icons,
          size: "sm"
        });
        const x19 = _txt3(n19);
        _on2(n20, "change", ($event) => setConstVal(_for_item0.value[0], Number($event.target.value)));
        _on2(n21, "click", () => removeConstKey(_for_item0.value[0]));
        _renderEffect3(() => {
          _setText3(x19, _toDisplayString3(shortName(_for_item0.value[0])));
          _setValue(n20, _for_item0.value[1]);
        });
        return n23;
      }, ([k, v]) => k, 9);
      _on2(n27, "submit", _withModifiers2(() => addOverrideSignal(true), ["prevent"]));
      _applyTextModel(n25, () => newSig.value, (_value) => newSig.value = _value);
      _applyTextModel(n26, () => newCount.value, (_value) => newCount.value = _value, { number: true });
      return n28;
    }, () => _createIf3(() => __props.node.kind === "arith" && ac.value, () => {
      const n30 = t42();
      const n57 = t72();
      const n41 = _child3(n57);
      const n42 = _next2(n41);
      const n53 = _next2(n42);
      _setInsertionState3(n41);
      const n31 = _createIf3(() => ac.value.first_signal, () => {
        const n33 = _createComponent(SignalSlot_default, {
          "sig-key": () => _unref(sigKey)(ac.value.first_signal),
          icons: () => __props.icons
        });
        return n33;
      }, () => {
        const n35 = t52();
        const x35 = _txt3(n35);
        _renderEffect3(() => _setText3(x35, _toDisplayString3(ac.value.first_constant ?? 0)));
        return n35;
      }, 1285);
      _setInsertionState3(n41, 1);
      const n36 = _createIf3(() => ac.value.first_signal, () => {
        const n40 = t62();
        const n38 = _child3(n40);
        const n39 = _next2(n38);
        _renderEffect3(() => {
          const _ac_first_signal_networks = ac.value.first_signal_networks;
          _setClass3(n38, _ac_first_signal_networks?.red === false ? "text-[#4a3535]" : "text-[#ff6b63] font-bold");
          _setClass3(n39, _ac_first_signal_networks?.green === false ? "text-[#354a35]" : "text-[#5cd675] font-bold");
        });
        return n40;
      });
      const x42 = _txt3(n42);
      _renderEffect3(() => _setText3(x42, _toDisplayString3(ac.value.operation)));
      _setInsertionState3(n53);
      const n43 = _createIf3(() => ac.value.second_signal, () => {
        const n45 = _createComponent(SignalSlot_default, {
          "sig-key": () => _unref(sigKey)(ac.value.second_signal),
          icons: () => __props.icons
        });
        return n45;
      }, () => {
        const n47 = t52();
        const x47 = _txt3(n47);
        _renderEffect3(() => _setText3(x47, _toDisplayString3(ac.value.second_constant ?? 0)));
        return n47;
      }, 1797);
      _setInsertionState3(n53, 1);
      const n48 = _createIf3(() => ac.value.second_signal, () => {
        const n52 = t62();
        const n50 = _child3(n52);
        const n51 = _next2(n50);
        _renderEffect3(() => {
          const _ac_second_signal_networks = ac.value.second_signal_networks;
          _setClass3(n50, _ac_second_signal_networks?.red === false ? "text-[#4a3535]" : "text-[#ff6b63] font-bold");
          _setClass3(n51, _ac_second_signal_networks?.green === false ? "text-[#354a35]" : "text-[#5cd675] font-bold");
        });
        return n52;
      });
      _setInsertionState3(n57, 4);
      const n54 = _createIf3(() => ac.value.output_signal, () => {
        const n56 = _createComponent(SignalSlot_default, {
          "sig-key": () => _unref(sigKey)(ac.value.output_signal),
          icons: () => __props.icons
        });
        return n56;
      });
      return [n30, n57];
    }, () => _createIf3(() => __props.node.kind === "decider" && dc.value, () => {
      const n59 = t82();
      const n101 = t16();
      const n82 = _child3(n101);
      const n100 = _next2(n82);
      const n89 = _next2(_child3(_child3(n100)));
      _setInsertionState3(n82, 1);
      const n60 = _createFor2(() => dc.value.conditions ?? [], (_for_item0, _for_key0) => {
        const n80 = t122();
        const n79 = _child3(n80);
        const n81 = _next2(n79);
        let p0 = _next2(n81);
        const n68 = _child3(p0);
        const n69 = _next2(n68);
        const n70 = _next2(p0);
        _setInsertionState3(n80, n79);
        const n62 = _createIf3(() => _for_key0.value > 0, () => {
          const n64 = t9();
          const x64 = _txt3(n64);
          _renderEffect3(() => {
            const _c_compare_type = _for_item0.value.compare_type;
            _setClass3(n64, [
              "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded",
              _c_compare_type === "or" ? "bg-[#3d2d1d] text-[#f5b83d]" : "bg-[#1f3042] text-[#72b6ff]"
            ]);
            _setText3(x64, _toDisplayString3((_c_compare_type ?? "and").toUpperCase()));
          });
          return n64;
        });
        _setInsertionState3(n80, n81);
        const n65 = _createIf3(() => _for_item0.value.first_signal, () => {
          const n67 = _createComponent(SignalSlot_default, {
            "sig-key": () => _unref(sigKey)(_for_item0.value.first_signal),
            icons: () => __props.icons,
            size: "sm"
          });
          return n67;
        });
        const x70 = _txt3(n70);
        _renderEffect3(() => {
          const _c = _for_item0.value;
          const _c_first_signal_networks = _c.first_signal_networks;
          _setClass3(n68, _c_first_signal_networks?.red === false ? "text-[#4a3535]" : "text-[#ff6b63]");
          _setClass3(n69, _c_first_signal_networks?.green === false ? "text-[#354a35]" : "text-[#5cd675]");
          _setText3(x70, _toDisplayString3(_c.comparator ?? "="));
        });
        _setInsertionState3(n80, 4);
        const n71 = _createIf3(() => _for_item0.value.second_signal, () => {
          const n73 = _createComponent(SignalSlot_default, {
            "sig-key": () => _unref(sigKey)(_for_item0.value.second_signal),
            icons: () => __props.icons,
            size: "sm"
          });
          const n76 = t10();
          const n74 = _child3(n76);
          const n75 = _next2(n74);
          _renderEffect3(() => {
            const _c_second_signal_networks = _for_item0.value.second_signal_networks;
            _setClass3(n74, _c_second_signal_networks?.red === false ? "text-[#4a3535]" : "text-[#ff6b63]");
            _setClass3(n75, _c_second_signal_networks?.green === false ? "text-[#354a35]" : "text-[#5cd675]");
          });
          return [n73, n76];
        }, () => {
          const n78 = t11();
          const x78 = _txt3(n78);
          _renderEffect3(() => _setText3(x78, _toDisplayString3(_for_item0.value.constant ?? 0)));
          return n78;
        }, 3334);
        return n80;
      }, (c, idx) => idx, 8);
      _setInsertionState3(n89);
      const n83 = _createFor2(() => dc.value.outputs ?? [], (_for_item0, _for_key0) => {
        const n88 = t132();
        const n87 = _child3(n88);
        const n86 = _next2(n87);
        _setInsertionState3(n88, n87);
        const n85 = _createComponent(SignalSlot_default, {
          "sig-key": () => _unref(sigKey)(_for_item0.value.signal),
          icons: () => __props.icons,
          size: "sm"
        });
        const x86 = _txt3(n86);
        _renderEffect3(() => {
          const _o = _for_item0.value;
          _setText3(x86, _toDisplayString3(_o.copy_count_from_input === false ? `= ${_o.constant ?? 1}` : "copy"));
        });
        return n88;
      }, (o, idx) => idx, 9);
      _setInsertionState3(n100, 1);
      const n90 = _createIf3(() => dc.value.else_outputs?.length, () => {
        const n99 = t15();
        const n98 = _next2(_child3(n99));
        _setInsertionState3(n98);
        const n92 = _createFor2(() => dc.value.else_outputs, (_for_item0, _for_key0) => {
          const n97 = t14();
          const n96 = _child3(n97);
          const n95 = _next2(n96);
          _setInsertionState3(n97, n96);
          const n94 = _createComponent(SignalSlot_default, {
            "sig-key": () => _unref(sigKey)(_for_item0.value.signal),
            icons: () => __props.icons,
            size: "sm"
          });
          const x95 = _txt3(n95);
          _renderEffect3(() => {
            const _o = _for_item0.value;
            _setText3(x95, _toDisplayString3(_o.copy_count_from_input === false ? `= ${_o.constant ?? 1}` : "copy"));
          });
          return n97;
        }, (o, idx) => idx, 9);
        return n99;
      });
      return [n59, n101];
    }, () => _createIf3(() => __props.node.kind === "selector", () => {
      const n103 = t17();
      const n138 = t20();
      const n104 = _child3(n138);
      const x104 = _txt3(n104);
      _renderEffect3(() => _setText3(x104, _toDisplayString3(__props.node.behavior.operation)));
      _setInsertionState3(n138, 1);
      const n105 = _createIf3(() => __props.node.behavior.operation === "select", () => {
        const n113 = t9();
        const n107 = _child3(n113, true);
        _renderEffect3(() => _setText3(n107, _toDisplayString3(__props.node.behavior.select_max === false ? "min / asc" : "max / desc") + " "));
        _setInsertionState3(n113, 1);
        const n108 = _createIf3(() => !__props.node.behavior.index_signal, () => {
          const n111 = t18();
          _renderEffect3(() => _setText3(n111, " [" + _toDisplayString3(__props.node.behavior.index_constant ?? 0) + "] "));
          return n111;
        }, null, 2);
        return n113;
      });
      _setInsertionState3(n138, 2);
      const n114 = _createIf3(() => __props.node.behavior.random_update_interval, () => {
        const n116 = t9();
        const x116 = _txt3(n116);
        _renderEffect3(() => _setText3(x116, " interval: " + _toDisplayString3(__props.node.behavior.random_update_interval) + "t "));
        return n116;
      });
      _setInsertionState3(n138, 3);
      const n117 = _createIf3(() => __props.node.behavior.quality_filter, () => {
        const n119 = t9();
        const x119 = _txt3(n119);
        _renderEffect3(() => _setText3(x119, " quality: " + _toDisplayString3(JSON.stringify(__props.node.behavior.quality_filter))));
        return n119;
      });
      _setInsertionState3(n138, 4);
      const n120 = _createIf3(() => __props.node.behavior.operation === "quality-transfer", () => {
        const n122 = _createIf3(() => __props.node.behavior.select_quality_from_signal && __props.node.behavior.quality_source_signal, () => {
          const n124 = _createComponent(SignalSlot_default, {
            "sig-key": () => _unref(sigKey)(__props.node.behavior.quality_source_signal),
            icons: () => __props.icons,
            size: "sm"
          });
          return n124;
        }, () => _createIf3(() => __props.node.behavior.quality_source_static, () => {
          const n126 = t9();
          const x126 = _txt3(n126);
          _renderEffect3(() => _setText3(x126, ' "' + _toDisplayString3(__props.node.behavior.quality_source_static.name) + '" '));
          return n126;
        }), 5133);
        const n128 = t19();
        const n129 = _createIf3(() => __props.node.behavior.quality_destination_signal, () => {
          const n131 = _createComponent(SignalSlot_default, {
            "sig-key": () => _unref(sigKey)(__props.node.behavior.quality_destination_signal),
            icons: () => __props.icons,
            size: "sm"
          });
          return n131;
        });
        return [n122, n128, n129];
      }, null, 2);
      _setInsertionState3(n138, 5);
      const n132 = _createIf3(() => __props.node.behavior.count_signal, () => {
        const n134 = _createComponent(SignalSlot_default, {
          "sig-key": () => _unref(sigKey)(__props.node.behavior.count_signal),
          icons: () => __props.icons,
          size: "sm"
        });
        return n134;
      });
      _setInsertionState3(n138, 6);
      const n135 = _createIf3(() => __props.node.behavior.index_signal, () => {
        const n137 = _createComponent(SignalSlot_default, {
          "sig-key": () => _unref(sigKey)(__props.node.behavior.index_signal),
          icons: () => __props.icons,
          size: "sm"
        });
        return n137;
      });
      return [n103, n138];
    }, () => _createIf3(() => __props.node.kind === "entity", () => {
      const n140 = t21();
      const n158 = t24();
      const n144 = _child3(n158);
      const n153 = _next2(n144);
      const n156 = _next2(n153);
      const n154 = _child3(n156);
      const n155 = _next2(n154);
      const n157 = _next2(n156);
      _setInsertionState3(n144, 1);
      const n141 = _createIf3(() => entityOverrideEntries.value.length, () => {
        const n143 = t222();
        _on2(n143, "click", () => emit("update:override", undefined));
        return n143;
      });
      _setInsertionState3(n153);
      const n145 = _createFor2(() => entityOverrideEntries.value, (_for_item0) => {
        const n152 = t232();
        const n151 = _child3(n152);
        const n148 = _next2(n151);
        const n149 = _next2(n148);
        const n150 = _next2(n149);
        _setInsertionState3(n152, n151);
        const n147 = _createComponent(SignalSlot_default, {
          "sig-key": () => _for_item0.value[0],
          icons: () => __props.icons,
          size: "sm"
        });
        const x148 = _txt3(n148);
        _on2(n149, "change", ($event) => setEntityVal(_for_item0.value[0], Number($event.target.value)));
        _on2(n150, "click", () => removeEntityKey(_for_item0.value[0]));
        _renderEffect3(() => {
          _setText3(x148, _toDisplayString3(shortName(_for_item0.value[0])));
          _setValue(n149, _for_item0.value[1]);
        });
        return n152;
      }, ([k, v]) => k, 9);
      _on2(n156, "submit", _withModifiers2(() => addOverrideSignal(false), ["prevent"]));
      const x157 = _txt3(n157);
      _renderEffect3(() => _setText3(x157, _toDisplayString3(entityJson.value)));
      _applyTextModel(n154, () => newSig.value, (_value) => newSig.value = _value);
      _applyTextModel(n155, () => newCount.value, (_value) => newCount.value = _value, { number: true });
      return [n140, n158];
    }, null, 2), 3854), 2574), 1038), 781);
    _setInsertionState3(n184, 3);
    const n159 = _createIf3(() => __props.simState, () => {
      const n182 = t26();
      let p0 = _child3(n182);
      const n167 = _next2(_child3(p0));
      const n174 = _next2(_child3(p0 = _next2(p0)));
      const n181 = _next2(_child3(p0 = _next2(p0)));
      _setInsertionState3(n167);
      const n161 = _createFor2(() => inRed.value, (_for_item0) => {
        const n163 = _createComponent(SignalSlot_default, {
          "sig-key": () => _for_item0.value[0],
          count: () => _for_item0.value[1],
          icons: () => __props.icons,
          size: "sm"
        });
        return n163;
      }, ([k, v]) => k, 2);
      _setInsertionState3(n167, 1);
      const n164 = _createIf3(() => !inRed.value.length, () => {
        const n166 = t25();
        return n166;
      });
      _setInsertionState3(n174);
      const n168 = _createFor2(() => inGreen.value, (_for_item0) => {
        const n170 = _createComponent(SignalSlot_default, {
          "sig-key": () => _for_item0.value[0],
          count: () => _for_item0.value[1],
          icons: () => __props.icons,
          size: "sm"
        });
        return n170;
      }, ([k, v]) => k, 2);
      _setInsertionState3(n174, 1);
      const n171 = _createIf3(() => !inGreen.value.length, () => {
        const n173 = t25();
        return n173;
      });
      _setInsertionState3(n181);
      const n175 = _createFor2(() => outSigs.value, (_for_item0) => {
        const n177 = _createComponent(SignalSlot_default, {
          "sig-key": () => _for_item0.value[0],
          count: () => _for_item0.value[1],
          icons: () => __props.icons,
          size: "sm"
        });
        return n177;
      }, ([k, v]) => k, 2);
      _setInsertionState3(n181, 1);
      const n178 = _createIf3(() => !outSigs.value.length, () => {
        const n180 = t25();
        return n180;
      });
      return n182;
    });
    return n185;
  }
});
var CombinatorInspector_default = __visleChild4;

// src/components/SimPanel.vue
import { defineVaporComponent as _defineVaporComponent5 } from "vue";
import { child as _child4, next as _next3, nthChild as _nthChild2, on as _on3, txt as _txt4, setValue as _setValue2, setClass as _setClass4, toDisplayString as _toDisplayString4, setText as _setText4, renderEffect as _renderEffect4, setInsertionState as _setInsertionState4, createIf as _createIf4, createComponent as _createComponent2, setProp as _setProp3, createFor as _createFor3, withModifiers as _withModifiers3, applyTextModel as _applyTextModel2, template as _template5 } from "vue";
import { computed as computed5, reactive } from "vue";
var t05 = _template5('<div class="text-[11px] text-[#68707d] italic"> No circuit input wires ', 2);
var t110 = _template5('<div class="flex items-center gap-1"><!><span class="font-mono text-[11px] truncate flex-1 text-[#cfd6e0]"> </span><input type=number class="w-16 rounded bg-[#111215] border border-[#32353f] px-1.5 py-0.5 text-right font-mono text-[11px] focus:outline-none focus:border-[#f5b83d]"><button title="Toggle 0 / 1"> </button><button class="px-1.5 py-0.5 rounded bg-[#141518] hover:bg-[#2a2d35] border border-[#32353f] text-[10px] text-[#f5b83d] cursor-pointer" title="Pulse 1 for 1 tick"> ⚡ </button>');
var t28 = _template5('<div class="rounded bg-[#1b1d22] border border-[#2e313a] p-1.5 grid gap-1.5"><div class="font-mono text-[11px] font-semibold text-[#72b6ff]"> </div><!><form class="flex items-center gap-1 pt-0.5"><input placeholder="+ signal" class="flex-1 min-w-0 rounded bg-[#111215] border border-[#2c2f38] px-1.5 py-0.5 font-mono text-[10px] focus:outline-none focus:border-[#f5b83d]"><button type=submit class="px-1.5 py-0.5 rounded bg-[#262932] hover:bg-[#323642] text-[10px] cursor-pointer"> + </button></form>');
var t34 = _template5('<div class="text-[11px] text-[#68707d] italic"> None ', 2);
var t43 = _template5('<span class="text-[9px] font-mono px-1 rounded bg-[#f5b83d]/20 text-[#ffd875]" title="Live override active"> edited ');
var t53 = _template5("<button> </button>");
var t63 = _template5('<button class="px-1.5 py-0.5 rounded text-[10px] bg-[#262932] hover:bg-[#323642] text-[#c7cdd8] cursor-pointer"> Edit </button>');
var t73 = _template5('<div class="flex items-center gap-1.5 rounded bg-[#1b1d22] border border-[#2e313a] px-2 py-1"><button class="text-left font-mono text-[11px] truncate flex-1 hover:text-[#f5b83d] cursor-pointer"> <span class=text-[#6d7480]> </button>');
var t83 = _template5('<span class="text-[11px] text-[#68707d] self-center">—', 2);
var t92 = _template5('<span class="text-[11px] text-[#68707d] self-center">—');
var t102 = _template5('<div class="rounded bg-[#1b1d22] border border-[#2e313a] p-1.5 grid gap-1"><div class="flex items-center justify-between"><button class="font-mono text-[10px] font-semibold text-[#d0d5dd] hover:text-[#f5b83d] cursor-pointer"> </button><button class="text-[#6d7480] hover:text-white text-xs leading-none cursor-pointer"> × </button></div><div class="flex flex-wrap gap-1 min-h-[24px]"></div>');
var t112 = _template5('<div class="text-[10px] text-[#68707d]"> Click any combinator and press ☆ Watch to pin it here. ', 2);
var t123 = _template5('<div class="h-full flex flex-col bg-[#1b1d22] text-[#e4e7ec] text-xs"><!-- Transport bar --><div class="flex flex-wrap items-center gap-1.5 px-3 py-1.5 bg-[#22242a] border-b border-[#31343d] shrink-0"><button class="px-2 py-1 rounded bg-[#2c2f37] hover:bg-[#383c47] border border-[#3e424e] cursor-pointer"> Reset </button><button class="px-2 py-1 rounded bg-[#2c2f37] hover:bg-[#383c47] border border-[#3e424e] font-mono cursor-pointer"> +1 </button><button class="px-2 py-1 rounded bg-[#2c2f37] hover:bg-[#383c47] border border-[#3e424e] font-mono cursor-pointer"> +10 </button><button> </button><select class="rounded bg-[#141518] border border-[#353842] px-1.5 py-1 font-mono text-[11px] text-[#d0d5dd]" title="Ticks per second"><option>1 TPS</option><option>5 TPS</option><option>15 TPS</option><option>60 TPS</select><span class="ml-auto font-mono text-[11px] text-[#9aa3b2]"> tick: <strong class=text-[#ffe6c0]> </strong></div><!-- Body: Inputs / Sources / Watch --><div class="flex-1 min-h-0 overflow-auto p-2.5 grid grid-cols-1 md:grid-cols-3 gap-2.5"><!-- Input wires --><div class="rounded bg-[#15161a] border border-[#2b2e36] p-2 grid gap-2 content-start"><div class="text-[10px] font-mono uppercase tracking-wider text-[#9aa3b2]"> Inputs </div></div><!-- Sources (const & entity) --><div class="rounded bg-[#15161a] border border-[#2b2e36] p-2 grid gap-1.5 content-start"><div class="text-[10px] font-mono uppercase tracking-wider text-[#9aa3b2]"> Constants &amp; Entities </div></div><!-- Watch & Output --><div class="rounded bg-[#15161a] border border-[#2b2e36] p-2 grid gap-2 content-start"><div class="text-[10px] font-mono uppercase tracking-wider text-[#f5b83d]"> Watch / Output </div><div class="rounded bg-[#1b1d22] border border-[#2e313a] p-1.5 grid gap-1"><div class="font-mono text-[10px] font-bold text-[#f5b83d]">OUT</div><div class="flex flex-wrap gap-1 min-h-[28px]"></div></div>', 1);
var __visleChild5 = /* @__PURE__ */ _defineVaporComponent5({
  __name: "SimPanel",
  props: {
    compiled: {},
    simState: {},
    running: { type: Boolean },
    tps: {},
    inputValues: {},
    overrides: {},
    watchedIds: {},
    icons: {}
  },
  emits: ["reset", "step", "toggleRun", "update:tps", "setInput", "pulseInput", "setOverride", "inspect", "unpin", "ensureIcon"],
  setup(__props, { emit: __emit }) {
    const WILDCARDS = new Set([
      "virtual:signal-each",
      "virtual:signal-anything",
      "virtual:signal-everything"
    ]);
    const props = __props;
    const emit = __emit;
    const addDraft = reactive({});
    function collectInputSignals(wire) {
      const keys = new Set(Object.keys(props.inputValues[wire] ?? {}));
      const targets = new Set;
      for (const e of props.compiled.edges) {
        if (e.from === wire)
          targets.add(e.to);
      }
      const walk = (obj) => {
        if (!obj || typeof obj !== "object")
          return;
        const rec = obj;
        for (const field of [
          "first_signal",
          "second_signal",
          "index_signal",
          "rgb_signal",
          "red_signal",
          "green_signal",
          "blue_signal"
        ]) {
          const s = rec[field];
          if (s && typeof s.name === "string") {
            const k = sigKey({ type: s.type, name: s.name });
            if (!WILDCARDS.has(k))
              keys.add(k);
          }
        }
        for (const v of Object.values(rec))
          walk(v);
      };
      for (const n of props.compiled.nodes) {
        if (targets.has(n.id))
          walk(n.behavior);
      }
      return [...keys];
    }
    const wireSignals = computed5(() => props.compiled.inputs.map((wire) => ({
      wire,
      keys: collectInputSignals(wire)
    })));
    const sourceNodes = computed5(() => props.compiled.nodes.filter((n) => n.kind === "const" || n.kind === "entity"));
    const watchedNodes = computed5(() => props.watchedIds.map((id) => props.compiled.nodes.find((n) => n.id === id)).filter((n) => !!n));
    const outEntries = computed5(() => Object.entries(props.simState?.output ?? {}));
    function shortName(k) {
      return (k.split(":")[1] ?? k).replace(/^signal-/, "");
    }
    function addSignalToWire(wire) {
      const raw = (addDraft[wire] ?? "").trim();
      if (!raw)
        return;
      const k = sigKey(signal(raw));
      emit("ensureIcon", k);
      const cur = props.inputValues[wire]?.[k] ?? 0;
      emit("setInput", wire, k, cur);
      addDraft[wire] = "";
    }
    function toggleBit(wire, k) {
      const cur = props.inputValues[wire]?.[k] ?? 0;
      emit("setInput", wire, k, cur ? 0 : 1);
    }
    function toggleConst(id) {
      if (props.overrides[id] === null)
        emit("setOverride", id, undefined);
      else
        emit("setOverride", id, null);
    }
    const n71 = t123();
    const n0 = _child4(_next3(_child4(n71)));
    const n1 = _next3(n0);
    const n2 = _next3(n1);
    const n3 = _next3(n2);
    const n8 = _next3(n3);
    const n4 = _child4(n8);
    const n5 = _next3(n4);
    const n6 = _next3(n5);
    const n7 = _next3(n6);
    const n9 = _next3(_child4(_next3(n8)));
    let p0 = _nthChild2(n71, 3);
    const n29 = _next3(_child4(p0));
    const n47 = _nthChild2(p0, 3);
    const n70 = _nthChild2(p0, 5);
    const n54 = _next3(_child4(_next3(_child4(n70))));
    _on3(n0, "click", () => emit("reset"));
    _on3(n1, "click", () => emit("step", 1));
    _on3(n2, "click", () => emit("step", 10));
    const x3 = _txt4(n3);
    _on3(n3, "click", () => emit("toggleRun"));
    _setValue2(n4, 1);
    _setValue2(n5, 5);
    _setValue2(n6, 15);
    _setValue2(n7, 60);
    _on3(n8, "change", ($event) => emit("update:tps", Number($event.target.value)));
    const x9 = _txt4(n9);
    _renderEffect4(() => {
      const _running = __props.running;
      _setClass4(n3, [
        "px-2.5 py-1 rounded font-semibold border cursor-pointer",
        _running ? "bg-[#f5b83d] border-[#f5b83d] text-[#141518]" : "bg-[#253c2a] border-[#437d4f] text-[#a9f0b8] hover:bg-[#2d4a33]"
      ]);
      _setText4(x3, _toDisplayString4(_running ? "Pause" : "Play"));
      _setValue2(n8, __props.tps);
      _setText4(x9, _toDisplayString4(__props.simState?.tick ?? 0));
    });
    _setInsertionState4(n29, 1);
    const n10 = _createIf4(() => !wireSignals.value.length, () => {
      const n12 = t05();
      return n12;
    }, null, 33);
    _setInsertionState4(n29, 2);
    const n13 = _createFor3(() => wireSignals.value, (_for_item0) => {
      const n28 = t28();
      const n15 = _child4(n28);
      const n27 = _next3(n15);
      const n26 = _next3(n27);
      const n25 = _child4(n26);
      const x15 = _txt4(n15);
      _renderEffect4(() => _setText4(x15, _toDisplayString4(_for_item0.value.wire)));
      _setInsertionState4(n28, n27);
      const n16 = _createFor3(() => _for_item0.value.keys, (_for_item1) => {
        const n24 = t110();
        const n23 = _child4(n24);
        const n19 = _next3(n23);
        const n20 = _next3(n19);
        const n21 = _next3(n20);
        const n22 = _next3(n21);
        _setInsertionState4(n24, n23);
        const n18 = _createComponent2(SignalSlot_default, {
          "sig-key": () => _for_item1.value,
          icons: () => __props.icons,
          size: "sm"
        });
        const x19 = _txt4(n19);
        _on3(n20, "input", ($event) => emit("setInput", _for_item0.value.wire, _for_item1.value, Number($event.target.value) || 0));
        const x21 = _txt4(n21);
        _on3(n21, "click", () => toggleBit(_for_item0.value.wire, _for_item1.value));
        _on3(n22, "click", () => emit("pulseInput", _for_item0.value.wire, _for_item1.value));
        _renderEffect4(() => {
          const _k = _for_item1.value;
          const _inputValues = __props.inputValues;
          const _wire = _for_item0.value.wire;
          const _inputValues_wire = _inputValues[_wire];
          const _inputValues_wire_k = _inputValues[_wire]?.[_k];
          _setProp3(n19, "title", _k);
          _setText4(x19, _toDisplayString4(shortName(_k)));
          _setValue2(n20, _inputValues_wire_k ?? 0);
          _setClass4(n21, [
            "px-1.5 py-0.5 rounded font-mono text-[10px] border cursor-pointer",
            (_inputValues_wire_k ?? 0) !== 0 ? "bg-[#f5b83d]/20 border-[#f5b83d] text-[#ffd875]" : "bg-[#141518] border-[#32353f] text-[#8b93a1]"
          ]);
          _setText4(x21, _toDisplayString4((_inputValues_wire_k ?? 0) !== 0 ? "1" : "0"));
        });
        return n24;
      }, (k) => k, 8);
      _on3(n26, "submit", _withModifiers3(() => addSignalToWire(_for_item0.value.wire), ["prevent"]));
      _applyTextModel2(n25, () => addDraft[_for_item0.value.wire], (_value) => addDraft[_for_item0.value.wire] = _value);
      return n28;
    }, ({ wire, keys }) => wire, 8);
    _setInsertionState4(n47, 1);
    const n30 = _createIf4(() => !sourceNodes.value.length, () => {
      const n32 = t34();
      return n32;
    }, null, 33);
    _setInsertionState4(n47, 2);
    const n33 = _createFor3(() => sourceNodes.value, (_for_item0) => {
      const n46 = t73();
      const n37 = _child4(n46);
      const n35 = _child4(n37, true);
      const n36 = _next3(n35);
      const x36 = _txt4(n36);
      _on3(n37, "click", () => emit("inspect", _for_item0.value.id));
      _renderEffect4(() => _setText4(n35, _toDisplayString4(_for_item0.value.name) + " "));
      _setInsertionState4(n46, 1);
      const n38 = _createIf4(() => __props.overrides[_for_item0.value.id] && typeof __props.overrides[_for_item0.value.id] === "object", () => {
        const n40 = t43();
        return n40;
      });
      _setInsertionState4(n46, 2);
      const n41 = _createIf4(() => _for_item0.value.kind === "const", () => {
        const n43 = t53();
        const x43 = _txt4(n43);
        _on3(n43, "click", () => toggleConst(_for_item0.value.id));
        _renderEffect4(() => {
          const _n = _for_item0.value;
          const _overrides_n_id = __props.overrides[_n.id];
          const _n_id = _n.id;
          _setClass4(n43, [
            "px-1.5 py-0.5 rounded text-[10px] font-semibold border cursor-pointer",
            _overrides_n_id === null ? "bg-[#3d2222] border-[#7a3c3c] text-[#f0a9a9]" : "bg-[#213826] border-[#3d7348] text-[#a9f0b8]"
          ]);
          _setText4(x43, _toDisplayString4(_overrides_n_id === null ? "OFF" : "ON"));
        });
        return n43;
      }, () => {
        const n45 = t63();
        _on3(n45, "click", () => emit("inspect", _for_item0.value.id));
        return n45;
      }, 1029);
      _setText4(x36, "#" + _toDisplayString4(_for_item0.value.id));
      return n46;
    }, (n) => n.id, 8);
    _setInsertionState4(n54);
    const n48 = _createFor3(() => outEntries.value, (_for_item0) => {
      const n50 = _createComponent2(SignalSlot_default, {
        "sig-key": () => _for_item0.value[0],
        count: () => _for_item0.value[1],
        icons: () => __props.icons,
        size: "sm"
      });
      return n50;
    }, ([k, v]) => k, 2);
    _setInsertionState4(n54, 1);
    const n51 = _createIf4(() => !outEntries.value.length, () => {
      const n53 = t83();
      return n53;
    }, null, 33);
    _setInsertionState4(n70, 2);
    const n55 = _createFor3(() => watchedNodes.value, (_for_item0) => {
      const n66 = t102();
      let p0 = _child4(n66);
      const n57 = _child4(p0);
      const n58 = _next3(n57);
      const n65 = _next3(p0);
      const x57 = _txt4(n57);
      _on3(n57, "click", () => emit("inspect", _for_item0.value.id));
      _on3(n58, "click", () => emit("unpin", _for_item0.value.id));
      _renderEffect4(() => {
        const _n = _for_item0.value;
        _setText4(x57, _toDisplayString4(_n.name) + " #" + _toDisplayString4(_n.id));
      });
      _setInsertionState4(n65);
      const n59 = _createFor3(() => Object.entries(__props.simState?.out[_for_item0.value.id] ?? {}), (_for_item1) => {
        const n61 = _createComponent2(SignalSlot_default, {
          "sig-key": () => _for_item1.value[0],
          count: () => _for_item1.value[1],
          icons: () => __props.icons,
          size: "sm"
        });
        return n61;
      }, ([k, v]) => k, 2);
      _setInsertionState4(n65, 1);
      const n62 = _createIf4(() => !Object.keys(__props.simState?.out[_for_item0.value.id] ?? {}).length, () => {
        const n64 = t92();
        return n64;
      });
      return n66;
    }, (n) => n.id, 8);
    _setInsertionState4(n70, 3);
    const n67 = _createIf4(() => !watchedNodes.value.length, () => {
      const n69 = t112();
      return n69;
    }, null, 33);
    return n71;
  }
});
var SimPanel_default = __visleChild5;

// src/components/ImportModal.vue
import { defineVaporComponent as _defineVaporComponent6 } from "vue";
import { child as _child5, next as _next4, on as _on4, setInsertionState as _setInsertionState5, txt as _txt5, setValue as _setValue3, toDisplayString as _toDisplayString5, setText as _setText5, renderEffect as _renderEffect5, createFor as _createFor4, applySelectModel as _applySelectModel, createIf as _createIf5, withModifiers as _withModifiers4, setProp as _setProp4, applyTextModel as _applyTextModel3, template as _template6 } from "vue";
import { computed as computed6, ref as ref4, watch as watch3 } from "vue";

// src/decompile.ts
var AUTO_VIRTUAL = /^([0-9A-Z]|red|green|blue|yellow|pink|cyan|white|grey|black|check|info|dot|everything|anything|each)$/;
var COMP_MAP = {
  "=": "==",
  "≠": "!=",
  "<": "<",
  ">": ">",
  "≤": "<=",
  "≥": ">=",
  "==": "==",
  "!=": "!=",
  "<=": "<=",
  ">=": ">="
};
var ENTITY_PROPS2 = new Set([
  "always_on",
  "color",
  "recipe",
  "bar",
  "filters",
  "request_filters",
  "override_stack_size",
  "station",
  "manual_trains_limit",
  "always_show",
  "player_description",
  "tag"
]);
var TWO_SIDED = new Set([
  "arithmetic-combinator",
  "decider-combinator",
  "selector-combinator"
]);
function sigToBus(s) {
  if (!s?.name)
    return "0";
  const q = s.quality && s.quality !== "normal" ? `@${s.quality}` : "";
  const type = s.type ?? "item";
  if (type === "virtual") {
    if (s.name === "signal-each")
      return "*";
    if (s.name === "signal-anything")
      return "any";
    if (s.name === "signal-everything")
      return "all";
    if (s.name.startsWith("signal-")) {
      const bare = s.name.slice(7);
      if (AUTO_VIRTUAL.test(bare))
        return bare + q;
    }
    return `virtual::${s.name}${q}`;
  }
  if (type === "item") {
    const inferred = signal(s.name);
    if (!inferred.type && inferred.name === s.name)
      return s.name + q;
    return `item::${s.name}${q}`;
  }
  if (type === "fluid") {
    const inferred = signal(s.name);
    if (inferred.type === "fluid" && inferred.name === s.name)
      return s.name + q;
    return `fluid::${s.name}${q}`;
  }
  if (type === "recipe") {
    if (s.name.endsWith("-reprocessing"))
      return s.name + q;
    return `recipe::${s.name}${q}`;
  }
  return `${type}::${s.name}${q}`;
}
function fmtVal(v) {
  if (typeof v === "boolean" || typeof v === "number")
    return String(v);
  if (typeof v === "string")
    return JSON.stringify(v);
  if (Array.isArray(v))
    return `[${v.map(fmtVal).join(", ")}]`;
  if (v && typeof v === "object") {
    const entries = Object.entries(v).map(([k, val]) => `${k}: ${fmtVal(val)}`);
    return `{ ${entries.join(", ")} }`;
  }
  return "0";
}
function sanitizeName(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  if (!clean)
    return "imported";
  return /^[0-9]/.test(clean) ? "bp_" + clean : clean;
}
async function decodeAnyBlueprint(str) {
  const trimmed = str.trim();
  if (!trimmed.startsWith("0"))
    throw new Error("Blueprint string must start with '0'");
  const raw = await decodeBlueprint(trimmed);
  const out = [];
  function walk(node) {
    if (!node || typeof node !== "object")
      return;
    const rec = node;
    if (rec.blueprint && typeof rec.blueprint === "object") {
      const bp = rec.blueprint;
      out.push({
        label: bp.label || `Blueprint ${out.length + 1}`,
        bp: { blueprint: bp }
      });
    } else if (rec.blueprint_book && typeof rec.blueprint_book === "object") {
      const book = rec.blueprint_book;
      for (const item of book.blueprints ?? [])
        walk(item);
    }
  }
  walk(raw);
  if (!out.length)
    throw new Error("No blueprint found in string");
  return out;
}
function decompileBlueprint(bp) {
  const inner = bp.blueprint;
  const ents = inner.entities ?? [];
  const wires = inner.wires ?? [];
  const warnings = [];
  const parent = new Map;
  const pk = (e, pin) => `${e}:${pin}`;
  const find = (k) => {
    const p = parent.get(k);
    if (!p || p === k)
      return k;
    const r = find(p);
    parent.set(k, r);
    return r;
  };
  const union = (a, b) => {
    const ra = find(a), rb = find(b);
    if (ra !== rb)
      parent.set(ra, rb);
  };
  for (const [a, pa, b, pb] of wires)
    union(pk(a, pa), pk(b, pb));
  const varName = new Map;
  const counts = {};
  for (const e of ents) {
    const prefix = e.name === "constant-combinator" ? "k" : e.name === "arithmetic-combinator" ? "a" : e.name === "decider-combinator" ? "d" : e.name === "selector-combinator" ? "s" : sanitizeName(e.name).split("_").at(-1) || "e";
    counts[prefix] = (counts[prefix] ?? 0) + 1;
    varName.set(e.entity_number, `${prefix}${counts[prefix]}`);
  }
  const drivers = new Map;
  const addDriver = (root, id) => {
    let set = drivers.get(root);
    if (!set)
      drivers.set(root, set = new Set);
    set.add(id);
  };
  const consumed = new Set;
  for (const e of ents) {
    const id = e.entity_number;
    if (TWO_SIDED.has(e.name)) {
      addDriver(find(pk(id, 3)), id);
      addDriver(find(pk(id, 4)), id);
    } else if (e.name === "constant-combinator") {
      addDriver(find(pk(id, 1)), id);
      addDriver(find(pk(id, 2)), id);
    } else {
      const cb = e.control_behavior ?? {};
      if (cb.read_contents || cb.circuit_read_hand_contents || cb.read_stopped_train || cb.read_robot_stats || cb.read_working || cb.read_signal) {
        addDriver(find(pk(id, 1)), id);
        addDriver(find(pk(id, 2)), id);
      }
    }
  }
  const wiredPins = new Set;
  for (const [a, pa, b, pb] of wires) {
    wiredPins.add(pk(a, pa));
    wiredPins.add(pk(b, pb));
  }
  const extParams = [];
  const rootParam = new Map;
  const netExpr = (id, pin, excludeSelf = false) => {
    const k = pk(id, pin);
    if (!wiredPins.has(k))
      return null;
    const root = find(k);
    const ds = [...drivers.get(root) ?? []].filter((d) => !(excludeSelf && d === id));
    if (ds.length > 0) {
      for (const d of ds)
        if (d !== id)
          consumed.add(d);
      const names = ds.map((d) => varName.get(d));
      return names.length === 1 ? names[0] : `(${names.join(" + ")})`;
    }
    let p = rootParam.get(root);
    if (!p) {
      p = `in${extParams.length + 1}`;
      rootParam.set(root, p);
      extParams.push(p);
    }
    return p;
  };
  const pickNet = (id, mask) => {
    const wantR = mask ? mask.red !== false : true;
    const wantG = mask ? mask.green !== false : true;
    const r = wantR ? netExpr(id, 1) : null;
    const g = wantG ? netExpr(id, 2) : null;
    if (r && g && r !== g)
      return `(${r} + ${g})`;
    if (r)
      return r;
    if (g)
      return g;
    const p = `in_${varName.get(id)}`;
    if (!extParams.includes(p))
      extParams.push(p);
    return p;
  };
  const bodyLines = [];
  const combIds = [];
  for (const e of ents) {
    const id = e.entity_number;
    const vn = varName.get(id);
    const cb = e.control_behavior ?? {};
    const posLines = () => {
      bodyLines.push(`  ${vn}.x = ${e.position.x}`);
      bodyLines.push(`  ${vn}.y = ${e.position.y}`);
      if (e.direction && e.direction !== (TWO_SIDED.has(e.name) || e.name === "constant-combinator" ? 4 : 0)) {
        bodyLines.push(`  ${vn}.direction = ${e.direction}`);
      }
    };
    if (e.name === "constant-combinator") {
      combIds.push(id);
      const secs = cb.sections?.sections ?? [];
      const items = [];
      for (const sec of secs) {
        if (sec.active === false)
          continue;
        for (const f of sec.filters ?? []) {
          items.push(`${sigToBus(f)}: ${f.count ?? 0}`);
        }
      }
      bodyLines.push(`  let ${vn} = { ${items.join(", ")} }`);
      posLines();
      continue;
    }
    const asNum = (v, d) => typeof v === "number" ? v : d;
    const asStr = (v, d) => typeof v === "string" ? v : d;
    if (e.name === "arithmetic-combinator") {
      combIds.push(id);
      const ac = cb.arithmetic_conditions ?? {};
      const lhs = ac.first_signal ? `${pickNet(id, ac.first_signal_networks)}.${sigToBus(ac.first_signal)}` : String(asNum(ac.first_constant, 0));
      const rhs = ac.second_signal ? `${pickNet(id, ac.second_signal_networks)}.${sigToBus(ac.second_signal)}` : String(asNum(ac.second_constant, 0));
      const op = asStr(ac.operation, "+");
      const out = sigToBus(ac.output_signal);
      bodyLines.push(`  let ${vn} = { ${out}: ${lhs} ${op} ${rhs} }`);
      posLines();
      continue;
    }
    if (e.name === "decider-combinator") {
      combIds.push(id);
      const dc = cb.decider_conditions ?? {};
      const conds = dc.conditions ?? [];
      const orGroups = [];
      for (const c of conds) {
        const fs = c.first_signal;
        const fNet = pickNet(id, c.first_signal_networks);
        const cmp = COMP_MAP[asStr(c.comparator, "<")] ?? "<";
        const rhs = c.second_signal ? `${pickNet(id, c.second_signal_networks)}.${sigToBus(c.second_signal)}` : String(asNum(c.constant, 0));
        const fBus = sigToBus(fs);
        const term = fBus === "any" || fBus === "all" ? `${fBus}(${fNet} ${cmp} ${rhs})` : `${fNet}.${fBus} ${cmp} ${rhs}`;
        if (!orGroups.length || c.compare_type !== "and")
          orGroups.push([term]);
        else
          orGroups.at(-1).push(term);
      }
      const condStr = !orGroups.length ? `${pickNet(id, undefined)}.* != 0` : orGroups.length === 1 ? orGroups[0].join(" && ") : `
    ` + orGroups.map((g) => g.join(" && ")).join(`
    || `) + `
  `;
      const fmtOuts = (list) => list.map((o) => {
        const dst = sigToBus(o.signal);
        if (o.copy_count_from_input === false)
          return `${dst}: ${asNum(o.constant, 1)}`;
        const oNet = pickNet(id, o.networks);
        const srcKey = dst === "*" || conds.some((c) => sigToBus(c.first_signal) === "*") ? "*" : dst;
        return `${dst}: ${oNet}.${srcKey}`;
      }).join(", ");
      const yes = fmtOuts(dc.outputs ?? []);
      const no = dc.else_outputs?.length ? ` else { ${fmtOuts(dc.else_outputs)} }` : "";
      bodyLines.push(`  let ${vn} = if { ${condStr} } { ${yes} }${no}`);
      posLines();
      continue;
    }
    if (e.name === "selector-combinator") {
      combIds.push(id);
      const op = asStr(cb.operation, "select");
      const net = pickNet(id, undefined);
      let call = `select(${net}, desc, 0)`;
      if (op === "select") {
        const dir = cb.select_max === false ? "asc" : "desc";
        const idx = cb.index_signal ? sigToBus(cb.index_signal) : String(asNum(cb.index_constant, 0));
        call = `select(${net}, ${dir}, ${idx})`;
      } else if (op === "count") {
        call = `count(${net}, ${sigToBus(cb.count_signal)})`;
      } else if (op === "random") {
        call = `random(${net}, ${asNum(cb.random_update_interval, 60)})`;
      } else if (op === "stack-size") {
        call = `stack_size(${net})`;
      } else if (op === "rocket-capacity") {
        call = `rocket_capacity(${net})`;
      } else if (op === "quality-filter") {
        const qf = cb.quality_filter ?? {};
        const qName = typeof qf.quality === "string" ? qf.quality : qf.quality?.name ?? "normal";
        call = `quality(${net}, ${COMP_MAP[qf.comparator ?? "="] ?? "=="}, ${JSON.stringify(qName)})`;
      } else if (op === "quality-transfer") {
        const st = cb.quality_source_static;
        const src = cb.select_quality_from_signal === true ? sigToBus(cb.quality_source_signal) : JSON.stringify(typeof st === "string" ? st : st?.name ?? "normal");
        const dst = sigToBus(cb.quality_destination_signal);
        call = `quality_transfer(${net}, ${src}, ${dst})`;
      } else {
        warnings.push(`Selector operation "${op}" on #${id} approximated`);
      }
      bodyLines.push(`  let ${vn} = { ${call} }`);
      posLines();
      continue;
    }
    const rNet = netExpr(id, 1, true);
    const gNet = netExpr(id, 2, true);
    const autoWired = new Set;
    const fields = [];
    if (cb.circuit_enabled && cb.circuit_condition) {
      const cc = cb.circuit_condition;
      const w = gNet ?? rNet ?? pickNet(id, undefined);
      autoWired.add(w);
      const cmp = COMP_MAP[asStr(cc.comparator, "<")] ?? "<";
      const rhs = cc.second_signal ? `${w}.${sigToBus(cc.second_signal)}` : String(asNum(cc.constant, 0));
      fields.push(`enable: ${w}.${sigToBus(cc.first_signal)} ${cmp} ${rhs}`);
    }
    for (const [k, v] of Object.entries(cb)) {
      if (k === "circuit_enabled" || k === "circuit_condition")
        continue;
      if (v && typeof v === "object" && "name" in v) {
        const w = rNet ?? gNet;
        if (w) {
          autoWired.add(w);
          fields.push(`${k}: ${w}.${sigToBus(v)}`);
          continue;
        }
      }
      fields.push(`${k}: ${fmtVal(v)}`);
    }
    for (const [k, v] of Object.entries(e)) {
      if (ENTITY_PROPS2.has(k))
        fields.push(`${k}: ${fmtVal(v)}`);
    }
    fields.push(`x: ${e.position.x}`, `y: ${e.position.y}`);
    if (e.direction)
      fields.push(`direction: ${e.direction}`);
    const pins = [];
    if (rNet && !autoWired.has(rNet))
      pins.push(`R: ${rNet}`);
    if (gNet && !autoWired.has(gNet) && gNet !== rNet)
      pins.push(`G: ${gNet}`);
    const pinStr = pins.length ? `(${pins.join(", ")})` : "";
    const fieldStr = fields.length ? ` { ${fields.join(", ")} }` : pins.length ? "" : " {}";
    bodyLines.push(`  let ${vn} = ${e.name}${pinStr}${fieldStr}`);
  }
  const sinks = combIds.filter((id) => !consumed.has(id)).map((id) => varName.get(id));
  if (sinks.length)
    bodyLines.push(`  return ${sinks.join(" + ")}`);
  const fnName = sanitizeName(inner.label ?? "imported");
  const header = `fn ${fnName}(${extParams.join(", ")}) (`;
  const warnLines = warnings.map((w) => `// Warning: ${w}`);
  const source = [...warnLines, header, ...bodyLines, ")"].join(`
`);
  return {
    label: inner.label || "Imported blueprint",
    source,
    warnings,
    entityCount: ents.length
  };
}

// src/components/ImportModal.vue
var t06 = _template6("<option> ");
var t111 = _template6('<div class="flex items-center justify-end gap-2 text-xs"><select class="rounded bg-[#121316] border border-[#32353d] px-2 py-1 text-xs"></select>');
var t29 = _template6('<p class="text-xs text-[#ff8b85] bg-[#2c1718] border border-[#5c2828] rounded px-3 py-2 font-mono"> ');
var t35 = _template6("<span class=text-[#f5b83d]> ");
var t44 = _template6('<div class="grid gap-1.5"><div class="flex items-center justify-between text-[11px] text-[#9aa3b2]"><span> </span></div><pre class="max-h-56 overflow-auto rounded bg-[#121316] border border-[#2c2f37] p-2.5 text-[11px] font-mono text-[#cfd6e0] leading-5"> ');
var t54 = _template6('<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"><div class="w-full max-w-2xl rounded-lg bg-[#1e2025] border border-[#3a3d46] shadow-2xl grid gap-3 p-4 text-[#e4e7ec]"><div class="flex items-center justify-between"><h2 class="font-semibold text-sm tracking-wide"> Import Factorio 2.0 / 2.1 Blueprint </h2><button class="text-[#9aa3b2] hover:text-white px-2 py-0.5 text-sm cursor-pointer"> ✕ </button></div><textarea rows=4 spellcheck=false placeholder="Paste a 0eN... blueprint or blueprint book string here" class="w-full rounded bg-[#121316] border border-[#32353d] p-2.5 text-xs font-mono text-[#e2e6ec] focus:outline-none focus:border-[#f5b83d] resize-y"></textarea><!><!><!><div class="flex justify-end gap-2 pt-1"><button class="px-3 py-1.5 rounded text-xs bg-[#2a2d35] hover:bg-[#353944] text-[#d0d5dd] cursor-pointer"> Cancel </button><button class="px-3.5 py-1.5 rounded text-xs font-semibold bg-[#f5b83d] hover:bg-[#f7c55e] text-[#141518] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"> Decompile into editor ', 1);
var __visleChild6 = /* @__PURE__ */ _defineVaporComponent6({
  __name: "ImportModal",
  props: {
    open: { type: Boolean }
  },
  emits: ["close", "imported"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const raw = ref4("");
    const items = ref4([]);
    const selectedIdx = ref4(0);
    const parseError = ref4("");
    let seq = 0;
    watch3(raw, async (val) => {
      const id = ++seq;
      parseError.value = "";
      items.value = [];
      selectedIdx.value = 0;
      if (!val.trim())
        return;
      try {
        const decoded = await decodeAnyBlueprint(val);
        if (id === seq)
          items.value = decoded;
      } catch (e) {
        if (id === seq)
          parseError.value = e instanceof Error ? e.message : String(e);
      }
    });
    const preview = computed6(() => {
      const item = items.value[selectedIdx.value];
      if (!item)
        return null;
      return decompileBlueprint(item.bp);
    });
    function confirm() {
      if (!preview.value)
        return;
      emit("imported", preview.value.source);
      raw.value = "";
      emit("close");
    }
    const n0 = _createIf5(() => __props.open, () => {
      const n29 = t54();
      const n26 = _child5(n29);
      let p0 = _child5(n26);
      const n2 = _next4(_child5(p0));
      const n3 = _next4(p0);
      const n25 = _next4(n3);
      const n27 = _next4(n25);
      const n28 = _next4(n27);
      const n23 = _child5(_next4(n28));
      const n24 = _next4(n23);
      _on4(n2, "click", () => emit("close"));
      _setInsertionState5(n26, n25);
      const n4 = _createIf5(() => items.value.length > 1, () => {
        const n10 = t111();
        const n9 = _child5(n10);
        _setInsertionState5(n9);
        const n6 = _createFor4(() => items.value, (_for_item0, _for_key0) => {
          const n8 = t06();
          const x8 = _txt5(n8);
          _renderEffect5(() => {
            const _idx = _for_key0.value;
            _setValue3(n8, _idx);
            _setText5(x8, _toDisplayString5(_idx + 1) + ". " + _toDisplayString5(_for_item0.value.label));
          });
          return n8;
        }, (it, idx) => idx, 9);
        _applySelectModel(n9, () => selectedIdx.value, (_value) => selectedIdx.value = _value, { number: true });
        return n10;
      });
      _setInsertionState5(n26, n27);
      const n11 = _createIf5(() => parseError.value, () => {
        const n13 = t29();
        const x13 = _txt5(n13);
        _renderEffect5(() => _setText5(x13, _toDisplayString5(parseError.value)));
        return n13;
      });
      _setInsertionState5(n26, n28);
      const n14 = _createIf5(() => preview.value, () => {
        const n22 = t44();
        const n20 = _child5(n22);
        const n16 = _child5(n20);
        const n21 = _next4(n20);
        const x16 = _txt5(n16);
        _renderEffect5(() => {
          const _preview = preview.value;
          _setText5(x16, _toDisplayString5(_preview.label) + " · " + _toDisplayString5(_preview.entityCount) + " entities");
        });
        _setInsertionState5(n20, 1);
        const n17 = _createIf5(() => preview.value.warnings.length, () => {
          const n19 = t35();
          const x19 = _txt5(n19);
          _renderEffect5(() => _setText5(x19, _toDisplayString5(preview.value.warnings.length) + " warning(s) "));
          return n19;
        });
        const x21 = _txt5(n21);
        _renderEffect5(() => _setText5(x21, _toDisplayString5(preview.value.source)));
        return n22;
      });
      _on4(n23, "click", () => emit("close"));
      _on4(n24, "click", confirm);
      _on4(n29, "click", _withModifiers4(() => emit("close"), ["self"]));
      _renderEffect5(() => _setProp4(n24, "disabled", !preview.value));
      _applyTextModel3(n3, () => raw.value, (_value) => raw.value = _value);
      return n29;
    });
    return n0;
  }
});
var ImportModal_default = __visleChild6;

// index.vue
import { createVaporApp as __visleCreateApp } from "vue";
var t07 = _template7("<option> ");
var t113 = _template7('<button class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#3a1a1c] border border-[#7a3034] text-[#ff9b96] font-mono text-[11px] truncate max-w-[260px] cursor-pointer"> </button>');
var t210 = _template7('<span class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1b2b20] border border-[#2f573b] text-[#98e6ad] font-mono text-[11px]"> ');
var t36 = _template7('<button class="shrink-0 text-left px-3 py-1.5 bg-[#2d1517] hover:bg-[#3a1b1e] border-t border-[#6e2a2e] text-[11px] font-mono text-[#ffb4b0] truncate cursor-pointer"> </button>');
var t45 = _template7("<button> </button>");
var t55 = _template7('<div class="h-full flex items-center justify-center text-xs text-[#7c8492]"> Click any combinator or entity on the canvas to inspect it. ', 2);
var t64 = _template7('<div class="h-full overflow-auto p-2.5 grid gap-2 text-xs"><div class="grid gap-1"><div class="flex items-center justify-between text-[11px] text-[#9aa3b2]"><span>Blueprint string</span><button class="px-2 py-0.5 rounded bg-[#262932] hover:bg-[#323642] text-[#d0d5dd] cursor-pointer"> </button></div><textarea readonly rows=3 class="w-full rounded bg-[#121316] border border-[#2d3038] p-2 font-mono text-[11px] text-[#cfd6e0] resize-none"></textarea></div><div class="grid gap-1"><span class="text-[11px] text-[#9aa3b2]">Blueprint JSON</span><pre class="rounded bg-[#121316] border border-[#2d3038] p-2 font-mono text-[10px] text-[#b8c0cc] overflow-auto max-h-40"> ');
var t74 = _template7('<div class="h-[260px] min-h-0 overflow-hidden">');
var t84 = _template7('<div class="h-dvh flex flex-col bg-[#1a1b1e] text-[#e4e7ec] overflow-hidden font-sans"><!-- Top bar --><header class="h-11 shrink-0 flex items-center gap-2 px-3 bg-[#141518] border-b border-[#2a2d35] text-xs"><div class="flex items-center gap-1.5 shrink-0"><span class="font-bold text-sm tracking-tight text-[#ffe6c0]">Bus</span><span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#2a2418] border border-[#5c4822] text-[#f5b83d]">2.1</div><select class="rounded bg-[#1e2026] border border-[#32353f] px-2 py-1 text-xs text-[#e2e6ec] max-w-[200px] focus:outline-none focus:border-[#f5b83d]"></select><!><div class="ml-auto flex items-center gap-1.5 shrink-0"><button class="px-2.5 py-1 rounded bg-[#23262e] hover:bg-[#2f333e] border border-[#363a46] text-[#d6dbe3] cursor-pointer"> Import </button><button class="px-2.5 py-1 rounded bg-[#f5b83d] hover:bg-[#f7c55e] text-[#141518] font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"> </button><button class="hidden md:inline-block px-2 py-1 rounded bg-[#23262e] hover:bg-[#2f333e] border border-[#363a46] text-[#d6dbe3] cursor-pointer"> </button><a href=./SPEC.html class="hidden md:inline-block px-2 py-1 rounded text-[#9aa3b2] hover:text-white no-underline"> Spec </a></header><!-- Main split workbench --><main class="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden"><!-- Left: CodeMirror editor + error strip --><section class="flex flex-col min-h-[36vh] lg:min-h-0 border-b lg:border-b-0 border-[#2a2d35] shrink-0"><div class="flex-1 min-h-0"></div></section><!-- Drag divider --><div class="hidden lg:block w-1.5 shrink-0 bg-[#1f2127] hover:bg-[#f5b83d]/70 cursor-col-resize transition-colors" title="Drag to resize"></div><!-- Right: Blueprint canvas + collapsible bottom dock --><section class="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden"><div class="flex-1 min-h-[200px] relative"></div><!-- Bottom dock --><div class="shrink-0 flex flex-col border-t border-[#31343d] bg-[#1b1d22]"><div class="h-8 flex items-center gap-1 px-2 bg-[#16171b] border-b border-[#292c34] text-[11px]"><!><button class="ml-auto px-2 py-0.5 text-[#8b93a1] hover:text-white cursor-pointer"> </button></div>', 1);
var __vislePage = /* @__PURE__ */ _defineVaporComponent7({
  __name: "index",
  setup(__props) {
    const __visleCache = readPreloadCache();
    const __visleSsgManifest = readSsgManifest();
    const factorio = setupClient?.({ exportName: "factorio", meta: null, mountBase: __visleMountBase, static: true, cache: __visleCache, ssgManifest: __visleSsgManifest, ws: undefined });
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
      const t0 = performance.now();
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
        return {
          error: "",
          data: {
            svg: rendered.svg,
            width: rendered.width,
            height: rendered.height,
            boxes: rendered.boxes,
            code,
            json: JSON.stringify(bp, null, 2),
            compiled: c,
            bp,
            icons: collectIconDataUrls(sigs, assetUrl),
            ms: Math.max(1, Math.round(performance.now() - t0))
          }
        };
      } catch (e) {
        return { error: e instanceof Error ? e.message : String(e), data: null };
      }
    }
    function encodeHash(str) {
      const bytes = new TextEncoder().encode(str);
      let bin = "";
      for (const b of bytes)
        bin += String.fromCharCode(b);
      return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
    }
    function decodeHash(hash) {
      if (!hash.startsWith("#code="))
        return null;
      try {
        const b64 = hash.slice(6).replaceAll("-", "+").replaceAll("_", "/");
        const bin = atob(b64);
        const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
        return new TextDecoder().decode(bytes);
      } catch {
        return null;
      }
    }
    const source = ref5(examples[0].source);
    const selectedExample = ref5(0);
    const altMode = ref5(true);
    const compiling = ref5(false);
    const error = ref5("");
    const data = shallowRef2(null);
    const extraIcons = ref5({});
    const icons = computed7(() => ({
      ...data.value?.icons ?? {},
      ...extraIcons.value
    }));
    const editorRef = ref5(null);
    const splitHost = ref5(null);
    const leftPct = ref5(44);
    const isDesktop = ref5(true);
    const dockTab = ref5("sim");
    const dockOpen = ref5(true);
    const importOpen = ref5(false);
    const copiedBp = ref5(false);
    const shared = ref5(false);
    const exportCopied = ref5(false);
    const selectedId = ref5(null);
    const hoveredId = ref5(null);
    const cursorLine = ref5(null);
    const selectedNode = computed7(() => data.value?.compiled.nodes.find((n) => n.id === selectedId.value) ?? null);
    const activeLine = computed7(() => {
      const id = hoveredId.value ?? selectedId.value;
      if (!id)
        return null;
      return data.value?.compiled.nodes.find((n) => n.id === id)?.line ?? null;
    });
    const errorLoc = computed7(() => {
      const m = error.value.match(/(?:line\s+)?(\d+):(\d+)/i);
      return m ? { line: Number(m[1]), col: Number(m[2]) } : null;
    });
    const simState = shallowRef2(null);
    const running = ref5(false);
    const tps = ref5(5);
    const inputValues = ref5({});
    const overrides = ref5({});
    const watchedIds = ref5([]);
    let simTimer = null;
    function stopSim() {
      running.value = false;
      if (simTimer !== null) {
        clearInterval(simTimer);
        simTimer = null;
      }
    }
    function resetSim() {
      stopSim();
      simState.value = data.value ? createSim(data.value.bp, data.value.compiled) : null;
    }
    function step(n) {
      if (!data.value)
        return;
      let st = simState.value ?? createSim(data.value.bp, data.value.compiled);
      for (let i = 0;i < n; i++) {
        st = stepSim(st, data.value.bp, data.value.compiled, inputValues.value, overrides.value);
      }
      simState.value = st;
    }
    function startSimTimer() {
      if (simTimer !== null)
        clearInterval(simTimer);
      simTimer = setInterval(() => step(1), Math.max(16, Math.round(1000 / tps.value)));
    }
    function toggleRun() {
      if (running.value)
        stopSim();
      else {
        running.value = true;
        startSimTimer();
      }
    }
    watch4(tps, () => {
      if (running.value)
        startSimTimer();
    });
    function setInput(wire, sigKey, value) {
      const cur = { ...inputValues.value[wire] ?? {} };
      cur[sigKey] = value | 0;
      inputValues.value = { ...inputValues.value, [wire]: cur };
    }
    function pulseInput(wire, sigKey) {
      const prev = inputValues.value[wire]?.[sigKey] ?? 0;
      setInput(wire, sigKey, 1);
      step(1);
      setInput(wire, sigKey, prev);
    }
    function setOverride(nodeId, val) {
      const next = { ...overrides.value };
      if (val === undefined)
        delete next[nodeId];
      else
        next[nodeId] = val;
      overrides.value = next;
      if (!running.value && data.value)
        step(1);
    }
    function togglePin(nodeId) {
      if (watchedIds.value.includes(nodeId)) {
        watchedIds.value = watchedIds.value.filter((id) => id !== nodeId);
      } else {
        watchedIds.value = [...watchedIds.value, nodeId];
      }
    }
    async function ensureIcon(key) {
      if (icons.value[key])
        return;
      const f = ICON_MANIFEST[key];
      if (!f)
        return;
      const url = await loadAsset("icons/" + f);
      if (url)
        extraIcons.value = { ...extraIcons.value, [key]: url };
    }
    function selectNode(id) {
      selectedId.value = id;
      if (id !== null) {
        dockTab.value = "inspector";
        dockOpen.value = true;
      }
    }
    let runSeq = 0;
    let debounceTimer = null;
    async function run(resetOnChange = true) {
      const id = ++runSeq;
      compiling.value = true;
      const out = await compileBus(source.value, altMode.value);
      if (id !== runSeq)
        return;
      compiling.value = false;
      error.value = out.error;
      if (out.data) {
        const validIds = new Set(out.data.compiled.nodes.map((n) => n.id));
        data.value = out.data;
        if (selectedId.value !== null && !validIds.has(selectedId.value))
          selectedId.value = null;
        watchedIds.value = watchedIds.value.filter((wid) => validIds.has(wid));
        const pruned = {};
        for (const [k, v] of Object.entries(overrides.value)) {
          if (validIds.has(Number(k)))
            pruned[Number(k)] = v;
        }
        overrides.value = pruned;
        if (resetOnChange || !simState.value)
          resetSim();
      }
    }
    watch4(source, () => {
      if (debounceTimer)
        clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => void run(true), 180);
    });
    watch4(altMode, () => void run(false));
    function loadExample(idx) {
      selectedExample.value = idx;
      inputValues.value = {};
      overrides.value = {};
      watchedIds.value = [];
      selectedId.value = null;
      source.value = examples[idx].source;
    }
    function onImported(src) {
      inputValues.value = {};
      overrides.value = {};
      watchedIds.value = [];
      selectedId.value = null;
      source.value = src;
      run(true);
    }
    async function copyBlueprint() {
      if (!data.value?.code)
        return;
      await navigator.clipboard.writeText(data.value.code);
      copiedBp.value = true;
      setTimeout(() => copiedBp.value = false, 1400);
    }
    async function copyShare() {
      const hash = "#code=" + encodeHash(source.value);
      history.replaceState(null, "", hash);
      await navigator.clipboard.writeText(location.href);
      shared.value = true;
      setTimeout(() => shared.value = false, 1400);
    }
    async function copyText(txt) {
      await navigator.clipboard.writeText(txt);
      exportCopied.value = true;
      setTimeout(() => exportCopied.value = false, 1200);
    }
    function jumpToError() {
      if (errorLoc.value)
        editorRef.value?.jumpTo(errorLoc.value.line, errorLoc.value.col);
    }
    function startSplitDrag(e) {
      const host = splitHost.value;
      if (!host || !isDesktop.value)
        return;
      const target = e.currentTarget;
      target.setPointerCapture(e.pointerId);
      const move = (ev) => {
        const r = host.getBoundingClientRect();
        const pct = (ev.clientX - r.left) / r.width * 100;
        leftPct.value = Math.min(72, Math.max(22, pct));
      };
      const up = () => {
        target.removeEventListener("pointermove", move);
        target.removeEventListener("pointerup", up);
      };
      target.addEventListener("pointermove", move);
      target.addEventListener("pointerup", up);
    }
    let mq = null;
    const syncMq = () => {
      if (mq)
        isDesktop.value = mq.matches;
    };
    onMounted3(() => {
      mq = window.matchMedia("(min-width: 1024px)");
      syncMq();
      mq.addEventListener("change", syncMq);
      const fromHash = decodeHash(location.hash);
      if (fromHash)
        source.value = fromHash;
      run(true);
    });
    onUnmounted2(() => {
      stopSim();
      if (debounceTimer)
        clearTimeout(debounceTimer);
      mq?.removeEventListener("change", syncMq);
    });
    const n47 = t84();
    const n13 = _next5(_child6(n47));
    const n3 = _next5(_child6(n13));
    const n12 = _next5(n3);
    const n9 = _child6(_next5(n12));
    const n10 = _next5(n9);
    const n11 = _next5(n10);
    const n45 = _nthChild3(n47, 3);
    const n19 = _next5(_child6(n45));
    const n15 = _child6(n19);
    const n20 = _nthChild3(n45, 3);
    let p0 = _nthChild3(n45, 5);
    const n22 = _child6(p0);
    const n44 = _nthChild3(p0, 2);
    const n28 = _child6(n44);
    const n27 = _child6(n28);
    const n26 = _next5(n27);
    _setInsertionState6(n3);
    const n0 = _createFor5(() => _unref2(examples), (_for_item0, _for_key0) => {
      const n2 = t07();
      const x2 = _txt6(n2);
      _renderEffect6(() => {
        const _ex = _for_item0.value;
        _setValue4(n2, _for_key0.value);
        _setText6(x2, _toDisplayString6(_ex.name) + " (" + _toDisplayString6(_ex.count) + ") ");
      });
      return n2;
    }, (ex, idx) => ex.name, 9);
    _on5(n3, "change", ($event) => loadExample(Number($event.target.value)));
    _renderEffect6(() => _setValue4(n3, selectedExample.value));
    _setInsertionState6(n13, n12);
    const n4 = _createIf6(() => error.value, () => {
      const n6 = t113();
      const x6 = _txt6(n6);
      _on5(n6, "click", jumpToError);
      _renderEffect6(() => {
        const _errorLoc = errorLoc.value;
        _setProp5(n6, "title", error.value);
        _setText6(x6, " ● Error" + _toDisplayString6(_errorLoc ? ` ${_errorLoc.line}:${_errorLoc.col}` : ""));
      });
      return n6;
    }, () => _createIf6(() => data.value, () => {
      const n8 = t210();
      const x8 = _txt6(n8);
      _renderEffect6(() => {
        const _data = data.value;
        _setText6(x8, " ● " + _toDisplayString6(_data.compiled.nodes.length) + " node · " + _toDisplayString6(_data.bp.blueprint.wires.length) + " wire · " + _toDisplayString6(_data.ms) + " ms ");
      });
      return n8;
    }), 269);
    _on5(n9, "click", () => importOpen.value = true);
    const x10 = _txt6(n10);
    _on5(n10, "click", copyBlueprint);
    const x11 = _txt6(n11);
    _on5(n11, "click", copyShare);
    _renderEffect6(() => {
      _setProp5(n10, "disabled", !data.value?.code);
      _setText6(x10, _toDisplayString6(copiedBp.value ? "Copied!" : "Copy Blueprint"));
      _setText6(x11, _toDisplayString6(shared.value ? "Link copied" : "Share"));
      _setStyle2(n19, isDesktop.value ? { width: `${leftPct.value}%` } : {});
    });
    _setInsertionState6(n15);
    const _on_compile = () => void run(true);
    const _on_cursor_line = ($event) => cursorLine.value = $event;
    const _on_update_modelValue = (_value) => source.value = _value;
    const n14 = _createComponent3(BusEditor_default, {
      modelValue: () => source.value,
      "onUpdate:modelValue": () => _on_update_modelValue,
      error: () => error.value,
      "active-line": () => activeLine.value,
      onCompile: () => _on_compile,
      onCursorLine: () => _on_cursor_line
    });
    _setStaticTemplateRef3(n14, editorRef, null, "editorRef");
    _setInsertionState6(n19, 1);
    const n16 = _createIf6(() => error.value, () => {
      const n18 = t36();
      const x18 = _txt6(n18);
      _on5(n18, "click", jumpToError);
      _renderEffect6(() => _setText6(x18, " ✕ " + _toDisplayString6(error.value)));
      return n18;
    });
    _on5(n20, "pointerdown", startSplitDrag);
    _setInsertionState6(n22);
    const _on_hover = ($event) => hoveredId.value = $event;
    const _on_update_alt_mode = ($event) => altMode.value = $event;
    const n21 = _createComponent3(BlueprintCanvas_default, {
      svg: () => data.value?.svg ?? "",
      width: () => data.value?.width ?? 0,
      height: () => data.value?.height ?? 0,
      boxes: () => data.value?.boxes ?? [],
      "selected-id": () => selectedId.value,
      "hovered-id": () => hoveredId.value,
      "linked-line": () => cursorLine.value,
      nodes: () => data.value?.compiled.nodes ?? [],
      "alt-mode": () => altMode.value,
      loading: () => compiling.value,
      onSelect: () => selectNode,
      onHover: () => _on_hover,
      "onUpdate:altMode": () => _on_update_alt_mode
    });
    _setInsertionState6(n28, n27);
    const n23 = _createFor5(() => [
      { id: "sim", label: "Simulator" },
      { id: "inspector", label: "Inspector" },
      { id: "export", label: "Export / JSON" }
    ], (_for_item0) => {
      const n25 = t45();
      const x25 = _txt6(n25);
      _on5(n25, "click", () => {
        dockTab.value = _for_item0.value.id;
        dockOpen.value = true;
      });
      _renderEffect6(() => {
        const _tab = _for_item0.value;
        _setClass5(n25, [
          "px-2.5 py-1 rounded-t cursor-pointer font-medium transition-colors",
          dockTab.value === _tab.id && dockOpen.value ? "bg-[#23252c] text-[#ffe6c0] border-b-2 border-[#f5b83d]" : "text-[#8b93a1] hover:text-[#d0d5dd]"
        ]);
        _setText6(x25, _toDisplayString6(_tab.label));
      });
      return n25;
    }, (tab) => tab.id, 12);
    const x26 = _txt6(n26);
    _on5(n26, "click", () => dockOpen.value = !dockOpen.value);
    _renderEffect6(() => {
      const _dockOpen = dockOpen.value;
      _setProp5(n26, "title", _dockOpen ? "Collapse panel" : "Expand panel");
      _setText6(x26, _toDisplayString6(_dockOpen ? "▾" : "▴"));
    });
    _setInsertionState6(n44, 1);
    const n29 = _createIf6(() => dockOpen.value, () => {
      const n43 = t74();
      _setInsertionState6(n43);
      const n31 = _createIf6(() => dockTab.value === "sim" && data.value, () => {
        const _on_update_tps = ($event) => tps.value = $event;
        const n33 = _createComponent3(SimPanel_default, {
          compiled: () => data.value.compiled,
          "sim-state": () => simState.value,
          running: () => running.value,
          tps: () => tps.value,
          "input-values": () => inputValues.value,
          overrides: () => overrides.value,
          "watched-ids": () => watchedIds.value,
          icons: () => icons.value,
          onReset: () => resetSim,
          onStep: () => step,
          onToggleRun: () => toggleRun,
          "onUpdate:tps": () => _on_update_tps,
          onSetInput: () => setInput,
          onPulseInput: () => pulseInput,
          onSetOverride: () => setOverride,
          onInspect: () => selectNode,
          onUnpin: () => togglePin,
          onEnsureIcon: () => ensureIcon
        });
        return n33;
      }, () => _createIf6(() => dockTab.value === "inspector" && selectedNode.value, () => {
        const _on_update_override = ($event) => setOverride(selectedNode.value.id, $event);
        const _on_toggle_pin = () => togglePin(selectedNode.value.id);
        const n35 = _createComponent3(CombinatorInspector_default, {
          node: () => selectedNode.value,
          "sim-state": () => simState.value,
          icons: () => icons.value,
          override: () => overrides.value[selectedNode.value.id],
          pinned: () => watchedIds.value.includes(selectedNode.value.id),
          "onUpdate:override": () => _on_update_override,
          onTogglePin: () => _on_toggle_pin,
          onEnsureIcon: () => ensureIcon
        });
        return n35;
      }, () => _createIf6(() => dockTab.value === "inspector", () => {
        const n37 = t55();
        return n37;
      }, () => _createIf6(() => dockTab.value === "export" && data.value, () => {
        const n42 = t64();
        let p0 = _child6(n42);
        let p1 = _child6(p0);
        const n39 = _next5(_child6(p1));
        const n40 = _next5(p1);
        const n41 = _next5(_child6(p0 = _next5(p0)));
        const x39 = _txt6(n39);
        _on5(n39, "click", () => copyText(data.value.code));
        const x41 = _txt6(n41);
        _renderEffect6(() => {
          const _data = data.value;
          _setText6(x39, _toDisplayString6(exportCopied.value ? "Copied" : "Copy"));
          _setValue4(n40, _data.code);
          _setText6(x41, _toDisplayString6(_data.json));
        });
        return n42;
      }), 1549), 1293), 1037);
      return n43;
    });
    _setStaticTemplateRef3(n45, splitHost, null, "splitHost");
    _setInsertionState6(n47, 4);
    const _on_close = () => importOpen.value = false;
    const n46 = _createComponent3(ImportModal_default, {
      open: () => importOpen.value,
      onClose: () => _on_close,
      onImported: () => onImported
    });
    return n47;
  }
});
var __visleMountBase = import.meta.url.replace(/\/_\/page\.js(?:\?.*)?$/, "");
var __vislePropsEl = document.getElementById("visle-page-props");
var __visleProps = __vislePropsEl?.textContent ? JSON.parse(__vislePropsEl.textContent) : undefined;
__visleCreateApp(__vislePage, __visleProps).mount("#app");
triggerHighlight();
