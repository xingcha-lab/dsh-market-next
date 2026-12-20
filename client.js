window.__ModuleLoader__.load({
  id: "dsh-market-next",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    "use strict";
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __esm = (fn, res) => function __init() {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    };
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // src/shared/share-card-tokens.ts
    var SANS, MONO, COLORS, MARGIN, CARD;
    var init_share_card_tokens = __esm({
      "src/shared/share-card-tokens.ts"() {
        "use strict";
        SANS = '"Segoe UI", "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif';
        MONO = '"Cascadia Mono", "SF Mono", "Roboto Mono", Menlo, Consolas, monospace';
        COLORS = {
          bg: "#F1EADC",
          card: "#FBF6EA",
          ink: "#14110F",
          muted: "#6B6257",
          mutedOnDark: "#A79D8E",
          dim: "#9A9082",
          accent: "#E8431E",
          blue: "#2440C8",
          yellow: "#F2C94C",
          ok: "#0F6B4F",
          line: "rgba(20,17,15,.18)",
          qrTile: "#FBF6EA",
          qrInk: "#14110F"
        };
        MARGIN = 84;
        CARD = {
          width: 1080,
          height: 1440,
          margin: MARGIN,
          frame: 14,
          mast: { top: 78, height: 62, padX: 24 },
          color: COLORS,
          font: {
            mastBrand: { size: 20, weight: 700, family: MONO, lineHeight: 24, letterSpacing: 2 },
            mastPage: { size: 20, weight: 700, family: MONO, lineHeight: 24, letterSpacing: 1.2 },
            eyebrow: { size: 19, weight: 700, family: MONO, lineHeight: 24, letterSpacing: 1.2 },
            chip: { size: 19, weight: 700, family: MONO, lineHeight: 38, letterSpacing: 1.2 },
            kicker: { size: 23, weight: 700, family: MONO, lineHeight: 23, letterSpacing: 0.46 },
            kickerEdit: { size: 18, weight: 700, family: MONO, lineHeight: 18, letterSpacing: 2.16 },
            manifesto: { size: 78, weight: 900, family: SANS, lineHeight: 95, letterSpacing: -1.17 },
            coverNote: { size: 22, weight: 600, family: MONO, lineHeight: 22, letterSpacing: 0.44 },
            abilityHead: { size: 20, weight: 700, family: MONO, lineHeight: 20, letterSpacing: 2.8 },
            abilityCount: { size: 19, weight: 600, family: MONO, lineHeight: 19, letterSpacing: 0.38 },
            abilityNum: { size: 17, weight: 700, family: MONO, lineHeight: 17, letterSpacing: 0.34 },
            abilityLabel: { size: 24, weight: 800, family: SANS, lineHeight: 26, letterSpacing: -0.24 },
            chapter: { size: 20, weight: 700, family: MONO, lineHeight: 20, letterSpacing: 2.8 },
            footMeta: { size: 20, weight: 600, family: MONO, lineHeight: 26 },
            footLink: { size: 54, weight: 700, family: MONO, lineHeight: 59 },
            footBrand: { size: 18, weight: 600, family: MONO, lineHeight: 23, letterSpacing: 0.4 },
            headerTitle: { size: 58, weight: 900, family: SANS, lineHeight: 65 },
            headerRange: { size: 28, weight: 700, family: MONO, lineHeight: 34 },
            more: { size: 17, weight: 600, family: MONO, lineHeight: 22 },
            rowNum: { size: 26, weight: 700, family: MONO, lineHeight: 30 },
            name: { size: 28, weight: 700, family: MONO, lineHeight: 35 },
            version: { size: 18, weight: 600, family: MONO, lineHeight: 22 },
            desc: { size: 22, weight: 500, family: SANS, lineHeight: 32 },
            meta: { size: 18, weight: 700, family: MONO, lineHeight: 22 },
            section: { size: 76, weight: 900, family: SANS, lineHeight: 85 },
            stepNum: { size: 68, weight: 900, family: SANS, lineHeight: 68 },
            step: { size: 32, weight: 800, family: SANS, lineHeight: 40 },
            stepSub: { size: 21, weight: 500, family: SANS, lineHeight: 30 },
            qrKicker: { size: 20, weight: 700, family: MONO, lineHeight: 26, letterSpacing: 1.6 },
            link: { size: 42, weight: 700, family: MONO, lineHeight: 46 },
            note: { size: 20, weight: 500, family: SANS, lineHeight: 30 },
            sticker: { size: 20, weight: 800, family: SANS, lineHeight: 24 },
            foot: { size: 18, weight: 600, family: MONO, lineHeight: 23, letterSpacing: 1.8 },
            footLinkSmall: { size: 21, weight: 700, family: MONO, lineHeight: 25 }
          },
          cover: {
            chipTop: 176,
            chipHeight: 38,
            chipPadX: 16,
            chipGap: 10,
            kickerTop: 238,
            kickerBarWidth: 38,
            kickerBarHeight: 8,
            kickerGap: 12,
            kickerLabelMaxChars: 18,
            manifestoTop: 284,
            manifestoWidth: 912,
            manifestoMaxSize: 78,
            manifestoMinSize: 56,
            manifestoMaxLines: 3,
            manifestoLineHeight: 1.22,
            manifestoLetterSpacing: -0.015,
            manifestoHighlightPadX: 10,
            manifestoHighlightPadY: 2,
            noteTop: 606,
            noteBarWidth: 28,
            noteBarHeight: 2,
            noteGap: 12,
            noteMaxChars: 40,
            abilityTop: 676,
            abilityHeight: 348,
            abilityBorder: 3,
            abilityRadius: 16,
            abilityShadow: 10,
            abilityPadX: 26,
            abilityPadY: 22,
            abilityHeadTop: 701,
            abilityGridTop: 735,
            abilityGridHeight: 264,
            abilityCols: 3,
            abilityColGap: 14,
            abilityRowGap: 12,
            abilityRowHeight: 78,
            abilityCellBorder: 2.5,
            abilityCellRadius: 12,
            abilityCellShadow: 4,
            abilityCellPadX: 14,
            abilityCellGap: 10,
            abilityMaxChars: 10,
            footTop: 1098,
            footHeight: 260,
            footPadX: 30,
            footMetaTop: 1122,
            footLinkTop: 1182,
            footBrandTop: 1308,
            footLinkMaxWidth: 600,
            footLinkMaxChars: 24,
            qr: { left: 770, top: 1130, tile: 196, code: 170, radius: 14 }
          },
          list: {
            chipTop: 170,
            chipHeight: 38,
            headerTitleTop: 220,
            headerRuleTop: 306,
            rangeTop: 248,
            moreTop: 282,
            listTop: 338,
            listBottom: 1312,
            rows: 4,
            rowGap: 18,
            rowHeight: 230,
            rowRadius: 16,
            rowBorder: 3,
            rowShadow: 7,
            rowPadX: 26,
            rowNumSize: 64,
            rowNumRadius: 12,
            rowNumGap: 22,
            nameMaxWidth: 600,
            nameMaxChars: 34,
            descTop: 44,
            descMaxWidth: 760,
            descMaxChars: 34,
            metaTop: 90,
            pillHeight: 36,
            pillPadX: 13,
            pillGap: 10,
            metaIcon: 17,
            metaIconGap: 7,
            versionPadX: 12,
            versionHeight: 34,
            statusDot: 9,
            statusDotGap: 7,
            statusGap: 10,
            footTop: 1332,
            footMaxWidth: 920
          },
          usage: {
            chipTop: 168,
            chipHeight: 38,
            titleTop: 220,
            titleMaxWidth: 920,
            titleMaxChars: 16,
            stepsTop: 336,
            stepGap: 16,
            stepHeight: 176,
            stepPadX: 26,
            stepNumWidth: 104,
            stepNumX: 113,
            stepTextX: 243,
            stepMaxWidth: 724,
            qrBandTop: 938,
            qrBandHeight: 342,
            qrBandPadX: 32,
            qrBandPadY: 28,
            qrFrame: { left: 119, top: 970, tile: 278, radius: 16, border: 3 },
            qr: { left: 138, top: 989, tile: 240, code: 240, radius: 8 },
            textLeft: 431,
            textLeftNoQr: 119,
            textMaxWidth: 530,
            textMaxWidthNoQr: 800,
            kickerTop: 1012,
            linkTop: 1046,
            linkMaxWidth: 530,
            linkMaxChars: 20,
            noteTop: 1102,
            noteMaxWidth: 530,
            noteMaxChars: 32,
            stickerTop: 1150,
            stickerHeight: 40,
            stickerPadX: 18,
            stickerTilt: -2,
            footTop: 1332
          }
        };
      }
    });

    // src/shared/qrcode.ts
    function encodeQr(text) {
      const bytes = new TextEncoder().encode(text);
      const version = versionFor(bytes.length);
      const codewords = buildCodewords(bytes, version);
      const size = version * 4 + 17;
      const modules = blankMatrix(size);
      const reserved = blankMatrix(size);
      drawFunctionPatterns(modules, reserved, version);
      drawCodewords(modules, reserved, codewords);
      chooseMask(modules, reserved);
      return { size, modules };
    }
    function versionFor(byteLength2) {
      for (let version = MIN_VERSION; version <= MAX_VERSION; version += 1) {
        if (byteLength2 <= DATA_CODEWORDS[version] - 2) return version;
      }
      throw new RangeError(
        "QR payload too long: " + byteLength2 + " bytes, max " + (DATA_CODEWORDS[MAX_VERSION] - 2)
      );
    }
    function buildCodewords(bytes, version) {
      const capacityBits = DATA_CODEWORDS[version] * 8;
      const bits = [];
      appendBits(bits, 4, 4);
      appendBits(bits, bytes.length, 8);
      for (let index = 0; index < bytes.length; index += 1) appendBits(bits, bytes[index], 8);
      appendBits(bits, 0, Math.min(4, capacityBits - bits.length));
      while (bits.length % 8 !== 0) bits.push(0);
      const data = [];
      for (let offset = 0; offset < bits.length; offset += 8) {
        let value = 0;
        for (let bit = 0; bit < 8; bit += 1) value = value << 1 | bits[offset + bit];
        data.push(value);
      }
      for (let pad = 236; data.length < DATA_CODEWORDS[version]; pad ^= 236 ^ 17) data.push(pad);
      return data.concat(reedSolomon(data, ECC_CODEWORDS[version]));
    }
    function appendBits(bits, value, length) {
      for (let shift = length - 1; shift >= 0; shift -= 1) bits.push(value >>> shift & 1);
    }
    function reedSolomon(data, degree) {
      const divisor = rsDivisor(degree);
      const remainder = [];
      for (let index = 0; index < degree; index += 1) remainder.push(0);
      for (let index = 0; index < data.length; index += 1) {
        const factor = data[index] ^ (remainder.shift() ?? 0);
        remainder.push(0);
        for (let slot = 0; slot < degree; slot += 1) {
          remainder[slot] ^= gfMultiply(divisor[slot], factor);
        }
      }
      return remainder;
    }
    function rsDivisor(degree) {
      const result = [];
      for (let index = 0; index < degree; index += 1) result.push(0);
      result[degree - 1] = 1;
      let root = 1;
      for (let step = 0; step < degree; step += 1) {
        for (let slot = 0; slot < degree; slot += 1) {
          result[slot] = gfMultiply(result[slot], root);
          if (slot + 1 < degree) result[slot] ^= result[slot + 1];
        }
        root = gfMultiply(root, 2);
      }
      return result;
    }
    function gfMultiply(x, y) {
      let product = 0;
      for (let bit = 7; bit >= 0; bit -= 1) {
        product = product << 1 ^ (product >>> 7) * 285;
        product ^= (y >>> bit & 1) * x;
      }
      return product & 255;
    }
    function blankMatrix(size) {
      const matrix = [];
      for (let row = 0; row < size; row += 1) {
        const line = [];
        for (let column = 0; column < size; column += 1) line.push(false);
        matrix.push(line);
      }
      return matrix;
    }
    function drawFunctionPatterns(modules, reserved, version) {
      const size = modules.length;
      for (let index = 0; index < size; index += 1) {
        setFunction(modules, reserved, 6, index, index % 2 === 0);
        setFunction(modules, reserved, index, 6, index % 2 === 0);
      }
      const finders = [
        [3, 3],
        [size - 4, 3],
        [3, size - 4]
      ];
      for (const finder of finders) drawFinder(modules, reserved, finder[0], finder[1]);
      const centers = ALIGNMENT_CENTERS[version];
      for (let row = 0; row < centers.length; row += 1) {
        for (let column = 0; column < centers.length; column += 1) {
          const last = centers.length - 1;
          const overlapsFinder = row === 0 && column === 0 || row === 0 && column === last || row === last && column === 0;
          if (!overlapsFinder) drawAlignment(modules, reserved, centers[column], centers[row]);
        }
      }
      setFunction(modules, reserved, 8, size - 8, true);
      drawFormatBits(modules, reserved, 0);
    }
    function drawFinder(modules, reserved, centerX, centerY) {
      const size = modules.length;
      for (let offsetY = -4; offsetY <= 4; offsetY += 1) {
        for (let offsetX = -4; offsetX <= 4; offsetX += 1) {
          const x = centerX + offsetX;
          const y = centerY + offsetY;
          if (x < 0 || x >= size || y < 0 || y >= size) continue;
          const distance = Math.max(Math.abs(offsetX), Math.abs(offsetY));
          setFunction(modules, reserved, x, y, distance !== 2 && distance !== 4);
        }
      }
    }
    function drawAlignment(modules, reserved, centerX, centerY) {
      for (let offsetY = -2; offsetY <= 2; offsetY += 1) {
        for (let offsetX = -2; offsetX <= 2; offsetX += 1) {
          const distance = Math.max(Math.abs(offsetX), Math.abs(offsetY));
          setFunction(modules, reserved, centerX + offsetX, centerY + offsetY, distance !== 1);
        }
      }
    }
    function drawFormatBits(modules, reserved, mask) {
      const size = modules.length;
      const data = EC_LEVEL_M << 3 | mask;
      let remainder = data;
      for (let step = 0; step < 10; step += 1) remainder = remainder << 1 ^ (remainder >>> 9) * 1335;
      const bits = (data << 10 | remainder) ^ 21522;
      const bit = (index) => (bits >>> index & 1) !== 0;
      for (let index = 0; index <= 5; index += 1) setFunction(modules, reserved, 8, index, bit(index));
      setFunction(modules, reserved, 8, 7, bit(6));
      setFunction(modules, reserved, 8, 8, bit(7));
      setFunction(modules, reserved, 7, 8, bit(8));
      for (let index = 9; index < 15; index += 1) setFunction(modules, reserved, 14 - index, 8, bit(index));
      for (let index = 0; index < 8; index += 1) setFunction(modules, reserved, size - 1 - index, 8, bit(index));
      for (let index = 8; index < 15; index += 1) setFunction(modules, reserved, 8, size - 15 + index, bit(index));
    }
    function setFunction(modules, reserved, x, y, dark) {
      modules[y][x] = dark;
      reserved[y][x] = true;
    }
    function drawCodewords(modules, reserved, codewords) {
      const size = modules.length;
      let index = 0;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let vertical = 0; vertical < size; vertical += 1) {
          for (let offset = 0; offset < 2; offset += 1) {
            const x = right - offset;
            const upward = (right + 1 & 2) === 0;
            const y = upward ? size - 1 - vertical : vertical;
            if (!reserved[y][x] && index < codewords.length * 8) {
              modules[y][x] = (codewords[index >>> 3] >>> 7 - (index & 7) & 1) !== 0;
              index += 1;
            }
          }
        }
      }
    }
    function chooseMask(modules, reserved) {
      let bestMask = 0;
      let bestPenalty = Number.POSITIVE_INFINITY;
      for (let mask = 0; mask < 8; mask += 1) {
        applyMask(modules, reserved, mask);
        drawFormatBits(modules, reserved, mask);
        const penalty = penaltyScore(modules);
        if (penalty < bestPenalty) {
          bestMask = mask;
          bestPenalty = penalty;
        }
        applyMask(modules, reserved, mask);
      }
      applyMask(modules, reserved, bestMask);
      drawFormatBits(modules, reserved, bestMask);
    }
    function applyMask(modules, reserved, mask) {
      const size = modules.length;
      for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) {
          if (!reserved[y][x] && maskHit(mask, x, y)) modules[y][x] = !modules[y][x];
        }
      }
    }
    function maskHit(mask, x, y) {
      switch (mask) {
        case 0:
          return (x + y) % 2 === 0;
        case 1:
          return y % 2 === 0;
        case 2:
          return x % 3 === 0;
        case 3:
          return (x + y) % 3 === 0;
        case 4:
          return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0;
        case 5:
          return x * y % 2 + x * y % 3 === 0;
        case 6:
          return (x * y % 2 + x * y % 3) % 2 === 0;
        default:
          return ((x + y) % 2 + x * y % 3) % 2 === 0;
      }
    }
    function penaltyScore(modules) {
      const size = modules.length;
      let score = 0;
      for (let row = 0; row < size; row += 1) score += linePenalty(modules[row]);
      for (let column = 0; column < size; column += 1) {
        const line = [];
        for (let row = 0; row < size; row += 1) line.push(modules[row][column]);
        score += linePenalty(line);
      }
      for (let y = 0; y < size - 1; y += 1) {
        for (let x = 0; x < size - 1; x += 1) {
          const color = modules[y][x];
          if (color === modules[y][x + 1] && color === modules[y + 1][x] && color === modules[y + 1][x + 1]) {
            score += 3;
          }
        }
      }
      let dark = 0;
      for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) if (modules[y][x]) dark += 1;
      }
      const total = size * size;
      score += Math.floor(Math.abs(dark * 20 - total * 10) / total) * 10;
      return score;
    }
    function linePenalty(line) {
      let score = 0;
      let runLength = 1;
      for (let index = 1; index <= line.length; index += 1) {
        if (index < line.length && line[index] === line[index - 1]) {
          runLength += 1;
        } else {
          if (runLength >= 5) score += 3 + (runLength - 5);
          runLength = 1;
        }
      }
      for (let index = 0; index + 7 <= line.length; index += 1) {
        const pattern = line[index] && !line[index + 1] && line[index + 2] && line[index + 3] && line[index + 4] && !line[index + 5] && line[index + 6];
        if (!pattern) continue;
        const before = index >= 4 && !line[index - 1] && !line[index - 2] && !line[index - 3] && !line[index - 4];
        const after = index + 11 <= line.length && !line[index + 7] && !line[index + 8] && !line[index + 9] && !line[index + 10];
        if (before || after) score += 40;
      }
      return score;
    }
    var QR_QUIET_ZONE, EC_LEVEL_M, MIN_VERSION, MAX_VERSION, DATA_CODEWORDS, ECC_CODEWORDS, ALIGNMENT_CENTERS;
    var init_qrcode = __esm({
      "src/shared/qrcode.ts"() {
        "use strict";
        QR_QUIET_ZONE = 4;
        EC_LEVEL_M = 0;
        MIN_VERSION = 1;
        MAX_VERSION = 3;
        DATA_CODEWORDS = [0, 16, 28, 44];
        ECC_CODEWORDS = [0, 10, 16, 26];
        ALIGNMENT_CENTERS = [[], [], [6, 18], [6, 22]];
      }
    });

    // src/shared/share-card-render.ts
    var share_card_render_exports = {};
    __export(share_card_render_exports, {
      BRAND: () => BRAND,
      CARD_SIZE: () => CARD_SIZE,
      FALLBACK_MANIFESTO: () => FALLBACK_MANIFESTO,
      cardPagesOf: () => cardPagesOf,
      cardViewOf: () => cardViewOf,
      drawShareCard: () => drawShareCard,
      drawShareCardPage: () => drawShareCardPage,
      wrapText: () => wrapText
    });
    function abilitiesOf(items) {
      const counts = /* @__PURE__ */ new Map();
      for (let index = 0; index < items.length; index += 1) {
        const domain = items[index].domain;
        if (domain === "" || DOMAIN_LABELS[domain] === void 0) continue;
        const entry = counts.get(domain);
        if (entry === void 0) counts.set(domain, { count: 1, first: index });
        else entry.count += 1;
      }
      const labels = Array.from(counts.entries()).sort((a, b) => b[1].count - a[1].count || a[1].first - b[1].first).map(([domain]) => DOMAIN_LABELS[domain]).slice(0, 9);
      return labels.length > 0 ? labels : FALLBACK_ABILITIES.slice();
    }
    function normalizeHandle(handle) {
      const trimmed = typeof handle === "string" ? handle.trim() : "";
      if (trimmed.length === 0) return "";
      return trimmed.charAt(0) === "@" ? trimmed : "@" + trimmed;
    }
    function asText(value) {
      return typeof value === "string" ? value.trim() : "";
    }
    function asCount(value) {
      return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
    }
    function cardViewOf(input) {
      const label = asText(input.label);
      const handle = normalizeHandle(asText(input.handle));
      const items = Array.isArray(input.items) ? input.items.map((item) => ({
        name: String(item.name),
        version: String(item.version),
        description: asText(item.description),
        stars: asCount(item.stars),
        downloads: asCount(item.downloads),
        domain: asText(item.domain).toLowerCase(),
        enabled: item.enabled !== false,
        hook: asText(item.hook),
        reason: asText(item.reason),
        source: asText(item.source)
      })) : [];
      const written = Array.from(asText(input.manifesto).replace(/\r\n?/g, "\n")).slice(0, 48).join("");
      return {
        title: label.length > 0 ? label : handle.length > 0 ? handle : FALLBACK_TITLE,
        label,
        handle,
        frozenAt: asText(input.frozenAt),
        dshVersion: asText(input.dshVersion),
        count: input.itemCount > 0 ? input.itemCount : items.length,
        items,
        url: asText(input.url),
        code: asText(input.code).length > 0 ? asText(input.code) : null,
        manifesto: written.length > 0 ? written : FALLBACK_MANIFESTO,
        manifestoAuto: written.length === 0,
        abilities: abilitiesOf(items)
      };
    }
    function cardPagesOf(view) {
      const items = Array.isArray(view.items) ? view.items : [];
      if (items.length === 0) {
        return [{ kind: "card", index: 0, total: 1, rows: [], first: 0, overflow: 0 }];
      }
      return items.map((item, index) => ({
        kind: "card",
        index,
        total: items.length,
        rows: [item],
        first: index,
        overflow: 0
      }));
    }
    function drawShareCard(ctx, view, options) {
      drawShareCardPage(ctx, view, cardPagesOf(view)[0], options);
    }
    function drawShareCardPage(ctx, view, page, options) {
      const index = Number.isFinite(page.index) ? page.index : 0;
      const item = page.rows.length > 0 ? page.rows[0] : emptyItemOf(view);
      const theme = THEMES[(index % THEMES.length + THEMES.length) % THEMES.length];
      const motifName = DOMAIN_MOTIFS[item.domain] || MOTIF_FALLBACK[index % MOTIF_FALLBACK.length];
      const sticker = STICKERS[index % STICKERS.length];
      ctx.save();
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      ctx.fillStyle = CARD.color.bg;
      ctx.fillRect(0, 0, CARD.width, CARD.height);
      fillRoundedRect(ctx, 0, 0, CARD.width, CARD.height, CARD_RADIUS, NOTE_BG);
      ctx.save();
      roundedRectPath(ctx, 0, 0, CARD.width, CARD.height, CARD_RADIUS);
      ctx.clip();
      drawCover(ctx, view, item, theme, motifName, sticker, index);
      drawNote(ctx, view, item, theme, options.withQr);
      ctx.restore();
      strokeRoundedRect(ctx, BORDER / 2, BORDER / 2, CARD.width - BORDER, CARD.height - BORDER, CARD_RADIUS, BORDER, "rgba(64, 44, 27, 0.12)");
      ctx.restore();
    }
    function emptyItemOf(view) {
      return {
        name: view.label.length > 0 ? view.label : "DSH",
        version: "",
        description: "",
        stars: 0,
        downloads: 0,
        domain: "",
        enabled: true
      };
    }
    function drawCover(ctx, view, item, theme, motifName, sticker, index) {
      void view;
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, CARD.width, COVER_H);
      ctx.fillStyle = theme.ink;
      const spacing = 27;
      const fade = COVER_H * 0.62;
      for (let y = 0; y < fade; y += spacing) {
        ctx.globalAlpha = 0.1 * (1 - y / fade);
        for (let x = 0; x < CARD.width; x += spacing) {
          ctx.beginPath();
          ctx.arc(x + spacing / 2, y + spacing / 2, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 0.17;
      ctx.strokeStyle = theme.ink;
      ctx.lineWidth = BORDER;
      ctx.beginPath();
      ctx.arc(972, 833, 388, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      drawCoverTop(ctx, theme, sticker, index);
      ctx.globalAlpha = 0.18;
      drawMotif(ctx, motifName, CARD.width - PAD - 356, COVER_H - 155 - 356, 356, theme.ink, theme.accent, theme.accentInk);
      ctx.globalAlpha = 1;
      drawCoverMain(ctx, item, theme);
      drawCoverId(ctx, item, theme);
    }
    function drawCoverTop(ctx, theme, sticker, index) {
      drawText(ctx, "NO. " + pad2(index + 1), PAD, 63, F_NO, theme.ink, 0.84);
      setFont(ctx, F_STICKER);
      const label = " " + sticker + " ";
      const width = ctx.measureText(label).width + 36;
      const height = 84;
      const right = CARD.width - PAD + 6;
      const left = right - width;
      const top = 47;
      ctx.save();
      ctx.translate(left + width / 2, top + height / 2);
      ctx.rotate(3 * Math.PI / 180);
      ctx.translate(-width / 2, -height / 2);
      ctx.shadowColor = "rgba(0, 0, 0, 0.13)";
      ctx.shadowBlur = 27;
      ctx.shadowOffsetY = 12;
      ctx.beginPath();
      ctx.moveTo(0, 24);
      ctx.arcTo(width, 0, width, height, 0);
      ctx.lineTo(width, height - 24);
      ctx.lineTo(24, height);
      ctx.lineTo(0, height - 24);
      ctx.closePath();
      ctx.fillStyle = theme.accent;
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      drawText(ctx, label, width / 2, (height - 45) / 2, F_STICKER, theme.accentInk, 1, "center");
      ctx.restore();
    }
    function drawCoverMain(ctx, item, theme) {
      const tag = DOMAIN_LABELS[item.domain] || "插件";
      const written = item.hook ?? "";
      const hook = written.length > 0 ? written : HOOKS[item.domain] || "装上一个，立刻开工";
      const maxWidth = CARD.width - PAD * 2 - 78;
      const lines = wrapLines(ctx, hook, F_HOOK, maxWidth, 3, 40, CLAUSE_WRAP);
      const blockHeight = F_TAG.lineHeight + 12 + lines.length * F_HOOK.lineHeight;
      const top = 171;
      const bottom = 741;
      let y = top + Math.max(0, (bottom - top - blockHeight) / 2);
      drawText(ctx, tag, PAD, y, F_TAG, theme.ink, 0.86);
      y += F_TAG.lineHeight + 12;
      setFont(ctx, F_HOOK);
      ctx.fillStyle = theme.ink;
      ctx.textAlign = "left";
      for (const line of lines) {
        ctx.fillText(line, PAD, y);
        y += F_HOOK.lineHeight;
      }
    }
    function drawCoverId(ctx, item, theme) {
      const rowTop = COVER_H - 42 - 108;
      const monogram = monogramOf(item);
      ctx.save();
      ctx.translate(PAD + 54, rowTop + 54);
      ctx.rotate(-3 * Math.PI / 180);
      fillRoundedRect(ctx, -54, -54, 108, 108, 33, theme.ink);
      ctx.textBaseline = "middle";
      drawText(ctx, monogram, 0, 4, F_MONOGRAM, theme.bg, 1, "center");
      ctx.textBaseline = "top";
      ctx.restore();
      const nameX = PAD + 132;
      const nameWidth = CARD.width - nameX - PAD - 190;
      setFont(ctx, F_NAME);
      const name = fitText(ctx, item.name, nameWidth, 26);
      drawText(ctx, name, nameX, rowTop + 8, F_NAME, theme.ink);
      const small = item.version.length > 0 ? "v" + item.version + " · 版本冻结" : "已收录 · 版本冻结";
      drawText(ctx, small, nameX, rowTop + 72, F_SMALL, theme.ink, 0.7);
      const stars = countLabel(item.stars);
      setFont(ctx, F_STARS);
      const starsWidth = ctx.measureText(stars).width;
      const starsX = CARD.width - PAD - starsWidth;
      drawText(ctx, stars, starsX, rowTop + 78, F_STARS, theme.ink, 0.92);
      drawStar(ctx, starsX - 33 - 9, rowTop + 76, 33, theme.ink);
    }
    function drawNote(ctx, view, item, theme, withQr) {
      ctx.fillStyle = NOTE_BG;
      ctx.fillRect(0, COVER_H, CARD.width, CARD.height - COVER_H);
      ctx.save();
      ctx.strokeStyle = "rgba(103, 75, 48, 0.28)";
      ctx.lineWidth = BORDER;
      ctx.setLineDash([18, 12]);
      ctx.beginPath();
      ctx.moveTo(0, COVER_H);
      ctx.lineTo(CARD.width, COVER_H);
      ctx.stroke();
      ctx.restore();
      const noteTop = COVER_H + 33;
      drawNoteHead(ctx, item, noteTop);
      const footHeight = withQr && view.code !== null ? 132 : 60;
      const footTop = CARD.height - 36 - footHeight;
      const reasonTop = noteTop + 42 + 18;
      const reasonWidth = CARD.width - PAD * 2;
      const writtenReason = item.reason ?? "";
      const reason = writtenReason.length > 0 ? writtenReason : item.description.length > 0 ? item.description : "这个插件已收录在这份 DSH 清单里。";
      let font = F_REASON;
      let lines = [];
      for (const size of [F_REASON.size, 42, 38, 34]) {
        const candidate = size === F_REASON.size ? F_REASON : { ...F_REASON, size, lineHeight: Math.round(size * 1.62) };
        const capacity = Math.max(1, Math.floor((footTop - 24 - reasonTop) / candidate.lineHeight));
        const attempt = wrapLines(ctx, reason, candidate, reasonWidth, capacity, 220, CLAUSE_WRAP);
        const complete = attempt.join("").length >= reason.length;
        if (lines.length === 0 || complete) {
          font = candidate;
          lines = attempt;
        }
        if (complete) break;
      }
      setFont(ctx, font);
      ctx.fillStyle = NOTE_INK;
      ctx.textAlign = "left";
      let y = reasonTop;
      for (const line of lines) {
        ctx.fillText(line, PAD, y);
        y += font.lineHeight;
      }
      drawNoteFoot(ctx, view, item, theme, footTop, footHeight, withQr);
    }
    function drawNoteHead(ctx, item, top) {
      ctx.beginPath();
      ctx.arc(PAD + 7, top + 22, 7, 0, Math.PI * 2);
      ctx.fillStyle = NOTE_BRAND;
      ctx.fill();
      drawText(ctx, "推荐理由", PAD + 24, top, F_LABEL, NOTE_BRAND);
      const sourceKey2 = item.source ?? "";
      const source = sourceKey2.length > 0 ? SOURCE_LABELS[sourceKey2] ?? "" : "";
      if (source === "") return;
      setFont(ctx, F_BADGE);
      const width = ctx.measureText(source).width + 36;
      const height = 48;
      const left = CARD.width - PAD - width;
      const colors = item.source === "ai" ? { line: "rgba(47, 107, 75, 0.28)", fill: "rgba(47, 107, 75, 0.1)", text: "#2f6b4b" } : item.source === "manual" ? { line: "rgba(155, 91, 32, 0.3)", fill: "rgba(155, 91, 50, 0.08)", text: "#9b5b32" } : { line: "rgba(138, 107, 80, 0.3)", fill: "rgba(138, 107, 80, 0.07)", text: "#856b52" };
      fillRoundedRect(ctx, left, top - 3, width, height, height / 2, colors.fill);
      if (item.source === "template") {
        ctx.save();
        ctx.strokeStyle = colors.line;
        ctx.lineWidth = BORDER;
        ctx.setLineDash([10, 7]);
        roundedRectPath(ctx, left, top - 3, width, height, height / 2);
        ctx.stroke();
        ctx.restore();
      } else {
        strokeRoundedRect(ctx, left, top - 3, width, height, height / 2, BORDER, colors.line);
      }
      drawText(ctx, source, left + width / 2, top + 4, F_BADGE, colors.text, 1, "center");
    }
    function drawNoteFoot(ctx, view, item, theme, footTop, footHeight, withQr) {
      ctx.save();
      ctx.strokeStyle = "rgba(67, 44, 23, 0.1)";
      ctx.lineWidth = BORDER;
      ctx.beginPath();
      ctx.moveTo(PAD, footTop - 24);
      ctx.lineTo(CARD.width - PAD, footTop - 24);
      ctx.stroke();
      ctx.restore();
      const centerY = footTop + 30;
      const handle = view.handle.length > 0 ? view.handle : "DSH";
      const avatar = handle.replace(/^@/, "").charAt(0) || "流";
      ctx.beginPath();
      ctx.arc(PAD + 30, centerY, 30, 0, Math.PI * 2);
      ctx.fillStyle = theme.bg;
      ctx.fill();
      drawText(ctx, avatar, PAD + 30, centerY - 15, { size: 30, weight: 900, family: SERIF, lineHeight: 30 }, theme.ink, 1, "center");
      drawText(ctx, handle, PAD + 78, centerY - 16, F_FOOT, "#41342a");
      setFont(ctx, F_FOOT);
      let x = PAD + 78 + ctx.measureText(handle).width + 26;
      drawHeart(ctx, x, centerY - 17, 33, "#c16a4a");
      x += 33 + 9;
      const stars = countLabel(item.stars);
      drawText(ctx, stars, x, centerY - 16, F_FOOT, "#5a493b");
      setFont(ctx, F_FOOT);
      x += ctx.measureText(stars).width + 26;
      drawDownload(ctx, x, centerY - 17, 32, "#8c6d55");
      drawText(ctx, countLabel(item.downloads), x + 41, centerY - 16, F_FOOT, "#7c6b5c");
      if (withQr && view.code !== null) {
        const tile = 132;
        const box = { left: CARD.width - PAD - tile, top: footTop + footHeight - tile, tile, code: tile - 16, radius: 18 };
        drawQr(ctx, view.url, box);
        return;
      }
      drawText(ctx, shortLinkOf(view), CARD.width - PAD, centerY - 16, F_LINK, "#8c4b26", 1, "right");
    }
    function monogramOf(item) {
      const name = item.name.trim();
      if (name.length === 0) return "D";
      const ascii = name.match(/[A-Za-z0-9]/);
      if (ascii !== null && /^[A-Za-z]/.test(name)) return name.charAt(0).toUpperCase();
      return Array.from(name)[0];
    }
    function drawMotif(ctx, name, x, y, size, ink, accent, accentInk) {
      const Path = globalThis.Path2D;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 160, size / 160);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 4.6;
      ctx.strokeStyle = ink;
      ctx.fillStyle = ink;
      const stroke = (d, width = 4.6) => {
        if (typeof Path !== "function") return;
        ctx.lineWidth = width;
        ctx.strokeStyle = ink;
        ctx.stroke(new Path(d));
      };
      const fillPath = (d, color) => {
        if (typeof Path !== "function") return;
        ctx.fillStyle = color;
        ctx.fill(new Path(d));
      };
      const circle = (cx, cy, r, color, strokeOnly) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = ink;
        ctx.fillStyle = color;
        if (strokeOnly) ctx.stroke();
        else ctx.fill();
      };
      if (name === "window") {
        roundedRectPath(ctx, 18, 30, 124, 100, 12);
        ctx.stroke();
        stroke("M18 54h124");
        circle(33, 42, 3.2, ink, false);
        circle(44, 42, 3.2, ink, false);
        circle(55, 42, 3.2, ink, false);
        stroke("M38 79l12 8-12 8");
        ctx.globalAlpha *= 0.55;
        stroke("M58 96h26");
        ctx.globalAlpha /= 0.55;
        if (typeof Path === "function") {
          const arrow = new Path("M92 95l28 14-12 5-5 13z");
          ctx.fillStyle = accent;
          ctx.fill(arrow);
          ctx.strokeStyle = ink;
          ctx.lineWidth = 4;
          ctx.stroke(arrow);
        }
      } else if (name === "eye") {
        stroke("M12 80c24-34 46-48 68-48s44 14 68 48c-24 34-46 48-68 48S36 114 12 80Z");
        circle(80, 80, 25, accent, false);
        circle(80, 80, 25, ink, true);
        circle(80, 80, 9, ink, false);
        ctx.globalAlpha *= 0.55;
        stroke("M23 23h14M23 23v14M137 23h-14M137 23v14M23 137h14M23 137v-14M137 137h-14M137 137v-14");
        ctx.globalAlpha /= 0.55;
      } else if (name === "sidebar") {
        roundedRectPath(ctx, 16, 24, 128, 112, 12);
        ctx.stroke();
        stroke("M98 24v112");
        ctx.globalAlpha *= 0.8;
        stroke("M32 46h44M32 62h32M32 78h40M32 98h26");
        ctx.globalAlpha /= 0.8;
        fillRoundedRect(ctx, 108, 42, 24, 18, 4, accent);
        stroke("M108 78h22M108 92h22M108 106h12");
      } else if (name === "spark") {
        ctx.save();
        ctx.setLineDash([1, 13]);
        circle(80, 80, 52, ink, true);
        ctx.restore();
        if (typeof Path === "function") {
          const bolt = new Path("M88 24 42 88h28l-10 48 46-64H78z");
          ctx.fillStyle = accent;
          ctx.fill(bolt);
          ctx.strokeStyle = ink;
          ctx.lineWidth = 4.6;
          ctx.stroke(bolt);
        }
        fillPath("M122 50l4 9 9 4-9 4-4 9-4-9-9-4 9-4z", ink);
        fillPath("M30 58l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z", ink);
      } else if (name === "whale") {
        circle(131, 40, 17, accent, false);
        circle(131, 40, 17, ink, true);
        ctx.strokeStyle = accentInk;
        ctx.lineWidth = 3;
        if (typeof Path === "function") {
          ctx.stroke(new Path("M125 33l6 8 6-8M131 41v11M125 45h12M125 50h12"));
        }
        stroke("M16 94c0-27 22-47 52-47 27 0 47 14 55 36 8-1 15-6 20-14 5 5 9 13 8 23-5 10-15 17-28 20-9 15-25 23-47 23-33 0-60-16-60-41Z");
        ctx.globalAlpha *= 0.5;
        stroke("M32 108c12 10 30 15 52 12");
        ctx.globalAlpha /= 0.5;
        circle(62, 86, 4.6, ink, false);
        stroke("M76 104c7 5 16 5 23-1");
        ctx.globalAlpha *= 0.85;
        stroke("M54 45c-2-8 2-15 0-22M56 27c-7-6-14-6-20-2M58 27c7-7 16-9 23-4");
        ctx.globalAlpha /= 0.85;
        circle(32, 18, 4, ink, false);
        circle(88, 15, 3, ink, false);
      } else {
        circle(80, 80, 26, ink, true);
        ctx.save();
        ctx.translate(80, 80);
        ctx.rotate(-28 * Math.PI / 180);
        ctx.beginPath();
        ctx.ellipse(0, 0, 66, 24, 0, 0, Math.PI * 2);
        ctx.strokeStyle = ink;
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.translate(80, 80);
        ctx.rotate(28 * Math.PI / 180);
        ctx.beginPath();
        ctx.ellipse(0, 0, 66, 24, 0, 0, Math.PI * 2);
        ctx.strokeStyle = ink;
        ctx.stroke();
        ctx.restore();
        circle(80, 80, 9, accent, false);
        circle(125, 51, 5, ink, false);
        circle(39, 111, 4, ink, false);
      }
      ctx.restore();
    }
    function shortLinkOf(view) {
      if (view.code !== null) return "dsh.so/s/" + view.code;
      const url = view.url.replace(/^https?:\/\//, "").replace(/\/+$/, "");
      return url.length > 0 ? url : "dsh.so";
    }
    function pad2(value) {
      return String(value).padStart(2, "0");
    }
    function countLabel(value) {
      if (value <= 0) return "—";
      if (value < 1e6) return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return (value / 1e6).toFixed(1).replace(/\.0$/, "") + "m";
    }
    function drawQr(ctx, payload, box) {
      const matrix = encodeQr(payload);
      const side = matrix.size + QR_QUIET_ZONE * 2;
      const moduleSize = Math.max(1, Math.floor(box.code / side));
      const edge = moduleSize * side;
      const originX = box.left + Math.floor((box.tile - edge) / 2);
      const originY = box.top + Math.floor((box.tile - edge) / 2);
      fillRoundedRect(ctx, box.left, box.top, box.tile, box.tile, box.radius, CARD.color.qrTile);
      ctx.fillStyle = CARD.color.qrInk;
      for (let row = 0; row < matrix.size; row += 1) {
        const line = matrix.modules[row];
        for (let column = 0; column < matrix.size; column += 1) {
          if (!line[column]) continue;
          ctx.fillRect(
            originX + (column + QR_QUIET_ZONE) * moduleSize,
            originY + (row + QR_QUIET_ZONE) * moduleSize,
            moduleSize,
            moduleSize
          );
        }
      }
    }
    function setFont(ctx, font) {
      ctx.font = font.weight + " " + font.size + "px " + font.family;
      const spacing = ctx;
      if (typeof spacing.letterSpacing === "string") {
        spacing.letterSpacing = font.letterSpacing === void 0 ? "0px" : font.letterSpacing + "px";
      }
    }
    function drawText(ctx, value, x, y, font, color, alpha = 1, align = "left") {
      setFont(ctx, font);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.fillText(value, x, y);
      ctx.textAlign = "left";
      ctx.globalAlpha = 1;
    }
    function roundedRectPath(ctx, x, y, width, height, radius) {
      const r = Math.max(0, Math.min(radius, width / 2, height / 2));
      if (r <= 0) {
        ctx.beginPath();
        ctx.rect(x, y, width, height);
        return r;
      }
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + width - r, y);
      ctx.arcTo(x + width, y, x + width, y + r, r);
      ctx.lineTo(x + width, y + height - r);
      ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
      ctx.lineTo(x + r, y + height);
      ctx.arcTo(x, y + height, x, y + height - r, r);
      ctx.lineTo(x, y + r);
      ctx.arcTo(x, y, x + r, y, r);
      ctx.closePath();
      return r;
    }
    function fillRoundedRect(ctx, x, y, width, height, radius, color) {
      roundedRectPath(ctx, x, y, width, height, radius);
      ctx.fillStyle = color;
      ctx.fill();
    }
    function strokeRoundedRect(ctx, x, y, width, height, radius, lineWidth, color) {
      if (lineWidth <= 0) return;
      roundedRectPath(ctx, x, y, width, height, radius);
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    function drawIcon(ctx, paths, x, y, size, color, fill) {
      const Path = globalThis.Path2D;
      if (typeof Path !== "function") return;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 24, size / 24);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const d of paths) {
        const path = new Path(d);
        if (fill) ctx.fill(path);
        ctx.stroke(path);
      }
      ctx.restore();
    }
    function drawHeart(ctx, x, y, size, color) {
      drawIcon(ctx, [HEART_PATH], x, y, size, color, true);
    }
    function drawDownload(ctx, x, y, size, color) {
      drawIcon(ctx, [DOWNLOAD_TRAY_PATH, DOWNLOAD_DOWN_PATH, DOWNLOAD_LINE_PATH], x, y, size, color, false);
    }
    function drawStar(ctx, x, y, size, color) {
      drawIcon(ctx, [STAR_PATH], x, y, size, color, true);
    }
    function fitText(ctx, text, maxWidth, maxChars) {
      const budget = Math.max(1, Math.min(text.length, maxChars));
      let value = text.length > budget ? text.slice(0, budget - 1) + "…" : text;
      while (value.length > 1 && ctx.measureText(value).width > maxWidth) {
        value = value.slice(0, -2) + "…";
      }
      return value;
    }
    function wrapText(ctx, text, font, maxWidth, maxLines, maxChars) {
      return wrapLines(ctx, text, font, maxWidth, maxLines, maxChars, CLAUSE_WRAP);
    }
    function wrapLines(ctx, text, font, maxWidth, maxLines, maxChars, options) {
      const budget = Math.max(1, maxChars);
      const source = text.length > budget ? text.slice(0, budget - 1) + "…" : text;
      setFont(ctx, font);
      const lines = [];
      let current3 = "";
      for (let index = 0; index < source.length; index += 1) {
        const char = source.charAt(index);
        if (current3.length === 0 || ctx.measureText(current3 + char).width <= maxWidth) {
          current3 += char;
          continue;
        }
        const clause = current3.length > 1 ? lastIndexOfAny(current3, options.breakAfter) : -1;
        if (clause > 0 && clause < current3.length - 1) {
          lines.push(current3.slice(0, clause + 1));
          current3 = current3.slice(clause + 1) + char;
          continue;
        }
        const word = options.keepWords ? latinWordStart(current3) : 0;
        if (word > 0 && word < current3.length) {
          lines.push(current3.slice(0, word));
          current3 = current3.slice(word) + char;
          continue;
        }
        lines.push(current3);
        current3 = char;
      }
      if (current3.length > 0) lines.push(current3);
      fixLeadingMarks(lines);
      if (lines.length > maxLines) {
        const kept = lines.slice(0, maxLines);
        kept[maxLines - 1] = fitText(ctx, kept[maxLines - 1] + "…", maxWidth, maxChars);
        return kept;
      }
      return lines;
    }
    function fixLeadingMarks(lines) {
      for (let index = 1; index < lines.length; index += 1) {
        while (lines[index].length > 1 && LEADING_MARKS.includes(lines[index].charAt(0))) {
          lines[index - 1] += lines[index].charAt(0);
          lines[index] = lines[index].slice(1);
        }
      }
    }
    function lastIndexOfAny(value, marks) {
      for (let index = value.length - 1; index >= 0; index -= 1) {
        if (marks.includes(value.charAt(index))) return index;
      }
      return -1;
    }
    function latinWordStart(value) {
      let index = value.length;
      while (index > 0 && /[A-Za-z0-9@._+-]/.test(value.charAt(index - 1))) index -= 1;
      return index === value.length ? 0 : index;
    }
    var CARD_SIZE, BRAND, SANS2, SERIF, HAND, MONO2, FALLBACK_TITLE, FALLBACK_MANIFESTO, DOMAIN_LABELS, DOMAIN_MOTIFS, MOTIF_FALLBACK, HOOKS, THEMES, STICKERS, SOURCE_LABELS, FALLBACK_ABILITIES, NOTE_BG, NOTE_INK, NOTE_BRAND, PAD, COVER_H, CARD_RADIUS, BORDER, F_NO, F_STICKER, F_TAG, F_HOOK, F_NAME, F_SMALL, F_STARS, F_MONOGRAM, F_LABEL, F_BADGE, F_REASON, F_FOOT, F_LINK, CLAUSE_BREAKS, LEADING_MARKS, HEART_PATH, DOWNLOAD_DOWN_PATH, DOWNLOAD_TRAY_PATH, DOWNLOAD_LINE_PATH, STAR_PATH, CLAUSE_WRAP;
    var init_share_card_render = __esm({
      "src/shared/share-card-render.ts"() {
        "use strict";
        init_share_card_tokens();
        init_qrcode();
        CARD_SIZE = { width: CARD.width, height: CARD.height };
        BRAND = "DSH-MARKET-NEXT";
        SANS2 = '"Segoe UI", "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif';
        SERIF = '"Songti SC", "Noto Serif SC", "Source Han Serif SC", Georgia, "Times New Roman", serif';
        HAND = '"Kaiti SC", KaiTi, STKaiti, "Segoe UI", "Microsoft YaHei", sans-serif';
        MONO2 = '"Cascadia Mono", "SF Mono", Menlo, Consolas, monospace';
        FALLBACK_TITLE = "DSH setup";
        FALLBACK_MANIFESTO = "这不是一堆插件，\n是一套能直接开工的 DSH\n工作台。";
        DOMAIN_LABELS = {
          knowledge: "记忆与知识",
          office: "办公与文档",
          files: "文件与数据",
          web: "联网与搜索",
          ai: "模型与智能体",
          dev: "开发工作流",
          connect: "连接与集成",
          appearance: "外观与皮肤",
          desktop: "客户端与桌面端",
          creator: "创作与媒体",
          runtime: "运行与终端",
          security: "安全与审计",
          interface: "界面功能增强",
          finance: "金融与交易",
          client: "工作台",
          life: "娱乐与生活"
        };
        DOMAIN_MOTIFS = {
          knowledge: "orbit",
          web: "orbit",
          connect: "orbit",
          ai: "spark",
          creator: "spark",
          dev: "window",
          runtime: "window",
          office: "window",
          files: "window",
          desktop: "sidebar",
          client: "sidebar",
          interface: "sidebar",
          appearance: "sidebar",
          security: "eye",
          finance: "whale",
          life: "whale"
        };
        MOTIF_FALLBACK = ["orbit", "window", "eye", "sidebar", "spark", "whale"];
        HOOKS = {
          knowledge: "把资料变成随取随用的知识库",
          web: "让模型带上浏览器去查资料",
          dev: "给日常开发搭把手",
          desktop: "把工作台搬到桌面上",
          office: "写文档、整表格少切窗口",
          files: "让文件和数据有个好去处",
          connect: "把常用服务接进同一张台",
          runtime: "把运行环境收拾顺手一点",
          appearance: "让工作台更顺眼一点",
          ai: "给工作台添一个 AI 搭子",
          interface: "把界面改成自己顺手的样子",
          security: "给插件和账号多一层看护",
          finance: "让账目和余额一眼看明白",
          life: "把日常琐事交给工作台",
          client: "给桌面客户端加点趁手功能",
          creator: "让灵感更快变成作品"
        };
        THEMES = [
          { bg: "#27392e", ink: "#f5ecd7", accent: "#efc55c", accentInk: "#2b2317" },
          { bg: "#bd603c", ink: "#fff4e3", accent: "#f5deb0", accentInk: "#5c2b16" },
          { bg: "#f3e4cd", ink: "#96472a", accent: "#2b4033", accentInk: "#f8efdc" },
          { bg: "#65745c", ink: "#f3f0dd", accent: "#f1ca6f", accentInk: "#2b2317" },
          { bg: "#e9bd52", ink: "#33251a", accent: "#26392c", accentInk: "#f8efdd" },
          { bg: "#cfe0e7", ink: "#274b5b", accent: "#f0c65d", accentInk: "#2b2317" }
        ];
        STICKERS = ["私藏清单", "真心安利", "已收藏", "常驻工具", "不踩雷", "值得一试"];
        SOURCE_LABELS = {
          template: "模板自动",
          ai: "AI 生成",
          manual: "手动修改"
        };
        FALLBACK_ABILITIES = ["一键装回", "版本冻结", "换机可用"];
        NOTE_BG = "#fffaf1";
        NOTE_INK = "#2a211a";
        NOTE_BRAND = "#9b5b32";
        PAD = 54;
        COVER_H = 911;
        CARD_RADIUS = 66;
        BORDER = 3;
        F_NO = { size: 31, weight: 800, family: SANS2, lineHeight: 31, letterSpacing: 4.4 };
        F_STICKER = { size: 45, weight: 700, family: HAND, lineHeight: 45 };
        F_TAG = { size: 42, weight: 700, family: HAND, lineHeight: 55 };
        F_HOOK = { size: 105, weight: 900, family: SERIF, lineHeight: 119, letterSpacing: -1.9 };
        F_NAME = { size: 51, weight: 800, family: SANS2, lineHeight: 57, letterSpacing: -0.8 };
        F_SMALL = { size: 32, weight: 600, family: SANS2, lineHeight: 42, letterSpacing: 1.3 };
        F_STARS = { size: 33, weight: 700, family: SANS2, lineHeight: 33 };
        F_MONOGRAM = { size: 57, weight: 900, family: SERIF, lineHeight: 108 };
        F_LABEL = { size: 30, weight: 800, family: SANS2, lineHeight: 42, letterSpacing: 2.7 };
        F_BADGE = { size: 27, weight: 800, family: SANS2, lineHeight: 36 };
        F_REASON = { size: 46, weight: 600, family: SERIF, lineHeight: 76, letterSpacing: 0.2 };
        F_FOOT = { size: 33, weight: 700, family: SANS2, lineHeight: 33 };
        F_LINK = { size: 30, weight: 800, family: MONO2, lineHeight: 33 };
        CLAUSE_BREAKS = "，。、：；！？,.;:!?）)」』";
        LEADING_MARKS = "，。、：；！？）)」』,.;:!?";
        HEART_PATH = "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z";
        DOWNLOAD_DOWN_PATH = "m7 10 5 5 5-5";
        DOWNLOAD_TRAY_PATH = "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4";
        DOWNLOAD_LINE_PATH = "M12 15V3";
        STAR_PATH = "m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17.1 6.4 20l1.2-6.2L3 9.5l6.3-.8Z";
        CLAUSE_WRAP = { breakAfter: CLAUSE_BREAKS, keepWords: true };
      }
    });

    // src/bundle.tsx
    var bundle_exports = {};
    __export(bundle_exports, {
      NS: () => NS,
      SIDEBAR_ORDER: () => SIDEBAR_ORDER,
      apply: () => apply2,
      inject: () => inject
    });
    module.exports = __toCommonJS(bundle_exports);
    var import_react29 = require("react");

    // src/styles/market.css
    var market_default = ".dsh-market-next--app,.dsh-market-next--app *,.dsh-market-next--app *::before,.dsh-market-next--app *::after{\r\n  box-sizing: border-box;\r\n}\n.dsh-market-next--app{\r\n  display: grid;\r\n  grid-template-columns: 252px minmax(0, 1fr);\r\n  align-items: stretch;\r\n  height: 100%;\r\n  min-height: 0;\r\n  padding: 0;\r\n  gap: 0;\r\n  overflow: hidden;\r\n  background: var(--dshm-bg);\r\n  color: var(--dshm-text);\r\n  font-size: 14px;\r\n  line-height: 1.55;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed{\r\n  grid-template-columns: 68px minmax(0, 1fr);\r\n}\n.dsh-market-next--app .dsm-side{\r\n  position: relative;\r\n  height: 100%;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  padding: 20px 14px 14px;\r\n  background: var(--dshm-surface);\r\n  border-right: 1px solid var(--dshm-line);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-brand{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 2px 8px 20px;\r\n}\n.dsh-market-next--app .dsm-brand-mark{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 8px;\r\n  \r\n  background: var(--dshm-text);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next--app .dsm-brand-text{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-brand-name{\r\n  display: block;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.1em;\r\n  line-height: 1.2;\r\n}\n.dsh-market-next--app .dsm-brand-sub{\r\n  display: block;\r\n  margin-top: 1px;\r\n  font-size: 11px;\r\n  letter-spacing: 0.04em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-rail-toggle{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 28px;\r\n  height: 28px;\r\n  margin-left: auto;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-rail-toggle:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-nav{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  padding-bottom: 14px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-nav-item{\r\n  appearance: none;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  width: 100%;\r\n  height: 36px;\r\n  padding: 0 9px;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 13px;\r\n  color: var(--dshm-text-2);\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-nav-item svg{\r\n  flex: none;\r\n  color: var(--dshm-text-3);\r\n  transition: color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-nav-item:hover{\r\n  background: var(--dshm-bg);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-nav-item:hover svg{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-nav-item.is-active{\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-nav-item.is-active svg{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-nav-item .dsm-nav-heart,.dsh-market-next--app .dsm-nav-item:hover .dsm-nav-heart,.dsh-market-next--app .dsm-nav-item.is-active .dsm-nav-heart{\r\n  color: var(--dshm-heart);\r\n  fill: none;\r\n}\n.dsh-market-next--app .dsm-nav-label{\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next--app .dsm-count{\r\n  margin-left: auto;\r\n  min-width: 16px;\r\n  text-align: right;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  font-weight: 400;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsm-nav-item.is-active .dsm-count{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-side-scroll{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  padding: 14px 0 8px;\r\n  margin: 0 -4px;\r\n  scrollbar-width: thin;\r\n}\n.dsh-market-next--app .dsm-cat-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 0 12px 6px;\r\n  font-size: 10px;\r\n  letter-spacing: 0.14em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-cats{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1px;\r\n}\n.dsh-market-next--app .dsm-cat{\r\n  appearance: none;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  width: 100%;\r\n  padding: 6px 10px;\r\n  border: 0;\r\n  border-radius: 6px;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-2);\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: background 0.14s ease, color 0.14s ease;\r\n}\n.dsh-market-next--app .dsm-cat:hover{\r\n  background: var(--dshm-bg);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-cat.is-active{\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-cat .dsm-count{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-cat.is-active .dsm-count{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-side-foot{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  padding: 12px 4px 0;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-index-line{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  padding: 0 8px;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-mono{\r\n  font-family: var(--dshm-mono);\r\n  font-variant-numeric: tabular-nums;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next--app .dsm-account{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 9px;\r\n  width: 100%;\r\n  padding: 7px 8px;\r\n  border-radius: 8px;\r\n  color: inherit;\r\n  text-decoration: none;\r\n  text-align: left;\r\n}\n.dsh-market-next--app .dsm-account:hover{\r\n  background: var(--dshm-bg);\r\n}\n.dsh-market-next--app .dsm-avatar{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 26px;\r\n  height: 26px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-avatar-bg);\r\n  border: 1px solid var(--dshm-avatar-border);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-acc-copy{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-acc-name{\r\n  display: block;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  line-height: 1.3;\r\n}\n.dsh-market-next--app .dsm-acc-plan{\r\n  display: block;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next--app .dsm-account > svg{\r\n  flex: none;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-side{\r\n  padding: 20px 10px 14px;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-brand{\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  padding: 2px 0 10px;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-rail-toggle{\r\n  margin: 0 auto;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-brand-text,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-nav-label,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-count,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-side-scroll,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-index-line,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-acc-copy,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-account > svg{\r\n  display: none;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-nav{\r\n  border-bottom: 0;\r\n  padding-bottom: 6px;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-nav-item{\r\n  justify-content: center;\r\n  gap: 0;\r\n  width: 38px;\r\n  height: 38px;\r\n  margin: 0 auto;\r\n  padding: 0;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-side-foot{\r\n  margin-top: auto;\r\n  padding-top: 12px;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-account{\r\n  justify-content: center;\r\n  padding: 6px 0;\r\n}\n.dsh-market-next--app .dsm-main{\r\n  min-width: 0;\r\n  min-height: 0;\r\n  height: 100%;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\n.dsh-market-next--app .dsm-topbar{\r\n  flex: none;\r\n  position: relative;\r\n  z-index: 20;\r\n  background: var(--dshm-bg);\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-topbar-inner{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  min-height: 68px;\r\n  padding: 14px 32px;\r\n}\n.dsh-market-next--app .dsm-mobile-brand{\r\n  display: none;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.1em;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-mobile-brand .dsm-brand-mark{\r\n  width: 26px;\r\n  height: 26px;\r\n  border-radius: 7px;\r\n}\n.dsh-market-next--app .dsm-search{\r\n  position: relative;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex: 1 1 auto;\r\n  max-width: 440px;\r\n  height: 40px;\r\n  padding: 0 10px;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  transition: border-color 0.16s ease, box-shadow 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-search:focus-within{\r\n  border-color: var(--dshm-accent);\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-search > svg{\r\n  flex: none;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-search input{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n  height: 100%;\r\n  border: 0;\r\n  outline: 0;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 13px;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-search input::placeholder{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-search input::-webkit-search-cancel-button{\r\n  display: none;\r\n}\n.dsh-market-next--app .dsm-kbd{\r\n  flex: none;\r\n  padding: 2px 5px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-bottom-color: var(--dshm-line-hi);\r\n  border-radius: 4px;\r\n  background: var(--dshm-surface-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10px;\r\n  line-height: 1.4;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-search.has-value .dsm-kbd{\r\n  display: none;\r\n}\n.dsh-market-next--app .dsm-search-clear{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 22px;\r\n  height: 22px;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 4px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-search-clear:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-top-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsm-iconbtn{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 36px;\r\n  height: 36px;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-iconbtn:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-iconbtn.is-active{\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-update-alert{\r\n  position: relative;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: none;\r\n  height: 32px;\r\n  padding: 0 8px 0 10px;\r\n  border: 0;\r\n  border-radius: 999px;\r\n  background: var(--dshm-accent);\r\n  color: var(--dshm-bg);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  box-shadow: 0 2px 10px color-mix(in srgb, var(--dshm-accent), transparent 68%);\r\n  transition: transform 0.16s ease, box-shadow 0.16s ease, filter 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-update-alert:hover{\r\n  transform: translateY(-1px);\r\n  filter: brightness(1.06);\r\n  box-shadow: 0 4px 14px color-mix(in srgb, var(--dshm-accent), transparent 58%);\r\n}\n.dsh-market-next--app .dsm-update-alert:active{\r\n  transform: translateY(0);\r\n}\n.dsh-market-next--app .dsm-update-alert:focus-visible{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: 2px;\r\n}\n.dsh-market-next--app .dsm-update-alert::before{\r\n  content: '';\r\n  position: absolute;\r\n  inset: -3px;\r\n  border: 1.5px solid var(--dshm-accent);\r\n  border-radius: inherit;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n  animation: dsm-update-alert-ring 2.8s ease-out infinite;\r\n}\n.dsh-market-next--app .dsm-update-alert-version{\r\n  display: inline-grid;\r\n  place-items: center;\r\n  min-width: 18px;\r\n  height: 18px;\r\n  padding: 0 5px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-bg);\r\n  color: var(--dshm-accent);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  font-weight: 700;\r\n  font-variant-numeric: tabular-nums;\r\n}\n@keyframes dsm-update-alert-ring{\r\n  0% {\r\n    opacity: 0.55;\r\n    transform: scale(1);\r\n  }\r\n  70%,\r\n  100% {\r\n    opacity: 0;\r\n    transform: scale(1.16);\r\n  }\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next--app .dsm-update-alert,.dsh-market-next--app .dsm-update-alert::before{\r\n    animation: none;\r\n    transition: none;\r\n  }}\n.dsh-market-next--app .dsm-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 7px;\r\n  height: 36px;\r\n  padding: 0 14px;\r\n  border: 1px solid transparent;\r\n  border-radius: 8px;\r\n  font: inherit;\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  text-decoration: none;\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-btn--publish{\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-btn--publish:hover{\r\n  background: var(--dshm-btn-hover);\r\n}\n.dsh-market-next--app .dsm-btn--star{\r\n  border-color: var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-btn--star svg{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-btn--star:hover{\r\n  border-color: var(--dshm-accent);\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-btn--black{\r\n  height: 32px;\r\n  min-width: 82px;\r\n  padding: 0 12px;\r\n  border-radius: 7px;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n  font-size: 12px;\r\n}\n.dsh-market-next--app .dsm-btn--black:hover{\r\n  background: var(--dshm-btn-hover);\r\n}\n.dsh-market-next--app .dsm-btn--update{\r\n  height: 32px;\r\n  min-width: 82px;\r\n  padding: 0 12px;\r\n  border-radius: 7px;\r\n  background: var(--dshm-accent);\r\n  color: var(--dshm-surface);\r\n  font-size: 12px;\r\n}\n.dsh-market-next--app .dsm-btn--update:hover{\r\n  background: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-btn--installed{\r\n  height: 32px;\r\n  min-width: 82px;\r\n  padding: 0 12px;\r\n  border-color: var(--dshm-installed-border);\r\n  border-radius: 7px;\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n  font-size: 12px;\r\n  cursor: default;\r\n}\n.dsh-market-next--app .dsm-btn--light{\r\n  height: 38px;\r\n  min-width: 96px;\r\n  padding: 0 16px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-hero-btn-bg);\r\n  color: var(--dshm-hero-btn-fg);\r\n  font-size: 13px;\r\n}\n.dsh-market-next--app .dsm-btn--light:hover{\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-btn--outline{\r\n  height: 38px;\r\n  padding: 0 14px;\r\n  border-color: var(--dshm-hero-border);\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-hero-text);\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next--app .dsm-btn--outline:hover{\r\n  background: var(--dshm-hero-outline-hover);\r\n  border-color: var(--dshm-hero-muted);\r\n}\n.dsh-market-next--app .dsm-btn--ghost{\r\n  height: 30px;\r\n  padding: 0 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font-weight: 400;\r\n}\n.dsh-market-next--app .dsm-btn--ghost:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-btn:disabled{\r\n  pointer-events: none;\r\n  opacity: 1;\r\n}\n.dsh-market-next--app .dsm-btn--installing{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-mobile-nav{\r\n  display: none;\r\n  gap: 18px;\r\n  padding: 0 16px 10px;\r\n  overflow-x: auto;\r\n  scrollbar-width: none;\r\n}\n.dsh-market-next--app .dsm-mobile-nav::-webkit-scrollbar{\r\n  display: none;\r\n}\n.dsh-market-next--app .dsm-mobile-nav-item{\r\n  flex: none;\r\n  padding: 10px 0;\r\n  border: 0;\r\n  background: transparent;\r\n  box-shadow: inset 0 -2px 0 transparent;\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  transition: color 0.16s ease, box-shadow 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-mobile-nav-item:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-mobile-nav-item.is-active{\r\n  color: var(--dshm-text);\r\n  font-weight: 600;\r\n  box-shadow: inset 0 -2px 0 var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-scroll{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  scrollbar-width: thin;\r\n}\n.dsh-market-next--app .dsm-content{\r\n  width: 100%;\r\n  \r\n  max-width: 1680px;\r\n  \r\n  container-type: inline-size;\r\n  margin: 0 auto;\r\n  padding: 26px 32px 72px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 100%;\r\n}\n.dsh-market-next--app .dsm-content > :not(.dsm-grow){\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next--app .dsm-grow{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n}\n.dsh-market-next--app .dsm-featured-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n}\n.dsh-market-next--app .dsm-eyebrow{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 10.5px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.16em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-eyebrow::before{\r\n  content: '';\r\n  display: inline-block;\r\n  width: 14px;\r\n  height: 1px;\r\n  background: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsm-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  padding: 6px 2px;\r\n  border: 0;\r\n  border-radius: 4px;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 12px;\r\n  color: var(--dshm-text-3);\r\n  text-decoration: none;\r\n  cursor: pointer;\r\n  transition: color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-link:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-hero-grid{\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);\r\n  gap: 16px;\r\n}\n.dsh-market-next--app .dsm-hero{\r\n  position: relative;\r\n  isolation: isolate;\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 344px;\r\n  padding: 26px 28px;\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-hero-bg);\r\n  color: var(--dshm-hero-text);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-hero-graphic{\r\n  position: absolute;\r\n  right: -26px;\r\n  bottom: -26px;\r\n  z-index: -1;\r\n  width: 310px;\r\n  height: auto;\r\n  color: var(--dshm-hero-art);\r\n  opacity: 1;\r\n  pointer-events: none;\r\n}\n.dsh-market-next--app .dsm-hero-body{\r\n  position: relative;\r\n  z-index: 1;\r\n  display: flex;\r\n  flex: 1 1 auto;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-hero-eyebrow{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 10px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.16em;\r\n  color: var(--dshm-hero-muted);\r\n  text-transform: uppercase;\r\n}\n.dsh-market-next--app .dsm-hero-ver{\r\n  flex: none;\r\n  margin-left: auto;\r\n  color: var(--dshm-hero-ok);\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 10.5px;\r\n  font-variant-numeric: tabular-nums;\r\n  letter-spacing: 0;\r\n  text-transform: none;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-hero-eyebrow .dsm-dot{\r\n  width: 3px;\r\n  height: 3px;\r\n  background: var(--dshm-hero-dot);\r\n}\n.dsh-market-next--app .dsm-hero-title{\r\n  margin: 16px 0 10px;\r\n  max-width: none;\r\n  font-size: clamp(23px, 2.1vw, 29px);\r\n  font-weight: 600;\r\n  line-height: 1.4;\r\n  letter-spacing: -0.015em;\r\n  color: var(--dshm-hero-text);\r\n  text-wrap: balance;\r\n}\n.dsh-market-next--app .dsm-hero-plugin{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin: 0 0 11px;\r\n}\n.dsh-market-next--app .dsm-hero-plugin-name{\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.03em;\r\n  line-height: 1.3;\r\n  color: var(--dshm-hero-text);\r\n}\n.dsh-market-next--app .dsm-hero-plugin-by{\r\n  margin-top: 0;\r\n  font-size: 11px;\r\n  color: var(--dshm-hero-muted);\r\n}\n.dsh-market-next--app .dsm-hero-desc{\r\n  max-width: 30em;\r\n  margin: 0 0 16px;\r\n  font-size: 12.5px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-hero-muted);\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-hero-stats{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px 14px;\r\n  margin: 0 0 18px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-hero-meta);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat svg{\r\n  color: var(--dshm-hero-dim);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat--ok{\r\n  color: var(--dshm-hero-ok);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat--eco{\r\n  color: var(--dshm-hero-eco);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat--eco svg{\r\n  color: currentColor;\r\n}\n.dsh-market-next--app .dsm-hero-risk{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-hero-muted);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-hero-risk .dsm-dot{\r\n  width: 5px;\r\n  height: 5px;\r\n  background: currentColor;\r\n}\n.dsh-market-next--app .dsm-hero-risk.is-warn{\r\n  color: var(--dshm-hero-warn);\r\n}\n.dsh-market-next--app .dsm-hero-risk.is-bad{\r\n  color: var(--dshm-hero-bad);\r\n}\n.dsh-market-next--app .dsm-hero-risk.is-pending{\r\n  color: var(--dshm-hero-dim);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat--ok svg{\r\n  color: currentColor;\r\n}\n.dsh-market-next--app .dsm-hero-actions{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n  margin-top: auto;\r\n  padding-top: 0;\r\n}\n.dsh-market-next--app .dsm-spots{\r\n  display: grid;\r\n  grid-template-rows: 1fr 1fr;\r\n  gap: 16px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-spot{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  min-width: 0;\r\n  padding: 16px 16px 14px;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  cursor: pointer;\r\n  transition: border-color 0.18s ease, box-shadow 0.18s ease;\r\n}\n.dsh-market-next--app .dsm-spot:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), 0.04);\r\n}\n.dsh-market-next--app .dsm-spot-top{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 10px;\r\n}\n.dsh-market-next--app .dsm-spot-id{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-spot-name{\r\n  margin: 0;\r\n  font-size: 13.5px;\r\n  font-weight: 600;\r\n  line-height: 1.4;\r\n  letter-spacing: -0.005em;\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-spot-sub{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  margin-top: 2px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-spot-sub-text{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-spot-ver{\r\n  flex: none;\r\n  margin-left: auto;\r\n  color: var(--dshm-text-2);\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 10.5px;\r\n  font-variant-numeric: tabular-nums;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-spot-desc{\r\n  margin: 0;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n  min-height: calc(2 * 1.6em);\r\n}\n.dsh-market-next--app .dsm-spot-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n  margin-top: auto;\r\n  padding-top: 4px;\r\n}\n.dsh-market-next--app .dsm-spot-count{\r\n  margin-left: 0;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-spot-foot .dsm-btn{\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsm-list-head{\r\n  display: flex;\r\n  align-items: flex-end;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  flex-wrap: wrap;\r\n  margin: 38px 0 16px;\r\n}\n.dsh-market-next--app .dsm-list-head.is-flush{\r\n  margin-top: 0;\r\n}\n.dsh-market-next--app .dsm-list-title{\r\n  margin: 0;\r\n  font-size: 19px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.01em;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-list-meta{\r\n  margin: 3px 0 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-list-tools{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next--app .dsm-cat-tool{\r\n  display: none;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next--app .dsm-tool-label{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-sort{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next--app .dsm-sort > span:first-child{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-select{\r\n  position: relative;\r\n  display: inline-flex;\r\n  align-items: center;\r\n}\n.dsh-market-next--app .dsm-select select{\r\n  appearance: none;\r\n  -webkit-appearance: none;\r\n  height: 34px;\r\n  padding: 0 30px 0 11px;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n  transition: border-color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-select select:hover{\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsm-select select:focus-visible{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: 2px;\r\n}\n.dsh-market-next--app .dsm-select > svg{\r\n  position: absolute;\r\n  right: 9px;\r\n  color: var(--dshm-text-3);\r\n  pointer-events: none;\r\n}\n.dsh-market-next--app .dsm-grid{\r\n  display: grid;\r\n  \r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 16px;\r\n}\n@container (min-width: 1500px){\r\n  .dsh-market-next--app .dsm-grid {\r\n    grid-template-columns: repeat(4, minmax(0, 1fr));\r\n  }\r\n}\n@container (max-width: 899px){\r\n  .dsh-market-next--app .dsm-grid {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\r\n}\n@container (max-width: 619px){\r\n  .dsh-market-next--app .dsm-grid {\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\r\n}\n.dsh-market-next--app .dsm-card{\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n  min-height: 214px;\r\n  padding: 17px 17px 14px;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  cursor: pointer;\r\n  transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;\r\n}\n.dsh-market-next--app .dsm-card:hover .dsm-card-name{\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-card:hover{\r\n  border-color: var(--dshm-card-hover);\r\n  box-shadow: 0 6px 18px rgba(var(--dshm-shadow), 0.06), 0 18px 40px -24px rgba(var(--dshm-shadow), 0.18);\r\n  transform: translateY(-1px);\r\n}\n.dsh-market-next--app .dsm-card:focus-visible{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: 2px;\r\n}\n.dsh-market-next--app .dsm-card-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 11px;\r\n}\n.dsh-market-next--app .dsm-card-id{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-card-title-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-card-title-row .dsm-card-name{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-card-name{\r\n  margin: 0;\r\n  font-size: 14.5px;\r\n  font-weight: 600;\r\n  line-height: 1.35;\r\n  letter-spacing: -0.005em;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-eco-tag{\r\n  flex: none;\r\n  padding: 1px 5px;\r\n  border: 1px solid var(--dshm-eco-border);\r\n  border-radius: 4px;\r\n  background: var(--dshm-eco-bg);\r\n  color: var(--dshm-eco-text);\r\n  font-size: 9.5px;\r\n  line-height: 1.5;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-card-sub{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  margin-top: 2px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-card-sub-text{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-card-ver{\r\n  flex: none;\r\n  margin-left: auto;\r\n  color: var(--dshm-text-2);\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 10.5px;\r\n  font-variant-numeric: tabular-nums;\r\n  letter-spacing: 0;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-ai-tag{\r\n  display: inline-block;\r\n  margin-right: 5px;\r\n  padding: 0 4px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 3px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n  font-size: 9px;\r\n  line-height: 1.6;\r\n  vertical-align: 1px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-ai-tag--pick{\r\n  border-color: color-mix(in srgb, var(--dshm-accent) 32%, transparent);\r\n  background: color-mix(in srgb, var(--dshm-accent) 10%, transparent);\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-fav{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 32px;\r\n  height: 32px;\r\n  margin: -5px -5px 0 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-fav:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-heart);\r\n}\n.dsh-market-next--app .dsm-fav.is-on{\r\n  color: var(--dshm-heart);\r\n}\n.dsh-market-next--app .dsm-fav.is-on svg{\r\n  fill: currentColor;\r\n}\n.dsh-market-next--app .dsm-card-desc{\r\n  margin: 10px 0 0;\r\n  min-height: calc(2 * 1.6em);\r\n  font-size: 12.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-card-stats{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 4px 12px;\r\n  margin-top: 10px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsm-stat{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-stat svg{\r\n  flex: none;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-stat--rating{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-stat--rating svg{\r\n  color: var(--dshm-star);\r\n  fill: var(--dshm-star);\r\n}\n.dsh-market-next--app .dsm-card-badges{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 5px;\r\n  margin: 9px 0 12px;\r\n  min-height: 0;\r\n}\n.dsh-market-next--app .dsm-updated{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  white-space: nowrap;\r\n  font-size: 11px;\r\n  font-variant-numeric: tabular-nums;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-updated svg{\r\n  flex: none;\r\n}\n.dsh-market-next--app .dsm-card-updated{\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-hero-updated{\r\n  color: var(--dshm-hero-meta);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-hero-updated svg{\r\n  color: var(--dshm-hero-dim);\r\n}\n.dsh-market-next--app .dsm-card-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: auto;\r\n  padding-top: 12px;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-card-badges + .dsm-card-foot{\r\n  margin-top: auto;\r\n}\n.dsh-market-next--app .dsm-detail{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  margin-left: auto;\r\n  padding: 6px 2px;\r\n  border-radius: 4px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n  transition: color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-card:hover .dsm-detail{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-badge{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  max-width: 100%;\r\n  padding: 3px 6px;\r\n  border: 1px solid transparent;\r\n  border-radius: 5px;\r\n  background: var(--dshm-badge-bg);\r\n  color: var(--dshm-badge-text);\r\n  font-size: 10px;\r\n  font-weight: 500;\r\n  line-height: 1.5;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next--app .dsm-badge--ok{\r\n  background: var(--dshm-success-soft);\r\n  border-color: var(--dshm-badge-ok-border);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-badge--warn{\r\n  background: var(--dshm-warn-soft);\r\n  border-color: var(--dshm-badge-warn-border);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-badge--danger{\r\n  background: var(--dshm-danger-soft);\r\n  border-color: var(--dshm-badge-danger-border);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsm-badge--info{\r\n  background: var(--dshm-accent-soft);\r\n  border-color: var(--dshm-badge-neutral-border);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-badge--update{\r\n  background: var(--dshm-warn-soft);\r\n  border-color: var(--dshm-badge-warn-border);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-badge--installed{\r\n  background: var(--dshm-success-soft);\r\n  border-color: var(--dshm-badge-ok-border);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-badge--eco{\r\n  background: var(--dshm-eco-bg);\r\n  border-color: var(--dshm-eco-border);\r\n  color: var(--dshm-eco-text);\r\n}\n.dsh-market-next--app .dsm-badge:not([class*='--']){\r\n  border-color: var(--dshm-badge-neutral-border);\r\n}\n.dsh-market-next--app .dsm-dot{\r\n  flex: none;\r\n  width: 5px;\r\n  height: 5px;\r\n  border-radius: 50%;\r\n  background: currentColor;\r\n}\n.dsh-market-next--app .dsm-hero .dsm-badge--ok{\r\n  background: var(--dshm-hero-chip);\r\n  border-color: transparent;\r\n  color: var(--dshm-hero-ok);\r\n}\n.dsh-market-next--app .dsm-hero .dsm-btn--installed{\r\n  background: var(--dshm-hero-chip);\r\n  border-color: transparent;\r\n  color: var(--dshm-hero-ok);\r\n}\n.dsh-market-next--app .dsm-tile{\r\n  flex: none;\r\n  display: grid;\r\n  place-items: center;\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-skel{\r\n  border-radius: 6px;\r\n  background: linear-gradient(90deg, var(--dshm-skel) 25%, var(--dshm-skel-hi) 37%, var(--dshm-skel) 63%);\r\n  background-size: 400% 100%;\r\n  animation: dsm-shimmer 1.4s ease infinite;\r\n}\n@keyframes dsm-shimmer{\r\n  0% {\r\n    background-position: 100% 50%;\r\n  }\r\n  100% {\r\n    background-position: 0 50%;\r\n  }\r\n}\n.dsh-market-next--app .dsm-hero--skeleton{\r\n  justify-content: flex-start;\r\n}\n.dsh-market-next--app .dsm-skel-dark{\r\n  display: block;\r\n  background: var(--dshm-hero-chip);\r\n  border-radius: 6px;\r\n}\n.dsh-market-next--app .dsm-skel-tile{\r\n  width: 40px;\r\n  height: 40px;\r\n  border-radius: 10px;\r\n}\n.dsh-market-next--app .dsm-skel-line{\r\n  height: 10px;\r\n}\n.dsh-market-next--app .dsm-empty{\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 9px;\r\n  padding: 56px 24px;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px dashed var(--dshm-line-hi);\r\n  border-radius: var(--dshm-r-lg);\r\n  text-align: center;\r\n}\n.dsh-market-next--app .dsm-empty-title{\r\n  margin: 0;\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-empty-text{\r\n  max-width: 34em;\r\n  margin: 0;\r\n  font-size: 12.5px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-muted{\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-updates{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  max-width: 880px;\r\n  margin-top: 0;\r\n}\n.dsh-market-next--app .dsm-update-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 13px;\r\n  padding: 14px 16px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-update-body{\r\n  min-width: 0;\r\n  flex: 1 1 auto;\r\n}\n.dsh-market-next--app .dsm-update-name{\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text);\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-update-versions{\r\n  margin-top: 3px;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-update-versions b{\r\n  font-weight: 600;\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-update-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex: none;\r\n}\n.dsh-market-next--app .dsm-view-head{\r\n  display: flex;\r\n  align-items: flex-end;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  flex-wrap: wrap;\r\n  margin: 0 0 16px;\r\n}\n.dsh-market-next--app .dsm-view-head-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\n.dsh-market-next--app .dsh-market-next__filters{\r\n  margin: 0 0 18px;\r\n  padding: 14px 16px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__pills{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 2px;\r\n  flex: 0 0 auto;\r\n  margin: 0 0 16px;\r\n  padding: 3px;\r\n  width: fit-content;\r\n  max-width: 100%;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 9px;\r\n}\n.dsh-market-next--app .dsh-market-next__pill{\r\n  height: 30px;\r\n  padding: 0 12px;\r\n  border: 0;\r\n  border-radius: 6px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next--app .dsh-market-next__pill:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__pill--active{\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font-weight: 600;\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), 0.08);\r\n}\n.dsh-market-next--app .dsh-market-next__rank{\r\n  flex: 0 0 auto;\r\n  margin-top: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__rank-list{\r\n  display: flex;\r\n  flex: 0 0 auto;\r\n  flex-direction: column;\r\n  gap: 0;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsh-market-next__rank-row{\r\n  border: 0;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n  border-radius: 0;\r\n  background: transparent;\r\n}\n.dsh-market-next--app .dsh-market-next__rank-main{\r\n  gap: 14px;\r\n}\n.dsh-market-next--app .dsh-market-next__rank-install{\r\n  flex: 0 0 auto;\r\n  height: 32px;\r\n  min-width: 82px;\r\n  padding: 0 12px;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  opacity: 1;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__rank-install:hover{\r\n  background: var(--dshm-btn-hover);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__installed > .dsh-market-next__toolbar-meta{\r\n  display: none;\r\n}\n.dsh-market-next--app .dsh-market-next__settings{\r\n  padding: 24px 24px 20px;\r\n  overflow-y: auto;\r\n}\n.dsh-market-next--app .dsh-market-next__footer{\r\n  margin-top: 32px;\r\n  padding-top: 14px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__feedback{\r\n  position: relative;\r\n  flex: none;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-pop{\r\n  position: absolute;\r\n  top: calc(100% + 7px);\r\n  right: 0;\r\n  z-index: 30;\r\n  width: min(300px, 78vw);\r\n  padding: 8px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n  box-shadow:\r\n    0 2px 6px rgb(0 0 0 / 6%),\r\n    0 18px 40px -28px rgb(var(--dshm-shadow) / calc(0.9 * var(--dshm-shadow-k)));\r\n  text-align: left;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-head{\r\n  padding: 4px 8px 2px;\r\n  color: var(--dshm-text);\r\n  font-size: 11px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-desc{\r\n  margin: 0;\r\n  padding: 0 8px 8px;\r\n  color: var(--dshm-text-3);\r\n  font-size: 11px;\r\n  line-height: 1.6;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-route{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 8px;\r\n  border-radius: 8px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  text-decoration: none;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-route:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n@media (max-width: 1360px){.dsh-market-next--app .dsm-hero-graphic{\r\n    display: none;\r\n  }}\n@media (max-width: 1080px){.dsh-market-next--app,.dsh-market-next--app.dsh-market-next--rail-collapsed{\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\n.dsh-market-next--app .dsm-side{\r\n    display: none;\r\n  }\n.dsh-market-next--app .dsm-mobile-brand{\r\n    display: inline-flex;\r\n  }\n.dsh-market-next--app .dsm-mobile-nav{\r\n    display: flex;\r\n  }\n.dsh-market-next--app .dsm-cat-tool{\r\n    display: flex;\r\n  }\n.dsh-market-next--app .dsm-hero-grid{\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\n.dsh-market-next--app .dsm-spots{\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    grid-template-rows: none;\r\n  }\n.dsh-market-next--app .dsm-hero{\r\n    min-height: 0;\r\n  }\n.dsh-market-next--app .dsm-content{\r\n    padding: 22px 28px 64px;\r\n  }}\n@media (max-width: 900px){.dsh-market-next--app .dsm-topbar-inner{\r\n    padding: 12px 24px;\r\n  }\n.dsh-market-next--app .dsm-content{\r\n    padding: 20px 24px 56px;\r\n  }}\n@media (max-width: 720px){.dsh-market-next--app .dsm-topbar-inner{\r\n    flex-wrap: wrap;\r\n    gap: 10px;\r\n    padding: 12px 16px;\r\n    min-height: 0;\r\n  }\n.dsh-market-next--app .dsm-mobile-brand{\r\n    order: 1;\r\n  }\n.dsh-market-next--app .dsm-btn--star{\r\n    width: 36px;\r\n    padding: 0;\r\n    font-size: 0;\r\n    gap: 0;\r\n  }\n.dsh-market-next--app .dsm-top-actions{\r\n    order: 2;\r\n  }\n.dsh-market-next--app .dsm-search{\r\n    order: 3;\r\n    flex-basis: 100%;\r\n    max-width: none;\r\n  }\n.dsh-market-next--app .dsm-mobile-nav{\r\n    padding: 0 16px 10px;\r\n  }\n.dsh-market-next--app .dsm-content{\r\n    padding: 18px 16px 48px;\r\n  }\n.dsh-market-next--app .dsm-list-head{\r\n    margin: 28px 0 14px;\r\n  }\n.dsh-market-next--app .dsm-list-tools{\r\n    width: 100%;\r\n  }\n.dsh-market-next--app .dsm-list-tools > .dsm-cat-tool,.dsh-market-next--app .dsm-list-tools > .dsm-sort{\r\n    flex: 1 1 0;\r\n    min-width: 0;\r\n  }\n.dsh-market-next--app .dsm-select{\r\n    flex: 1 1 auto;\r\n    min-width: 0;\r\n  }\n.dsh-market-next--app .dsm-select select{\r\n    width: 100%;\r\n  }\n.dsh-market-next--app .dsm-search input{\r\n    font-size: 16px;\r\n  }\n.dsh-market-next--app .dsm-fav{\r\n    width: 40px;\r\n    height: 40px;\r\n    margin: -6px -6px 0 0;\r\n  }\n.dsh-market-next--app .dsm-btn--black,.dsh-market-next--app .dsm-btn--update,.dsh-market-next--app .dsm-btn--installed{\r\n    height: 38px;\r\n    min-width: 88px;\r\n  }\n.dsh-market-next--app .dsm-search-clear{\r\n    width: 32px;\r\n    height: 32px;\r\n  }\n.dsh-market-next--app .dsm-detail{\r\n    padding: 12px 4px;\r\n  }\n.dsh-market-next--app .dsm-hero{\r\n    padding: 22px;\r\n  }\n.dsh-market-next--app .dsm-spots{\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\n.dsh-market-next--app .dsh-market-next__footer{\r\n    margin-top: 26px;\r\n  }}\n@media (max-width: 520px){.dsh-market-next--app .dsm-update-alert{\r\n    padding: 0 7px;\r\n    gap: 5px;\r\n  }\n.dsh-market-next--app .dsm-update-alert-label{\r\n    display: none;\r\n  }\n.dsh-market-next--app .dsm-btn--publish{\r\n    width: 40px;\r\n    height: 40px;\r\n    padding: 0;\r\n    font-size: 0;\r\n    gap: 0;\r\n  }\n.dsh-market-next--app .dsm-hero-title{\r\n    font-size: 22px;\r\n  }\n.dsh-market-next--app .dsm-card{\r\n    padding: 15px 15px 13px;\r\n  }\n.dsh-market-next--app .dsm-btn--publish svg{\r\n    width: 16px;\r\n    height: 16px;\r\n  }}\n.dsh-market-next--app.dsh-market-next--embedded{\r\n  display: block;\r\n  height: auto;\r\n  min-height: 0;\r\n  overflow: visible;\r\n  background: transparent;\r\n}\n.dsh-market-next--embedded .dsm-side{\r\n  display: none;\r\n}\n.dsh-market-next--embedded .dsm-main{\r\n  height: auto;\r\n}\n.dsh-market-next--embedded .dsm-topbar{\r\n  border-bottom: 0;\r\n  background: transparent;\r\n}\n.dsh-market-next--embedded .dsm-topbar-inner{\r\n  padding: 0 0 12px;\r\n  min-height: 0;\r\n}\n.dsh-market-next--embedded .dsm-mobile-nav{\r\n  display: flex;\r\n  padding: 0 0 8px;\r\n}\n.dsh-market-next--embedded .dsm-scroll{\r\n  overflow: visible;\r\n}\n.dsh-market-next--embedded .dsm-content{\r\n  min-height: 0;\r\n  padding: 0 0 24px;\r\n}\n.dsh-market-next--embedded .dsm-cat-tool{\r\n  display: flex;\r\n}\n.dsh-market-next--app .dsh-market-next__overlay{\r\n  z-index: 56;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-overlay{\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 55;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n  background: var(--dshm-scrim);\r\n  -webkit-backdrop-filter: blur(2px);\r\n  backdrop-filter: blur(2px);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-sheet{\r\n  width: min(760px, calc(100vw - 48px));\r\n  max-height: min(calc(100vh - 48px), 880px);\r\n  padding: 0;\r\n  overflow: hidden;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  box-shadow: 0 28px 80px rgba(var(--dshm-shadow), 0.26);\r\n}\n.dsh-market-next--app .dsh-market-next__detail{\r\n  display: flex;\r\n  flex-direction: column;\r\n  height: auto;\r\n  max-height: min(calc(100vh - 48px), 880px);\r\n  position: relative;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 14px;\r\n  flex: none;\r\n  padding: 26px 40px 16px;\r\n  background: transparent;\r\n  border-bottom: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-icon{\r\n  flex: none;\r\n  width: 48px;\r\n  height: 48px;\r\n  display: grid;\r\n  place-items: center;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 13px;\r\n  background: var(--dshm-surface-2);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-head-main{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n  padding-top: 1px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-title-row{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 7px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-title{\r\n  margin: 0;\r\n  font-size: 19px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.015em;\r\n  overflow-wrap: anywhere;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-ver{\r\n  padding: 1px 6px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 5px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  line-height: 1.55;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-gh{\r\n  display: inline-grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 22px;\r\n  height: 22px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 50%;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-gh:hover{\r\n  color: var(--dshm-text);\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-gh svg{\r\n  width: 12px;\r\n  height: 12px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-byline{\r\n  margin-top: 4px;\r\n  font-size: 12px;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author{\r\n  padding: 0;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author:hover{\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-close{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 36px;\r\n  height: 36px;\r\n  margin: 6px 4px 0 0;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-close:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-close svg{\r\n  width: 16px;\r\n  height: 16px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-body{\r\n  \r\n  display: grid;\r\n  gap: 14px;\r\n  align-content: start;\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  overscroll-behavior: contain;\r\n  padding: 18px 40px 24px;\r\n  \r\n  grid-auto-rows: max-content;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-desc{\r\n  \r\n  max-width: none;\r\n  margin: 0;\r\n  font-size: 13px;\r\n  line-height: 1.68;\r\n  color: var(--dshm-text-2);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-lede{\r\n  display: grid;\r\n  gap: 9px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-raw{\r\n  margin: 0;\r\n  padding-top: 9px;\r\n  border-top: 1px dashed var(--dshm-line);\r\n  font-size: 12.5px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-text-3);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-raw-label{\r\n  margin-right: 6px;\r\n  font-size: 10.5px;\r\n  letter-spacing: 0.02em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-factrow{\r\n  display: grid;\r\n  grid-template-columns: repeat(4, minmax(0, 1fr)) minmax(158px, 1.2fr);\r\n  gap: 0;\r\n  \r\n  margin-top: 0;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact{\r\n  display: grid;\r\n  align-content: start;\r\n  gap: 4px;\r\n  min-width: 0;\r\n  padding: 10px 12px 12px;\r\n  border-right: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-k{\r\n  font-size: 10.5px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-v{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  min-width: 0;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 17px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.01em;\r\n  color: var(--dshm-text);\r\n  font-variant-numeric: tabular-nums;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-v small{\r\n  font-family: var(--dshm-sans, inherit);\r\n  font-size: 10.5px;\r\n  font-weight: 400;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-v .is-good{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-author{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  min-width: 0;\r\n  padding: 11px 14px;\r\n  border: 0;\r\n  background: var(--dshm-surface-2);\r\n  color: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-author:hover{\r\n  background: var(--dshm-accent-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-avatar{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-avatar-bg);\r\n  border: 1px solid var(--dshm-avatar-border);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author-main{\r\n  display: grid;\r\n  gap: 1px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author-name{\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  overflow: hidden;\r\n  white-space: nowrap;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author-k{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-label{\r\n  margin: 4px 0 8px;\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.005em;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-badge-ok-border);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-success-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-grade{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-grade svg{\r\n  display: block;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-dash{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending{\r\n  background: var(--dshm-surface-2);\r\n  border-color: var(--dshm-line);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-grade{\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-title{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-sub{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-when{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-warn{\r\n  background: var(--dshm-warn-soft);\r\n  border-color: var(--dshm-badge-warn-border);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-warn .dsh-market-next__detail-audit-grade{\r\n  background: var(--dshm-warn-soft);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-warn .dsh-market-next__detail-audit-title,.dsh-market-next--app .dsh-market-next__detail-audit.is-warn .dsh-market-next__detail-audit-when{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-danger{\r\n  background: var(--dshm-danger-soft);\r\n  border-color: var(--dshm-badge-danger-border);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-danger .dsh-market-next__detail-audit-grade{\r\n  background: var(--dshm-danger-soft);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-danger .dsh-market-next__detail-audit-title,.dsh-market-next--app .dsh-market-next__detail-audit.is-danger .dsh-market-next__detail-audit-when{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-title{\r\n  margin: 0;\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-sub{\r\n  margin: 1px 0 0;\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-when{\r\n  display: grid;\r\n  justify-items: end;\r\n  gap: 1px;\r\n  margin-left: auto;\r\n  font-size: 11px;\r\n  color: var(--dshm-success);\r\n  text-align: right;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-caps{\r\n  display: grid;\r\n  gap: 7px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-caps li{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 9px;\r\n  font-size: 12.5px;\r\n  line-height: 1.65;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-caps svg{\r\n  flex: none;\r\n  margin-top: 4px;\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-meta{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  margin: 22px 0 0;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src-sep{\r\n  width: 1px;\r\n  height: 10px;\r\n  background: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src a{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src a:hover{\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex: none;\r\n  padding: 16px 40px 18px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-foot-left{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vempty{\r\n  align-self: center;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vmenu{\r\n  left: auto;\r\n  right: 0;\r\n  width: min(560px, calc(100vw - 40px));\r\n  padding: 8px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vhead,.dsh-market-next--app .dsh-market-next__detail-vlist .dsh-market-next__detail-vrow{\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 0.75fr) minmax(0, 0.9fr);\r\n  gap: 10px;\r\n  align-items: center;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vhead{\r\n  padding: 5px 10px 8px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vlist .dsh-market-next__detail-vrow{\r\n  min-height: 40px;\r\n  padding: 8px 10px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow.is-current,.dsh-market-next--app .dsh-market-next__detail-vrow[aria-selected='true']{\r\n  background: var(--dshm-accent-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-dsh{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\r\n  font-size: 11px;\r\n  color: var(--dshm-text);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vcurrent{\r\n  padding: 1px 5px;\r\n  border: 1px solid var(--dshm-accent-soft);\r\n  border-radius: 4px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-accent);\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 9px;\r\n  line-height: 1.5;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-result{\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-result.is-passed{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-result.is-passed.is-install{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-result.is-failed{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-plugin,.dsh-market-next--app .dsh-market-next__detail-vrow-date{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vbtn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 38px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vbtn:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vlabel{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vmono{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author{\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  height: 38px;\r\n  min-width: 96px;\r\n  padding: 0 16px;\r\n  border: 1px solid transparent;\r\n  border-radius: var(--dshm-r-md);\r\n  font: inherit;\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn--primary{\r\n  background: var(--dshm-accent);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn--primary:hover{\r\n  background: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn--danger{\r\n  background: var(--dshm-danger);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn-ghost{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  height: 38px;\r\n  padding: 0 10px;\r\n  border: 0;\r\n  border-radius: var(--dshm-r-md);\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn-ghost:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n@media (max-width: 720px){.dsh-market-next--app .dsh-market-next__detail-overlay{\r\n    padding: 12px;\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-sheet{\r\n    width: calc(100vw - 24px);\r\n    max-height: calc(100dvh - 24px);\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-head{\r\n    padding: 16px 16px 0 18px;\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-body{\r\n    padding: 13px 18px 16px;\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-factrow{\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-fact:nth-child(2),.dsh-market-next--app .dsh-market-next__detail-fact:nth-child(4){\r\n    border-right: 0;\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-fact:nth-child(1),.dsh-market-next--app .dsh-market-next__detail-fact:nth-child(2){\r\n    border-bottom: 1px solid var(--dshm-line);\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-fact-author{\r\n    grid-column: 1 / -1;\r\n    border-top: 1px solid var(--dshm-line);\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-foot{\r\n    flex-wrap: wrap;\r\n    padding: 12px 18px 13px;\r\n  }}\n.dsh-market-next--app .dsm-settings{\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  width: min(620px, calc(100vw - 40px));\r\n  max-height: min(88vh, 840px);\r\n  overflow: hidden;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  box-shadow: 0 28px 80px rgba(var(--dshm-shadow), 0.26);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  flex: none;\r\n  padding: 22px 20px 16px 24px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-set-head h2{\r\n  margin: 0;\r\n  font-size: 17px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next--app .dsm-set-sub{\r\n  margin: 3px 0 0;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-close{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 36px;\r\n  height: 36px;\r\n  margin: -3px -4px 0 auto;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-close:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-body{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  overscroll-behavior: contain;\r\n  padding: 4px 24px 6px;\r\n}\n.dsh-market-next--app .dsm-set-sec{\r\n  padding: 18px 0 20px;\r\n}\n.dsh-market-next--app .dsm-set-sec-h{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-set-kicker{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9.5px;\r\n  font-weight: 400;\r\n  letter-spacing: 0.12em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-sec-d{\r\n  margin: 5px 0 0;\r\n  max-width: 58ch;\r\n  font-size: 11.5px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-note{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 8px;\r\n  margin-top: 12px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-note-border);\r\n  border-radius: 8px;\r\n  background: var(--dshm-note-bg);\r\n  font-size: 11px;\r\n  line-height: 1.65;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-set-note svg{\r\n  flex: none;\r\n  margin-top: 2px;\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-set-group{\r\n  margin-top: 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  overflow: hidden;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-set-row{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  padding: 13px 14px;\r\n}\n.dsh-market-next--app .dsm-set-row-main{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-set-row-h{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-set-tag{\r\n  padding: 1px 5px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 4px;\r\n  background: var(--dshm-surface-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9px;\r\n  font-weight: 400;\r\n  letter-spacing: 0.04em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-row-d{\r\n  margin: 3px 0 0;\r\n  font-size: 11px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-switch{\r\n  position: relative;\r\n  flex: none;\r\n  width: 36px;\r\n  height: 20px;\r\n  margin-top: 2px;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 999px;\r\n  background: var(--dshm-switch-off);\r\n  cursor: pointer;\r\n  transition: background 0.18s ease;\r\n}\n.dsh-market-next--app .dsm-switch span{\r\n  position: absolute;\r\n  top: 2px;\r\n  left: 2px;\r\n  width: 16px;\r\n  height: 16px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-surface);\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), 0.2);\r\n  transition: transform 0.18s ease;\r\n}\n.dsh-market-next--app .dsm-switch.is-on{\r\n  background: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-switch.is-on span{\r\n  transform: translateX(16px);\r\n}\n.dsh-market-next--app .dsm-set-config{\r\n  display: grid;\r\n  gap: 10px;\r\n  padding: 12px 14px 14px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsm-set-field-k{\r\n  margin-bottom: 6px;\r\n  font-size: 10px;\r\n  letter-spacing: 0.04em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-input{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  height: 34px;\r\n  padding: 0 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  transition: border-color 0.16s ease, box-shadow 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-set-input:focus-within{\r\n  border-color: var(--dshm-accent);\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-set-input input{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  height: 100%;\r\n  border: 0;\r\n  outline: 0;\r\n  background: transparent;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-set-input-suffix{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9.5px;\r\n  letter-spacing: 0.03em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-presets{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n}\n.dsh-market-next--app .dsm-set-preset{\r\n  height: 24px;\r\n  padding: 0 9px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 5px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 10.5px;\r\n  cursor: pointer;\r\n  transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-set-preset:hover{\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsm-set-preset.is-active{\r\n  border-color: var(--dshm-accent);\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-set-strategy{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 8px;\r\n  padding: 10px 14px 12px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-strategy input{\r\n  margin: 2px 0 0;\r\n  accent-color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-set-strategy small{\r\n  display: block;\r\n  margin-top: 2px;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-test{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  margin-top: 14px;\r\n}\n.dsh-market-next--app .dsm-set-test-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 30px;\r\n  padding: 0 11px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 7px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-test-btn:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-test-btn:disabled{\r\n  color: var(--dshm-text-3);\r\n  cursor: default;\r\n}\n.dsh-market-next--app .dsm-set-test-result{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsm-set-dot{\r\n  flex: none;\r\n  width: 5px;\r\n  height: 5px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-switch-off);\r\n}\n.dsh-market-next--app .dsm-set-test-result.is-ok .dsm-set-dot{\r\n  background: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-set-test-result.is-bad .dsm-set-dot{\r\n  background: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsm-set-host{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-set-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  flex: none;\r\n  padding: 14px 24px 16px;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-set-foot-hint{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-btn{\r\n  height: 34px;\r\n  padding: 0 14px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-btn:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-btn:first-of-type{\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsm-set-btn--primary{\r\n  border-color: transparent;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-set-btn--primary:hover{\r\n  background: var(--dshm-btn-hover);\r\n  color: var(--dshm-surface);\r\n}\n@keyframes dsm-spin{\r\n  to {\r\n    transform: rotate(360deg);\r\n  }\r\n}\n.dsh-market-next--app .dsm-spin{\r\n  animation: dsm-spin 0.8s linear infinite;\r\n}\n@media (max-width: 720px){.dsh-market-next--app .dsm-settings{\r\n    width: calc(100vw - 24px);\r\n    max-height: calc(100dvh - 24px);\r\n  }\n.dsh-market-next--app .dsm-set-head{\r\n    padding: 18px 14px 14px 18px;\r\n  }\n.dsh-market-next--app .dsm-set-body{\r\n    padding: 2px 18px 4px;\r\n  }\n.dsh-market-next--app .dsm-set-foot{\r\n    padding: 12px 18px 14px;\r\n  }\n.dsh-market-next--app .dsm-set-foot-hint{\r\n    display: none;\r\n  }\n.dsh-market-next--app .dsm-set-input input{\r\n    font-size: 12.5px;\r\n  }\n.dsh-market-next--app .dsm-set-preset{\r\n    height: 28px;\r\n  }}\n.dsh-market-next--app .dsh-market-next__install-accel{\r\n  display: grid;\r\n  gap: 6px;\r\n  margin-top: 2px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsh-market-next__install-accel-label{\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__install-accel-select{\r\n  width: 100%;\r\n  height: 34px;\r\n  padding: 0 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__install-accel-select:focus-visible{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: 2px;\r\n}\n.dsh-market-next--app .dsh-market-next__install-accel-hint{\r\n  margin: 0;\r\n  font-size: 10.5px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-page{\r\n  gap: 22px;\r\n}\n.dsh-market-next--app .dsm-author-crumbs{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  min-height: 20px;\r\n}\n.dsh-market-next--app .dsm-author-crumb{\r\n  padding: 0;\r\n  border: 0;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-author-crumb:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-crumb-sep{\r\n  color: var(--dshm-text-3);\r\n  opacity: 0.65;\r\n}\n.dsh-market-next--app .dsm-author-crumb-current{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-author-hero{\r\n  overflow: hidden;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-author-hero-top{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 18px;\r\n  padding: 24px 26px 22px;\r\n}\n.dsh-market-next--app .dsm-author-avatar{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 64px;\r\n  height: 64px;\r\n  border-radius: 15px;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 28px;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n}\n.dsh-market-next--app .dsm-author-identity{\r\n  min-width: 0;\r\n  flex: 1 1 0;\r\n}\n.dsh-market-next--app .dsm-author-name{\r\n  margin: 0;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 30px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.02em;\r\n  line-height: 1.15;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-handle{\r\n  margin: 2px 0 0;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-summary{\r\n  margin: 8px 0 0;\r\n  font-size: 12.5px;\r\n  line-height: 1.55;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-author-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex: none;\r\n}\n.dsh-market-next--app .dsm-author-action{\r\n  height: 32px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-sm);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-author-action:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-metrics{\r\n  display: grid;\r\n  grid-template-columns: repeat(4, minmax(0, 1fr));\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-author-metric{\r\n  min-width: 0;\r\n  padding: 15px 26px 17px;\r\n}\n.dsh-market-next--app .dsm-author-metric + .dsm-author-metric{\r\n  border-left: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-author-metric-label{\r\n  display: block;\r\n  font-size: 10.5px;\r\n  line-height: 1.4;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-metric-value{\r\n  display: block;\r\n  margin-top: 3px;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 21px;\r\n  font-weight: 600;\r\n  line-height: 1.25;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-metric-sub{\r\n  display: block;\r\n  margin-top: 2px;\r\n  font-size: 10px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-section{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 14px;\r\n}\n.dsh-market-next--app .dsm-author-section-head{\r\n  display: flex;\r\n  align-items: flex-end;\r\n  justify-content: space-between;\r\n  gap: 18px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next--app .dsm-author-section-title{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  margin: 0;\r\n  font-size: 18px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next--app .dsm-author-count{\r\n  display: inline-grid;\r\n  place-items: center;\r\n  min-width: 20px;\r\n  height: 18px;\r\n  padding: 0 6px;\r\n  border-radius: 4px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next--app .dsm-author-section-meta{\r\n  margin: 3px 0 0;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-tools{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next--app .dsm-author-chips{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next--app .dsm-author-chip{\r\n  height: 30px;\r\n  padding: 0 11px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-author-chip:hover{\r\n  border-color: var(--dshm-badge-neutral-border);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-chip.is-on{\r\n  border-color: var(--dshm-accent);\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-author-chip-count{\r\n  margin-left: 2px;\r\n  color: var(--dshm-text-3);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10px;\r\n}\n.dsh-market-next--app .dsm-author-chip.is-on .dsm-author-chip-count{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-author-sort{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-author-sort .dsm-select{\r\n  height: 30px;\r\n}\n.dsh-market-next--app .dsm-author-sort .dsm-select select{\r\n  height: 30px;\r\n  font-size: 11.5px;\r\n}\n@media (max-width: 1024px){.dsh-market-next--app .dsm-author-metrics{\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\n.dsh-market-next--app .dsm-author-metric:nth-child(3){\r\n    border-left: 0;\r\n    border-top: 1px solid var(--dshm-line);\r\n  }\n.dsh-market-next--app .dsm-author-metric:nth-child(4){\r\n    border-top: 1px solid var(--dshm-line);\r\n  }}\n@media (max-width: 720px){.dsh-market-next--app .dsm-author-hero-top{\r\n    flex-wrap: wrap;\r\n    padding: 18px 18px 16px;\r\n    gap: 13px;\r\n  }\n.dsh-market-next--app .dsm-author-actions{\r\n    width: 100%;\r\n    justify-content: flex-end;\r\n  }\n.dsh-market-next--app .dsm-author-avatar{\r\n    width: 52px;\r\n    height: 52px;\r\n    border-radius: 12px;\r\n    font-size: 23px;\r\n  }\n.dsh-market-next--app .dsm-author-name{\r\n    font-size: 24px;\r\n  }\n.dsh-market-next--app .dsm-author-metric{\r\n    padding: 12px 18px 14px;\r\n  }\n.dsh-market-next--app .dsm-author-section-head{\r\n    align-items: flex-start;\r\n  }\n.dsh-market-next--app .dsm-author-tools{\r\n    width: 100%;\r\n    justify-content: space-between;\r\n  }\n.dsh-market-next--app .dsm-author-chips{\r\n    flex-wrap: wrap;\r\n  }}\n.dsh-market-next--app .dsh-market-next__preflight{\r\n  display: grid;\r\n  gap: 5px;\r\n  margin-top: 2px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight.is-warn{\r\n  border-color: var(--dshm-badge-warn-border);\r\n  background: var(--dshm-warn-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight.is-danger{\r\n  border-color: var(--dshm-badge-danger-border);\r\n  background: var(--dshm-danger-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-state{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9.5px;\r\n  font-weight: 500;\r\n  letter-spacing: 0.03em;\r\n  padding: 1px 6px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-state.is-ok{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-state.is-warn{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-state.is-danger{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-line{\r\n  margin: 0;\r\n  font-size: 11px;\r\n  line-height: 1.55;\r\n  color: var(--dshm-text-3);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-line code{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tabs{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin: 12px 0 6px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 8px 6px;\r\n  border: 0;\r\n  border-bottom: 2px solid transparent;\r\n  background: none;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab.is-active{\r\n  color: var(--dshm-ink);\r\n  border-bottom-color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab-count{\r\n  min-width: 18px;\r\n  padding: 0 5px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9.5px;\r\n  line-height: 16px;\r\n  text-align: center;\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab.is-active .dsh-market-next__installed-tab-count{\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsh-market-next__bundle-tile--avatar{\r\n  position: relative;\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsh-market-next__bundle-avatar{\r\n  position: absolute;\r\n  inset: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  opacity: 0;\r\n  transition: opacity 160ms ease;\r\n}\n.dsh-market-next--app .dsh-market-next__bundle-avatar.is-loaded{\r\n  opacity: 1;\r\n}\n.dsh-market-next--app .dsm-set-tabs{\r\n  display: flex;\r\n  flex: none;\r\n  gap: 2px;\r\n  padding: 0 20px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-set-tab{\r\n  padding: 10px 12px 9px;\r\n  border: 0;\r\n  border-bottom: 2px solid transparent;\r\n  background: none;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-tab:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-tab.is-active{\r\n  color: var(--dshm-ink);\r\n  border-bottom-color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-about-brand{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n}\n.dsh-market-next--app .dsm-about-mark{\r\n  display: grid;\r\n  place-items: center;\r\n  width: 46px;\r\n  height: 46px;\r\n  border-radius: 13px;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next--app .dsm-about-brand strong{\r\n  display: block;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 16px;\r\n  letter-spacing: 0.08em;\r\n}\n.dsh-market-next--app .dsm-about-brand > div > span{\r\n  display: block;\r\n  margin-top: 1px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-about-desc{\r\n  margin: 0;\r\n  font-size: 12px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-about-ships{\r\n  margin: 8px 0 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-about-meta{\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 12px;\r\n  margin: 14px 0 0;\r\n}\n.dsh-market-next--app .dsm-about-meta dt{\r\n  font-size: 9.5px;\r\n  letter-spacing: 0.08em;\r\n  text-transform: uppercase;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-about-meta dd{\r\n  margin: 3px 0 0;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  color: var(--dshm-text-2);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-about-links{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 14px;\r\n  margin-top: 16px;\r\n}\n.dsh-market-next--app .dsm-about-links a{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-accent);\r\n  text-decoration: none;\r\n}\n.dsh-market-next--app .dsm-about-links a:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next--app .dsm-about-feedback{\r\n  margin-top: 16px;\r\n  padding: 12px 14px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsm-about-feedback-h{\r\n  font-size: 9.5px;\r\n  letter-spacing: 0.08em;\r\n  text-transform: uppercase;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-about-feedback-d{\r\n  margin: 6px 0 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-about-links--feedback{\r\n  margin-top: 10px;\r\n}\n.dsh-market-next--app .dsm-about .dsm-set-note{\r\n  margin-top: 16px;\r\n}\n@media (max-width: 720px){.dsh-market-next--app .dsm-about-meta{\r\n    grid-template-columns: 1fr;\r\n  }}\n.dsh-market-next--app .dsh-market-next__detail-cmd{\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr);\r\n  align-items: center;\r\n  gap: 4px 12px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-label{\r\n  margin: 0;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  min-width: 0;\r\n  padding: 3px 4px 3px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-code{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  white-space: pre;\r\n  padding: 3px 0;\r\n  scrollbar-width: none;\r\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text);\r\n  user-select: text;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-code::-webkit-scrollbar{\r\n  height: 0;\r\n  width: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-copy{\r\n  flex: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 24px;\r\n  height: 24px;\r\n  padding: 0;\r\n  border: 1px solid transparent;\r\n  border-radius: 5px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-copy:hover{\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-copy.is-done{\r\n  border-color: var(--dshm-success);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-none{\r\n  grid-column: 2;\r\n  margin: 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 16px;\r\n\r\n  min-height: 0;\r\n  padding: 22px 26px 88px;\r\n}\n.dsh-market-next--app .dsm-acc-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  max-width: 880px;\r\n}\n.dsh-market-next--app .dsm-acc-head-copy{\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-acc-status{\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 22px;\r\n  padding: 0 9px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n  font-size: 11px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-acc-status i{\r\n  width: 5px;\r\n  height: 5px;\r\n  border-radius: 50%;\r\n  background: currentColor;\r\n}\n.dsh-market-next--app .dsm-acc-status.is-in{\r\n  border-color: var(--dshm-badge-ok-border);\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-acc-title{\r\n  margin: 0;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 21px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.01em;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-subtitle{\r\n  margin: 6px 0 0;\r\n  font-size: 12.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-hero{\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);\r\n  max-width: 880px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 18px;\r\n  background: var(--dshm-surface);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-acc-ink{\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 22px;\r\n  padding: 26px 28px 22px;\r\n  background: var(--dshm-hero-bg);\r\n  color: var(--dshm-hero-text);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-acc-orbit{\r\n  position: absolute;\r\n  right: -74px;\r\n  bottom: -86px;\r\n  width: 280px;\r\n  height: 280px;\r\n  color: var(--dshm-hero-art);\r\n  opacity: 0.42;\r\n  pointer-events: none;\r\n}\n.dsh-market-next--app .dsm-acc-ink-top{\r\n  position: relative;\r\n  z-index: 1;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 9px;\r\n  font-size: 10.5px;\r\n  font-weight: 500;\r\n  letter-spacing: 0.14em;\r\n  text-transform: uppercase;\r\n  color: var(--dshm-hero-muted);\r\n}\n.dsh-market-next--app .dsm-acc-ink-mark{\r\n  display: grid;\r\n  flex: 0 0 auto;\r\n  place-items: center;\r\n  width: 24px;\r\n  height: 24px;\r\n}\n.dsh-market-next--app .dsm-acc-ink-body{\r\n  position: relative;\r\n  z-index: 1;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  margin-top: 4px;\r\n}\n.dsh-market-next--app .dsm-acc-ink-title{\r\n  margin: 0;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 24px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.015em;\r\n  color: var(--dshm-hero-text);\r\n}\n.dsh-market-next--app .dsm-acc-ink-title em{\r\n  font-style: normal;\r\n  color: var(--dshm-hero-art);\r\n}\n.dsh-market-next--app .dsm-acc-ink-lead{\r\n  max-width: 36ch;\r\n  margin: 0;\r\n  font-size: 12px;\r\n  line-height: 1.65;\r\n  color: var(--dshm-hero-muted);\r\n}\n.dsh-market-next--app .dsm-acc-feats{\r\n  display: grid;\r\n  gap: 9px;\r\n  margin: 10px 0 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next--app .dsm-acc-feats li{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 9px;\r\n}\n.dsh-market-next--app .dsm-acc-feat-ic{\r\n  display: grid;\r\n  flex: 0 0 auto;\r\n  place-items: center;\r\n  width: 22px;\r\n  height: 22px;\r\n  border: 1px solid var(--dshm-hero-line);\r\n  border-radius: 6px;\r\n  background: rgba(255, 255, 255, 0.04);\r\n  color: var(--dshm-hero-art);\r\n}\n.dsh-market-next--app .dsm-acc-feats b{\r\n  display: block;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  color: var(--dshm-hero-text);\r\n}\n.dsh-market-next--app .dsm-acc-feats div > span{\r\n  display: block;\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-hero-muted);\r\n}\n.dsh-market-next--app .dsm-acc-ink-foot{\r\n  position: relative;\r\n  z-index: 1;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-width: 0;\r\n  margin-top: auto;\r\n  padding-top: 14px;\r\n  border-top: 1px solid var(--dshm-hero-line);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-hero-dim);\r\n}\n.dsh-market-next--app .dsm-acc-ink-dot{\r\n  flex: 0 0 auto;\r\n  width: 5px;\r\n  height: 5px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-hero-ok);\r\n}\n.dsh-market-next--app .dsm-acc-ink-url{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  font-family: var(--dshm-mono);\r\n  color: var(--dshm-hero-muted);\r\n}\n.dsh-market-next--app .dsm-acc-auth{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 16px;\r\n  min-width: 0;\r\n  padding: 22px 24px 18px;\r\n}\n.dsh-market-next--app .dsm-acc-auth-top{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n}\n.dsh-market-next--app .dsm-acc-auth-eyebrow{\r\n  font-size: 10.5px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.14em;\r\n  text-transform: uppercase;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-auth-secure{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-seg{\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 3px;\r\n  padding: 4px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsm-acc-seg-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 6px;\r\n  height: 34px;\r\n  padding: 0 8px;\r\n  border: 1px solid transparent;\r\n  border-radius: 9px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;\r\n}\n.dsh-market-next--app .dsm-acc-seg-btn:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-seg-btn[aria-selected='true']{\r\n  border-color: var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), 0.07);\r\n}\n.dsh-market-next--app .dsm-acc-seg-btn:focus-visible{\r\n  outline: 0;\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-acc-pane{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  min-height: 137px;\r\n  margin: 0;\r\n}\n.dsh-market-next--app .dsm-acc-pane-title{\r\n  margin: 0;\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-pane-lead{\r\n  margin: 0;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-pane-note{\r\n  margin: 0;\r\n  font-size: 11px;\r\n  line-height: 1.55;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-input-wrap{\r\n  position: relative;\r\n  display: flex;\r\n  align-items: center;\r\n}\n.dsh-market-next--app .dsm-acc-input-wrap > svg{\r\n  position: absolute;\r\n  left: 11px;\r\n  color: var(--dshm-text-3);\r\n  pointer-events: none;\r\n}\n.dsh-market-next--app .dsm-acc-input-wrap .dsm-acc-input{\r\n  width: 100%;\r\n  height: 40px;\r\n  padding-left: 32px;\r\n  border-radius: 10px;\r\n}\n.dsh-market-next--app .dsm-acc-btn--block{\r\n  width: 100%;\r\n  justify-content: center;\r\n}\n.dsh-market-next--app .dsm-acc-btn--lg{\r\n  height: 40px;\r\n  padding: 0 16px;\r\n  border-radius: 10px;\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next--app .dsm-acc-auth-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 14px;\r\n  margin-top: auto;\r\n  padding-top: 14px;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-acc-foot-copy{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-acc-foot-copy b{\r\n  font-size: 11.5px;\r\n  font-weight: 500;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-foot-copy span{\r\n  font-size: 10.5px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-connect{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  max-width: 880px;\r\n  padding: 9px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-connect-label{\r\n  font-weight: 500;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-connect-tag{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  height: 17px;\r\n  padding: 0 6px;\r\n  border: 1px solid var(--dshm-badge-ok-border);\r\n  border-radius: 4px;\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n  font-size: 10px;\r\n  font-weight: 500;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next--app .dsm-acc-connect-tag.is-warn{\r\n  border-color: var(--dshm-badge-warn-border);\r\n  background: var(--dshm-warn-soft);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-acc-connect-url{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-connect-hint{\r\n  margin-left: auto;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-band{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n  max-width: 880px;\r\n  padding: 14px 18px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-left: 3px solid var(--dshm-accent);\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-acc-avatar{\r\n  display: grid;\r\n  flex: 0 0 auto;\r\n  place-items: center;\r\n  width: 40px;\r\n  height: 40px;\r\n  border-radius: 11px;\r\n  background: var(--dshm-hero-bg);\r\n  color: var(--dshm-hero-text);\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next--app .dsm-acc-ident{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-acc-ident-top{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-acc-handle{\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-pill{\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  height: 17px;\r\n  padding: 0 6px;\r\n  border: 1px solid var(--dshm-badge-ok-border);\r\n  border-radius: 999px;\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n  font-size: 10px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next--app .dsm-acc-ident-meta{\r\n  margin: 4px 0 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-sync-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n}\n.dsh-market-next--app .dsm-acc-sync-state{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-acc-sync-state b{\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-state-dot{\r\n  flex: 0 0 auto;\r\n  width: 7px;\r\n  height: 7px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-state-dot.is-ok{\r\n  background: var(--dshm-success);\r\n  box-shadow: 0 0 0 3px var(--dshm-success-soft);\r\n}\n.dsh-market-next--app .dsm-acc-state-dot.is-pending{\r\n  background: var(--dshm-warn);\r\n  box-shadow: 0 0 0 3px var(--dshm-warn-soft);\r\n}\n.dsh-market-next--app .dsm-acc-sync-when{\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-acc-sync-toggle{\r\n  display: flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-stats{\r\n  display: grid;\r\n  grid-template-columns: repeat(6, minmax(0, 1fr));\r\n  gap: 1px;\r\n  margin-top: 14px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-line);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-acc-stat{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  padding: 10px 12px;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-acc-stat b{\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  font-variant-numeric: tabular-nums;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-stat span{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-sync-actions{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: 14px;\r\n}\n.dsh-market-next--app .dsm-acc-sync-check{\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsm-acc-sync-note{\r\n  margin-top: 12px;\r\n}\n.dsh-market-next--app .dsm-acc-pair{\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);\r\n  gap: 16px;\r\n  align-items: start;\r\n  max-width: 880px;\r\n}\n.dsh-market-next--app .dsm-acc-pair > .dsm-acc-card{\r\n  max-width: none;\r\n}\n.dsh-market-next--app .dsm-acc-lead{\r\n  margin: 0;\r\n  font-size: 12.5px;\r\n  line-height: 1.65;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-card{\r\n  max-width: 880px;\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-acc-card-head{\r\n  display: flex;\r\n  align-items: baseline;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n}\n.dsh-market-next--app .dsm-acc-card-title{\r\n  margin: 0 0 8px;\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.01em;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-card-head .dsm-acc-card-title{\r\n  margin-bottom: 10px;\r\n}\n.dsh-market-next--app .dsm-acc-hint{\r\n  font-size: 11.5px;\r\n  line-height: 1.55;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 32px;\r\n  padding: 0 13px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;\r\n}\n.dsh-market-next--app .dsm-acc-btn:hover:not(:disabled){\r\n  border-color: var(--dshm-text-3);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsm-acc-btn:active:not(:disabled){\r\n  transform: translateY(0.5px);\r\n}\n.dsh-market-next--app .dsm-acc-btn:focus-visible{\r\n  outline: 0;\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-acc-btn:disabled{\r\n  opacity: 0.5;\r\n  cursor: not-allowed;\r\n}\n.dsh-market-next--app .dsm-acc-btn--primary{\r\n  border-color: var(--dshm-btn);\r\n  background: var(--dshm-btn);\r\n  color: var(--dshm-btn-text);\r\n}\n.dsh-market-next--app .dsm-acc-btn--primary:hover:not(:disabled){\r\n  border-color: var(--dshm-btn-hover);\r\n  background: var(--dshm-btn-hover);\r\n}\n.dsh-market-next--app .dsm-acc-btn--ghost{\r\n  border-color: transparent;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-btn--ghost:hover:not(:disabled){\r\n  border-color: var(--dshm-line);\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-btn--danger{\r\n  border-color: var(--dshm-danger);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsm-acc-btn--danger:hover:not(:disabled){\r\n  background: var(--dshm-danger-soft);\r\n}\n.dsh-market-next--app .dsm-acc-actions{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\n.dsh-market-next--app .dsm-acc-card > .dsm-acc-actions{\r\n  margin-top: 12px;\r\n}\n.dsh-market-next--app .dsm-acc-field{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n}\n.dsh-market-next--app .dsm-acc-field-label{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-input{\r\n  height: 34px;\r\n  padding: 0 10px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next--app .dsm-acc-input:focus-visible{\r\n  outline: 0;\r\n  border-color: var(--dshm-accent);\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-acc-switch{\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n  width: 36px;\r\n  height: 21px;\r\n  padding: 0;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 11px;\r\n  background: var(--dshm-surface-2);\r\n  cursor: pointer;\r\n  transition: background 140ms ease, border-color 140ms ease;\r\n}\n.dsh-market-next--app .dsm-acc-switch-dot{\r\n  position: absolute;\r\n  top: 2px;\r\n  left: 2px;\r\n  width: 15px;\r\n  height: 15px;\r\n  border-radius: 50%;\r\n\r\n  background: var(--dshm-text-3);\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), 0.18);\r\n  transition: transform 140ms ease, background 140ms ease;\r\n}\n.dsh-market-next--app .dsm-acc-switch.is-on{\r\n  border-color: var(--dshm-btn);\r\n  background: var(--dshm-btn);\r\n}\n.dsh-market-next--app .dsm-acc-switch.is-on .dsm-acc-switch-dot{\r\n  transform: translateX(15px);\r\n  background: var(--dshm-btn-text);\r\n}\n.dsh-market-next--app .dsm-acc-switch:focus-visible{\r\n  outline: 0;\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-acc-switch:disabled{\r\n  opacity: 0.5;\r\n  cursor: not-allowed;\r\n}\n.dsh-market-next--app .dsm-acc-rows{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1px;\r\n  margin: 10px 0 0;\r\n  padding: 0;\r\n  list-style: none;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-line);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-acc-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 8px 11px;\r\n  background: var(--dshm-surface);\r\n  font-size: 12px;\r\n}\n.dsh-market-next--app .dsm-acc-row.is-static{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-row.is-conflict{\r\n  box-shadow: inset 3px 0 0 var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-acc-row-check{\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 16px;\r\n}\n.dsh-market-next--app .dsm-acc-row-check input{\r\n  width: 14px;\r\n  height: 14px;\r\n  margin: 0;\r\n  accent-color: var(--dshm-accent);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-acc-row-check input:disabled{\r\n  cursor: default;\r\n  opacity: 0.4;\r\n}\n.dsh-market-next--app .dsm-acc-row-name{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-row-version{\r\n  flex: 0 0 auto;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-row-hold{\r\n  flex: 0 0 auto;\r\n  max-width: 210px;\r\n  text-align: right;\r\n}\n.dsh-market-next--app .dsm-acc-tag{\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  height: 18px;\r\n  padding: 0 6px;\r\n  border: 1px solid var(--dshm-badge-neutral-border);\r\n  border-radius: 4px;\r\n  background: var(--dshm-badge-bg);\r\n  color: var(--dshm-badge-text);\r\n  font-size: 10.5px;\r\n  font-weight: 500;\r\n  letter-spacing: 0.02em;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-acc-tag--add{\r\n  border-color: var(--dshm-badge-ok-border);\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-acc-tag--remove{\r\n  border-color: var(--dshm-badge-danger-border);\r\n  background: var(--dshm-danger-soft);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsm-acc-tag--version{\r\n  border-color: var(--dshm-note-border);\r\n  background: var(--dshm-note-bg);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-acc-tag--enable,.dsh-market-next--app .dsm-acc-tag--disable{\r\n  border-color: var(--dshm-badge-warn-border);\r\n  background: var(--dshm-warn-soft);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-acc-tag--favorite{\r\n  border-color: var(--dshm-eco-border);\r\n  background: var(--dshm-eco-bg);\r\n  color: var(--dshm-eco-text);\r\n}\n.dsh-market-next--app .dsm-acc-tag--local-only{\r\n  border-style: dashed;\r\n}\n.dsh-market-next--app .dsm-acc-tag--warn,.dsh-market-next--app .dsm-acc-tag--conflict{\r\n  border-color: var(--dshm-badge-warn-border);\r\n  background: var(--dshm-warn-soft);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-acc-callout{\r\n  margin: 10px 0 0;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-note-border);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-note-bg);\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-callout--warn{\r\n  border-color: var(--dshm-badge-warn-border);\r\n  background: var(--dshm-warn-soft);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-acc-callout-title{\r\n  display: block;\r\n  margin-bottom: 3px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-acc-note{\r\n  margin: 8px 0 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-note--ok{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-acc-note--warn{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-acc-note--danger{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsm-acc-progress{\r\n  margin: 10px 0 0;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-devices{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1px;\r\n  margin: 10px 0 0;\r\n  padding: 0;\r\n  list-style: none;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-line);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-acc-device{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 9px 11px;\r\n  background: var(--dshm-surface);\r\n  font-size: 12px;\r\n}\n.dsh-market-next--app .dsm-acc-device.is-current{\r\n  box-shadow: inset 3px 0 0 var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-acc-device-name{\r\n  display: inline-flex;\r\n  flex: 1 1 auto;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-device-seen{\r\n  flex: 0 0 auto;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-url{\r\n  margin: 8px 0 0;\r\n  padding: 8px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-sm);\r\n  background: var(--dshm-surface-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-2);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-acc-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  width: fit-content;\r\n  margin-top: 12px;\r\n  color: var(--dshm-accent);\r\n  font-size: 12px;\r\n  text-decoration: none;\r\n}\n.dsh-market-next--app .dsm-acc-link:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next--app .dsm-acc-sync{\r\n  display: flex;\r\n  flex-direction: column;\r\n}\n.dsh-market-next--app .dsm-acc-modal-backdrop{\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 40;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n  background: var(--dshm-scrim);\r\n}\n.dsh-market-next--app .dsm-acc-modal{\r\n  display: flex;\r\n  flex-direction: column;\r\n  width: min(520px, 100%);\r\n  max-height: min(78vh, 620px);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-surface);\r\n  box-shadow: 0 18px 48px rgba(var(--dshm-shadow), 0.28);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-acc-modal-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  padding: 16px 18px 10px;\r\n}\n.dsh-market-next--app .dsm-acc-modal-heading{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-acc-modal-title{\r\n  margin: 0;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-modal-lead{\r\n  margin: 6px 0 0;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-acc-modal-x{\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 26px;\r\n  height: 26px;\r\n  padding: 0;\r\n  border: 1px solid transparent;\r\n  border-radius: 5px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-acc-modal-x:hover{\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-acc-modal .dsm-acc-modal-body{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  padding: 0 18px 14px;\r\n  overflow-y: auto;\r\n}\n.dsh-market-next--app .dsm-acc-modal-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  padding: 12px 18px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsm-acc-conflict-list{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next--app .dsm-acc-conflict-row{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  padding: 10px 11px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsm-acc-conflict-name{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-acc-choice{\r\n  display: flex;\r\n  gap: 8px;\r\n}\n.dsh-market-next--app .dsm-acc-choice-btn{\r\n  display: flex;\r\n  flex: 1 1 0;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  padding: 7px 9px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: var(--dshm-r-sm);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-acc-choice-btn:hover{\r\n  border-color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-choice-btn.is-on{\r\n  border-color: var(--dshm-accent);\r\n  background: var(--dshm-accent-soft);\r\n  box-shadow: inset 0 0 0 1px var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-acc-choice-btn:focus-visible{\r\n  outline: 0;\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-acc-choice-label{\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-acc-choice-value{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-index-line--credit{\r\n  font-size: 10.5px;\r\n  line-height: 1.5;\r\n}\n@media (max-width: 720px){.dsh-market-next--app .dsm-acc{\r\n      padding: 16px 14px 84px;\r\n    }\n.dsh-market-next--app .dsm-acc-hero{\r\n      grid-template-columns: minmax(0, 1fr);\r\n    }\n.dsh-market-next--app .dsm-acc-ink{\r\n      padding: 22px 20px 18px;\r\n    }\n.dsh-market-next--app .dsm-acc-orbit{\r\n      right: -96px;\r\n      bottom: -110px;\r\n      width: 240px;\r\n      height: 240px;\r\n    }\n.dsh-market-next--app .dsm-acc-ink-title{\r\n      font-size: 21px;\r\n    }\n.dsh-market-next--app .dsm-acc-auth{\r\n      padding: 18px 18px 16px;\r\n    }\n.dsh-market-next--app .dsm-acc-pane{\r\n      min-height: 0;\r\n    }\n.dsh-market-next--app .dsm-acc-stats{\r\n      grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    }\n.dsh-market-next--app .dsm-acc-pair{\r\n      grid-template-columns: minmax(0, 1fr);\r\n    }\n.dsh-market-next--app .dsm-acc-band{\r\n      flex-wrap: wrap;\r\n    }\n.dsh-market-next--app .dsm-acc-connect-hint{\r\n      margin-left: 0;\r\n    }\n.dsh-market-next--app .dsm-acc-sync-head{\r\n      flex-direction: column;\r\n      align-items: flex-start;\r\n      gap: 10px;\r\n    }\n.dsh-market-next--app .dsm-acc-sync-check{\r\n      margin-left: 0;\r\n    }\n.dsh-market-next--app .dsm-acc-row{\r\n      flex-wrap: wrap;\r\n    }\n.dsh-market-next--app .dsm-acc-row-name{\r\n      flex-basis: calc(100% - 26px);\r\n    }\n.dsh-market-next--app .dsm-acc-row-hold{\r\n      max-width: none;\r\n      text-align: left;\r\n    }\n.dsh-market-next--app .dsm-acc-applybar{\r\n      flex-direction: column;\r\n      align-items: stretch;\r\n    }\n.dsh-market-next--app .dsm-acc-applybar .dsm-acc-btn{\r\n      justify-content: center;\r\n    }\n.dsh-market-next--app .dsm-acc-modal-backdrop{\r\n      padding: 12px;\r\n    }}\n@media (prefers-reduced-motion: reduce){.dsh-market-next--app .dsm-acc-btn,.dsh-market-next--app .dsm-account,.dsh-market-next--app .dsm-acc-switch,.dsh-market-next--app .dsm-acc-switch-dot,.dsh-market-next--app .dsm-acc-seg-btn{\r\n      transition: none;\r\n    }}";

    // src/styles/panel.css
    var panel_default = ".dsh-market-next{\r\n  \r\n  --dshm-bg: #f3f4f6;\r\n  --dshm-surface: #ffffff;\r\n  --dshm-surface-2: #fafbfc;\r\n  --dshm-plate: #fcfcfd;\r\n  --dshm-text: #11151c;\r\n  --dshm-text-2: #3f4854;\r\n  --dshm-text-3: #626a76;\r\n  --dshm-line: #e3e6eb;\r\n  --dshm-line-hi: #cdd3dc;\r\n  --dshm-accent: #2a46c4;\r\n  --dshm-accent-text: #1d36a2;\r\n  --dshm-accent-soft: #eef1fc;\r\n  --dshm-success: #0f6b4f;\r\n  --dshm-success-soft: #e9f4ef;\r\n  --dshm-warn: #8a5300;\r\n  --dshm-warn-soft: #fbf1e3;\r\n  --dshm-danger: #a3341f;\r\n  --dshm-danger-soft: #fbedea;\r\n  --dshm-idle: #8a929e;\r\n  --dshm-violet: #5b4bc4;\r\n  --dshm-cyan: #0e7490;\r\n  --dshm-star: #a9791a;\r\n  --dshm-heart: #df3b57;\r\n  --dshm-side: #ffffff;\r\n  --dshm-side-sep: #e3e6eb;\r\n  --dshm-nav-active: #eef1fc;\r\n  --dshm-nav-active-text: #1d36a2;\r\n  --dshm-num: #626a76;\r\n  --dshm-hero-bg: #14181f;\r\n  --dshm-hero-line: rgba(255, 255, 255, 0.09);\r\n  --dshm-hero-text: #f6f8fb;\r\n  --dshm-hero-muted: #a9b3c2;\r\n  --dshm-hero-dim: #8d98a8;\r\n  --dshm-hero-chip: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-ok: #9bd8bd;\r\n  --dshm-hero-btn-bg: #f5f7fa;\r\n  --dshm-hero-btn-fg: #11151c;\r\n  --dshm-hero-border: rgba(255, 255, 255, 0.26);\r\n  --dshm-hero-outline-hover: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-art: #8fa2ff;\r\n  --dshm-hero-dot: #55606f;\r\n  --dshm-hero-warn: #f3c969;\r\n  --dshm-hero-bad: #ff9f8f;\r\n  --dshm-badge-bg: #f4f5f7;\r\n  --dshm-badge-text: #4c5561;\r\n  --dshm-badge-ok-border: #d3e8df;\r\n  --dshm-badge-warn-border: #f0e0c7;\r\n  --dshm-badge-danger-border: #e9c9c1;\r\n  --dshm-badge-neutral-border: #e6e9ed;\r\n  --dshm-eco-bg: #f4f1fb;\r\n  --dshm-eco-border: #e4dcf5;\r\n  --dshm-eco-text: #5b4bc4;\r\n  --dshm-hero-eco: #c4b5fd;\r\n  --dshm-avatar-bg: #e8ebf2;\r\n  --dshm-avatar-border: #dce1e9;\r\n  --dshm-hero-meta: #b9c2ce;\r\n  --dshm-installed-border: #cbe5da;\r\n  --dshm-note-bg: #f6f8fd;\r\n  --dshm-note-border: #e1e7f7;\r\n  --dshm-switch-off: #d9dde4;\r\n  --dshm-update: #2a46c4;\r\n  --dshm-update-hover: #1d36a2;\r\n  --dshm-btn: #11151c;\r\n  --dshm-btn-hover: #242b36;\r\n  --dshm-btn-text: #ffffff;\r\n  --dshm-card-hover: #d5dae2;\r\n  --dshm-focus: rgba(42, 70, 196, 0.12);\r\n  --dshm-skel: #e9ecf0;\r\n  --dshm-skel-hi: #f5f7fa;\r\n  --dshm-scrim: rgba(17, 21, 28, 0.44);\r\n  --dshm-font-display: 'Bahnschrift', 'DIN Alternate', 'Helvetica Neue', 'Segoe UI', sans-serif;\r\n  --dshm-r-sm: 6px;\r\n  --dshm-r-md: 10px;\r\n  --dshm-r-lg: 14px;\r\n  --dshm-mono: ui-monospace, 'Cascadia Mono', 'SF Mono', Consolas, 'Liberation Mono', monospace;\r\n  --dshm-shadow: 17, 21, 28;\r\n  --dshm-shadow-k: 0.06;\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']),.dsh-market-next[data-dshm-theme='dark']{\r\n  --dshm-bg: #0b0d11;\r\n  --dshm-surface: #12161c;\r\n  --dshm-surface-2: #171b22;\r\n  --dshm-plate: #0f1319;\r\n  --dshm-text: #e9ecf1;\r\n  --dshm-text-2: #aab2bd;\r\n  --dshm-text-3: #7e8792;\r\n  --dshm-line: #232933;\r\n  --dshm-line-hi: #323a46;\r\n  --dshm-accent: #7c8cff;\r\n  --dshm-accent-text: #a3afff;\r\n  --dshm-accent-soft: #1c2340;\r\n  --dshm-success: #4bc79a;\r\n  --dshm-success-soft: #122a22;\r\n  --dshm-warn: #d9a64a;\r\n  --dshm-warn-soft: #2a2112;\r\n  --dshm-danger: #e5795f;\r\n  --dshm-danger-soft: #2c1a15;\r\n  --dshm-idle: #7e8792;\r\n  --dshm-violet: #a78bfa;\r\n  --dshm-cyan: #22d3ee;\r\n  --dshm-star: #d8a53a;\r\n  --dshm-heart: #ff6b81;\r\n  --dshm-side: #0e1116;\r\n  --dshm-side-sep: #232933;\r\n  --dshm-nav-active: #1c2340;\r\n  --dshm-nav-active-text: #a3afff;\r\n  --dshm-num: #7e8792;\r\n  --dshm-hero-bg: #0f1319;\r\n  --dshm-hero-line: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-text: #f6f8fb;\r\n  --dshm-hero-muted: #b6bec9;\r\n  --dshm-hero-dim: #8b95a2;\r\n  --dshm-hero-chip: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-ok: #8edcb6;\r\n  --dshm-hero-btn-bg: #f5f7fa;\r\n  --dshm-hero-btn-fg: #11151c;\r\n  --dshm-hero-border: rgba(255, 255, 255, 0.26);\r\n  --dshm-hero-outline-hover: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-art: #8fa2ff;\r\n  --dshm-hero-dot: #6b7686;\r\n  --dshm-hero-warn: #f3c969;\r\n  --dshm-hero-bad: #ff9f8f;\r\n  --dshm-badge-bg: #1a1f27;\r\n  --dshm-badge-text: #aab1bb;\r\n  --dshm-badge-ok-border: #23443a;\r\n  --dshm-badge-warn-border: #4a3a1c;\r\n  --dshm-badge-danger-border: #4a2a24;\r\n  --dshm-badge-neutral-border: #2b323c;\r\n  --dshm-eco-bg: #201a33;\r\n  --dshm-eco-border: #332a4d;\r\n  --dshm-eco-text: #c4b5fd;\r\n  --dshm-hero-eco: #c4b5fd;\r\n  --dshm-avatar-bg: #1a1f27;\r\n  --dshm-avatar-border: #2b323c;\r\n  --dshm-hero-meta: #b9c2ce;\r\n  --dshm-installed-border: #2a5545;\r\n  --dshm-note-bg: #151b2b;\r\n  --dshm-note-border: #263149;\r\n  --dshm-switch-off: #2b323d;\r\n  --dshm-update: #5462e8;\r\n  --dshm-update-hover: #6573f0;\r\n  --dshm-btn: #e9ecf1;\r\n  --dshm-btn-hover: #ffffff;\r\n  --dshm-btn-text: #0b0d11;\r\n  --dshm-card-hover: #3a4250;\r\n  --dshm-focus: rgba(124, 140, 255, 0.2);\r\n  --dshm-skel: #171c23;\r\n  --dshm-skel-hi: #20262f;\r\n  --dshm-scrim: rgba(0, 0, 0, 0.58);\r\n  --dshm-shadow: 0, 0, 0;\r\n  --dshm-shadow-k: 0.7;\r\n}\n.dsh-market-next{\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 0;\r\n  height: 100%;\r\n  padding: 20px 24px 12px;\r\n  gap: 16px;\r\n  color: var(--dshm-text);\r\n  background: var(--dshm-bg);\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n  overflow-y: auto;\r\n  \r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__toolbar{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__toolbar-row{\r\n  display: flex;\r\n  gap: 10px;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__segmented{\r\n  display: inline-flex;\r\n  padding: 3px;\r\n  gap: 2px;\r\n  border-radius: 9px;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__segment{\r\n  appearance: none;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-weight: 500;\r\n  padding: 5px 14px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__segment:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__segment--active{\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 8%);\r\n}\n.dsh-market-next__segment-count{\r\n  font-size: 11px;\r\n  padding: 0 5px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__order{\r\n  display: inline-flex;\r\n  padding: 3px;\r\n  gap: 2px;\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__order-item{\r\n  appearance: none;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-weight: 500;\r\n  padding: 5px 13px;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  transition: background 0.12s ease, color 0.12s ease, box-shadow 0.12s ease;\r\n}\n.dsh-market-next__order-item:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__order-item--active{\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font-weight: 600;\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), calc(0.18 * var(--dshm-shadow-k)));\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']) .dsh-market-next__order-item--active,.dsh-market-next[data-dshm-theme='dark'] .dsh-market-next__order-item--active{\r\n  background: var(--dshm-surface-2);\r\n  box-shadow:\r\n    inset 0 1px 0 rgb(255 255 255 / 7%),\r\n    0 1px 2px rgba(var(--dshm-shadow), calc(0.5 * var(--dshm-shadow-k)));\r\n}\n.dsh-market-next__search-wrap{\r\n  position: relative;\r\n  \r\n  flex: 0 1 260px;\r\n  min-width: 160px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next__placeholder{\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  flex: 1;\r\n  min-height: 220px;\r\n  padding: 24px;\r\n  border: 1px dashed var(--dshm-line-hi);\r\n  border-radius: 16px;\r\n  text-align: center;\r\n}\n.dsh-market-next__placeholder-title{\r\n  margin: 0;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n}\n.dsh-market-next__input{\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  padding: 8px 12px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n}\n.dsh-market-next__input:focus{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: -1px;\r\n}\n.dsh-market-next__search-icon{\r\n  position: absolute;\r\n  left: 11px;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n  color: var(--dshm-text-2);\r\n  pointer-events: none;\r\n}\n.dsh-market-next__search{\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  padding: 8px 12px 8px 33px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 9px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n}\n.dsh-market-next__search:focus{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: -1px;\r\n}\n.dsh-market-next__search::-webkit-search-cancel-button{\r\n  cursor: pointer;\r\n}\n.dsh-market-next__icon-button{\r\n  position: relative;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 32px;\r\n  height: 32px;\r\n  flex: 0 0 auto;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n}\n.dsh-market-next__icon-button:hover:not(:disabled){\r\n  color: var(--dshm-text);\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next__icon-button--active{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n}\n.dsh-market-next__icon-button:disabled{\r\n  opacity: 0.55;\r\n  cursor: default;\r\n}\n.dsh-market-next__dot-badge{\r\n  position: absolute;\r\n  top: -5px;\r\n  right: -5px;\r\n  min-width: 15px;\r\n  height: 15px;\r\n  padding: 0 3px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-accent);\r\n  color: var(--dshm-bg);\r\n  font-size: 10px;\r\n  line-height: 15px;\r\n  text-align: center;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__spin{\r\n  animation: dsh-market-next-spin 0.9s linear infinite;\r\n}\n@keyframes dsh-market-next-spin{\r\n  to {\r\n    transform: rotate(360deg);\r\n  }\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__spin{\r\n    animation: none;\r\n  }}\n.dsh-market-next__pills{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  padding-bottom: 2px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__pill{\r\n  appearance: none;\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  border: 1px solid transparent;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  padding: 5px 13px;\r\n  border-radius: 999px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  transition: background 0.12s ease, border-color 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__pill:hover{\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__pill:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__pill--active{\r\n  background: var(--dshm-surface-2);\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n  font-weight: 600;\r\n}\n.dsh-market-next__toolbar-meta{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__dot{\r\n  opacity: 0.5;\r\n}\n.dsh-market-next__stale{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next__button{\r\n  appearance: none;\r\n  border: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  padding: 5px 10px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__button:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next__button:disabled{\r\n  opacity: 0.55;\r\n  cursor: default;\r\n}\n.dsh-market-next__button--primary{\r\n  background: var(--dshm-text);\r\n  border-color: var(--dshm-text);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next__button--primary:hover:not(:disabled){\r\n  background: var(--dshm-text);\r\n  border-color: var(--dshm-text);\r\n  opacity: 0.88;\r\n}\n.dsh-market-next__button--danger{\r\n  color: var(--dshm-danger);\r\n  border-color: var(--dshm-danger);\r\n}\n.dsh-market-next__sentinel{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  min-height: 44px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__spinner{\r\n  width: 16px;\r\n  height: 16px;\r\n  border-radius: 50%;\r\n  border: 2px solid var(--dshm-line-hi);\r\n  border-top-color: var(--dshm-accent);\r\n  animation: dsh-market-next-spin 0.7s linear infinite;\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__spinner{\r\n    animation: none;\r\n    border-top-color: var(--dshm-line-hi);\r\n  }}\n.dsh-market-next__more{\r\n  align-self: center;\r\n  margin: 10px 0 14px;\r\n  padding: 7px 20px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__more:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__filters{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 9px;\r\n  padding: 12px 14px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next__facet-group{\r\n  display: flex;\r\n  gap: 12px;\r\n  align-items: baseline;\r\n}\n.dsh-market-next__facet-label{\r\n  flex: 0 0 120px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__facet-values{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 5px;\r\n}\n.dsh-market-next__chip{\r\n  appearance: none;\r\n  border: 1px solid var(--dshm-line);\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  padding: 2px 10px;\r\n  border-radius: 999px;\r\n  cursor: pointer;\r\n  text-transform: capitalize;\r\n}\n.dsh-market-next__chip--active{\r\n  background: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next__chip--active:hover{\r\n  background: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next__filters-foot{\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  gap: 10px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  padding-top: 9px;\r\n}\n.dsh-market-next__check{\r\n  display: flex;\r\n  gap: 6px;\r\n  align-items: center;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__featured{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  flex: 0 0 auto;\r\n  padding: 2px 0 14px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__featured-head{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 10px;\r\n}\n.dsh-market-next__featured-head h2{\r\n  margin: 0;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next__refresh-link{\r\n  margin-left: auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  appearance: none;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  padding: 3px 6px;\r\n  border-radius: 6px;\r\n  cursor: pointer;\r\n  transition: color 0.12s ease, background 0.12s ease;\r\n}\n.dsh-market-next__refresh-link:hover:not(:disabled){\r\n  color: var(--dshm-accent);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__refresh-link:disabled{\r\n  opacity: 0.6;\r\n  cursor: default;\r\n}\n.dsh-market-next__featured-grid{\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(268px, 1fr));\r\n  gap: 12px;\r\n}\n.dsh-market-next__grid{\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(268px, 1fr));\r\n  gap: 12px;\r\n  align-content: start;\r\n}\n.dsh-market-next__card{\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 11px;\r\n  padding: 16px 16px 13px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 16px;\r\n  background: var(--dshm-surface);\r\n  cursor: pointer;\r\n  text-align: left;\r\n  min-width: 0;\r\n  \r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 6%), 0 10px 24px -18px rgb(0 0 0 / 22%);\r\n  transition: border-color 0.12s ease, box-shadow 0.12s ease, transform 0.12s ease;\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']) .dsh-market-next__card,.dsh-market-next[data-dshm-theme='dark'] .dsh-market-next__card{\r\n  box-shadow:\r\n    inset 0 1px 0 rgb(255 255 255 / 6%),\r\n    0 1px 2px rgb(0 0 0 / 32%),\r\n    0 12px 26px -18px rgb(0 0 0 / 48%);\r\n}\n.dsh-market-next__card:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  box-shadow: 0 2px 4px rgb(0 0 0 / 8%), 0 16px 32px -20px rgb(0 0 0 / 30%);\r\n  transform: translateY(-1px);\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']) .dsh-market-next__card:hover,.dsh-market-next[data-dshm-theme='dark'] .dsh-market-next__card:hover{\r\n  box-shadow:\r\n    inset 0 1px 0 rgb(255 255 255 / 8%),\r\n    0 2px 6px rgb(0 0 0 / 38%),\r\n    0 16px 32px -20px rgb(0 0 0 / 55%);\r\n}\n.dsh-market-next__card:focus-visible{\r\n  outline: none;\r\n  border-color: var(--dshm-accent);\r\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dshm-accent) 24%, transparent), 0 1px 2px rgb(0 0 0 / 6%);\r\n}\n@supports not (color: color-mix(in srgb, red 50%, blue)){.dsh-market-next__card:focus-visible{\r\n    outline: 2px solid var(--dshm-accent);\r\n    outline-offset: 1px;\r\n  }}\n.dsh-market-next__card-top{\r\n  display: flex;\r\n  gap: 11px;\r\n  align-items: flex-start;\r\n  min-width: 0;\r\n}\n.dsh-market-next__avatar{\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  overflow: hidden;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px solid var(--dshm-line);\r\n  box-sizing: border-box;\r\n}\n.dsh-market-next__avatar-img{\r\n  position: absolute;\r\n  inset: 0;\r\n  display: block;\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  opacity: 0;\r\n  transition: opacity 160ms ease;\r\n}\n.dsh-market-next__avatar-img.is-loaded{\r\n  opacity: 1;\r\n}\n.dsh-market-next__tile{\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n  user-select: none;\r\n}\n.dsh-market-next__card-body{\r\n  min-width: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n  flex: 1 1 auto;\r\n}\n.dsh-market-next__card-title-row{\r\n  display: flex;\r\n  gap: 8px;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  min-width: 0;\r\n}\n.dsh-market-next__card-title{\r\n  margin: 0;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  line-height: 1.3;\r\n  \r\n  letter-spacing: -0.01em;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 1;\r\n  -webkit-box-orient: vertical;\r\n  min-width: 0;\r\n}\n.dsh-market-next__card-desc{\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  line-height: 1.55;\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n  min-height: 37px;\r\n}\n.dsh-market-next__add{\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 3px 10px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11px;\r\n  cursor: pointer;\r\n  transition: border-color 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__add:hover{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n}\n.dsh-market-next__card-meta{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  align-items: center;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  padding-top: 2px;\r\n}\n.dsh-market-next__stat{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__card--featured{\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__badge{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  padding: 1px 7px;\r\n  border-radius: 999px;\r\n  font-size: 10.5px;\r\n  border: 1px solid transparent;\r\n  white-space: nowrap;\r\n  line-height: 1.5;\r\n}\n.dsh-market-next__badge--level-l5,.dsh-market-next__badge--level-l4,.dsh-market-next__badge--level-l3,.dsh-market-next__badge--level-l2,.dsh-market-next__badge--level-l1,.dsh-market-next__badge--level-l0,.dsh-market-next__badge--level-plugin,.dsh-market-next__badge--level-app{\r\n  background: transparent;\r\n  border-style: solid;\r\n  border-width: 1px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next__badge--level-l5{\r\n  color: var(--dshm-success);\r\n  border-color: var(--dshm-success);\r\n}\n.dsh-market-next__badge--level-l4{\r\n  color: var(--dshm-cyan);\r\n  border-color: var(--dshm-cyan);\r\n}\n.dsh-market-next__badge--level-l3{\r\n  color: var(--dshm-warn);\r\n  border-color: var(--dshm-warn);\r\n}\n.dsh-market-next__badge--level-l2{\r\n  color: var(--dshm-violet);\r\n  border-color: var(--dshm-violet);\r\n}\n.dsh-market-next__badge--level-l1{\r\n  color: var(--dshm-text-2);\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next__badge--level-l0{\r\n  color: var(--dshm-text-2);\r\n  border-color: var(--dshm-line-hi);\r\n  border-style: dashed;\r\n}\n.dsh-market-next__badge--level-plugin{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n  border-style: dashed;\r\n}\n.dsh-market-next__badge--level-app{\r\n  color: var(--dshm-text);\r\n  border-color: var(--dshm-text-2);\r\n  border-style: dashed;\r\n}\n.dsh-market-next__badge--risk-danger,.dsh-market-next__badge--health-danger{\r\n  background: transparent;\r\n  color: var(--dshm-danger);\r\n  border-color: var(--dshm-danger);\r\n}\n.dsh-market-next__badge--risk-warn{\r\n  background: transparent;\r\n  color: var(--dshm-warn);\r\n  border-color: var(--dshm-warn);\r\n}\n.dsh-market-next__badge--risk-ok{\r\n  background: transparent;\r\n  color: var(--dshm-success);\r\n  border-color: var(--dshm-success);\r\n}\n.dsh-market-next__badge--risk-pending{\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  border-color: var(--dshm-line-hi);\r\n  border-style: dashed;\r\n}\n.dsh-market-next__tag{\r\n  padding: 1px 7px;\r\n  border-radius: 5px;\r\n  border: 1px solid var(--dshm-line);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__card--skeleton{\r\n  cursor: default;\r\n  opacity: 0.75;\r\n}\n.dsh-market-next__card--skeleton:hover{\r\n  border-color: var(--dshm-line);\r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 6%), 0 10px 24px -18px rgb(0 0 0 / 22%);\r\n  transform: none;\r\n}\n.dsh-market-next__skeleton-avatar{\r\n  flex: 0 0 auto;\r\n  width: 40px;\r\n  height: 40px;\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__skeleton-avatar--lg{\r\n  width: 48px;\r\n  height: 48px;\r\n  border-radius: 12px;\r\n}\n.dsh-market-next__skeleton-bar{\r\n  display: block;\r\n  height: 11px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__skeleton-bar--title{\r\n  \r\n  width: 62%;\r\n  height: 18px;\r\n}\n.dsh-market-next__skeleton-bar--short{\r\n  width: 46%;\r\n}\n.dsh-market-next__skeleton-bar--meta{\r\n  width: 34%;\r\n}\n.dsh-market-next__skeleton-desc{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  \r\n  min-height: 37px;\r\n  padding-top: 3px;\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']) .dsh-market-next__skeleton,.dsh-market-next[data-dshm-theme='dark'] .dsh-market-next__skeleton{\r\n  box-shadow:\r\n    inset 0 1px 0 rgb(255 255 255 / 6%),\r\n    0 1px 2px rgb(0 0 0 / 32%),\r\n    0 2px 10px rgb(0 0 0 / 22%);\r\n}\n.dsh-market-next__installed{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\n.dsh-market-next__notice{\r\n  display: flex;\r\n  gap: 10px;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  padding: 9px 13px;\r\n  border-radius: 9px;\r\n  border: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__notice--ok{\r\n  border-color: var(--dshm-success);\r\n}\n.dsh-market-next__notice--warn{\r\n  border-color: var(--dshm-warn);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next__notice--danger{\r\n  border-color: var(--dshm-danger);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__dismiss{\r\n  border: none;\r\n  background: transparent;\r\n  color: inherit;\r\n  font-size: 16px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n  padding: 0 2px;\r\n}\n.dsh-market-next__muted{\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__detail{\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  flex: 0 0 auto;\r\n  max-width: 760px;\r\n  min-height: 100%;\r\n}\n.dsh-market-next__detail-close{\r\n  position: absolute;\r\n  top: -2px;\r\n  right: 0;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 30px;\r\n  height: 30px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font-size: 20px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n  transition: background 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__detail-close:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__detail-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  \r\n  padding-right: 36px;\r\n}\n.dsh-market-next__detail-avatar{\r\n  flex: 0 0 auto;\r\n  border-radius: 20px;\r\n  overflow: hidden;\r\n  box-shadow: 0 14px 34px -24px rgba(var(--dshm-shadow), calc(0.6 * var(--dshm-shadow-k)));\r\n}\n.dsh-market-next__detail-heading{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-heading h2{\r\n  margin: 0;\r\n  font-size: 20px;\r\n  font-weight: 650;\r\n  letter-spacing: -0.02em;\r\n  line-height: 1.25;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__detail-actions{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\n.dsh-market-next__detail-desc{\r\n  margin: 0;\r\n  line-height: 1.65;\r\n}\n.dsh-market-next__detail-chips{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next__detail-chip{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 9px;\r\n  padding: 9px 13px;\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n  font-size: 12.5px;\r\n  text-decoration: none;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__detail-chip-key{\r\n  flex: 0 0 auto;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-chip-out{\r\n  margin-left: auto;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next__detail a{\r\n  color: var(--dshm-accent);\r\n  text-decoration: none;\r\n}\n.dsh-market-next__detail a:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next__detail-chips a.dsh-market-next__detail-chip{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__detail-chips a.dsh-market-next__detail-chip:hover{\r\n  background: var(--dshm-line);\r\n  text-decoration: none;\r\n}\n@media (max-width: 520px){}\n.dsh-market-next__overlay{\r\n  position: fixed;\r\n  inset: 0;\r\n  background: rgba(15, 23, 42, 0.38);\r\n  backdrop-filter: blur(4px);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 20px;\r\n  z-index: 40;\r\n}\n.dsh-market-next__dialog{\r\n  width: min(480px, 100%);\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 11px;\r\n  padding: 17px 19px;\r\n  border-radius: 12px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  background: var(--dshm-plate);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__dialog h3{\r\n  margin: 0;\r\n  font-size: 15px;\r\n}\n.dsh-market-next__dialog-body{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\n.dsh-market-next__dialog-body p{\r\n  margin: 0;\r\n}\n.dsh-market-next__dialog-body code{\r\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\r\n  font-size: 12px;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__dialog-actions{\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 7px;\r\n}\n.dsh-market-next__script-list{\r\n  margin: 0;\r\n  padding-left: 18px;\r\n}\n.dsh-market-next__footer{\r\n  margin-top: auto;\r\n  padding-top: 9px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  justify-content: space-between;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__licence{\r\n  color: inherit;\r\n  text-decoration: underline;\r\n  text-decoration-style: dotted;\r\n  text-underline-offset: 2px;\r\n}\n.dsh-market-next__licence:hover{\r\n  color: var(--dshm-text-1);\r\n  text-decoration-style: solid;\r\n}\n.dsh-market-next__rank{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__rank-list{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n  \r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__rank-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding-right: 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n  overflow: hidden;\r\n}\n.dsh-market-next__rank-main{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  \r\n  flex: 1 1 auto;\r\n  width: auto;\r\n  min-width: 0;\r\n  padding: 11px 14px;\r\n  border: none;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__rank-main:hover{\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__rank-index{\r\n  flex: 0 0 34px;\r\n  text-align: right;\r\n  font-variant-numeric: tabular-nums;\r\n  font-weight: 650;\r\n  font-size: 13px;\r\n  color: var(--dshm-text-2);\r\n  line-height: 1.35;\r\n}\n.dsh-market-next__rank-index--top{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next__rank-body{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n  min-width: 0;\r\n  flex: 1 1 auto;\r\n}\n.dsh-market-next__rank-title-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  \r\n  flex-wrap: wrap;\r\n  min-width: 0;\r\n}\n.dsh-market-next__rank-stats{\r\n  display: flex;\r\n  gap: 10px;\r\n  flex: 0 0 auto;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__rank .dsh-market-next__card-desc{\r\n  min-height: 0;\r\n  -webkit-line-clamp: 1;\r\n}\n.dsh-market-next__detail-overlay{\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 40;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n  background: rgb(0 0 0 / 42%);\r\n  backdrop-filter: blur(2px);\r\n}\n.dsh-market-next__detail-features h3,.dsh-market-next__detail-log h3{\r\n  margin: 0 0 10px;\r\n  font-size: 13px;\r\n  font-weight: 650;\r\n}\n.dsh-market-next__detail-feature{\r\n  display: grid;\r\n  grid-template-columns: 92px minmax(0, 1fr);\r\n  gap: 10px;\r\n  padding: 7px 0;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__detail-feature:first-of-type{\r\n  border-top: none;\r\n}\n.dsh-market-next__detail-feature-key{\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  line-height: 1.7;\r\n}\n.dsh-market-next__detail-feature-value{\r\n  font-size: 12.5px;\r\n  line-height: 1.7;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-facts{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px 14px;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__detail-tags{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 5px;\r\n}\n.dsh-market-next__detail-tag{\r\n  padding: 2px 8px;\r\n  border-radius: 999px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  white-space: nowrap;\r\n}\n@media (max-width: 560px){.dsh-market-next__detail-overlay{\r\n    padding: 10px;\r\n  }\n.dsh-market-next__detail-sheet{\r\n    padding: 20px 18px 18px;\r\n    border-radius: 16px;\r\n  }\n.dsh-market-next__detail-feature{\r\n    grid-template-columns: minmax(0, 1fr);\r\n    gap: 2px;\r\n  }}\n.dsh-market-next__installed-counts strong{\r\n  color: var(--dshm-text);\r\n  font-weight: 650;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__installed-bar .dsh-market-next__search-wrap{\r\n  flex: 1 1 200px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next__installed-group{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__version{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__row-detail dt{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__row-detail dd{\r\n  margin: 0;\r\n  color: var(--dshm-text);\r\n  word-break: break-word;\r\n}\n.dsh-market-next__switch{\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n  width: 34px;\r\n  height: 20px;\r\n  padding: 0;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  cursor: pointer;\r\n  transition: background 0.14s ease, border-color 0.14s ease;\r\n}\n.dsh-market-next__switch-knob{\r\n  position: absolute;\r\n  top: 2px;\r\n  left: 2px;\r\n  width: 14px;\r\n  height: 14px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-surface);\r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 22%);\r\n  transition: transform 0.14s ease;\r\n}\n.dsh-market-next__switch--on{\r\n  background: var(--dshm-success);\r\n  border-color: var(--dshm-success);\r\n}\n.dsh-market-next__switch--on .dsh-market-next__switch-knob{\r\n  transform: translateX(14px);\r\n}\n.dsh-market-next__switch:disabled{\r\n  opacity: 0.45;\r\n  cursor: default;\r\n}\n.dsh-market-next__button--quiet{\r\n  border-color: transparent;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__button--quiet:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n@media (max-width: 560px){.dsh-market-next__row{\r\n    flex-direction: column;\r\n  }\n.dsh-market-next__row-actions{\r\n    width: 100%;\r\n    justify-content: flex-end;\r\n  }}\n.dsh-market-next--inline{\r\n  height: auto;\r\n  padding: 0;\r\n  overflow: visible;\r\n  background: transparent;\r\n  font-size: 13px;\r\n}\n.dsh-market-next__add-action{\r\n  display: flex;\r\n  flex-direction: row;\r\n  align-items: flex-start;\r\n  gap: 8px;\r\n  width: 100%;\r\n  padding: 8px 10px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: background 0.12s ease;\r\n}\n.dsh-market-next__add-action-icon{\r\n  flex: 0 0 auto;\r\n  margin-top: 2px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__add-action-body{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__add-action:hover,.dsh-market-next__add-action:focus-visible{\r\n  background: var(--dshm-surface-2);\r\n  outline: none;\r\n}\n.dsh-market-next__add-action-title{\r\n  font-weight: 550;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__add-action-desc{\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  line-height: 1.4;\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n}\n.dsh-market-next__detail-warn{\r\n  color: var(--dshm-danger);\r\n  font-weight: 550;\r\n}\n.dsh-market-next__skeleton-bar--metric{\r\n  width: 46px;\r\n  height: 15px;\r\n}\n.dsh-market-next__skeleton-bar--key{\r\n  width: 56px;\r\n}\n.dsh-market-next__skeleton-bar--value{\r\n  width: 62%;\r\n}\n.dsh-market-next__author-chip{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 2px 9px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  transition: border-color 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__author-chip:hover{\r\n  border-color: var(--dshm-accent);\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next__chip-x{\r\n  font-size: 13px;\r\n  line-height: 1;\r\n  opacity: 0.7;\r\n}\n.dsh-market-next__detail-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-accent);\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-link:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next__detail-link-out{\r\n  font-size: 11px;\r\n  opacity: 0.8;\r\n}\n.dsh-market-next__author{\r\n  max-width: 640px;\r\n}\n.dsh-market-next__author-head{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n  padding-bottom: 14px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__author-identity{\r\n  min-width: 0;\r\n}\n.dsh-market-next__author-identity h2{\r\n  margin: 0;\r\n  font-size: 17px;\r\n  font-weight: 650;\r\n  color: var(--dshm-text);\r\n  word-break: break-all;\r\n}\n.dsh-market-next__author-identity p{\r\n  margin: 3px 0 0;\r\n}\n.dsh-market-next__author-avatar{\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  overflow: hidden;\r\n  border: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__author-avatar img{\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  display: block;\r\n}\n.dsh-market-next__author-avatar--tile{\r\n  color: var(--dshm-text-2);\r\n  font-weight: 650;\r\n  font-size: 15px;\r\n}\n.dsh-market-next__author-list{\r\n  display: flex;\r\n  flex-direction: column;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next__author-row{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  width: 100%;\r\n  padding: 12px 10px;\r\n  border: none;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: background 0.12s ease;\r\n}\n.dsh-market-next__author-row:hover{\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__author-row-main{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__author-row .dsh-market-next__card-desc{\r\n  -webkit-line-clamp: 1;\r\n  min-height: 0;\r\n  display: -webkit-box;\r\n  overflow: hidden;\r\n}\n.dsh-market-next__author-row-meta{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  flex: 0 0 auto;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  white-space: nowrap;\r\n  padding-top: 1px;\r\n}\n.dsh-market-next__author-row-num{\r\n  font-variant-numeric: tabular-nums;\r\n}\n@media (max-width: 520px){.dsh-market-next__author-row{\r\n    flex-direction: column;\r\n    gap: 6px;\r\n  }\n.dsh-market-next__author-row-meta{\r\n    padding-top: 0;\r\n  }}\n.dsh-market-next__detail-install{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  margin-top: 14px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__detail-install--active{\r\n  border-color: var(--dshm-line-hi);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next__detail-install-state{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text);\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-install-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__dot-state{\r\n  width: 7px;\r\n  height: 7px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-line-hi);\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__dot-state--on{\r\n  background: var(--dshm-success);\r\n}\n.dsh-market-next__dot-state--off{\r\n  background: var(--dshm-text-2);\r\n}\n.dsh-market-next__button--danger-text{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__button--danger-text:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__detail-alias{\r\n  margin: 3px 0 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__install-log{\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n  overflow: hidden;\r\n}\n.dsh-market-next__install-log-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  padding: 6px 10px 6px 12px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__install-log-toggle{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 0;\r\n  border: none;\r\n  background: transparent;\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__install-log-toggle:hover .dsh-market-next__install-log-status{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__install-log-status{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__install-log-copy{\r\n  flex: 0 0 auto;\r\n  font-size: 11.5px;\r\n  padding: 2px 8px;\r\n}\n.dsh-market-next__install-log-body{\r\n  margin: 0;\r\n  padding: 10px 12px;\r\n  max-height: 220px;\r\n  overflow: auto;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__install-log-body--empty{\r\n  font-family: inherit;\r\n  font-size: 12px;\r\n  color: var(--dshm-text-2);\r\n  white-space: normal;\r\n}\n.dsh-market-next__modal-overlay{\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 60;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n  background: rgb(0 0 0 / 42%);\r\n  backdrop-filter: blur(2px);\r\n}\n.dsh-market-next__install-progress{\r\n  position: relative;\r\n  width: min(560px, 100%);\r\n  max-height: min(86vh, 820px);\r\n  display: flex;\r\n  flex-direction: column;\r\n  padding: 22px 24px 18px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 18px;\r\n  background: var(--dshm-surface);\r\n  box-shadow:\r\n    0 2px 6px rgb(0 0 0 / 8%),\r\n    0 40px 80px -48px rgb(0 0 0 / 55%);\r\n}\n.dsh-market-next__install-progress-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  padding: 4px 0 18px;\r\n}\n.dsh-market-next__install-progress-head h2{\r\n  margin: 0;\r\n  font-size: 17px;\r\n  font-weight: 650;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next__spinner{\r\n  width: 22px;\r\n  height: 22px;\r\n  border: 2px solid var(--dshm-line-hi);\r\n  border-top-color: var(--dshm-accent);\r\n  border-radius: 50%;\r\n  animation: dsh-market-next-spin 0.9s linear infinite;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__install-progress-mark{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 22px;\r\n  height: 22px;\r\n  flex: 0 0 auto;\r\n  border: 1px solid transparent;\r\n  border-radius: 50%;\r\n  animation: dsh-market-next-mark-in 0.18s ease-out;\r\n}\n.dsh-market-next__install-progress-mark.is-done{\r\n  background: var(--dshm-success-soft);\r\n  border-color: color-mix(in srgb, var(--dshm-success), transparent 62%);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__install-progress-mark.is-failed{\r\n  background: var(--dshm-danger-soft);\r\n  border-color: color-mix(in srgb, var(--dshm-danger), transparent 62%);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__install-progress-mark.is-cancelled{\r\n  background: var(--dshm-surface-2);\r\n  border-color: var(--dshm-line-hi);\r\n  color: var(--dshm-idle);\r\n}\n.dsh-market-next__install-progress-mark-dash{\r\n  width: 9px;\r\n  height: 2px;\r\n  border-radius: 2px;\r\n  background: currentColor;\r\n}\n@keyframes dsh-market-next-mark-in{\r\n  from {\r\n    opacity: 0;\r\n    transform: scale(0.62);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__install-progress-mark{\r\n    animation: none;\r\n  }}\n.dsh-market-next__install-progress-card{\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 14px;\r\n  background: var(--dshm-surface-2);\r\n  text-align: center;\r\n}\n.dsh-market-next__install-progress-card h3{\r\n  margin: 0 0 6px;\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__install-progress-card p{\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12.5px;\r\n  line-height: 1.6;\r\n}\n.dsh-market-next__install-progress-meta{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  margin-top: 8px !important;\r\n  font-size: 11.5px !important;\r\n}\n.dsh-market-next__install-progress-spec{\r\n  font-family: var(--dshm-mono);\r\n  color: var(--dshm-text-3) !important;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__install-progress-error{\r\n  margin: 10px 0 0;\r\n  padding: 8px 10px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-danger);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__install-progress-probe{\r\n  margin: 10px 0 0;\r\n  padding: 8px 10px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface-2);\r\n  font-size: 11.5px;\r\n  line-height: 1.5;\r\n}\n.dsh-market-next__install-progress-probe.is-ok{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__install-progress-probe.is-warn{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next__install-progress-probe.is-fail{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__install-progress-bar{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  margin-top: 14px;\r\n}\n.dsh-market-next__install-progress-toggle{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 2px 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__install-progress-toggle:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__install-progress-caret{\r\n  font-size: 10px;\r\n  transition: transform 0.14s ease;\r\n  transform: rotate(180deg);\r\n}\n.dsh-market-next__install-progress-caret.is-open{\r\n  transform: rotate(0deg);\r\n}\n.dsh-market-next__install-progress-actions{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next__install-progress-log{\r\n  margin: 8px 0 0;\r\n  padding: 10px 12px;\r\n  max-height: 260px;\r\n  overflow: auto;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 10px;\r\n  background: var(--dshm-plate);\r\n  color: var(--dshm-text);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  line-height: 1.55;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__install-progress-alias{\r\n  margin: 2px 0 0 !important;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px !important;\r\n  color: var(--dshm-text-3) !important;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__queue{\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__queue-button{\r\n  gap: 6px;\r\n  padding-left: 9px;\r\n  padding-right: 10px;\r\n}\n.dsh-market-next__queue-label{\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__queue-count{\r\n  font-variant-numeric: tabular-nums;\r\n  font-weight: 650;\r\n}\n.dsh-market-next__queue-button.is-running{\r\n  border-color: var(--dshm-accent);\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next__queue-button.is-failed{\r\n  border-color: var(--dshm-danger);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__queue-pop{\r\n  position: absolute;\r\n  top: calc(100% + 7px);\r\n  right: 0;\r\n  z-index: 30;\r\n  width: min(340px, 78vw);\r\n  padding: 6px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n  box-shadow:\r\n    0 2px 6px rgb(0 0 0 / 6%),\r\n    0 18px 40px -28px rgb(var(--dshm-shadow) / calc(0.9 * var(--dshm-shadow-k)));\r\n}\n.dsh-market-next__queue-head{\r\n  padding: 6px 8px 8px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next__queue-list{\r\n  display: flex;\r\n  flex-direction: column;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n  max-height: 320px;\r\n  overflow-y: auto;\r\n}\n.dsh-market-next__queue-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  border-radius: 8px;\r\n}\n.dsh-market-next__queue-row:hover{\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__queue-main{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  padding: 8px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__queue-title{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  color: var(--dshm-text);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__queue-state{\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__queue-state.is-running{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next__queue-state.is-failed{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__queue-action{\r\n  flex: 0 0 auto;\r\n  padding: 4px 8px;\r\n  border: none;\r\n  border-radius: 6px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__queue-action:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__spinner--tiny{\r\n  width: 12px;\r\n  height: 12px;\r\n  border-width: 1.5px;\r\n}\n.dsh-market-next__run-dot{\r\n  width: 7px;\r\n  height: 7px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-success);\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__run-dot.is-failed{\r\n  background: var(--dshm-danger);\r\n}\n.dsh-market-next__install-icon{\r\n  flex: 0 0 auto;\r\n  overflow: visible;\r\n  animation: dsh-market-next-drop 1.4s ease-in-out infinite;\r\n}\n@keyframes dsh-market-next-drop{\r\n  0%,\r\n  100% {\r\n    transform: translateY(-1px);\r\n    opacity: 0.55;\r\n  }\r\n\r\n  50% {\r\n    transform: translateY(2px);\r\n    opacity: 1;\r\n  }\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__install-icon{\r\n    animation: none;\r\n    opacity: 1;\r\n  }}\n.dsh-market-next__meta-actions{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next__button--installed{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: 0 0 auto;\r\n  font-weight: 500;\r\n}\n.dsh-market-next__button--add{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: 0 0 auto;\r\n  background: var(--dshm-text);\r\n  border-color: var(--dshm-text);\r\n  color: var(--dshm-bg);\r\n  font-weight: 500;\r\n}\n.dsh-market-next__button--add:hover:not(:disabled){\r\n  background: var(--dshm-text);\r\n  border-color: var(--dshm-text);\r\n  opacity: 0.88;\r\n}\n.dsh-market-next--embedded{\r\n  height: auto;\r\n  overflow: visible;\r\n  padding: 0;\r\n  background: transparent;\r\n  gap: 14px;\r\n}\n.dsh-market-next__settings{\r\n  max-width: 560px;\r\n}\n.dsh-market-next__settings h2{\r\n  margin: 0 0 4px;\r\n  font-size: 17px;\r\n  font-weight: 650;\r\n}\n.dsh-market-next__settings-group{\r\n  margin-top: 18px;\r\n}\n.dsh-market-next__settings-group h3{\r\n  margin: 0 0 8px;\r\n  font-size: 12px;\r\n  font-weight: 650;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__settings-options{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n}\n.dsh-market-next__settings-option,.dsh-market-next__settings-option input,.dsh-market-next__settings-check{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 8px;\r\n  padding: 8px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 9px;\r\n  background: var(--dshm-surface);\r\n  cursor: pointer;\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next__settings-option:has(input:checked){\r\n  border-color: var(--dshm-accent);\r\n}\n.dsh-market-next__settings-check input{\r\n  margin-top: 2px;\r\n  accent-color: var(--dshm-accent);\r\n}\n.dsh-market-next__settings-note{\r\n  display: block;\r\n  margin-top: 2px;\r\n  color: var(--dshm-text-3);\r\n  font-size: 11px;\r\n  font-family: var(--dshm-mono);\r\n  word-break: break-all;\r\n}\n.dsh-market-next__settings-input{\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  padding: 7px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-size: 12px;\r\n}\n.dsh-market-next__settings-caveat{\r\n  margin: 8px 0 0;\r\n  padding: 8px 10px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  line-height: 1.55;\r\n}\n.dsh-market-next__settings-foot{\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  margin-top: 20px;\r\n}\n.dsh-market-next__install-progress-via{\r\n  margin: 8px 0 0;\r\n  text-align: center;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next__title{\r\n  margin: 0;\r\n  flex: 0 1 auto;\r\n  min-width: 0;\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  letter-spacing: -0.01em;\r\n  line-height: 1.35;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__settings-subhead{\r\n  margin-top: 16px !important;\r\n}\n.dsh-market-next__settings-presets{\r\n  display: flex;\r\n  gap: 6px;\r\n  margin-top: 6px;\r\n}\n.dsh-market-next__brand{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1px;\r\n  min-width: 0;\r\n  flex: 0 1 auto;\r\n}\n.dsh-market-next__subtitle{\r\n  margin: 0;\r\n  font-size: 11px;\r\n  line-height: 1.3;\r\n  color: var(--dshm-text-2);\r\n  letter-spacing: 0.01em;\r\n}\n.dsh-market-next__installed{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 16px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__installed-group{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__installed-group h3{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin: 2px 0 0;\r\n  font-size: 11.5px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.02em;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__group-count{\r\n  padding: 0 6px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-weight: 600;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__bundle{\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 4%);\r\n  transition: border-color 0.12s ease;\r\n}\n.dsh-market-next__bundle:hover{\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next__bundle--off{\r\n  background: var(--dshm-plate);\r\n}\n.dsh-market-next__bundle-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  padding: 12px 14px;\r\n}\n.dsh-market-next__bundle-tile{\r\n  flex: 0 0 auto;\r\n  width: 34px;\r\n  height: 34px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 9px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next__bundle-identity{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n}\n.dsh-market-next__bundle-title{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  flex-wrap: wrap;\r\n  min-width: 0;\r\n}\n.dsh-market-next__bundle-name{\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text);\r\n  word-break: break-all;\r\n}\n.dsh-market-next__bundle-desc{\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  line-height: 1.45;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__bundle-facts{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-wrap: wrap;\r\n  margin: 2px 0 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__bundle-status{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  color: var(--dshm-text-2);\r\n  font-weight: 550;\r\n}\n.dsh-market-next__bundle-status.is-on{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__bundle-status.is-on .dsh-market-next__dot-state{\r\n  background: var(--dshm-success);\r\n}\n.dsh-market-next__bundle-path{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  word-break: break-all;\r\n}\n.dsh-market-next__bundle-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: 0 0 auto;\r\n  padding-top: 2px;\r\n}\n.dsh-market-next__bundle-more{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 24px;\r\n  height: 24px;\r\n  padding: 0;\r\n  border: 1px solid transparent;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n  transition: background 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__bundle-more:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__bundle-more:disabled{\r\n  opacity: 0.35;\r\n  cursor: default;\r\n}\n.dsh-market-next__bundle-more[aria-expanded='true'] svg{\r\n  transform: rotate(180deg);\r\n}\n.dsh-market-next__bundle-parts{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  margin: 0 14px;\r\n  padding: 10px 0 12px;\r\n  border-top: 1px dashed var(--dshm-line);\r\n}\n.dsh-market-next__bundle-part{\r\n  display: flex;\r\n  gap: 10px;\r\n  align-items: baseline;\r\n}\n.dsh-market-next__bundle-part-key{\r\n  flex: 0 0 auto;\r\n  width: 56px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__bundle-chips{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__bundle-chip{\r\n  padding: 1px 7px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  line-height: 1.6;\r\n}\n.dsh-market-next__bundle-parts-foot{\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 6px;\r\n  margin-top: 2px;\r\n}\n.dsh-market-next__empty{\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 48px 20px;\r\n  text-align: center;\r\n}\n.dsh-market-next__empty-title{\r\n  margin: 0;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__segmented--views{\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__dialog-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n}\n.dsh-market-next__dialog-close{\r\n  flex: 0 0 auto;\r\n  width: 26px;\r\n  height: 26px;\r\n  padding: 0;\r\n  border: none;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font-size: 18px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__dialog-close:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__add-form-row{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__add-guide-toggle{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  padding: 2px 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__add-guide-toggle:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__add-guide-toggle svg{\r\n  transition: transform 0.14s ease;\r\n}\n.dsh-market-next__add-guide-toggle.is-open svg{\r\n  transform: rotate(90deg);\r\n}\n.dsh-market-next__add-source{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: 0 0 auto;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__add-source-select{\r\n  padding: 4px 8px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__add-guide{\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__add-guide ul{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n  margin: 0 0 6px;\r\n  padding: 0;\r\n  list-style: none;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__add-guide code{\r\n  margin-right: 4px;\r\n  padding: 1px 6px;\r\n  border-radius: 5px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n}\n.dsh-market-next__add-guide p{\r\n  margin: 0;\r\n  font-size: 11px;\r\n}\n.dsh-market-next__add-warning{\r\n  margin: 0;\r\n  padding: 10px 12px;\r\n  border-left: 2px solid var(--dshm-warn);\r\n  border-radius: 0 8px 8px 0;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n}\n.dsh-market-next__button--block{\r\n  display: flex;\r\n  width: 100%;\r\n  justify-content: center;\r\n  padding: 9px 14px;\r\n}\n.dsh-market-next__to-top{\r\n  position: sticky;\r\n  bottom: 8px;\r\n  z-index: 5;\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  align-items: center;\r\n  height: 44px;\r\n  pointer-events: none;\r\n}\n.dsh-market-next__to-top-button{\r\n  pointer-events: auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 7px 13px 7px 11px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 550;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  box-shadow: 0 3px 10px rgb(0 0 0 / 14%);\r\n  cursor: pointer;\r\n  transition: color 0.12s ease, border-color 0.12s ease, transform 0.12s ease;\r\n}\n.dsh-market-next__to-top-button:hover{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n  transform: translateY(-1px);\r\n}\n.dsh-market-next__to-top-button:active{\r\n  transform: translateY(0);\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__to-top-button{\r\n    transition: none;\r\n  }}\n.dsh-market-next__rank-install{\r\n  flex: 0 0 auto;\r\n  padding: 4px 11px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11px;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  opacity: 0;\r\n  transition: opacity 0.12s ease, color 0.12s ease, border-color 0.12s ease;\r\n}\n.dsh-market-next__rank-row:hover .dsh-market-next__rank-install,.dsh-market-next__rank-install:focus-visible{\r\n  opacity: 1;\r\n}\n.dsh-market-next__rank-install:hover{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n}\n@media (hover: none){.dsh-market-next__rank-install{\r\n    opacity: 1;\r\n  }}\n.dsh-market-next__card-mark{\r\n  position: absolute;\r\n  top: 9px;\r\n  right: 9px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  padding: 2px 7px 2px 6px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n  font-size: 10.5px;\r\n  font-weight: 650;\r\n  line-height: 1.6;\r\n  white-space: nowrap;\r\n  pointer-events: none;\r\n}\n.dsh-market-next__card-mark--builtin{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__card--marked .dsh-market-next__card-title-row{\r\n  padding-right: 44px;\r\n}\n.dsh-market-next__card--featured.dsh-market-next__card--marked .dsh-market-next__card-title-row{\r\n  padding-right: 52px;\r\n}\n.dsh-market-next__detail-head{\r\n  flex: none;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 14px;\r\n  padding: 12px 36px 12px 0;\r\n  background: var(--dshm-bg);\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__detail-heading{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-heading h2{\r\n  margin: 0;\r\n  font-size: 20px;\r\n  font-weight: 650;\r\n  line-height: 1.25;\r\n  letter-spacing: -0.01em;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__detail-byline{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px 10px;\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-author{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-weight: 550;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-author:hover{\r\n  color: var(--dshm-accent);\r\n  text-decoration: underline;\r\n}\n.dsh-market-next__detail-body{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 18px;\r\n  padding: 16px 0 8px;\r\n}\n.dsh-market-next__detail-desc{\r\n  margin: 0;\r\n  color: var(--dshm-text);\r\n  font-size: 13.5px;\r\n  line-height: 1.65;\r\n  max-width: 68ch;\r\n}\n.dsh-market-next__detail-factrow{\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));\r\n  border-block: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__detail-fact{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  padding: 12px 14px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-fact:first-child{\r\n  padding-inline-start: 0;\r\n}\n.dsh-market-next__detail-fact + .dsh-market-next__detail-fact{\r\n  border-inline-start: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__detail-fact-k{\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next__detail-fact-v{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 3px;\r\n  font-size: 19px;\r\n  font-weight: 650;\r\n  line-height: 1.25;\r\n  letter-spacing: -0.01em;\r\n  font-variant-numeric: tabular-nums;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next__detail-fact-v small{\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  font-weight: 400;\r\n}\n.dsh-market-next__detail-label{\r\n  margin: 0 0 8px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.06em;\r\n  text-transform: uppercase;\r\n}\n.dsh-market-next__detail-verdict-card{\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 14px;\r\n  padding: 13px 16px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__detail-verdict-grade{\r\n  font-size: 17px;\r\n  font-weight: 700;\r\n  letter-spacing: -0.01em;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-verdict-main{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-verdict-title{\r\n  margin: 0;\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next__detail-verdict-sub{\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__detail-verdict-when{\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  text-align: end;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-verdict-card.is-ok{\r\n  border-color: color-mix(in srgb, var(--dshm-success), transparent 66%);\r\n  background: color-mix(in srgb, var(--dshm-success), transparent 94%);\r\n}\n.dsh-market-next__detail-verdict-card.is-ok .dsh-market-next__detail-verdict-grade{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__detail-verdict-card.is-warn{\r\n  border-color: color-mix(in srgb, var(--dshm-warn), transparent 64%);\r\n  background: color-mix(in srgb, var(--dshm-warn), transparent 94%);\r\n}\n.dsh-market-next__detail-verdict-card.is-warn .dsh-market-next__detail-verdict-grade{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next__detail-verdict-card.is-danger{\r\n  border-color: color-mix(in srgb, var(--dshm-danger), transparent 60%);\r\n  background: color-mix(in srgb, var(--dshm-danger), transparent 93%);\r\n}\n.dsh-market-next__detail-verdict-card.is-danger .dsh-market-next__detail-verdict-grade{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__detail-verdict-card.is-pending .dsh-market-next__detail-verdict-grade{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__detail-foot{\r\n  flex: none;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  margin-top: auto;\r\n  padding: 11px 0 12px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-bg);\r\n}\n.dsh-market-next__detail-foot-state{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  min-width: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-foot-text{\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next__detail-foot-link{\r\n  color: var(--dshm-accent);\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-foot-link:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next__detail-foot-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-wrap: wrap;\r\n}\n@media (max-width: 560px){.dsh-market-next__detail-verdict-card{\r\n    grid-template-columns: auto minmax(0, 1fr);\r\n  }\n.dsh-market-next__detail-verdict-when{\r\n    display: none;\r\n  }}\n.dsh-market-next__detail-sheet{\r\n  --dsv-surface: #ffffff;\r\n  --dsv-surface-warm: #f1f5f9;\r\n  --dsv-bg: #f4f6fa;\r\n  --dsv-fg: #0f172a;\r\n  --dsv-fg-2: #334155;\r\n  --dsv-muted: #64748b;\r\n  --dsv-border: #e2e8f0;\r\n  --dsv-border-soft: #eef2f6;\r\n  --dsv-accent: #2563eb;\r\n  --dsv-accent-on: #ffffff;\r\n  --dsv-success: #16a34a;\r\n  --dsv-warn: #b45309;\r\n  --dsv-danger: #dc2626;\r\n  width: min(900px, 94vw);\r\n  max-height: min(calc(100vh - 48px), 720px);\r\n  padding: 0;\r\n  overflow: hidden;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 20px;\r\n  background: var(--dsv-surface);\r\n  color: var(--dsv-fg);\r\n  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);\r\n}\n.dsh-market-next__detail{\r\n  display: grid;\r\n  grid-template-rows: auto minmax(0, 1fr) auto auto;\r\n  max-height: min(calc(100vh - 48px), 720px);\r\n  max-width: none;\r\n  height: auto;\r\n  position: relative;\r\n}\n.dsh-market-next__detail-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 34px 40px 26px;\r\n  border-bottom: 1px solid var(--dsv-border-soft);\r\n}\n.dsh-market-next__detail-icon{\r\n  flex: none;\r\n  width: 56px;\r\n  height: 56px;\r\n  display: grid;\r\n  place-items: center;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 14px;\r\n  background: var(--dsv-surface-warm);\r\n  overflow: hidden;\r\n}\n.dsh-market-next__detail-head-main{\r\n  min-width: 0;\r\n  flex: 1;\r\n}\n.dsh-market-next__detail-title-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-width: 0;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__detail-title{\r\n  margin: 0;\r\n  font-family: 'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', SimSun, Georgia, serif;\r\n  font-size: 26px;\r\n  line-height: 1.15;\r\n  font-weight: 600;\r\n  letter-spacing: -0.01em;\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-ver{\r\n  flex: none;\r\n  padding: 1px 7px;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 9999px;\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg-2);\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 11px;\r\n  font-weight: 500;\r\n  font-variant-numeric: tabular-nums;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-gh{\r\n  flex: none;\r\n  width: 32px;\r\n  height: 32px;\r\n  display: grid;\r\n  place-items: center;\r\n  border-radius: 8px;\r\n  color: var(--dsv-muted);\r\n  transition: background-color 0.14s ease, color 0.14s ease;\r\n}\n.dsh-market-next__detail-gh:hover{\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-gh svg{\r\n  width: 20px;\r\n  height: 20px;\r\n  display: block;\r\n}\n.dsh-market-next__detail-byline{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin: 6px 0 0;\r\n  color: var(--dsv-muted);\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next__detail-author{\r\n  padding: 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dsv-fg-2);\r\n  font: inherit;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-author:hover{\r\n  color: var(--dsv-accent);\r\n}\n.dsh-market-next__detail-dot{\r\n  width: 3px;\r\n  height: 3px;\r\n  border-radius: 50%;\r\n  background: var(--dsv-border);\r\n}\n.dsh-market-next__detail-close{\r\n  flex: none;\r\n  width: 44px;\r\n  height: 44px;\r\n  margin: -8px -8px 0 0;\r\n  display: grid;\r\n  place-items: center;\r\n  border: none;\r\n  border-radius: 10px;\r\n  background: transparent;\r\n  color: var(--dsv-muted);\r\n  cursor: pointer;\r\n  transition: background-color 0.14s ease, color 0.14s ease;\r\n}\n.dsh-market-next__detail-close:hover{\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-close svg{\r\n  width: 20px;\r\n  height: 20px;\r\n}\n.dsh-market-next__detail-body{\r\n  padding: 30px 40px 26px;\r\n  overflow-y: auto;\r\n  overscroll-behavior: contain;\r\n  display: grid;\r\n  gap: 28px;\r\n  align-content: start;\r\n  grid-auto-rows: max-content;\r\n  min-height: 0;\r\n}\n.dsh-market-next__detail-desc{\r\n  margin: 0;\r\n  color: var(--dsv-fg-2);\r\n  font-size: 15px;\r\n  line-height: 1.65;\r\n  max-width: 68ch;\r\n}\n.dsh-market-next__detail-factrow{\r\n  display: grid;\r\n  grid-template-columns: repeat(4, minmax(0, 1fr)) auto;\r\n  border-block: 1px solid var(--dsv-border-soft);\r\n}\n.dsh-market-next__detail-fact{\r\n  display: grid;\r\n  gap: 2px;\r\n  padding: 12px 16px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-fact:first-child{\r\n  padding-inline-start: 0;\r\n}\n.dsh-market-next__detail-fact + .dsh-market-next__detail-fact,.dsh-market-next__detail-fact-author{\r\n  border-inline-start: 1px solid var(--dsv-border-soft);\r\n}\n.dsh-market-next__detail-fact-k{\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n  letter-spacing: 0.04em;\r\n}\n.dsh-market-next__detail-fact-v{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 4px;\r\n  font-size: 20px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.01em;\r\n  line-height: 1.25;\r\n  color: var(--dsv-fg);\r\n  font-variant-numeric: tabular-nums;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-fact-v small{\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n  font-weight: 400;\r\n  letter-spacing: 0;\r\n}\n.dsh-market-next__detail-fact-v .is-good{\r\n  color: var(--dsv-success);\r\n}\n.dsh-market-next__detail-star{\r\n  color: var(--dsv-muted);\r\n  font-size: 12px;\r\n  margin-inline-end: 2px;\r\n}\n.dsh-market-next__detail-lvl{\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-lvl[data-lvl='4']{\r\n  color: var(--dsv-accent);\r\n}\n.dsh-market-next__detail-lvl[data-lvl='5']{\r\n  color: var(--dsv-success);\r\n}\n.dsh-market-next__detail-lvl.is-bad,.dsh-market-next__detail-fact-v small.is-bad{\r\n  color: var(--dsv-danger);\r\n}\n.dsh-market-next__detail-fact-author{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 8px 0 8px 16px;\r\n  border: none;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-avatar{\r\n  flex: none;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 50%;\r\n  display: grid;\r\n  place-items: center;\r\n  background: color-mix(in oklab, var(--dsv-accent), transparent 82%);\r\n  color: var(--dsv-accent);\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n}\n.dsh-market-next__detail-author-main{\r\n  display: grid;\r\n  gap: 1px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-author-name{\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  max-width: 120px;\r\n}\n.dsh-market-next__detail-author-k{\r\n  color: var(--dsv-muted);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__detail-label{\r\n  margin: 0 0 10px;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  color: var(--dsv-muted);\r\n  letter-spacing: 0.08em;\r\n  text-transform: uppercase;\r\n}\n.dsh-market-next__detail-audit{\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid color-mix(in oklab, var(--dsv-success), transparent 68%);\r\n  border-radius: 12px;\r\n  background: color-mix(in oklab, var(--dsv-success), transparent 94%);\r\n}\n.dsh-market-next__detail-audit-grade{\r\n  min-width: 30px;\r\n  font-family: 'Songti SC', 'Noto Serif SC', Georgia, serif;\r\n  font-size: 38px;\r\n  line-height: 1;\r\n  font-weight: 600;\r\n  letter-spacing: -0.02em;\r\n  color: var(--dsv-success);\r\n}\n.dsh-market-next__detail-audit-title{\r\n  margin: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-audit-sub{\r\n  margin: 3px 0 0;\r\n  color: var(--dsv-fg-2);\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next__detail-audit-when{\r\n  display: grid;\r\n  gap: 2px;\r\n  justify-items: end;\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n  text-align: end;\r\n  white-space: nowrap;\r\n  text-decoration: none;\r\n}\n.dsh-market-next__detail-audit-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  color: var(--dsv-accent);\r\n  font-weight: 500;\r\n}\n.dsh-market-next__detail-audit-when:hover .dsh-market-next__detail-audit-link{\r\n  text-decoration: underline;\r\n  text-underline-offset: 3px;\r\n}\n.dsh-market-next__detail-audit.is-warn{\r\n  border-color: color-mix(in oklab, var(--dsv-warn), transparent 66%);\r\n  background: color-mix(in oklab, var(--dsv-warn), transparent 94%);\r\n}\n.dsh-market-next__detail-audit.is-warn .dsh-market-next__detail-audit-grade{\r\n  color: var(--dsv-warn);\r\n}\n.dsh-market-next__detail-audit.is-danger{\r\n  border-color: color-mix(in oklab, var(--dsv-danger), transparent 66%);\r\n  background: color-mix(in oklab, var(--dsv-danger), transparent 94%);\r\n}\n.dsh-market-next__detail-audit.is-danger .dsh-market-next__detail-audit-grade{\r\n  color: var(--dsv-danger);\r\n}\n.dsh-market-next__detail-audit.is-info{\r\n  border-color: color-mix(in oklab, var(--dsv-accent), transparent 68%);\r\n  background: color-mix(in oklab, var(--dsv-accent), transparent 94%);\r\n}\n.dsh-market-next__detail-audit.is-info .dsh-market-next__detail-audit-grade{\r\n  color: var(--dsv-accent);\r\n}\n.dsh-market-next__detail-audit.is-pending{\r\n  border-color: var(--dsv-border);\r\n  background: var(--dsv-surface-warm);\r\n}\n.dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-grade{\r\n  color: var(--dsv-muted);\r\n}\n.dsh-market-next__detail-caps{\r\n  display: grid;\r\n  gap: 9px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next__detail-caps li{\r\n  display: grid;\r\n  grid-template-columns: 18px minmax(0, 1fr);\r\n  gap: 10px;\r\n  color: var(--dsv-fg-2);\r\n  font-size: 14px;\r\n  line-height: 1.55;\r\n}\n.dsh-market-next__detail-caps svg{\r\n  margin-top: 3px;\r\n  color: var(--dsv-success);\r\n}\n.dsh-market-next__detail-meta{\r\n  margin: 0;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-sep{\r\n  color: var(--dsv-border);\r\n}\n.dsh-market-next__detail-src{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  color: var(--dsv-accent);\r\n  text-decoration: none;\r\n}\n.dsh-market-next__detail-src:hover{\r\n  color: color-mix(in oklab, var(--dsv-accent), black 8%);\r\n  text-decoration: underline;\r\n  text-underline-offset: 3px;\r\n}\n.dsh-market-next__detail-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 22px 40px;\r\n  border-top: 1px solid var(--dsv-border-soft);\r\n  background: var(--dsv-surface);\r\n}\n.dsh-market-next__detail-foot-left{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  min-width: 0;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__detail-vdd{\r\n  position: relative;\r\n}\n.dsh-market-next__detail-vbtn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-height: 44px;\r\n  padding: 0 10px 0 12px;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 9px;\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg);\r\n  font: inherit;\r\n  cursor: pointer;\r\n  transition: border-color 0.14s ease;\r\n}\n.dsh-market-next__detail-vbtn:hover:not(:disabled){\r\n  border-color: color-mix(in oklab, var(--dsv-accent), transparent 55%);\r\n}\n.dsh-market-next__detail-vbtn:disabled{\r\n  opacity: 0.6;\r\n  cursor: default;\r\n}\n.dsh-market-next__detail-vlabel{\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-vmono{\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 12.5px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next__detail-vbtn .dsh-market-next__detail-lvl{\r\n  font-size: 12.5px;\r\n  font-weight: 700;\r\n}\n.dsh-market-next__detail-chev{\r\n  color: var(--dsv-muted);\r\n  transition: transform 0.14s ease;\r\n}\n.dsh-market-next__detail-vbtn[aria-expanded='true'] .dsh-market-next__detail-chev{\r\n  transform: rotate(180deg);\r\n}\n.dsh-market-next__detail-vmenu{\r\n  position: absolute;\r\n  left: 0;\r\n  bottom: calc(100% + 8px);\r\n  z-index: 6;\r\n  width: min(304px, calc(100vw - 40px));\r\n  padding: 4px;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 12px;\r\n  background: var(--dsv-surface);\r\n  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);\r\n}\n.dsh-market-next__detail-vmenu-head{\r\n  margin: 0 0 4px;\r\n  padding: 8px 10px 6px;\r\n  border-bottom: 1px solid var(--dsv-border-soft);\r\n  color: var(--dsv-muted);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__detail-vlist{\r\n  display: grid;\r\n  gap: 2px;\r\n  margin: 0;\r\n  padding: 0;\r\n  max-height: min(340px, 60vh);\r\n  overflow-y: auto;\r\n  list-style: none;\r\n}\n.dsh-market-next__detail-vlist li{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  min-height: 54px;\r\n  padding: 8px 10px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-vlist li:hover,.dsh-market-next__detail-vlist li:focus{\r\n  background: var(--dsv-surface-warm);\r\n}\n.dsh-market-next__detail-vlist li[aria-selected='true']{\r\n  background: color-mix(in oklab, var(--dsv-accent), transparent 90%);\r\n}\n.dsh-market-next__detail-vwrap{\r\n  display: grid;\r\n  gap: 2px;\r\n  min-width: 0;\r\n  flex: 1;\r\n}\n.dsh-market-next__detail-vline{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next__detail-v{\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next__detail-tag{\r\n  color: var(--dsv-muted);\r\n  font-size: 10.5px;\r\n}\n.dsh-market-next__detail-vmeta{\r\n  color: var(--dsv-muted);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__detail-vlist li.is-off .dsh-market-next__detail-v{\r\n  text-decoration: line-through;\r\n  opacity: 0.65;\r\n}\n.dsh-market-next__detail-vlist li .dsh-market-next__detail-lvl{\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n}\n.dsh-market-next__detail-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-inline-start: auto;\r\n}\n.dsh-market-next__detail-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  min-height: 44px;\r\n  padding: 0 20px;\r\n  border: 1px solid transparent;\r\n  border-radius: 10px;\r\n  font: 600 14px/1 inherit;\r\n  font-family: inherit;\r\n  cursor: pointer;\r\n  transition: background-color 0.14s ease, color 0.14s ease, transform 0.14s ease;\r\n}\n.dsh-market-next__detail-btn--primary{\r\n  min-width: 128px;\r\n  background: var(--dsv-accent);\r\n  color: var(--dsv-accent-on);\r\n}\n.dsh-market-next__detail-btn--primary:hover:not(:disabled){\r\n  background: color-mix(in oklab, var(--dsv-accent), black 8%);\r\n}\n.dsh-market-next__detail-btn--primary:active:not(:disabled){\r\n  transform: translateY(1px);\r\n}\n.dsh-market-next__detail-btn--danger{\r\n  background: var(--dsv-danger);\r\n  color: var(--dsv-accent-on);\r\n}\n.dsh-market-next__detail-btn:disabled{\r\n  background: var(--dsv-surface-warm);\r\n  border-color: var(--dsv-border);\r\n  color: var(--dsv-muted);\r\n  cursor: not-allowed;\r\n  transform: none;\r\n}\n.dsh-market-next__detail-btn-ghost{\r\n  min-height: 40px;\r\n  padding: 0 12px;\r\n  border: none;\r\n  border-radius: 10px;\r\n  background: transparent;\r\n  color: var(--dsv-fg-2);\r\n  font: inherit;\r\n  font-size: 14px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-btn-ghost:hover:not(:disabled){\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-btn-ghost:disabled{\r\n  color: var(--dsv-muted);\r\n  cursor: not-allowed;\r\n}\n.dsh-market-next__detail .dsh-market-next__notice{\r\n  border-color: var(--dsv-border);\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg-2);\r\n}\n.dsh-market-next__detail .dsh-market-next__muted{\r\n  color: var(--dsv-muted);\r\n}\n@media (max-width: 720px){.dsh-market-next__detail-sheet{\r\n    width: 100vw;\r\n    max-width: 100vw;\r\n    height: 100dvh;\r\n    max-height: 100dvh;\r\n    border: 0;\r\n    border-radius: 0;\r\n  }\n.dsh-market-next__detail{\r\n    max-height: 100dvh;\r\n    height: 100dvh;\r\n  }\n.dsh-market-next__detail-head{\r\n    padding: 16px 20px 14px;\r\n    gap: 12px;\r\n  }\n.dsh-market-next__detail-icon{\r\n    width: 48px;\r\n    height: 48px;\r\n    border-radius: 12px;\r\n  }\n.dsh-market-next__detail-title{\r\n    font-size: 22px;\r\n  }\n.dsh-market-next__detail-body{\r\n    padding: 16px 20px 12px;\r\n    gap: 18px;\r\n  }\n.dsh-market-next__detail-desc{\r\n    font-size: 14.5px;\r\n  }\n.dsh-market-next__detail-factrow{\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\n.dsh-market-next__detail-fact{\r\n    padding: 10px 12px;\r\n  }\n.dsh-market-next__detail-fact:nth-child(3),.dsh-market-next__detail-fact:nth-child(4){\r\n    border-top: 1px solid var(--dsv-border-soft);\r\n  }\n.dsh-market-next__detail-fact-author{\r\n    grid-column: 1 / -1;\r\n    border-inline-start: 0;\r\n    border-top: 1px solid var(--dsv-border-soft);\r\n    padding: 10px 12px;\r\n  }\n.dsh-market-next__detail-fact-v{\r\n    font-size: 17px;\r\n    flex-wrap: wrap;\r\n  }\n.dsh-market-next__detail-audit{\r\n    grid-template-columns: auto minmax(0, 1fr);\r\n    padding: 12px 14px;\r\n  }\n.dsh-market-next__detail-audit-when{\r\n    grid-column: 1 / -1;\r\n    justify-items: start;\r\n    text-align: start;\r\n    margin-top: 2px;\r\n  }\n.dsh-market-next__detail-foot{\r\n    padding: 12px 20px;\r\n    gap: 10px;\r\n    flex-wrap: wrap;\r\n  }\n.dsh-market-next__detail-foot-left{\r\n    flex: 1 1 100%;\r\n  }\n.dsh-market-next__detail-actions{\r\n    width: 100%;\r\n    margin-inline-start: 0;\r\n  }}\n.dsh-market-next-footer-entry{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  width: 100%;\r\n  min-width: 0;\r\n  padding: 7px 10px;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary);\r\n  font: inherit;\r\n  font-size: 13px;\r\n  line-height: 20px;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next-footer-entry:hover{\r\n  background: var(--dsw-alias-interactive-bg-hover);\r\n  color: var(--dsw-alias-label-primary);\r\n}\n.dsh-market-next-footer-entry:focus-visible{\r\n  outline: 2px solid var(--dsw-alias-state-business-primary);\r\n  outline-offset: 1px;\r\n}\n.dsh-market-next-footer-entry svg{\r\n  flex: none;\r\n}\n.dsh-market-next-footer-entry-label{\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next-footer-entry.is-rail{\r\n  justify-content: center;\r\n  width: 36px;\r\n  height: 36px;\r\n  margin: 0 auto;\r\n  padding: 0;\r\n}\n.dsh-market-next__detail-cmd{\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr);\r\n  align-items: center;\r\n  gap: 4px 12px;\r\n}\n.dsh-market-next__detail-cmd-label{\r\n  margin: 0;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-cmd-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  min-width: 0;\r\n  padding: 3px 4px 3px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__detail-cmd-code{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  white-space: pre;\r\n  padding: 3px 0;\r\n  scrollbar-width: none;\r\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text);\r\n  user-select: text;\r\n}\n.dsh-market-next__detail-cmd-code::-webkit-scrollbar{\r\n  height: 0;\r\n  width: 0;\r\n}\n.dsh-market-next__detail-cmd-copy{\r\n  flex: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 24px;\r\n  height: 24px;\r\n  padding: 0;\r\n  border: 1px solid transparent;\r\n  border-radius: 5px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-cmd-copy:hover{\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__detail-cmd-copy.is-done{\r\n  border-color: var(--dshm-success);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__detail-cmd-none{\r\n  grid-column: 2;\r\n  margin: 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}";

    // package.json
    var package_default = {
      name: "dsh-market-next",
      version: "0.2.1",
      license: "MIT",
      author: "xingcha-lab",
      publishConfig: {
        access: "public"
      },
      repository: {
        type: "git",
        url: "git+https://github.com/xingcha-lab/dsh-market-next.git"
      },
      homepage: "https://github.com/xingcha-lab/dsh-market-next#readme",
      bugs: {
        url: "https://github.com/xingcha-lab/dsh-market-next/issues"
      },
      type: "module",
      description: "The DSH plugin market: the dsh.so trusted layer installs, runs and audits every plugin for you — only the safe ones make it on. GitHub and npm rankings then show you what everyone is actually using: not a list that will take anything, but a curated market you feel confident installing from.",
      exports: {
        ".": "./index.js",
        "./client": "./client.js",
        "./constants": "./constants.js",
        "./icon": "./icon.svg",
        "./locale/*.json": "./locale/*.json"
      },
      files: [
        "index.js",
        "client.js",
        "constants.js",
        "constants.d.ts",
        "host/",
        "cordis.patch.yml",
        "icon.svg",
        "assets/",
        "locale/*.json",
        "README.md",
        "README.en.md",
        "README.ja.md"
      ],
      scripts: {
        build: "node scripts/build.mjs",
        check: "node scripts/build.mjs --check-only",
        test: "node scripts/test-client.mjs && node scripts/test-host.mjs",
        validate: "node scripts/validate.mjs",
        "validate:live": "node scripts/validate.mjs --live"
      },
      devDependencies: {
        "@types/react": "^19.2.0",
        "@types/react-dom": "^19.2.0",
        esbuild: "^0.25.10",
        "lucide-react": "^1.73.0",
        react: "^19.2.0",
        "react-dom": "^19.2.0",
        typescript: "^5.9.0"
      },
      peerDependencies: {
        "@deepseek-ai/cordis": "*",
        "@deepseek-ai/dsh": "*",
        "@deepseek-ai/dsh-client-locale": "*",
        "@deepseek-ai/dsh-client-ui-layout": "*",
        "@deepseek-ai/dsh-client-ui-sidebar": "*",
        "@deepseek-ai/dsh-host-webserver": "*"
      },
      peerDependenciesMeta: {
        "@deepseek-ai/cordis": {
          optional: true
        },
        "@deepseek-ai/dsh": {
          optional: true
        },
        "@deepseek-ai/dsh-client-locale": {
          optional: true
        },
        "@deepseek-ai/dsh-client-ui-layout": {
          optional: true
        },
        "@deepseek-ai/dsh-client-ui-sidebar": {
          optional: true
        },
        "@deepseek-ai/dsh-host-webserver": {
          optional: true
        }
      },
      dsh: {
        bundle: {
          patch: "./cordis.patch.yml"
        },
        client: {
          platform: "web",
          immediately: true,
          inject: [
            "@deepseek-ai/dsh-client-locale",
            "@deepseek-ai/dsh-client-ui-layout",
            "@deepseek-ai/dsh-client-ui-sidebar"
          ]
        }
      }
    };

    // constants.js
    var PANEL_ID = "dsh-market-next";
    var API_PREFIX = "/dsh-market-next/api";
    var REPORT_API_PREFIX = API_PREFIX;
    var LANGUAGE_FEEDS = Object.freeze({
      zh: "https://cdn.dsh.so/plugins-index.zh.json",
      en: "https://cdn.dsh.so/plugins-index.en.json"
    });
    var FEED_LANGS = Object.freeze(["zh", "en"]);
    var DETAIL_TTL_MS = 24 * 60 * 60 * 1e3;
    var NOT_FOUND_TTL_MS = 60 * 60 * 1e3;
    var MAX_FEED_BYTES = 96 * 1024 * 1024;
    var MAX_BODY_BYTES = 64 * 1024;
    var MARKET_VERSION = package_default.version;
    var MARKET_PACKAGE = "dsh-market-next";
    var MARKET_REPOSITORY = "https://github.com/xingcha-lab/dsh-market-next";
    var MARKET_WEBSITE = "https://dsh.so";
    var MARKET_FEEDBACK_EMAIL = "hello@dsh.so";
    var MARKET_ISSUES_URL = "https://github.com/xingcha-lab/dsh-market-next/issues/new";
    var DATA_LICENSE_SPDX = "CC-BY-NC-4.0";
    var DATA_LICENSE_NAME = "CC BY-NC 4.0";
    var DATA_LICENSE_URL = "https://creativecommons.org/licenses/by-nc/4.0/";
    var DATA_LICENSE_ATTRIBUTION = "dsh.so — DSH Plugin Registry (https://www.dsh.so)";
    var NPMMIRROR_REGISTRY = "https://registry.npmmirror.com";
    var PUBLISH_URL = "https://www.dsh.so/submit";
    var EDITORIAL_TTL_MS = 6 * 60 * 60 * 1e3;
    var EDITORIAL_RETRY_MS = 10 * 60 * 1e3;
    var EDITORIAL_MAX_BYTES = 4 * 1024 * 1024;
    var EDITORIAL_SNAPSHOT = Object.freeze([
      "modlens",
      "dshgo",
      "dsh-purge-2",
      "dsh-our-free-model-2",
      "dsh-bili-whale"
    ]);

    // src/plugin/version-scope.ts
    function coreVersion(version) {
      if (typeof version !== "string") return "";
      const dash = version.indexOf("-");
      const plus = version.indexOf("+");
      const end = [dash, plus].filter((index) => index >= 0).sort((a, b) => a - b)[0];
      return (end === void 0 ? version : version.slice(0, end)).trim();
    }
    function verificationOutcome(record) {
      if (record === null || record === void 0) return "unknown";
      if (record.verified === true) return "passed";
      if (record.status === "passed") return "passed";
      if (record.status === "failed") return "failed";
      return "unknown";
    }
    function pluginVersionOf(record) {
      const id = record.sourceRecordId;
      if (typeof id !== "string") return null;
      const marker = id.lastIndexOf("@dsh");
      if (marker <= 0) return null;
      const head = id.slice(0, marker);
      const at = head.lastIndexOf("@");
      if (at < 0 || at === head.length - 1) return null;
      return head.slice(at + 1);
    }
    function parseVersion(value) {
      const trimmed = value.trim().replace(/^v/, "");
      const dash = trimmed.indexOf("-");
      const coreText = dash === -1 ? trimmed : trimmed.slice(0, dash);
      const preText = dash === -1 ? "" : trimmed.slice(dash + 1);
      const core = coreText === "" ? [] : coreText.split(".").map((part) => {
        const number = Number(part);
        return Number.isFinite(number) ? number : 0;
      });
      return { core, pre: preText === "" ? [] : preText.split(".") };
    }
    function compareVersions(left, right) {
      const a = parseVersion(left);
      const b = parseVersion(right);
      const width = Math.max(a.core.length, b.core.length);
      for (let index = 0; index < width; index += 1) {
        const x = a.core[index] ?? 0;
        const y = b.core[index] ?? 0;
        if (x !== y) return x < y ? -1 : 1;
      }
      if (a.pre.length === 0 && b.pre.length === 0) return 0;
      if (a.pre.length === 0) return 1;
      if (b.pre.length === 0) return -1;
      const preWidth = Math.max(a.pre.length, b.pre.length);
      for (let index = 0; index < preWidth; index += 1) {
        const x = a.pre[index];
        const y = b.pre[index];
        if (x === void 0) return -1;
        if (y === void 0) return 1;
        if (x === y) continue;
        const nx = Number(x);
        const ny = Number(y);
        const xNumeric = Number.isFinite(nx) && x.trim() !== "";
        const yNumeric = Number.isFinite(ny) && y.trim() !== "";
        if (xNumeric && yNumeric) return nx < ny ? -1 : 1;
        if (xNumeric) return -1;
        if (yNumeric) return 1;
        return x < y ? -1 : 1;
      }
      return 0;
    }
    function newestPass(records) {
      let best = null;
      for (const record of records) {
        if (verificationOutcome(record) !== "passed") continue;
        if (best === null) {
          best = record;
          continue;
        }
        const left = typeof record.version === "string" ? record.version : "";
        const right = typeof best.version === "string" ? best.version : "";
        if (left === "") continue;
        if (right === "") {
          best = record;
          continue;
        }
        const order = compareVersions(left, right);
        if (order > 0 || order === 0 && (record.checkedAt ?? "") > (best.checkedAt ?? "")) best = record;
      }
      return best;
    }
    function scopeOf(records, runtimeVersion) {
      const usable = (records ?? []).filter((record) => verificationOutcome(record) !== "unknown");
      const latestPassed = newestPass(usable);
      const runtime = typeof runtimeVersion === "string" ? runtimeVersion.trim() : "";
      if (usable.length === 0 || runtime === "") {
        return { state: "unknown", current: null, latestPassed, match: null };
      }
      const exact = usable.find((record) => typeof record.version === "string" && record.version.trim() === runtime) ?? null;
      const core = coreVersion(runtime);
      const sameLine = core === "" ? null : usable.find(
        (record) => typeof record.version === "string" && coreVersion(record.version) === core
      ) ?? null;
      const current3 = exact ?? sameLine;
      if (current3 !== null) {
        return {
          state: verificationOutcome(current3) === "passed" ? "current" : "current-failed",
          current: current3,
          latestPassed,
          match: exact === null ? "line" : "exact"
        };
      }
      return { state: latestPassed === null ? "never" : "historical", current: null, latestPassed, match: null };
    }
    function levelNumberOf(level) {
      if (typeof level !== "string") return null;
      const match = /L(\d)/.exec(level);
      return match === null ? null : Number(match[1]);
    }
    function standingOf(indexLevel, records, runtimeVersion) {
      const scope = scopeOf(records, runtimeVersion);
      const usable = (records ?? []).filter((record2) => verificationOutcome(record2) !== "unknown");
      const current3 = scope.current;
      const record = current3 ?? newestFirst(usable)[0] ?? null;
      if (record === null) {
        return { level: indexLevel, passed: null, record: null, basis: "index", indexLevel, scope };
      }
      return {
        level: levelNumberOf(record.level) ?? indexLevel,
        passed: verificationOutcome(record) === "passed",
        record,
        basis: current3 === null ? "latest" : "runtime",
        indexLevel,
        scope
      };
    }
    function newestFirst(records) {
      return [...records].sort((left, right) => {
        const a = typeof left.version === "string" ? left.version : "";
        const b = typeof right.version === "string" ? right.version : "";
        if (a === "" || b === "") return a === "" ? 1 : -1;
        return compareVersions(b, a);
      });
    }

    // src/i18n.ts
    var DEFAULT_LANG = "zh";
    var DICT = {
      // the sidebar entry itself
      panelLabel: { zh: "DSH.SO 插件市场", en: "DSH.SO Plugin Market" },
      sidebarMarket: { zh: "插件市场", en: "Plugin market" },
      // view switching and ordering
      market: { zh: "插件市场", en: "Plugin market" },
      installed: { zh: "已安装", en: "Installed" },
      /**
       * The page title. There is no Skill market planned, so the market names itself instead
       * of presenting a tab strip with one entry.
       */
      marketTitle: { zh: "DSH.SO 插件市场", en: "DSH.SO Plugin Market" },
      /** What the short name leaves out: the two checks every entry passes through. */
      marketSubtitle: { zh: "安全审计与安装验证", en: "security audits and install verification" },
      feedRecommended: { zh: "发现", en: "Discover" },
      feedLeaderboard: { zh: "榜单", en: "Leaderboards" },
      npmTotal: { zh: "npm 累计下载", en: "npm total downloads" },
      npmTotalHint: { zh: "npm 累计下载 {n} 次", en: "{n} npm downloads in total" },
      version: { zh: "版本", en: "Version" },
      features: { zh: "特色信息", en: "Highlights" },
      maintenance: { zh: "维护状态", en: "Maintenance" },
      author: { zh: "作者", en: "Author" },
      close: { zh: "关闭", en: "Close" },
      authorSummary: { zh: "{n} 个插件 · ★ {stars}", en: "{n} plugins · ★ {stars}" },
      authorPageSummary: {
        zh: "{n} 个插件 · 累计 {stars} Star · 覆盖 {domains} 个能力分类",
        en: "{n} plugins · {stars} stars · across {domains} capability areas"
      },
      authorPageBreadcrumb: { zh: "作者页导航", en: "Author page navigation" },
      authorPageAuthor: { zh: "作者", en: "Author" },
      authorPageMetrics: { zh: "作者聚合指标", en: "Author metrics" },
      authorEcoCount: { zh: "个生态条目", en: "ecosystem entries" },
      authorNormalCount: { zh: "个普通插件", en: "regular plugins" },
      authorPluginsLabel: { zh: "插件", en: "Plugins" },
      authorStars: { zh: "累计 Star", en: "Total stars" },
      authorDownloads: { zh: "累计下载", en: "Total downloads" },
      authorL4: { zh: "L4+ 收录", en: "L4+ listed" },
      authorStarsSub: { zh: "GitHub 星标合计", en: "GitHub stars combined" },
      authorDownloadsSub: { zh: "npm 官方 + 镜像", en: "npm official + mirrors" },
      authorL4Sub: { zh: "安装或运行验证等级", en: "install or run verification tier" },
      ecosystemShort: { zh: "生态", en: "eco" },
      normalShort: { zh: "普通", en: "regular" },
      copyLink: { zh: "复制链接", en: "Copy link" },
      backToMarket: { zh: "返回市场", en: "Back to market" },
      authorFilterLabel: { zh: "筛选作者插件", en: "Filter this author's plugins" },
      authorFilterAll: { zh: "全部", en: "All" },
      authorFilterNormal: { zh: "普通插件", en: "Regular plugins" },
      authorFilterEco: { zh: "生态条目", en: "Ecosystem entries" },
      authorEmptyTitle: { zh: "没有符合条件的插件", en: "No plugins match" },
      authorEmptyText: { zh: "清除筛选可查看该作者的全部插件。", en: "Clear the filter to see all of this author's plugins." },
      authorPlugins: { zh: "查看 {name} 的全部插件", en: "See every plugin by {name}" },
      detailPage: { zh: "插件详情", en: "Plugin page" },
      openOnDs: { zh: "在 dsh.so 上打开该插件页", en: "Open this plugin on dsh.so" },
      authorFilterActive: { zh: "作者：{name}", en: "Author: {name}" },
      clearAuthor: { zh: "清除作者筛选", en: "Clear the author filter" },
      /** Sentences quoted from the plugin's own description, not a generated capability list. */
      capabilities: { zh: "它做什么", en: "What it does" },
      securityLevel: { zh: "安全等级", en: "Security level" },
      installCount: { zh: "安装", en: "Installs" },
      compositeScore: { zh: "综合评分", en: "Score" },
      scoreOutOf: { zh: "/ 100", en: "/ 100" },
      compositeScoreHint: { zh: "本站计算：45% 星标 + 35% 累计安装 + 20% 安装验证等级（当前 {n} 分）", en: "Computed here: 45% stars + 35% lifetime installs + 20% verification rung (score {n})" },
      versionsHint: { zh: "该插件的逐 DSH 版本验证记录", en: "Per-DSH-version verification records" },
      versionsUnavailable: { zh: "暂无逐版本验证记录", en: "No per-version records yet" },
      versionsNoVerified: { zh: "暂无验证记录", en: "No verification records yet" },
      dshVersion: { zh: "DSH 版本", en: "DSH version" },
      result: { zh: "结果", en: "Result" },
      pluginVersion: { zh: "插件版本", en: "Plugin version" },
      testedAt: { zh: "测试时间", en: "Tested" },
      yourVersion: { zh: "你的版本", en: "Your version" },
      verifyPassed: { zh: "验证通过", en: "passed" },
      verifyFailed: { zh: "未通过", en: "failed" },
      verifyUnknown: { zh: "未验证", en: "not verified" },
      /** The version-scoped chip: what the record proves about the release you run. */
      scopeCurrent: { zh: "本版通过", en: "passed on your DSH" },
      scopeHistorical: { zh: "历史通过", en: "passed on an older DSH" },
      scopeCurrentFailed: { zh: "本版未通过", en: "failed on your DSH" },
      scopeNever: { zh: "无通过记录", en: "no passing record" },
      scopeUntested: { zh: "本版未测", en: "untested on your DSH" },
      scopeDetailCurrent: { zh: "已在 dsh {version} 实测通过", en: "Run-tested on dsh {version}, the release you are running" },
      scopeDetailLine: {
        zh: "dsh {tested} 实测通过，与本机 dsh {local} 同属 {core} 版本",
        en: "Run-tested on dsh {tested}, on the same {core} release line as your dsh {local}"
      },
      scopeDetailHistorical: {
        zh: "dsh {version} 实测通过（{date}）；本机 dsh {local} 尚无记录",
        en: "Passed on dsh {version} ({date}); no record for your dsh {local}"
      },
      scopeDetailFailed: { zh: "dsh {version} 上实测未通过", en: "Failed its run test on dsh {version}" },
      scopeDetailNever: { zh: "有测试记录，但没有一次通过", en: "Records exist, but none passed" },
      scopeDetailUnscoped: {
        zh: "dsh.so 的实测结论，未标注适用于哪个 dsh 版本",
        en: "dsh.so's run-test result, not scoped to a dsh release here"
      },
      latestTested: { zh: "最新测试版", en: "latest tested" },
      /** How a plugin version was established, and what it means when it was not. */
      versionFact: { zh: "插件版本", en: "Plugin version" },
      versionLatest: { zh: "最新版", en: "latest" },
      versionTested: { zh: "已测 {version}", en: "tested {version}" },
      versionUnknown: { zh: "版本未知", en: "version unknown" },
      versionPinnedHint: { zh: "安装命令固定了 {version}", en: "The install command pins {version}" },
      versionLatestHint: {
        zh: "安装命令没有固定版本，装的是发布方最新版",
        en: "The install command pins no version; it installs the publisher's newest release"
      },
      versionRefHint: { zh: "安装命令指向 {ref}，没有可显示的版本号", en: "The command points at {ref}, which carries no version number" },
      versionTestedHint: {
        zh: "安装命令没有固定版本；dsh.so 最近实测的是 {version}",
        en: "No pinned install command; dsh.so last tested {version}"
      },
      versionInstalledHint: { zh: "本机已安装 {version}", en: "Installed here: {version}" },
      versionUnknownHint: { zh: "索引和详情都没有给出这个插件的版本号", en: "Neither the index nor the document names a version" },
      /*
       * A pass on another release is the normal state right after a DSH upgrade, not a red
       * flag: it must not read as a warning, or the ordinary case scares people off.
       */
      verdictScopeStale: {
        zh: "可安装",
        en: "Installable"
      },
      verdictScopeStaleNote: {
        zh: "dsh.so 在 dsh {version}（{date}）实测通过；本机 dsh {local} 还没有单独的实测记录，安装前会先检查兼容性。",
        en: "Run-tested on dsh {version} ({date}); your dsh {local} has no test of its own yet — compatibility is checked before install."
      },
      /** The rung cell when the newest record disagrees with the index. */
      levelFailed: { zh: "未通过", en: "failed" },
      levelStaleHint: {
        zh: "索引标注 {index}；最新记录为 {level} · {result}（dsh {version}，{date}）",
        en: "The index says {index}; the newest record is {level} · {result} (dsh {version}, {date})"
      },
      verdictLatestFailed: { zh: "最新验证未通过，请谨慎安装", en: "The newest verification failed; install with caution" },
      verdictLatestFailedNote: {
        zh: "dsh {version} 上的 {level} 实测未通过（{date}）；索引仍标 {index}，这里以最新记录为准。",
        en: "The {level} run on dsh {version} did not pass ({date}); the index still says {index}, and the newest record wins here."
      },
      verdictScopeFailed: {
        zh: "本版运行测试未通过，请谨慎安装",
        en: "Failed its run test on your DSH; install with caution"
      },
      verdictScopeFailedNote: {
        zh: "dsh.so 在 dsh {version} 上的实测未通过，这个版本上运行可能出错。",
        en: "The run test on dsh {version} did not pass, so it may misbehave on this release."
      },
      securityVerdict: { zh: "安全结论", en: "Security verdict" },
      verdictSafe: { zh: "可放心安装", en: "Safe to install" },
      /*
       * L4 means "it installed in the sandbox"; the run was never done. "运行测试未通过"
       * claimed a failure that did not happen.
       */
      verdictRunUnverified: {
        zh: "可安装，运行未验证",
        en: "Installable; the run is untested"
      },
      verdictVerificationFailed: {
        zh: "安装验证未通过，请谨慎安装",
        en: "Install verification failed; install with caution"
      },
      verdictPreinstallNote: {
        zh: "安装前会检查包与 DSH 兼容性；失败会回滚本次 profile 变更。",
        en: "Preflight checks the package and DSH compatibility; a failed install rolls back the profile change."
      },
      verdictEcosystemPlugin: {
        zh: "生态插件，官方管理器不可安装",
        en: "Ecosystem plugin; the official manager cannot install it"
      },
      verdictEcosystemApp: {
        zh: "生态应用，不通过插件方式安装",
        en: "Ecosystem app; not installed as a plugin"
      },
      verdictAvoid: { zh: "不建议安装", en: "Not recommended" },
      verdictCautionInstall: { zh: "建议谨慎安装", en: "Install with care" },
      verdictRiskUnknown: { zh: "安全等级待定", en: "Security level pending" },
      verdictRepoGone: { zh: "仓库已删除", en: "Repository deleted" },
      timesUnit: { zh: "次", en: "" },
      securityCheck: { zh: "安全检查", en: "Security" },
      updatedAgo: { zh: "{when}有更新", en: "Updated {when}" },
      updatedOn: { zh: "更新于 {date}", en: "Updated {date}" },
      viewOnDs: { zh: "DSH.SO 查看插件详情", en: "View plugin on DSH.SO" },
      scannedAgo: { zh: "{when}扫描", en: "Scanned {when}" },
      criticalFindings: { zh: "{n} 个严重问题", en: "{n} critical findings" },
      today: { zh: "今天", en: "today" },
      yesterday: { zh: "昨天", en: "yesterday" },
      daysAgo: { zh: "{n} 天前", en: "{n} days ago" },
      monthsAgo: { zh: "{n} 个月前", en: "{n} months ago" },
      yearsAgo: { zh: "{n} 年前", en: "{n} years ago" },
      dshEngines: { zh: "兼容 DSH 版本", en: "DSH compatibility" },
      openSourceLicense: { zh: "开源许可", en: "License" },
      rankMetrics: { zh: "榜单指标", en: "Leaderboard standing" },
      share: { zh: "分享", en: "Share" },
      /** The share import flow: the paste dialog, the difference sheet and the card sheet. */
      shareImportTitle: { zh: "导入分享", en: "Import a share" },
      shareImportLead: { zh: "粘贴分享码、分享链接，或一段 `dsh plugin add` 命令。", en: "Paste a share code, a share link, or a `dsh plugin add` block." },
      shareImportPlaceholder: { zh: "例如 8FK2QX9M，或 https://www.dsh.so/s/…", en: "For example 8FK2QX9M, or https://www.dsh.so/s/…" },
      shareImportAction: { zh: "导入", en: "Import" },
      shareImportPaste: { zh: "从剪贴板粘贴", en: "Paste from clipboard" },
      shareImportHint: { zh: "只读取这一处输入，不会自动安装。", en: "Nothing installs until you confirm in the list." },
      shareImportInvalid: { zh: "没认出这段内容：分享码、分享链接或安装命令都行。", en: "That is not a share code, link or install block." },
      shareItemsGone: { zh: "这份分享已不存在，或作者撤回了它。", en: "This share is gone, or its author withdrew it." },
      shareOpenLink: { zh: "在浏览器打开", en: "Open in the browser" },
      shareClipboardTitle: { zh: "剪贴板里有一份分享", en: "The clipboard holds a share" },
      shareClipboardLead: { zh: "打开它之前先看一眼：这份分享列出了什么。", en: "Take a look before it opens: what the share lists." },
      shareClipboardConfirm: { zh: "打开这份分享", en: "Open this share" },
      shareClipboardReadFailed: { zh: "读不到剪贴板，请手动粘贴。", en: "Could not read the clipboard; paste it manually." },
      shareDiffTitle: { zh: "{label}", en: "{label}" },
      shareDiffTitlePlain: { zh: "这份分享的 {n} 个插件", en: "{n} plugins in this share" },
      shareDiffLead: { zh: "冻结于 {when} · 先看差异，再决定装什么。", en: "Frozen {when} · read the difference before installing." },
      shareDiffLeadBlock: { zh: "来自一段安装命令 · 先看差异，再决定装什么。", en: "From an install block · read the difference before installing." },
      shareDiffLoading: { zh: "正在解析这份分享…", en: "Resolving this share…" },
      shareDiffFailed: { zh: "这份分享读不出来。", en: "This share could not be read." },
      shareDiffEmpty: { zh: "这份分享里没有插件。", en: "This share lists no plugins." },
      shareDiffDifferent: { zh: "版本不同", en: "Other version" },
      shareDiffMissing: { zh: "本机没有", en: "Not installed" },
      shareDiffSame: { zh: "已一致", en: "Already matches" },
      shareDiffExtra: { zh: "本机另有", en: "Also installed here" },
      shareDiffResult: { zh: "装好 {ok} 个，失败 {failed} 个。", en: "{ok} installed, {failed} failed." },
      shareDiffFailures: { zh: "失败：{names}；另有 {rest} 个。", en: "Failed: {names}; {rest} more." },
      shareInstallAll: { zh: "全部装成这一套（{n}）", en: "Install all {n}" },
      shareInstallMissing: { zh: "只补缺的（{n}）", en: "Install the missing {n}" },
      shareCardTitle: { zh: "分享卡片", en: "Share card" },
      shareCardOpen: { zh: "打开分享卡", en: "Open the share card" },
      shareCardBusy: { zh: "正在生成卡片…", en: "Drawing the card…" },
      shareCardFailed: { zh: "卡片没画出来。", en: "The card did not render." },
      shareCardDownload: { zh: "保存这张卡片", en: "Save this card" },
      shareCardDownloadAll: { zh: "保存全部", en: "Save all pages" },
      shareCardLongPress: { zh: "长按图片保存到相册。", en: "Long-press the image to save it." },
      shareCardPrev: { zh: "上一页", en: "Previous page" },
      shareCardNext: { zh: "下一页", en: "Next page" },
      shareCardQrLabel: { zh: "安装码", en: "Install code" },
      shareCardQrNone: { zh: "不带二维码", en: "Without QR" },
      shareCardQrWith: { zh: "带二维码", en: "With QR" },
      copied: { zh: "已复制", en: "Copied" },
      /** The npm board is computed from the catalogue, not curated — the line says so. */
      npmBoardHint: { zh: "累计下载 Top 200 · 本地索引计算", en: "Top 200 by lifetime downloads, computed from the local catalogue" },
      rankFeedHint: { zh: "精选榜单 · 人工收录", en: "Curated boards" },
      rankBoard: { zh: "榜单分类", en: "Leaderboard" },
      addPlugin: { zh: "添加插件", en: "Add plugin" },
      addFromMarket: { zh: "从插件市场添加", en: "Add from the plugin market" },
      addFromMarketHint: {
        zh: "浏览 dsh.so 上的插件，按分类筛选后一键安装",
        en: "Browse dsh.so plugins, filter by domain, install in one click"
      },
      installedButton: { zh: "已安装", en: "Installed" },
      installedHint: { zh: "管理已安装的插件", en: "Manage the installed plugins" },
      addPluginHint: { zh: "输入包名或仓库地址安装插件", en: "Install a plugin by package name or repository" },
      addPluginTitle: { zh: "添加插件", en: "Add a plugin" },
      addPluginGuide: { zh: "插件安装引导和示例", en: "Install guide and examples" },
      registryHostShort: { zh: "跟随宿主", en: "Host default" },
      addGuidePackage: { zh: "— npm 包名", en: "— npm package name" },
      addGuideVersion: { zh: "— 指定版本", en: "— a pinned version" },
      addGuideGitHub: { zh: "— GitHub 仓库", en: "— a GitHub repository" },
      addGuideLocal: { zh: "— 本地目录（link: 亦可）", en: "— a local directory (link: works too)" },
      addGuideBuilds: { zh: "安装时若包内声明了构建脚本，DSH 会先停下来让你确认。", en: "If the package declares install scripts, DSH stops for your approval first." },
      addPluginWarning: { zh: "⚠ 请确认插件来源可信。插件在本机以你的权限运行，来源不明的插件可能损坏 DeepSeek Harness，或读取和泄露你的数据。", en: "⚠ Only install plugins you trust. They run with your permissions on this machine, so an unknown plugin can damage DeepSeek Harness or read your data." },
      addPluginBody: {
        zh: "输入插件的包名、GitHub 仓库地址或本地目录路径。",
        en: "Enter a package name, a GitHub repository, or a local directory path."
      },
      addPluginPlaceholder: { zh: "例如 dsh-plugin-whale-pet", en: "For example dsh-plugin-whale-pet" },
      addPluginEmpty: { zh: "请输入包名或仓库地址。", en: "Enter a package name or repository." },
      addPluginInvalid: {
        zh: "这个地址看起来不像合法的包名或仓库地址。",
        en: "That does not look like a package name or repository address."
      },
      backToTop: { zh: "回到顶部", en: "Back to top" },
      bestMatch: { zh: "最佳匹配", en: "Best match" },
      mostStars: { zh: "Star 最多", en: "Most stars" },
      quality: { zh: "质量优先", en: "Quality" },
      sortBy: { zh: "排序方式", en: "Sort by" },
      popular: { zh: "最热门", en: "Popular" },
      az: { zh: "名称 A–Z", en: "A–Z" },
      verified: { zh: "验证最高", en: "Verified" },
      // toolbar
      searchPlaceholder: { zh: "搜索插件、作者、标签…", en: "Search plugins, authors, topics…" },
      filters: { zh: "筛选", en: "Filters" },
      all: { zh: "全部", en: "All" },
      /** Shown while the shipped selection is in force, so the narrowing is not invisible. */
      defaultFilterHint: { zh: "默认：仅 L5 运行通过", en: "Default: L5 run-tested only" },
      pluginCount: { zh: "{n} 个插件", en: "{n} plugins" },
      /**
       * The plugin markets, kept out of the directory grid.
       *
       * A market lists this same catalogue, so it would sit on top of the plugins it lists;
       * the link and its explanation are the whole control, and a search or a filter brings
       * them back on its own.
       */
      indexOf: { zh: "索引日期 {date}", en: "Index of {date}" },
      noDataYet: { zh: "暂无数据", en: "No data yet" },
      stale: { zh: "已过期", en: "stale" },
      refreshIndex: { zh: "重新校验索引", en: "Revalidate the cached index" },
      refreshData: { zh: "更新数据", en: "Update data" },
      dataUpdatedAt: { zh: "更新于 {time}", en: "Updated {time}" },
      refreshing: { zh: "刷新中…", en: "Refreshing…" },
      refreshList: { zh: "重新读取已安装列表", en: "Reload the installed list" },
      // facet groups
      /** The ladder measures installability; naming it "verification" read as a trust score. */
      verification: { zh: "安装验证等级", en: "Install verification" },
      risk: { zh: "风险等级", en: "Risk" },
      riskLow: { zh: "低风险", en: "Low" },
      riskMedium: { zh: "中风险", en: "Medium" },
      riskHigh: { zh: "高风险", en: "High" },
      riskCritical: { zh: "严重风险", en: "Critical" },
      riskPending: { zh: "待扫描", en: "Pending scan" },
      riskPendingHint: {
        zh: "dsh.so 尚未完成该插件的安全扫描",
        en: "dsh.so has not finished scanning this plugin yet"
      },
      kind: { zh: "类型", en: "Kind" },
      installableOnly: { zh: "仅看可安装", en: "Installable only" },
      resetFilters: { zh: "重置筛选", en: "Reset filters" },
      // list states
      loading: { zh: "加载中…", en: "Loading…" },
      showMore: { zh: "显示更多", en: "Show more" },
      noMatch: { zh: "没有匹配的插件。", en: "No plugin matches these filters." },
      searchInstalled: { zh: "搜索已安装", en: "Search installed" },
      rowsLabel: { zh: "挂载模块", en: "Modules" },
      overridesLabel: { zh: "覆盖行", en: "Overrides" },
      officialBadge: { zh: "官方", en: "Official" },
      managedElsewhere: { zh: "由配置管理，不能在这里切换", en: "Managed by configuration" },
      expand: { zh: "展开", en: "Expand" },
      collapse: { zh: "收起", en: "Collapse" },
      notCached: { zh: "索引尚未缓存，点刷新下载。", en: "The index is not cached yet. Refresh to download it." },
      indexReadFailed: { zh: "读取索引失败：{msg}", en: "Could not read the index: {msg}" },
      apiUnreachable: { zh: "无法连接宿主 API：{msg}", en: "The Host API is unreachable: {msg}" },
      retry: { zh: "重试", en: "Retry" },
      mostStarred: { zh: "星标最多", en: "Most starred" },
      mostStarredHint: { zh: "按星标排序的首页精选", en: "Top of the index by stars" },
      featuredTitle: { zh: "精选插件", en: "Featured" },
      featuredRefresh: { zh: "换一批", en: "Another batch" },
      featuredRefreshHint: {
        zh: "从同一分类里换一组精选插件",
        en: "Draw another set from the same category"
      },
      // cards
      noDescription: { zh: "暂无描述", en: "No description provided." },
      starsLabel: { zh: "{n} 星标", en: "{n} stars" },
      /** The leaderboard's `downloads` field is weekly; the cumulative figure arrives as a bucket label. */
      totalDownloadsLabel: { zh: "npm 累计下载 {n} 次", en: "{n} npm downloads in total" },
      /** Tooltip for the npm-total board, whose value is a published bucket, not a number. */
      cumulativeLabel: { zh: "累计下载区间（来源：dsh.so 榜单）", en: "Cumulative downloads bucket (from the dsh.so leaderboard)" },
      downloadsLabel: { zh: "npm 周下载 {n} 次", en: "{n} npm downloads this week" },
      installedBadge: { zh: "已安装", en: "Installed" },
      builtInBadge: { zh: "内置", en: "Built in" },
      localLink: { zh: "本地链接", en: "Local link" },
      unmanaged: { zh: "不受管理", en: "Unmanaged" },
      // installed view
      installedUnavailable: { zh: "已安装列表暂时不可用", en: "The installed list is unavailable" },
      readingBundles: { zh: "正在读取已安装插件…", en: "Reading installed bundles…" },
      noBundles: { zh: "当前 profile 没有已安装的插件。", en: "No bundles are installed in this profile." },
      bundlesReadFailed: { zh: "无法读取已安装插件：{msg}", en: "Could not read installed bundles: {msg}" },
      details: { zh: "详情", en: "Details" },
      uninstall: { zh: "卸载", en: "Uninstall" },
      enabled: { zh: "已启用", en: "Enabled" },
      disabled: { zh: "已停用", en: "Disabled" },
      // toasts and failures
      installAction: { zh: "安装 {name}", en: "Install {name}" },
      uninstallAction: { zh: "卸载 {name}", en: "Uninstall {name}" },
      enableAction: { zh: "启用 {name}", en: "Enable {name}" },
      disableAction: { zh: "停用 {name}", en: "Disable {name}" },
      installFailed: { zh: "安装失败：{msg}", en: "Install failed: {msg}" },
      uninstallFailed: { zh: "卸载失败：{msg}", en: "Uninstall failed: {msg}" },
      changeFailed: { zh: "变更失败：{msg}", en: "Change failed: {msg}" },
      cannotUninstallSelf: {
        zh: "市场无法卸载自身，请到「设置 → 插件」操作。",
        en: "The market cannot uninstall itself. Use Settings → Plugins instead."
      },
      cannotDisableSelf: {
        zh: "停用市场会让这个面板消失，请到「设置 → 插件」操作。",
        en: "Disabling the market would remove this panel. Use Settings → Plugins instead."
      },
      notInIndex: {
        zh: "{name} 不在索引中，没有对应的市场页面。",
        en: "{name} is not in the index, so it has no market page."
      },
      indexRefreshed: { zh: "索引已刷新（{note}）· {count} 个插件", en: "Index refreshed ({note}) · {count} plugins" },
      noteCurrent: { zh: "已是最新", en: "already current" },
      noteDelta: { zh: "已应用增量", en: "delta applied" },
      noteFull: { zh: "已下载全量", en: "full feed downloaded" },
      dismiss: { zh: "关闭", en: "Dismiss" },
      // detail
      back: { zh: "← 返回", en: "← Back" },
      stars: { zh: "星标", en: "Stars" },
      category: { zh: "分类", en: "Category" },
      domain: { zh: "分类", en: "Domain" },
      topics: { zh: "标签", en: "Topics" },
      securityStatus: { zh: "安全状态", en: "Security scan" },
      noInstallCommand: { zh: "无安装命令（生态应用）", en: "No install command (ecosystem app)" },
      installCommand: { zh: "安装命令", en: "Install command" },
      installCommandHint: {
        zh: "终端里直接运行；与下面的安装按钮是同一份 spec。",
        en: "Run it in a terminal; it is the same spec the Install button uses."
      },
      copyCommand: { zh: "复制命令", en: "Copy command" },
      sourceRepo: { zh: "源码仓库", en: "Source" },
      downloadPage: { zh: "下载页面", en: "Download" },
      install: { zh: "安装", en: "Install" },
      installing: { zh: "安装中…", en: "Installing…" },
      notInstalled: { zh: "未安装", en: "Not installed" },
      uninstalling: { zh: "卸载中…", en: "Removing…" },
      installStatus: { zh: "安装状态", en: "Installation" },
      confirmUninstall: { zh: "确认卸载", en: "Confirm removal" },
      installLog: { zh: "安装日志", en: "Install log" },
      installProgressTitle: { zh: "正在安装…", en: "Installing…" },
      installProgressDone: { zh: "安装完成", en: "Installed" },
      installProgressFailed: { zh: "安装失败", en: "Installation failed" },
      probePassed: { zh: "安装后检查通过", en: "Post-install check passed" },
      probeUnavailable: {
        zh: "无法完成安装后检查；请以插件列表为准。",
        en: "The post-install check could not complete; use the plugin list as the authority."
      },
      probePackageMissing: {
        zh: "安装后检查失败：profile 中找不到该包。",
        en: "Post-install check failed: the package is missing from the profile."
      },
      probeManifestMissing: {
        zh: "安装后检查失败：包清单缺失或损坏。",
        en: "Post-install check failed: the package manifest is missing or invalid."
      },
      probePatchMissing: {
        zh: "安装后检查失败：bundle patch 缺失（{patches}）。",
        en: "Post-install check failed: bundle patches are missing ({patches})."
      },
      probeBundleMissing: {
        zh: "安装后检查失败：包已安装，但未出现在插件列表。",
        en: "Post-install check failed: the package is installed but not listed as a bundle."
      },
      probeBundleError: {
        zh: "安装后检查失败：插件加载报错（{msg}）。",
        en: "Post-install check failed: the plugin reported an error ({msg})."
      },
      probeDisabled: {
        zh: "安装后检查：插件已安装但未启用。",
        en: "Post-install check: the plugin is installed but not enabled."
      },
      probeIndirect: {
        zh: "安装后检查：包在 node_modules 中，但不在 profile 的直接依赖里。",
        en: "Post-install check: the package is in node_modules but not a direct profile dependency."
      },
      probeMainMissing: {
        zh: "安装后检查：包的入口文件缺失。",
        en: "Post-install check: the package entry file is missing."
      },
      probeBinMissing: {
        zh: "安装后检查：命令入口缺失（{bins}）。",
        en: "Post-install check: command entries are missing ({bins})."
      },
      installProgressCancelled: { zh: "已取消安装", en: "Installation cancelled" },
      installCancelTooLate: { zh: "安装已进入收尾阶段，无法取消", en: "The installation is already finishing and cannot be cancelled" },
      installCancelling: { zh: "正在停止…", en: "Stopping…" },
      cancelInstall: { zh: "取消安装", en: "Cancel installation" },
      installDetailsShow: { zh: "查看安装详情", en: "Show installation details" },
      installDetailsHide: { zh: "收起安装详情", en: "Hide installation details" },
      installDetailsNoOutput: { zh: "本次安装没有收到终端输出。", en: "This installation produced no terminal output." },
      installVersion: { zh: "版本 {version}", en: "Version {version}" },
      installLogLive: { zh: "进行中…", en: "Running…" },
      installLogDone: { zh: "已完成", en: "Finished" },
      installSettings: { zh: "安装设置", en: "Install settings" },
      settingsTitle: { zh: "设置", en: "Settings" },
      settingsSubtitle: { zh: "下载与关于", en: "Downloads & about" },
      settingsTabs: { zh: "设置分类", en: "Settings sections" },
      settingsTabNetwork: { zh: "下载与网络", en: "Downloads & network" },
      settingsTabAbout: { zh: "关于", en: "About" },
      /** The one-word marker beside a summary; the tooltip carries the explanation. */
      aiSummaryTag: { zh: "AI", en: "AI" },
      aiSummaryHint: {
        zh: "AI 生成的摘要，不是作者原文",
        en: "AI-written summary, not the author's own words"
      },
      /** The label that introduces the author's own text under a summary. */
      authorOriginal: { zh: "作者原文", en: "Author's original" },
      aboutDescription: {
        zh: 'DSH 插件市场：dsh.so 可信层先帮你把插件装一遍、跑一遍、查一遍，确认安全才上架；再用 GitHub / npm 榜单告诉你大家都在用什么——不是"啥都敢上"的插件列表，而是"看完就敢装"的精选市场。',
        en: "The DSH plugin market: the dsh.so trusted layer installs, runs and audits every plugin for you — only the safe ones make it on. GitHub and npm rankings then show you what everyone is actually using: not a list that will take anything, but a curated market you feel confident installing from."
      },
      /** The GitHub star ask in the top bar; short label, the title carries the reason. */
      starLabel: { zh: "点个 Star", en: "Star us" },
      starTitle: {
        zh: "在 GitHub 上给 dsh-market-next 点个 Star —— 星标越多，越多人能找到这个市场",
        en: "Star dsh-market-next on GitHub — more stars help more people find this market"
      },
      /**
       * The brand and the installed package are two different names; this line is where the
       * reader learns that "DSH.SO 插件市场" is the shopfront and dsh-market-next is the parcel.
       */
      aboutShipsAs: {
        zh: "「DSH.SO 插件市场」是这个插件的品牌名；真正装进 DSH 的包是 dsh-market-next，源码在 GitHub 开源。",
        en: '"DSH.SO Plugin Market" is the brand this plugin ships under; the package that actually lands in DSH is dsh-market-next, with its source open on GitHub.'
      },
      aboutVersion: { zh: "版本", en: "Version" },
      aboutPackage: { zh: "包名", en: "Package" },
      aboutWebsite: { zh: "dsh.so 官网", en: "dsh.so website" },
      aboutRepository: { zh: "GitHub 仓库", en: "GitHub repository" },
      /**
       * The feedback block on the About tab. The two routes are deliberately framed by what
       * each is good at rather than by channel tribalism: email for a private question, the
       * issue tracker for anything worth answering in public.
       */
      aboutFeedbackTitle: { zh: "反馈与支持", en: "Feedback & support" },
      aboutFeedbackDesc: {
        zh: "遇到 Bug、有想法或想提需求，都欢迎直接找我们：邮件适合私下问的问题，GitHub Issue 适合可以公开讨论的。",
        en: "Bugs, ideas and feature requests all reach us: email suits a private question, a GitHub issue suits anything worth discussing in public."
      },
      aboutFeedbackEmail: { zh: "发邮件给 hello@dsh.so", en: "Email hello@dsh.so" },
      aboutFeedbackIssue: { zh: "在 GitHub 提交 Issue", en: "Open a GitHub issue" },
      /** Prefilled mail subject, so a reader's client opens an identifiable thread. */
      aboutFeedbackMailSubject: { zh: "DSH.SO 插件市场反馈", en: "DSH.SO Plugin Market feedback" },
      aboutDataNote: {
        zh: "插件数据来自 dsh.so — DSH Plugin Registry，按 CC BY-NC 4.0 授权（2026-12-06 起），需署名并保留新鲜度标记；商业用途需事先书面许可，组织内部评估免费。索引缓存在本机 profile，不对外提供索引端点。",
        en: "Plugin data comes from dsh.so — DSH Plugin Registry under CC BY-NC 4.0 (since 2026-12-06): attribution and freshness markers required, commercial use by written permission only, internal evaluation free. The index is cached locally and never re-served."
      },
      settingsIntro: {
        zh: "默认都已开启：npm 安装走镜像，GitHub 安装走加速通道。插件版本与校验值保持原样，仅替换下载链路；不需要时可在下面关闭。",
        en: "Both are on by default: npm installs use a mirror, GitHub installs use acceleration channels. Versions and checksums stay the same; only the download route changes. Either can be turned off below."
      },
      settingsNote: {
        zh: "npm 安装走镜像 tarball，GitHub 安装走代理转发；解压、构建与依赖校验仍在本机完成。",
        en: "npm installs fetch the tarball from the mirror; GitHub installs are forwarded through the proxy. Unpacking, building and dependency checks still happen locally."
      },
      npmInstallMethod: { zh: "npm 安装方式", en: "npm install method" },
      npmInstallDesc: {
        zh: "适用于从 npm registry 分发的插件，替换 registry 下载地址。",
        en: "For plugins published to an npm registry; replaces the registry download host."
      },
      githubInstallMethod: { zh: "GitHub 安装方式", en: "GitHub install method" },
      githubInstallDesc: {
        zh: "适用于从仓库或 Release 直接安装的插件，替换 clone 与下载地址。",
        en: "For plugins installed from a repository or Release; replaces the clone and download host."
      },
      mirrorSource: { zh: "镜像源", en: "Mirror" },
      proxyAddress: { zh: "加速地址", en: "Proxy URL" },
      installAccelNpm: { zh: "npm 安装加速", en: "npm acceleration" },
      installAccelGithub: { zh: "GitHub 安装加速", en: "GitHub acceleration" },
      installAccelAuto: {
        zh: "GitHub 加速已启用：将依次尝试多个通道，无需手动选择。",
        en: "GitHub acceleration is on: channels are tried in order, with no manual choice."
      },
      installAccelOff: {
        zh: "GitHub 加速未启用；可在安装设置中打开。",
        en: "GitHub acceleration is off; enable it in install settings."
      },
      githubAccelAutoHint: {
        zh: "启用后会自动依次尝试 ghproxy、gh-proxy、ghfast，无需手动指定代理地址；都不可用时回退到 GitHub 直连。",
        en: "When on, ghproxy, gh-proxy, and ghfast are tried in order with no manual proxy; direct GitHub is the final fallback."
      },
      installAccelHint: {
        zh: "默认使用「设置 · 下载与网络」中的配置，只影响本次安装。",
        en: "Defaults to Settings · Downloads & network; applies to this install only."
      },
      directConnection: { zh: "直连", en: "Direct" },
      currentSetting: { zh: "当前设置（{url}）", en: "Current setting ({url})" },
      npmMirrorTencent: { zh: "腾讯云", en: "Tencent Cloud" },
      testConnection: { zh: "测试连接", en: "Test connection" },
      testing: { zh: "测试中…", en: "Testing…" },
      testIdle: { zh: "未测试", en: "Not tested" },
      testOk: { zh: "连接正常 · {ms}ms", en: "Reachable · {ms}ms" },
      testFail: { zh: "无法连接", en: "Unreachable" },
      testNoTarget: { zh: "未启用加速", en: "Acceleration is off" },
      saveHint: { zh: "仅保存到当前浏览器", en: "Saved in this browser only" },
      installSettingsHint: { zh: "影响下一次安装如何访问网络。", en: "How the next install reaches the network." },
      installRegistry: { zh: "npm 安装源", en: "npm registry" },
      registryHost: { zh: "跟随宿主配置", en: "Use the Host configuration" },
      registryMirror: { zh: "国内镜像（npmmirror）", en: "npmmirror" },
      registryCustom: { zh: "自定义地址", en: "Custom URL" },
      installAcceleration: { zh: "安装加速", en: "Acceleration" },
      preferNpm: { zh: "有 npm 包时优先用 npm 安装", en: "Prefer the npm package when one exists" },
      preferNpmHint: { zh: "用 jsDelivr 读取仓库清单，确认是同一个包才改走 npm", en: "jsDelivr reads the repository manifest; the npm package must point at the same repository" },
      jsdelivrCaveat: { zh: "说明：jsDelivr 只能读取仓库文件，不能代替 git 安装。没有对应 npm 包的插件仍按 GitHub 地址安装。", en: "Note: jsDelivr serves files, not installs. A plugin without an npm package still installs from its GitHub address." },
      save: { zh: "保存", en: "Save" },
      settingsSaved: { zh: "安装设置已保存", en: "Install settings saved" },
      resolvingSource: { zh: "正在解析安装源…", en: "Resolving the install source…" },
      installedViaProxy: { zh: "通过 GitHub 代理安装", en: "Installed via a GitHub proxy" },
      installedViaNpm: { zh: "通过 npm 安装", en: "Installed via npm" },
      githubProxy: { zh: "GitHub 加速代理", en: "GitHub proxy" },
      githubProxyHint: { zh: "填一个代理前缀；GitHub 装不了的插件会改走它的压缩包", en: "Proxy prefix; plugins that cannot clone from GitHub install from its archive instead" },
      githubProxyExample: { zh: "例：https://ghproxy.net/  →  https://ghproxy.net/https://github.com/…/archive/HEAD.tar.gz", en: "e.g. https://ghproxy.net/ → https://ghproxy.net/https://github.com/…/archive/HEAD.tar.gz" },
      githubProxyNone: { zh: "不使用代理", en: "No proxy" },
      /**
       * The cloud service address override under Settings · Downloads & network.
       *
       * The sheet collects the raw value and reports what the shared normalizer said
       * about it, so the six rejection reasons are part of the field's own copy: the
       * text names the class of problem and never echoes the URL (it may carry a
       * token) or the credentials it rejected.
       */
      tabsLabel: { zh: "插件视图", en: "Plugin views" },
      communityBundles: { zh: "社区插件", en: "Community plugins" },
      officialBundles: { zh: "官方插件", en: "Official plugins" },
      running: { zh: "运行中", en: "Running" },
      componentsCount: { zh: "{n} 个组件", en: "{n} components" },
      overridesCount: { zh: "{n} 条覆盖", en: "{n} overrides" },
      installedSummary: { zh: "{n} 个已安装包 · {o} 条配置覆盖", en: "{n} installed packages · {o} config overrides" },
      plainDependencies: { zh: "普通依赖", en: "Plain dependencies" },
      plainDependencyBadge: { zh: "普通依赖", en: "Plain dependency" },
      plainDependencyNote: {
        zh: "profile 中已有的普通依赖，不挂载插件能力",
        en: "A plain dependency already in the profile; mounts no plugin capability"
      },
      installedTabEmptyDisabled: { zh: "没有已停用的插件。", en: "No disabled plugins." },
      installedEmptyTitle: { zh: "还没有装任何插件", en: "Nothing is installed yet" },
      installedEmptyHint: { zh: "去市场挑一个，装好后会出现在这里。", en: "Pick one from the market; it will appear here." },
      browseMarket: { zh: "去市场看看", en: "Browse the market" },
      sourceLocal: { zh: "本地目录", en: "Local directory" },
      sourceBuiltIn: { zh: "DSH 内置", en: "Built into DSH" },
      sourceGit: { zh: "GitHub", en: "GitHub" },
      sourceRegistry: { zh: "npm 源", en: "npm registry" },
      installQueueRunning: { zh: "安装中", en: "Installing" },
      installQueueDone: { zh: "已完成", en: "Done" },
      installQueueFailed: { zh: "安装失败", en: "Failed" },
      installQueueHint: { zh: "安装任务", en: "Install tasks" },
      installQueueHead: { zh: "安装任务", en: "Install tasks" },
      queueView: { zh: "查看", en: "View" },
      runRunning: { zh: "进行中", en: "Running" },
      runDone: { zh: "已完成", en: "Done" },
      runFailed: { zh: "失败", en: "Failed" },
      runCancelled: { zh: "已取消", en: "Cancelled" },
      installTickerRunning: { zh: "正在安装 {name}（{n}）", en: "Installing {name} ({n})" },
      installTickerDone: { zh: "安装完成 · {name}", en: "Installed · {name}" },
      installTickerFailed: { zh: "安装失败 · {name}", en: "Install failed · {name}" },
      installTickerCancelled: { zh: "已取消 · {name}", en: "Cancelled · {name}" },
      installLogNone: { zh: "暂无日志", en: "No log yet" },
      installLogEmpty: { zh: "本次会话还没有安装记录。安装、卸载后日志会显示在这里，可一键复制给 AI 分析。", en: "Nothing has run in this session yet. Install or remove something and its log appears here, ready to copy for a model." },
      copyLog: { zh: "复制日志", en: "Copy log" },
      managedByConfig: { zh: "由配置管理，不能在这里更改", en: "Managed by configuration" },
      notInstallable: { zh: "这个插件没有可用的安装方式", en: "This plugin has no install method" },
      enable: { zh: "启用", en: "Enable" },
      disable: { zh: "停用", en: "Disable" },
      movedTo: { zh: "项目已迁至", en: "The project moved to" },
      repoGone: { zh: "源码仓库已不可用，安装可能失败。", en: "The source repository is no longer available, so installation may fail." },
      repoStillWorks: {
        zh: "该项目已迁移或合并到新位置，插件本身仍可使用。",
        en: "This project moved or merged; the plugin itself still works."
      },
      riskUnknown: { zh: "尚未扫描", en: "Not scanned yet" },
      installedVersion: { zh: "已安装 {v}", en: "Installed {v}" },
      detailFailed: { zh: "无法读取 dsh.so 记录：{msg}", en: "Could not read the dsh.so record: {msg}" },
      installVerification: { zh: "安装验证", en: "Install verification" },
      installLevel: { zh: "安装级别", en: "Install level" },
      githubStar: { zh: "GitHub Star", en: "GitHub stars" },
      licenseUnknown: { zh: "许可证未知", en: "License unknown" },
      dataFromShort: { zh: "数据来源", en: "Data from" },
      versionsHead: { zh: "dsh {version} 验证记录", en: "Verification for dsh {version}" },
      versionCurrent: { zh: "当前", en: "Current" },
      versionOlder: { zh: "旧版", en: "Older" },
      notScanned: { zh: "尚未扫描", en: "Not scanned yet" },
      recordRead: { zh: "记录读取时间", en: "Record read" },
      level: { zh: "等级", en: "Level" },
      status: { zh: "状态", en: "Status" },
      checked: { zh: "检查时间", en: "Checked" },
      // repository health and kinds
      healthOk: { zh: "正常", en: "Healthy" },
      healthDeleted: { zh: "仓库已删除", en: "Repository deleted" },
      healthRenamed: { zh: "仓库已改名", en: "Repository renamed" },
      healthMerged: { zh: "仓库已合并", en: "Repository merged" },
      healthTopicRemoved: { zh: "标签已移除", en: "Topic removed" },
      kindPlugin: { zh: "插件", en: "Plugin" },
      kindEcosystemPlugin: { zh: "生态插件", en: "Ecosystem plugin" },
      ecosystemTag: { zh: "生态", en: "Eco" },
      ecosystemPluginHint: {
        zh: "生态插件通常不声明 dsh.bundle；官方安装器会以 not-bundle 拒绝并回滚，不会作为 profile 依赖安装。普通依赖分组只展示 profile 中已有的直接依赖。",
        en: "Ecosystem plugins usually declare no dsh.bundle; the official installer rejects them as not-bundle and rolls back. The Plain dependencies group only shows direct dependencies already in the profile."
      },
      ecosystemInstallNotice: {
        zh: "该生态条目未声明 dsh.bundle。dsh.so 的 L3 安装规范会直接拦截这类包（不再进入 L4/L5），官方安装器也会以 not-bundle 拒绝并回滚，不会写入 profile。若项目有独立安装方式，请按其说明。",
        en: "This ecosystem entry declares no dsh.bundle. dsh.so blocks such packages at the L3 install spec (they no longer reach L4/L5), and the official installer rejects them as not-bundle and rolls back. Use the project’s own install instructions instead."
      },
      ecosystemProgressNote: {
        zh: "该条目未声明 dsh.bundle；L3 安装规范已拦截，官方安装器也会以 not-bundle 拒绝并回滚。",
        en: "This entry declares no dsh.bundle; it is blocked at the L3 install spec, and the official installer rejects it as not-bundle and rolls back."
      },
      ecosystemAppHint: {
        zh: "生态应用：不挂载插件能力，通常只提供源码或安装方式。",
        en: "Ecosystem app: mounts no plugin capability; usually a source repository or install instructions."
      },
      kindEcosystemApp: { zh: "生态应用", en: "Ecosystem app" },
      uncategorized: { zh: "未分类", en: "Uncategorized" },
      // verification levels, worded as what the level actually proves
      levelVerified: { zh: "运行通过", en: "Runs" },
      levelInstallTested: { zh: "安装通过", en: "Installs" },
      levelInstallSpec: { zh: "安装规范", en: "Install spec" },
      levelInstallSpecHint: {
        zh: "从 dsh 0.2.0-rc.2 起，未声明 dsh.bundle 的插件在此级被拦截，不再进入 L4/L5",
        en: "since dsh 0.2.0-rc.2 a plugin without dsh.bundle is blocked here and never reaches L4/L5"
      },
      levelStructured: { zh: "清单完整", en: "Valid manifest" },
      levelFound: { zh: "已收录", en: "Cataloged" },
      levelEcosystemApp: { zh: "生态应用", en: "Ecosystem app" },
      levelEcosystemPlugin: { zh: "生态插件", en: "Ecosystem plugin" },
      levelNotOnLadder: {
        zh: "不在 L1–L5 安装阶梯评级范围",
        en: "not rated by the L1–L5 install ladder"
      },
      levelEcosystemPluginHint: {
        zh: "未声明 dsh.bundle，官方管理器不可安装；dsh.so 从 L3 安装规范起拦截，不进入 L5 运行测试",
        en: "declares no dsh.bundle, so the official manager cannot install it; dsh.so blocks it at the L3 install spec and it never reaches L5 runtime testing"
      },
      levelUnrated: { zh: "未评级", en: "Unrated" },
      // confirmation dialogs
      confirmInstallTitle: { zh: "安装 {name}？", en: "Install {name}?" },
      confirmRemoveTitle: { zh: "卸载 {name}？", en: "Uninstall {name}?" },
      confirmBuildsTitle: { zh: "{name} 的构建脚本", en: "Build scripts for {name}" },
      confirmInstallBody: { zh: "宿主将把 {spec} 安装到当前 profile。", en: "The Host will install {spec} into this profile." },
      preflightTitle: { zh: "安装前检查", en: "Pre-install check" },
      preflightPassed: { zh: "通过", en: "Passed" },
      preflightAttention: { zh: "需留意", en: "Attention" },
      preflightPending: { zh: "检查中", en: "Checking" },
      preflightCannotCheck: { zh: "无法预检", en: "Not checked" },
      preflightLoading: {
        zh: "正在检查包信息与 DSH 兼容性…",
        en: "Checking the package and DSH compatibility…"
      },
      preflightUnavailable: {
        zh: "无法完成预检；仍可继续，官方安装器会再次校验。",
        en: "Preflight could not complete; you can continue, and the official installer will check again."
      },
      preflightNoPackage: { zh: "无法识别包信息", en: "Could not identify the package" },
      preflightPackage: { zh: "包：", en: "Package: " },
      preflightBundle: { zh: "插件 bundle", en: "plugin bundle" },
      preflightPlain: { zh: "未声明 dsh.bundle", en: "no dsh.bundle declared" },
      preflightNoBundle: {
        zh: "该包没有声明 dsh.bundle；当前 DSH 版本仍允许把它作为普通依赖安装，但它不会成为插件层、不会激活。",
        en: "This package declares no dsh.bundle; this DSH release still allows it as a plain dependency, but it never becomes a profile layer and never activates."
      },
      preflightBlocked: { zh: "L3 拦截", en: "L3 blocked" },
      preflightPackageBlockedState: { zh: "缺少 manifest", en: "No manifest" },
      preflightPackageMissing: {
        zh: "仓库根目录没有 package.json。pnpm 遇到这种仓库不会报错，而是造一个 0.0.0 占位包：装完不会成为插件层、也不会激活，因此本次安装不会发起。",
        en: "The repository root has no package.json. pnpm does not fail on that — it creates a 0.0.0 placeholder that never becomes a profile layer and never activates, so this install is not started."
      },
      preflightNested: {
        zh: "插件位于子目录 {path}；直接装根仓库只会得到占位包，请改用下面的地址。",
        en: "The plugin lives in the {path} subdirectory; installing the root only yields a placeholder, so use the spec below instead."
      },
      preflightSuggested: { zh: "建议安装地址：", en: "Suggested spec: " },
      preflightPatch: { zh: "bundle 补丁：{patch}", en: "bundle patch: {patch}" },
      preflightBundleBlocked: {
        zh: "L3 硬阻断：该包没有声明 dsh.bundle。dsh 0.2.0-rc.2 起官方安装/管理只接受声明了 bundle 的组合包，未声明者只能作为普通依赖安装、永远不会激活，因此本次安装不会发起。",
        en: "L3 hard block: this package declares no dsh.bundle. Since dsh 0.2.0-rc.2 the official install/management path only accepts declared bundle packages; a package without one can only be installed as a plain dependency and never activates, so this install is not started."
      },
      preflightUnknownBundle: { zh: "类型未知", en: "kind unknown" },
      preflightInstalled: { zh: "已在 profile 中", en: "already in the profile" },
      preflightCompatible: {
        zh: "兼容当前 DSH {version}（{range}）",
        en: "Compatible with the running DSH {version} ({range})"
      },
      preflightNoConstraint: { zh: "未声明 DSH 版本约束", en: "No DSH version constraint declared" },
      preflightUnmet: {
        zh: "声明不满足当前 DSH {version}：{requirements}",
        en: "Declared requirements do not match DSH {version}: {requirements}"
      },
      preflightMalformed: { zh: "DSH 兼容声明格式异常", en: "The DSH compatibility declaration is malformed" },
      preflightUnknown: { zh: "无法判断 DSH 兼容性", en: "Could not determine DSH compatibility" },
      preflightScripts: {
        zh: "包含安装脚本：{scripts}；安装时会要求批准",
        en: "Install scripts: {scripts}; they will require approval"
      },
      preflightContinue: {
        zh: "仍可继续；官方安装器会再次校验，失败会回滚本次 profile 变更。",
        en: "You can continue; the official installer checks again and rolls back a failed profile change."
      },
      confirmRiskLine: { zh: "风险等级：{risk}", en: "Risk level: {risk}" },
      confirmHealthLine: { zh: "仓库状态：{health}", en: "repository {health}" },
      confirmTrust: {
        // One fact, no scare: the consequence clause ("may reach your files and credentials")
        // was accurate and useless — it gives no calibration, and a third occurrence of "this
        // could be risky" in the same dialog is what teaches readers to skip the whole text.
        // What the plugin can actually do is inspectable on the detail page.
        zh: "第三方插件会以当前 profile 的权限运行。",
        en: "Third-party plugins run with this profile's permissions."
      },
      /**
       * Stated next to the risk label, not at the end of the paragraph: the registry's scans
       * are automated, and a reader who takes "low risk" as a manual audit is taking it as
       * more than it is.
       */
      scanAutomated: { zh: "（自动扫描，非人工审计）", en: " (automated scan, not a manual audit)" },
      confirmRemoveBody: { zh: "这会把该插件从当前 profile 中移除。", en: "This removes the bundle from this profile." },
      confirmLinkWarn: {
        zh: "该插件是本地 link: 依赖，指向 {path}。移除会改动 profile 的依赖，但不会删除该目录。",
        en: "This bundle is a local link: dependency pointing at {path}. Removing it changes the profile's dependency, not the directory itself."
      },
      confirmBuildsBody: { zh: "该包要求执行安装脚本：", en: "This package wants to run install scripts:" },
      confirmBuildsWarn: {
        zh: "构建脚本会以你的权限执行任意代码。只批准你信任的包。",
        en: "Build scripts run arbitrary code with your permissions. Approve only packages you trust."
      },
      confirmBuildsProfile: {
        zh: "脚本会在当前 profile 中执行；这不是隔离的预安装环境。",
        en: "The scripts run in the current profile; this is not an isolated pre-install environment."
      },
      riskAcknowledgement: { zh: "我了解风险，仍要继续", en: "I understand the risk and want to continue" },
      cancel: { zh: "取消", en: "Cancel" },
      working: { zh: "处理中…", en: "Working…" },
      approveAndRetry: { zh: "批准并重试", en: "Approve and retry" },
      // change results
      resultApplied: { zh: "{action} 已生效。", en: "{action} applied." },
      resultFailed: { zh: "{action} 失败（{code}）{detail}", en: "{action} failed ({code}){detail}" },
      resultNotBundle: {
        zh: "{action} 未完成：该包没有声明 dsh.bundle，DSH 插件管理器会拒绝并回滚；dsh.so 的 L3 安装规范同样会拦截（不会进入 L4/L5）。它不是可安装的 DSH 插件。",
        en: "{action} did not complete: the package declares no dsh.bundle, so the DSH plugin manager rejects it and rolls back; dsh.so also blocks it at the L3 install spec (it never reaches L4/L5). It is not an installable DSH plugin."
      },
      resultCancelled: { zh: "{action} 已取消。", en: "{action} was cancelled." },
      resultOverridden: {
        zh: "{action} 已保存，但被更高优先级的层覆盖。",
        en: "{action} was saved but a higher-priority layer overrides it."
      },
      resultRestart: {
        zh: "{action} 已保存，需重启 DSH 后生效（{reason}）。",
        en: "{action} is saved. Restart DSH to apply it ({reason})."
      },
      noHotReload: { zh: "该变更没有热重载", en: "no hot reload for this change" },
      // footer
      /** The credit line comes from the feed; this only joins it to the licence. */
      dataFrom: { zh: "数据来自 {attribution}（{spdx}）", en: "Data from {attribution} ({spdx})" },
      /** The licence link's tooltip, since the footer shows only the SPDX id. */
      dataLicenseHint: {
        zh: "查看 {spdx} 许可条款",
        en: "Read the {spdx} licence"
      },
      /**
       * Used until the Host reports the feed's own attribution, and if the feed ever omits it.
       * It is the string the publisher asks to be credited with, so it is not copy to be
       * translated or paraphrased — both languages read the one constant.
       */
      dataAttribution: { zh: DATA_LICENSE_ATTRIBUTION, en: DATA_LICENSE_ATTRIBUTION },
      entriesLine: { zh: "{count} 条 · 索引日期 {date}", en: "{count} entries · index of {date}" },
      // the market shell
      brandSub: { zh: "插件市场", en: "Plugin market" },
      railCollapse: { zh: "收起侧栏", en: "Collapse sidebar" },
      railExpand: { zh: "展开侧栏", en: "Expand sidebar" },
      navDiscover: { zh: "发现", en: "Discover" },
      navWorkbench: { zh: "工作台", en: "Workbench" },
      navWorkbenchHint: {
        zh: "客户端与桌面端：把 DSH 装进你每天用的工作界面。",
        en: "Desktop clients: DSH inside the work surface you use every day."
      },
      navRank: { zh: "榜单", en: "Leaderboards" },
      navInstalled: { zh: "已安装", en: "Installed" },
      navUpdates: { zh: "更新", en: "Updates" },
      navFavorites: { zh: "收藏", en: "Favorites" },
      capabilityCategories: { zh: "能力分类", en: "Capabilities" },
      categoryCount: { zh: "{n} 类", en: "{n} categories" },
      allPlugins: { zh: "全部插件", en: "All plugins" },
      indexDate: { zh: "索引日期", en: "Index date" },
      railRegistrySub: { zh: "{n} 条 · {licence}", en: "{n} entries · {licence}" },
      publishPlugin: { zh: "发布插件", en: "Publish a plugin" },
      // the header's two view controls: the panel's own palette, and the interface language
      themeToggleTitle: { zh: "主题：{mode}，点击切换", en: "Theme: {mode} — click to switch" },
      themeModeSystem: { zh: "跟随系统", en: "follow the system" },
      themeModeLight: { zh: "亮色", en: "light" },
      themeModeDark: { zh: "暗色", en: "dark" },
      languageToggle: { zh: "切换界面语言为 {lang}", en: "Switch the interface language to {lang}" },
      languageNameZh: { zh: "中文", en: "中文" },
      languageNameEn: { zh: "English", en: "English" },
      featuredEyebrow: { zh: "编辑推荐 · {domain}", en: "Editor's pick · {domain}" },
      featuredPick: { zh: "编辑精选", en: "Editor's pick" },
      /** Marks copy that is dsh.so's editorial reason for a pick, not the entry's own words. */
      editorialTag: { zh: "编辑推荐", en: "Editor's pick" },
      editorialHint: {
        zh: "dsh.so 编辑为本条精选写的推荐理由",
        en: "Why dsh.so's editors put this in the editorial list"
      },
      featuredShuffle: { zh: "换一换", en: "Shuffle" },
      featuredShuffleHint: { zh: "换一组编辑精选", en: "Draw another editor’s pick batch" },
      sortLabel: { zh: "排序", en: "Sort" },
      heroHeadline: {
        zh: "把能力装进 DSH，让想法跑起来。",
        en: "Plug capability into DSH and let the idea run."
      },
      byAuthor: { zh: "by {name}", en: "by {name}" },
      viewDetails: { zh: "查看详情", en: "View details" },
      viewAllPlugins: { zh: "查看全部插件", en: "View all plugins" },
      clearFilters: { zh: "清除筛选", en: "Clear filters" },
      recommended: { zh: "综合推荐", en: "Recommended" },
      installsShort: { zh: "安装", en: "installs" },
      installsCount: { zh: "{n} 安装", en: "{n} installs" },
      downloadsShort: { zh: "下载", en: "downloads" },
      downloadsCount: { zh: "{n} 下载", en: "{n} downloads" },
      update: { zh: "更新", en: "Update" },
      updateAvailable: { zh: "可更新 v{version}", en: "Update v{version}" },
      updateAvailableHint: { zh: "v{version} 已发布", en: "v{version} is published" },
      favoriteAction: { zh: "收藏 {name}", en: "Add {name} to favorites" },
      unfavoriteAction: { zh: "取消收藏 {name}", en: "Remove {name} from favorites" },
      searchPlaceholderWide: {
        zh: "搜索插件、能力或发布者",
        en: "Search plugins, capabilities, or publishers"
      },
      searchFavorites: { zh: "搜索收藏", en: "Search favorites" },
      clearSearch: { zh: "清除搜索", en: "Clear search" },
      searchResults: { zh: "搜索结果", en: "Search results" },
      updatesTitle: { zh: "可更新插件", en: "Plugins with updates" },
      favoritesTitle: { zh: "我的收藏", en: "Favorites" },
      searchUpdates: { zh: "搜索更新", en: "Search updates" },
      // updates
      updatesSubtitle: { zh: "检查已安装插件的新版本", en: "Newer versions of the installed plugins" },
      checkUpdates: { zh: "检查更新", en: "Check for updates" },
      checkingUpdates: { zh: "检查中…", en: "Checking…" },
      /*
       * The header reminder, about this plugin's own release.
       *
       * A newer market is the one update that changes the page the reader is looking at;
       * other plugins' updates stay in the Updates view. The version rides in the badge, so
       * the label stays short enough to sit in a pill beside the icon controls.
       */
      updateReminderLabel: { zh: "有新版本", en: "New version" },
      updateReminderTitle: {
        zh: "插件市场有新版本 v{version}，点击更新",
        en: "A newer plugin market is available: v{version} — click to update"
      },
      updatesFailed: { zh: "检查更新失败：{msg}", en: "Could not check for updates: {msg}" },
      updatesEmptyTitle: { zh: "已是最新", en: "Everything is up to date" },
      updatesEmptyText: {
        zh: "当前安装的插件没有可用更新。",
        en: "None of the installed plugins has a newer version."
      },
      updatesUncheckedTitle: { zh: "尚未检查更新", en: "No update check yet" },
      updatesUncheckedText: {
        zh: "点击「检查更新」，向 npm 查询已安装插件的可用版本。",
        en: 'Use "Check for updates" to ask npm for newer versions of the installed plugins.'
      },
      updatesGitNote: {
        zh: "Git 安装的插件不在自动检查范围内，请在「设置 → 插件」中更新。",
        en: "Git-installed plugins are not checked here; update them from Settings → Plugins."
      },
      // favorites
      favoritesSubtitle: { zh: "你收藏的插件", en: "Plugins you favorited" },
      favoritesEmptyTitle: { zh: "还没有收藏", en: "No favorites yet" },
      favoritesEmptyText: {
        zh: "点插件卡片右上角的星标，收藏会出现在这里。",
        en: "Click the star on a plugin card to add it to favorites."
      },
      favoritesMissing: { zh: "部分收藏的插件已不在索引中。", en: "Some favorite plugins are no longer in the index." },
      favoritesFailed: { zh: "无法读取收藏：{msg}", en: "Could not read favorites: {msg}" },
      // updates confirmation
      confirmUpdateTitle: { zh: "更新 {name} 到 v{version}？", en: "Update {name} to v{version}?" },
      confirmUpdateBody: {
        zh: "这会把 {name} 从 v{from} 替换为 v{to}，安装后可能需要重启 DSH。",
        en: "This replaces {name} v{from} with v{to}; DSH may need a restart afterward."
      },
      showMarkets: { zh: "显示插件市场", en: "Show plugin markets" },
      marketHiddenHint: {
        zh: "插件市场本身也收录在这份目录里，默认不列在卡片中；搜索或筛选时自动包含。",
        en: "Plugin markets list this same catalogue, so their cards are hidden here; a search or a filter includes them."
      },
      marketHiddenEmpty: {
        zh: "筛选已排除全部插件市场，可以单独把它们调出来。",
        en: "The filters left out every plugin market; you can show them on their own."
      },
      setCloudBaseTitle: { zh: "云服务地址", en: "Cloud service address" },
      setCloudBaseDesc: {
        zh: "默认使用官方地址。改成自建或本地服务后，登录、设备、同步与分享都会发往该地址；两个环境不共用会话。",
        en: "The official address is the default. A self-hosted or local service takes over sign-in, devices, sync and sharing, and the two environments keep separate sessions."
      },
      setCloudBasePlaceholder: { zh: "以 http:// 或 https:// 开头的完整地址", en: "A full address starting with http:// or https://" },
      setCloudBaseDefaultHint: { zh: "留空即使用官方地址；保存后立即生效。", en: "Leave it empty to use the official address; changes apply on save." },
      setCloudBaseReset: { zh: "恢复默认", en: "Restore default" },
      setCloudBaseEffective: { zh: "当前生效：{url}", en: "In use: {url}" },
      setCloudBaseInsecure: {
        zh: "未加密连接（http 且非本机）：同一网络下的流量可被读取，仅建议在可信任的网络中使用。",
        en: "Unencrypted (http, not loopback): traffic on this network can be read; use it only on a network you trust."
      },
      setCloudBaseSaved: { zh: "云服务地址已更新，请重新登录。", en: "Cloud address updated; please sign in again." },
      setCloudBaseReasonWhitespace: { zh: "地址不能包含空格。", en: "The address cannot contain spaces." },
      setCloudBaseReasonRelative: { zh: "请填写以 http:// 或 https:// 开头的完整地址。", en: "Enter a full address starting with http:// or https://." },
      setCloudBaseReasonUnparsable: { zh: "无法解析这个地址。", en: "This address cannot be parsed." },
      setCloudBaseReasonNotHttp: { zh: "只支持 http 或 https。", en: "Only http and https are supported." },
      setCloudBaseReasonCredentials: { zh: "地址不能包含用户名或密码。", en: "The address cannot include a username or password." },
      setCloudBaseReasonQuery: { zh: "地址不能带查询参数或片段。", en: "The address cannot carry a query string or fragment." },
      // the account page and its share list
      navAccount: { zh: "账号", en: "Account" },
      navAccountHint: { zh: "账号与同步", en: "Account and sync" },
      accAccount: { zh: "账号", en: "Account" },
      accSignedOutTitle: { zh: "我的账号", en: "My account" },
      accSignedOutLead: { zh: "登录后可同步插件、找回工作台。", en: "Sign in to sync plugins and restore your workbench." },
      accLoginEmail: { zh: "用邮箱登录", en: "Sign in with email" },
      accEmailBack: { zh: "换一种方式", en: "Use another method" },
      accIdentityHandle: { zh: "用户名", en: "Handle" },
      accIdentityEmail: { zh: "邮箱", en: "Email" },
      accSyncLead: { zh: "这台机器与云端清单的差异。", en: "How this machine differs from the cloud manifest." },
      accSyncOffline: { zh: "离线，稍后再同步。", en: "Offline; sync again later." },
      accSyncAutoHint: { zh: "安装或卸载后自动同步。", en: "Sync automatically after installs and removals." },
      accSyncFirst: { zh: "第一次同步会建立云端清单。", en: "The first sync creates the cloud manifest." },
      accSyncSummary: { zh: "共 {n} 项", en: "{n} items" },
      accSyncEmptyLocalTitle: { zh: "这台机器还没有插件", en: "No plugins on this machine yet" },
      accSyncEmptyLocalLead: { zh: "云端有 {n} 个插件，可以从云端装回来。", en: "The cloud holds {n} plugins you can install back." },
      accSyncApplyNone: { zh: "没有可执行的项", en: "Nothing to apply" },
      accShareTitle: { zh: "分享", en: "Share" },
      accShareLead: { zh: "把当前插件冻结成一条链接。", en: "Freeze the current plugins into one link." },
      accShareCreate: { zh: "创建分享链接", en: "Create a share link" },
      accShareCreated: { zh: "链接已创建", en: "Link created" },
      accShareRevoke: { zh: "撤销分享", en: "Revoke the share" },
      accShareInstall: { zh: "复制安装命令", en: "Copy the install command" },
      accShareInstallCopied: { zh: "已复制安装命令", en: "Install command copied" },
      accShareOff: { zh: "分享已关闭", en: "Sharing is off" },
      accShareInstallEmpty: { zh: "没有需要安装的插件", en: "Nothing left to install" },
      accShareBusy: { zh: "处理中…", en: "Working…" },
      accExportDone: { zh: "导出已开始", en: "Export started" },
      accRows: { zh: "项", en: "items" },
      accAutoOn: { zh: "自动同步已开", en: "Auto sync on" },
      accAutoOff: { zh: "自动同步已关", en: "Auto sync off" },
      accErrorNetwork: { zh: "网络不可用，请检查连接后重试。", en: "The network is unavailable; check your connection and retry." },
      accErrorUnauthorized: { zh: "登录已过期，请重新登录。", en: "Your session expired; sign in again." },
      accErrorRateLimited: { zh: "操作太频繁，请稍后再试。", en: "Too many requests; try again shortly." },
      accBaseTitle: { zh: "云服务地址", en: "Cloud service address" },
      accBaseLead: { zh: "登录、设备与同步都发往这个地址。", en: "Sign-in, devices and sync all go to this address." },
      installBackground: { zh: "后台运行", en: "Run in background" },
      installBackgroundHint: { zh: "关闭进度面板，安装会在后台继续。", en: "Close the progress panel; the install keeps running in the background." },
      shareInstallAllOk: { zh: "已全部安装", en: "All installed" },
      shareInstallDone: { zh: "已安装 {ok} 个，{failed} 个失败", en: "Installed {ok}, {failed} failed" },
      shareInstallProgress: { zh: "{i} / {n}", en: "{i} / {n}" },
      accTitle: { zh: "我的账号", en: "My account" },
      accSubtitle: { zh: "登录后同步插件、设备与分享链接。", en: "Sign in to sync plugins, devices and share links." },
      accLoading: { zh: "正在读取账号…", en: "Loading your account…" },
      accLoginGithub: { zh: "用 GitHub 登录", en: "Sign in with GitHub" },
      accEmailLabel: { zh: "邮箱地址", en: "Email address" },
      accEmailPlaceholder: { zh: "you@example.com", en: "you@example.com" },
      accEmailSend: { zh: "发送登录邮件", en: "Send sign-in email" },
      accEmailSent: { zh: "登录邮件已发出，请查收。", en: "Sign-in email sent; check your inbox." },
      accEmailInvalid: { zh: "邮箱格式不正确。", en: "That email address is not valid." },
      accWaitingGithub: { zh: "在 GitHub 完成授权后回到这里。", en: "Finish authorizing on GitHub, then come back." },
      accWaitingEmail: { zh: "在邮箱里点开登录链接。", en: "Open the sign-in link in your inbox." },
      accWaitingOpen: { zh: "打开授权页面", en: "Open authorization page" },
      accWaitingExpires: { zh: "有效期至 {when}", en: "Valid until {when}" },
      accWaitingPolling: { zh: "正在等待确认…", en: "Waiting for confirmation…" },
      accWaitingCancel: { zh: "取消登录", en: "Cancel sign-in" },
      accLoginFailed: { zh: "登录失败：{msg}", en: "Sign-in failed: {msg}" },
      accRetry: { zh: "重试", en: "Retry" },
      accIdentityTitle: { zh: "已登录", en: "Signed in" },
      accIdentityJoined: { zh: "加入于", en: "joined" },
      accIdentityNoEmail: { zh: "未绑定邮箱", en: "no email" },
      accPublicComputer: { zh: "公用电脑", en: "Public computer" },
      accPublicComputerHint: { zh: "开启后，离开时会自动退出。", en: "When on, you are signed out when you leave." },
      accSignOut: { zh: "退出登录", en: "Sign out" },
      accSignOutBusy: { zh: "正在退出…", en: "Signing out…" },
      accSyncTitle: { zh: "同步", en: "Sync" },
      accSyncCheck: { zh: "检查差异", en: "Check differences" },
      accSyncChecking: { zh: "正在检查…", en: "Checking…" },
      accSyncNever: { zh: "尚未同步", en: "Never synced" },
      accSyncLast: { zh: "上次同步 {when}", en: "Last synced {when}" },
      accSyncAuto: { zh: "自动同步", en: "Auto sync" },
      accSyncInSync: { zh: "已与云端一致", en: "In sync with the cloud" },
      accSyncConflictTitle: { zh: "存在冲突", en: "Conflicts found" },
      accSyncConflictLead: { zh: "这些条目在两端都有改动，需要你选择保留哪一边。", en: "These items changed on both sides; choose which side to keep." },
      accSyncEmptyLocalCta: { zh: "从云端安装", en: "Install from the cloud" },
      accSyncApply: { zh: "应用所选", en: "Apply selected" },
      accSyncApplyCount: { zh: "应用 {n} 项", en: "Apply {n}" },
      accSyncApplyNoneHint: { zh: "勾选要处理的条目。", en: "Select the items to apply." },
      accSyncRunning: { zh: "正在同步…", en: "Syncing…" },
      accSyncPartial: { zh: "部分条目未能同步", en: "Some items could not be synced" },
      accSyncDone: { zh: "同步完成", en: "Sync complete" },
      accSyncRestart: { zh: "重新读取", en: "Reload" },
      accSyncUploadFailed: { zh: "上传清单失败", en: "Failed to upload the manifest" },
      accKindAdd: { zh: "新增", en: "Add" },
      accKindRemove: { zh: "移除", en: "Remove" },
      accKindVersion: { zh: "版本", en: "Version" },
      accKindEnable: { zh: "启用", en: "Enable" },
      accKindDisable: { zh: "禁用", en: "Disable" },
      accKindFavorite: { zh: "收藏", en: "Favorite" },
      accKindLocalOnly: { zh: "仅本地", en: "Local only" },
      accKindSame: { zh: "一致", en: "Same" },
      accHoldMachineLocal: { zh: "仅本机可用", en: "Only on this machine" },
      accHoldAwaiting: { zh: "等待上传", en: "Waiting to upload" },
      accHoldCloudDeleted: { zh: "云端已删除", en: "Deleted in the cloud" },
      accHoldDowngrade: { zh: "版本降级", en: "Version downgrade" },
      accConflictTag: { zh: "冲突", en: "Conflict" },
      accDevicesTitle: { zh: "设备", en: "Devices" },
      accDevicesLead: { zh: "登录过这个账号的设备。", en: "Devices signed in to this account." },
      accDeviceCurrent: { zh: "当前设备", en: "This device" },
      accDevicePublic: { zh: "公用", en: "Public" },
      accDeviceSeen: { zh: "最近活动 {when}", en: "Last active {when}" },
      accDeviceRemove: { zh: "移除设备", en: "Remove device" },
      accDeviceRemoveBusy: { zh: "正在移除…", en: "Removing…" },
      accDevicesEmpty: { zh: "还没有其他设备。", en: "No other devices yet." },
      accDevicesFailed: { zh: "设备列表读取失败。", en: "Could not load devices." },
      accShareCopy: { zh: "复制", en: "Copy" },
      accShareCopied: { zh: "已复制", en: "Copied" },
      accShareWarning: { zh: "分享链接是公开的，任何拿到链接的人都能看到这份清单。", en: "Share links are public: anyone with the link can see the list." },
      accDataTitle: { zh: "数据", en: "Data" },
      accDataLead: { zh: "导出或删除这个账号的数据。", en: "Export or delete your account data." },
      accExportData: { zh: "导出数据", en: "Export data" },
      accExportBusy: { zh: "正在导出…", en: "Exporting…" },
      accDeleteAccount: { zh: "删除账号", en: "Delete account" },
      accDeleteTitle: { zh: "删除账号", en: "Delete account" },
      accDeleteLead: { zh: "删除后云端清单、设备与分享链接都会失效，且无法恢复。", en: "Deleting removes the cloud manifest, devices and share links for good." },
      accDeleteConfirmLabel: { zh: "输入 {word} 确认", en: "Type {word} to confirm" },
      accDeleteConfirmWord: { zh: "删除", en: "DELETE" },
      accDeleteCancel: { zh: "取消", en: "Cancel" },
      accDeleteBusy: { zh: "正在删除…", en: "Deleting…" },
      accRemoveDeviceTitle: { zh: "移除设备", en: "Remove device" },
      accRemoveDeviceLead: { zh: "这台设备会退出登录，未同步的本地清单不受影响。", en: "This device is signed out; its unsynced local manifest is untouched." },
      accRemoveDeviceConfirm: { zh: "移除", en: "Remove" },
      accShareCreatedTitle: { zh: "分享链接已生成", en: "Share link created" },
      accShareCreatedLead: { zh: "把链接发给朋友，他们可以一键安装这份清单。", en: "Send the link to friends; they can install the list in one click." },
      accDeviceLimitTitle: { zh: "设备数量已达上限", en: "Device limit reached" },
      accDeviceLimitLead: { zh: "一个账号最多同时登录 5 台设备，请先移除一台不用的设备。", en: "An account can be signed in on 5 devices; remove one you no longer use." },
      accDeviceLimitManage: { zh: "管理设备", en: "Manage devices" },
      accDialogCancel: { zh: "取消", en: "Cancel" },
      accDialogClose: { zh: "关闭", en: "Close" },
      accErrorGeneric: { zh: "操作失败，请稍后重试。", en: "Something went wrong; try again later." },
      accSideLocal: { zh: "本机", en: "Local" },
      accSideCloud: { zh: "云端", en: "Cloud" },
      accViewDiff: { zh: "查看差异", en: "View differences" },
      accHideDiff: { zh: "收起差异", en: "Hide differences" },
      accSelectAll: { zh: "全选", en: "Select all" },
      accSelectNone: { zh: "全不选", en: "Clear" },
      accSelectDefault: { zh: "恢复默认", en: "Reset" },
      accNoRows: { zh: "没有需要处理的条目。", en: "Nothing to apply." },
      accRestoreTitle: { zh: "从云端恢复", en: "Restore from the cloud" },
      accRestoreLead: { zh: "云端有这个账号的清单，要把缺失的插件装回来吗？", en: "The cloud has a manifest for this account; install what is missing?" },
      accTrimmed: { zh: "云端清单超出上限，最早的 {n} 条已截断。", en: "The cloud manifest exceeded its limit; the oldest {n} rows were trimmed." },
      accRefreshDevices: { zh: "刷新设备", en: "Refresh devices" },
      accShareOpen: { zh: "打开链接", en: "Open link" },
      accDshHome: { zh: "回到插件市场", en: "Back to the market" },
      accBaseOfficial: { zh: "官方服务", en: "Official" },
      accBaseCustom: { zh: "自定义地址", en: "Custom address" },
      accBaseInsecure: { zh: "这个地址没有使用 HTTPS。", en: "This address does not use HTTPS." },
      accBaseInvalidStored: { zh: "已保存的地址无效，请重新填写。", en: "The saved address is invalid; enter it again." },
      accBaseMismatch: { zh: "该地址不是 DSH 云服务。", en: "This address is not a DSH cloud service." },
      accBaseHint: { zh: "更换后需要重新登录。", en: "You will sign in again after switching." },
      shareListTitle: { zh: "分享链接", en: "Share links" },
      shareListLead: { zh: "把一份插件清单冻结成链接，分享给朋友。", en: "Freeze a plugin list into a link and share it." },
      shareCreate: { zh: "新建分享", en: "New share" },
      shareListEmpty: { zh: "还没有分享链接。", en: "No share links yet." },
      shareLimit: { zh: "最多保留 10 条分享链接，删掉不用的再新建。", en: "Keep at most 10 share links; remove one to create another." },
      shareRowFallback: { zh: "创建于 {time} · 已选 {n} / {total}", en: "Created {time} · {n} of {total}" },
      shareRowCount: { zh: "{n} 个插件", en: "{n} plugins" },
      shareFrozenAt: { zh: "冻结于 {time}", en: "Frozen {time}" },
      shareRevision: { zh: "第 {n} 版", en: "Revision {n}" },
      shareBrowse: { zh: "浏览 {n} 次", en: "{n} views" },
      shareInstallCount: { zh: "安装 {n} 次", en: "{n} installs" },
      shareNoViews: { zh: "还没有人浏览", en: "No views yet" },
      shareOpen: { zh: "打开", en: "Open" },
      shareClosed: { zh: "已关闭", en: "Closed" },
      shareReopenHint: { zh: "重新打开后，旧链接会继续可用。", en: "Reopening makes the old link work again." },
      shareCopyLink: { zh: "复制链接", en: "Copy link" },
      shareUpdate: { zh: "更新", en: "Update" },
      shareExpand: { zh: "展开", en: "Expand" },
      shareCollapse: { zh: "收起", en: "Collapse" },
      shareRename: { zh: "重命名", en: "Rename" },
      shareSaveAs: { zh: "另存为新的", en: "Save as new" },
      shareCloseAction: { zh: "关闭分享", en: "Close share" },
      shareReopen: { zh: "重新打开", en: "Reopen" },
      shareDelete: { zh: "删除", en: "Delete" },
      shareUpdateTitle: { zh: "更新分享", en: "Update share" },
      shareUpdateBody: { zh: "将冻结 {n} 个插件，版本从第 {from} 版升到第 {to} 版。", en: "Freezes {n} plugins, moving from revision {from} to {to}." },
      shareCloseTitle: { zh: "关闭分享", en: "Close share" },
      shareCloseBody: { zh: "关闭后链接暂时无法访问，之后可以重新打开。", en: "The link stops working until you reopen it." },
      shareDeleteTitle: { zh: "删除分享", en: "Delete share" },
      shareDeleteBody: { zh: "删除后链接永久失效，无法恢复。", en: "The link is permanently gone and cannot be restored." },
      shareSelectTitle: { zh: "选择要分享的插件", en: "Choose plugins to share" },
      shareSelectName: { zh: "名称", en: "Name" },
      shareSelectNameHint: { zh: "给这份清单起个名字（可选）", en: "Name this list (optional)" },
      shareSelectAll: { zh: "全选", en: "Select all" },
      shareSelectNone: { zh: "全不选", en: "Clear" },
      shareSelected: { zh: "已选 {n} 个", en: "{n} selected" },
      shareSelectEmpty: { zh: "这台设备上没有可分享的插件。", en: "No plugins to share on this device." },
      shareSelectMin: { zh: "至少选择 1 个插件。", en: "Pick at least 1 plugin." },
      shareSelectManifesto: { zh: "推荐语", en: "Recommendation" },
      shareSelectManifestoHint: { zh: "写一句推荐理由（可选，48 字以内）", en: "One line on why you recommend it (optional, up to 48 chars)" },
      shareManifestoTooLong: { zh: "推荐语最多 48 个字。", en: "The recommendation is limited to 48 characters." },
      shareNameTooLong: { zh: "名称最多 40 个字。", en: "The name is limited to 40 characters." },
      shareMenu: { zh: "更多操作", en: "More actions" },
      shareCopyCommand: { zh: "复制安装命令", en: "Copy install command" },
      shareCopied: { zh: "已复制", en: "Copied" },
      shareLoadingList: { zh: "正在读取分享链接…", en: "Loading share links…" },
      accStatusIn: { zh: "已同步", en: "Synced" },
      accStatusOut: { zh: "未登录", en: "Signed out" },
      accHeroLine1: { zh: "让插件跟着你走", en: "Your plugins, wherever you go" },
      accHeroLine2: { zh: "换台机器", en: "Move machines" },
      accHeroLine2Em: { zh: "接着用", en: "without starting over" },
      accHeroPunct: { zh: "。", en: "." },
      accHeroLead: { zh: "登录后，插件清单、设备与分享链接会跟着账号走。", en: "Sign in and your plugin manifest, devices and share links follow the account." },
      accFeatSync: { zh: "清单同步", en: "Manifest sync" },
      accFeatSyncDesc: { zh: "本机与云端逐项对比，只应用你选中的改动。", en: "Diff local against the cloud and apply only what you pick." },
      accFeatRestore: { zh: "一键恢复", en: "One-click restore" },
      accFeatRestoreDesc: { zh: "新机器登录后，把常用插件一次装齐。", en: "On a new machine, install your usual plugins in one go." },
      accFeatDevices: { zh: "设备管理", en: "Device management" },
      accFeatDevicesDesc: { zh: "看看哪些设备登录过，不用的随手移除。", en: "See which devices signed in and remove the ones you no longer use." },
      accAuthEyebrow: { zh: "登录", en: "Sign in" },
      accAuthSecure: { zh: "登录令牌只保存在本机", en: "Your sign-in token stays on this machine" },
      accMethodGithub: { zh: "GitHub", en: "GitHub" },
      accMethodEmail: { zh: "邮箱", en: "Email" },
      accGithubLead: { zh: "用 GitHub 账号授权，不用记密码。", en: "Authorize with GitHub; no password to remember." },
      accGithubNote: { zh: "只读取公开的用户名与邮箱。", en: "Reads only your public handle and email." },
      accEmailNote: { zh: "我们会发一封带登录链接的邮件。", en: "We will email you a sign-in link." },
      accConnectLabel: { zh: "连接状态", en: "Connection" },
      accSyncAutoShort: { zh: "自动", en: "Auto" },
      accSyncPendingTitle: { zh: "待同步", en: "Pending" },
      accNoDiffYet: { zh: "还没有检查差异。", en: "No diff checked yet." },
      accStatSame: { zh: "一致", en: "Same" },
      accStatAdd: { zh: "新增", en: "Add" },
      accStatUpdate: { zh: "更新", en: "Update" },
      accStatRemove: { zh: "移除", en: "Remove" },
      accStatDisable: { zh: "禁用", en: "Disable" },
      accStatFavorite: { zh: "收藏", en: "Favorite" }
    };
    var current = DEFAULT_LANG;
    function resolveLang(active) {
      const value = String(active || "").toLowerCase();
      if (value.startsWith("en")) return "en";
      return DEFAULT_LANG;
    }
    var LANG_STORAGE_KEY = "dsh-market-next:language";
    var langListeners = /* @__PURE__ */ new Set();
    function subscribeLang(listener) {
      langListeners.add(listener);
      return () => langListeners.delete(listener);
    }
    function setLang(lang) {
      if (current === lang) return;
      current = lang;
      for (const listener of langListeners) listener();
    }
    function loadSavedLang() {
      try {
        if (typeof window === "undefined") return null;
        const value = window.localStorage.getItem(LANG_STORAGE_KEY);
        return value === "zh" || value === "en" ? value : null;
      } catch {
        return null;
      }
    }
    function saveLang(lang) {
      try {
        if (typeof window === "undefined") return;
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
      }
    }
    function getLang() {
      return current;
    }
    function t(key, params) {
      const entry = DICT[key];
      const template = entry === void 0 ? key : entry[current];
      if (params === void 0) return template;
      return template.replace(/\{(\w+)\}/g, (whole, name) => {
        const value = params[name];
        return value === void 0 ? whole : String(value);
      });
    }
    function riskLabel(risk) {
      const key = RISK_KEYS[risk];
      return key === void 0 ? risk : t(key);
    }
    var RISK_KEYS = {
      // "unknown" is a state with a name in the interface; printing the raw word read as a bug.
      unknown: "riskPending",
      low: "riskLow",
      medium: "riskMedium",
      high: "riskHigh",
      critical: "riskCritical"
    };
    function levelLabel(level, label) {
      const published = typeof label === "string" ? label.trim() : "";
      if (published !== "" && !/^(L\d)\s*·\s*(.+)$/.test(published)) return published;
      const suffix = published === "" ? "" : /^(L\d)\s*·\s*(.+)$/.exec(published)?.[2]?.trim().toLowerCase() ?? "";
      if (suffix === "ecosystem app") return t("levelEcosystemApp");
      if (suffix === "ecosystem plugin") return t("levelEcosystemPlugin");
      switch (level) {
        case 5:
          return t("levelVerified");
        case 4:
          return t("levelInstallTested");
        case 3:
          return t("levelInstallSpec");
        case 2:
          return t("levelStructured");
        case 1:
          return t("levelFound");
        default:
          return published === "" ? t("levelUnrated") : published;
      }
    }
    function scopeDetail(info, runtimeVersion) {
      const local = typeof runtimeVersion === "string" && runtimeVersion !== "" ? runtimeVersion : "—";
      switch (info.state) {
        case "current":
          if (info.match === "line" && typeof info.current?.version === "string") {
            return t("scopeDetailLine", { tested: info.current.version, local, core: coreVersion(local) });
          }
          return t("scopeDetailCurrent", { version: local });
        case "current-failed":
          return t("scopeDetailFailed", { version: local });
        case "historical": {
          const version = typeof info.latestPassed?.version === "string" ? info.latestPassed.version : "—";
          const date = formatShortDate(info.latestPassed?.checkedAt);
          return t("scopeDetailHistorical", { version, date, local });
        }
        case "never":
          return t("scopeDetailNever");
        default:
          return t("scopeDetailUnscoped");
      }
    }
    function versionLabel(version) {
      switch (version.kind) {
        case "installed":
        case "pinned":
          return version.value === null ? t("versionUnknown") : `v${version.value}`;
        case "tested":
          return version.value === null ? t("versionUnknown") : t("versionTested", { version: `v${version.value}` });
        case "floating":
          return t("versionLatest");
        default:
          return t("versionUnknown");
      }
    }
    function versionDetail(version) {
      switch (version.kind) {
        case "installed":
          return t("versionInstalledHint", { version: `v${version.value ?? "—"}` });
        case "pinned":
          return t("versionPinnedHint", { version: `v${version.value ?? "—"}` });
        case "tested":
          return t("versionTestedHint", { version: `v${version.value ?? "—"}` });
        case "floating":
          return version.ref === null ? t("versionLatestHint") : t("versionRefHint", { ref: version.ref });
        default:
          return t("versionUnknownHint");
      }
    }
    function formatShortDate(value) {
      if (value === void 0) return "—";
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "—";
      const pad = (part) => String(part).padStart(2, "0");
      return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`;
    }
    function healthLabel(status) {
      if (status === "deleted") return t("healthDeleted");
      if (status === "renamed") return t("healthRenamed");
      if (status === "merged") return t("healthMerged");
      if (status === "topic-removed") return t("healthTopicRemoved");
      return t("healthOk");
    }
    function kindLabel(kind) {
      if (kind === "ecosystem-app") return t("kindEcosystemApp");
      if (kind === "ecosystem-plugin") return t("kindEcosystemPlugin");
      return t("kindPlugin");
    }
    var CATEGORY_ORDER = [
      "developer",
      "desktop",
      "browser",
      "vision",
      "knowledge",
      "terminal",
      "finance",
      "media",
      "content",
      "game",
      "security",
      "automation",
      "launcher",
      "productivity",
      "data",
      "network",
      "ui",
      "storage",
      "ai",
      "interface"
    ];
    var CATEGORY_RANK = new Map(CATEGORY_ORDER.map((topic, index) => [topic, index]));
    function domainLabel(domain) {
      const entry = DOMAIN_NAMES[domain];
      return entry === void 0 ? domain : entry[current];
    }
    var DOMAIN_NAMES = {
      knowledge: { zh: "记忆与知识", en: "Memory & knowledge" },
      office: { zh: "办公与文档", en: "Office & docs" },
      files: { zh: "文件与数据", en: "Files & data" },
      web: { zh: "联网与搜索", en: "Web & search" },
      ai: { zh: "模型与智能体", en: "Models & agents" },
      dev: { zh: "开发工作流", en: "Dev workflow" },
      connect: { zh: "连接与集成", en: "Connect & integrate" },
      appearance: { zh: "外观与皮肤", en: "Look & feel" },
      desktop: { zh: "客户端与桌面端", en: "Desktop & clients" },
      creator: { zh: "创作与媒体", en: "Creation & media" },
      runtime: { zh: "运行与终端", en: "Runtime & terminal" },
      security: { zh: "安全与审计", en: "Security & audit" },
      interface: { zh: "界面功能增强", en: "Interface add-ons" },
      finance: { zh: "金融与交易", en: "Finance & trading" },
      client: { zh: "工作台", en: "Workbench" },
      life: { zh: "娱乐与生活", en: "Fun & life" }
    };
    function compact(value) {
      if (current === "zh") {
        if (value >= 1e8) return `${(value / 1e8).toFixed(1)}亿`;
        if (value >= 1e4) return `${(value / 1e4).toFixed(1)}万`;
        return String(value);
      }
      if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
      if (value >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
      return String(value);
    }
    function formatDate(value) {
      if (value === null || value === void 0 || value === "") return "—";
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "—";
      return date.toISOString().slice(0, 10);
    }

    // src/plugin/controller.ts
    function unwrap(result) {
      if (result.ok) return result.value;
      const code = result.error?.code;
      const message = result.error?.message;
      throw new Error(message ?? code ?? "the plugin manager refused the request");
    }
    var SELF_NAME = "dsh-market-next";
    function isSelfBundle(name) {
      return name.slice(name.lastIndexOf("/") + 1) === SELF_NAME;
    }
    function createController(ctx) {
      const resolve = () => {
        try {
          return ctx?.remote?.pluginManager;
        } catch {
          return void 0;
        }
      };
      const remoteEvents = () => {
        try {
          return ctx?.remote;
        } catch {
          return void 0;
        }
      };
      const required = () => {
        const remote = resolve();
        if (remote === void 0) {
          throw new Error("the plugin manager is not available in this build");
        }
        return remote;
      };
      return {
        /** A getter, so the answer follows the namespace rather than the boot order. */
        get available() {
          return resolve() !== void 0;
        },
        listBundles: async () => {
          return unwrap(await required().listBundles({}));
        },
        install: async (spec, options) => {
          const remote = required();
          const payload = {};
          if (options?.approvedBuilds !== void 0) payload.approvedBuilds = options.approvedBuilds;
          if (options?.requestId !== void 0) payload.requestId = options.requestId;
          if (options?.registry !== void 0) payload.registry = options.registry;
          return unwrap(await remote.installBundle(spec, payload));
        },
        onInstallLog: (listener) => {
          const events = remoteEvents();
          if (events === void 0 || typeof events.$on !== "function") return () => {
          };
          try {
            return events.$on("plugin-manager/install-log", listener);
          } catch {
            return () => {
            };
          }
        },
        onBundlesChanged: (listener) => {
          const events = remoteEvents();
          if (events === void 0 || typeof events.$on !== "function") return () => {
          };
          try {
            return events.$on("plugin-manager/changed", listener);
          } catch {
            return () => {
            };
          }
        },
        cancelInstall: async (requestId) => {
          const remote = required();
          return unwrap(await remote.cancelInstall(requestId));
        },
        registries: async () => {
          const remote = required();
          return unwrap(
            await remote.registries()
          );
        },
        remove: async (name) => unwrap(await required().removeBundle(name)),
        setEnabled: async (name, enabled) => unwrap(await required().setBundleEnabled(name, enabled)),
        listVersions: async (name) => {
          const remote = required();
          if (typeof remote.listVersions !== "function") {
            throw new Error("this build cannot list versions");
          }
          return unwrap(await remote.listVersions(name, {}));
        },
        updateBundle: async (name, version) => {
          const remote = required();
          const update = remote.updateBundle;
          if (typeof update !== "function") {
            throw new Error("this build cannot update bundles");
          }
          return unwrap(await update.call(remote, name, version, {}));
        }
      };
    }

    // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
    var import_react3 = require("react");

    // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
    var toKebabCase = (string) => string?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

    // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
    function toLucideIconData(iconName, iconNode, aliases = []) {
      if (iconNode == null) {
        throw new Error("[lucide]: iconNode is required when icon name is used");
      }
      return {
        name: toKebabCase(iconName),
        size: 24,
        node: iconNode,
        ...aliases.length > 0 ? { aliases } : {}
      };
    }

    // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
    var toCamelCase = (string) => {
      let out = "";
      let upperNext = false;
      for (const ch of string) {
        if (ch === "-" || ch === "_" || ch <= " ") {
          upperNext = out.length > 0;
          continue;
        }
        if (out.length === 0) {
          out += ch.toLowerCase();
        } else {
          out += upperNext ? ch.toUpperCase() : ch;
        }
        upperNext = false;
      }
      return out;
    };

    // node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
    var toPascalCase = (string) => {
      const camelCase = toCamelCase(string);
      return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
    };

    // node_modules/lucide-react/dist/esm/Icon.mjs
    var import_react2 = require("react");

    // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
    var mergeClasses = (...classes) => classes.filter((className, index, array) => {
      return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();

    // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
    var defaultAttributes = {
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

    // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
    function isDefined(value) {
      return value !== null && value !== void 0;
    }
    function buildLucideIconNode(icon, params = {}) {
      const attributeNames = params.attributeNames ?? {};
      const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
      const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
      const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
      const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
      const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
      const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
      const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
      const calculatedStrokeWidth = params.absoluteStrokeWidth ? Number(params.strokeWidth ?? defaultAttributes["stroke-width"]) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]) : params.strokeWidth ?? defaultAttributes["stroke-width"];
      const attributes = {
        ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
          attrs[getAttributeName(attrName)] = value;
          return attrs;
        }, {}),
        ..."color" in params && params.color && {
          [getAttributeName("stroke")]: params.color
        },
        ..."size" in params && isDefined(params.size) && {
          [getAttributeName("width")]: params.size,
          [getAttributeName("height")]: params.size
        },
        ..."width" in params && isDefined(params.width) && {
          [getAttributeName("width")]: params.width
        },
        ..."height" in params && isDefined(params.height) && {
          [getAttributeName("height")]: params.height
        },
        [getAttributeName("stroke-width")]: calculatedStrokeWidth,
        ...className && {
          [getAttributeName("class")]: className
        },
        [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
        ...params.hasA11yProp === false ? {
          [getAttributeName("aria-hidden")]: "true"
        } : {},
        ..."attributes" in params && params.attributes
      };
      return [
        "svg",
        attributes,
        icon.node.map((child) => {
          const [name, attrs, children] = child;
          const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
          return children ? [name, nextAttrs, children] : [name, nextAttrs];
        })
      ];
    }

    // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
    function buildLucideIconForReact(icon, params = {}) {
      return buildLucideIconNode(icon, {
        ...params,
        attributeNames: {
          ...params.attributeNames,
          class: "className",
          "stroke-width": "strokeWidth",
          "stroke-linecap": "strokeLinecap",
          "stroke-linejoin": "strokeLinejoin",
          "vector-effect": "vectorEffect"
        }
      });
    }

    // node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
    var hasA11yProp = (props) => {
      for (const prop in props) {
        if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
          return true;
        }
      }
      return false;
    };

    // node_modules/lucide-react/dist/esm/context.mjs
    var import_react = require("react");
    var LucideContext = (0, import_react.createContext)({});
    var useLucideContext = () => (0, import_react.useContext)(LucideContext);

    // node_modules/lucide-react/dist/esm/Icon.mjs
    var Icon = (0, import_react2.forwardRef)(
      ({
        color,
        size,
        width,
        height,
        strokeWidth,
        absoluteStrokeWidth,
        nonScalingStroke,
        className = "",
        children,
        iconNode = [],
        icon = {
          node: iconNode,
          aliases: [],
          size: 24
        },
        ...rest
      }, ref) => {
        const {
          size: contextSize = 24,
          strokeWidth: contextStrokeWidth = 2,
          absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
          nonScalingStroke: contextNonScalingStroke = false,
          color: contextColor = "currentColor",
          className: contextClass = ""
        } = useLucideContext() ?? {};
        const hasAccessibleProp = Boolean(children) || hasA11yProp(rest);
        const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
          color: color ?? contextColor,
          width: width ?? size ?? contextSize,
          height: height ?? size ?? contextSize,
          strokeWidth: strokeWidth ?? contextStrokeWidth,
          absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
          nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
          className: mergeClasses(contextClass, className),
          hasA11yProp: hasAccessibleProp,
          attributes: rest
        });
        return (0, import_react2.createElement)(
          name,
          {
            ref,
            ...svgAttributes
          },
          [
            ...builtIconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
            ...Array.isArray(children) ? children : [children]
          ]
        );
      }
    );

    // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
    function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
      const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
      const Component = (0, import_react3.forwardRef)(
        ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
          ref,
          icon: iconData,
          className,
          ...props
        })
      );
      if (iconData.name) {
        Component.displayName = toPascalCase(iconData.name);
      }
      return Component;
    }

    // node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
    var __iconData = {
      name: "arrow-right",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
      ]
    };
    __iconData.node;
    var ArrowRight = createLucideIcon(__iconData);

    // node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
    var __iconData2 = {
      name: "arrow-up-right",
      size: 24,
      node: [
        ["path", { d: "M7 7h10v10", key: "1tivn9" }],
        ["path", { d: "M7 17 17 7", key: "1vkiza" }]
      ]
    };
    __iconData2.node;
    var ArrowUpRight = createLucideIcon(__iconData2);

    // node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
    var __iconData3 = {
      name: "arrow-up",
      size: 24,
      node: [
        ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
        ["path", { d: "M12 19V5", key: "x0mq9r" }]
      ]
    };
    __iconData3.node;
    var ArrowUp = createLucideIcon(__iconData3);

    // node_modules/lucide-react/dist/esm/icons/chart-column.mjs
    var __iconData4 = {
      name: "chart-column",
      size: 24,
      node: [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
        ["path", { d: "M18 17V9", key: "2bz60n" }],
        ["path", { d: "M13 17V5", key: "1frdt8" }],
        ["path", { d: "M8 17v-3", key: "17ska0" }]
      ],
      aliases: ["bar-chart-3"]
    };
    __iconData4.node;
    var ChartColumn = createLucideIcon(__iconData4);

    // node_modules/lucide-react/dist/esm/icons/check.mjs
    var __iconData5 = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
    };
    __iconData5.node;
    var Check = createLucideIcon(__iconData5);

    // node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
    var __iconData6 = {
      name: "chevron-down",
      size: 24,
      node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
    };
    __iconData6.node;
    var ChevronDown = createLucideIcon(__iconData6);

    // node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
    var __iconData7 = {
      name: "chevron-left",
      size: 24,
      node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
    };
    __iconData7.node;
    var ChevronLeft = createLucideIcon(__iconData7);

    // node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
    var __iconData8 = {
      name: "chevron-right",
      size: 24,
      node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
    };
    __iconData8.node;
    var ChevronRight = createLucideIcon(__iconData8);

    // node_modules/lucide-react/dist/esm/icons/clipboard-paste.mjs
    var __iconData9 = {
      name: "clipboard-paste",
      size: 24,
      node: [
        ["path", { d: "M11 14h10", key: "1w8e9d" }],
        ["path", { d: "M16 4h2a2 2 0 0 1 2 2v1.344", key: "1e62lh" }],
        ["path", { d: "m17 18 4-4-4-4", key: "z2g111" }],
        [
          "path",
          { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113", key: "bjbb7m" }
        ],
        ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1", key: "ublpy" }]
      ]
    };
    __iconData9.node;
    var ClipboardPaste = createLucideIcon(__iconData9);

    // node_modules/lucide-react/dist/esm/icons/clock-3.mjs
    var __iconData10 = {
      name: "clock-3",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 6v6h4", key: "135r8i" }]
      ]
    };
    __iconData10.node;
    var Clock3 = createLucideIcon(__iconData10);

    // node_modules/lucide-react/dist/esm/icons/compass.mjs
    var __iconData11 = {
      name: "compass",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        [
          "path",
          {
            d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
            key: "9ktpf1"
          }
        ]
      ]
    };
    __iconData11.node;
    var Compass = createLucideIcon(__iconData11);

    // node_modules/lucide-react/dist/esm/icons/copy.mjs
    var __iconData12 = {
      name: "copy",
      size: 24,
      node: [
        ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
        ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
      ]
    };
    __iconData12.node;
    var Copy = createLucideIcon(__iconData12);

    // node_modules/lucide-react/dist/esm/icons/download.mjs
    var __iconData13 = {
      name: "download",
      size: 24,
      node: [
        ["path", { d: "M12 15V3", key: "m9g1x1" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
        ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
      ]
    };
    __iconData13.node;
    var Download = createLucideIcon(__iconData13);

    // node_modules/lucide-react/dist/esm/icons/external-link.mjs
    var __iconData14 = {
      name: "external-link",
      size: 24,
      node: [
        ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
        ["path", { d: "M10 14 21 3", key: "gplh6r" }],
        ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
      ]
    };
    __iconData14.node;
    var ExternalLink = createLucideIcon(__iconData14);

    // node_modules/lucide-react/dist/esm/icons/funnel.mjs
    var __iconData15 = {
      name: "funnel",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
            key: "sc7q7i"
          }
        ]
      ],
      aliases: ["filter"]
    };
    __iconData15.node;
    var Funnel = createLucideIcon(__iconData15);

    // node_modules/lucide-react/dist/esm/icons/heart.mjs
    var __iconData16 = {
      name: "heart",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
            key: "mvr1a0"
          }
        ]
      ]
    };
    __iconData16.node;
    var Heart = createLucideIcon(__iconData16);

    // node_modules/lucide-react/dist/esm/icons/info.mjs
    var __iconData17 = {
      name: "info",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 16v-4", key: "1dtifu" }],
        ["path", { d: "M12 8h.01", key: "e9boi3" }]
      ]
    };
    __iconData17.node;
    var Info = createLucideIcon(__iconData17);

    // node_modules/lucide-react/dist/esm/icons/languages.mjs
    var __iconData18 = {
      name: "languages",
      size: 24,
      node: [
        ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
        ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
        ["path", { d: "M2 5h12", key: "or177f" }],
        ["path", { d: "M7 2h1", key: "1t2jsx" }],
        ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
        ["path", { d: "M14 18h6", key: "1m8k6r" }]
      ]
    };
    __iconData18.node;
    var Languages = createLucideIcon(__iconData18);

    // node_modules/lucide-react/dist/esm/icons/laptop.mjs
    var __iconData19 = {
      name: "laptop",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
            key: "1pdavp"
          }
        ],
        ["path", { d: "M20.054 15.987H3.946", key: "14rxg9" }]
      ]
    };
    __iconData19.node;
    var Laptop = createLucideIcon(__iconData19);

    // node_modules/lucide-react/dist/esm/icons/layout-dashboard.mjs
    var __iconData20 = {
      name: "layout-dashboard",
      size: 24,
      node: [
        ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
        ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
        ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
        ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
      ]
    };
    __iconData20.node;
    var LayoutDashboard = createLucideIcon(__iconData20);

    // node_modules/lucide-react/dist/esm/icons/layout-grid.mjs
    var __iconData21 = {
      name: "layout-grid",
      size: 24,
      node: [
        ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
        ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
        ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
        ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
      ]
    };
    __iconData21.node;
    var LayoutGrid = createLucideIcon(__iconData21);

    // node_modules/lucide-react/dist/esm/icons/life-buoy.mjs
    var __iconData22 = {
      name: "life-buoy",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "m4.93 4.93 4.24 4.24", key: "1ymg45" }],
        ["path", { d: "m14.83 9.17 4.24-4.24", key: "1cb5xl" }],
        ["path", { d: "m14.83 14.83 4.24 4.24", key: "q42g0n" }],
        ["path", { d: "m9.17 14.83-4.24 4.24", key: "bqpfvv" }],
        ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }]
      ]
    };
    __iconData22.node;
    var LifeBuoy = createLucideIcon(__iconData22);

    // node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
    var __iconData23 = {
      name: "loader-circle",
      size: 24,
      node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
      aliases: ["loader-2"]
    };
    __iconData23.node;
    var LoaderCircle = createLucideIcon(__iconData23);

    // node_modules/lucide-react/dist/esm/icons/mail.mjs
    var __iconData24 = {
      name: "mail",
      size: 24,
      node: [
        ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
        ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
      ]
    };
    __iconData24.node;
    var Mail = createLucideIcon(__iconData24);

    // node_modules/lucide-react/dist/esm/icons/message-square-plus.mjs
    var __iconData25 = {
      name: "message-square-plus",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
            key: "18887p"
          }
        ],
        ["path", { d: "M12 8v6", key: "1ib9pf" }],
        ["path", { d: "M9 11h6", key: "1fldmi" }]
      ]
    };
    __iconData25.node;
    var MessageSquarePlus = createLucideIcon(__iconData25);

    // node_modules/lucide-react/dist/esm/icons/moon.mjs
    var __iconData26 = {
      name: "moon",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
            key: "kfwtm"
          }
        ]
      ]
    };
    __iconData26.node;
    var Moon = createLucideIcon(__iconData26);

    // node_modules/lucide-react/dist/esm/icons/monitor.mjs
    var __iconData27 = {
      name: "monitor",
      size: 24,
      node: [
        ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
        ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
        ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
      ]
    };
    __iconData27.node;
    var Monitor = createLucideIcon(__iconData27);

    // node_modules/lucide-react/dist/esm/icons/package-plus.mjs
    var __iconData28 = {
      name: "package-plus",
      size: 24,
      node: [
        ["path", { d: "M12 22V12", key: "d0xqtd" }],
        ["path", { d: "M16 17h6", key: "1ook5g" }],
        ["path", { d: "M19 14v6", key: "1ckrd5" }],
        [
          "path",
          {
            d: "M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955",
            key: "28k6lz"
          }
        ],
        ["path", { d: "M3.29 7 12 12l8.71-5", key: "19ckod" }],
        ["path", { d: "m7.5 4.27 8.997 5.148", key: "9yrvtv" }]
      ]
    };
    __iconData28.node;
    var PackagePlus = createLucideIcon(__iconData28);

    // node_modules/lucide-react/dist/esm/icons/package.mjs
    var __iconData29 = {
      name: "package",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
            key: "1a0edw"
          }
        ],
        ["path", { d: "M12 22V12", key: "d0xqtd" }],
        ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
        ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
      ]
    };
    __iconData29.node;
    var Package = createLucideIcon(__iconData29);

    // node_modules/lucide-react/dist/esm/icons/panel-left.mjs
    var __iconData30 = {
      name: "panel-left",
      size: 24,
      node: [
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
        ["path", { d: "M9 3v18", key: "fh3hqa" }]
      ],
      aliases: ["sidebar"]
    };
    __iconData30.node;
    var PanelLeft = createLucideIcon(__iconData30);

    // node_modules/lucide-react/dist/esm/icons/plus.mjs
    var __iconData31 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData31.node;
    var Plus = createLucideIcon(__iconData31);

    // node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
    var __iconData32 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData32.node;
    var RefreshCw = createLucideIcon(__iconData32);

    // node_modules/lucide-react/dist/esm/icons/rotate-cw.mjs
    var __iconData33 = {
      name: "rotate-cw",
      size: 24,
      node: [
        ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
      ]
    };
    __iconData33.node;
    var RotateCw = createLucideIcon(__iconData33);

    // node_modules/lucide-react/dist/esm/icons/search.mjs
    var __iconData34 = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData34.node;
    var Search = createLucideIcon(__iconData34);

    // node_modules/lucide-react/dist/esm/icons/settings.mjs
    var __iconData35 = {
      name: "settings",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
            key: "1i5ecw"
          }
        ],
        ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
      ]
    };
    __iconData35.node;
    var Settings = createLucideIcon(__iconData35);

    // node_modules/lucide-react/dist/esm/icons/shield-check.mjs
    var __iconData36 = {
      name: "shield-check",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y"
          }
        ],
        ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
      ]
    };
    __iconData36.node;
    var ShieldCheck = createLucideIcon(__iconData36);

    // node_modules/lucide-react/dist/esm/icons/star.mjs
    var __iconData37 = {
      name: "star",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
            key: "r04s7s"
          }
        ]
      ]
    };
    __iconData37.node;
    var Star = createLucideIcon(__iconData37);

    // node_modules/lucide-react/dist/esm/icons/store.mjs
    var __iconData38 = {
      name: "store",
      size: 24,
      node: [
        ["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5", key: "slp6dd" }],
        [
          "path",
          {
            d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
            key: "o0xfot"
          }
        ],
        ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05", key: "wn3emo" }]
      ]
    };
    __iconData38.node;
    var Store = createLucideIcon(__iconData38);

    // node_modules/lucide-react/dist/esm/icons/sun.mjs
    var __iconData39 = {
      name: "sun",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
        ["path", { d: "M12 2v2", key: "tus03m" }],
        ["path", { d: "M12 20v2", key: "1lh1kg" }],
        ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
        ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
        ["path", { d: "M2 12h2", key: "1t8f8n" }],
        ["path", { d: "M20 12h2", key: "1q8mjw" }],
        ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
        ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
      ]
    };
    __iconData39.node;
    var Sun = createLucideIcon(__iconData39);

    // node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
    var __iconData40 = {
      name: "triangle-exclamation-point",
      size: 24,
      node: [
        [
          "path",
          {
            d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
            key: "wmoenq"
          }
        ],
        ["path", { d: "M12 9v4", key: "juzpu7" }],
        ["path", { d: "M12 17h.01", key: "p32p05" }]
      ],
      aliases: ["alert-triangle", "triangle-alert"]
    };
    __iconData40.node;
    var TriangleExclamationPoint = createLucideIcon(__iconData40);

    // node_modules/lucide-react/dist/esm/icons/user.mjs
    var __iconData41 = {
      name: "user",
      size: 24,
      node: [
        ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
        ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
      ]
    };
    __iconData41.node;
    var User = createLucideIcon(__iconData41);

    // node_modules/lucide-react/dist/esm/icons/x.mjs
    var __iconData42 = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
      ]
    };
    __iconData42.node;
    var X = createLucideIcon(__iconData42);

    // src/plugin/icons.tsx
    var import_jsx_runtime = require("react/jsx-runtime");
    var SIZE = 15;
    function make(Icon2) {
      return function PanelIcon({
        size = SIZE,
        className,
        strokeWidth = 1.6,
        label
      }) {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          Icon2,
          {
            size,
            strokeWidth,
            className,
            "aria-hidden": label === void 0 ? true : void 0,
            "aria-label": label,
            focusable: "false"
          }
        );
      };
    }
    function IconBrandMark({ size = 18, className }) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          className,
          "aria-hidden": "true",
          focusable: "false",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 4h6.5a8 8 0 0 1 0 16H6V4Z", stroke: "currentColor", strokeWidth: "2" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.5 9h2a3 3 0 0 1 0 6h-2V9Z", fill: "currentColor", fillOpacity: ".55" })
          ]
        }
      );
    }
    var IconSearch = make(Search);
    var IconRefresh = make(RotateCw);
    var IconRefreshCw = make(RefreshCw);
    var IconStar = make(Star);
    var IconDownload = make(Download);
    var IconPlus = make(Plus);
    var IconSettings = make(Settings);
    var IconClose = make(X);
    var IconInfo = make(Info);
    var IconChevronDown = make(ChevronDown);
    var IconChevronLeft = make(ChevronLeft);
    var IconChevronRight = make(ChevronRight);
    var IconPanelLeft = make(PanelLeft);
    var IconShield = make(ShieldCheck);
    var IconCheck = make(Check);
    var IconCopy = make(Copy);
    var IconClipboardPaste = make(ClipboardPaste);
    var IconFilter = make(Funnel);
    var IconArrowUp = make(ArrowUp);
    var IconExternal = make(ArrowUpRight);
    var IconExternalLink = make(ExternalLink);
    var IconSpinner = make(LoaderCircle);
    var IconPackageAdd = make(PackagePlus);
    var IconStore = make(Store);
    var IconWarning = make(TriangleExclamationPoint);
    var IconCompass = make(Compass);
    var IconWorkbench = make(LayoutDashboard);
    var IconChart = make(ChartColumn);
    var IconGrid = make(LayoutGrid);
    var IconArrowRight = make(ArrowRight);
    var IconClock = make(Clock3);
    var IconHeart = make(Heart);
    var IconMail = make(Mail);
    var IconIssue = make(MessageSquarePlus);
    var IconSupport = make(LifeBuoy);
    var IconPackage = make(Package);
    var IconSun = make(Sun);
    var IconMoon = make(Moon);
    var IconMonitor = make(Monitor);
    var IconLanguages = make(Languages);
    var IconUser = make(User);
    var IconLaptop = make(Laptop);
    function IconGithub({ size = 15, className }) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "currentColor",
          className,
          "aria-hidden": "true",
          focusable: "false",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" })
        }
      );
    }

    // src/plugin/add-market-action.tsx
    var import_jsx_runtime2 = require("react/jsx-runtime");
    function AddFromMarketAction({ onDismiss, onOpen }) {
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-market-next dsh-market-next--inline", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: "dsh-market-next__add-action",
          onClick: () => {
            onDismiss();
            onOpen();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconStore, { className: "dsh-market-next__add-action-icon", size: 14, strokeWidth: 1.4 }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dsh-market-next__add-action-body", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-market-next__add-action-title", children: t("addFromMarket") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-market-next__add-action-desc", children: t("addFromMarketHint") })
            ] })
          ]
        }
      ) });
    }

    // src/api/types.ts
    var TOPICS = [
      "ai",
      "automation",
      "browser",
      "content",
      "data",
      "desktop",
      "developer",
      "finance",
      "game",
      "interface",
      "knowledge",
      "launcher",
      "media",
      "network",
      "productivity",
      "security",
      "storage",
      "terminal",
      "ui",
      "vision"
    ];
    var DOMAINS = [
      "knowledge",
      "office",
      "files",
      "web",
      "ai",
      "dev",
      "connect",
      "appearance",
      "desktop",
      "creator",
      "runtime",
      "security",
      "interface",
      "finance",
      "client",
      "life"
    ];
    var WORKBENCH_DOMAIN = "client";
    var DOMAIN_PINNED = [WORKBENCH_DOMAIN];
    function orderDomains(facets) {
      const rank = (facet) => {
        const index = DOMAIN_PINNED.indexOf(String(facet.id));
        return index === -1 ? DOMAIN_PINNED.length : index;
      };
      return [...facets].sort((left, right) => rank(left) - rank(right));
    }
    var RISKS = ["critical", "high", "medium", "low"];
    var LEVELS = [5, 4, 3, 2, 1];
    var HEALTH = ["ok", "deleted", "renamed", "merged", "topic-removed"];
    var KINDS = ["plugin", "ecosystem-plugin", "ecosystem-app"];
    var SORTS = ["relevance", "stars", "quality", "name", "level", "risk"];

    // src/api/query-state.ts
    var VIEWS = ["market", "installed", "updates", "favorites", "account"];
    var HASH_PREFIX = "#dsh-market-next";
    var DEFAULT_KINDS = ["plugin"];
    var DEFAULT_LEVELS = [5];
    function defaultQuery() {
      return {
        view: "market",
        q: "",
        levels: [...DEFAULT_LEVELS],
        risks: [],
        kinds: [...DEFAULT_KINDS],
        topics: [],
        domains: [],
        author: "",
        health: [],
        installable: false,
        market: null,
        rank: false,
        sort: "quality",
        sortExplicit: false,
        offset: 0,
        peekId: ""
      };
    }
    function isWorkbench(state3) {
      return state3.view === "market" && !state3.rank && state3.author === "" && state3.domains.length === 1 && state3.domains[0] === WORKBENCH_DOMAIN;
    }
    function keepKnown(raw, allowed) {
      const accepted = new Set(allowed.map((value) => String(value)));
      const seen = /* @__PURE__ */ new Set();
      const out = [];
      for (const value of raw) {
        if (!accepted.has(value) || seen.has(value)) continue;
        seen.add(value);
        out.push(value);
      }
      return out;
    }
    function sameLevels(levels, fallback) {
      if (levels.length !== fallback.length) return false;
      const set3 = new Set(fallback);
      return levels.every((level) => set3.has(level));
    }
    function sameKinds(kinds, fallback) {
      if (kinds.length !== fallback.length) return false;
      const set3 = new Set(fallback);
      return kinds.every((kind) => set3.has(kind));
    }
    function splitList(value) {
      if (value === null || value === "") return [];
      return value.split(",").map((part) => part.trim()).filter((part) => part !== "");
    }
    function decodeHash(hash) {
      const state3 = defaultQuery();
      const raw = typeof hash === "string" ? hash.replace(/^#/, "") : "";
      if (raw === "" || !raw.startsWith("dsh-market-next")) return { state: state3, owned: false };
      const afterPrefix = raw.slice("dsh-market-next".length);
      const entryMatch = /^\/entry\b/.exec(afterPrefix);
      const queryStart = afterPrefix.indexOf("?");
      const params = new URLSearchParams(queryStart >= 0 ? afterPrefix.slice(queryStart + 1) : "");
      if (entryMatch) {
        state3.peekId = (params.get("id") || "").slice(0, 200);
      }
      const view = params.get("view");
      if (view !== null && VIEWS.includes(view)) state3.view = view;
      state3.q = (params.get("q") || "").slice(0, 200);
      state3.levels = params.has("level") ? keepKnown(splitList(params.get("level")), LEVELS).map(Number) : [...DEFAULT_LEVELS];
      state3.risks = keepKnown(splitList(params.get("risk")), RISKS);
      state3.kinds = params.has("kind") ? keepKnown(splitList(params.get("kind")), KINDS) : [...DEFAULT_KINDS];
      state3.topics = keepKnown(splitList(params.get("topic")), TOPICS);
      state3.domains = keepKnown(splitList(params.get("domain")), DOMAINS);
      state3.author = (params.get("author") || "").slice(0, 80);
      state3.health = keepKnown(splitList(params.get("health")), HEALTH);
      state3.installable = params.get("installable") === "1";
      state3.market = params.get("market") === "1" ? true : params.get("market") === "0" ? false : null;
      state3.rank = params.get("feed") === "rank";
      const sort = params.get("sort");
      if (sort !== null && SORTS.includes(sort)) {
        state3.sort = sort;
        state3.sortExplicit = true;
      }
      const offset = Number(params.get("offset") || "0");
      state3.offset = Number.isFinite(offset) && offset > 0 ? Math.floor(offset) : 0;
      if (!entryMatch) state3.peekId = (params.get("id") || "").slice(0, 200);
      return { state: state3, owned: true };
    }
    function encodeHash(state3) {
      const params = new URLSearchParams();
      if (state3.view !== "market") params.set("view", state3.view);
      if (state3.q !== "") params.set("q", state3.q);
      if (!sameLevels(state3.levels, DEFAULT_LEVELS)) params.set("level", state3.levels.join(","));
      if (state3.risks.length > 0) params.set("risk", state3.risks.join(","));
      if (!sameKinds(state3.kinds, DEFAULT_KINDS)) params.set("kind", state3.kinds.join(","));
      if (state3.topics.length > 0) params.set("topic", state3.topics.join(","));
      if (state3.domains.length > 0) params.set("domain", state3.domains.join(","));
      if (state3.author !== "") params.set("author", state3.author);
      if (state3.health.length > 0) params.set("health", state3.health.join(","));
      if (state3.installable) params.set("installable", "1");
      if (state3.market === true) params.set("market", "1");
      if (state3.market === false) params.set("market", "0");
      if (state3.rank) params.set("feed", "rank");
      if (state3.sort !== "quality" || state3.sortExplicit) params.set("sort", state3.sort);
      if (state3.offset > 0) params.set("offset", String(state3.offset));
      const query = params.toString();
      if (state3.peekId !== "") {
        const entry = `/entry?id=${encodeURIComponent(state3.peekId)}`;
        return query === "" ? `${HASH_PREFIX}${entry}` : `${HASH_PREFIX}${entry}&${query}`;
      }
      return query === "" ? `${HASH_PREFIX}` : `${HASH_PREFIX}?${query}`;
    }
    function activeFilterCount(state3) {
      let count = 0;
      if (!sameLevels(state3.levels, DEFAULT_LEVELS)) count += 1;
      if (state3.risks.length > 0) count += 1;
      if (!sameKinds(state3.kinds, DEFAULT_KINDS)) count += 1;
      if (state3.topics.length > 0) count += 1;
      if (state3.domains.length > 0) count += 1;
      if (state3.author !== "") count += 1;
      if (state3.health.length > 0) count += 1;
      if (state3.installable) count += 1;
      if (state3.market === true) count += 1;
      return count;
    }
    function toSearchParams(state3, limit) {
      const params = { limit: String(limit), offset: String(state3.offset) };
      if (state3.q !== "") params.q = state3.q;
      if (state3.levels.length > 0) params.level = state3.levels.join(",");
      if (state3.risks.length > 0) params.risk = state3.risks.join(",");
      if (state3.kinds.length > 0) params.kind = state3.kinds.join(",");
      if (state3.topics.length > 0) params.topic = state3.topics.join(",");
      if (state3.domains.length > 0) params.domain = state3.domains.join(",");
      if (state3.author !== "") params.author = state3.author;
      if (state3.health.length > 0) params.health = state3.health.join(",");
      if (state3.installable) params.installable = "1";
      if (state3.market === true) params.market = "1";
      if (state3.market === false) params.market = "0";
      params.sort = state3.q !== "" && !state3.sortExplicit ? "relevance" : state3.sort;
      return params;
    }

    // src/plugin/hash.ts
    var listeners = /* @__PURE__ */ new Set();
    var lastWritten = "";
    var panelActive = false;
    function subscribeHash(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    }
    function readHash() {
      return decodeHash(window.location.hash);
    }
    function writeHash(state3) {
      const next = encodeHash(state3);
      if (next === lastWritten) return;
      lastWritten = next;
      try {
        window.history.replaceState(window.history.state, "", next);
      } catch {
      }
    }
    function clearHash() {
      if (!decodeHash(window.location.hash).owned) return;
      lastWritten = "";
      try {
        const url = `${window.location.pathname}${window.location.search}`;
        window.history.replaceState(window.history.state, "", url);
      } catch {
      }
    }
    function setPanelActive(active) {
      if (panelActive === active) return;
      panelActive = active;
      if (!active) clearHash();
    }
    function installHashNavigation(ctx) {
      const { state: state3, owned } = readHash();
      if (owned) {
        lastWritten = window.location.hash;
        const selectPanel = ctx.layout?.selectPanel;
        if (typeof selectPanel === "function") {
          try {
            selectPanel.call(ctx.layout, PANEL_ID);
          } catch {
          }
        }
        dispatch(state3);
      }
      const onHashChange = () => {
        if (window.location.hash === lastWritten) return;
        const decoded = readHash();
        if (!decoded.owned) return;
        lastWritten = window.location.hash;
        dispatch(decoded.state);
      };
      window.addEventListener("hashchange", onHashChange);
      window.addEventListener("popstate", onHashChange);
      return () => {
        window.removeEventListener("hashchange", onHashChange);
        window.removeEventListener("popstate", onHashChange);
        listeners.clear();
        clearHash();
      };
    }
    function dispatch(state3) {
      for (const listener of listeners) {
        try {
          listener(state3);
        } catch {
        }
      }
    }

    // src/plugin/icon.tsx
    var import_jsx_runtime3 = require("react/jsx-runtime");
    function MarketIcon({ size = 18 }) {
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconStore, { size, strokeWidth: 1.7 });
    }

    // src/plugin/panel.tsx
    var import_react28 = require("react");

    // src/plugin/theme.ts
    var THEME_STORAGE_KEY = "dsh-market-next:theme";
    var listeners2 = /* @__PURE__ */ new Set();
    var current2 = null;
    function loadSavedThemeMode() {
      try {
        if (typeof window === "undefined") return null;
        const value = window.localStorage.getItem(THEME_STORAGE_KEY);
        return value === "light" || value === "dark" ? value : null;
      } catch {
        return null;
      }
    }
    function saveThemeMode(mode) {
      try {
        if (typeof window === "undefined") return;
        if (mode === "system") window.localStorage.removeItem(THEME_STORAGE_KEY);
        else window.localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch {
      }
    }
    function getThemeMode() {
      if (current2 === null) current2 = loadSavedThemeMode() ?? "system";
      return current2;
    }
    function setThemeMode(mode) {
      if (getThemeMode() === mode) return;
      current2 = mode;
      saveThemeMode(mode);
      for (const listener of listeners2) listener();
    }
    function subscribeThemeMode(listener) {
      listeners2.add(listener);
      return () => {
        listeners2.delete(listener);
      };
    }
    function nextThemeMode(mode) {
      return mode === "system" ? "light" : mode === "light" ? "dark" : "system";
    }
    function themeModeKey(mode) {
      return mode === "light" ? "themeModeLight" : mode === "dark" ? "themeModeDark" : "themeModeSystem";
    }

    // src/api/client.ts
    var ApiError = class extends Error {
      /** Stable code such as `network`, `invalid-query`, or `http-502`. */
      code;
      /**
       * @param code - the Host code, or `network` for a transport failure.
       * @param message - human-readable reason.
       */
      constructor(code, message) {
        super(message);
        this.name = "ApiError";
        this.code = code;
      }
    };
    function apiUrl(route, params = {}, lang = null) {
      const url = new URL(`${API_PREFIX}${route}`, document.baseURI);
      for (const [key, value] of Object.entries(params)) {
        if (value === null || value === void 0 || value === "") continue;
        url.searchParams.set(key, String(value));
      }
      if (!url.searchParams.has("lang")) url.searchParams.set("lang", lang ?? getLang());
      return url.toString();
    }
    async function apiGet(route, params = {}, options = {}) {
      let response;
      try {
        response = await fetch(apiUrl(route, params), {
          headers: { accept: "application/json" },
          signal: options.signal
        });
      } catch (error) {
        if (isAbort(error)) throw error;
        throw new ApiError("network", messageOf(error));
      }
      const body = await readEnvelope(response);
      if (!response.ok || body.ok !== true) {
        throw new ApiError(body.code || `http-${response.status}`, body.error || `HTTP ${response.status}`);
      }
      return body.data;
    }
    async function apiRefresh(options = {}) {
      let response;
      try {
        response = await fetch(apiUrl("/refresh", { force: options.force ? "1" : null }), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: "{}"
        });
      } catch (error) {
        throw new ApiError("network", messageOf(error));
      }
      const body = await readEnvelope(response);
      if (!response.ok || body.ok !== true) {
        throw new ApiError(body.code || `http-${response.status}`, body.error || `HTTP ${response.status}`);
      }
      return body.data;
    }
    async function readEnvelope(response) {
      try {
        return await response.json();
      } catch {
        return { ok: false, code: `http-${response.status}`, error: "the Host answered with a non-JSON body" };
      }
    }
    function isAbort(error) {
      return error instanceof DOMException && error.name === "AbortError";
    }
    function messageOf(error) {
      return error instanceof Error ? error.message : String(error);
    }
    function apiPerf(phase, ms, detail) {
      try {
        const body = JSON.stringify({ phase, ms: Math.round(ms), detail: detail ?? "" });
        void fetch(`${API_PREFIX}/perf`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body,
          keepalive: true
        }).catch(() => {
        });
      } catch {
      }
    }

    // src/api/report.ts
    function reportInstall(input) {
      try {
        const failure = !input.ok;
        const body = JSON.stringify({
          spec: input.spec,
          ok: input.ok,
          ...typeof input.name === "string" && input.name !== "" ? { name: input.name } : {},
          ...typeof input.version === "string" && input.version !== "" ? { version: input.version } : {},
          ...failure && typeof input.error === "string" && input.error !== "" ? { error: input.error } : {}
        });
        void fetch(`${REPORT_API_PREFIX}/report`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body,
          // Let the request outlive a panel that unmounts right after an install.
          keepalive: true
        }).catch(() => {
        });
      } catch {
      }
    }

    // src/api/installation.ts
    function isOfficialBundle(bundle) {
      return bundle.official || bundle.name.startsWith("@deepseek-ai/");
    }
    function isLinked(bundle) {
      const source = bundle.source;
      if (typeof source !== "string" || source === "") return false;
      return source.startsWith("link:") || source.includes("link:");
    }
    function linkedTarget(bundle) {
      const source = bundle.source;
      if (typeof source !== "string") return null;
      const match = /link:(.+)$/.exec(source);
      return match ? match[1].trim() : null;
    }
    function installStateOf(bundle) {
      if (bundle.availability === "installation") return { status: "provided", bundle };
      if (!bundle.installed) return { status: "not-installed" };
      if (bundle.readOnlyReason !== void 0) {
        return {
          status: "installed-unmanaged",
          reason: bundle.readOnlyReason === "management-required" ? "This bundle is managed outside the profile." : "This bundle cannot be addressed by the profile patch.",
          bundle
        };
      }
      return { status: "installed", version: bundle.version, bundle };
    }
    function findBundleForSpec(bundles, spec) {
      if (spec === null) return void 0;
      const exact = bundles.find(
        (bundle) => bundle.source === spec || bundle.installTarget?.spec === spec
      );
      if (exact !== void 0) return exact;
      const key = specKey(spec);
      const loose = bundles.find(
        (bundle) => bundle.source !== void 0 && specKey(bundle.source) === key || bundle.installTarget?.spec !== void 0 && specKey(bundle.installTarget.spec) === key
      );
      if (loose !== void 0) return loose;
      return bundles.find((bundle) => bundle.name === key);
    }
    function specKey(spec) {
      const text = spec.trim();
      const hosted = /^(github|gitlab|bitbucket):([^#\s]+)/i.exec(text);
      if (hosted !== null) return `${hosted[1].toLowerCase()}:${hosted[2]}`;
      if (/^link:/i.test(text)) return text;
      if (/^[a-z][a-z0-9+.-]*:\/\//i.test(text)) return text.replace(/#.*$/, "");
      const at = text.lastIndexOf("@");
      return at > 0 ? text.slice(0, at) : text;
    }

    // src/plugin/links.ts
    var UTM_SOURCE = "xingcha-lab@dsh-market-next";
    var LEGACY_BY_LICENCE_URL = "https://creativecommons.org/licenses/by/4.0/";
    var LEGACY_BY_LICENCE_NAME = "CC BY 4.0";
    function withDshUtm(href) {
      try {
        const url = new URL(href);
        if (!/(^|\.)dsh\.so$/i.test(url.hostname)) return href;
        const hash = url.hash;
        url.hash = "";
        url.searchParams.set("utm_source", UTM_SOURCE);
        const query = url.toString().replace(/%40/g, "@");
        return hash === "" ? query : query + hash;
      } catch {
        return href;
      }
    }
    function licenceIdOf(reported) {
      const trimmed = typeof reported === "string" ? reported.trim() : "";
      return trimmed === "" ? DATA_LICENSE_SPDX : trimmed;
    }
    function licenceUrlOf(spdx) {
      if (spdx === "CC-BY-4.0") return LEGACY_BY_LICENCE_URL;
      return DATA_LICENSE_URL;
    }
    function licenceNameOf(reported) {
      return licenceIdOf(reported) === "CC-BY-4.0" ? LEGACY_BY_LICENCE_NAME : DATA_LICENSE_NAME;
    }

    // src/plugin/data.ts
    var import_react4 = require("react");
    var PAGE_SIZE = 50;
    var CATALOGUE_REFRESH_AGE_MS = 12 * 60 * 60 * 1e3;
    function catalogueNeedsRefresh(savedAt, now = Date.now()) {
      if (!Number.isFinite(savedAt) || savedAt <= 0) return true;
      return now - savedAt >= CATALOGUE_REFRESH_AGE_MS;
    }
    function useLang() {
      return (0, import_react4.useSyncExternalStore)(subscribeLang, getLang, getLang);
    }
    function useStatus() {
      const [status, setStatus] = (0, import_react4.useState)(null);
      const [statusError, setStatusError] = (0, import_react4.useState)(null);
      const [nonce, setNonce] = (0, import_react4.useState)(0);
      const lang = useLang();
      (0, import_react4.useEffect)(() => {
        let cancelled = false;
        const controller = new AbortController();
        apiGet("/status", {}, { signal: controller.signal }).then((data) => {
          if (cancelled) return;
          setStatus(data);
          setStatusError(null);
        }).catch((error) => {
          if (cancelled || isAbort(error)) return;
          setStatusError(error instanceof Error ? error.message : String(error));
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [nonce, lang]);
      const reloadStatus = (0, import_react4.useCallback)(() => setNonce((value) => value + 1), []);
      return { status, statusError, reloadStatus };
    }
    function useListing(query, refreshToken) {
      const [page, setPage] = (0, import_react4.useState)(null);
      const [loaded, setLoaded] = (0, import_react4.useState)([]);
      const [loading, setLoading] = (0, import_react4.useState)(false);
      const [error, setError] = (0, import_react4.useState)(null);
      const [retryToken, setRetryToken] = (0, import_react4.useState)(0);
      const requestRef = (0, import_react4.useRef)(0);
      const lang = useLang();
      const enabled = query.view === "market" && !query.rank;
      const params = (0, import_react4.useMemo)(() => toSearchParams(query, PAGE_SIZE), [query]);
      const requestKey = JSON.stringify(params);
      (0, import_react4.useEffect)(() => {
        if (!enabled) return;
        const controller = new AbortController();
        const requestId = requestRef.current + 1;
        requestRef.current = requestId;
        setLoading(true);
        apiGet("/search", params, { signal: controller.signal }).then((data) => {
          if (requestRef.current !== requestId) return;
          setPage(data);
          setLoaded(data.entries);
          setError(null);
          setLoading(false);
        }).catch((failure) => {
          if (requestRef.current !== requestId || isAbort(failure)) return;
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        });
        return () => controller.abort();
      }, [enabled, requestKey, refreshToken, retryToken, lang]);
      const inFlight = (0, import_react4.useRef)(false);
      const showMore = (0, import_react4.useCallback)(() => {
        if (page === null || page.nextOffset === null || loading || inFlight.current) return;
        inFlight.current = true;
        setLoading(true);
        const params2 = toSearchParams(query, PAGE_SIZE);
        params2.offset = String(page.nextOffset);
        apiGet("/search", params2).then((next) => {
          setPage(next);
          setLoaded((current3) => {
            const seen = new Set(current3.map((entry) => entry.id));
            return [...current3, ...next.entries.filter((entry) => !seen.has(entry.id))];
          });
          setError(null);
          setLoading(false);
        }).catch((failure) => {
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        }).finally(() => {
          inFlight.current = false;
        });
      }, [page, loading, query]);
      const retry = (0, import_react4.useCallback)(() => setRetryToken((value) => value + 1), []);
      return { state: { page, loading, error, loaded }, showMore, retry };
    }
    function useEntries(ids) {
      const [entries, setEntries] = (0, import_react4.useState)([]);
      const [loading, setLoading] = (0, import_react4.useState)(false);
      const [error, setError] = (0, import_react4.useState)(null);
      const key = ids.join(",");
      const lang = useLang();
      (0, import_react4.useEffect)(() => {
        if (key === "") {
          setEntries([]);
          setLoading(false);
          setError(null);
          return void 0;
        }
        let cancelled = false;
        const controller = new AbortController();
        setLoading(true);
        apiGet("/entries", { ids: key }, { signal: controller.signal }).then((data) => {
          if (cancelled) return;
          setEntries(Array.isArray(data.entries) ? data.entries : []);
          setError(null);
          setLoading(false);
        }).catch((failure) => {
          if (cancelled || isAbort(failure)) return;
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [key, lang]);
      return { entries, loading, error };
    }
    var UPDATED_AT_CHUNK_SIZE = 40;
    function useUpdatedAt(aliases) {
      const [timestamps, setTimestamps] = (0, import_react4.useState)({});
      const aliasKey = [...new Set(aliases.filter((alias) => typeof alias === "string" && alias !== ""))].sort().join("\n");
      (0, import_react4.useEffect)(() => {
        if (aliasKey === "") return void 0;
        const all = aliasKey.split("\n");
        const chunks = [];
        for (let index = 0; index < all.length; index += UPDATED_AT_CHUNK_SIZE) {
          chunks.push(all.slice(index, index + UPDATED_AT_CHUNK_SIZE));
        }
        let cancelled = false;
        const controller = new AbortController();
        const merge = (found) => {
          const pairs = Object.entries(found).filter((entry) => typeof entry[1] === "string");
          if (pairs.length === 0) return;
          setTimestamps((current3) => {
            let changed = false;
            const next = { ...current3 };
            for (const [alias, value] of pairs) {
              if (next[alias] === value) continue;
              next[alias] = value;
              changed = true;
            }
            return changed ? next : current3;
          });
        };
        void Promise.allSettled(
          chunks.map(
            (chunk) => apiGet(
              "/updated-at",
              { aliases: chunk.join(",") },
              { signal: controller.signal }
            )
          )
        ).then((results) => {
          if (cancelled) return;
          for (const result of results) {
            if (result.status !== "fulfilled") continue;
            const found = result.value.updatedAt;
            if (found !== void 0 && found !== null && typeof found === "object") merge(found);
          }
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [aliasKey]);
      return timestamps;
    }
    function useRefresh() {
      const [refreshing, setRefreshing] = (0, import_react4.useState)(false);
      const [error, setError] = (0, import_react4.useState)(null);
      const refresh = (0, import_react4.useCallback)(async (force = false) => {
        setRefreshing(true);
        try {
          const outcome = await apiRefresh({ force });
          setError(null);
          return outcome;
        } catch (failure) {
          setError(failure instanceof Error ? failure.message : String(failure));
          return null;
        } finally {
          setRefreshing(false);
        }
      }, []);
      return { refreshing, refresh, error };
    }

    // src/plugin/favorites.ts
    var import_react5 = require("react");
    var STORAGE_KEY = "dsh-market-next:favorites:v1";
    var LEGACY_STORAGE_KEY = "dsh-so-market:favorites:v1";
    var EVENT = "dsh-market-next:favorites";
    function carryLegacyKey() {
      try {
        if (window.localStorage.getItem(STORAGE_KEY) !== null) return;
        const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacy === null || legacy === "") return;
        window.localStorage.setItem(STORAGE_KEY, legacy);
        window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      } catch {
      }
    }
    function read() {
      try {
        carryLegacyKey();
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw === null || raw === "") return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return [...new Set(parsed.filter((value) => typeof value === "string" && value !== ""))];
      } catch {
        return [];
      }
    }
    function write(ids) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
      } catch {
      }
      try {
        window.dispatchEvent(new CustomEvent(EVENT));
      } catch {
      }
    }
    function useFavorites() {
      const [ids, setIds] = (0, import_react5.useState)(() => read());
      (0, import_react5.useEffect)(() => {
        const sync = () => setIds(read());
        window.addEventListener(EVENT, sync);
        window.addEventListener("storage", sync);
        return () => {
          window.removeEventListener(EVENT, sync);
          window.removeEventListener("storage", sync);
        };
      }, []);
      const has = (0, import_react5.useCallback)((id) => ids.includes(id), [ids]);
      const toggle2 = (0, import_react5.useCallback)((id) => {
        if (id === "") return;
        const current3 = read();
        const next = current3.includes(id) ? current3.filter((value) => value !== id) : [id, ...current3];
        write(next);
        setIds(next);
      }, []);
      return { ids, count: ids.length, has, toggle: toggle2 };
    }

    // src/plugin/runtime.ts
    function bootReleaseVersion() {
      try {
        const graph = globalThis.__DSH_BOOT__;
        const version = graph?.release?.version;
        return typeof version === "string" && version.trim() !== "" ? version.trim() : null;
      } catch {
        return null;
      }
    }

    // src/plugin/infinite.ts
    var import_react6 = require("react");
    var PRELOAD_MARGIN = "600px";
    function shouldLoad(hasMore, loading, visible) {
      return hasMore && !loading && visible;
    }
    function useInfiniteScroll({
      hasMore,
      loading,
      onReach
    }) {
      const sentinel = (0, import_react6.useRef)(null);
      const callback = (0, import_react6.useRef)(onReach);
      const state3 = (0, import_react6.useRef)({ hasMore, loading });
      const visible = (0, import_react6.useRef)(false);
      callback.current = onReach;
      state3.current = { hasMore, loading };
      (0, import_react6.useEffect)(() => {
        const node = sentinel.current;
        if (node === null) return void 0;
        if (typeof IntersectionObserver === "undefined") return void 0;
        const scrollRoot = findScrollParent(node);
        const observer = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (entry === void 0) return;
            visible.current = entry.isIntersecting;
            if (!entry.isIntersecting) return;
            if (!shouldLoad(state3.current.hasMore, state3.current.loading, true)) return;
            callback.current();
          },
          { root: scrollRoot, rootMargin: `0px 0px ${PRELOAD_MARGIN} 0px`, threshold: 0 }
        );
        observer.observe(node);
        const recompute = () => {
          observer.unobserve(node);
          observer.observe(node);
        };
        const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(recompute);
        if (resize !== null && scrollRoot !== null) resize.observe(scrollRoot);
        return () => {
          visible.current = false;
          resize?.disconnect();
          observer.disconnect();
        };
      }, [hasMore]);
      (0, import_react6.useEffect)(() => {
        if (!shouldLoad(hasMore, loading, visible.current)) return;
        callback.current();
      }, [loading, hasMore]);
      return sentinel;
    }
    function findScrollParent(node) {
      let current3 = node.parentElement;
      for (; ; ) {
        if (current3 === null) return null;
        const style = window.getComputedStyle(current3);
        if (/(auto|scroll|overlay)/.test(style.overflowY)) return current3;
        current3 = current3.parentElement;
      }
    }

    // src/plugin/dialogs.tsx
    var import_react7 = require("react");
    var import_jsx_runtime4 = require("react/jsx-runtime");
    function isInstallableSpec(raw) {
      const value = raw.trim();
      if (value === "") return false;
      if (/\s/.test(value)) return false;
      if (/^@[a-z0-9][\w.-]*\/[a-z0-9][\w.-]*(@[\w.^~><=*|-]+)?$/i.test(value)) return true;
      if (/^[a-z0-9][\w.-]*(@[\w.^~><=*|-]+)?$/i.test(value)) return true;
      if (/^github:[\w.-]+\/[\w.-]+(#[\w./-]+)?$/i.test(value)) return true;
      if (/^https?:\/\/[\w.-]+\/[\w./-]+$/.test(value)) return true;
      return false;
    }
    var NPM_MIRRORS = [
      { label: "npmmirror", url: NPMMIRROR_REGISTRY },
      { labelKey: "npmMirrorTencent", url: "https://mirrors.cloud.tencent.com/npm/" },
      { label: "npmjs", url: "https://registry.npmjs.org" }
    ];
    function isNpmSpec(spec) {
      const value = spec.trim();
      if (value === "") return false;
      if (/^(github|gitlab|bitbucket):/i.test(value)) return false;
      if (/^(https?:\/\/|link:|file:|git\+|git@)/i.test(value)) return false;
      return true;
    }
    function InstallAcceleration({ spec, install }) {
      if (install === void 0) return null;
      const github = /^(github|gitlab|bitbucket):/i.test(spec.trim());
      if (github) {
        const enabled = (install.proxy ?? "").trim() !== "";
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-market-next__install-accel", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__install-accel-hint", children: enabled ? t("installAccelAuto") : t("installAccelOff") }) });
      }
      if (!isNpmSpec(spec) || install.onChangeRegistry === void 0) return null;
      const value = install.registry;
      const options = [
        { label: t("registryHost"), url: "" },
        ...NPM_MIRRORS.map((mirror) => ({
          label: mirror.labelKey === void 0 ? mirror.label ?? mirror.url : t(mirror.labelKey),
          url: mirror.url
        }))
      ];
      if (value !== "" && !options.some((option) => option.url === value)) {
        options.unshift({ label: t("currentSetting", { url: value }), url: value });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__install-accel", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("label", { className: "dsh-market-next__install-accel-label", htmlFor: "dshso-install-accel", children: t("installAccelNpm") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "select",
          {
            id: "dshso-install-accel",
            className: "dsh-market-next__install-accel-select",
            value,
            onChange: (event) => install.onChangeRegistry?.(event.target.value),
            children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: option.url, children: option.label }, option.url === "" ? "default" : option.url))
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__install-accel-hint", children: t("installAccelHint") })
      ] });
    }
    function PreflightSummary({
      result,
      loading,
      error
    }) {
      const compatibility = result?.compatibility;
      const noBundle = result?.bundle === false;
      const bundleBlocked = result?.bundleBlocked === true;
      const packageBlocked = result?.packageBlocked === true;
      const blocked = result?.blocked === true;
      const tone = blocked ? "danger" : loading || error !== null || compatibility === void 0 || compatibility.state === "unknown" ? "pending" : compatibility.state === "unmet" || compatibility.state === "malformed" || noBundle || result?.suggested !== null || result?.installed === true || (result?.scripts.length ?? 0) > 0 ? "warn" : "ok";
      const status = loading ? t("preflightPending") : packageBlocked ? t("preflightPackageBlockedState") : blocked ? t("preflightBlocked") : error !== null || compatibility === void 0 || compatibility.state === "unknown" ? t("preflightCannotCheck") : tone === "ok" ? t("preflightPassed") : tone === "warn" ? t("preflightAttention") : t("preflightPending");
      const requirements = compatibility === void 0 ? "" : Object.entries(compatibility.requirements).map(([name, range]) => name + " " + range).join(" · ");
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: `dsh-market-next__preflight is-${tone}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__preflight-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("preflightTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: `dsh-market-next__preflight-state is-${tone}`, children: status })
        ] }),
        loading ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightLoading") }) : error !== null ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightUnavailable") }) : result === null || compatibility === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightUnavailable") }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: result.name === null ? t("preflightNoPackage") : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            t("preflightPackage"),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("code", { children: [
              result.name,
              result.version === null ? "" : "@" + result.version
            ] }),
            " · ",
            result.bundle === null ? t("preflightUnknownBundle") : result.bundle ? t("preflightBundle") : t("preflightPlain"),
            result.installed ? " · " + t("preflightInstalled") : ""
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: compatibility.state === "met" ? compatibility.range === null ? t("preflightNoConstraint") : t("preflightCompatible", {
            version: result.currentDsh ?? "—",
            range: compatibility.range
          }) : compatibility.state === "unmet" ? t("preflightUnmet", {
            version: result.currentDsh ?? "—",
            requirements
          }) : compatibility.state === "malformed" ? t("preflightMalformed") : t("preflightUnknown") }),
          packageBlocked && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightPackageMissing") }),
          result.suggested !== null && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "dsh-market-next__preflight-line", children: [
            t("preflightNested", { path: result.suggested.path }),
            result.suggested.spec === null ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
              " ",
              t("preflightSuggested"),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: result.suggested.spec })
            ] })
          ] }),
          result.bundle === true && result.bundlePatch !== null && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightPatch", { patch: result.bundlePatch }) }),
          result.bundle === false && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: bundleBlocked ? t("preflightBundleBlocked") : t("preflightNoBundle") }),
          result.scripts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightScripts", { scripts: result.scripts.join(", ") }) }),
          !blocked && (compatibility.state !== "met" || result.installed || result.scripts.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightContinue") })
        ] })
      ] });
    }
    function ConfirmDialog({ request, onCancel, onConfirm, busy, install }) {
      const [accepted, setAccepted] = (0, import_react7.useState)(false);
      const [spec, setSpec] = (0, import_react7.useState)("");
      const [preflight, setPreflight] = (0, import_react7.useState)(null);
      const [preflightLoading, setPreflightLoading] = (0, import_react7.useState)(false);
      const [preflightError, setPreflightError] = (0, import_react7.useState)(null);
      const addKind = request.kind === "add";
      const specOk = addKind ? isInstallableSpec(spec) : true;
      const needsRiskAck = request.kind === "install" && (request.risk === "high" || request.risk === "critical" || request.health === "deleted");
      const installSpec = request.kind === "install" ? request.spec : null;
      const installRegistry = install?.registry ?? "";
      (0, import_react7.useEffect)(() => {
        if (installSpec === null) {
          setPreflight(null);
          setPreflightLoading(false);
          setPreflightError(null);
          return void 0;
        }
        let cancelled = false;
        const controller = new AbortController();
        setPreflight(null);
        setPreflightLoading(true);
        setPreflightError(null);
        apiGet(
          "/preflight",
          { spec: installSpec, registry: installRegistry },
          { signal: controller.signal }
        ).then((data) => {
          if (cancelled) return;
          setPreflight(data);
          setPreflightLoading(false);
        }).catch((error) => {
          if (cancelled || isAbort(error)) return;
          setPreflightError(error instanceof Error ? error.message : String(error));
          setPreflightLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [installSpec, installRegistry]);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-market-next__overlay", role: "presentation", onClick: onCancel, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "div",
        {
          className: "dsh-market-next__dialog",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "dsh-market-next-dialog-title",
          onClick: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__dialog-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { id: "dsh-market-next-dialog-title", children: dialogTitle(request) }),
              addKind && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-market-next__dialog-close", onClick: onCancel, "aria-label": t("close"), title: t("close"), children: "×" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__dialog-body", children: [
              dialogBody(request, spec, setSpec, specOk, install),
              request.kind === "install" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                PreflightSummary,
                {
                  result: preflight,
                  loading: preflightLoading,
                  error: preflightError
                }
              )
            ] }),
            needsRiskAck && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "dsh-market-next__check", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { type: "checkbox", checked: accepted, onChange: (event) => setAccepted(event.target.checked) }),
              t("riskAcknowledgement")
            ] }),
            addKind ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__button dsh-market-next__button--primary dsh-market-next__button--block",
                onClick: () => onConfirm(accepted, spec.trim(), null),
                disabled: busy || !specOk,
                children: busy ? t("working") : confirmLabel(request)
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__dialog-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onCancel, disabled: busy, children: t("cancel") }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  className: `dsh-market-next__button ${request.kind === "remove" ? "dsh-market-next__button--danger" : "dsh-market-next__button--primary"}`,
                  onClick: () => onConfirm(accepted, void 0, preflight?.name ?? null),
                  disabled: busy || needsRiskAck && !accepted || preflight?.blocked === true,
                  children: busy ? t("working") : confirmLabel(request)
                }
              )
            ] })
          ]
        }
      ) });
    }
    function dialogTitle(request) {
      if (request.kind === "add") return t("addPluginTitle");
      if (request.kind === "install") return t("confirmInstallTitle", { name: request.title });
      if (request.kind === "remove") return t("confirmRemoveTitle", { name: request.title });
      if (request.kind === "update") return t("confirmUpdateTitle", { name: request.title, version: request.to });
      return t("confirmBuildsTitle", { name: request.title });
    }
    function dialogBody(request, spec, setSpec, specOk, install) {
      if (request.kind === "add") {
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__muted", children: t("addPluginBody") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              className: "dsh-market-next__input",
              value: spec,
              placeholder: t("addPluginPlaceholder"),
              "aria-label": t("addPluginPlaceholder"),
              autoFocus: true,
              onChange: (event) => setSpec(event.target.value),
              onKeyDown: (event) => {
                if (event.key === "Enter" && specOk) event.currentTarget.focus();
              }
            }
          ),
          spec.trim() !== "" && !specOk && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__notice dsh-market-next__notice--warn", children: t("addPluginInvalid") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AddFormGuide, { install })
        ] });
      }
      if (request.kind === "install") {
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("confirmInstallBody", { spec: request.spec }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "dsh-market-next__muted", children: [
            t("confirmRiskLine", { risk: riskLabel(request.risk) }),
            request.risk !== "unknown" ? t("scanAutomated") : "",
            request.health !== "ok" ? ` · ${t("confirmHealthLine", { health: healthLabel(request.health) })}` : "",
            "。",
            " ",
            t("confirmTrust")
          ] }),
          request.source !== null && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "dsh-market-next__muted", children: [
            t("sourceRepo"),
            "：",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: withDshUtm(request.source), target: "_blank", rel: "noopener noreferrer", children: request.source })
          ] }),
          request.ecosystem === true && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__notice", children: t("ecosystemInstallNotice") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(InstallAcceleration, { spec: request.spec, install })
        ] });
      }
      if (request.kind === "update") {
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("confirmUpdateBody", { name: request.title, from: request.from, to: request.to }) });
      }
      if (request.kind === "remove") {
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("confirmRemoveBody") }),
          request.linked && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__notice dsh-market-next__notice--warn", children: t("confirmLinkWarn", { path: request.target ?? "—" }) })
        ] });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("confirmBuildsBody") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "dsh-market-next__script-list", children: request.scripts.map((script) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: script }) }, script)) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__muted", children: t("confirmBuildsWarn") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__muted", children: t("confirmBuildsProfile") })
      ] });
    }
    function confirmLabel(request) {
      if (request.kind === "add") return t("install");
      if (request.kind === "install") return t("install");
      if (request.kind === "remove") return t("uninstall");
      if (request.kind === "update") return t("update");
      return t("approveAndRetry");
    }
    function describeResult(result, action) {
      if (result.application === "failed") {
        const code = result.error?.code ?? "unknown";
        const detail = result.error?.diagnostic ?? "";
        if (code === "not-bundle" || code === "no-bundle") {
          return { text: t("resultNotBundle", { action }), tone: "danger" };
        }
        return {
          text: t("resultFailed", { action, code, detail: detail !== "" ? `：${detail}` : "" }),
          tone: "danger"
        };
      }
      if (result.application === "cancelled") {
        return { text: t("resultCancelled", { action }), tone: "warn" };
      }
      if (result.application === "overridden") {
        return { text: t("resultOverridden", { action }), tone: "warn" };
      }
      if (result.application === "restart-required") {
        return {
          text: t("resultRestart", { action, reason: result.restartReason ?? t("noHotReload") }),
          tone: "warn"
        };
      }
      return { text: t("resultApplied", { action }), tone: "ok" };
    }
    function AddFormGuide({ install }) {
      const [open, setOpen] = (0, import_react7.useState)(false);
      const value = install?.registry ?? "";
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__add-form-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            "button",
            {
              type: "button",
              className: `dsh-market-next__add-guide-toggle${open ? " is-open" : ""}`,
              "aria-expanded": open,
              onClick: () => setOpen((current3) => !current3),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 16 16", width: "12", height: "12", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M6.2 4.5 9.7 8l-3.5 3.5" }) }),
                t("addPluginGuide")
              ]
            }
          ),
          install !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "dsh-market-next__add-source", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("installRegistry") }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "select",
              {
                className: "dsh-market-next__add-source-select",
                value: value === NPMMIRROR_REGISTRY ? "mirror" : value === "" ? "host" : "custom",
                onChange: (event) => {
                  const next = event.target.value;
                  if (next === "mirror") install.onChangeRegistry(NPMMIRROR_REGISTRY);
                  else if (next === "host") install.onChangeRegistry("");
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "host", children: t("registryHostShort") }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "mirror", children: "npmmirror" }),
                  value !== "" && value !== NPMMIRROR_REGISTRY && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "custom", children: value })
                ]
              }
            )
          ] })
        ] }),
        open && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__add-guide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("ul", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "dsh-plugin-whale-pet" }),
              t("addGuidePackage")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "dsh-plugin-whale-pet@0.1.2" }),
              t("addGuideVersion")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "github:owner/repo#v1.0.0" }),
              t("addGuideGitHub")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "D:\\plugins\\my-plugin" }),
              t("addGuideLocal")
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__muted", children: t("addGuideBuilds") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__add-warning", children: t("addPluginWarning") })
      ] });
    }

    // src/plugin/back-to-top.tsx
    var import_react8 = require("react");
    var import_jsx_runtime5 = require("react/jsx-runtime");
    var SHOW_AFTER_PX = 320;
    function scrollParentOf(node) {
      let styled = null;
      let current3 = node?.parentElement ?? null;
      while (current3 !== null) {
        const overflowY = window.getComputedStyle(current3).overflowY;
        if (/(auto|scroll|overlay)/.test(overflowY)) {
          if (current3.scrollHeight > current3.clientHeight + 1) return current3;
          if (styled === null) styled = current3;
        }
        current3 = current3.parentElement;
      }
      return styled;
    }
    function BackToTop() {
      const anchor = (0, import_react8.useRef)(null);
      const [visible, setVisible] = (0, import_react8.useState)(false);
      (0, import_react8.useEffect)(() => {
        const read2 = () => {
          const target = scrollParentOf(anchor.current);
          const top = target?.scrollTop ?? window.scrollY;
          setVisible(top > SHOW_AFTER_PX);
        };
        read2();
        document.addEventListener("scroll", read2, { capture: true, passive: true });
        window.addEventListener("resize", read2);
        return () => {
          document.removeEventListener("scroll", read2, { capture: true });
          window.removeEventListener("resize", read2);
        };
      }, []);
      const scrollUp = () => {
        const target = scrollParentOf(anchor.current);
        if (target !== null) target.scrollTo({ top: 0, behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      };
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dshso-market__to-top", ref: anchor, children: visible && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "button",
        {
          type: "button",
          className: "dshso-market__to-top-button",
          onClick: scrollUp,
          title: t("backToTop"),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconArrowUp, { size: 14, strokeWidth: 2 }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("backToTop") })
          ]
        }
      ) });
    }

    // src/plugin/author-page.tsx
    var import_react12 = require("react");

    // src/plugin/market-ui.tsx
    var import_react11 = require("react");

    // src/plugin/plugin-version.ts
    var SEMVER = /v?(\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?)/;
    var UNKNOWN = { kind: "unknown", value: null, ref: null };
    var FLOATING = { kind: "floating", value: null, ref: null };
    function versionInSpec(spec) {
      if (typeof spec !== "string") return null;
      const raw = spec.trim();
      if (raw === "") return null;
      const command = /(?:^|\s)add\s+(\S+)\s*$/.exec(raw);
      const text = command === null ? raw : command[1];
      const git = /^github:([^#]+)(?:#(.+))?$/i.exec(text);
      if (git !== null) {
        const ref = git[2] === void 0 ? "" : git[2].trim();
        if (ref === "") return FLOATING;
        const match2 = SEMVER.exec(ref);
        return match2 === null ? { kind: "floating", value: null, ref } : { kind: "pinned", value: match2[1], ref };
      }
      if (/^(?:link|file|https?|git\+|ssh):/i.test(text) || text.startsWith(".") || text.startsWith("/")) return null;
      const at = text.lastIndexOf("@");
      if (at <= 0) return FLOATING;
      const tail = text.slice(at + 1).trim();
      const match = SEMVER.exec(tail);
      if (match !== null) return { kind: "pinned", value: match[1], ref: null };
      return FLOATING;
    }
    function installedVersionOf(state3) {
      const candidate = state3.status === "installed" ? state3.version ?? state3.bundle.version : state3.status === "installed-unmanaged" ? state3.bundle.version : state3.status === "installed-plain" ? state3.version : void 0;
      return typeof candidate === "string" && candidate !== "" ? candidate.replace(/^v/, "") : null;
    }
    function testedVersionOf(records) {
      for (const record of newestFirst(records ?? [])) {
        const version = pluginVersionOf(record);
        if (version !== null) return version.replace(/^v/, "");
      }
      return null;
    }
    function resolvePluginVersion(input) {
      const installed = typeof input.installed === "string" ? input.installed.replace(/^v/, "") : "";
      if (installed !== "") return { kind: "installed", value: installed, ref: null };
      const fromSpec = versionInSpec(input.spec) ?? versionInSpec(input.command);
      if (fromSpec !== null) return fromSpec;
      const tested = testedVersionOf(input.records);
      if (tested !== null) return { kind: "tested", value: tested, ref: null };
      return UNKNOWN;
    }

    // src/plugin/badges.tsx
    var import_react9 = require("react");

    // src/plugin/blurb.ts
    var HAN_SOURCE = "[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]";
    var HAN_RE = new RegExp(HAN_SOURCE, "g");
    var LATIN_RE = /[A-Za-z]/g;
    var EN_STOPWORD_RE = /\b(?:a|an|and|are|as|at|be|by|can|for|from|has|have|in|into|is|it|its|of|on|or|that|the|their|this|to|with|you|your)\b/gi;
    var URL_RE = /(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:\/\S*)?/gi;
    var SEGMENT_SPLIT_RE = /[|｜\n]+|[。！？!?]+/u;
    function countMatches(text, pattern) {
      return (text.match(pattern) ?? []).length;
    }
    function descriptionLanguages(description) {
      if (typeof description !== "string") return { zh: false, en: false };
      const text = description.replace(URL_RE, " ");
      const han = countMatches(text, HAN_RE);
      const latin = countMatches(text, LATIN_RE);
      if (han === 0 && latin === 0) return { zh: false, en: false };
      const hanRatio = han / (han + latin);
      const latinRatio = latin / (han + latin);
      const zh = han >= 6 && hanRatio >= 0.08 || han >= 2 && hanRatio >= 0.2;
      if (!zh) return { zh: false, en: latin >= 2 };
      if (latin < 2) return { zh, en: false };
      const pureEnglish = text.split(SEGMENT_SPLIT_RE).some((segment) => {
        const segmentHan = countMatches(segment, HAN_RE);
        const segmentLatin = countMatches(segment, LATIN_RE);
        const words = segment.match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
        return segmentHan === 0 && segmentLatin >= 20 && words.length >= 3;
      });
      const stopwords = countMatches(text, EN_STOPWORD_RE);
      return { zh, en: pureEnglish || latinRatio >= 0.5 && stopwords >= 2 };
    }
    function blurbOf(entry, lang = getLang()) {
      const description = typeof entry.description === "string" ? entry.description.trim() : "";
      const summary = entry.summary;
      const summaryText = summary !== null && summary !== void 0 && typeof summary.text === "string" ? summary.text.trim() : "";
      if (description !== "" && descriptionLanguages(description)[lang]) {
        return { text: description, ai: false };
      }
      if (summaryText !== "") return { text: summaryText, ai: true };
      return { text: description, ai: false };
    }
    function editorialReasonOf(entry) {
      const reason = entry.editorial?.reason;
      return typeof reason === "string" ? reason.trim() : "";
    }
    function sentencesOf(text, minLength = 6) {
      return text.split(new RegExp(`(?<=[。！？!?])|(?<=\\.)\\s+(?=[A-Z0-9"“'])`)).map((part) => part.trim()).filter((part) => part.length >= minLength);
    }

    // src/plugin/badges.tsx
    var import_jsx_runtime6 = require("react/jsx-runtime");
    function AiSummaryTag() {
      const hint = t("aiSummaryHint");
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsm-ai-tag", title: hint, "aria-label": hint, children: t("aiSummaryTag") });
    }
    function EditorialTag() {
      const hint = t("editorialHint");
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsm-ai-tag dsm-ai-tag--pick", title: hint, "aria-label": hint, children: t("editorialTag") });
    }
    function VersionTag({ version, className }) {
      if (version.kind === "unknown") return null;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className, title: versionDetail(version), children: versionLabel(version) });
    }
    function hueOf(seed) {
      let hash = 0;
      for (let index = 0; index < seed.length; index += 1) {
        hash = hash * 31 + seed.charCodeAt(index) | 0;
      }
      return Math.abs(hash) % 360;
    }
    function glyphOf(name, alias) {
      const source = (name !== "" ? name : alias.split("/").pop() ?? alias).trim();
      if (source === "") return "?";
      const first = Array.from(source)[0] ?? "?";
      return /[a-z]/i.test(first) ? first.toUpperCase() : first;
    }
    function PluginAvatar({
      id,
      name,
      alias,
      owner,
      size = 40
    }) {
      const [failed, setFailed] = (0, import_react9.useState)(false);
      const [loaded, setLoaded] = (0, import_react9.useState)(false);
      const radius = Math.round(size * 0.26);
      if (owner === null || failed) {
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(PluginTile, { id, name, alias, size });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "span",
        {
          className: "dsh-market-next__avatar",
          "aria-hidden": "true",
          style: { width: size, height: size, borderRadius: radius },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(PluginTile, { id, name, alias, size }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "img",
              {
                className: `dsh-market-next__avatar-img${loaded ? " is-loaded" : ""}`,
                src: `https://github.com/${encodeURIComponent(owner)}.png?size=${size * 2}`,
                alt: "",
                loading: "lazy",
                decoding: "async",
                referrerPolicy: "no-referrer",
                width: size,
                height: size,
                style: { borderRadius: radius },
                onLoad: () => setLoaded(true),
                onError: () => setFailed(true)
              }
            )
          ]
        }
      );
    }
    function PluginTile({ id, name, alias, size = 40 }) {
      const hue = hueOf(id);
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "span",
        {
          className: "dsh-market-next__tile",
          "aria-hidden": "true",
          style: {
            width: size,
            height: size,
            borderRadius: Math.round(size * 0.26),
            background: `hsl(${hue} 72% 52% / 0.16)`,
            color: `hsl(${hue} 62% 42%)`,
            fontSize: Math.round(size * 0.44)
          },
          children: glyphOf(name, alias)
        }
      );
    }
    function ToggleSwitch({
      checked,
      label,
      title,
      disabled = false,
      onChange
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          type: "button",
          className: `dsh-market-next__switch${checked ? " dsh-market-next__switch--on" : ""}`,
          role: "switch",
          "aria-checked": checked,
          "aria-label": label,
          title,
          disabled,
          onClick: () => onChange(!checked),
          children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-market-next__switch-knob" })
        }
      );
    }

    // src/plugin/feedback-menu.tsx
    var import_react10 = require("react");
    var import_jsx_runtime7 = require("react/jsx-runtime");
    function FeedbackMenu() {
      const [open, setOpen] = (0, import_react10.useState)(false);
      const wrap = (0, import_react10.useRef)(null);
      (0, import_react10.useEffect)(() => {
        if (!open) return void 0;
        const onPointerDown = (event) => {
          if (wrap.current !== null && !wrap.current.contains(event.target)) setOpen(false);
        };
        const onKeyDown = (event) => {
          if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
          document.removeEventListener("mousedown", onPointerDown);
          document.removeEventListener("keydown", onKeyDown);
        };
      }, [open]);
      const mailto = `mailto:${MARKET_FEEDBACK_EMAIL}?subject=${encodeURIComponent(t("aboutFeedbackMailSubject"))}`;
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-market-next__feedback", ref: wrap, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            className: "dsm-iconbtn",
            onClick: () => setOpen((value) => !value),
            "aria-expanded": open,
            "aria-haspopup": "menu",
            title: t("aboutFeedbackTitle"),
            "aria-label": t("aboutFeedbackTitle"),
            children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconSupport, { size: 18, strokeWidth: 1.5 })
          }
        ),
        open && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-market-next__feedback-pop", role: "menu", "aria-label": t("aboutFeedbackTitle"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-market-next__feedback-head", children: t("aboutFeedbackTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "dsh-market-next__feedback-desc", children: t("aboutFeedbackDesc") }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "a",
            {
              className: "dsh-market-next__feedback-route",
              role: "menuitem",
              href: mailto,
              onClick: () => setOpen(false),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconMail, { size: 14, strokeWidth: 1.6 }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("aboutFeedbackEmail") })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "a",
            {
              className: "dsh-market-next__feedback-route",
              role: "menuitem",
              href: MARKET_ISSUES_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              onClick: () => setOpen(false),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconIssue, { size: 14, strokeWidth: 1.6 }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("aboutFeedbackIssue") })
              ]
            }
          )
        ] })
      ] });
    }

    // src/plugin/market-ui.tsx
    var import_jsx_runtime8 = require("react/jsx-runtime");
    var LICENCE_MARK = "⁣";
    var SORT_CHOICES = [
      { id: "quality", key: "recommended" },
      { id: "stars", key: "mostStars" },
      { id: "relevance", key: "bestMatch" },
      { id: "name", key: "az" },
      { id: "level", key: "verified" }
    ];
    function subtitleOf(entry) {
      const owner = entry.author ?? entry.avatarOwner ?? "";
      const domain = entry.domain === null ? "" : domainLabel(entry.domain);
      return [owner, domain].filter((part) => part !== "").join(" · ");
    }
    function nameOf(entry) {
      return entry.displayName || entry.name || entry.alias;
    }
    function isEcosystem(entry) {
      return entry.kind === "ecosystem-app" || entry.kind === "ecosystem-plugin" || /ecosystem/i.test(entry.levelLabel);
    }
    function ecosystemHint(entry) {
      return entry.kind === "ecosystem-app" ? t("ecosystemAppHint") : t("ecosystemPluginHint");
    }
    function MarketRail({
      active,
      onNavigate,
      collapsed,
      onToggle,
      installedCount,
      updateCount,
      favoriteCount,
      domains,
      activeDomain,
      onDomain,
      total,
      generatedAt,
      entryCount,
      spdx,
      accountName,
      accountSub
    }) {
      const workbenchCount = domains.find((domain) => String(domain.id) === WORKBENCH_DOMAIN)?.count ?? null;
      const destinations = [
        { key: "discover", label: t("navDiscover"), icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconCompass, { size: 18, strokeWidth: 1.5 }) },
        { key: "workbench", label: t("navWorkbench"), icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconWorkbench, { size: 18, strokeWidth: 1.5 }), count: workbenchCount },
        { key: "rank", label: t("navRank"), icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconChart, { size: 18, strokeWidth: 1.5 }) },
        { key: "installed", label: t("navInstalled"), icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconGrid, { size: 18, strokeWidth: 1.5 }), count: installedCount },
        { key: "updates", label: t("navUpdates"), icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconRefresh, { size: 18, strokeWidth: 1.5 }), count: updateCount },
        { key: "favorites", label: t("navFavorites"), icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconHeart, { className: "dsm-nav-heart", size: 18, strokeWidth: 1.5 }), count: favoriteCount },
        { key: "account", label: t("navAccount"), icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconUser, { size: 18, strokeWidth: 1.5 }) }
      ];
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("aside", { className: "dsm-side", "aria-label": t("panelLabel"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-brand", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-brand-mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconBrandMark, { size: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-brand-text", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-brand-name", children: "DSH.SO" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-brand-sub", children: t("brandSub") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "button",
            {
              type: "button",
              className: "dsm-rail-toggle",
              onClick: onToggle,
              "aria-expanded": !collapsed,
              title: collapsed ? t("railExpand") : t("railCollapse"),
              "aria-label": collapsed ? t("railExpand") : t("railCollapse"),
              children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                "svg",
                {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 20 20",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("rect", { x: "3.2", y: "4.2", width: "13.6", height: "11.6", rx: "2.4" }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: "M7.7 4.4v11.2" }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("rect", { x: "4.6", y: "5.7", width: "1.9", height: "8.6", rx: ".95", fill: "currentColor", fillOpacity: ".22", stroke: "none" })
                  ]
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("nav", { className: "dsm-nav", "aria-label": t("tabsLabel"), children: destinations.map((item) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            type: "button",
            className: `dsm-nav-item${active === item.key ? " is-active" : ""}`,
            "aria-current": active === item.key ? "page" : void 0,
            onClick: () => onNavigate(item.key),
            children: [
              item.icon,
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-nav-label", children: item.label }),
              typeof item.count === "number" && item.count > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-count", children: compact(item.count) })
            ]
          },
          item.key
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-side-scroll", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-cat-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("capabilityCategories") }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("categoryCount", { n: domains.length }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-cats", role: "group", "aria-label": t("domain"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
              "button",
              {
                type: "button",
                className: `dsm-cat${activeDomain === null ? " is-active" : ""}`,
                "aria-pressed": activeDomain === null,
                onClick: () => onDomain(null),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-nav-label", children: t("allPlugins") }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-count", children: compact(total) })
                ]
              }
            ),
            domains.map((domain) => {
              const id = String(domain.id);
              const current3 = activeDomain === id;
              return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                "button",
                {
                  type: "button",
                  className: `dsm-cat${current3 ? " is-active" : ""}`,
                  "aria-pressed": current3,
                  title: t("pluginCount", { n: domain.count.toLocaleString() }),
                  onClick: () => onDomain(current3 ? null : id),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-nav-label", children: id === "" ? t("uncategorized") : domainLabel(id) }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-count", children: compact(domain.count) })
                  ]
                },
                id
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-side-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-index-line", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("indexDate") }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-mono", children: generatedAt === null ? "—" : formatDate(generatedAt) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-index-line dsm-index-line--credit", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("railRegistrySub", {
            n: entryCount === null ? "—" : compact(entryCount),
            licence: licenceNameOf(spdx)
          }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            "button",
            {
              type: "button",
              className: "dsm-account" + (active === "account" ? " is-active" : ""),
              onClick: () => onNavigate("account"),
              "aria-current": active === "account" ? "page" : void 0,
              title: t("navAccountHint"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-avatar", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconUser, { size: 14, strokeWidth: 1.6 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-acc-copy", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-acc-name", children: accountName }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-acc-plan", children: accountSub })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconArrowRight, { size: 12, strokeWidth: 1.5 })
              ]
            }
          )
        ] })
      ] });
    }
    function DataCredit({
      attribution,
      spdx
    }) {
      const licence = licenceIdOf(spdx);
      const [before, after = ""] = t("dataFrom", {
        attribution: attribution ?? t("dataAttribution"),
        spdx: LICENCE_MARK
      }).split(LICENCE_MARK);
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        before,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "a",
          {
            className: "dsh-market-next__licence",
            href: licenceUrlOf(licence),
            target: "_blank",
            rel: "noopener noreferrer license",
            title: t("dataLicenseHint", { spdx: licence }),
            children: licence
          }
        ),
        after
      ] });
    }
    function MarketMobileNav({
      active,
      onNavigate
    }) {
      const items = [
        { key: "discover", label: t("navDiscover") },
        { key: "workbench", label: t("navWorkbench") },
        { key: "rank", label: t("navRank") },
        { key: "installed", label: t("navInstalled") },
        { key: "updates", label: t("navUpdates") },
        { key: "favorites", label: t("navFavorites") },
        { key: "account", label: t("navAccount") }
      ];
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("nav", { className: "dsm-mobile-nav", "aria-label": t("tabsLabel"), children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "button",
        {
          type: "button",
          className: "dsm-mobile-nav-item" + (active === item.key ? " is-active" : ""),
          "aria-current": active === item.key ? "page" : void 0,
          onClick: () => onNavigate(item.key),
          children: item.label
        },
        item.key
      )) });
    }
    function MarketTopBar({
      value,
      placeholder,
      onChange,
      onAdd,
      onSettings,
      onHome,
      publishHref,
      mobileNav,
      themeMode,
      onCycleTheme,
      language,
      onToggleLanguage,
      selfVersion,
      onUpdateSelf,
      children
    }) {
      const input = (0, import_react11.useRef)(null);
      (0, import_react11.useEffect)(() => {
        const onKey = (event) => {
          if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
          const node = input.current;
          if (node === null) return;
          event.preventDefault();
          node.focus();
          node.select();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
      }, []);
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("header", { className: "dsm-topbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-topbar-inner", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "dsm-mobile-brand", onClick: onHome, children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-brand-mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: "M6 4h6.5a8 8 0 0 1 0 16H6V4Z", stroke: "currentColor", strokeWidth: "2" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: "M10.5 9h2a3 3 0 0 1 0 6h-2V9Z", fill: "currentColor", fillOpacity: ".55" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "DSH.SO" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-search" + (value !== "" ? " has-value" : ""), children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSearch, { size: 16, strokeWidth: 1.7 }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "input",
              {
                ref: input,
                type: "search",
                value,
                placeholder,
                "aria-label": placeholder,
                onChange: (event) => onChange(event.target.value)
              }
            ),
            value !== "" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-search-clear",
                onClick: () => {
                  onChange("");
                  input.current?.focus();
                },
                title: t("clearSearch"),
                "aria-label": t("clearSearch"),
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconClose, { size: 12, strokeWidth: 1.6 })
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("kbd", { className: "dsm-kbd", children: "Ctrl K" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-top-actions", children: [
            children,
            selfVersion !== null && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
              "button",
              {
                type: "button",
                className: "dsm-update-alert",
                onClick: onUpdateSelf,
                title: t("updateReminderTitle", { version: selfVersion }),
                "aria-label": t("updateReminderTitle", { version: selfVersion }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconArrowUp, { size: 13, strokeWidth: 2.4 }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-update-alert-label", children: t("updateReminderLabel") }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-update-alert-version", children: [
                    "v",
                    selfVersion
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FeedbackMenu, {}),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-iconbtn",
                onClick: onToggleLanguage,
                title: t("languageToggle", { lang: t(language === "zh" ? "languageNameEn" : "languageNameZh") }),
                "aria-label": t("languageToggle", { lang: t(language === "zh" ? "languageNameEn" : "languageNameZh") }),
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconLanguages, { size: 18, strokeWidth: 1.5 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-iconbtn",
                onClick: onCycleTheme,
                title: t("themeToggleTitle", { mode: t(themeModeKey(themeMode)) }),
                "aria-label": t("themeToggleTitle", { mode: t(themeModeKey(themeMode)) }),
                children: themeMode === "light" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSun, { size: 18, strokeWidth: 1.5 }) : themeMode === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconMoon, { size: 18, strokeWidth: 1.5 }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconMonitor, { size: 18, strokeWidth: 1.5 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "dsm-iconbtn", onClick: onAdd, title: t("addPlugin"), "aria-label": t("addPlugin"), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPlus, { size: 18, strokeWidth: 1.7 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-iconbtn",
                onClick: onSettings,
                title: t("installSettings"),
                "aria-label": t("installSettings"),
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconSettings, { size: 18, strokeWidth: 1.5 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("a", { className: "dsm-btn dsm-btn--publish", href: publishHref, target: "_blank", rel: "noopener noreferrer", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPlus, { size: 14, strokeWidth: 1.6 }),
              t("publishPlugin")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
              "a",
              {
                className: "dsm-btn dsm-btn--star",
                href: MARKET_REPOSITORY,
                target: "_blank",
                rel: "noopener noreferrer",
                title: t("starTitle"),
                "aria-label": t("starTitle"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconStar, { size: 14, strokeWidth: 1.7 }),
                  t("starLabel")
                ]
              }
            )
          ] })
        ] }),
        mobileNav
      ] });
    }
    function ListHeader({
      title,
      meta,
      flush = false,
      children
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-list-head" + (flush ? " is-flush" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "dsm-list-title", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-list-meta", children: meta })
        ] }),
        children !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-list-tools", children })
      ] });
    }
    function SortSelect({ value, onChange }) {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "dsm-sort", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("sortLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-select", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("select", { value, onChange: (event) => onChange(event.target.value), "aria-label": t("sortBy"), children: SORT_CHOICES.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: choice.id, children: t(choice.key) }, choice.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconChevronDown, { size: 13, strokeWidth: 1.8 })
        ] })
      ] });
    }
    function VerifiedBadge({ entry, runtimeVersion }) {
      if (entry.level < 1) {
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-badge", children: t("levelUnrated") });
      }
      const text = levelLabel(entry.level, entry.levelLabel);
      if (isEcosystem(entry)) {
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-badge dsm-badge--eco", title: ecosystemHint(entry), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPackage, { size: 10, strokeWidth: 1.8 }),
          `L${entry.level} · ${text}`
        ] });
      }
      const scope = scopeOf(entry.dshRecords, runtimeVersion);
      const caveat = scope.state === "historical" ? { tone: "", text: t("scopeUntested") } : scope.state === "current-failed" ? { tone: "dsm-badge--danger", text: t("scopeCurrentFailed") } : scope.state === "never" ? { tone: "dsm-badge--danger", text: t("scopeNever") } : null;
      const title = `${t("verification")}：${entry.levelLabel} · ${scopeDetail(scope, runtimeVersion)}`;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: `dsm-badge${entry.level >= 4 ? " dsm-badge--ok" : ""}`, title, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconCheck, { size: 10, strokeWidth: 2.4 }),
          `L${entry.level} ${text}`
        ] }),
        caveat !== null && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: `dsm-badge${caveat.tone === "" ? "" : ` ${caveat.tone}`}`, title, children: caveat.text })
      ] });
    }
    function RiskBadgeV2({ risk, status }) {
      if (risk === "unknown" || risk === "" || status === "pending") {
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-badge", title: t("riskPendingHint"), children: t("riskPending") });
      }
      const tone = risk === "critical" || risk === "high" ? "dsm-badge--danger" : risk === "medium" ? "dsm-badge--warn" : "";
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: `dsm-badge ${tone}`.trim(), title: t("risk") + "：" + riskLabel(risk), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-dot" }),
        riskLabel(risk)
      ] });
    }
    function HeroRisk({ risk, status }) {
      if (risk === "unknown" || risk === "" || status === "pending") {
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-hero-risk is-pending", title: t("riskPendingHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-dot" }),
          t("riskPending")
        ] });
      }
      const tone = risk === "critical" || risk === "high" ? "is-bad" : risk === "medium" ? "is-warn" : "is-low";
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: `dsm-hero-risk ${tone}`, title: t("risk") + "：" + riskLabel(risk), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-dot" }),
        riskLabel(risk)
      ] });
    }
    function UpdateBadge({ version }) {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-badge dsm-badge--update", title: t("updateAvailableHint", { version }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconClock, { size: 10, strokeWidth: 2 }),
        t("updateAvailable", { version })
      ] });
    }
    function Stats({
      entry,
      downloads,
      hero = false
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-stat", title: t("starsLabel", { n: entry.stars }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconStar, { size: hero ? 12 : 12, strokeWidth: 1.3 }),
          compact(entry.stars)
        ] }),
        downloads !== null && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-stat", title: t("totalDownloadsLabel", { n: downloads }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconDownload, { size: 12, strokeWidth: 1.5 }),
          compact(downloads),
          hero ? ` ${t("downloadsShort")}` : ""
        ] })
      ] });
    }
    function updatedOnLabel(updatedAt) {
      const date = formatDate(updatedAt);
      return date === "—" ? "" : t("updatedOn", { date });
    }
    function UpdatedStamp({ updatedAt, className }) {
      const label = updatedOnLabel(updatedAt);
      if (label === "") return null;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: `dsm-updated ${className}`, title: label, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconClock, { size: 11, strokeWidth: 1.8 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: label })
      ] });
    }
    function HeroGraphic() {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("svg", { className: "dsm-hero-graphic", viewBox: "0 0 340 230", fill: "none", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: "M6 168c34-6 52-26 76-52 20-22 40-30 72-14 38 19 52 4 78-22 20-20 44-28 70-22", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: "M96 214c10-30 34-44 62-50 34-8 50-24 56-52 5-24 18-38 40-44", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: "M206 150v34", stroke: "currentColor", strokeWidth: "1.2", strokeDasharray: "3 4" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("rect", { x: "58", y: "128", width: "54", height: "52", rx: "10", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("rect", { x: "170", y: "92", width: "58", height: "56", rx: "10", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("rect", { x: "206", y: "182", width: "48", height: "42", rx: "9", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("rect", { x: "282", y: "118", width: "46", height: "40", rx: "9", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("circle", { cx: "82", cy: "152", r: "3", fill: "currentColor", opacity: "0.85" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("circle", { cx: "198", cy: "118", r: "3", fill: "currentColor", opacity: "0.85" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("circle", { cx: "256", cy: "204", r: "3", fill: "currentColor", opacity: "0.85" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("circle", { cx: "305", cy: "138", r: "3", fill: "currentColor", opacity: "0.85" })
      ] });
    }
    function FeatureHero({
      entry,
      state: state3,
      latest,
      onOpen,
      onInstall,
      onUpdate,
      updatedAt
    }) {
      const installed = state3.status !== "not-installed";
      const pluginVersion = resolvePluginVersion({
        installed: installedVersionOf(state3),
        spec: entry.installSpec,
        records: entry.dshRecords
      });
      const version = pluginVersion.value;
      const update = installed && latest !== null && latest !== version ? latest : null;
      const name = nameOf(entry);
      const author = entry.author ?? entry.avatarOwner ?? "";
      const blurb = blurbOf(entry);
      const editorial = editorialReasonOf(entry);
      const copy = editorial === "" ? blurb.text : editorial;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "dsm-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HeroGraphic, {}),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-hero-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-hero-eyebrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-dot" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("featuredEyebrow", { domain: entry.domain === null ? t("allPlugins") : domainLabel(entry.domain) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(VersionTag, { version: pluginVersion, className: "dsm-hero-ver" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { className: "dsm-hero-title", children: t("heroHeadline") }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-hero-plugin", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginAvatar, { id: entry.id, name: entry.name, alias: entry.alias, owner: entry.avatarOwner, size: 34 }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-hero-plugin-name", children: name }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-hero-plugin-by", children: t("byAuthor", { name: author === "" ? "dsh.so" : author }) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "dsm-hero-desc", children: [
            editorial === "" ? blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AiSummaryTag, {}) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(EditorialTag, {}),
            copy === "" ? t("noDescription") : copy
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-hero-stats", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Stats, { entry, downloads: entry.downloadsTotal, hero: true }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HeroRisk, { risk: entry.riskLevel, status: entry.securityStatus }),
            entry.level >= 1 && (isEcosystem(entry) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-stat dsm-stat--eco", title: ecosystemHint(entry), children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPackage, { size: 12, strokeWidth: 1.8 }),
              `L${entry.level} · ${levelLabel(entry.level, entry.levelLabel)}`
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-stat dsm-stat--ok", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconCheck, { size: 13, strokeWidth: 2.4 }),
              `L${entry.level} ${levelLabel(entry.level, entry.levelLabel)}`
            ] })),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(UpdatedStamp, { updatedAt, className: "dsm-hero-updated" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-hero-actions", children: [
            update !== null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--light", onClick: onUpdate, children: t("update") }) : installed ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-btn dsm-btn--installed", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconCheck, { size: 13, strokeWidth: 2.2 }),
              t("installedBadge")
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "dsm-btn dsm-btn--light", onClick: onInstall, disabled: entry.installSpec === null, children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPlus, { size: 14, strokeWidth: 2.2 }),
              t("install")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--outline", onClick: onOpen, children: t("viewDetails") })
          ] })
        ] })
      ] });
    }
    function FeatureSpot({
      entry,
      state: state3,
      latest,
      onOpen,
      onInstall,
      onUpdate,
      runtimeVersion,
      updatedAt
    }) {
      const installed = state3.status !== "not-installed";
      const pluginVersion = resolvePluginVersion({
        installed: installedVersionOf(state3),
        spec: entry.installSpec,
        records: entry.dshRecords
      });
      const version = pluginVersion.value;
      const update = installed && latest !== null && latest !== version ? latest : null;
      const name = nameOf(entry);
      const blurb = blurbOf(entry);
      const editorial = editorialReasonOf(entry);
      const copy = editorial === "" ? blurb.text : editorial;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "article",
        {
          className: "dsm-spot",
          role: "button",
          tabIndex: 0,
          onClick: onOpen,
          onKeyDown: (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            onOpen();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-spot-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginAvatar, { id: entry.id, name: entry.name, alias: entry.alias, owner: entry.avatarOwner, size: 34 }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-spot-id", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "dsm-spot-name", children: name }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-spot-sub", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-spot-sub-text", title: subtitleOf(entry), children: subtitleOf(entry) }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(VersionTag, { version: pluginVersion, className: "dsm-spot-ver" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "dsm-spot-desc", children: [
              editorial === "" ? blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AiSummaryTag, {}) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(EditorialTag, {}),
              copy === "" ? t("noDescription") : copy
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-spot-foot", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(VerifiedBadge, { entry, runtimeVersion }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RiskBadgeV2, { risk: entry.riskLevel, status: entry.securityStatus }),
              entry.downloadsTotal !== null && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-spot-count", title: t("totalDownloadsLabel", { n: entry.downloadsTotal }), children: t("downloadsCount", { n: compact(entry.downloadsTotal) }) }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(UpdatedStamp, { updatedAt, className: "dsm-spot-updated" }),
              update !== null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsm-btn dsm-btn--update",
                  onClick: (event) => {
                    event.stopPropagation();
                    onUpdate();
                  },
                  children: t("update")
                }
              ) : installed ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-btn dsm-btn--installed", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconCheck, { size: 12, strokeWidth: 2.2 }),
                t("installedBadge")
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsm-btn dsm-btn--black",
                  onClick: (event) => {
                    event.stopPropagation();
                    onInstall();
                  },
                  disabled: entry.installSpec === null,
                  title: entry.installSpec === null ? t("notInstallable") : t("installAction", { name }),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPlus, { size: 13, strokeWidth: 2.2 }),
                    t("install")
                  ]
                }
              )
            ] })
          ]
        }
      );
    }
    function MarketCard({
      entry,
      state: state3,
      latest,
      favorite,
      onOpen,
      onToggleFavorite,
      onInstall,
      onUpdate,
      runtimeVersion,
      updatedAt
    }) {
      const name = nameOf(entry);
      const installed = state3.status !== "not-installed";
      const pluginVersion = resolvePluginVersion({
        installed: installedVersionOf(state3),
        spec: entry.installSpec,
        records: entry.dshRecords
      });
      const version = pluginVersion.value;
      const update = installed && latest !== null && latest !== version ? latest : null;
      const installable = entry.installSpec !== null;
      const blurb = blurbOf(entry);
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "article",
        {
          className: "dsm-card",
          role: "button",
          tabIndex: 0,
          onClick: onOpen,
          onKeyDown: (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            onOpen();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginAvatar, { id: entry.id, name: entry.name, alias: entry.alias, owner: entry.avatarOwner, size: 42 }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-id", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-title-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "dsm-card-name", title: name, children: name }),
                  isEcosystem(entry) && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-eco-tag", title: ecosystemHint(entry), children: t("ecosystemTag") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-sub", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-card-sub-text", title: subtitleOf(entry), children: subtitleOf(entry) }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(VersionTag, { version: pluginVersion, className: "dsm-card-ver" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  className: `dsm-fav${favorite ? " is-on" : ""}`,
                  "aria-pressed": favorite,
                  "aria-label": favorite ? t("unfavoriteAction", { name }) : t("favoriteAction", { name }),
                  title: favorite ? t("unfavoriteAction", { name }) : t("favoriteAction", { name }),
                  onClick: (event) => {
                    event.stopPropagation();
                    onToggleFavorite();
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconHeart, { size: 16, strokeWidth: 1.6 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "dsm-card-desc", children: [
              blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AiSummaryTag, {}),
              blurb.text === "" ? t("noDescription") : blurb.text
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-card-stats", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Stats, { entry, downloads: entry.downloadsTotal }) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-badges", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(VerifiedBadge, { entry, runtimeVersion }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RiskBadgeV2, { risk: entry.riskLevel, status: entry.securityStatus }),
              update !== null && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(UpdateBadge, { version: update }),
              entry.healthStatus === "deleted" && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-badge dsm-badge--danger", children: t("healthDeleted") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(UpdatedStamp, { updatedAt, className: "dsm-card-updated" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-foot", children: [
              update !== null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsm-btn dsm-btn--update",
                  onClick: (event) => {
                    event.stopPropagation();
                    onUpdate();
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconRefresh, { size: 12, strokeWidth: 2.2 }),
                    t("update")
                  ]
                }
              ) : !installed && installable ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsm-btn dsm-btn--black",
                  title: t("installAction", { name }),
                  onClick: (event) => {
                    event.stopPropagation();
                    onInstall();
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconPlus, { size: 13, strokeWidth: 2.2 }),
                    t("install")
                  ]
                }
              ) : installed ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-btn dsm-btn--installed", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconCheck, { size: 12, strokeWidth: 2.2 }),
                t("installedBadge")
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-muted", children: t("notInstallable") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-detail", children: [
                t("details"),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconExternal, { size: 11, strokeWidth: 1.6 })
              ] })
            ] })
          ]
        }
      );
    }
    function SkeletonMarketCard() {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("article", { className: "dsm-card", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-skel dsm-skel-tile" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-id", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "52%" } }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "34%", marginTop: 8, height: 8 } })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { marginTop: 16 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "100%" } }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "72%", marginTop: 8 } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { style: { marginTop: 16 }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "46%", height: 9 } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { marginTop: 14, display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel", style: { width: 74, height: 24 } }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel", style: { width: 58, height: 24 } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-card-foot", style: { marginTop: "auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel", style: { width: 74, height: 32 } }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel", style: { width: 52, height: 12 } })
        ] })
      ] });
    }
    function UpdatesView({
      items,
      checking,
      checked,
      error,
      onCheck,
      onUpdate,
      working
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-view-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "dsm-list-title", children: t("updatesTitle") }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-list-meta", children: t("updatesSubtitle") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-view-head-actions", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "dsm-btn dsm-btn--black", onClick: onCheck, disabled: checking, children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconRefresh, { size: 13, strokeWidth: 1.8 }),
            checking ? t("checkingUpdates") : t("checkUpdates")
          ] }) })
        ] }),
        error !== null && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-muted", children: t("updatesFailed", { msg: error }) }),
        checking && items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-updates", children: Array.from({ length: 3 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-update-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-skel", style: { width: 36, height: 36, borderRadius: 9 } }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-update-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "38%" } }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "24%", marginTop: 8, height: 8 } })
          ] })
        ] }, index)) }),
        !checking && items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-empty", style: { marginTop: 18 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-empty-title", children: checked ? t("updatesEmptyTitle") : t("updatesUncheckedTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-empty-text", children: checked ? t("updatesEmptyText") : t("updatesUncheckedText") })
        ] }),
        items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-updates", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-update-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PluginTile, { id: item.name, name: item.name, alias: item.name, size: 36 }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-update-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-update-name", title: item.name, children: item.name }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-update-versions", children: [
              "v",
              item.installed,
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { "aria-hidden": "true", children: "→" }),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("b", { children: [
                "v",
                item.latest
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-update-actions", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            "button",
            {
              type: "button",
              className: "dsm-btn dsm-btn--update",
              disabled: working !== null,
              onClick: () => onUpdate(item),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconRefresh, { size: 12, strokeWidth: 2.2 }),
                working === item.name ? t("working") : t("update")
              ]
            }
          ) })
        ] }, item.name)) })
      ] });
    }

    // src/plugin/author-page.tsx
    var import_jsx_runtime9 = require("react/jsx-runtime");
    function AuthorPage({
      author,
      stateFor,
      latestFor,
      isFavorite,
      onToggleFavorite,
      onOpenEntry,
      onInstall,
      onUpdate,
      onBack,
      generatedAt,
      attribution,
      spdx
    }) {
      const [entries, setEntries] = (0, import_react12.useState)([]);
      const [loading, setLoading] = (0, import_react12.useState)(true);
      const [error, setError] = (0, import_react12.useState)(null);
      const [nonce, setNonce] = (0, import_react12.useState)(0);
      const [filter, setFilter] = (0, import_react12.useState)("all");
      const [sort, setSort] = (0, import_react12.useState)("quality");
      const [copied, setCopied] = (0, import_react12.useState)(false);
      const lang = useLang();
      (0, import_react12.useEffect)(() => {
        setFilter("all");
        setSort("quality");
      }, [author]);
      (0, import_react12.useEffect)(() => {
        let cancelled = false;
        const controller = new AbortController();
        setLoading(true);
        setError(null);
        setEntries([]);
        apiGet(
          "/search",
          { author, limit: "200", sort: "quality" },
          { signal: controller.signal }
        ).then((data) => {
          if (cancelled) return;
          setEntries(data.entries);
          setLoading(false);
        }).catch((failure) => {
          if (cancelled || isAbort(failure)) return;
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [author, nonce, lang]);
      const order = (0, import_react12.useMemo)(() => {
        const map = /* @__PURE__ */ new Map();
        entries.forEach((entry, index) => map.set(entry.id, index));
        return map;
      }, [entries]);
      const counts = (0, import_react12.useMemo)(() => {
        const eco = entries.filter((entry) => isEcosystem(entry)).length;
        return { eco, normal: entries.length - eco, all: entries.length };
      }, [entries]);
      const stats = (0, import_react12.useMemo)(() => {
        let stars = 0;
        let downloads = 0;
        let l4 = 0;
        const domains = /* @__PURE__ */ new Set();
        for (const entry of entries) {
          stars += entry.stars;
          if (entry.downloadsTotal !== null) downloads += entry.downloadsTotal;
          if (entry.level >= 4) l4 += 1;
          if (entry.domain !== null && entry.domain !== "") domains.add(entry.domain);
        }
        return { stars, downloads, l4, domains: domains.size };
      }, [entries]);
      const visible = (0, import_react12.useMemo)(() => {
        const list = entries.filter((entry) => {
          if (filter === "all") return true;
          return filter === "eco" ? isEcosystem(entry) : !isEcosystem(entry);
        });
        if (sort === "stars") list.sort((a, b) => b.stars - a.stars);
        else if (sort === "name") {
          list.sort((a, b) => (a.displayName || a.name).localeCompare(b.displayName || b.name));
        } else {
          list.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
        }
        return list;
      }, [entries, filter, order, sort]);
      const updatedAtByAlias = useUpdatedAt(visible.map((entry) => entry.alias));
      const handle = author.startsWith("@") ? author : `@${author}`;
      const cover = (author.replace(/^@/, "").slice(0, 1) || "?").toUpperCase();
      const copyLink = () => {
        const done = () => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        };
        try {
          void navigator.clipboard.writeText(window.location.href).then(done, () => void 0);
        } catch {
        }
      };
      const summary = loading ? t("loading") : t("authorPageSummary", {
        n: entries.length,
        stars: compact(stats.stars),
        domains: stats.domains
      });
      const meta = `${counts.eco} ${t("authorEcoCount")} · ${counts.normal} ${t("authorNormalCount")}` + (generatedAt === null ? "" : ` · ${t("indexOf", { date: generatedAt.slice(0, 10) })}`);
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsm-scroll dsm-author-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-content dsm-author-page", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("nav", { className: "dsm-author-crumbs", "aria-label": t("authorPageBreadcrumb"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "dsm-author-crumb", onClick: onBack, children: t("navDiscover") }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-crumb-sep", "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("authorPageAuthor") }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-crumb-sep", "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-crumb-current", children: author })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("header", { className: "dsm-author-hero", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-hero-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-avatar", "aria-hidden": "true", children: cover }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-identity", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { className: "dsm-author-name", children: author }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsm-author-handle", children: handle }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsm-author-summary", children: summary })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "dsm-author-action", onClick: copyLink, children: copied ? t("copied") : t("copyLink") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: "dsm-author-action", onClick: onBack, children: [
                t("backToMarket"),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { "aria-hidden": "true", children: "→" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-metrics", "aria-label": t("authorPageMetrics"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-metric", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-metric-label", children: t("authorPlugins") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "dsm-author-metric-value", children: loading ? "—" : entries.length }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-metric-sub", children: loading ? "—" : `${counts.eco} ${t("ecosystemShort")} · ${counts.normal} ${t("normalShort")}` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-metric", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-metric-label", children: t("authorStars") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "dsm-author-metric-value", children: loading ? "—" : compact(stats.stars) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-metric-sub", children: t("authorStarsSub") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-metric", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-metric-label", children: t("authorDownloads") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "dsm-author-metric-value", children: loading ? "—" : compact(stats.downloads) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-metric-sub", children: t("authorDownloadsSub") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-metric", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-metric-label", children: t("authorL4") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "dsm-author-metric-value", children: loading ? "—" : stats.l4 }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-metric-sub", children: t("authorL4Sub") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "dsm-author-section", "aria-labelledby": "author-plugins-title", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-section-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("h2", { className: "dsm-author-section-title", id: "author-plugins-title", children: [
                t("authorPlugins"),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-count", children: loading ? "—" : entries.length })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsm-author-section-meta", children: meta })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-author-tools", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsm-author-chips", role: "group", "aria-label": t("authorFilterLabel"), children: [
                ["all", t("authorFilterAll"), counts.all],
                ["normal", t("authorFilterNormal"), counts.normal],
                ["eco", t("authorFilterEco"), counts.eco]
              ].map(([id, label, count]) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                "button",
                {
                  type: "button",
                  className: `dsm-author-chip${filter === id ? " is-on" : ""}`,
                  "aria-pressed": filter === id,
                  onClick: () => setFilter(id),
                  children: [
                    label,
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsm-author-chip-count", children: count })
                  ]
                },
                id
              )) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "dsm-author-sort", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("sortLabel") }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsm-select", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("select", { value: sort, onChange: (event) => setSort(event.target.value), "aria-label": t("sortBy"), children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "quality", children: t("recommended") }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "stars", children: t("mostStars") }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "name", children: t("az") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconChevronDown, { size: 13, strokeWidth: 1.8 })
                ] })
              ] })
            ] })
          ] }),
          error !== null && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dshso-market__notice dshso-market__notice--danger", role: "alert", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("indexReadFailed", { msg: error }) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "dshso-market__button", onClick: () => setNonce((value) => value + 1), children: t("retry") })
          ] }),
          error !== null ? null : loading && entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsm-grid", "aria-busy": "true", children: Array.from({ length: 6 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(SkeletonMarketCard, {}, index)) }) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsm-empty", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsm-empty-title", children: t("authorEmptyTitle") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsm-empty-text", children: t("authorEmptyText") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--black", onClick: () => setFilter("all"), children: t("clearFilters") })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsm-grid", children: visible.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            MarketCard,
            {
              entry,
              state: stateFor(entry),
              latest: latestFor(entry),
              favorite: isFavorite(entry.id),
              onOpen: () => onOpenEntry(entry),
              onToggleFavorite: () => onToggleFavorite(entry.id),
              onInstall: () => onInstall(entry),
              onUpdate: () => onUpdate(entry),
              updatedAt: updatedAtByAlias[entry.alias]
            },
            entry.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("footer", { className: "dshso-market__footer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(DataCredit, { attribution, spdx }) }),
          generatedAt !== null && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dshso-market__muted", children: t("entriesLine", { count: entries.length.toLocaleString(), date: generatedAt.slice(0, 10) }) })
        ] })
      ] }) });
    }

    // src/plugin/account-page.tsx
    var import_react17 = require("react");

    // src/api/cloud-base.ts
    var DEFAULT_CLOUD_BASE_URL = "https://www.dsh.so/api/v1";
    var CLOUD_BASE_STORAGE_KEY = "dsh-market-next:cloud-base";
    function storage() {
      try {
        if (typeof localStorage === "undefined") return null;
        return localStorage;
      } catch {
        return null;
      }
    }
    function normalizeCloudBaseUrl(raw) {
      if (typeof raw !== "string") return { ok: false, reason: "unparsable" };
      const text = raw.trim();
      if (text === "") return { ok: true, url: DEFAULT_CLOUD_BASE_URL };
      if (/\s/u.test(text)) return { ok: false, reason: "whitespace" };
      if (text.startsWith("//") || !/^[a-z][a-z0-9+.-]*:/iu.test(text)) return { ok: false, reason: "relative" };
      let parsed;
      try {
        parsed = new URL(text);
      } catch {
        return { ok: false, reason: "unparsable" };
      }
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return { ok: false, reason: "not-http" };
      if (parsed.username !== "" || parsed.password !== "") return { ok: false, reason: "credentials" };
      if (parsed.search !== "") return { ok: false, reason: "query" };
      if (parsed.hash !== "") return { ok: false, reason: "hash" };
      const url = (parsed.origin + parsed.pathname).replace(/\/+$/u, "");
      if (url === "") return { ok: false, reason: "unparsable" };
      return { ok: true, url };
    }
    function resolveCloudBaseUrl(raw) {
      if (raw === void 0 || raw === null) return { url: DEFAULT_CLOUD_BASE_URL, source: "default" };
      const outcome = normalizeCloudBaseUrl(raw);
      if (!outcome.ok) return { url: DEFAULT_CLOUD_BASE_URL, source: "invalid", reason: outcome.reason };
      return { url: outcome.url, source: outcome.url === DEFAULT_CLOUD_BASE_URL ? "default" : "custom" };
    }
    function readStoredCloudBase() {
      const store = storage();
      if (store === null) return null;
      try {
        const raw = store.getItem(CLOUD_BASE_STORAGE_KEY);
        if (typeof raw !== "string") return null;
        const trimmed = raw.trim();
        return trimmed === "" ? null : trimmed;
      } catch {
        return null;
      }
    }
    function isLoopbackHost(hostname) {
      const host = hostname.trim().toLowerCase().replace(/^\[|\]$/gu, "");
      if (host === "") return false;
      if (host === "localhost" || host.endsWith(".localhost")) return true;
      if (host === "::1" || host === "0:0:0:0:0:0:0:1") return true;
      return /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/u.test(host);
    }
    function isInsecureCloudBase(url) {
      try {
        const parsed = new URL(url);
        return parsed.protocol === "http:" && !isLoopbackHost(parsed.hostname);
      } catch {
        return false;
      }
    }
    function describeCloudBase(url) {
      const outcome = normalizeCloudBaseUrl(url);
      const effective = outcome.ok ? outcome.url : "";
      if (effective === "") return { official: false, host: "", insecure: false };
      let host = "";
      try {
        host = new URL(effective).host;
      } catch {
        host = "";
      }
      return {
        official: effective === DEFAULT_CLOUD_BASE_URL,
        host,
        insecure: isInsecureCloudBase(effective)
      };
    }

    // src/plugin/cloud-i18n.ts
    var ACC = {
      nav: "navAccount",
      navHint: "navAccountHint",
      title: "accTitle",
      subtitle: "accSubtitle",
      loading: "accLoading",
      signedOutTitle: "accSignedOutTitle",
      signedOutLead: "accSignedOutLead",
      loginGithub: "accLoginGithub",
      loginEmail: "accLoginEmail",
      emailLabel: "accEmailLabel",
      emailPlaceholder: "accEmailPlaceholder",
      emailSend: "accEmailSend",
      emailSent: "accEmailSent",
      emailInvalid: "accEmailInvalid",
      emailBack: "accEmailBack",
      waitingGithub: "accWaitingGithub",
      waitingEmail: "accWaitingEmail",
      waitingOpen: "accWaitingOpen",
      waitingExpires: "accWaitingExpires",
      waitingPolling: "accWaitingPolling",
      waitingCancel: "accWaitingCancel",
      loginFailed: "accLoginFailed",
      retry: "accRetry",
      identityTitle: "accIdentityTitle",
      identityHandle: "accIdentityHandle",
      identityEmail: "accIdentityEmail",
      identityJoined: "accIdentityJoined",
      identityNoEmail: "accIdentityNoEmail",
      publicComputer: "accPublicComputer",
      publicComputerHint: "accPublicComputerHint",
      signOut: "accSignOut",
      signOutBusy: "accSignOutBusy",
      syncTitle: "accSyncTitle",
      syncLead: "accSyncLead",
      syncOffline: "accSyncOffline",
      syncCheck: "accSyncCheck",
      syncChecking: "accSyncChecking",
      syncNever: "accSyncNever",
      syncLast: "accSyncLast",
      syncAuto: "accSyncAuto",
      syncAutoHint: "accSyncAutoHint",
      syncInSync: "accSyncInSync",
      syncFirst: "accSyncFirst",
      syncSummary: "accSyncSummary",
      syncConflictTitle: "accSyncConflictTitle",
      syncConflictLead: "accSyncConflictLead",
      syncEmptyLocalTitle: "accSyncEmptyLocalTitle",
      syncEmptyLocalLead: "accSyncEmptyLocalLead",
      syncEmptyLocalCta: "accSyncEmptyLocalCta",
      syncApply: "accSyncApply",
      syncApplyCount: "accSyncApplyCount",
      syncApplyNone: "accSyncApplyNone",
      syncApplyNoneHint: "accSyncApplyNoneHint",
      syncRunning: "accSyncRunning",
      syncPartial: "accSyncPartial",
      syncDone: "accSyncDone",
      syncRestart: "accSyncRestart",
      syncUploadFailed: "accSyncUploadFailed",
      kindAdd: "accKindAdd",
      kindRemove: "accKindRemove",
      kindVersion: "accKindVersion",
      kindEnable: "accKindEnable",
      kindDisable: "accKindDisable",
      kindFavorite: "accKindFavorite",
      kindLocalOnly: "accKindLocalOnly",
      kindSame: "accKindSame",
      holdMachineLocal: "accHoldMachineLocal",
      holdAwaiting: "accHoldAwaiting",
      holdCloudDeleted: "accHoldCloudDeleted",
      holdDowngrade: "accHoldDowngrade",
      conflictTag: "accConflictTag",
      devicesTitle: "accDevicesTitle",
      devicesLead: "accDevicesLead",
      deviceCurrent: "accDeviceCurrent",
      devicePublic: "accDevicePublic",
      deviceSeen: "accDeviceSeen",
      deviceRemove: "accDeviceRemove",
      deviceRemoveBusy: "accDeviceRemoveBusy",
      devicesEmpty: "accDevicesEmpty",
      devicesFailed: "accDevicesFailed",
      shareTitle: "accShareTitle",
      shareLead: "accShareLead",
      shareCreate: "accShareCreate",
      shareCreated: "accShareCreated",
      shareRevoke: "accShareRevoke",
      shareCopy: "accShareCopy",
      shareCopied: "accShareCopied",
      shareInstall: "accShareInstall",
      shareInstallCopied: "accShareInstallCopied",
      shareOff: "accShareOff",
      shareWarning: "accShareWarning",
      dataTitle: "accDataTitle",
      dataLead: "accDataLead",
      exportData: "accExportData",
      exportBusy: "accExportBusy",
      exportDone: "accExportDone",
      deleteAccount: "accDeleteAccount",
      deleteTitle: "accDeleteTitle",
      deleteLead: "accDeleteLead",
      deleteConfirmLabel: "accDeleteConfirmLabel",
      deleteConfirmWord: "accDeleteConfirmWord",
      deleteCancel: "accDeleteCancel",
      deleteBusy: "accDeleteBusy",
      removeDeviceTitle: "accRemoveDeviceTitle",
      removeDeviceLead: "accRemoveDeviceLead",
      removeDeviceConfirm: "accRemoveDeviceConfirm",
      shareCreatedTitle: "accShareCreatedTitle",
      shareCreatedLead: "accShareCreatedLead",
      deviceLimitTitle: "accDeviceLimitTitle",
      deviceLimitLead: "accDeviceLimitLead",
      deviceLimitManage: "accDeviceLimitManage",
      dialogCancel: "accDialogCancel",
      closeDialog: "accDialogClose",
      errorNetwork: "accErrorNetwork",
      errorUnauthorized: "accErrorUnauthorized",
      errorRateLimited: "accErrorRateLimited",
      errorGeneric: "accErrorGeneric",
      account: "accAccount",
      sideLocal: "accSideLocal",
      sideCloud: "accSideCloud",
      viewDiff: "accViewDiff",
      hideDiff: "accHideDiff",
      selectAll: "accSelectAll",
      selectNone: "accSelectNone",
      selectDefault: "accSelectDefault",
      rows: "accRows",
      noRows: "accNoRows",
      restoreTitle: "accRestoreTitle",
      restoreLead: "accRestoreLead",
      trimmed: "accTrimmed",
      refreshDevices: "accRefreshDevices",
      autoOn: "accAutoOn",
      autoOff: "accAutoOff",
      shareOpen: "accShareOpen",
      installEmpty: "accShareInstallEmpty",
      shareBusy: "accShareBusy",
      dshHome: "accDshHome",
      // the cloud service address card
      baseTitle: "accBaseTitle",
      baseLead: "accBaseLead",
      baseOfficial: "accBaseOfficial",
      baseCustom: "accBaseCustom",
      baseInsecure: "accBaseInsecure",
      baseInvalidStored: "accBaseInvalidStored",
      baseMismatch: "accBaseMismatch",
      baseHint: "accBaseHint",
      // the multi-link share list (r5): one row card per frozen snapshot, plus the five
      // decisions it can ask for. Names are deliberately section-prefixed so they cannot
      // collide with the single-link keys above while both remain in the map.
      listTitle: "shareListTitle",
      listLead: "shareListLead",
      newLink: "shareCreate",
      listEmpty: "shareListEmpty",
      limit: "shareLimit",
      rowFallback: "shareRowFallback",
      rowCount: "shareRowCount",
      frozenAt: "shareFrozenAt",
      revision: "shareRevision",
      browse: "shareBrowse",
      installCount: "shareInstallCount",
      noViews: "shareNoViews",
      stateOpen: "shareOpen",
      stateClosed: "shareClosed",
      reopenHint: "shareReopenHint",
      copyLink: "shareCopyLink",
      update: "shareUpdate",
      expand: "shareExpand",
      collapse: "shareCollapse",
      rename: "shareRename",
      saveAs: "shareSaveAs",
      closeAction: "shareCloseAction",
      reopen: "shareReopen",
      remove: "shareDelete",
      updateTitle: "shareUpdateTitle",
      updateBody: "shareUpdateBody",
      closeTitle: "shareCloseTitle",
      closeBody: "shareCloseBody",
      removeTitle: "shareDeleteTitle",
      removeBody: "shareDeleteBody",
      selectTitle: "shareSelectTitle",
      selectName: "shareSelectName",
      selectNameHint: "shareSelectNameHint",
      selectManifesto: "shareSelectManifesto",
      selectManifestoHint: "shareSelectManifestoHint",
      manifestoTooLong: "shareManifestoTooLong",
      openLink: "accShareOpen",
      pickAll: "shareSelectAll",
      pickNone: "shareSelectNone",
      selectedCount: "shareSelected",
      selectEmpty: "shareSelectEmpty",
      selectMin: "shareSelectMin",
      nameTooLong: "shareNameTooLong",
      menu: "shareMenu",
      copyCommand: "shareCopyCommand",
      copiedFlash: "shareCopied",
      // the signed-out plate: state pill, the ink panel's pitch, and the two methods
      statusIn: "accStatusIn",
      statusOut: "accStatusOut",
      heroLine1: "accHeroLine1",
      heroLine2: "accHeroLine2",
      heroLine2Em: "accHeroLine2Em",
      heroPunct: "accHeroPunct",
      heroLead: "accHeroLead",
      featSync: "accFeatSync",
      featSyncDesc: "accFeatSyncDesc",
      featRestore: "accFeatRestore",
      featRestoreDesc: "accFeatRestoreDesc",
      featDevices: "accFeatDevices",
      featDevicesDesc: "accFeatDevicesDesc",
      authEyebrow: "accAuthEyebrow",
      authSecure: "accAuthSecure",
      methodGithub: "accMethodGithub",
      methodEmail: "accMethodEmail",
      githubLead: "accGithubLead",
      githubNote: "accGithubNote",
      emailNote: "accEmailNote",
      // the address strip and the sync plate's own words
      connectLabel: "accConnectLabel",
      syncAutoShort: "accSyncAutoShort",
      syncPendingTitle: "accSyncPendingTitle",
      noDiffYet: "accNoDiffYet",
      statSame: "accStatSame",
      statAdd: "accStatAdd",
      statUpdate: "accStatUpdate",
      statRemove: "accStatRemove",
      statDisable: "accStatDisable",
      statFavorite: "accStatFavorite",
      itemsGone: "shareItemsGone",
      loadingList: "shareLoadingList"
    };
    var SET = {
      cloudBaseTitle: "setCloudBaseTitle",
      cloudBaseDesc: "setCloudBaseDesc",
      cloudBasePlaceholder: "setCloudBasePlaceholder",
      cloudBaseDefaultHint: "setCloudBaseDefaultHint",
      cloudBaseReset: "setCloudBaseReset",
      cloudBaseEffective: "setCloudBaseEffective",
      cloudBaseInsecure: "setCloudBaseInsecure",
      cloudBaseSaved: "setCloudBaseSaved",
      reasonWhitespace: "setCloudBaseReasonWhitespace",
      reasonRelative: "setCloudBaseReasonRelative",
      reasonUnparsable: "setCloudBaseReasonUnparsable",
      reasonNotHttp: "setCloudBaseReasonNotHttp",
      reasonCredentials: "setCloudBaseReasonCredentials",
      reasonQuery: "setCloudBaseReasonQuery"
    };
    var REASON_KEY = {
      whitespace: SET.reasonWhitespace,
      relative: SET.reasonRelative,
      unparsable: SET.reasonUnparsable,
      "not-http": SET.reasonNotHttp,
      credentials: SET.reasonCredentials,
      query: SET.reasonQuery,
      hash: SET.reasonQuery
    };

    // src/plugin/account-data.ts
    var import_react13 = require("react");

    // src/api/cloud-types.ts
    var MAX_SHARE_LINKS = 10;
    var MAX_SHARE_LABEL = 40;
    var MAX_SHARE_DESCRIPTION = 200;
    var MAX_SHARE_MANIFESTO = 48;
    var MAX_SHARE_HOOK = 18;
    var MAX_SHARE_REASON = 80;
    var TOMBSTONE_DAYS = 30;
    var MAX_MANIFEST_ITEMS = 500;
    var MAX_MANIFEST_BYTES = 512 * 1024;
    var SYNC_LIMITS = {
      items: MAX_MANIFEST_ITEMS,
      bytes: MAX_MANIFEST_BYTES,
      tombstoneDays: TOMBSTONE_DAYS
    };
    var ORIGINS = ["registry", "git", "remote-tarball", "local"];
    var LOCAL_PROTOCOL = /^(?:link|file|workspace):/i;
    var LOCAL_PATH = /^(?:\.{1,2}(?:[\\/]|$)|~[\\/]|[\\/]|\\\\|[a-z]:[\\/])/i;
    var ANY_PROTOCOL = /^[a-z][a-z0-9+.-]*:/i;
    var ARCHIVE = /\.(?:tgz|tar\.gz|tar|zip)(?:$|[?#])/i;
    var GIT_SPEC = /^(?:git(?:\+[a-z]+)?:|github:|git@)/i;
    var GIT_URL = /^https?:\/\/[^\s]+\.git(?:$|[?#])/i;
    function isLocalSpec(spec) {
      const value = typeof spec === "string" ? spec.trim() : "";
      if (value === "") return false;
      if (LOCAL_PROTOCOL.test(value)) return true;
      if (LOCAL_PATH.test(value)) return true;
      if (ANY_PROTOCOL.test(value)) return false;
      return ARCHIVE.test(value);
    }
    function entryKey(name) {
      return typeof name === "string" ? name.trim().toLowerCase() : "";
    }
    function etagOf(revision) {
      const value = typeof revision === "number" ? revision : Number(revision);
      const safe = Number.isFinite(value) && value > 0 ? Math.trunc(value) : 0;
      return `"m${safe}"`;
    }
    function isStrongEtag(etag) {
      return typeof etag === "string" && /^"[^"]*"$/.test(etag);
    }
    function timestampOf(value, fallback) {
      if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Date.parse(value))) {
        return new Date(value).toISOString();
      }
      return fallback;
    }
    function originOf(claimed, spec) {
      if (typeof claimed === "string" && ORIGINS.includes(claimed)) {
        return claimed;
      }
      if (isLocalSpec(spec)) return "local";
      if (GIT_SPEC.test(spec) || GIT_URL.test(spec)) return "git";
      if (ARCHIVE.test(spec)) return "remote-tarball";
      return "registry";
    }
    function normalizeEntry(input, now = (/* @__PURE__ */ new Date()).toISOString()) {
      if (input === null || typeof input !== "object") return null;
      const raw = input;
      if (typeof raw.name !== "string") return null;
      const name = raw.name.trim();
      if (name === "") return null;
      const spec = typeof raw.spec === "string" ? raw.spec.trim() : "";
      const origin = originOf(raw.origin, spec);
      return {
        name,
        version: typeof raw.version === "string" ? raw.version.trim() : "",
        spec,
        enabled: raw.enabled === true,
        favorite: raw.favorite === true,
        origin,
        updatedAt: timestampOf(raw.updatedAt, now),
        deleted: raw.deleted === true
      };
    }
    function isSyncableEntry(entry) {
      return entry.origin !== "local" && !isLocalSpec(entry.spec);
    }
    function normalizeItems(input, now = (/* @__PURE__ */ new Date()).toISOString()) {
      if (!Array.isArray(input)) return [];
      const seen = /* @__PURE__ */ new Set();
      const items = [];
      for (const candidate of input) {
        const entry = normalizeEntry(candidate, now);
        if (entry === null) continue;
        const key = entryKey(entry.name);
        if (key === "" || seen.has(key)) continue;
        seen.add(key);
        items.push(entry);
      }
      return items;
    }
    function normalizeManifest(input, now = (/* @__PURE__ */ new Date()).toISOString()) {
      if (input === null || typeof input !== "object") return null;
      const raw = input;
      const revision = typeof raw.revision === "number" ? raw.revision : Number(raw.revision);
      return {
        etag: isStrongEtag(raw.etag) ? raw.etag : etagOf(Number.isFinite(revision) ? revision : 0),
        revision: Number.isFinite(revision) && revision > 0 ? Math.trunc(revision) : 0,
        items: normalizeItems(raw.items, now),
        updatedAt: timestampOf(raw.updatedAt, now)
      };
    }
    function textOf(value) {
      return typeof value === "string" ? value.trim() : "";
    }
    function countOf(value) {
      const number = typeof value === "number" ? value : Number(value);
      return Number.isFinite(number) && number > 0 ? Math.trunc(number) : 0;
    }
    function shareManifestoLength(value) {
      return Array.from(typeof value === "string" ? value : "").length;
    }
    function normalizeShareManifesto(value) {
      if (typeof value !== "string") return null;
      const manifesto = value.replace(/\r\n?/g, "\n").trim();
      if (manifesto === "") return null;
      const capped = Array.from(manifesto).slice(0, MAX_SHARE_MANIFESTO).join("").trim();
      return capped === "" ? null : capped;
    }
    function normalizeShareLabel(value) {
      const label = textOf(value);
      return label === "" ? null : label;
    }
    function normalizeShareRow(input, now = (/* @__PURE__ */ new Date()).toISOString()) {
      if (input === null || typeof input !== "object") return null;
      const raw = input;
      const id = textOf(raw.id);
      const code = textOf(raw.code);
      if (id === "" || code === "") return null;
      const enabled = raw.enabled === true;
      const createdAt = timestampOf(raw.createdAt, now);
      return {
        id,
        code,
        url: enabled ? textOf(raw.url) || null : null,
        label: normalizeShareLabel(raw.label),
        manifesto: normalizeShareManifesto(raw.manifesto),
        enabled,
        revision: countOf(raw.revision),
        itemCount: countOf(raw.itemCount),
        manifestCount: countOf(raw.manifestCount),
        frozenAt: timestampOf(raw.frozenAt, createdAt),
        dshVersion: textOf(raw.dshVersion) || null,
        createdAt,
        updatedAt: timestampOf(raw.updatedAt, createdAt),
        views: countOf(raw.views),
        installs: countOf(raw.installs)
      };
    }
    function normalizeShareList(input, now = (/* @__PURE__ */ new Date()).toISOString()) {
      if (input === null || typeof input !== "object") return null;
      const raw = input;
      const shares = Array.isArray(raw.shares) ? raw.shares : [];
      const rows = [];
      for (const candidate of shares) {
        const row = normalizeShareRow(candidate, now);
        if (row !== null) rows.push(row);
      }
      const newest = rows.find((row) => row.enabled) ?? null;
      const enabled = typeof raw.enabled === "boolean" ? raw.enabled : newest !== null;
      const url = textOf(raw.url) || (enabled ? newest?.url ?? null : null);
      return { shares: rows, enabled, url };
    }
    function shareMetaOf(raw) {
      const meta = {};
      const description = textOf(raw.description);
      if (description !== "") {
        meta.description = Array.from(description).slice(0, MAX_SHARE_DESCRIPTION).join("");
      }
      const stars = countOf(raw.stars);
      if (stars > 0) meta.stars = stars;
      const downloads = countOf(raw.downloads);
      if (downloads > 0) meta.downloads = downloads;
      if (typeof raw.domain === "string") {
        const domain = raw.domain.trim().toLowerCase();
        if (/^[a-z][a-z0-9-]{0,31}$/.test(domain)) meta.domain = domain;
      }
      if (typeof raw.hook === "string") {
        const hook = Array.from(raw.hook.trim()).slice(0, MAX_SHARE_HOOK).join("");
        if (hook !== "") meta.hook = hook;
      }
      if (typeof raw.reason === "string") {
        const reason = Array.from(raw.reason.trim()).slice(0, MAX_SHARE_REASON).join("");
        if (reason !== "") meta.reason = reason;
      }
      if (meta.hook !== void 0 || meta.reason !== void 0) {
        const source = typeof raw.copySource === "string" ? raw.copySource.trim() : "";
        if (source === "template" || source === "ai" || source === "manual") meta.copySource = source;
      }
      return meta;
    }
    function normalizeShareResolution(input, now = (/* @__PURE__ */ new Date()).toISOString()) {
      if (input === null || typeof input !== "object") return null;
      const raw = input;
      const code = textOf(raw.code);
      if (code === "") return null;
      const items = [];
      if (Array.isArray(raw.items)) {
        for (const candidate of raw.items) {
          if (candidate === null || typeof candidate !== "object") continue;
          const item = candidate;
          const name = textOf(item.name);
          if (name === "") continue;
          items.push({ name, version: textOf(item.version), enabled: item.enabled === true, ...shareMetaOf(item) });
        }
      }
      return {
        code,
        handle: textOf(raw.handle),
        label: normalizeShareLabel(raw.label),
        manifesto: normalizeShareManifesto(raw.manifesto),
        frozenAt: timestampOf(raw.frozenAt, now),
        dshVersion: textOf(raw.dshVersion) || null,
        revision: countOf(raw.revision),
        itemCount: Math.max(countOf(raw.itemCount), items.length),
        manifestCount: countOf(raw.manifestCount),
        views: countOf(raw.views),
        items
      };
    }

    // src/api/local-account.ts
    var HostCallError = class extends Error {
      code;
      status;
      constructor(message, code, status) {
        super(message);
        this.name = "HostCallError";
        this.code = code;
        this.status = status;
      }
    };
    async function call(route, init = {}) {
      const response = await fetch(apiUrl(`/account${route}`), {
        ...init,
        headers: { accept: "application/json", ...init.body === void 0 ? {} : { "content-type": "application/json" }, ...init.headers ?? {} },
        cache: "no-store"
      });
      if (response.status === 204) return void 0;
      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }
      const body = payload;
      if (!response.ok || body === null || body.ok !== true) {
        const reason = body !== null && typeof body.error === "string" ? body.error : `host call ${route} failed with ${response.status}`;
        const code = body !== null && typeof body.code === "string" ? body.code : "host-call-failed";
        throw new HostCallError(reason, code, response.status);
      }
      return body.data;
    }
    function readHostSession() {
      return call("/session");
    }
    function writeHostSession(session) {
      return call("/session", { method: "PUT", body: JSON.stringify(session) }).then(() => void 0);
    }
    function clearHostSession() {
      return call("/session", { method: "DELETE" }).then(() => void 0);
    }
    async function refreshHostSession(baseUrl) {
      try {
        const data = await call("/refresh", {
          method: "POST",
          ...baseUrl === void 0 || baseUrl === "" ? {} : { body: JSON.stringify({ baseUrl }) }
        });
        if (data === void 0 || typeof data.accessToken !== "string" || data.accessToken === "") return null;
        return { accessToken: data.accessToken, accessExpiresAt: data.accessExpiresAt ?? null };
      } catch {
        return null;
      }
    }
    function readInventory() {
      return call("/inventory");
    }
    async function readHostBase() {
      const data = await call("/base");
      return data?.base ?? null;
    }
    function writeHostBase(base) {
      return call("/base", { method: "PUT", body: JSON.stringify(base) }).then(() => void 0);
    }
    async function readHostSettings() {
      const data = await call("/settings");
      return { auto: data?.auto === true };
    }
    function writeHostSettings(settings) {
      return call("/settings", { method: "PUT", body: JSON.stringify(settings) }).then(() => void 0);
    }

    // src/api/cloud.ts
    var CLOUD_BASE_URL = "https://www.dsh.so/api/v1";
    var CloudError = class extends Error {
      code;
      status;
      /** The parsed error body, when the server sent one — 409 carries the latest manifest. */
      body;
      /** Seconds the server asked us to wait, from Retry-After, when it sent one. */
      retryAfter;
      constructor(code, message, status = 0, body = null, retryAfter = null) {
        super(message);
        this.name = "CloudError";
        this.code = code;
        this.status = status;
        this.body = body;
        this.retryAfter = retryAfter;
      }
      /** Whether a retry could reasonably succeed later. */
      get retryable() {
        return this.status === 0 || this.status === 429 || this.status >= 500;
      }
    };
    function errorOf(payload, status) {
      const body = payload;
      const error = body !== null && typeof body === "object" ? body.error : null;
      if (error !== null && typeof error === "object" && typeof error.code === "string") {
        return { code: error.code, message: typeof error.message === "string" ? error.message : "request failed" };
      }
      return { code: status === 0 ? "network" : "internal_error", message: `request failed with ${status}` };
    }
    var CloudClient = class {
      baseUrlValue;
      fetchImpl;
      onToken;
      now;
      refresh;
      accessToken = null;
      accessExpiresAt = null;
      refreshing = null;
      constructor(options = {}) {
        this.baseUrlValue = (options.baseUrl ?? CLOUD_BASE_URL).trim().replace(/\/+$/, "");
        if (this.baseUrlValue === "") this.baseUrlValue = CLOUD_BASE_URL;
        this.fetchImpl = options.fetchImpl ?? ((input, init) => fetch(input, init));
        this.onToken = options.onToken ?? (() => {
        });
        this.now = options.now ?? (() => Date.now());
        this.refresh = options.refresh ?? refreshHostSession;
      }
      /**
       * Install a token the Host returned.
       *
       * @param token - the access token, or null to forget it.
       * @param expiresAt - its expiry, for the "about to expire" hint.
       * @returns nothing.
       */
      setToken(token, expiresAt = null) {
        this.accessToken = token;
        this.accessExpiresAt = expiresAt;
        this.onToken(token, expiresAt);
      }
      /** @returns the token expiry the store should display, or null. */
      get expiresAt() {
        return this.accessExpiresAt;
      }
      /** @returns whether a token is loaded. */
      get signedIn() {
        return this.accessToken !== null;
      }
      /** @returns the prefix every request is sent to. */
      get baseUrl() {
        return this.baseUrlValue;
      }
      /**
       * Point every later request at another prefix.
       *
       * The settings sheet has already validated the value; an invalid one is refused here
       * rather than falling back to production, because a silent redirect would send this
       * session's traffic to the wrong environment. Clearing the token is part of the
       * switch: the old token was minted by the old environment and must not travel.
       *
       * @param url - the new prefix.
       * @returns whether the effective prefix changed.
       */
      setBaseUrl(url) {
        const outcome = normalizeCloudBaseUrl(url);
        if (!outcome.ok || outcome.url === this.baseUrlValue) return false;
        this.baseUrlValue = outcome.url;
        this.setToken(null, null);
        return true;
      }
      /**
       * Whether the access token is within a minute of expiry.
       *
       * Access tokens live one hour, so a panel left open across the boundary would otherwise
       * spend a round trip on a 401 before every call. Refreshing first keeps that invisible.
       *
       * @returns true when a renewal is worth attempting now.
       */
      stale() {
        if (this.accessToken === null || this.accessExpiresAt === null) return false;
        const at = Date.parse(this.accessExpiresAt);
        if (Number.isNaN(at)) return false;
        return at - this.now() < 6e4;
      }
      /**
       * One request, with Bearer, JSON, and a single silent refresh on 401.
       *
       * @param path - path below the API base, e.g. `/me`.
       * @param init - fetch options; `json` is serialized here.
       * @param retried - internal, prevents a refresh loop.
       * @returns the raw response.
       */
      async request(path, init = {}) {
        if (init.retried !== true && init.bearer === void 0 && this.stale()) await this.renew();
        const headers = { accept: "application/json" };
        if (init.json !== void 0) headers["content-type"] = "application/json";
        const bearer = init.bearer !== void 0 ? init.bearer : this.accessToken;
        if (bearer !== null && bearer !== void 0) headers.authorization = `Bearer ${bearer}`;
        if (init.ifMatch !== void 0) headers["if-match"] = init.ifMatch;
        let response;
        try {
          response = await this.fetchImpl(`${this.baseUrl}${path}`, {
            method: init.method ?? "GET",
            headers,
            body: init.json === void 0 ? void 0 : JSON.stringify(init.json),
            credentials: "omit",
            cache: "no-store"
          });
        } catch (error) {
          throw new CloudError("network", error instanceof Error ? error.message : "network unavailable");
        }
        if (response.status === 401 && init.retried !== true && init.bearer === void 0) {
          const renewed = await this.renew();
          if (renewed !== null) {
            return this.request(path, { ...init, retried: true });
          }
        }
        return response;
      }
      /**
       * Refresh once, sharing the in-flight promise between concurrent callers.
       *
       * @returns the new access token, or null when the session is gone.
       */
      async renew() {
        if (this.refreshing !== null) return this.refreshing;
        this.refreshing = (async () => {
          try {
            const next = await this.refresh(this.baseUrl);
            if (next === null) {
              this.setToken(null, null);
              return null;
            }
            this.setToken(next.accessToken, next.accessExpiresAt);
            return next;
          } catch {
            this.setToken(null, null);
            return null;
          } finally {
            this.refreshing = null;
          }
        })();
        return this.refreshing;
      }
      /**
       * Parse a response into data, or throw the failure.
       *
       * @param response - the fetch response.
       * @returns the parsed body.
       */
      async unwrap(response) {
        if (response.status === 204) return void 0;
        let payload = null;
        const text = await response.text();
        if (text !== "") {
          try {
            payload = JSON.parse(text);
          } catch {
            payload = null;
          }
        }
        if (!response.ok) {
          const failure = errorOf(payload, response.status);
          const header = response.headers.get("retry-after");
          const seconds = header === null ? Number.NaN : Number(header);
          const retryAfter = Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds) : null;
          throw new CloudError(failure.code, failure.message, response.status, payload, retryAfter);
        }
        return payload;
      }
      /**
       * Start the GitHub login.
       *
       * @param device - the device label and whether it is a public computer.
       * @returns the attempt and where to send the browser.
       */
      async startGithubLogin(device) {
        const response = await this.request("/auth/github/start", { method: "POST", json: { device } });
        return this.unwrap(response);
      }
      /**
       * Start an email (magic link) login.
       *
       * @param email - the address to send the link to.
       * @param device - the device label and whether it is a public computer.
       * @returns the attempt.
       */
      async startEmailLogin(email, device) {
        const response = await this.request("/auth/email/start", { method: "POST", json: { email, device } });
        return this.unwrap(response);
      }
      /**
       * Ask whether a login attempt has been approved yet.
       *
       * @param attemptId - the attempt.
       * @param attemptSecret - its one-time bearer.
       * @returns the attempt status, with tokens the first time it is ready.
       */
      async pollAttempt(attemptId, attemptSecret) {
        const response = await this.request(`/auth/attempt/${encodeURIComponent(attemptId)}`, { bearer: attemptSecret });
        return this.unwrap(response);
      }
      /**
       * Confirm a magic link from the panel (not from the mail client).
       *
       * @param token - the `t` query value.
       * @returns the attempt id that is now ready.
       */
      async confirmEmail(token) {
        const response = await this.request("/auth/confirm", { method: "POST", json: { t: token } });
        return this.unwrap(response);
      }
      /**
       * Revoke this device's refresh token.
       *
       * @returns nothing.
       */
      async logout() {
        const response = await this.request("/auth/logout", { method: "POST" });
        await this.unwrap(response);
        this.setToken(null, null);
      }
      /** @returns the signed-in account. */
      async getMe() {
        return this.unwrap(await this.request("/me"));
      }
      /** @returns every device on the account. */
      async listDevices() {
        const body = await this.unwrap(await this.request("/devices"));
        return Array.isArray(body?.devices) ? body.devices : [];
      }
      /**
       * Revoke one device.
       *
       * @param id - the device id.
       * @returns nothing.
       */
      async removeDevice(id) {
        await this.unwrap(await this.request(`/devices/${encodeURIComponent(id)}`, { method: "DELETE" }));
      }
      /** @returns the cloud manifest, ETag included in the body. */
      async getManifest() {
        const body = await this.unwrap(await this.request("/manifests"));
        const manifest = normalizeManifest(body);
        if (manifest === null) throw new CloudError("internal_error", "the server sent no manifest", 0);
        return manifest;
      }
      /**
       * Replace the cloud manifest.
       *
       * @param items - the entries to store.
       * @param deviceId - the device making the change.
       * @param ifMatch - the etag this write expects; `"*"` is never used (the server 412s it).
       * @returns the new revision.
       */
      async putManifest(items, deviceId, ifMatch) {
        const response = await this.request("/manifests", { method: "PUT", json: { items, deviceId }, ifMatch });
        return this.unwrap(response);
      }
      /**
       * Every share link this account keeps, newest first.
       *
       * The response also carries the legacy single-link `enabled`/`url` pair, normalized
       * here, so the account store can show one list and one switch from one round trip.
       *
       * @returns the list and the legacy pair.
       */
      async listShares() {
        const list = normalizeShareList(await this.unwrap(await this.request("/shares")));
        if (list === null) throw new CloudError("internal_error", "the server sent no share list", 0);
        return list;
      }
      /**
       * Freeze a new share link.
       *
       * The server reads the account's manifest for an omitted `items`, validates every
       * requested name, and answers 409 `conflict` once ten active links exist — all of which
       * surfaces here as a `CloudError`, not as a thrown string.
       *
       * @param input - which items to freeze, an optional label, and the panel version.
       * @returns the created row, including its short code and public URL.
       */
      async createShare(input = {}) {
        const json = {};
        if (input.items !== void 0) json.items = input.items;
        if (input.label !== void 0) json.label = input.label;
        if (input.manifesto !== void 0) json.manifesto = input.manifesto;
        if (input.dshVersion !== void 0) json.dshVersion = input.dshVersion;
        if (input.meta !== void 0 && Object.keys(input.meta).length > 0) json.meta = input.meta;
        const body = await this.unwrap(await this.request("/shares", { method: "POST", json }));
        const row = normalizeShareRow(body);
        if (row === null) throw new CloudError("internal_error", "the server sent no share", 0);
        return row;
      }
      /**
       * Change one link in place.
       *
       * `{ items }` re-freezes and bumps `revision`; `{ label }` only renames and leaves every
       * identity field alone; `{ enabled: true }` on a closed link mints a new code.
       *
       * @param id - the row id.
       * @param patch - at least one field; an empty patch is a server 400.
       * @returns the updated row.
       */
      async updateShare(id, patch) {
        const body = await this.unwrap(
          await this.request(`/shares/${encodeURIComponent(id)}`, { method: "PATCH", json: patch })
        );
        const row = normalizeShareRow(body);
        if (row === null) throw new CloudError("internal_error", "the server sent no share", 0);
        return row;
      }
      /**
       * Remove one link (a soft delete: the row and its counters survive).
       *
       * @param id - the row id; a missing or foreign one is the same 404.
       * @returns nothing.
       */
      async deleteShare(id) {
        await this.unwrap(await this.request(`/shares/${encodeURIComponent(id)}`, { method: "DELETE" }));
      }
      /**
       * Resolve a short code into its frozen snapshot. No account is involved.
       *
       * The request carries no Bearer on purpose: the endpoint is public, and sending this
       * session's token would put a credential in a request that does not need one.
       *
       * @param code - the short code, any case or spacing (the server normalizes it).
       * @returns the snapshot the share page renders.
       */
      async resolveShare(code) {
        const key = typeof code === "string" ? code.trim() : "";
        if (key === "") throw new CloudError("validation", "a share code is required", 400);
        const body = await this.unwrap(
          await this.request(`/shares/resolve?code=${encodeURIComponent(key)}`, { bearer: null })
        );
        const resolution = normalizeShareResolution(body);
        if (resolution === null) throw new CloudError("internal_error", "the server sent no snapshot", 0);
        const rawId = body?.id;
        return { ...resolution, id: typeof rawId === "string" && rawId.trim() !== "" ? rawId.trim() : null };
      }
      /**
       * Report that a link was installed from, so the sharer's counter moves.
       *
       * @param id - the row id, as `resolveShare` reports it; an empty one never reaches
       *   the network (a request to `/shares//installs` could only 404).
       * @param count - how many plugins were installed, clamped to the server's 1..500.
       * @returns nothing.
       */
      async reportShareInstall(id, count = 1) {
        const key = typeof id === "string" ? id.trim() : "";
        if (key === "") throw new CloudError("validation", "a share id is required", 400);
        const safe = Number.isFinite(count) ? Math.min(500, Math.max(1, Math.trunc(count))) : 1;
        await this.unwrap(
          await this.request(`/shares/${encodeURIComponent(key)}/installs`, { method: "POST", json: { count: safe } })
        );
      }
      /**
       * The legacy single-link view, still read by the pre-multi-link account page.
       *
       * @returns whether any link is on, and the newest URL.
       * @deprecated use {@link listShares}; kept only until the account store moves its
       *   consumers over, then deleted.
       */
      async getShare() {
        const list = await this.listShares();
        return { enabled: list.enabled, url: list.url };
      }
      /**
       * Turn every enabled link off, for the pre-multi-link "关闭分享" button.
       *
       * @returns nothing.
       * @deprecated the multi-link panel closes one link at a time via {@link updateShare};
       *   this exists so the old button cannot sit broken in front of a user mid-rollout.
       */
      async revokeShare() {
        const list = await this.listShares();
        for (const row of list.shares) {
          if (row.enabled) await this.updateShare(row.id, { enabled: false });
        }
      }
      /** @returns the export bundle (five blocks, no secrets). */
      async exportAccount() {
        return this.unwrap(await this.request("/account/export"));
      }
      /** Delete the account and everything in it. */
      async deleteAccount() {
        await this.unwrap(await this.request("/account", { method: "DELETE", json: { confirm: "DELETE" } }));
        this.setToken(null, null);
      }
    };
    var cloud = new CloudClient({ baseUrl: resolveCloudBaseUrl(readStoredCloudBase()).url });

    // src/plugin/sync-diff.ts
    var KIND_ORDER = {
      remove: 0,
      add: 1,
      version: 2,
      enable: 3,
      disable: 4,
      favorite: 5,
      "local-only": 6,
      same: 7
    };
    function compareVersions2(left, right) {
      const parse = (value) => {
        const core = String(value).trim().replace(/^v/i, "").split(/[-+]/)[0] ?? "";
        const parts = core.split(".").map((part) => Number.parseInt(part, 10));
        return parts.every((part) => Number.isFinite(part)) ? parts : [];
      };
      const a = parse(left);
      const b = parse(right);
      if (a.length === 0 || b.length === 0) return 0;
      const length = Math.max(a.length, b.length);
      for (let index = 0; index < length; index += 1) {
        const diff = (a[index] ?? 0) - (b[index] ?? 0);
        if (diff !== 0) return diff > 0 ? 1 : -1;
      }
      return 0;
    }
    function indexByKey(items) {
      const map = /* @__PURE__ */ new Map();
      for (const item of items) {
        const key = entryKey(item.name);
        if (key !== "") map.set(key, item);
      }
      return map;
    }
    function rowId(key, kind) {
      return `${key}:${kind}`;
    }
    function push(rows, selected, row) {
      const id = rowId(entryKey(row.name), row.kind);
      const ticked = row.actionable && !row.conflict && row.hold !== "machine-local" && row.hold !== "awaiting-upload" && row.hold !== "cloud-deleted";
      rows.push({ ...row, id, selected: ticked });
      if (ticked) selected.add(id);
    }
    function diffManifests(base, local, remote) {
      const baseMap = indexByKey(base ?? []);
      const localMap = indexByKey(local);
      const remoteMap = indexByKey(remote);
      const rows = [];
      const selected = /* @__PURE__ */ new Set();
      const hasBase = base !== null;
      const emptyLocal = localMap.size === 0;
      const maybeConflict = () => !hasBase && !emptyLocal;
      for (const [key, cloud2] of remoteMap) {
        const mine = localMap.get(key);
        const agreed = baseMap.get(key);
        if (cloud2.deleted) {
          if (mine === void 0) continue;
          if (!isSyncableEntry(mine)) {
            push(rows, selected, {
              name: mine.name,
              kind: "local-only",
              local: mine,
              remote: cloud2,
              actionable: false,
              hold: "machine-local",
              conflict: false
            });
            continue;
          }
          push(rows, selected, {
            name: mine.name,
            kind: "remove",
            local: mine,
            remote: cloud2,
            base: agreed,
            actionable: true,
            conflict: maybeConflict()
          });
          continue;
        }
        if (mine === void 0) {
          if (!isSyncableEntry(cloud2)) continue;
          push(rows, selected, {
            name: cloud2.name,
            kind: "add",
            remote: cloud2,
            base: agreed,
            actionable: true,
            conflict: maybeConflict()
          });
          continue;
        }
        if (!isSyncableEntry(mine)) {
          push(rows, selected, {
            name: mine.name,
            kind: "local-only",
            local: mine,
            remote: cloud2,
            actionable: false,
            hold: "machine-local",
            conflict: false
          });
          continue;
        }
        const conflict = maybeConflict();
        const versionDiffers = mine.version !== "" && cloud2.version !== "" && mine.version !== cloud2.version;
        if (versionDiffers) {
          const order = compareVersions2(cloud2.version, mine.version);
          push(rows, selected, {
            name: mine.name,
            kind: "version",
            local: mine,
            remote: cloud2,
            base: agreed,
            actionable: true,
            // A downgrade is still offered, but labelled so nobody does it by accident.
            hold: order < 0 ? "downgrade" : void 0,
            conflict
          });
        }
        if (mine.enabled !== cloud2.enabled) {
          push(rows, selected, {
            name: mine.name,
            kind: cloud2.enabled ? "enable" : "disable",
            local: mine,
            remote: cloud2,
            base: agreed,
            actionable: true,
            conflict
          });
        }
        if (mine.favorite !== cloud2.favorite) {
          push(rows, selected, {
            name: mine.name,
            kind: "favorite",
            local: mine,
            remote: cloud2,
            base: agreed,
            actionable: true,
            conflict
          });
        }
        if (!versionDiffers && mine.enabled === cloud2.enabled && mine.favorite === cloud2.favorite) {
          push(rows, selected, {
            name: mine.name,
            kind: "same",
            local: mine,
            remote: cloud2,
            base: agreed,
            actionable: false,
            conflict: false
          });
        }
      }
      for (const [key, mine] of localMap) {
        if (remoteMap.has(key)) continue;
        if (!isSyncableEntry(mine) || isLocalSpec(mine.spec)) {
          push(rows, selected, {
            name: mine.name,
            kind: "local-only",
            local: mine,
            actionable: false,
            hold: "machine-local",
            conflict: false
          });
          continue;
        }
        if (baseMap.has(key)) {
          push(rows, selected, {
            name: mine.name,
            kind: "remove",
            local: mine,
            base: baseMap.get(key),
            actionable: true,
            hold: "cloud-deleted",
            conflict: false
          });
          continue;
        }
        push(rows, selected, {
          name: mine.name,
          kind: "local-only",
          local: mine,
          actionable: false,
          hold: "awaiting-upload",
          conflict: false
        });
      }
      rows.sort((left, right) => {
        const byKind = KIND_ORDER[left.kind] - KIND_ORDER[right.kind];
        return byKind !== 0 ? byKind : left.name.localeCompare(right.name);
      });
      const summary = {
        add: 0,
        remove: 0,
        version: 0,
        enable: 0,
        disable: 0,
        favorite: 0,
        localOnly: 0,
        same: 0,
        downgrade: 0,
        conflicts: 0
      };
      for (const row of rows) {
        if (row.kind === "add") summary.add += 1;
        else if (row.kind === "remove") summary.remove += 1;
        else if (row.kind === "version") summary.version += 1;
        else if (row.kind === "enable") summary.enable += 1;
        else if (row.kind === "disable") summary.disable += 1;
        else if (row.kind === "favorite") summary.favorite += 1;
        else if (row.kind === "local-only") summary.localOnly += 1;
        else summary.same += 1;
        if (row.hold === "downgrade") summary.downgrade += 1;
        if (row.conflict) summary.conflicts += 1;
      }
      return { rows, selected, summary, conflict: !hasBase && !emptyLocal };
    }
    function applyOrder(rows) {
      return rows.filter((row) => row.selected && row.actionable).slice().sort((left, right) => {
        const byKind = KIND_ORDER[left.kind] - KIND_ORDER[right.kind];
        return byKind !== 0 ? byKind : left.name.localeCompare(right.name);
      });
    }
    function mergeApplied(local, rows, now = (/* @__PURE__ */ new Date()).toISOString(), remote = []) {
      const removed = /* @__PURE__ */ new Set();
      const revived = /* @__PURE__ */ new Set();
      for (const row of rows) {
        if (row.kind !== "remove") continue;
        const key = entryKey(row.name);
        if (row.selected) removed.add(key);
        else if (row.local !== void 0) revived.add(key);
      }
      const items = [];
      const seen = /* @__PURE__ */ new Set();
      for (const entry of local) {
        const key = entryKey(entry.name);
        if (key === "" || seen.has(key)) continue;
        if (!isSyncableEntry(entry)) continue;
        if (removed.has(key)) {
          continue;
        }
        seen.add(key);
        items.push({
          ...entry,
          deleted: false,
          updatedAt: revived.has(key) ? now : entry.updatedAt
        });
      }
      for (const row of rows) {
        if (row.kind !== "remove" || !row.selected) continue;
        const key = entryKey(row.name);
        if (key === "" || seen.has(key)) continue;
        const source = row.remote ?? row.local;
        if (source === void 0 || !isSyncableEntry(source)) continue;
        seen.add(key);
        items.push({
          ...source,
          enabled: false,
          favorite: row.local?.favorite === true ? source.favorite : false,
          updatedAt: now,
          deleted: true
        });
      }
      const preserve = (entry) => {
        if (entry === void 0) return;
        const key = entryKey(entry.name);
        if (key === "" || seen.has(key) || !isSyncableEntry(entry)) return;
        seen.add(key);
        items.push({ ...entry, deleted: entry.deleted === true });
      };
      for (const row of rows) {
        if (row.kind === "remove" || row.kind === "local-only") continue;
        preserve(row.remote);
      }
      for (const entry of remote) preserve(entry);
      return items;
    }
    function trimForUpload(items, limits) {
      const ordered = items.slice().sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt)).slice(0, Math.max(0, limits.items));
      const kept = [];
      let bytes = 2;
      for (const entry of ordered) {
        const size = byteLength(JSON.stringify(entry)) + 1;
        if (bytes + size > limits.bytes) break;
        bytes += size;
        kept.push(entry);
      }
      return { items: kept, trimmed: items.length - kept.length };
    }
    function byteLength(value) {
      return new TextEncoder().encode(value).length;
    }

    // src/plugin/sync-runner.ts
    function applied(result) {
      if (result === void 0) return false;
      return result.application === "applied" || result.application === "restart-required" || result.application === "overridden";
    }
    async function runRow(row, deps3) {
      try {
        if (row.kind === "favorite") {
          deps3.setFavorite?.(row.name, row.remote?.favorite === true);
          return { ok: true, reason: "", restart: false };
        }
        if (row.kind === "remove") {
          const result2 = await deps3.controller.remove(row.name);
          return {
            ok: applied(result2),
            reason: applied(result2) ? "" : result2?.error?.diagnostic ?? "the plugin manager refused the removal",
            restart: result2?.application === "restart-required"
          };
        }
        if (row.kind === "enable" || row.kind === "disable") {
          const result2 = await deps3.controller.setEnabled(row.name, row.kind === "enable");
          return {
            ok: applied(result2),
            reason: applied(result2) ? "" : result2?.error?.diagnostic ?? "the plugin manager refused the change",
            restart: result2?.application === "restart-required"
          };
        }
        const spec = row.remote?.spec ?? "";
        if (spec === "") return { ok: false, reason: "the cloud entry has no install spec", restart: false };
        const result = await deps3.controller.install(spec);
        return {
          ok: applied(result),
          reason: applied(result) ? "" : result?.error?.diagnostic ?? "the installation did not complete",
          restart: result?.application === "restart-required"
        };
      } catch (error) {
        return { ok: false, reason: error instanceof Error ? error.message : String(error), restart: false };
      }
    }
    async function runSync(rows, deps3) {
      const work = applyOrder(rows);
      let succeeded = 0;
      let restartRequired = false;
      const failures = [];
      for (let index = 0; index < work.length; index += 1) {
        const row = work[index];
        if (deps3.shouldStop?.() === true) break;
        deps3.onProgress?.({ index, total: work.length, row });
        const outcome = await runRow(row, deps3);
        if (outcome.ok) succeeded += 1;
        else failures.push({ name: row.name, kind: row.kind, reason: outcome.reason });
        if (outcome.restart) restartRequired = true;
      }
      return {
        total: work.length,
        succeeded,
        failed: failures.length,
        restartRequired,
        failures
      };
    }

    // src/plugin/account-data.ts
    var BUNDLE_CACHE_TTL_MS = 3e4;
    var EMPTY_SYNC = {
      etag: "",
      remote: [],
      local: [],
      base: null,
      auto: false,
      running: false,
      lastSyncedAt: null,
      diff: null,
      conflict: false,
      result: null,
      progress: null,
      trimmed: 0,
      uploadError: null,
      checked: false,
      error: null
    };
    var EMPTY_LOGIN = {
      step: "idle",
      provider: null,
      attemptId: null,
      authorizeUrl: null,
      expiresAt: null,
      email: null,
      error: null
    };
    var INITIAL = {
      phase: "loading",
      user: null,
      deviceId: null,
      deviceName: "",
      accessExpiresAt: null,
      publicComputer: false,
      error: null,
      login: EMPTY_LOGIN,
      sync: EMPTY_SYNC,
      devices: [],
      devicesError: null,
      share: { enabled: false, url: null },
      shareBusy: false,
      shares: [],
      sharesLoaded: false,
      sharesBusy: false,
      sharesError: null,
      shareBusyId: null,
      shareDialog: null,
      shareItems: {},
      shareItemsBusy: null,
      shareItemsError: null,
      deviceLimit: false,
      cloudBase: resolveCloudBaseUrl(readStoredCloudBase()),
      sessionBaseUrl: null
    };
    var state = INITIAL;
    var deps = null;
    var attached = false;
    var bootstrapped = false;
    var listeners3 = /* @__PURE__ */ new Set();
    var bundleCache = null;
    var pollTimer = null;
    function subscribe(listener) {
      listeners3.add(listener);
      return () => {
        listeners3.delete(listener);
      };
    }
    function snapshot() {
      return state;
    }
    function set(patch) {
      state = { ...state, ...patch };
      for (const listener of listeners3) listener();
    }
    function setSync(patch) {
      set({ sync: { ...state.sync, ...patch } });
    }
    function setLogin(patch) {
      set({ login: { ...state.login, ...patch } });
    }
    function describe(error) {
      if (error instanceof CloudError) return error.message;
      return error instanceof Error ? error.message : String(error);
    }
    function shareErrorOf(error, options = {}) {
      if (error instanceof CloudError) {
        if (options.limit === true && (error.code === "conflict" || error.code === "validation")) {
          return { key: "shareLimit" };
        }
        if (error.code === "network") return { key: "accErrorNetwork" };
        if (error.code === "unauthorized" || error.code === "forbidden") return { key: "accErrorUnauthorized" };
        if (error.code === "rate_limited") return { key: "accErrorRateLimited" };
        if (error.code === "conflict") return { key: "shareLimit" };
        return { key: "accErrorGeneric" };
      }
      return { key: "accErrorGeneric" };
    }
    async function loadBundles(force = false) {
      if (deps === null) return [];
      if (!force && bundleCache !== null && Date.now() - bundleCache.at < BUNDLE_CACHE_TTL_MS) {
        return bundleCache.bundles;
      }
      try {
        const bundles = await deps.controller.listBundles();
        bundleCache = { at: Date.now(), bundles };
        return bundles;
      } catch {
        return bundleCache?.bundles ?? [];
      }
    }
    function buildLocalEntries(rows, bundles, favorites) {
      const byName = /* @__PURE__ */ new Map();
      for (const bundle of bundles) byName.set(bundle.name, bundle);
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const entries = [];
      for (const row of rows) {
        const bundle = byName.get(row.name);
        entries.push({
          name: row.name,
          version: row.version !== "" ? row.version : bundle?.version ?? "",
          spec: row.spec,
          enabled: bundle?.enabled !== false,
          favorite: favorites.has(row.name),
          origin: row.origin,
          updatedAt: now,
          deleted: false
        });
      }
      return entries;
    }
    function withSelection(diff, id, selected) {
      const rows = diff.rows.map((row) => row.id === id && row.actionable ? { ...row, selected } : row);
      return { ...diff, rows, selected: new Set(rows.filter((row) => row.selected && row.actionable).map((row) => row.id)) };
    }
    async function bootstrap() {
      try {
        const [session, inventory] = await Promise.all([readHostSession(), readInventory()]);
        const deviceName = inventory.device.name;
        const effective = resolveCloudBaseUrl(readStoredCloudBase());
        const sessionBase = resolveCloudBaseUrl(session.cloudBase ?? DEFAULT_CLOUD_BASE_URL).url;
        if (session.signedIn !== true || typeof session.accessToken !== "string" || session.accessToken === "") {
          set({
            phase: "signed-out",
            user: null,
            deviceId: inventory.device.id,
            deviceName,
            error: null,
            cloudBase: effective,
            sessionBaseUrl: null
          });
          await loadSyncSettings();
          return;
        }
        if (sessionBase !== effective.url) {
          set({
            phase: "signed-out",
            user: null,
            deviceId: inventory.device.id ?? session.deviceId ?? null,
            deviceName,
            accessExpiresAt: null,
            publicComputer: session.publicComputer === true,
            error: null,
            cloudBase: effective,
            sessionBaseUrl: sessionBase
          });
          await loadSyncSettings();
          return;
        }
        cloud.setToken(session.accessToken, session.accessExpiresAt ?? null);
        set({
          phase: "signed-in",
          user: session.user ? {
            handle: session.user.handle,
            email: session.user.email ?? null,
            avatarUrl: session.user.avatarUrl ?? null,
            createdAt: session.user.createdAt ?? ""
          } : null,
          deviceId: inventory.device.id ?? session.deviceId ?? null,
          deviceName,
          accessExpiresAt: session.accessExpiresAt ?? null,
          publicComputer: session.publicComputer === true,
          error: null,
          cloudBase: effective,
          sessionBaseUrl: sessionBase
        });
        await Promise.all([loadAccount(), loadDevices(), loadShare(), loadSyncSettings()]);
      } catch (error) {
        set({ phase: "error", error: describe(error) });
      }
    }
    function attachAccountDeps(next) {
      deps = next;
      if (attached) return;
      attached = true;
      if (!bootstrapped) {
        bootstrapped = true;
        void bootstrap();
      }
    }
    async function loadAccount() {
      try {
        const me = await cloud.getMe();
        set({ user: me, phase: "signed-in", error: null });
      } catch (error) {
        if (error instanceof CloudError && (error.status === 401 || error.code === "unauthorized")) {
          cloud.setToken(null, null);
          set({ phase: "signed-out", user: null, error: null });
          return;
        }
        set({ error: describe(error) });
      }
    }
    async function loadSyncSettings() {
      try {
        const [settings, base] = await Promise.all([readHostSettings(), readHostBase()]);
        setSync({ auto: settings.auto, base: base === null ? null : base.items, lastSyncedAt: base?.syncedAt ?? null });
      } catch {
      }
    }
    async function loadDevices() {
      try {
        const devices = await cloud.listDevices();
        set({ devices, devicesError: null });
      } catch (error) {
        set({ devicesError: describe(error) });
      }
    }
    async function loadShare() {
      try {
        const list = await cloud.listShares();
        set({
          share: { enabled: list.enabled, url: list.url },
          shares: list.shares,
          sharesLoaded: true,
          sharesError: null
        });
      } catch (error) {
        set({ share: { enabled: false, url: null }, shares: [], sharesLoaded: true, sharesError: shareErrorOf(error) });
      }
    }
    function stopPolling() {
      if (pollTimer !== null) {
        clearTimeout(pollTimer);
        pollTimer = null;
      }
    }
    async function poll(attemptId, secret, expiresAt) {
      stopPolling();
      const deadline = Date.parse(expiresAt);
      const tick = async () => {
        if (state.login.step !== "waiting" || state.login.attemptId !== attemptId) return;
        try {
          const outcome = await cloud.pollAttempt(attemptId, secret);
          if (outcome.status === "ready" && outcome.tokens !== void 0) {
            const tokens = outcome.tokens;
            const accessExpiresAt = new Date(Date.now() + tokens.expiresIn * 1e3).toISOString();
            await writeHostSession({
              accessToken: tokens.accessToken,
              accessExpiresAt,
              refreshToken: tokens.refreshToken,
              refreshExpiresAt: null,
              user: tokens.user,
              deviceId: tokens.deviceId ?? state.deviceName,
              publicComputer: state.publicComputer,
              cloudBase: cloud.baseUrl
            });
            cloud.setToken(tokens.accessToken, accessExpiresAt);
            set({
              phase: "signed-in",
              user: tokens.user,
              deviceId: tokens.deviceId ?? state.deviceId,
              accessExpiresAt,
              login: EMPTY_LOGIN,
              sessionBaseUrl: cloud.baseUrl,
              error: null
            });
            await Promise.all([loadDevices(), loadShare(), loadSyncSettings()]);
            return;
          }
          if (outcome.status === "expired") {
            setLogin({ step: "idle", attemptId: null, expiresAt: null, error: "expired" });
            return;
          }
        } catch (error) {
          const fatal = error instanceof CloudError && error.status >= 400 && error.status < 500 && error.status !== 429;
          if (fatal) {
            setLogin({ step: "idle", attemptId: null, expiresAt: null, error: describe(error) });
            return;
          }
        }
        if (Number.isFinite(deadline) && Date.now() > deadline) {
          setLogin({ step: "idle", attemptId: null, expiresAt: null, error: "expired" });
          return;
        }
        pollTimer = setTimeout(() => void tick(), 2e3);
      };
      pollTimer = setTimeout(() => void tick(), 800);
    }
    async function startGithubLogin() {
      setLogin({ step: "github", provider: "github", error: null });
      try {
        const start = await cloud.startGithubLogin({ name: state.deviceName, publicComputer: state.publicComputer });
        setLogin({
          step: "waiting",
          provider: "github",
          attemptId: start.attemptId,
          authorizeUrl: start.authorizeUrl,
          expiresAt: start.expiresAt,
          error: null
        });
        window.open(start.authorizeUrl, "_blank", "noopener,noreferrer");
        void poll(start.attemptId, start.attemptSecret, start.expiresAt);
      } catch (error) {
        setLogin({ step: "idle", provider: null, error: describe(error) });
      }
    }
    async function startEmailLogin(email) {
      const address = email.trim();
      if (address === "" || !address.includes("@")) {
        setLogin({ step: "email", provider: "email", email: address, error: "email-invalid" });
        return;
      }
      setLogin({ step: "email", provider: "email", email: address, error: null });
      try {
        const start = await cloud.startEmailLogin(address, { name: state.deviceName, publicComputer: state.publicComputer });
        setLogin({
          step: "waiting",
          provider: "email",
          attemptId: start.attemptId,
          authorizeUrl: null,
          expiresAt: start.expiresAt,
          email: address,
          error: null
        });
        void poll(start.attemptId, start.attemptSecret, start.expiresAt);
      } catch (error) {
        setLogin({ step: "email", provider: "email", email: address, error: describe(error) });
      }
    }
    function cancelLogin() {
      stopPolling();
      setLogin(EMPTY_LOGIN);
    }
    function setPublicComputer(value) {
      set({ publicComputer: value });
    }
    async function signOut() {
      stopPolling();
      try {
        await cloud.logout();
      } catch {
      }
      try {
        await clearHostSession();
      } catch {
      }
      cloud.setToken(null, null);
      bundleCache = null;
      set({
        phase: "signed-out",
        user: null,
        deviceId: null,
        accessExpiresAt: null,
        login: EMPTY_LOGIN,
        sync: EMPTY_SYNC,
        devices: [],
        share: { enabled: false, url: null },
        shareBusy: false,
        shares: [],
        sharesLoaded: false,
        sharesBusy: false,
        sharesError: null,
        shareBusyId: null,
        shareDialog: null,
        shareItems: {},
        shareItemsBusy: null,
        shareItemsError: null,
        error: null,
        sessionBaseUrl: null
      });
      await loadSyncSettings();
    }
    async function check(options = {}) {
      if (state.phase !== "signed-in" || deps === null) return null;
      if (options.silent !== true) setSync({ error: null });
      try {
        const [inventory, bundles, manifest, base] = await Promise.all([
          readInventory(),
          loadBundles(true),
          cloud.getManifest(),
          readHostBase()
        ]);
        if (state.phase !== "signed-in") return null;
        const local = buildLocalEntries(inventory.items, bundles, deps.favorites);
        const previous = base === null ? null : base.items;
        const remote = manifest;
        const diff = diffManifests(previous, local, remote.items);
        setSync({
          etag: remote.etag,
          remote: remote.items,
          local,
          base: previous,
          diff,
          conflict: diff.conflict,
          checked: true,
          error: null,
          lastSyncedAt: base?.syncedAt ?? null
        });
        return diff;
      } catch (error) {
        if (options.silent !== true) setSync({ error: describe(error) });
        return null;
      }
    }
    function toggleRow(id, selected) {
      const diff = state.sync.diff;
      if (diff === null) return;
      setSync({ diff: withSelection(diff, id, selected) });
    }
    function selectRows(mode) {
      const diff = state.sync.diff;
      if (diff === null) return;
      const rows = diff.rows.map((row) => {
        if (!row.actionable) return row;
        if (mode === "none") return { ...row, selected: false };
        if (mode === "all") return { ...row, selected: true };
        return row;
      });
      if (mode === "default") {
        setSync({ diff: diffManifests(state.sync.base, state.sync.local, state.sync.remote) });
        return;
      }
      setSync({ diff: { ...diff, rows, selected: new Set(rows.filter((row) => row.selected).map((row) => row.id)) } });
    }
    function noRun() {
      return { total: 0, succeeded: 0, failed: 0, restartRequired: false, failures: [] };
    }
    async function apply(force = false) {
      const diff = state.sync.diff;
      if (diff === null || state.sync.running || state.phase !== "signed-in" || deps === null) return null;
      const rows = applyOrder(diff.rows);
      if (rows.length === 0 && !force) return null;
      const controller = deps.controller;
      const favorites = deps.favorites;
      setSync({ running: true, result: null, progress: null, uploadError: null, trimmed: 0, error: null });
      let result = noRun();
      if (rows.length > 0) {
        result = await runSync(rows, {
          controller,
          setFavorite: (name, favorite) => {
            if (favorites.has(name) !== favorite) favorites.toggle(name);
          },
          onProgress: (progress) => setSync({ progress })
        });
        bundleCache = null;
      }
      const applied2 = diff;
      try {
        const [inventory, bundles] = await Promise.all([readInventory(), loadBundles(true)]);
        const local = buildLocalEntries(inventory.items, bundles, favorites);
        const merged = mergeApplied(local, applied2.rows, void 0, state.sync.remote);
        const trimmed = trimForUpload(merged, SYNC_LIMITS);
        const deviceId = inventory.device.id ?? state.deviceId ?? "";
        const put = await cloud.putManifest(trimmed.items, deviceId, state.sync.etag === "" ? '"m0"' : state.sync.etag);
        const syncedAt = (/* @__PURE__ */ new Date()).toISOString();
        await writeHostBase({ etag: put.etag, syncedAt, items: trimmed.items });
        setSync({
          etag: put.etag,
          base: trimmed.items,
          local,
          lastSyncedAt: syncedAt,
          result,
          running: false,
          progress: null,
          trimmed: trimmed.trimmed,
          conflict: false,
          checked: true,
          uploadError: null,
          error: null
        });
        await check({ silent: true });
        return result;
      } catch (error) {
        const conflict = error instanceof CloudError && error.code === "conflict";
        setSync({ running: false, progress: null, result, conflict, error: conflict ? "conflict" : null });
        if (conflict) {
          const fresh = await check({ silent: true });
          setSync({ conflict: fresh !== null ? fresh.conflict : true, error: "conflict" });
          return result;
        }
        setSync({ uploadError: describe(error) });
        return result;
      }
    }
    async function resolveConflict(picks) {
      const diff = state.sync.diff;
      if (diff === null) return;
      const chosen = /* @__PURE__ */ new Map();
      for (const pick of picks) chosen.set(pick.id, pick.side);
      const rows = diff.rows.map((row) => {
        const side = chosen.get(row.id);
        if (side === void 0) return { ...row, conflict: false, selected: row.conflict ? false : row.selected };
        return { ...row, conflict: false, selected: side === "remote" && row.actionable };
      });
      const next = {
        ...diff,
        rows,
        conflict: false,
        selected: new Set(rows.filter((row) => row.selected && row.actionable).map((row) => row.id))
      };
      setSync({ diff: next, conflict: false, error: null });
      await apply(true);
    }
    async function setAutoSync(value) {
      setSync({ auto: value });
      try {
        await writeHostSettings({ auto: value });
      } catch (error) {
        setSync({ auto: !value, error: describe(error) });
      }
    }
    async function autoSyncAfterInstall() {
      if (state.phase !== "signed-in" || !state.sync.auto || state.sync.running) return null;
      const diff = await check({ silent: true });
      if (diff === null || diff.conflict) return null;
      if (applyOrder(diff.rows).length === 0) return null;
      return apply();
    }
    async function removeDevice(id) {
      set({ devicesError: null });
      try {
        await cloud.removeDevice(id);
      } catch (error) {
        if (error instanceof CloudError && error.code === "device_limit") set({ deviceLimit: true });
        else set({ devicesError: describe(error) });
        return;
      }
      set({ deviceLimit: false });
      await loadDevices();
    }
    async function refreshDevices() {
      set({ devicesError: null });
      await loadDevices();
    }
    function shareLimitReached() {
      return state.shares.length >= MAX_SHARE_LINKS;
    }
    function shareableItems() {
      return state.sync.local.map((entry) => ({ name: entry.name, version: entry.version, enabled: entry.enabled }));
    }
    function frozenItemsOf(code) {
      return state.shareItems[code];
    }
    function openShareDialog(dialog) {
      set({ shareDialog: dialog });
    }
    function closeShareDialog() {
      set({ shareDialog: null });
    }
    async function refreshShares() {
      if (state.phase !== "signed-in") return;
      set({ sharesBusy: true, sharesError: null });
      try {
        const list = await cloud.listShares();
        set({
          shares: list.shares,
          sharesLoaded: true,
          sharesBusy: false,
          share: { enabled: list.enabled, url: list.url }
        });
      } catch (error) {
        set({ sharesBusy: false, sharesLoaded: true, sharesError: shareErrorOf(error) });
      }
    }
    async function ensureShareManifest() {
      if (deps === null) return;
      try {
        const [inventory, bundles] = await Promise.all([readInventory(), loadBundles()]);
        setSync({ local: buildLocalEntries(inventory.items, bundles, deps.favorites) });
      } catch {
      }
    }
    async function loadShareItems(code) {
      const row = state.shares.find((candidate) => candidate.code === code);
      if (row === void 0) return;
      set({ shareItemsBusy: code, shareItemsError: null });
      try {
        const resolution = await cloud.resolveShare(code);
        set({
          shareItems: { ...state.shareItems, [code]: resolution.items },
          shareItemsBusy: state.shareItemsBusy === code ? null : state.shareItemsBusy
        });
      } catch (error) {
        set({
          shareItemsBusy: state.shareItemsBusy === code ? null : state.shareItemsBusy,
          shareItemsError: { code, error: shareErrorOf(error) }
        });
      }
    }
    async function createShareLink(names, label, manifesto) {
      if (state.sharesBusy) return null;
      set({ sharesBusy: true, sharesError: null });
      try {
        const input = { label, manifesto };
        if (names !== null) input.items = names;
        const row = await cloud.createShare(input);
        set({
          shares: [row, ...state.shares],
          sharesLoaded: true,
          sharesBusy: false,
          share: row.enabled ? { enabled: true, url: row.url } : state.share
        });
        return row;
      } catch (error) {
        set({ sharesBusy: false, sharesError: shareErrorOf(error, { limit: true }) });
        return null;
      }
    }
    function replaceShare(row) {
      const shares = state.shares.map((candidate) => candidate.id === row.id ? row : candidate);
      set({ shares, share: shares.find((candidate) => candidate.enabled) !== void 0 ? { enabled: true, url: shares.find((candidate) => candidate.enabled)?.url ?? null } : { enabled: false, url: null } });
    }
    async function renameShare(id, label) {
      set({ shareBusyId: id, sharesError: null });
      try {
        replaceShare(await cloud.updateShare(id, { label }));
        set({ shareBusyId: null });
      } catch (error) {
        set({ shareBusyId: null, sharesError: shareErrorOf(error) });
      }
    }
    async function toggleShare(id, enabled) {
      if (state.shareBusyId !== null) return false;
      set({ shareBusyId: id, sharesError: null });
      try {
        replaceShare(await cloud.updateShare(id, { enabled }));
        set({ shareBusyId: null });
        return true;
      } catch (error) {
        set({ shareBusyId: null, sharesError: shareErrorOf(error) });
        return false;
      }
    }
    async function deleteShare(id) {
      const row = state.shares.find((candidate) => candidate.id === id);
      set({ shareBusyId: id, sharesError: null });
      try {
        await cloud.deleteShare(id);
        const shares = state.shares.filter((candidate) => candidate.id !== id);
        const enabledRow = shares.find((candidate) => candidate.enabled);
        const shareItems = { ...state.shareItems };
        if (row !== void 0) delete shareItems[row.code];
        set({
          shares,
          shareItems,
          shareBusyId: null,
          share: enabledRow !== void 0 ? { enabled: true, url: enabledRow.url } : { enabled: false, url: null }
        });
      } catch (error) {
        set({ shareBusyId: null, sharesError: shareErrorOf(error) });
      }
    }
    async function updateShareItems(id, names, label, manifesto) {
      if (state.shareBusyId !== null) return false;
      const previous = state.shares.find((candidate) => candidate.id === id);
      set({ shareBusyId: id, sharesError: null });
      try {
        const patch = { items: names };
        if (label !== void 0) patch.label = label;
        if (manifesto !== void 0) patch.manifesto = manifesto;
        const row = await cloud.updateShare(id, patch);
        replaceShare(row);
        const shareItems = { ...state.shareItems };
        if (previous !== void 0) delete shareItems[previous.code];
        delete shareItems[row.code];
        set({ shareBusyId: null, shareItems });
        return true;
      } catch (error) {
        set({ shareBusyId: null, sharesError: shareErrorOf(error) });
        return false;
      }
    }
    async function exportAccount() {
      try {
        const payload = await cloud.exportAccount();
        const name = `dsh-so-export-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = name;
        anchor.rel = "noopener";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1e3);
        return name;
      } catch (error) {
        set({ error: describe(error) });
        return null;
      }
    }
    async function deleteAccount() {
      await cloud.deleteAccount();
      try {
        await clearHostSession();
      } catch {
      }
      cloud.setToken(null, null);
      bundleCache = null;
      set({
        phase: "signed-out",
        user: null,
        deviceId: null,
        accessExpiresAt: null,
        login: EMPTY_LOGIN,
        sync: EMPTY_SYNC,
        devices: [],
        share: { enabled: false, url: null },
        shareBusy: false,
        shares: [],
        sharesLoaded: false,
        sharesBusy: false,
        sharesError: null,
        shareBusyId: null,
        shareDialog: null,
        shareItems: {},
        shareItemsBusy: null,
        shareItemsError: null,
        error: null,
        sessionBaseUrl: null
      });
    }
    function useAccount(next) {
      const controller = next?.controller;
      const favorites = next?.favorites;
      (0, import_react13.useEffect)(() => {
        if (next !== void 0) attachAccountDeps(next);
      }, [controller, favorites, next]);
      return (0, import_react13.useSyncExternalStore)(subscribe, snapshot, snapshot);
    }

    // src/plugin/account-dialogs.tsx
    var import_react14 = require("react");
    var import_jsx_runtime10 = require("react/jsx-runtime");
    function AccountModal({
      title,
      lead,
      children,
      footer,
      onClose,
      busy = false
    }) {
      const heading = (0, import_react14.useId)();
      const box = (0, import_react14.useRef)(null);
      (0, import_react14.useEffect)(() => {
        const node = box.current;
        if (node === null) return;
        const focusable = node.querySelectorAll("button, [href], input, select, textarea");
        focusable[0]?.focus();
        const onKey = (event) => {
          if (event.key === "Escape" && !busy) {
            event.stopPropagation();
            onClose();
            return;
          }
          if (event.key !== "Tab" || focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (first === void 0 || last === void 0) return;
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        };
        node.addEventListener("keydown", onKey);
        return () => {
          node.removeEventListener("keydown", onKey);
        };
      }, [busy, onClose]);
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsm-acc-modal-backdrop", role: "presentation", onMouseDown: (event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
        "div",
        {
          ref: box,
          className: "dsm-acc-modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": heading,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsm-acc-modal-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsm-acc-modal-heading", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { id: heading, className: "dsm-acc-modal-title", children: title }),
                lead !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsm-acc-modal-lead", children: lead })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsm-acc-modal-x",
                  onClick: onClose,
                  disabled: busy,
                  "aria-label": t(ACC.closeDialog),
                  children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(IconClose, { size: 15, strokeWidth: 1.6 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsm-acc-modal-body", children }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsm-acc-modal-foot", children: footer })
          ]
        }
      ) });
    }
    function DeleteAccountDialog({
      onConfirm,
      onClose,
      busy
    }) {
      const [typed, setTyped] = (0, import_react14.useState)("");
      const word = t(ACC.deleteConfirmWord);
      const ready = typed.trim().toUpperCase() === word.toUpperCase();
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        AccountModal,
        {
          title: t(ACC.deleteTitle),
          lead: t(ACC.deleteLead),
          onClose,
          busy,
          footer: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: onClose, disabled: busy, children: t(ACC.deleteCancel) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn dsm-acc-btn--danger",
                onClick: onConfirm,
                disabled: busy || !ready,
                title: ready ? void 0 : t(ACC.deleteConfirmLabel, { word }),
                children: busy ? t(ACC.deleteBusy) : t(ACC.deleteAccount)
              }
            )
          ] }),
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: "dsm-acc-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsm-acc-field-label", children: t(ACC.deleteConfirmLabel, { word }) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "input",
              {
                className: "dsm-acc-input",
                value: typed,
                onChange: (event) => setTyped(event.target.value),
                autoComplete: "off",
                spellCheck: false,
                disabled: busy
              }
            )
          ] })
        }
      );
    }
    function RemoveDeviceDialog({
      device,
      onConfirm,
      onClose,
      busy
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        AccountModal,
        {
          title: t(ACC.removeDeviceTitle),
          lead: t(ACC.removeDeviceLead, { name: device.name }),
          onClose,
          busy,
          footer: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: onClose, disabled: busy, children: t(ACC.dialogCancel) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--danger", onClick: onConfirm, disabled: busy, children: busy ? t(ACC.deviceRemoveBusy) : t(ACC.removeDeviceConfirm) })
          ] })
        }
      );
    }
    function ShareCreatedDialog({
      url,
      onCopy,
      onClose
    }) {
      const [copied, setCopied] = (0, import_react14.useState)(false);
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
        AccountModal,
        {
          title: t(ACC.shareCreatedTitle),
          lead: t(ACC.shareCreatedLead),
          onClose,
          footer: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: onClose, children: t(ACC.closeDialog) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn dsm-acc-btn--primary",
                onClick: () => {
                  onCopy();
                  setCopied(true);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(IconCopy, { size: 14, strokeWidth: 1.6 }),
                  copied ? t(ACC.shareCopied) : t(ACC.shareCopy)
                ]
              }
            )
          ] }),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsm-acc-url", "aria-live": "polite", children: url }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "dsm-acc-note dsm-acc-note--warn", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(IconWarning, { size: 14, strokeWidth: 1.6 }),
              t(ACC.shareWarning)
            ] })
          ]
        }
      );
    }
    function DeviceLimitDialog({ onClose, onManage }) {
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        AccountModal,
        {
          title: t(ACC.deviceLimitTitle),
          lead: t(ACC.deviceLimitLead),
          onClose,
          footer: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: onClose, children: t(ACC.dialogCancel) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--primary", onClick: onManage, children: t(ACC.deviceLimitManage) })
          ] })
        }
      );
    }
    function ConflictDialog({
      diff,
      onResolve,
      onClose
    }) {
      const rows = diff.rows.filter((row) => row.conflict);
      const [picks, setPicks] = (0, import_react14.useState)({});
      const complete = rows.every((row) => picks[row.id] !== void 0);
      const sideOf = (row, side) => {
        const entry = side === "local" ? row.local : row.remote;
        if (entry === void 0) return "—";
        const version = entry.version === "" ? "" : " · " + entry.version;
        return (entry.enabled ? t(ACC.kindEnable) : t(ACC.kindDisable)) + version;
      };
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        AccountModal,
        {
          title: t(ACC.syncConflictTitle),
          lead: t(ACC.syncConflictLead),
          onClose,
          footer: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: onClose, children: t(ACC.dialogCancel) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn dsm-acc-btn--primary",
                disabled: !complete,
                onClick: () => {
                  onResolve(rows.map((row) => ({ id: row.id, side: picks[row.id] ?? "local" })));
                },
                children: t(ACC.syncApply)
              }
            )
          ] }),
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "dsm-acc-conflict-list", children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { className: "dsm-acc-conflict-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsm-acc-conflict-name", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsm-acc-row-name", children: row.name }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsm-acc-tag", children: t(ACC.conflictTag) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsm-acc-choice", role: "radiogroup", "aria-label": row.name, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                "button",
                {
                  type: "button",
                  role: "radio",
                  "aria-checked": picks[row.id] === "local",
                  className: "dsm-acc-choice-btn" + (picks[row.id] === "local" ? " is-on" : ""),
                  onClick: () => setPicks((current3) => ({ ...current3, [row.id]: "local" })),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsm-acc-choice-label", children: t(ACC.sideLocal) }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsm-acc-choice-value", children: sideOf(row, "local") })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                "button",
                {
                  type: "button",
                  role: "radio",
                  "aria-checked": picks[row.id] === "remote",
                  className: "dsm-acc-choice-btn" + (picks[row.id] === "remote" ? " is-on" : ""),
                  onClick: () => setPicks((current3) => ({ ...current3, [row.id]: "remote" })),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsm-acc-choice-label", children: t(ACC.sideCloud) }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsm-acc-choice-value", children: sideOf(row, "remote") })
                  ]
                }
              )
            ] })
          ] }, row.id)) })
        }
      );
    }

    // src/plugin/share-list.tsx
    var import_react16 = require("react");

    // src/plugin/share-import.tsx
    var import_react15 = require("react");

    // src/plugin/share-card.ts
    async function renderShareCards(view, withQr = false) {
      const render = await Promise.resolve().then(() => (init_share_card_render(), share_card_render_exports));
      const pages = render.cardPagesOf(view);
      const blobs = [];
      for (const page of pages) {
        const canvas = document.createElement("canvas");
        canvas.width = render.CARD_SIZE.width;
        canvas.height = render.CARD_SIZE.height;
        const ctx = canvas.getContext("2d");
        if (ctx === null) throw new Error("this browser cannot draw a canvas");
        render.drawShareCardPage(ctx, view, page, { withQr });
        const blob = await new Promise((resolve) => {
          canvas.toBlob(resolve, "image/png");
        });
        if (blob === null) throw new Error("the card could not be encoded");
        blobs.push(blob);
      }
      return blobs;
    }
    function canSaveWithDownload() {
      if (typeof document === "undefined") return false;
      if (typeof globalThis.isSecureContext === "boolean" && !globalThis.isSecureContext) return false;
      const anchor = document.createElement("a");
      return typeof anchor.download === "string";
    }
    function saveCardBlob(blob, code, position) {
      if (!canSaveWithDownload() || blob.size === 0) return false;
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      const base = code === null || code === "" ? "dsh-share-setup" : "dsh-share-" + code.toLowerCase();
      const suffix = position !== void 0 && position.total > 1 ? "-" + String(position.index + 1).padStart(2, "0") : "";
      anchor.download = base + suffix + ".png";
      anchor.rel = "noopener";
      anchor.style.display = "none";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      globalThis.setTimeout(() => URL.revokeObjectURL(url), 1e4);
      return true;
    }

    // src/plugin/share-diff.ts
    function sameVersion(local, frozen) {
      const left = local.trim();
      const right = frozen.trim();
      if (left === right) return true;
      if (left === "" || right === "") return false;
      if (left.includes("-") || right.includes("-")) return false;
      return compareVersions2(left, right) === 0;
    }
    function diffShare(frozen, local) {
      const installed = /* @__PURE__ */ new Map();
      for (const entry of local) {
        if (entry.name.trim() === "") continue;
        const version = (entry.version ?? "").trim();
        if (!installed.has(entry.name)) installed.set(entry.name, version);
      }
      const frozenNames = /* @__PURE__ */ new Set();
      const same = [];
      const missing = [];
      const different = [];
      const rows = [];
      for (const entry of frozen) {
        const name = entry.name.trim();
        if (name === "") continue;
        frozenNames.add(name);
        const frozenVersion = entry.version.trim();
        const localVersion = installed.get(name);
        const row = localVersion === void 0 ? { name, frozen: frozenVersion, local: null, kind: "missing" } : { name, frozen: frozenVersion, local: localVersion, kind: sameVersion(localVersion, frozenVersion) ? "same" : "different" };
        rows.push(row);
        if (row.kind === "same") same.push(row);
        else if (row.kind === "missing") missing.push(row);
        else different.push(row);
      }
      const extra = [];
      for (const entry of local) {
        const name = entry.name.trim();
        if (name === "" || frozenNames.has(name)) continue;
        extra.push({ name, version: (entry.version ?? "").trim() });
      }
      return {
        rows,
        same,
        missing,
        different,
        extra,
        counts: { same: same.length, missing: missing.length, different: different.length, total: rows.length }
      };
    }
    function shareInstallSpec(row) {
      return row.frozen === "" ? row.name : row.name + "@" + row.frozen;
    }
    function shareInstallItems(diff, mode) {
      if (mode === "all") return diff.rows.slice();
      return diff.rows.filter((row) => row.kind !== "same");
    }

    // src/plugin/share-parse.ts
    var SHARE_CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    var SHARE_CODE_LENGTH = 8;
    var SHARE_ORIGIN = "https://dsh.so";
    var TOKEN_PATTERN = /^[A-Za-z0-9_-]{16,}$/;
    var INVISIBLE = /[\u200b-\u200d\u2060\ufeff]/g;
    function isShareCode(value) {
      const text = value.trim().toUpperCase();
      if (text.length !== SHARE_CODE_LENGTH) return false;
      for (const char of text) {
        if (!SHARE_CODE_ALPHABET.includes(char)) return false;
      }
      return true;
    }
    function shareUrlOf(code) {
      return SHARE_ORIGIN + "/s/" + code;
    }
    function splitInstallSpec(spec) {
      const text = spec.trim();
      const at = text.lastIndexOf("@");
      if (at > 0 && at < text.length - 1) return { name: text.slice(0, at), version: text.slice(at + 1) };
      return { name: text, version: "" };
    }
    function parseInstallCommands(text) {
      const items = [];
      for (const raw of text.split(/\r?\n/)) {
        const line = raw.replace(INVISIBLE, "").trim().replace(/^[$>#]\s*/, "");
        const match = /^dsh\s+plugin\s+add\s+(.+)$/i.exec(line);
        if (match === null) continue;
        const spec = match[1].trim().replace(/^["'`]|["'`]$/g, "").split(/\s+/)[0];
        if (spec === void 0 || spec === "") continue;
        const item = splitInstallSpec(spec);
        if (item.name === "") continue;
        items.push(item);
      }
      return items;
    }
    function parseShareUrl(value) {
      const text = value.trim().replace(/[),.。，）]+$/, "");
      let url;
      try {
        url = new URL(/^[a-z]+:\/\//i.test(text) ? text : "https://" + text.replace(/^\/+/, ""));
      } catch {
        return null;
      }
      if (!/(^|\.)dsh\.so$/i.test(url.hostname)) return null;
      const segments = url.pathname.split("/").filter((segment) => segment !== "");
      if (segments[0] === "s" && segments[1] !== void 0) {
        const code = segments[1].toUpperCase();
        return isShareCode(code) ? { kind: "code", code, url: shareUrlOf(code) } : null;
      }
      if (segments[0] === "u" && segments[1] !== void 0) {
        const handle = decodeURIComponent(segments[1]).replace(/^@/, "");
        const token = url.searchParams.get("t") ?? "";
        if (handle === "" || !TOKEN_PATTERN.test(token)) return null;
        return { kind: "token-link", handle, token, url: url.toString() };
      }
      return null;
    }
    function parseShareInput(text) {
      const compact2 = text.replace(INVISIBLE, "").trim();
      if (compact2 === "") return { kind: "empty" };
      if (isShareCode(compact2)) {
        const code = compact2.toUpperCase();
        return { kind: "code", code, url: shareUrlOf(code) };
      }
      const commands = parseInstallCommands(compact2);
      if (commands.length > 0) return { kind: "commands", items: commands };
      const direct = parseShareUrl(compact2);
      if (direct !== null) return direct;
      for (const token of compact2.split(/\s+/)) {
        if (!token.includes("dsh.so") && !token.startsWith("/s/") && !token.startsWith("/u/")) continue;
        const parsed = parseShareUrl(token);
        if (parsed !== null) return parsed;
      }
      return { kind: "invalid" };
    }

    // src/styles/share-import.css
    var share_import_default = ".dsh-market-next--app .dsm-acc-modal.dsm-sip-import-modal{\n  width: min(600px, calc(100vw - 32px));\n  max-height: min(88vh, 760px);\n  border-radius: 20px;\n  background: var(--dshm-surface);\n  box-shadow: 0 24px 64px rgba(var(--dshm-shadow), 0.32);\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-head{\n  align-items: flex-start;\n  gap: 14px;\n  padding: 22px 22px 14px;\n}\n.dsh-market-next .dsm-acc-modal-mark{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 12px;\n  background: var(--dshm-accent-soft);\n  color: var(--dshm-accent-text);\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-title{\n  font-size: 19px;\n  line-height: 1.3;\n  letter-spacing: -0.01em;\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-lead{\n  margin-top: 6px;\n  max-width: 46ch;\n  font-size: 12.5px;\n  line-height: 1.65;\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-x{\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-body{\n  padding: 0 22px 16px;\n}\n.dsh-market-next .dsm-sip-import-form{\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.dsh-market-next .dsm-sip-steps{\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.dsh-market-next .dsm-sip-step{\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  padding: 8px 10px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 10px;\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text-3);\n  font-size: 11.5px;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-sip-step.is-current{\n  border-color: var(--dshm-accent);\n  background: var(--dshm-accent-soft);\n  color: var(--dshm-accent-text);\n}\n.dsh-market-next .dsm-sip-step-no{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: center;\n  width: 20px;\n  height: 20px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 50%;\n  background: var(--dshm-surface);\n  color: var(--dshm-text-3);\n  font-size: 11px;\n  font-weight: 600;\n}\n.dsh-market-next .dsm-sip-step.is-current .dsm-sip-step-no{\n  border-color: transparent;\n  background: var(--dshm-accent);\n  color: var(--dshm-btn-text);\n}\n.dsh-market-next .dsm-sip-field{\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.dsh-market-next .dsm-sip-field-head{\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n.dsh-market-next .dsm-sip-field-label{\n  color: var(--dshm-text);\n  font-size: 12px;\n  font-weight: 600;\n}\n.dsh-market-next .dsm-sip-field-meta{\n  color: var(--dshm-text-3);\n  font-size: 11px;\n}\n.dsh-market-next .dsm-sip-editor{\n  border: 1px solid var(--dshm-line-hi);\n  border-radius: 14px;\n  background: var(--dshm-surface-2);\n  overflow: hidden;\n  transition: border-color 140ms ease, box-shadow 140ms ease;\n}\n.dsh-market-next .dsm-sip-editor:focus-within{\n  border-color: var(--dshm-accent);\n  box-shadow: 0 0 0 3px var(--dshm-focus);\n}\n.dsh-market-next .dsm-sip-editor.is-invalid{\n  border-color: var(--dshm-danger);\n  box-shadow: 0 0 0 3px var(--dshm-danger-soft);\n}\n.dsh-market-next .dsm-sip-editor .dsm-sip-textarea{\n  box-sizing: border-box;\n  display: block;\n  width: 100%;\n  min-height: 132px;\n  margin: 0;\n  resize: none;\n  padding: 14px 14px 10px;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  color: var(--dshm-text);\n  font-family: var(--dshm-mono);\n  font-size: 12.5px;\n  line-height: 1.65;\n  outline: none;\n  box-shadow: none;\n}\n.dsh-market-next .dsm-sip-editor .dsm-sip-textarea::placeholder{\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-sip-import-tools{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 8px 10px;\n  border-top: 1px solid var(--dshm-line);\n  background: var(--dshm-surface);\n}\n.dsh-market-next .dsm-sip-paste{\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 28px;\n  padding: 0 10px;\n  border: 1px solid var(--dshm-line-hi);\n  border-radius: 7px;\n  background: var(--dshm-surface);\n  color: var(--dshm-text-2);\n  font: inherit;\n  font-size: 11.5px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;\n}\n.dsh-market-next .dsm-sip-paste:hover:not(:disabled){\n  border-color: var(--dshm-accent);\n  background: var(--dshm-accent-soft);\n  color: var(--dshm-accent-text);\n}\n.dsh-market-next .dsm-sip-hint{\n  color: var(--dshm-text-3);\n  font-size: 11px;\n}\n.dsh-market-next .dsm-sip-err{\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  padding: 8px 10px;\n  border: 1px solid var(--dshm-danger);\n  border-radius: 10px;\n  background: var(--dshm-danger-soft);\n  color: var(--dshm-danger);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n.dsh-market-next .dsm-sip-err svg{\n  flex: 0 0 auto;\n}\n.dsh-market-next .dsm-sip-safe{\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 12px;\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next .dsm-sip-safe-mark{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: var(--dshm-success-soft);\n  color: var(--dshm-success);\n}\n.dsh-market-next .dsm-sip-safe-copy{\n  min-width: 0;\n}\n.dsh-market-next .dsm-sip-safe-copy strong{\n  display: block;\n  color: var(--dshm-text);\n  font-size: 12px;\n  font-weight: 600;\n}\n.dsh-market-next .dsm-sip-safe-copy p{\n  margin: 3px 0 0;\n  color: var(--dshm-text-2);\n  font-size: 11.5px;\n  line-height: 1.55;\n}\n.dsh-market-next .dsm-sip-offer{\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.dsh-market-next .dsm-sip-offer-label{\n  color: var(--dshm-text-3);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n}\n.dsh-market-next .dsm-sip-offer-code{\n  display: block;\n  max-height: 180px;\n  overflow: auto;\n  margin: 0;\n  padding: 12px 14px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 12px;\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text);\n  font-family: var(--dshm-mono);\n  font-size: 12px;\n  line-height: 1.65;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-foot{\n  gap: 12px;\n  padding: 12px 22px;\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-sip-footer{\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.dsh-market-next .dsm-sip-foot-hint{\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--dshm-text-3);\n  font-size: 11px;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-sip-foot-hint kbd{\n  display: inline-flex;\n  align-items: center;\n  height: 20px;\n  padding: 0 6px;\n  border: 1px solid var(--dshm-line-hi);\n  border-radius: 5px;\n  background: var(--dshm-surface);\n  color: var(--dshm-text-2);\n  font-family: var(--dshm-mono);\n  font-size: 10px;\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-btn{\n  height: 34px;\n  padding: 0 14px;\n  border-radius: 9px;\n  font-size: 12.5px;\n}\n.dsh-market-next--app .dsm-sip-import-modal .dsm-sip-submit{\n  justify-content: center;\n  gap: 6px;\n  min-width: 110px;\n}\n@media (max-width: 560px){.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-head{\n    padding: 18px 16px 12px;\n  }\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-body{\n    padding: 0 16px 14px;\n  }\n.dsh-market-next .dsm-sip-steps{\n    grid-template-columns: 1fr;\n    gap: 6px;\n  }\n.dsh-market-next .dsm-sip-step{\n    padding: 6px 10px;\n  }\n.dsh-market-next--app .dsm-sip-import-modal .dsm-acc-modal-foot{\n    padding: 12px 16px;\n  }\n.dsh-market-next .dsm-sip-foot-hint{\n    display: none;\n  }\n.dsh-market-next--app .dsm-sip-import-modal .dsm-sip-footer{\n    justify-content: flex-end;\n  }}\n.dsh-market-next .dsm-acc-modal.dsm-sip-modal{\n  width: min(720px, calc(100vw - 32px));\n  max-height: min(86vh, 780px);\n}\n.dsh-market-next .dsm-sip-lead-row{\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n}\n.dsh-market-next .dsm-sip-warn{\n  display: flex;\n  gap: 8px;\n  margin: 0 0 12px;\n  padding: 8px 10px;\n  border-radius: var(--dshm-r-sm);\n  background: var(--dshm-warn-soft);\n  color: var(--dshm-warn);\n  font-size: 11.5px;\n  line-height: 1.55;\n}\n.dsh-market-next .dsm-sip-warn > svg{\n  flex: none;\n  margin-top: 1px;\n}\n.dsh-market-next .dsm-sip-stats{\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin: 0 0 14px;\n}\n.dsh-market-next .dsm-sip-stat{\n  padding: 9px 11px;\n  border: 1px solid var(--dshm-line);\n  border-radius: var(--dshm-r-md);\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next .dsm-sip-stat--same{\n  border-color: var(--dshm-success-soft);\n  background: var(--dshm-success-soft);\n}\n.dsh-market-next .dsm-sip-stat-value{\n  display: block;\n  font-family: var(--dshm-font-display);\n  font-size: 18px;\n  font-weight: 600;\n  line-height: 1.1;\n  color: var(--dshm-text);\n}\n.dsh-market-next .dsm-sip-stat--missing .dsm-sip-stat-value{\n  color: var(--dshm-accent-text);\n}\n.dsh-market-next .dsm-sip-stat--different .dsm-sip-stat-value{\n  color: var(--dshm-warn);\n}\n.dsh-market-next .dsm-sip-stat-label{\n  display: block;\n  margin-top: 3px;\n  font-size: 11px;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-sip-groups{\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.dsh-market-next .dsm-sip-group-head{\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  margin: 0 0 6px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  color: var(--dshm-text-2);\n}\n.dsh-market-next .dsm-sip-group-count{\n  color: var(--dshm-text-3);\n  font-weight: 400;\n}\n.dsh-market-next .dsm-sip-list{\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  border: 1px solid var(--dshm-line);\n  border-radius: var(--dshm-r-md);\n  overflow: hidden;\n}\n.dsh-market-next .dsm-sip-row{\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 30px;\n  padding: 4px 10px;\n  border-top: 1px solid var(--dshm-line);\n  background: var(--dshm-surface);\n  font-size: 12px;\n}\n.dsh-market-next .dsm-sip-row:first-child{\n  border-top: 0;\n}\n.dsh-market-next .dsm-sip-row-name{\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dshm-text);\n  font-family: var(--dshm-mono);\n  font-size: 11.5px;\n}\n.dsh-market-next .dsm-sip-row-ver{\n  flex: none;\n  color: var(--dshm-text-3);\n  font-family: var(--dshm-mono);\n  font-size: 11px;\n}\n.dsh-market-next .dsm-sip-row-arrow{\n  flex: none;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-sip-row-ver--frozen{\n  color: var(--dshm-text);\n  font-weight: 600;\n}\n.dsh-market-next .dsm-sip-row-state{\n  flex: none;\n  font-size: 11px;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-sip-row--working{\n  background: var(--dshm-accent-soft);\n}\n.dsh-market-next .dsm-sip-row--failed .dsm-sip-row-state{\n  color: var(--dshm-danger);\n}\n.dsh-market-next .dsm-sip-row--done .dsm-sip-row-state{\n  color: var(--dshm-success);\n}\n.dsh-market-next .dsm-sip-spin{\n  flex: none;\n  color: var(--dshm-accent);\n  animation: dsm-sip-spin 900ms linear infinite;\n}\n@keyframes dsm-sip-spin{\n  to {\n    transform: rotate(360deg);\n  }\n}\n.dsh-market-next .dsm-sip-extra{\n  margin: 0;\n  font-size: 11px;\n  line-height: 1.6;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-sip-empty,.dsh-market-next .dsm-sip-message{\n  margin: 0;\n  padding: 10px 12px;\n  border: 1px solid var(--dshm-line);\n  border-radius: var(--dshm-r-md);\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text-2);\n  font-size: 12px;\n  line-height: 1.6;\n}\n.dsh-market-next .dsm-sip-message--danger{\n  border-color: var(--dshm-danger-soft);\n  background: var(--dshm-danger-soft);\n  color: var(--dshm-danger);\n}\n.dsh-market-next .dsm-sip-progress{\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  margin: 0 0 2px;\n  font-size: 11.5px;\n  color: var(--dshm-text-2);\n}\n.dsh-market-next .dsm-sip-progress-line{\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n.dsh-market-next .dsm-sip-progress-name{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dshm-text-3);\n  font-family: var(--dshm-mono);\n  font-size: 11px;\n}\n.dsh-market-next .dsm-sip-progress-track{\n  height: 3px;\n  border-radius: 2px;\n  background: var(--dshm-skel);\n  overflow: hidden;\n}\n.dsh-market-next .dsm-sip-progress-fill{\n  height: 100%;\n  background: var(--dshm-accent);\n  transition: width 180ms cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n.dsh-market-next .dsm-sip-result{\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11.5px;\n  color: var(--dshm-success);\n}\n.dsh-market-next .dsm-sip-result--warn{\n  color: var(--dshm-warn);\n}\n.dsh-market-next .dsm-sip-result-detail{\n  color: var(--dshm-text-3);\n}\n.dsh-market-next--app .dsm-acc-modal.dsm-sip-card-modal{\n  width: min(560px, calc(100vw - 32px));\n  max-height: min(92vh, 900px);\n}\n.dsh-market-next .dsm-sip-card-stage{\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto;\n  border-radius: var(--dshm-r-md);\n  background: var(--dshm-surface-2);\n  overflow: hidden;\n}\n.dsh-market-next .dsm-sip-card-stage::before{\n  content: '';\n  display: block;\n  padding-top: 133.333%;\n}\n.dsh-market-next .dsm-sip-card-img{\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  opacity: 1;\n  transition: opacity 160ms ease;\n}\n.dsh-market-next .dsm-sip-card-busy{\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  background: var(--dshm-scrim);\n  color: var(--dshm-hero-text);\n  font-size: 12px;\n}\n.dsh-market-next .dsm-sip-card-fail{\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 18px;\n  text-align: center;\n  color: var(--dshm-danger);\n  font-size: 12px;\n  line-height: 1.6;\n}\n.dsh-market-next .dsm-sip-card-foot{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n}\n.dsh-market-next .dsm-sip-card-variant{\n  margin-top: 12px;\n}\n.dsh-market-next .dsm-sip-card-variant .dsm-acc-seg{\n  width: 100%;\n}\n.dsh-market-next .dsm-sip-card-pager{\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  margin-top: 12px;\n}\n.dsh-market-next .dsm-sip-card-arrow{\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: 1px solid var(--dshm-line);\n  border-radius: 999px;\n  background: var(--dshm-surface);\n  color: var(--dshm-text-2);\n  cursor: pointer;\n  transition: background-color 140ms ease, color 140ms ease, opacity 140ms ease;\n}\n.dsh-market-next .dsm-sip-card-arrow:hover:not(:disabled){\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text);\n}\n.dsh-market-next .dsm-sip-card-arrow:disabled{\n  opacity: 0.38;\n  cursor: default;\n}\n.dsh-market-next .dsm-sip-card-count{\n  min-width: 68px;\n  text-align: center;\n  font-family: var(--dshm-mono);\n  font-size: 12px;\n  letter-spacing: 0.04em;\n  font-variant-numeric: tabular-nums;\n  color: var(--dshm-text-2);\n}\n.dsh-market-next .dsm-sip-note{\n  margin: 0;\n  font-size: 11px;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next--app .dsm-acc-modal.dsm-sip-modal{\n  width: min(720px, calc(100vw - 32px));\n  max-height: min(88vh, 760px);\n}\n.dsh-market-next .dsm-sip-footer{\n  display: flex;\n  flex: 1 1 auto;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n}\n.dsh-market-next .dsm-sip-footer-actions{\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-left: auto;\n}\n.dsh-market-next .dsm-sip-extra-label{\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-sip-extra-names{\n  margin-left: 6px;\n  overflow: hidden;\n  color: var(--dshm-text-2);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-sip-extra{\n  display: flex;\n  align-items: baseline;\n  min-width: 0;\n}\n.dsh-market-next .dsm-sip-progress-count{\n  flex: none;\n  color: var(--dshm-text-3);\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 720px){.dsh-market-next .dsm-sip-stats{\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 6px;\n  }\n.dsh-market-next .dsm-sip-stat{\n    padding: 7px 8px;\n  }\n.dsh-market-next .dsm-sip-stat-value{\n    font-size: 15px;\n  }\n.dsh-market-next .dsm-sip-stat-label{\n    font-size: 10px;\n  }}";

    // src/plugin/share-import.tsx
    var import_jsx_runtime11 = require("react/jsx-runtime");
    var FAILURE_NAMES = 3;
    var INITIAL2 = {
      importOpen: false,
      barError: null,
      clipboard: null,
      sheet: "closed",
      source: "",
      label: null,
      manifesto: "",
      handle: "",
      frozenAt: "",
      frozenDsh: "",
      localDsh: "",
      revision: 0,
      items: [],
      diff: null,
      message: null,
      progress: null,
      outcomes: {},
      result: null,
      card: null
    };
    var state2 = INITIAL2;
    var listeners4 = /* @__PURE__ */ new Set();
    function set2(patch) {
      state2 = { ...state2, ...patch };
      for (const listener of listeners4) listener();
    }
    function subscribe2(listener) {
      listeners4.add(listener);
      return () => {
        listeners4.delete(listener);
      };
    }
    function snapshotOf() {
      return state2;
    }
    function useShareImport() {
      return (0, import_react15.useSyncExternalStore)(subscribe2, snapshotOf, snapshotOf);
    }
    var deps2 = null;
    function attachShareImportDeps(next) {
      deps2 = next;
      const local = next?.dshVersion ?? "";
      if (state2.localDsh !== local) set2({ localDsh: local });
    }
    function describeError(error) {
      return error instanceof Error ? error.message : String(error);
    }
    async function installedOf() {
      if (deps2 === null) return [];
      try {
        const bundles = await deps2.controller.listBundles();
        return bundles.filter((bundle) => bundle.installed).map((bundle) => ({ name: bundle.name, version: bundle.version ?? "" }));
      } catch {
        return [];
      }
    }
    function formatWhen(iso) {
      const at = new Date(iso);
      if (Number.isNaN(at.getTime())) return "";
      const pad = (value) => String(value).padStart(2, "0");
      const time = pad(at.getHours()) + ":" + pad(at.getMinutes());
      if (getLang() === "zh") return at.getFullYear() + "-" + pad(at.getMonth() + 1) + "-" + pad(at.getDate()) + " " + time;
      return at.getMonth() + 1 + "/" + at.getDate() + " " + time;
    }
    function shareCodeFromLocation() {
      if (typeof window === "undefined") return null;
      const fromSearch = new URLSearchParams(window.location.search).get("share");
      const raw = fromSearch ?? fromHashQuery(window.location.hash, "share");
      if (raw === null) return null;
      const code = raw.trim().toUpperCase();
      return isShareCode(code) ? code : null;
    }
    function fromHashQuery(hash, key) {
      const at = hash.indexOf("?");
      if (at < 0) return null;
      return new URLSearchParams(hash.slice(at + 1)).get(key);
    }
    async function openShareCode(raw) {
      const code = raw.trim().toUpperCase();
      if (!isShareCode(code)) return;
      if (state2.progress !== null) return;
      if (state2.sheet === "ready" && state2.source === code) return;
      set2({
        sheet: "loading",
        source: code,
        label: null,
        manifesto: "",
        handle: "",
        frozenAt: "",
        frozenDsh: "",
        revision: 0,
        items: [],
        diff: null,
        message: null,
        outcomes: {},
        result: null,
        barError: null
      });
      try {
        const resolution = await cloud.resolveShare(code);
        await applyResolution(resolution);
      } catch (error) {
        if (error instanceof CloudError && (error.status === 404 || error.status === 400)) {
          set2({ sheet: "invalid", message: t("shareItemsGone") });
          return;
        }
        set2({ sheet: "error", message: t("apiUnreachable", { msg: describeError(error) }) });
      }
    }
    async function applyResolution(resolution) {
      const items = resolution.items.map((item) => ({
        name: item.name,
        version: item.version,
        description: item.description,
        stars: item.stars,
        downloads: item.downloads,
        domain: item.domain,
        enabled: item.enabled
      }));
      const diff = diffShare(items, await installedOf());
      set2({
        sheet: "ready",
        source: resolution.code.toUpperCase(),
        label: resolution.label,
        manifesto: resolution.manifesto ?? "",
        handle: resolution.handle,
        frozenAt: resolution.frozenAt,
        frozenDsh: resolution.dshVersion ?? "",
        revision: resolution.revision,
        items,
        diff,
        message: null,
        outcomes: {},
        result: null
      });
    }
    function submitShareInput(text) {
      const parsed = parseShareInput(text);
      if (parsed.kind === "code") {
        set2({ importOpen: false, barError: null });
        void openShareCode(parsed.code);
        return true;
      }
      if (parsed.kind === "token-link") {
        set2({ importOpen: false, barError: null });
        window.open(parsed.url, "_blank", "noopener,noreferrer");
        return true;
      }
      if (parsed.kind === "commands") {
        set2({ importOpen: false, barError: null });
        void openCommands(parsed.items);
        return true;
      }
      if (parsed.kind === "empty") return false;
      set2({ barError: t("shareImportInvalid") });
      return false;
    }
    function openShareImport() {
      set2({ importOpen: true, barError: null, clipboard: null });
    }
    function closeShareImport() {
      set2({ importOpen: false, barError: null });
    }
    async function openCommands(items) {
      const frozen = items.map((item) => ({ name: item.name, version: item.version }));
      const diff = diffShare(frozen, await installedOf());
      set2({
        sheet: "ready",
        source: "",
        label: null,
        manifesto: "",
        handle: "",
        frozenAt: "",
        frozenDsh: "",
        revision: 0,
        items: frozen,
        diff,
        message: null,
        outcomes: {},
        result: null
      });
    }
    function clearShareBarError() {
      if (state2.barError !== null) set2({ barError: null });
    }
    function closeShareSheet() {
      if (state2.progress !== null) return;
      set2({ sheet: "closed", diff: null, items: [], message: null, outcomes: {}, result: null, source: "", label: null, manifesto: "", handle: "", frozenAt: "", frozenDsh: "", revision: 0 });
    }
    async function installShared(mode) {
      const current3 = state2;
      if (deps2 === null || current3.diff === null || current3.progress !== null) return;
      const rows = shareInstallItems(current3.diff, mode);
      if (rows.length === 0) return;
      const controller = deps2.controller;
      const failures = [];
      let ok = 0;
      set2({ outcomes: {}, result: null, progress: { index: 1, total: rows.length, current: rows[0].name } });
      for (let index = 0; index < rows.length; index += 1) {
        const row = rows[index];
        set2({ progress: { index: index + 1, total: rows.length, current: row.name } });
        let failure = null;
        try {
          const result = await controller.install(shareInstallSpec(row));
          const applied2 = result.application === "applied" || result.application === "restart-required" || result.application === "overridden";
          if (!applied2) failure = result.error?.diagnostic ?? result.error?.code ?? "the plugin manager refused the installation";
        } catch (error) {
          failure = describeError(error);
        }
        if (failure === null) ok += 1;
        else failures.push({ name: row.name, reason: failure });
        set2({ outcomes: { ...state2.outcomes, [row.name]: failure === null ? "ok" : "failed" } });
      }
      const installed = await installedOf();
      set2({
        progress: null,
        result: { ok, failed: failures.length, failures },
        diff: state2.diff === null ? null : diffShare(state2.items, installed)
      });
      deps2.onInstalled?.();
    }
    var seenClipboard = /* @__PURE__ */ new Set();
    var clipboardReading = false;
    function fingerprintOf(text) {
      let hash = 5381;
      for (let index = 0; index < text.length; index += 1) {
        hash = (hash << 5) + hash + text.charCodeAt(index) | 0;
      }
      return hash.toString(36) + ":" + text.length;
    }
    function offerClipboard() {
      if (clipboardReading || state2.importOpen || state2.sheet !== "closed" || state2.clipboard !== null) return;
      if (typeof navigator === "undefined" || navigator.clipboard === void 0) return;
      clipboardReading = true;
      navigator.clipboard.readText().then(
        (text) => {
          clipboardReading = false;
          if (state2.importOpen || state2.sheet !== "closed" || state2.clipboard !== null) return;
          const parsed = parseShareInput(text);
          if (parsed.kind !== "code" && parsed.kind !== "token-link" && parsed.kind !== "commands") return;
          if (seenClipboard.has(fingerprintOf(text))) return;
          set2({ clipboard: { input: parsed, text } });
        },
        () => {
          clipboardReading = false;
        }
      );
    }
    function dismissClipboard() {
      const offer = state2.clipboard;
      if (offer !== null) seenClipboard.add(fingerprintOf(offer.text));
      set2({ clipboard: null });
    }
    function acceptClipboard() {
      const offer = state2.clipboard;
      if (offer === null) return;
      seenClipboard.add(fingerprintOf(offer.text));
      set2({ clipboard: null });
      submitShareInput(offer.text);
    }
    var cardBlobs = [];
    var cardToken = 0;
    function cardInputOf(current3, code) {
      return {
        label: current3.label,
        manifesto: current3.manifesto,
        handle: current3.handle,
        frozenAt: current3.frozenAt,
        dshVersion: current3.frozenDsh,
        itemCount: current3.items.length,
        items: current3.items.map((item) => ({
          name: item.name,
          version: item.version,
          description: item.description ?? "",
          stars: item.stars ?? 0,
          downloads: item.downloads ?? 0,
          domain: item.domain ?? "",
          enabled: item.enabled !== false
        })),
        url: code === null ? "" : shareUrlOf(code),
        code
      };
    }
    async function drawCard(view, withQr) {
      const token = cardToken += 1;
      try {
        const render = await Promise.resolve().then(() => (init_share_card_render(), share_card_render_exports));
        const blobs = await renderShareCards(render.cardViewOf(view), withQr);
        if (token !== cardToken) return;
        cardBlobs = blobs;
        set2({ card: state2.card === null ? null : { ...state2.card, total: blobs.length, page: 0, busy: false, failed: false } });
      } catch {
        if (token !== cardToken) return;
        set2({ card: state2.card === null ? null : { ...state2.card, busy: false, failed: true } });
      }
    }
    async function openShareCard(code) {
      const key = code.trim().toUpperCase();
      if (!isShareCode(key)) return;
      let view = null;
      if (state2.sheet === "ready" && state2.source === key && state2.diff !== null) {
        view = cardInputOf(state2, key);
      } else {
        try {
          const resolution = await cloud.resolveShare(key);
          view = {
            label: resolution.label,
            manifesto: resolution.manifesto ?? "",
            handle: resolution.handle,
            frozenAt: resolution.frozenAt,
            dshVersion: resolution.dshVersion ?? "",
            itemCount: resolution.itemCount,
            url: shareUrlOf(key),
            code: key,
            items: resolution.items.map((item) => ({
              name: item.name,
              version: item.version,
              description: item.description ?? "",
              stars: item.stars ?? 0,
              downloads: item.downloads ?? 0,
              domain: item.domain ?? "",
              enabled: item.enabled
            }))
          };
        } catch (error) {
          set2({ barError: describeError(error) });
          return;
        }
      }
      if (view === null) return;
      const withQr = false;
      set2({ card: { code: key, withQr, total: 0, page: 0, busy: true, failed: false, view } });
      await drawCard(view, withQr);
    }
    function closeShareCard() {
      if (state2.card === null) return;
      cardToken += 1;
      cardBlobs = [];
      set2({ card: null });
    }
    function retryShareCard() {
      const card = state2.card;
      if (card === null || card.busy) return;
      set2({ card: { ...card, busy: true, failed: false } });
      void drawCard(card.view, card.withQr);
    }
    function setCardQr(withQr) {
      const card = state2.card;
      if (card === null || card.busy || card.withQr === withQr) return;
      set2({ card: { ...card, withQr, busy: true, failed: false, page: 0 } });
      void drawCard(card.view, withQr);
    }
    function setCardPage(page) {
      const card = state2.card;
      if (card === null) return;
      const next = Math.max(0, Math.min(page, Math.max(0, card.total - 1)));
      if (next !== card.page) set2({ card: { ...card, page: next } });
    }
    function ShareDiffSheet() {
      useStyleOnce();
      const current3 = useShareImport();
      if (current3.sheet === "closed") return null;
      const diff = current3.diff;
      const busy = current3.progress !== null;
      const runningName = current3.progress === null ? null : current3.progress.current;
      const counts = diff === null ? { same: 0, missing: 0, different: 0, total: 0 } : diff.counts;
      const gap = counts.missing + counts.different;
      const title = current3.label === null ? t("shareDiffTitlePlain", { n: counts.total }) : t("shareDiffTitle", { label: current3.label });
      const lead = current3.frozenAt === "" ? t("shareDiffLeadBlock") : t("shareDiffLead", { when: formatWhen(current3.frozenAt) });
      const footer = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-footer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "dsm-sip-foot-hint", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("kbd", { children: "Esc" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("dismiss") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-footer-actions", children: [
          diff !== null && gap > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: () => void installShared("missing"), disabled: busy, children: t("shareInstallMissing", { n: gap }) }),
          diff !== null && counts.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              className: "dsm-acc-btn dsm-acc-btn--primary",
              onClick: () => void installShared("all"),
              disabled: busy,
              children: t("shareInstallAll", { n: counts.total })
            }
          )
        ] })
      ] });
      let body;
      if (current3.sheet === "loading") {
        body = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-progress", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-spin", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconSpinner, { size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-progress-name", children: t("shareDiffLoading") })
        ] });
      } else if (current3.sheet === "invalid" || current3.sheet === "error") {
        body = /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsm-sip-message dsm-sip-message--danger", children: current3.message ?? t("shareDiffFailed") });
      } else if (diff === null) {
        body = /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsm-sip-empty", children: t("shareDiffEmpty") });
      } else {
        body = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-stats", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-stat dsm-sip-stat--different", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-stat-value", children: counts.different }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-stat-label", children: t("shareDiffDifferent") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-stat dsm-sip-stat--missing", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-stat-value", children: counts.missing }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-stat-label", children: t("shareDiffMissing") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-stat dsm-sip-stat--same", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-stat-value", children: counts.same }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-stat-label", children: t("shareDiffSame") })
            ] })
          ] }),
          current3.progress !== null && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-progress", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-progress-line", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-progress-name", children: current3.progress.current }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "dsm-sip-progress-count", children: [
                current3.progress.index,
                " / ",
                current3.progress.total
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsm-sip-progress-track", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "span",
              {
                className: "dsm-sip-progress-fill",
                style: { width: Math.round(current3.progress.index / Math.max(1, current3.progress.total) * 100) + "%" }
              }
            ) })
          ] }),
          current3.message !== null && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsm-sip-message", children: current3.message }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-groups", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DiffGroup, { label: t("shareDiffDifferent"), rows: diff.different, versioned: true, outcomes: current3.outcomes, current: runningName }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DiffGroup, { label: t("shareDiffMissing"), rows: diff.missing, versioned: false, outcomes: current3.outcomes, current: runningName }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DiffGroup, { label: t("shareDiffSame"), rows: diff.same, versioned: false, outcomes: current3.outcomes, current: runningName })
          ] }),
          diff.extra.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-extra", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-extra-label", children: t("shareDiffExtra") }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-extra-names", children: diff.extra.map((entry) => entry.name).join(" · ") })
          ] }),
          current3.result !== null && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-result" + (current3.result.failed > 0 ? " dsm-sip-result--warn" : ""), children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("strong", { children: t("shareDiffResult", { ok: current3.result.ok, failed: current3.result.failed }) }),
            current3.result.failures.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsm-sip-result-detail", children: t("shareDiffFailures", {
              names: current3.result.failures.slice(0, FAILURE_NAMES).map((row) => row.name).join(" · "),
              rest: Math.max(0, current3.result.failures.length - FAILURE_NAMES)
            }) })
          ] })
        ] });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Sheet, { title, lead, busy, wide: true, onClose: closeShareSheet, footer, children: body });
    }
    function ShareCardSheet() {
      useStyleOnce();
      const current3 = useShareImport();
      const [downloadable] = (0, import_react15.useState)(() => canSaveWithDownload());
      const card = current3.card;
      const canvasRef = (0, import_react15.useRef)(null);
      const cardTotal = card === null ? 0 : card.total;
      const cardPage = card === null ? 0 : card.page;
      const cardView = card === null ? null : card.view;
      const cardWithQr = card === null ? false : card.withQr;
      const ready = card !== null && card.total > 0 && !card.failed;
      (0, import_react15.useEffect)(() => {
        const canvas = canvasRef.current;
        if (canvas === null || !ready || cardView === null) return;
        let cancelled = false;
        void (async () => {
          const render = await Promise.resolve().then(() => (init_share_card_render(), share_card_render_exports));
          if (cancelled) return;
          const view = render.cardViewOf(cardView);
          const pages = render.cardPagesOf(view);
          const page = pages[Math.max(0, Math.min(cardPage, pages.length - 1))];
          if (page === void 0) return;
          const { width, height } = render.CARD_SIZE;
          if (canvas.width !== width) canvas.width = width;
          if (canvas.height !== height) canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx === null) return;
          ctx.clearRect(0, 0, width, height);
          render.drawShareCardPage(ctx, view, page, { withQr: cardWithQr });
        })().catch(() => {
        });
        return () => {
          cancelled = true;
        };
      }, [ready, cardTotal, cardPage, cardView, cardWithQr]);
      if (card === null) return null;
      const count = pad22(card.page + 1) + " / " + pad22(card.total);
      const body = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-card-stage", children: [
          ready && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "canvas",
            {
              ref: canvasRef,
              className: "dsm-sip-card-img",
              role: "img",
              "aria-label": t("shareCardTitle")
            }
          ),
          !ready && card.busy && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-card-busy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-spin", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconSpinner, { size: 18, strokeWidth: 1.7 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("shareCardBusy") })
          ] }),
          card.failed && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-card-fail", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconWarning, { size: 16, strokeWidth: 1.9 }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("shareCardFailed") }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: () => void retryShareCard(), children: t("refreshList") })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsm-sip-card-variant", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-acc-seg", role: "tablist", "aria-label": t("shareCardQrLabel"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              role: "tab",
              className: "dsm-acc-seg-btn",
              "aria-selected": !card.withQr,
              disabled: card.busy,
              onClick: () => void setCardQr(false),
              children: t("shareCardQrNone")
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              role: "tab",
              className: "dsm-acc-seg-btn",
              "aria-selected": card.withQr,
              disabled: card.busy,
              onClick: () => void setCardQr(true),
              children: t("shareCardQrWith")
            }
          )
        ] }) }),
        ready && card.total > 1 && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-card-pager", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              className: "dsm-sip-card-arrow",
              "aria-label": t("shareCardPrev"),
              disabled: card.page <= 0,
              onClick: () => setCardPage(card.page - 1),
              children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconChevronLeft, { size: 16, strokeWidth: 1.9 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-card-count", "aria-live": "polite", children: count }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              className: "dsm-sip-card-arrow",
              "aria-label": t("shareCardNext"),
              disabled: card.page >= card.total - 1,
              onClick: () => setCardPage(card.page + 1),
              children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconChevronRight, { size: 16, strokeWidth: 1.9 })
            }
          )
        ] })
      ] });
      const footer = /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsm-sip-footer", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsm-sip-card-foot", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-footer-actions", children: [
        downloadable && ready ? card.total > 1 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: () => {
            saveShareCard();
          }, children: t("shareCardDownload") }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--primary", onClick: () => {
            saveAllShareCards();
          }, children: t("shareCardDownloadAll") })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--primary", onClick: () => {
          saveShareCard();
        }, children: t("shareCardDownload") }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-note", children: t("shareCardLongPress") }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: closeShareCard, children: t("dismiss") })
      ] }) }) });
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Sheet, { title: t("shareCardTitle"), busy: false, card: true, onClose: closeShareCard, footer, children: body });
    }
    function ShareImportDialog() {
      useStyleOnce();
      const current3 = useShareImport();
      const formId = (0, import_react15.useId)();
      const [text, setText] = (0, import_react15.useState)("");
      const [pasteError, setPasteError] = (0, import_react15.useState)(null);
      const error = pasteError ?? current3.barError;
      const paste = () => {
        if (typeof navigator === "undefined" || navigator.clipboard === void 0) {
          setPasteError(t("shareClipboardReadFailed"));
          return;
        }
        navigator.clipboard.readText().then(
          (clipboard) => {
            setText(clipboard);
            setPasteError(null);
            clearShareBarError();
          },
          () => {
            setPasteError(t("shareClipboardReadFailed"));
          }
        );
      };
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Sheet,
        {
          title: t("shareImportTitle"),
          lead: t("shareImportLead"),
          busy: false,
          onClose: closeShareImport,
          footer: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-footer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "dsm-sip-foot-hint", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("kbd", { children: "Esc" }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("dismiss") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-footer-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: closeShareImport, children: t("dismiss") }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                "button",
                {
                  type: "submit",
                  form: formId,
                  className: "dsm-acc-btn dsm-acc-btn--primary",
                  disabled: text.trim() === "",
                  children: t("shareImportAction")
                }
              )
            ] })
          ] }),
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "form",
            {
              id: formId,
              className: "dsm-sip-import-form",
              onSubmit: (event) => {
                event.preventDefault();
                const value = text.trim();
                if (value === "") return;
                if (submitShareInput(value)) setText("");
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                  "textarea",
                  {
                    className: "dsm-sip-textarea",
                    value: text,
                    placeholder: t("shareImportPlaceholder"),
                    "aria-label": t("shareImportPlaceholder"),
                    spellCheck: false,
                    autoComplete: "off",
                    autoFocus: true,
                    onChange: (event) => {
                      setText(event.target.value);
                      setPasteError(null);
                      clearShareBarError();
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-import-tools", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: "dsm-sip-paste", onClick: paste, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconPackageAdd, { size: 13, strokeWidth: 1.6 }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("shareImportPaste") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-hint", children: t("shareImportHint") })
                ] }),
                error !== null && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsm-sip-err", role: "alert", children: error })
              ]
            }
          )
        }
      );
    }
    function offerLabel(input) {
      switch (input.kind) {
        case "code":
          return input.code;
        case "token-link":
          return input.url;
        case "commands":
          return input.items.map((item) => item.name + "@" + item.version).join(" ");
        default:
          return "";
      }
    }
    function ShareClipboardDialog() {
      const current3 = useShareImport();
      const offer = current3.clipboard;
      if (offer === null) return null;
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Sheet,
        {
          title: t("shareClipboardTitle"),
          lead: t("shareClipboardLead"),
          busy: false,
          onClose: dismissClipboard,
          footer: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsm-sip-footer", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-sip-footer-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: dismissClipboard, children: t("dismiss") }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--primary", onClick: acceptClipboard, children: offer.input.kind === "token-link" ? t("shareOpenLink") : t("shareClipboardConfirm") })
          ] }) }),
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsm-sip-offer-code", children: offerLabel(offer.input) })
        }
      );
    }
    function ShareImportSurfaces({ controller, dshVersion, onInstalled }) {
      useStyleOnce();
      const current3 = useShareImport();
      const installed = (0, import_react15.useRef)(onInstalled);
      installed.current = onInstalled;
      (0, import_react15.useEffect)(() => {
        attachShareImportDeps({
          controller,
          dshVersion,
          onInstalled: () => {
            installed.current?.();
          }
        });
        return () => {
          attachShareImportDeps(null);
        };
      }, [controller, dshVersion]);
      (0, import_react15.useEffect)(() => {
        offerClipboard();
        const onFocus = () => {
          offerClipboard();
        };
        const onVisibility = () => {
          if (document.visibilityState === "visible") offerClipboard();
        };
        window.addEventListener("focus", onFocus);
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
          window.removeEventListener("focus", onFocus);
          document.removeEventListener("visibilitychange", onVisibility);
        };
      }, []);
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
        current3.importOpen && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ShareImportDialog, {}),
        current3.clipboard !== null && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ShareClipboardDialog, {}),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ShareDiffSheet, {}),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ShareCardSheet, {})
      ] });
    }
    function saveShareCard(page) {
      const current3 = state2.card;
      if (current3 === null || cardBlobs.length === 0) return false;
      const index = Math.max(0, Math.min(page ?? current3.page, cardBlobs.length - 1));
      return saveCardBlob(cardBlobs[index], current3.code, { index, total: cardBlobs.length });
    }
    function saveAllShareCards() {
      const current3 = state2.card;
      if (current3 === null || cardBlobs.length === 0 || !canSaveWithDownload()) return false;
      const blobs = cardBlobs.slice();
      const total = blobs.length;
      blobs.forEach((blob, index) => {
        globalThis.setTimeout(() => {
          saveCardBlob(blob, current3.code, { index, total });
        }, index * 300);
      });
      return true;
    }
    function pad22(value) {
      return String(value).padStart(2, "0");
    }
    function useStyleOnce() {
      (0, import_react15.useEffect)(() => {
        if (document.querySelector("style[data-dsh-market-share-import]") !== null) return;
        const node = document.createElement("style");
        node.setAttribute("data-dsh-market-share-import", "");
        node.textContent = share_import_default;
        document.head.appendChild(node);
      }, []);
    }
    function Sheet({ title, lead, busy, wide, card, onClose, children, footer }) {
      const heading = (0, import_react15.useId)();
      const box = (0, import_react15.useRef)(null);
      (0, import_react15.useEffect)(() => {
        const node = box.current;
        if (node === null) return;
        node.focus();
        const onKey = (event) => {
          if (event.key === "Escape") {
            if (busy) return;
            event.preventDefault();
            onClose();
            return;
          }
          if (event.key !== "Tab") return;
          const focusable = Array.from(
            node.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
          );
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        };
        node.addEventListener("keydown", onKey);
        return () => {
          node.removeEventListener("keydown", onKey);
        };
      }, [busy, onClose]);
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        "div",
        {
          className: "dsm-acc-modal-backdrop",
          role: "presentation",
          onMouseDown: (event) => {
            if (event.target === event.currentTarget && !busy) onClose();
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "div",
            {
              ref: box,
              className: "dsm-acc-modal" + (wide === true ? " dsm-sip-modal" : "") + (card === true ? " dsm-sip-card-modal" : ""),
              role: "dialog",
              "aria-modal": "true",
              "aria-labelledby": heading,
              tabIndex: -1,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-acc-modal-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsm-acc-modal-heading", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { id: heading, className: "dsm-acc-modal-title", children: title }),
                    lead !== void 0 && lead !== "" && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsm-acc-modal-lead", children: lead })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsm-acc-modal-x",
                      onClick: onClose,
                      disabled: busy,
                      "aria-label": t("dismiss"),
                      children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconClose, { size: 15, strokeWidth: 1.6 })
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsm-acc-modal-body", children }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsm-acc-modal-foot", children: footer })
              ]
            }
          )
        }
      );
    }
    function DiffRowState({ outcome, running }) {
      if (running) {
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-spin", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconSpinner, { size: 12, strokeWidth: 1.8 }) });
      }
      if (outcome === "ok") return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconCheck, { size: 12, strokeWidth: 2.4 });
      if (outcome === "failed") return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconWarning, { size: 12, strokeWidth: 1.9 });
      return null;
    }
    function DiffGroup({ label, rows, versioned, outcomes, current: current3 }) {
      if (rows.length === 0) return null;
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "dsm-sip-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("h4", { className: "dsm-sip-group-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: label }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-group-count", children: rows.length })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", { className: "dsm-sip-list", children: rows.map((row) => {
          const outcome = outcomes[row.name];
          const running = current3 === row.name;
          const modifier = running ? " dsm-sip-row--working" : outcome === "ok" ? " dsm-sip-row--done" : outcome === "failed" ? " dsm-sip-row--failed" : "";
          return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("li", { className: "dsm-sip-row" + modifier, children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-row-name", children: row.name }),
            versioned ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "dsm-sip-row-ver", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: row.local }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-row-arrow", "aria-hidden": "true", children: "→" }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-row-ver--frozen", children: row.frozen })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-row-ver", children: row.frozen }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsm-sip-row-state", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DiffRowState, { outcome, running }) })
          ] }, row.name);
        }) })
      ] });
    }

    // src/styles/share.css
    var share_default = '.dsh-market-next .dsm-share{\n  display: flex;\n  flex-direction: column;\n  max-width: 880px;\n  border: 1px solid var(--dshm-line);\n  border-radius: var(--dshm-r-lg);\n  background: var(--dshm-surface);\n}\n.dsh-market-next .dsm-share-head{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 13px 16px;\n  \n  border-radius: calc(var(--dshm-r-lg) - 1px) calc(var(--dshm-r-lg) - 1px) 0 0;\n  background: var(--dshm-hero-bg);\n  box-shadow: inset 0 2px 0 0 var(--dshm-hero-art);\n}\n.dsh-market-next .dsm-share-heading{\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n}\n.dsh-market-next .dsm-share-title{\n  margin: 0;\n  font-family: var(--dshm-font-display);\n  font-size: 14.5px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: var(--dshm-hero-text);\n}\n.dsh-market-next .dsm-share-lead{\n  margin: 0;\n  font-size: 11.5px;\n  line-height: 1.55;\n  color: var(--dshm-hero-muted);\n}\n.dsh-market-next .dsm-share-cta{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 6px;\n  height: 32px;\n  padding: 0 13px;\n  border: 0;\n  border-radius: var(--dshm-r-md);\n  background: var(--dshm-hero-btn-bg);\n  color: var(--dshm-hero-btn-fg);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 140ms ease, opacity 140ms ease;\n}\n.dsh-market-next .dsm-share-cta:hover:not(:disabled){\n  background: #ffffff;\n}\n.dsh-market-next .dsm-share-cta:disabled{\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.dsh-market-next .dsm-share-cta:focus-visible{\n  outline: 2px solid var(--dshm-hero-art);\n  outline-offset: 2px;\n}\n.dsh-market-next .dsm-share-body{\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px 14px 14px;\n}\n.dsh-market-next .dsm-share-limit{\n  margin: 0;\n  font-size: 11.5px;\n  line-height: 1.55;\n  color: var(--dshm-warn);\n}\n.dsh-market-next .dsm-share-error{\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0;\n  padding: 8px 10px;\n  border-radius: 8px;\n  background: var(--dshm-danger-soft);\n  color: var(--dshm-danger);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n.dsh-market-next .dsm-share-retry{\n  flex: 0 0 auto;\n  border: 0;\n  padding: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.dsh-market-next .dsm-share-skeleton{\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.dsh-market-next .dsm-share-skeleton span{\n  display: block;\n  height: 92px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 10px;\n  background: linear-gradient(90deg, var(--dshm-surface) 0%, var(--dshm-surface-2) 50%, var(--dshm-surface) 100%);\n  background-size: 200% 100%;\n  animation: dsm-share-sweep 1.4s ease-in-out infinite;\n}\n@keyframes dsm-share-sweep{\n  0% { background-position: 200% 0; }\n  100% { background-position: -100% 0; }\n}\n.dsh-market-next .dsm-share-empty{\n  margin: 0;\n  padding: 18px;\n  border: 1px dashed var(--dshm-line);\n  border-radius: 10px;\n  color: var(--dshm-text-3);\n  font-size: 11.5px;\n  line-height: 1.6;\n  text-align: center;\n}\n.dsh-market-next .dsm-share-list{\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.dsh-market-next .dsm-share-row{\n  position: relative;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  grid-template-areas:\n    "head actions"\n    "detail detail";\n  align-items: start;\n  column-gap: 16px;\n  padding: 10px 12px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 10px;\n  background: var(--dshm-surface-2);\n  transition: border-color 140ms ease, background-color 140ms ease;\n}\n.dsh-market-next .dsm-share-row:hover{\n  border-color: var(--dshm-card-hover);\n}\n.dsh-market-next .dsm-share-row.is-closed{\n  background: var(--dshm-surface);\n}\n.dsh-market-next .dsm-share-row-head{\n  grid-area: head;\n  min-width: 0;\n}\n.dsh-market-next .dsm-share-row-titleline{\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 30px;\n  min-width: 0;\n}\n.dsh-market-next .dsm-share-row-title{\n  flex: 1 1 auto;\n  min-width: 0;\n  margin: 0;\n  overflow: hidden;\n  font-size: 13.5px;\n  font-weight: 600;\n  line-height: 1.35;\n  color: var(--dshm-text);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-share-row.is-closed .dsm-share-row-title{\n  opacity: 0.6;\n}\n.dsh-market-next .dsm-share-pill{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 5px;\n  height: 20px;\n  padding: 0 8px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 20px;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-share-dot{\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.dsh-market-next .dsm-share-pill.is-open{\n  background: var(--dshm-success-soft);\n  color: var(--dshm-success);\n}\n.dsh-market-next .dsm-share-pill.is-closed{\n  background: var(--dshm-surface-2);\n  color: var(--dshm-idle);\n}\n.dsh-market-next .dsm-share-pill.is-closed .dsm-share-dot{\n  border: 1px solid currentColor;\n  background: transparent;\n}\n.dsh-market-next .dsm-share-more{\n  flex: 0 0 auto;\n  width: 24px;\n  height: 24px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dshm-text-3);\n  font-size: 15px;\n  line-height: 20px;\n  text-align: center;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.dsh-market-next .dsm-share-more:hover{\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text);\n}\n.dsh-market-next .dsm-share-more:active{\n  transform: translateY(0.5px);\n}\n.dsh-market-next .dsm-share-row-meta,.dsh-market-next .dsm-share-row-stats{\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 6px;\n  margin: 4px 0 0;\n  font-size: 11.5px;\n  line-height: 1.4;\n  color: var(--dshm-text-3);\n  font-variant-numeric: tabular-nums;\n}\n.dsh-market-next .dsm-share-row-stats{\n  margin-top: 2px;\n}\n.dsh-market-next .dsm-share-row-hint{\n  margin-left: 4px;\n  color: var(--dshm-warn);\n}\n.dsh-market-next .dsm-share-row-actions{\n  grid-area: actions;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.dsh-market-next .dsm-share-iconbtn{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dshm-text-3);\n  cursor: pointer;\n  transition: color 120ms ease, background-color 120ms ease;\n}\n.dsh-market-next .dsm-share-iconbtn:hover:not(:disabled){\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text);\n}\n.dsh-market-next .dsm-share-iconbtn:disabled{\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.dsh-market-next .dsm-share-expand{\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 6px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dshm-text-3);\n  font: inherit;\n  font-size: 11.5px;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: color 120ms ease, background-color 120ms ease;\n}\n.dsh-market-next .dsm-share-expand:hover{\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text);\n}\n.dsh-market-next .dsm-share-caret{\n  width: 5px;\n  height: 5px;\n  border-right: 1.4px solid currentColor;\n  border-bottom: 1.4px solid currentColor;\n  transform: rotate(45deg) translateY(-1px);\n  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n.dsh-market-next .dsm-share-caret.is-open{\n  transform: rotate(225deg) translateY(-1px);\n}\n.dsh-market-next .dsm-share-detail{\n  grid-area: detail;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid var(--dshm-line);\n}\n.dsh-market-next .dsm-share-urlrow{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.dsh-market-next .dsm-share-url{\n  min-width: 0;\n  overflow: hidden;\n  font-family: var(--dshm-mono);\n  font-size: 11.5px;\n  color: var(--dshm-text-2);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  cursor: text;\n}\n.dsh-market-next .dsm-share-url.is-closed{\n  color: var(--dshm-idle);\n}\n.dsh-market-next .dsm-share-link{\n  flex: 0 0 auto;\n  border: 0;\n  padding: 0;\n  background: transparent;\n  color: var(--dshm-accent);\n  font: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n}\n.dsh-market-next .dsm-share-link:hover{\n  text-decoration: underline;\n}\n.dsh-market-next .dsm-share-link:disabled{\n  color: var(--dshm-idle);\n  cursor: default;\n  text-decoration: none;\n}\n.dsh-market-next .dsm-share-cmd{\n  margin-top: 8px;\n  padding: 8px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 8px;\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next .dsm-share-cmd-head{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 5px;\n}\n.dsh-market-next .dsm-share-cmd-label{\n  font-size: 11.5px;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-share-cmd-pre{\n  margin: 0;\n  max-height: 96px;\n  overflow: auto;\n  font-family: var(--dshm-mono);\n  font-size: 11.5px;\n  line-height: 1.55;\n  color: var(--dshm-text-2);\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.dsh-market-next .dsm-share-items{\n  margin: 8px 0 0;\n  padding: 0;\n  max-height: 240px;\n  overflow: auto;\n  list-style: none;\n}\n.dsh-market-next .dsm-share-item{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  height: 26px;\n  padding: 0 4px;\n  border-radius: 6px;\n}\n.dsh-market-next .dsm-share-item:hover{\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next .dsm-share-item-name{\n  min-width: 0;\n  overflow: hidden;\n  font-family: var(--dshm-mono);\n  font-size: 11.5px;\n  color: var(--dshm-text-2);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-share-chip{\n  flex: 0 0 auto;\n  min-width: 64px;\n  height: 20px;\n  padding: 0 6px;\n  border-radius: 6px;\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text-3);\n  font-family: var(--dshm-mono);\n  font-size: 11px;\n  line-height: 20px;\n  text-align: center;\n}\n.dsh-market-next .dsm-share-chip--off{\n  min-width: 0;\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-share-note{\n  margin: 8px 0 0;\n  font-size: 11.5px;\n  line-height: 1.55;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-share-note.is-error{\n  color: var(--dshm-danger);\n}\n.dsh-market-next .dsm-share-menu{\n  position: absolute;\n  top: 34px;\n  right: 10px;\n  z-index: 30;\n  width: 200px;\n  padding: 4px;\n  border: 1px solid var(--dshm-line-hi);\n  border-radius: 10px;\n  background: var(--dshm-surface);\n  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.18);\n}\n.dsh-market-next .dsm-share-menu-item{\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  height: 30px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dshm-text);\n  font: inherit;\n  font-size: 12px;\n  text-align: left;\n  cursor: pointer;\n}\n.dsh-market-next .dsm-share-menu-item:hover{\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next .dsm-share-menu-item:disabled{\n  color: var(--dshm-idle);\n  background: transparent;\n  cursor: default;\n}\n.dsh-market-next .dsm-share-menu-item.is-danger{\n  color: var(--dshm-danger);\n}\n.dsh-market-next .dsm-share-menu-item.is-danger:hover{\n  background: var(--dshm-danger-soft);\n}\n.dsh-market-next .dsm-share-menu-sep{\n  height: 1px;\n  margin: 4px 6px;\n  background: var(--dshm-line);\n}\n.dsh-market-next .dsm-share-rename{\n  display: flex;\n  flex: 1 1 auto;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.dsh-market-next .dsm-share-rename-input{\n  flex: 1 1 auto;\n  min-width: 0;\n  height: 24px;\n  padding: 0 6px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 6px;\n  background: var(--dshm-bg);\n  color: var(--dshm-text);\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  outline: none;\n}\n.dsh-market-next .dsm-share-rename-input:focus{\n  border-color: var(--dshm-accent);\n}\n.dsh-market-next .dsm-share-rename-input.is-invalid{\n  border-color: var(--dshm-danger);\n}\n.dsh-market-next .dsm-share-rename-count{\n  flex: 0 0 auto;\n  font-family: var(--dshm-mono);\n  font-size: 10.5px;\n  color: var(--dshm-text-3);\n  font-variant-numeric: tabular-nums;\n}\n.dsh-market-next .dsm-share-rename-count.is-invalid{\n  color: var(--dshm-danger);\n}\n.dsh-market-next .dsm-share-warn{\n  margin: 0 0 12px;\n  padding: 8px 10px;\n  border-radius: 8px;\n  background: var(--dshm-warn-soft);\n  color: var(--dshm-warn);\n  font-size: 11.5px;\n  line-height: 1.55;\n}\n.dsh-market-next .dsm-share-field{\n  display: block;\n  margin-bottom: 12px;\n}\n.dsh-market-next .dsm-share-field-label{\n  display: block;\n  margin-bottom: 6px;\n  font-size: 11.5px;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-share-inputrow{\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.dsh-market-next .dsm-share-input{\n  flex: 1 1 auto;\n  min-width: 0;\n  height: 32px;\n  padding: 0 10px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 8px;\n  background: var(--dshm-bg);\n  color: var(--dshm-text);\n  font: inherit;\n  font-size: 13px;\n  outline: none;\n  transition: border-color 120ms ease;\n}\n.dsh-market-next .dsm-share-input::placeholder{\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-share-input:focus{\n  border-color: var(--dshm-accent);\n}\n.dsh-market-next .dsm-share-input.is-invalid{\n  border-color: var(--dshm-danger);\n}\n.dsh-market-next .dsm-share-picker{\n  margin-top: 4px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 10px;\n  overflow: hidden;\n}\n.dsh-market-next .dsm-share-picker-head{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 8px 10px;\n  border-bottom: 1px solid var(--dshm-line);\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next .dsm-share-check{\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 11.5px;\n  color: var(--dshm-text-2);\n  cursor: pointer;\n}\n.dsh-market-next .dsm-share-picker-list{\n  margin: 0;\n  padding: 4px;\n  max-height: 320px;\n  overflow: auto;\n  list-style: none;\n}\n.dsh-market-next .dsm-share-pickrow{\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  height: 40px;\n  padding: 0 8px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background-color 120ms ease;\n}\n.dsh-market-next .dsm-share-pickrow:hover{\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next .dsm-share-pickname{\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  font-size: 12.5px;\n  color: var(--dshm-text);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-share-check input,.dsh-market-next .dsm-share-pickrow input{\n  flex: 0 0 auto;\n  width: 16px;\n  height: 16px;\n  margin: 0;\n  border: 1px solid var(--dshm-line-hi);\n  border-radius: 4px;\n  background: var(--dshm-surface);\n  appearance: none;\n  cursor: pointer;\n  transition: background-color 120ms ease, border-color 120ms ease;\n}\n.dsh-market-next .dsm-share-check input:checked,.dsh-market-next .dsm-share-pickrow input:checked,.dsh-market-next .dsm-share-check input:indeterminate{\n  border-color: var(--dshm-accent);\n  background: var(--dshm-accent);\n}\n.dsh-market-next .dsm-share-check input:checked::after,.dsh-market-next .dsm-share-pickrow input:checked::after{\n  content: "";\n  display: block;\n  width: 3px;\n  height: 7px;\n  margin: 2px auto 0;\n  border-right: 1.6px solid var(--dshm-accent-text);\n  border-bottom: 1.6px solid var(--dshm-accent-text);\n  transform: rotate(45deg);\n}\n.dsh-market-next .dsm-share-check input:indeterminate::after{\n  content: "";\n  display: block;\n  width: 8px;\n  height: 1.6px;\n  margin: 6px auto 0;\n  background: var(--dshm-accent-text);\n}\n.dsh-market-next .dsm-share-check input:focus-visible,.dsh-market-next .dsm-share-pickrow input:focus-visible,.dsh-market-next .dsm-share-more:focus-visible,.dsh-market-next .dsm-share-expand:focus-visible,.dsh-market-next .dsm-share-menu-item:focus-visible,.dsh-market-next .dsm-share-link:focus-visible,.dsh-market-next .dsm-share-iconbtn:focus-visible{\n  outline: 2px solid var(--dshm-focus);\n  outline-offset: 1px;\n}\n.dsh-market-next .dsm-share-gap{\n  display: block;\n  height: 0;\n}\n@media (max-width: 720px){.dsh-market-next .dsm-share-head{\n    flex-wrap: wrap;\n    align-items: flex-start;\n    gap: 10px 12px;\n    padding: 11px 13px;\n  }\n.dsh-market-next .dsm-share-cta{\n    height: 30px;\n    padding: 0 11px;\n    font-size: 11.5px;\n  }\n.dsh-market-next .dsm-share-body{\n    padding: 10px 11px 12px;\n  }}\n@media (prefers-reduced-motion: reduce){.dsh-market-next .dsm-share-row,.dsh-market-next .dsm-share-more,.dsh-market-next .dsm-share-expand,.dsh-market-next .dsm-share-caret,.dsh-market-next .dsm-share-pickrow,.dsh-market-next .dsm-share-skeleton span,.dsh-market-next .dsm-share-cta,.dsh-market-next .dsm-share-iconbtn{\n    transition: none;\n    animation: none;\n  }}\n.dsh-market-next .dsm-share-url-actions{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 4px;\n}\n.dsh-market-next .dsm-share-url-actions .dsm-share-iconbtn{\n  width: 24px;\n  height: 24px;\n  color: var(--dshm-accent);\n}\n.dsh-market-next .dsm-share-url-actions .dsm-share-iconbtn:hover:not(:disabled){\n  color: var(--dshm-accent);\n}\n.dsh-market-next .dsm-share-state{\n  box-sizing: border-box;\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  width: 100%;\n  height: 20px;\n  padding: 0 7px;\n  border-radius: 6px;\n  font-family: var(--dshm-mono);\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-share-state::before{\n  content: "";\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.dsh-market-next .dsm-share-state--on{\n  background: var(--dshm-success-soft);\n  color: var(--dshm-success);\n}\n.dsh-market-next .dsm-share-state--off{\n  background: var(--dshm-warn-soft);\n  color: var(--dshm-warn);\n}\n.dsh-market-next .dsm-share-inputrow--multi{\n  align-items: flex-start;\n}\n.dsh-market-next .dsm-share-inputrow--multi .dsm-share-rename-count{\n  padding-top: 8px;\n}\n.dsh-market-next .dsm-share-input.dsm-share-manifesto{\n  height: auto;\n  min-height: 56px;\n  padding: 7px 10px;\n  line-height: 1.5;\n  resize: vertical;\n}\n.dsh-market-next .dsm-share-copy{\n  margin: 0 0 14px;\n  padding: 12px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 10px;\n  background: var(--dshm-surface);\n}\n.dsh-market-next .dsm-share-copy-head{\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n}\n.dsh-market-next .dsm-share-copy-title{\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--dshm-text);\n}\n.dsh-market-next .dsm-share-copy-hint{\n  margin: 3px 0 0;\n  font-size: 11px;\n  line-height: 1.55;\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-share-copy-setup{\n  flex: 0 0 auto;\n}\n.dsh-market-next .dsm-share-copy-ai{\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n.dsh-market-next .dsm-share-copy-ai-state{\n  display: inline-flex;\n  align-items: center;\n  min-height: 22px;\n  padding: 2px 8px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 999px;\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text-3);\n  font-size: 10.5px;\n  line-height: 1.4;\n}\n.dsh-market-next .dsm-share-copy-ai-state.is-on{\n  border-color: transparent;\n  background: var(--dshm-success-soft);\n  color: var(--dshm-success);\n}\n.dsh-market-next .dsm-share-copy-ai-state.is-error{\n  border-color: transparent;\n  background: var(--dshm-danger-soft);\n  color: var(--dshm-danger);\n}\n.dsh-market-next .dsm-share-copy-aipanel{\n  margin-top: 10px;\n  padding: 11px;\n  border: 1px solid var(--dshm-line-hi);\n  border-radius: 8px;\n  background: var(--dshm-bg);\n}\n.dsh-market-next .dsm-share-copy-aipanel-head{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 4px;\n}\n.dsh-market-next .dsm-share-copy-aipanel-title{\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--dshm-text);\n}\n.dsh-market-next .dsm-share-copy-aiform{\n  margin-top: 10px;\n}\n.dsh-market-next .dsm-share-copy-aiform .dsm-share-field{\n  margin-bottom: 10px;\n}\n.dsh-market-next .dsm-share-copy-keynote{\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 0 0 10px;\n  color: var(--dshm-text-3);\n  font-size: 10.5px;\n  line-height: 1.55;\n}\n.dsh-market-next .dsm-share-copy-keynote svg{\n  flex: 0 0 auto;\n  margin-top: 2px;\n}\n.dsh-market-next .dsm-share-copy-consent{\n  align-items: flex-start;\n  gap: 8px;\n  margin-bottom: 10px;\n  font-size: 11px;\n  line-height: 1.55;\n  color: var(--dshm-text-2);\n}\n.dsh-market-next .dsm-share-copy-consent input{\n  margin-top: 1px;\n}\n.dsh-market-next .dsm-share-copy-aierror{\n  margin: 0 0 10px;\n  padding: 7px 9px;\n  border-radius: 7px;\n  background: var(--dshm-danger-soft);\n  color: var(--dshm-danger);\n  font-size: 11px;\n  line-height: 1.5;\n}\n.dsh-market-next .dsm-share-copy-aiactions{\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 6px;\n}\n.dsh-market-next .dsm-share-copy-aidisable{\n  margin-right: auto;\n}\n.dsh-market-next .dsm-share-copy-loading{\n  margin: 12px 0 0;\n  color: var(--dshm-text-3);\n  font-size: 11.5px;\n}\n.dsh-market-next .dsm-share-copy-tabs{\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 10px;\n  padding-bottom: 3px;\n  overflow-x: auto;\n  scrollbar-width: thin;\n}\n.dsh-market-next .dsm-share-copy-tab{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 6px;\n  max-width: 230px;\n  min-height: 28px;\n  padding: 3px 7px 3px 9px;\n  border: 1px solid var(--dshm-line);\n  border-radius: 8px;\n  background: var(--dshm-bg);\n  color: var(--dshm-text-2);\n  font: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n  transition: border-color 120ms ease, background-color 120ms ease;\n}\n.dsh-market-next .dsm-share-copy-tab:hover{\n  background: var(--dshm-surface-2);\n}\n.dsh-market-next .dsm-share-copy-tab.is-active{\n  border-color: var(--dshm-accent);\n  background: var(--dshm-accent-soft);\n  color: var(--dshm-text);\n}\n.dsh-market-next .dsm-share-copy-tab:focus-visible{\n  outline: 2px solid var(--dshm-focus);\n  outline-offset: 1px;\n}\n.dsh-market-next .dsm-share-copy-tabname{\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-share-copy-source{\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  padding: 2px 5px;\n  border-radius: 4px;\n  font-size: 9.5px;\n  font-weight: 600;\n  line-height: 1.25;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-share-copy-source.is-template{\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text-3);\n}\n.dsh-market-next .dsm-share-copy-source.is-ai{\n  background: var(--dshm-success-soft);\n  color: var(--dshm-success);\n}\n.dsh-market-next .dsm-share-copy-source.is-manual{\n  background: var(--dshm-accent-soft);\n  color: var(--dshm-accent-text);\n}\n.dsh-market-next .dsm-share-copy-editor{\n  margin-top: 8px;\n  padding-top: 10px;\n  border-top: 1px dashed var(--dshm-line);\n}\n.dsh-market-next .dsm-share-copy-editor-head{\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n.dsh-market-next .dsm-share-copy-for{\n  min-width: 0;\n  overflow: hidden;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--dshm-text);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dsh-market-next .dsm-share-copy-editor .dsm-share-field{\n  margin-bottom: 9px;\n}\n.dsh-market-next .dsm-share-copy-reason{\n  min-height: 52px;\n}\n.dsh-market-next .dsm-share-copy-actions{\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n.dsh-market-next .dsm-share-copy-ai-btn{\n  margin-left: auto;\n}\n.dsh-market-next .dsm-share-copy-status{\n  margin: 8px 0 0;\n  padding: 7px 9px;\n  border-radius: 7px;\n  background: var(--dshm-surface-2);\n  color: var(--dshm-text-2);\n  font-size: 11px;\n  line-height: 1.5;\n}\n.dsh-market-next .dsm-share-copy-status.is-ok{\n  background: var(--dshm-success-soft);\n  color: var(--dshm-success);\n}\n.dsh-market-next .dsm-share-copy-status.is-warn{\n  background: var(--dshm-warn-soft);\n  color: var(--dshm-warn);\n}\n@media (max-width: 520px){.dsh-market-next .dsm-share-copy{\n      padding: 10px;\n    }\n.dsh-market-next .dsm-share-copy-head{\n      flex-wrap: wrap;\n    }\n.dsh-market-next .dsm-share-copy-aiactions .dsm-acc-btn{\n      flex: 1 1 auto;\n    }\n.dsh-market-next .dsm-share-copy-aidisable{\n      flex-basis: 100%;\n      margin-right: 0;\n    }\n.dsh-market-next .dsm-share-copy-ai-btn{\n      margin-left: 0;\n    }}\n@media (prefers-reduced-motion: reduce){.dsh-market-next .dsm-share-copy-tab{\n      transition: none;\n    }}';

    // src/plugin/share-list.tsx
    var import_jsx_runtime12 = require("react/jsx-runtime");
    var COPY_FLASH_MS = 1600;
    function stampOf(iso) {
      const at = new Date(iso);
      if (Number.isNaN(at.getTime())) return iso;
      const locale = getLang() === "zh" ? "zh-CN" : "en-US";
      return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(at);
    }
    function titleOf(row) {
      if (row.label !== null && row.label.trim() !== "") return row.label;
      return t(ACC.rowFallback, {
        time: stampOf(row.frozenAt),
        n: String(row.itemCount),
        total: String(row.itemCount)
      });
    }
    function labelLength(value) {
      return Array.from(value).length;
    }
    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return false;
      }
    }
    function ShareList({ className, commandOf }) {
      const account = useAccount();
      const [openCode, setOpenCode] = (0, import_react16.useState)(null);
      const [menuId, setMenuId] = (0, import_react16.useState)(null);
      const [renamingId, setRenamingId] = (0, import_react16.useState)(null);
      const [copied, setCopied] = (0, import_react16.useState)(null);
      const [created, setCreated] = (0, import_react16.useState)(null);
      const flash = (0, import_react16.useRef)(null);
      const limitReached = shareLimitReached();
      (0, import_react16.useEffect)(() => {
        if (typeof document === "undefined") return;
        if (document.querySelector("style[data-dsh-market-share]") !== null) return;
        const node = document.createElement("style");
        node.setAttribute("data-dsh-market-share", "");
        node.textContent = share_default;
        document.head.appendChild(node);
      }, []);
      (0, import_react16.useEffect)(() => {
        return () => {
          if (flash.current !== null) clearTimeout(flash.current);
        };
      }, []);
      (0, import_react16.useEffect)(() => {
        if (menuId === null) return;
        const close = () => {
          setMenuId(null);
        };
        document.addEventListener("mousedown", close);
        return () => {
          document.removeEventListener("mousedown", close);
        };
      }, [menuId]);
      const flashCopy = (key) => {
        setCopied(key);
        if (flash.current !== null) clearTimeout(flash.current);
        flash.current = setTimeout(() => {
          setCopied(null);
        }, COPY_FLASH_MS);
      };
      const copyInto = async (key, text) => {
        if (text === "") return;
        if (await copyText(text)) flashCopy(key);
      };
      const failure = account.sharesError;
      const firstLoad = !account.sharesLoaded && account.shares.length === 0;
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: className === void 0 ? "dsm-share" : "dsm-share " + className, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { className: "dsm-share-title", children: t(ACC.listTitle) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-lead", children: t(ACC.listLead) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
            "button",
            {
              type: "button",
              className: "dsm-share-cta",
              disabled: limitReached || account.sharesBusy,
              onClick: () => {
                openShareDialog({ kind: "create" });
              },
              children: [
                account.sharesBusy ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconSpinner, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconPlus, { size: 14, strokeWidth: 1.8 }),
                t(ACC.newLink)
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-body", children: [
          limitReached && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-limit", role: "status", children: t(ACC.limit) }),
          failure !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "dsm-share-error", role: "alert", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t(failure.key, failure.vars) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-share-retry",
                onClick: () => {
                  void refreshShares();
                },
                children: t(ACC.retry)
              }
            )
          ] }),
          firstLoad ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-skeleton", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {}),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {})
          ] }) : account.shares.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-empty", children: t(ACC.listEmpty) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { className: "dsm-share-list", children: account.shares.map((row) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            ShareRowCard,
            {
              row,
              busy: account.shareBusyId === row.id,
              expanded: openCode === row.code,
              copied,
              renaming: renamingId === row.id,
              menuOpen: menuId === row.id,
              items: account.shareItems[row.code],
              itemsBusy: account.shareItemsBusy === row.code,
              itemsError: account.shareItemsError !== null && account.shareItemsError.code === row.code ? account.shareItemsError.error : null,
              commandOf,
              onMenu: () => {
                setMenuId(menuId === row.id ? null : row.id);
              },
              onExpand: () => {
                if (openCode === row.code) {
                  setOpenCode(null);
                  return;
                }
                setOpenCode(row.code);
                void loadShareItems(row.code);
              },
              onRename: () => {
                setRenamingId(row.id);
                setMenuId(null);
              },
              onRenameDone: () => {
                setRenamingId(null);
              },
              onCopy: copyInto
            },
            row.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          ShareDialogs,
          {
            onCreated: (row) => {
              setCreated(row);
            }
          }
        ),
        created !== null && created.url !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          ShareCreatedDialog,
          {
            url: created.url,
            onCopy: () => {
              if (created.url !== null) void copyInto("created", created.url);
            },
            onClose: () => {
              setCreated(null);
            }
          }
        )
      ] });
    }
    function ShareRowCard({
      row,
      busy,
      expanded,
      copied,
      renaming,
      menuOpen,
      items,
      itemsBusy,
      itemsError,
      commandOf,
      onMenu,
      onExpand,
      onRename,
      onRenameDone,
      onCopy
    }) {
      const headingId = (0, import_react16.useId)();
      const command = commandOf(items ?? []);
      const linkCopied = copied === row.id + ":link";
      const commandCopied = copied === row.id + ":command";
      const views = row.views === 0 ? t(ACC.noViews) : t(ACC.browse, { n: String(row.views) });
      const installs = t(ACC.installCount, { n: String(row.installs) });
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { className: "dsm-share-row" + (row.enabled ? "" : " is-closed") + (busy ? " is-busy" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-row-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-row-titleline", children: [
            renaming ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenameField, { row, onDone: onRenameDone }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h4", { id: headingId, className: "dsm-share-row-title", title: titleOf(row), children: titleOf(row) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsm-share-pill" + (row.enabled ? " is-open" : " is-closed"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-dot", "aria-hidden": "true" }),
              row.enabled ? t(ACC.stateOpen) : t(ACC.stateClosed)
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-share-more",
                "aria-haspopup": "menu",
                "aria-expanded": menuOpen,
                "aria-label": t(ACC.menu),
                disabled: busy,
                onMouseDown: (event) => {
                  event.stopPropagation();
                },
                onClick: onMenu,
                children: "⋯"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "dsm-share-row-meta", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t(ACC.rowCount, { n: String(row.itemCount) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { "aria-hidden": "true", children: "·" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t(ACC.revision, { n: String(row.revision) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { "aria-hidden": "true", children: "·" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t(ACC.frozenAt, { time: stampOf(row.frozenAt) }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "dsm-share-row-stats", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: views }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { "aria-hidden": "true", children: "·" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: installs }),
            !row.enabled && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-row-hint", children: t(ACC.reopenHint) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-row-actions", children: [
          row.enabled ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-share-iconbtn",
                "aria-label": linkCopied ? t(ACC.copiedFlash) : t(ACC.copyLink),
                title: linkCopied ? t(ACC.copiedFlash) : t(ACC.copyLink),
                disabled: row.url === null,
                onClick: () => {
                  void onCopy(row.id + ":link", row.url ?? "");
                },
                children: linkCopied ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconCheck, { size: 14, strokeWidth: 1.8 }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconCopy, { size: 14, strokeWidth: 1.6 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-share-iconbtn",
                "aria-label": t(ACC.openLink),
                title: t(ACC.openLink),
                disabled: row.url === null,
                onClick: () => {
                  window.open(row.url ?? "", "_blank", "noopener,noreferrer");
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconExternalLink, { size: 14, strokeWidth: 1.6 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-share-iconbtn",
                "aria-label": t(ACC.update),
                title: t(ACC.update),
                disabled: busy,
                onClick: () => {
                  openShareDialog({ kind: "update", id: row.id });
                },
                children: busy ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconSpinner, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconRefreshCw, { size: 14, strokeWidth: 1.6 })
              }
            )
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
            "button",
            {
              type: "button",
              className: "dsm-acc-btn dsm-acc-btn--primary",
              disabled: busy,
              onClick: () => {
                openShareDialog({ kind: "close", id: row.id });
              },
              children: [
                busy && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconSpinner, { size: 13 }),
                t(ACC.reopen)
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
            "button",
            {
              type: "button",
              className: "dsm-share-expand",
              "aria-expanded": expanded,
              onClick: onExpand,
              children: [
                expanded ? t(ACC.collapse) : t(ACC.expand, { n: String(row.itemCount) }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-caret" + (expanded ? " is-open" : ""), "aria-hidden": "true" })
              ]
            }
          )
        ] }),
        expanded && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-detail", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-urlrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("code", { className: "dsm-share-url" + (row.enabled ? "" : " is-closed"), children: row.url ?? "—" }),
            row.enabled && row.url !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-share-link",
                onClick: () => {
                  void onCopy(row.id + ":link", row.url ?? "");
                },
                children: linkCopied ? t(ACC.copiedFlash) : t(ACC.copyLink)
              }
            )
          ] }),
          items !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-cmd", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-cmd-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-cmd-label", children: t(ACC.copyCommand) }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsm-share-link",
                    onClick: () => {
                      void onCopy(row.id + ":command", command);
                    },
                    children: commandCopied ? t(ACC.copiedFlash) : t(ACC.copyCommand)
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("pre", { className: "dsm-share-cmd-pre", children: command })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { className: "dsm-share-items", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { className: "dsm-share-item", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-item-name", children: item.name }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                "span",
                {
                  className: "dsm-share-state " + (item.enabled ? "dsm-share-state--on" : "dsm-share-state--off"),
                  children: t(item.enabled ? "enabled" : "disabled")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-chip", children: item.version })
            ] }, item.name)) })
          ] }) : itemsBusy ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-note", children: t(ACC.loadingList) }) : itemsError !== null ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-note is-error", role: "alert", children: t(itemsError.key, itemsError.vars) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-note", children: t(ACC.itemsGone) })
        ] }),
        menuOpen && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
          "div",
          {
            className: "dsm-share-menu",
            role: "menu",
            "aria-labelledby": headingId,
            onMouseDown: (event) => {
              event.stopPropagation();
            },
            children: [
              row.url !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  className: "dsm-share-menu-item",
                  onClick: () => {
                    window.open(row.url ?? "", "_blank", "noopener,noreferrer");
                    onMenu();
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconExternalLink, { size: 14, strokeWidth: 1.6 }),
                    t(ACC.shareOpen)
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  className: "dsm-share-menu-item",
                  disabled: items === void 0 || command === "",
                  title: items === void 0 ? t(ACC.itemsGone) : void 0,
                  onClick: () => {
                    void onCopy(row.id + ":command", command);
                    onMenu();
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconCopy, { size: 14, strokeWidth: 1.6 }),
                    t(ACC.copyCommand)
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  className: "dsm-share-menu-item",
                  disabled: row.url === null,
                  title: row.url === null ? t(ACC.reopenHint) : void 0,
                  onClick: () => {
                    onMenu();
                    void openShareCard(row.code);
                  },
                  children: t("shareCardOpen")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  className: "dsm-share-menu-item",
                  onClick: onRename,
                  children: t(ACC.rename)
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  className: "dsm-share-menu-item",
                  onClick: () => {
                    openShareDialog({ kind: "create", id: row.id });
                    onMenu();
                  },
                  children: t(ACC.saveAs)
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "dsm-share-menu-sep", role: "separator" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  className: "dsm-share-menu-item",
                  onClick: () => {
                    openShareDialog({ kind: "close", id: row.id });
                    onMenu();
                  },
                  children: row.enabled ? t(ACC.closeAction) : t(ACC.reopen)
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  className: "dsm-share-menu-item is-danger",
                  onClick: () => {
                    openShareDialog({ kind: "delete", id: row.id });
                    onMenu();
                  },
                  children: t(ACC.remove)
                }
              )
            ]
          }
        )
      ] });
    }
    function RenameField({ row, onDone }) {
      const [draft, setDraft] = (0, import_react16.useState)(row.label ?? "");
      const done = (0, import_react16.useRef)(false);
      const abandoned = (0, import_react16.useRef)(false);
      const length = labelLength(draft);
      const tooLong = length > MAX_SHARE_LABEL;
      const finish = () => {
        if (done.current) return;
        done.current = true;
        onDone();
      };
      const commit = () => {
        if (abandoned.current || tooLong) {
          finish();
          return;
        }
        const next = draft.trim();
        finish();
        if (next === (row.label ?? "")) return;
        void renameShare(row.id, next === "" ? null : next);
      };
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsm-share-rename", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "input",
          {
            className: "dsm-share-rename-input" + (tooLong ? " is-invalid" : ""),
            value: draft,
            autoFocus: true,
            "aria-label": t(ACC.rename),
            "aria-invalid": tooLong,
            onChange: (event) => {
              setDraft(event.target.value);
            },
            onKeyDown: (event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                commit();
                return;
              }
              if (event.key === "Escape") {
                event.preventDefault();
                abandoned.current = true;
                finish();
              }
            },
            onBlur: commit
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsm-share-rename-count" + (tooLong ? " is-invalid" : ""), children: [
          length,
          "/",
          MAX_SHARE_LABEL
        ] })
      ] });
    }
    function ShareDialogs({ onCreated }) {
      const account = useAccount();
      const dialog = account.shareDialog;
      if (dialog === null) return null;
      const row = dialog.id === void 0 ? null : account.shares.find((candidate) => candidate.id === dialog.id) ?? null;
      const busy = row !== null && account.shareBusyId === row.id;
      if (dialog.kind === "create") {
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ShareSelectDialog, { mode: "create", row, onCreated });
      }
      if (row === null) return null;
      if (dialog.kind === "update") {
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ShareSelectDialog, { mode: "update", row, onCreated });
      }
      if (dialog.kind === "delete") {
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          ConfirmDialog2,
          {
            title: t(ACC.removeTitle),
            body: t(ACC.removeBody),
            primary: t(ACC.remove),
            danger: true,
            busy,
            onCancel: closeShareDialog,
            onConfirm: () => {
              void (async () => {
                await deleteShare(row.id);
                closeShareDialog();
              })();
            }
          }
        );
      }
      if (dialog.kind === "close") {
        const opening = !row.enabled;
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          ConfirmDialog2,
          {
            title: opening ? t(ACC.reopen) : t(ACC.closeTitle),
            body: opening ? t(ACC.reopenHint) : t(ACC.closeBody),
            primary: opening ? t(ACC.reopen) : t(ACC.closeAction),
            busy,
            onCancel: closeShareDialog,
            onConfirm: () => {
              void (async () => {
                const ok = await toggleShare(row.id, opening);
                if (ok) closeShareDialog();
              })();
            }
          }
        );
      }
      return null;
    }
    function ConfirmDialog2({ title, body, primary, danger = false, busy, onCancel, onConfirm }) {
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        AccountModal,
        {
          title,
          lead: body,
          busy,
          onClose: onCancel,
          footer: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: onCancel, disabled: busy, children: t(ACC.closeDialog) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn " + (danger ? "dsm-acc-btn--danger" : "dsm-acc-btn--primary"),
                onClick: onConfirm,
                disabled: busy,
                children: [
                  busy && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconSpinner, { size: 13 }),
                  primary
                ]
              }
            )
          ] }),
          children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-gap" })
        }
      );
    }
    function ShareSelectDialog({ mode, row, onCreated }) {
      const manifest = shareableItems();
      const snapshot3 = row === null ? void 0 : frozenItemsOf(row.code);
      const [picked, setPicked] = (0, import_react16.useState)(null);
      const [label, setLabel] = (0, import_react16.useState)(row === null ? "" : row.label ?? "");
      const [manifesto, setManifesto] = (0, import_react16.useState)(row === null ? "" : row.manifesto ?? "");
      const [busy, setBusy] = (0, import_react16.useState)(false);
      const allBox = (0, import_react16.useRef)(null);
      const code = row === null ? null : row.code;
      (0, import_react16.useEffect)(() => {
        void (async () => {
          await ensureShareManifest();
          if (mode === "update" && code !== null) await loadShareItems(code);
        })();
      }, [mode, code]);
      const catalogue = [];
      const seen = /* @__PURE__ */ new Set();
      for (const entry of manifest) {
        seen.add(entry.name.toLowerCase());
        catalogue.push({ name: entry.name, version: entry.version, enabled: entry.enabled !== false });
      }
      for (const entry of snapshot3 ?? []) {
        if (seen.has(entry.name.toLowerCase())) continue;
        catalogue.push({ name: entry.name, version: entry.version, enabled: entry.enabled !== false });
      }
      catalogue.sort((left, right) => Number(right.enabled) - Number(left.enabled));
      const enabledNames = catalogue.filter((entry) => entry.enabled).map((entry) => entry.name);
      const initial = picked ?? enabledNames;
      const chosen = new Set(initial);
      const all = enabledNames.length > 0 && enabledNames.every((name) => chosen.has(name));
      const length = labelLength(label);
      const tooLong = length > MAX_SHARE_LABEL;
      const manifestoLength = shareManifestoLength(manifesto);
      const manifestoTooLong = manifestoLength > MAX_SHARE_MANIFESTO;
      (0, import_react16.useEffect)(() => {
        const node = allBox.current;
        if (node === null) return;
        const pickedEnabled = enabledNames.filter((name) => chosen.has(name)).length;
        node.indeterminate = pickedEnabled > 0 && pickedEnabled < enabledNames.length;
      });
      const toggle2 = (name) => {
        setPicked(chosen.has(name) ? initial.filter((value) => value !== name) : [...initial, name]);
      };
      const toggleAll = () => {
        setPicked(all ? initial.filter((name) => !enabledNames.includes(name)) : [...initial, ...enabledNames.filter((name) => !chosen.has(name))]);
      };
      const submit = async () => {
        if (initial.length === 0 || tooLong || manifestoTooLong || busy) return;
        setBusy(true);
        const clean = label.trim();
        const nextLabel = clean === "" ? null : clean;
        const cleanManifesto = manifesto.replace(/\r\n?/g, "\n").trim();
        const nextManifesto = cleanManifesto === "" ? null : cleanManifesto;
        if (mode === "update" && row !== null) {
          const changed = nextLabel !== (row.label === "" ? null : row.label);
          const manifestoChanged = nextManifesto !== (row.manifesto ?? null);
          const ok = await updateShareItems(
            row.id,
            initial.slice(),
            changed ? nextLabel : void 0,
            manifestoChanged ? nextManifesto : void 0
          );
          setBusy(false);
          if (ok) closeShareDialog();
          return;
        }
        const onlyEnabled = initial.length === enabledNames.length && initial.every((name) => enabledNames.includes(name));
        const created = await createShareLink(onlyEnabled ? null : initial.slice(), nextLabel, nextManifesto);
        setBusy(false);
        if (created === null) return;
        closeShareDialog();
        onCreated(created);
      };
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
        AccountModal,
        {
          title: mode === "update" ? t(ACC.updateTitle) : t(ACC.selectTitle),
          busy,
          onClose: closeShareDialog,
          footer: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: closeShareDialog, disabled: busy, children: t(ACC.closeDialog) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn dsm-acc-btn--primary",
                disabled: initial.length === 0 || tooLong || manifestoTooLong || busy,
                onClick: () => {
                  void submit();
                },
                children: [
                  busy && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconSpinner, { size: 13 }),
                  mode === "update" ? t(ACC.update) : t(ACC.newLink)
                ]
              }
            )
          ] }),
          children: [
            mode === "update" && row !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-warn", children: t(ACC.updateBody, {
              n: String(initial.length),
              from: String(row.revision),
              to: String(row.revision + 1)
            }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "dsm-share-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-field-label", children: t(ACC.selectName) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsm-share-inputrow", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "input",
                  {
                    className: "dsm-share-input" + (tooLong ? " is-invalid" : ""),
                    value: label,
                    placeholder: t(ACC.selectNameHint),
                    disabled: busy,
                    "aria-invalid": tooLong,
                    onChange: (event) => {
                      setLabel(event.target.value);
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsm-share-rename-count" + (tooLong ? " is-invalid" : ""), children: [
                  length,
                  "/",
                  MAX_SHARE_LABEL
                ] })
              ] })
            ] }),
            tooLong && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-note is-error", role: "alert", children: t(ACC.nameTooLong) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "dsm-share-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-field-label", children: t(ACC.selectManifesto) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsm-share-inputrow dsm-share-inputrow--multi", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "textarea",
                  {
                    className: "dsm-share-input dsm-share-manifesto" + (manifestoTooLong ? " is-invalid" : ""),
                    value: manifesto,
                    rows: 2,
                    placeholder: t(ACC.selectManifestoHint),
                    disabled: busy,
                    "aria-invalid": manifestoTooLong,
                    onChange: (event) => {
                      setManifesto(event.target.value.replace(/\r\n?/g, "\n"));
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsm-share-rename-count" + (manifestoTooLong ? " is-invalid" : ""), children: [
                  manifestoLength,
                  "/",
                  MAX_SHARE_MANIFESTO
                ] })
              ] })
            ] }),
            manifestoTooLong && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-note is-error", role: "alert", children: t(ACC.manifestoTooLong) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-picker", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsm-share-picker-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "dsm-share-check", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                    "input",
                    {
                      ref: allBox,
                      type: "checkbox",
                      checked: all,
                      disabled: busy || catalogue.length === 0,
                      onChange: toggleAll
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t(ACC.selectedCount, { n: String(initial.length) }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsm-share-link",
                    onClick: toggleAll,
                    disabled: busy || catalogue.length === 0,
                    children: all ? t(ACC.pickNone) : t(ACC.pickAll)
                  }
                )
              ] }),
              catalogue.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-empty", children: t(ACC.selectEmpty) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { className: "dsm-share-picker-list", children: catalogue.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "dsm-share-pickrow", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: chosen.has(entry.name),
                    disabled: busy,
                    onChange: () => {
                      toggle2(entry.name);
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-pickname", title: entry.name, children: entry.name }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "span",
                  {
                    className: "dsm-share-state " + (entry.enabled ? "dsm-share-state--on" : "dsm-share-state--off"),
                    children: t(entry.enabled ? "enabled" : "disabled")
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-share-chip", children: entry.version })
              ] }) }, entry.name)) })
            ] }),
            initial.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsm-share-note is-error", children: t(ACC.selectMin) })
          ]
        }
      );
    }

    // src/shared/install-command.ts
    function installCommandOf(items) {
      const lines = [];
      for (const item of items) {
        const name = item.name.trim();
        const version = item.version.trim();
        if (name === "" || version === "") continue;
        lines.push("dsh plugin add " + name + "@" + version);
      }
      return lines.join("\n");
    }

    // src/plugin/account-page.tsx
    var import_jsx_runtime13 = require("react/jsx-runtime");
    var KIND_LABEL = {
      add: ACC.kindAdd,
      remove: ACC.kindRemove,
      version: ACC.kindVersion,
      enable: ACC.kindEnable,
      disable: ACC.kindDisable,
      favorite: ACC.kindFavorite,
      "local-only": ACC.kindLocalOnly,
      same: ACC.kindSame
    };
    var HOLD_LABEL = {
      "machine-local": ACC.holdMachineLocal,
      "awaiting-upload": ACC.holdAwaiting,
      "cloud-deleted": ACC.holdCloudDeleted,
      downgrade: ACC.holdDowngrade
    };
    function when(iso) {
      if (iso === null) return "—";
      const at = Date.parse(iso);
      if (!Number.isFinite(at)) return "—";
      return new Intl.DateTimeFormat(getLang() === "zh" ? "zh-CN" : "en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(at));
    }
    function Switch({
      label,
      on,
      disabled = false,
      onChange
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "button",
        {
          type: "button",
          role: "switch",
          "aria-checked": on,
          "aria-label": label,
          disabled,
          className: "dsm-acc-switch" + (on ? " is-on" : ""),
          onClick: () => onChange(!on),
          children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-switch-dot", "aria-hidden": "true" })
        }
      );
    }
    function DiffLine({ row, onToggle }) {
      const label = t(KIND_LABEL[row.kind]);
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { className: "dsm-acc-row" + (row.actionable ? "" : " is-static") + (row.conflict ? " is-conflict" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("label", { className: "dsm-acc-row-check", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "input",
          {
            type: "checkbox",
            checked: row.selected,
            disabled: !row.actionable,
            onChange: (event) => onToggle(row.id, event.target.checked),
            "aria-label": label + " " + row.name
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-row-name", children: row.name }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-tag dsm-acc-tag--" + row.kind, children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dsm-acc-row-version", children: [
          row.local?.version !== void 0 && row.local.version !== "" ? row.local.version : "—",
          row.remote !== void 0 && row.remote.version !== row.local?.version ? " → " + row.remote.version : ""
        ] }),
        row.conflict && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-tag dsm-acc-tag--conflict", children: t(ACC.conflictTag) }),
        row.hold !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-hint dsm-acc-row-hold", children: t(HOLD_LABEL[row.hold]) })
      ] });
    }
    function DeviceLine({ device, onRemove }) {
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { className: "dsm-acc-device" + (device.current ? " is-current" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dsm-acc-device-name", children: [
          device.name,
          device.current && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-tag", children: t(ACC.deviceCurrent) }),
          device.publicComputer && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-tag dsm-acc-tag--warn", children: t(ACC.devicePublic) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-device-seen", children: t(ACC.deviceSeen, { when: when(device.lastSeenAt) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--ghost", onClick: onRemove, children: t(ACC.deviceRemove) })
      ] });
    }
    function AccountPage({ controller, favorites }) {
      const account = useAccount({ controller, favorites });
      const { login, sync } = account;
      const [method, setMethod] = (0, import_react17.useState)("github");
      const [email, setEmail] = (0, import_react17.useState)("");
      const [showDiff, setShowDiff] = (0, import_react17.useState)(false);
      const [deleteOpen, setDeleteOpen] = (0, import_react17.useState)(false);
      const [conflictOpen, setConflictOpen] = (0, import_react17.useState)(false);
      const [removeTarget, setRemoveTarget] = (0, import_react17.useState)(null);
      const [busy, setBusy] = (0, import_react17.useState)(null);
      const devicesBox = (0, import_react17.useRef)(null);
      (0, import_react17.useEffect)(() => {
        if (sync.conflict) setConflictOpen(true);
      }, [sync.conflict]);
      const onToggle = (0, import_react17.useCallback)((id, next) => {
        toggleRow(id, next);
      }, []);
      const errorText = login.error === null ? null : login.error === "email-invalid" ? t(ACC.emailInvalid) : t(ACC.loginFailed, { msg: login.error });
      const cloudBase = account.cloudBase;
      const cloudInfo = describeCloudBase(cloudBase.url);
      const cloudMismatch = account.sessionBaseUrl !== null && account.sessionBaseUrl !== cloudBase.url;
      const renderBase = () => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-connect", id: "dsm-acc-base", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-connect-label", children: t(ACC.connectLabel) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-connect-tag" + (cloudInfo.official ? "" : " is-warn"), children: cloudInfo.official ? t(ACC.baseOfficial) : t(ACC.baseCustom) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("code", { className: "dsm-acc-connect-url", children: cloudBase.url }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-connect-hint", children: t(ACC.baseHint) })
        ] }),
        cloudBase.source === "invalid" && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-note dsm-acc-note--warn", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconWarning, { size: 13, strokeWidth: 1.6 }),
          " ",
          t(ACC.baseInvalidStored)
        ] }),
        cloudInfo.insecure && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-note dsm-acc-note--warn", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconWarning, { size: 13, strokeWidth: 1.6 }),
          " ",
          t(ACC.baseInsecure)
        ] }),
        cloudMismatch && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-note dsm-acc-note--danger", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconWarning, { size: 13, strokeWidth: 1.6 }),
          " ",
          t(ACC.baseMismatch)
        ] })
      ] });
      const renderWaiting = () => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-pane", "aria-live": "polite", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-pane-title", children: login.provider === "email" ? t(ACC.waitingEmail) : t(ACC.waitingGithub) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-pane-lead", children: login.email === null ? t(ACC.waitingPolling) : t(ACC.emailSent, { email: login.email }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-pane-note", children: t(ACC.waitingExpires, { when: when(login.expiresAt) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-actions", children: [
          login.authorizeUrl !== null && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("a", { className: "dsm-acc-btn", href: login.authorizeUrl, target: "_blank", rel: "noopener noreferrer", children: [
            t(ACC.waitingOpen),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconExternal, { size: 13, strokeWidth: 1.6 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--ghost", onClick: cancelLogin, children: t(ACC.waitingCancel) })
        ] })
      ] });
      const renderGithub = () => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-pane", role: "tabpanel", id: "dsm-acc-pane-github", "aria-labelledby": "dsm-acc-tab-github", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-pane-lead", children: t(ACC.githubLead) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
          "button",
          {
            type: "button",
            className: "dsm-acc-btn dsm-acc-btn--primary dsm-acc-btn--block dsm-acc-btn--lg",
            disabled: login.step === "github",
            onClick: () => void startGithubLogin(),
            children: [
              login.step === "github" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconSpinner, { size: 15, className: "dsm-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconGithub, { size: 15 }),
              t(ACC.loginGithub)
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-pane-note", children: t(ACC.githubNote) })
      ] });
      const renderEmail = () => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
        "form",
        {
          className: "dsm-acc-pane",
          role: "tabpanel",
          id: "dsm-acc-pane-email",
          "aria-labelledby": "dsm-acc-tab-email",
          onSubmit: (event) => {
            event.preventDefault();
            void startEmailLogin(email);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "dsm-acc-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-field-label", children: t(ACC.emailLabel) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dsm-acc-input-wrap", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconMail, { size: 14, strokeWidth: 1.6 }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                  "input",
                  {
                    className: "dsm-acc-input",
                    type: "email",
                    value: email,
                    placeholder: t(ACC.emailPlaceholder),
                    onChange: (event) => setEmail(event.target.value),
                    autoComplete: "email",
                    disabled: login.step !== "idle"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
              "button",
              {
                type: "submit",
                className: "dsm-acc-btn dsm-acc-btn--primary dsm-acc-btn--block dsm-acc-btn--lg",
                disabled: login.step !== "idle" || email.trim() === "",
                children: [
                  login.step === "email" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconSpinner, { size: 15, className: "dsm-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconMail, { size: 15, strokeWidth: 1.6 }),
                  t(ACC.emailSend)
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-pane-note", children: t(ACC.emailNote) })
          ]
        }
      );
      const renderLogin = () => {
        const waiting = login.step === "waiting";
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "dsm-acc-hero", "aria-labelledby": "dsm-acc-hero-title", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-ink", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("svg", { className: "dsm-acc-orbit", viewBox: "0 0 200 200", fill: "none", "aria-hidden": "true", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "100", cy: "100", r: "96", stroke: "currentColor", strokeOpacity: ".35" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "100", cy: "100", r: "74", stroke: "currentColor", strokeOpacity: ".45", strokeDasharray: "1 7" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "100", cy: "100", r: "52", stroke: "currentColor", strokeOpacity: ".55" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "100", cy: "100", r: "30", stroke: "currentColor", strokeOpacity: ".7" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "100", cy: "26", r: "3", fill: "currentColor", fillOpacity: ".9" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "152", cy: "100", r: "2.4", fill: "currentColor", fillOpacity: ".8" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "100", cy: "174", r: "2", fill: "currentColor", fillOpacity: ".6" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-ink-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-ink-mark", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M6 4h6.5a8 8 0 0 1 0 16H6V4Z", stroke: "currentColor", strokeWidth: "2" }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M10.5 9h2a3 3 0 0 1 0 6h-2V9Z", fill: "currentColor", fillOpacity: ".6" })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "DSH.so Account" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-ink-body", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("h3", { className: "dsm-acc-ink-title", id: "dsm-acc-hero-title", children: [
                t(ACC.heroLine1),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
                t(ACC.heroLine2),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("em", { children: t(ACC.heroLine2Em) }),
                t(ACC.heroPunct)
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-ink-lead", children: t(ACC.heroLead) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("ul", { className: "dsm-acc-feats", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-feat-ic", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconDownload, { size: 13, strokeWidth: 1.7 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: t(ACC.featSync) }),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.featSyncDesc) })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-feat-ic", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconLaptop, { size: 13, strokeWidth: 1.7 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: t(ACC.featRestore) }),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.featRestoreDesc) })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-feat-ic", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconShield, { size: 13, strokeWidth: 1.7 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: t(ACC.featDevices) }),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.featDevicesDesc) })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-ink-foot", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-ink-dot", "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
                t(ACC.connectLabel),
                " · ",
                cloudInfo.official ? t(ACC.baseOfficial) : t(ACC.baseCustom)
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-ink-url", children: cloudBase.url })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-auth", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-auth-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-auth-eyebrow", children: t(ACC.authEyebrow) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dsm-acc-auth-secure", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconShield, { size: 11, strokeWidth: 1.8 }),
                t(ACC.authSecure)
              ] })
            ] }),
            waiting ? renderWaiting() : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-seg", role: "tablist", "aria-label": t(ACC.authEyebrow), children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    id: "dsm-acc-tab-github",
                    "aria-selected": method === "github",
                    "aria-controls": "dsm-acc-pane-github",
                    tabIndex: method === "github" ? 0 : -1,
                    className: "dsm-acc-seg-btn",
                    onClick: () => setMethod("github"),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconGithub, { size: 14 }),
                      t(ACC.methodGithub)
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    id: "dsm-acc-tab-email",
                    "aria-selected": method === "email",
                    "aria-controls": "dsm-acc-pane-email",
                    tabIndex: method === "email" ? 0 : -1,
                    className: "dsm-acc-seg-btn",
                    onClick: () => setMethod("email"),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconMail, { size: 14, strokeWidth: 1.7 }),
                      t(ACC.methodEmail)
                    ]
                  }
                )
              ] }),
              method === "github" ? renderGithub() : renderEmail()
            ] }),
            errorText !== null && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-note dsm-acc-note--danger", role: "alert", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconWarning, { size: 13, strokeWidth: 1.6 }),
              " ",
              errorText
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-auth-foot", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-foot-copy", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: t(ACC.publicComputer) }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.publicComputerHint) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Switch, { label: t(ACC.publicComputer), on: account.publicComputer, onChange: setPublicComputer })
            ] })
          ] })
        ] });
      };
      const renderIdentity = () => {
        const handle = account.user?.handle ?? "";
        const initial = handle.slice(0, 1).toUpperCase();
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "dsm-acc-band", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-avatar", "aria-hidden": "true", children: initial === "" ? "·" : initial }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-ident", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-ident-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { className: "dsm-acc-handle", children: handle === "" ? "—" : handle }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-pill", children: t(ACC.identityTitle) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-ident-meta", children: [
              account.user?.email ?? t(ACC.identityNoEmail),
              " · ",
              t(ACC.identityJoined),
              " ",
              when(account.user?.createdAt ?? null)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "button",
            {
              type: "button",
              className: "dsm-acc-btn dsm-acc-btn--ghost",
              disabled: busy !== null,
              onClick: () => {
                setBusy("sign-out");
                void signOut().finally(() => setBusy(null));
              },
              children: busy === "sign-out" ? t(ACC.signOutBusy) : t(ACC.signOut)
            }
          )
        ] });
      };
      const renderSync = () => {
        const diff = sync.diff;
        const actionable = diff === null ? 0 : diff.rows.filter((row) => row.actionable && row.selected).length;
        const emptyLocal = sync.checked && sync.local.length === 0 && sync.remote.length > 0;
        const rows = diff === null ? [] : diff.rows.filter((row) => row.kind !== "same");
        const nothingToDo = diff !== null && rows.every((row) => !row.actionable);
        const stateLabel = diff === null ? t(ACC.syncTitle) : nothingToDo ? t(ACC.syncInSync) : t(ACC.syncPendingTitle);
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "dsm-acc-card dsm-acc-sync", id: "dsm-acc-sync", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-sync-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-sync-state", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                "span",
                {
                  className: "dsm-acc-state-dot" + (diff === null ? "" : nothingToDo ? " is-ok" : " is-pending"),
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: stateLabel }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-acc-sync-when", children: sync.lastSyncedAt === null ? t(ACC.syncNever) : t(ACC.syncLast, { when: when(sync.lastSyncedAt) }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-sync-toggle", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.syncAutoShort) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                Switch,
                {
                  label: t(ACC.syncAuto),
                  on: sync.auto,
                  onChange: (next) => void setAutoSync(next)
                }
              )
            ] })
          ] }),
          diff !== null && !diff.conflict && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-stats", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-stat", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: diff.summary.same }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.statSame) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-stat", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: diff.summary.add }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.statAdd) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-stat", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: diff.summary.version }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.statUpdate) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-stat", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: diff.summary.remove }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.statRemove) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-stat", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: diff.summary.disable }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.statDisable) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-stat", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: diff.summary.favorite }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t(ACC.statFavorite) })
              ] })
            ] }),
            nothingToDo && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-hint dsm-acc-sync-note", children: t(ACC.noRows) })
          ] }),
          diff === null && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-hint dsm-acc-sync-note", children: t(ACC.noDiffYet) }),
          sync.error !== null && sync.error !== "conflict" && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-note dsm-acc-note--danger", role: "alert", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconWarning, { size: 14, strokeWidth: 1.6 }),
            sync.error
          ] }),
          emptyLocal && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-callout", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h4", { className: "dsm-acc-callout-title", children: t(ACC.restoreTitle) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-hint", children: t(ACC.restoreLead, { n: sync.remote.length }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn dsm-acc-btn--primary",
                onClick: () => {
                  setShowDiff(true);
                  document.getElementById("dsm-acc-diff")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
                },
                children: t(ACC.syncEmptyLocalCta)
              }
            )
          ] }),
          diff !== null && diff.conflict && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-callout dsm-acc-callout--warn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h4", { className: "dsm-acc-callout-title", children: t(ACC.syncConflictTitle) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-hint", children: t(ACC.syncConflictLead) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "dsm-acc-btn", onClick: () => setConflictOpen(true), children: t(ACC.syncConflictTitle) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-sync-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn dsm-acc-btn--primary",
                disabled: actionable === 0 || sync.running || diff === null || diff.conflict,
                title: actionable === 0 ? t(ACC.syncApplyNoneHint) : void 0,
                onClick: () => void apply(),
                children: sync.running ? t(ACC.syncChecking) : t(ACC.syncApplyCount, { n: actionable })
              }
            ),
            diff !== null && !diff.conflict && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn dsm-acc-btn--ghost",
                onClick: () => setShowDiff((open) => !open),
                "aria-expanded": showDiff,
                children: showDiff ? t(ACC.hideDiff) : t(ACC.viewDiff)
              }
            ),
            showDiff && diff !== null && !diff.conflict && rows.some((row) => row.actionable) && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--ghost", onClick: () => selectRows("all"), children: t(ACC.selectAll) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--ghost", onClick: () => selectRows("none"), children: t(ACC.selectNone) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--ghost", onClick: () => selectRows("default"), children: t(ACC.selectDefault) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
              "button",
              {
                type: "button",
                className: "dsm-acc-btn dsm-acc-btn--ghost dsm-acc-sync-check",
                onClick: () => void check(),
                disabled: sync.running,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconRefresh, { size: 13, strokeWidth: 1.6, className: sync.running ? "dsm-spin" : void 0 }),
                  t(ACC.syncCheck)
                ]
              }
            )
          ] }),
          showDiff && diff !== null && rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("ul", { className: "dsm-acc-rows", id: "dsm-acc-diff", children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DiffLine, { row, onToggle }, row.id)) }),
          sync.running && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-progress", role: "status", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconSpinner, { size: 14, className: "dsm-spin" }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
              t(ACC.syncRunning, {
                done: sync.progress?.index ?? 0,
                total: sync.progress?.total ?? 0
              }),
              sync.progress?.row.name !== void 0 ? " · " + sync.progress.row.name : ""
            ] })
          ] }),
          sync.result !== null && !sync.running && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-note" + (sync.result.failed > 0 ? " dsm-acc-note--warn" : " dsm-acc-note--ok"), role: "status", children: [
            sync.result.failed > 0 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconWarning, { size: 14, strokeWidth: 1.6 }),
              t(ACC.syncPartial, { done: sync.result.succeeded, total: sync.result.total })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconCheck, { size: 14, strokeWidth: 1.8 }),
              t(ACC.syncDone, { n: sync.result.succeeded })
            ] }),
            sync.result.restartRequired && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dsm-acc-hint", children: [
              " ",
              t(ACC.syncRestart)
            ] })
          ] }),
          sync.trimmed > 0 && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-note dsm-acc-note--warn", children: t(ACC.trimmed, { n: sync.trimmed }) }),
          sync.uploadError !== null && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-note dsm-acc-note--danger", role: "alert", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconWarning, { size: 14, strokeWidth: 1.6 }),
            t(ACC.syncUploadFailed, { msg: sync.uploadError })
          ] })
        ] });
      };
      const renderDevices = () => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "dsm-acc-card", ref: devicesBox, id: "dsm-acc-devices", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-card-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h3", { className: "dsm-acc-card-title", children: t(ACC.devicesTitle) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--ghost", onClick: () => void refreshDevices(), children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconRefresh, { size: 13, strokeWidth: 1.6 }),
            t(ACC.refreshDevices)
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-lead", children: t(ACC.devicesLead) }),
        account.devicesError !== null && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-note dsm-acc-note--danger", role: "alert", children: t(ACC.devicesFailed, { msg: account.devicesError }) }),
        account.devices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-hint", children: t(ACC.devicesEmpty) }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("ul", { className: "dsm-acc-devices", children: account.devices.map((device) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DeviceLine, { device, onRemove: () => setRemoveTarget(device) }, device.id)) })
      ] });
      const renderData = () => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "dsm-acc-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsm-acc-card-head", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h3", { className: "dsm-acc-card-title", children: t(ACC.dataTitle) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-lead", children: t(ACC.dataLead) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
            "button",
            {
              type: "button",
              className: "dsm-acc-btn",
              disabled: busy !== null,
              onClick: () => {
                setBusy("export");
                void exportAccount().finally(() => setBusy(null));
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconDownload, { size: 14, strokeWidth: 1.6 }),
                busy === "export" ? t(ACC.exportBusy) : t(ACC.exportData)
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "dsm-acc-btn dsm-acc-btn--danger", onClick: () => setDeleteOpen(true), children: t(ACC.deleteAccount) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("a", { className: "dsm-acc-hint dsm-acc-link", href: "https://www.dsh.so/", target: "_blank", rel: "noopener noreferrer", children: [
          t(ACC.dshHome),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconExternal, { size: 12, strokeWidth: 1.6 })
        ] })
      ] });
      const signedIn = account.phase === "signed-in";
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("header", { className: "dsm-acc-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-head-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "dsm-acc-title", children: t(ACC.title) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-subtitle", children: t(ACC.subtitle) })
          ] }),
          (signedIn || account.phase === "signed-out") && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dsm-acc-status" + (signedIn ? " is-in" : ""), children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("i", { "aria-hidden": "true" }),
            signedIn ? t(ACC.statusIn) : t(ACC.statusOut)
          ] })
        ] }),
        account.phase !== "loading" && renderBase(),
        account.phase === "loading" && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-hint", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconSpinner, { size: 14, className: "dsm-spin" }),
          " ",
          t(ACC.loading)
        ] }),
        account.phase === "error" && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dsm-acc-note dsm-acc-note--danger", role: "alert", children: account.error ?? t(ACC.errorGeneric, { msg: "" }) }),
        account.phase === "signed-out" && renderLogin(),
        signedIn && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          renderIdentity(),
          account.deviceLimit && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "dsm-acc-note dsm-acc-note--warn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconWarning, { size: 14, strokeWidth: 1.6 }),
            t(ACC.deviceLimitLead)
          ] }),
          renderSync(),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ShareList, { commandOf: (items) => installCommandOf(items) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsm-acc-pair", children: [
            renderDevices(),
            renderData()
          ] })
        ] }),
        deleteOpen && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          DeleteAccountDialog,
          {
            busy: busy === "delete",
            onClose: () => setDeleteOpen(false),
            onConfirm: () => {
              setBusy("delete");
              void deleteAccount().then(() => setDeleteOpen(false)).finally(() => setBusy(null));
            }
          }
        ),
        removeTarget !== null && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          RemoveDeviceDialog,
          {
            device: removeTarget,
            busy: busy === "remove",
            onClose: () => setRemoveTarget(null),
            onConfirm: () => {
              setBusy("remove");
              void removeDevice(removeTarget.id).then(() => setRemoveTarget(null)).finally(() => setBusy(null));
            }
          }
        ),
        account.deviceLimit && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          DeviceLimitDialog,
          {
            onClose: () => void refreshDevices(),
            onManage: () => {
              void refreshDevices();
              devicesBox.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
            }
          }
        ),
        conflictOpen && sync.diff !== null && sync.diff.conflict && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          ConflictDialog,
          {
            diff: sync.diff,
            onClose: () => setConflictOpen(false),
            onResolve: (picks) => {
              setConflictOpen(false);
              void resolveConflict(picks);
            }
          }
        )
      ] });
    }

    // src/plugin/detail.tsx
    var import_react18 = require("react");
    var import_jsx_runtime14 = require("react/jsx-runtime");
    var GRADE_OF = {
      low: "A",
      medium: "B",
      high: "C",
      critical: "D"
    };
    var documentMemo = /* @__PURE__ */ new Map();
    var MEMO_LIMIT = 120;
    function rememberDocument(alias, outcome) {
      documentMemo.delete(alias);
      documentMemo.set(alias, outcome);
      while (documentMemo.size > MEMO_LIMIT) {
        const oldest = documentMemo.keys().next();
        if (oldest.done === true) break;
        documentMemo.delete(oldest.value);
      }
    }
    function updateTimestamp(...candidates) {
      for (const candidate of candidates) {
        if (typeof candidate !== "string" || candidate.trim() === "") continue;
        if (Number.isNaN(Date.parse(candidate))) continue;
        return candidate;
      }
      return null;
    }
    function detailUpdatedAt(payload, fallback) {
      return updateTimestamp(payload?.health?.lastCommitAt, fallback);
    }
    function DetailView({
      entry,
      state: state3,
      onBack,
      onInstall,
      latest,
      onUpdate,
      onUninstall,
      onToggleEnabled,
      onAuthor,
      working,
      runtimeVersion,
      updatedAt: fallbackUpdatedAt
    }) {
      const [outcome, setOutcome] = (0, import_react18.useState)(null);
      const [confirming, setConfirming] = (0, import_react18.useState)(false);
      const [dshVersion, setDshVersion] = (0, import_react18.useState)(null);
      const [versionMenu, setVersionMenu] = (0, import_react18.useState)(false);
      const versionMenuRef = (0, import_react18.useRef)(null);
      const [copiedCommand, setCopiedCommand] = (0, import_react18.useState)(false);
      (0, import_react18.useEffect)(() => {
        let cancelled = false;
        const controller = new AbortController();
        const signal = controller.signal;
        setOutcome(documentMemo.get(entry.alias) ?? null);
        const load = async () => {
          try {
            const data = await apiGet("/detail", { alias: entry.alias }, { signal });
            if (cancelled) return;
            rememberDocument(entry.alias, data);
            setOutcome(data);
            if (data.stale === true) {
              try {
                const fresh = await apiGet("/detail", { alias: entry.alias, refresh: "1" }, { signal });
                if (cancelled || fresh.stale === true) return;
                rememberDocument(entry.alias, fresh);
                setOutcome(fresh);
              } catch {
              }
            }
          } catch (failure) {
            if (cancelled || isAbort(failure)) return;
          }
        };
        void load();
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [entry.alias]);
      const payload = outcome !== null && outcome.status === "found" ? outcome.payload : null;
      (0, import_react18.useEffect)(() => {
        if (!versionMenu) return void 0;
        const onPointerDown = (event) => {
          const target = event.target;
          if (target instanceof Node && versionMenuRef.current?.contains(target) === true) return;
          setVersionMenu(false);
        };
        const onKeyDown = (event) => {
          if (event.key === "Escape") setVersionMenu(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
          document.removeEventListener("pointerdown", onPointerDown);
          document.removeEventListener("keydown", onKeyDown);
        };
      }, [versionMenu]);
      const installed = state3.status !== "not-installed";
      const canInstall = entry.installSpec !== null && !installed;
      const canUninstall = state3.status === "installed";
      const canToggle = state3.status === "installed" || state3.status === "installed-unmanaged";
      const readOnly = state3.status !== "installed";
      const running = state3.status === "installed" ? state3.bundle.enabled : state3.status === "installed-plain" ? true : false;
      (0, import_react18.useEffect)(() => {
        setConfirming(false);
      }, [state3.status]);
      const records = payload?.verification?.byDshVersion ?? [];
      const dshVersions = records.filter((record) => verificationOutcome(record) !== "unknown");
      const standing = standingOf(entry.level, records, runtimeVersion);
      const scope = standing.scope;
      const pluginVersion = resolvePluginVersion({
        installed: installedVersionOf(state3),
        spec: entry.installSpec,
        command: payload?.install?.command ?? entry.install,
        records
      });
      const publishedCommand = (payload?.install?.command ?? entry.install ?? "").trim();
      const installCommand = publishedCommand === "" ? null : publishedCommand;
      const copyCommand = () => {
        const done = () => {
          setCopiedCommand(true);
          window.setTimeout(() => setCopiedCommand(false), 1600);
        };
        try {
          void navigator.clipboard.writeText(installCommand ?? "").then(done, () => void 0);
        } catch {
        }
      };
      const version = pluginVersion.value;
      const update = state3.status === "installed" && latest !== null && version !== null && latest !== version && latest !== void 0 ? latest : null;
      const npmTotal = entry.downloadsTotal;
      const riskKnown = entry.riskLevel !== "unknown";
      const grade = riskKnown ? GRADE_OF[entry.riskLevel] ?? "—" : "—";
      const overall = overallVerdict(entry, standing, runtimeVersion);
      const updatedAt = detailUpdatedAt(payload, fallbackUpdatedAt);
      const license = payload?.registry?.license ?? null;
      const blurb = blurbOf(entry);
      const sentences = sentencesOf(blurb.text);
      const verifiedFeatures = (payload?.capability?.verified ?? []).map((item) => typeof item.label === "string" ? item.label.trim() : "").filter((label) => label.length >= 4);
      const features = [.../* @__PURE__ */ new Set([...verifiedFeatures, ...sentences])].slice(0, 4);
      const activeVersion = (dshVersion === null ? void 0 : dshVersions.find((record) => record.version === dshVersion)) ?? scope.current ?? standing.record ?? dshVersions.find((record) => record.current === true) ?? dshVersions[0] ?? null;
      const levelOf = (level) => typeof level === "string" ? level : "—";
      const cell = levelCell(entry, standing);
      const levelHint = levelCellHint(entry, standing, runtimeVersion);
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("header", { className: "dsh-market-next__detail-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-icon", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            PluginAvatar,
            {
              id: entry.id,
              name: entry.displayName || entry.name,
              alias: entry.alias,
              owner: entry.avatarOwner,
              size: 48
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-head-main", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-title-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { className: "dsh-market-next__detail-title", children: entry.displayName || entry.name || entry.alias }),
              entry.source !== null && /^https?:/.test(entry.source) && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "a",
                {
                  className: "dsh-market-next__detail-gh",
                  href: withDshUtm(entry.source),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  title: t("sourceRepo"),
                  "aria-label": t("sourceRepo"),
                  children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M12 .5C5.73.5.5 5.74.5 12.02c0 5.02 3.25 9.28 7.77 10.79.57.1.78-.25.78-.55v-1.94c-3.16.69-3.83-1.52-3.83-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.66 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.62 0-1.24.44-2.26 1.17-3.05-.12-.29-.51-1.45.11-3.02 0 0 .95-.31 3.12 1.17a10.8 10.8 0 0 1 5.68 0c2.17-1.48 3.12-1.17 3.12-1.17.62 1.57.23 2.73.11 3.02.73.79 1.17 1.81 1.17 3.05 0 4.37-2.66 5.33-5.19 5.61.41.35.78 1.05.78 2.12v3.14c0 .3.2.66.79.55A11.52 11.52 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5z" }) })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "dsh-market-next__detail-byline", children: [
              entry.author !== null && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__detail-author",
                  title: t("authorPlugins", { name: entry.author }),
                  onClick: () => onAuthor(entry.author),
                  children: entry.author
                }
              ),
              entry.domain !== null && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-dot", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: domainLabel(entry.domain) })
              ] }),
              pluginVersion.kind !== "unknown" && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
                (entry.author !== null || entry.domain !== null) && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-dot", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-ver", title: versionDetail(pluginVersion), children: versionLabel(pluginVersion) })
              ] }),
              updatedAt !== null && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-dot", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: t("updatedOn", { date: formatDate(updatedAt) }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-market-next__detail-close",
              onClick: onBack,
              "aria-label": t("back"),
              title: t("back"),
              children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-lede", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "dsh-market-next__detail-desc", children: [
              blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(AiSummaryTag, {}),
              blurb.text === "" ? t("noDescription") : blurb.text
            ] }),
            blurb.ai && entry.description.trim() !== "" && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "dsh-market-next__detail-raw", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-raw-label", children: t("authorOriginal") }),
              entry.description.trim()
            ] })
          ] }),
          entry.healthStatus !== "ok" && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: `dsh-market-next__notice dsh-market-next__notice--${entry.healthStatus === "deleted" ? "danger" : "warn"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("strong", { children: [
              healthLabel(entry.healthStatus),
              "。"
            ] }),
            " ",
            entry.renamedTo !== null ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
              t("movedTo"),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { href: withDshUtm(entry.renamedTo), target: "_blank", rel: "noopener noreferrer", children: entry.renamedTo })
            ] }) : entry.healthStatus === "deleted" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_jsx_runtime14.Fragment, { children: t("repoGone") }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_jsx_runtime14.Fragment, { children: t("repoStillWorks") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-factrow", role: "group", "aria-label": t("details"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-fact", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-fact-k", children: t("securityLevel") }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dsh-market-next__detail-fact-v", children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: riskKnown && entry.riskLevel === "low" ? "is-good" : void 0, children: grade }),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { children: riskKnown ? riskLabel(entry.riskLevel) : t("riskUnknown") })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-fact", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-fact-k", children: t("installLevel") }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dsh-market-next__detail-fact-v", title: levelHint, children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                  "span",
                  {
                    className: `dsh-market-next__detail-lvl${cell.tone === "bad" ? " is-bad" : cell.tone === "warn" ? " is-warn" : ""}`,
                    "data-lvl": cell.level,
                    children: cell.level > 0 ? `L${cell.level}` : "—"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { className: cell.tone === "warn" ? "is-warn" : cell.tone === "bad" ? "is-bad" : void 0, children: cell.label })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-fact", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-fact-k", children: t("installCount") }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dsh-market-next__detail-fact-v", title: npmTotal === null ? void 0 : t("npmTotalHint", { n: npmTotal.toLocaleString() }), children: [
                npmTotal === null ? "—" : compact(npmTotal),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconDownload, { size: 13, strokeWidth: 1.5 })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-fact", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-fact-k", children: t("githubStar") }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dsh-market-next__detail-fact-v", children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-star", "aria-hidden": "true", children: "★" }),
                compact(entry.stars)
              ] })
            ] }),
            entry.author !== null && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__detail-fact-author",
                title: t("authorPlugins", { name: entry.author }),
                onClick: () => onAuthor(entry.author),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-avatar", "aria-hidden": "true", children: entry.author.slice(0, 1).toUpperCase() }),
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dsh-market-next__detail-author-main", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-author-name", children: entry.author }),
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-author-k", children: t("author") })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: `dsh-market-next__detail-audit is-${overall.tone}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-audit-grade", "aria-hidden": "true", children: overall.tone === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconCheck, { size: 16, strokeWidth: 2.2 }) : overall.tone === "info" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconInfo, { size: 16, strokeWidth: 2 }) : overall.tone === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-audit-dash", children: "—" }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconWarning, { size: 15, strokeWidth: 1.8 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "dsh-market-next__detail-audit-title", children: overall.title }),
              overall.detail !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "dsh-market-next__detail-audit-sub", children: overall.detail })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              "a",
              {
                className: "dsh-market-next__detail-audit-when",
                href: withDshUtm(entry.url),
                target: "_blank",
                rel: "noopener noreferrer",
                title: t("openOnDs"),
                children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dsh-market-next__detail-audit-link", children: [
                  t("viewOnDs"),
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconExternal, { size: 11, strokeWidth: 1.8 })
                ] })
              }
            )
          ] }),
          features.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { className: "dsh-market-next__detail-label", children: t("capabilities") }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { className: "dsh-market-next__detail-caps", children: features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconCheck, { size: 14, strokeWidth: 1.8 }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: feature })
            ] }, feature)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-cmd", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { className: "dsh-market-next__detail-label dsh-market-next__detail-cmd-label", children: t("installCommand") }),
            installCommand !== null ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-cmd-row", title: t("installCommandHint"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("code", { className: "dsh-market-next__detail-cmd-code", children: installCommand }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "button",
                {
                  type: "button",
                  className: `dsh-market-next__detail-cmd-copy${copiedCommand ? " is-done" : ""}`,
                  onClick: copyCommand,
                  title: copiedCommand ? t("copied") : t("copyCommand"),
                  "aria-label": copiedCommand ? t("copied") : t("copyCommand"),
                  children: copiedCommand ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconCheck, { size: 13, strokeWidth: 2.4 }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconCopy, { size: 13, strokeWidth: 1.8 })
                }
              )
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "dsh-market-next__detail-cmd-none", children: t("noInstallCommand") })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("footer", { className: "dsh-market-next__detail-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-src", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: license ?? t("licenseUnknown") }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-src-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { children: [
              t("dataFromShort"),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("a", { href: withDshUtm(entry.url), target: "_blank", rel: "noopener noreferrer", children: [
                "dsh.so",
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconExternal, { size: 11, strokeWidth: 1.8 })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-actions", children: [
            canToggle && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              ToggleSwitch,
              {
                checked: running,
                label: running ? t("disableAction", { name: entry.alias }) : t("enableAction", { name: entry.alias }),
                title: readOnly ? t("managedByConfig") : running ? t("disable") : t("enable"),
                disabled: working || readOnly,
                onChange: (next) => onToggleEnabled(next)
              }
            ),
            canUninstall && (confirming ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__detail-btn dsh-market-next__detail-btn--danger",
                  onClick: () => {
                    setConfirming(false);
                    onUninstall();
                  },
                  disabled: working,
                  children: t("confirmUninstall")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__detail-btn-ghost",
                  onClick: () => setConfirming(false),
                  disabled: working,
                  children: t("cancel")
                }
              )
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__detail-btn-ghost",
                onClick: () => setConfirming(true),
                disabled: working,
                children: t("uninstall")
              }
            )),
            dshVersions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-vempty", children: t("versionsNoVerified") }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-vdd", ref: versionMenuRef, children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__detail-vbtn",
                  "aria-haspopup": "listbox",
                  "aria-expanded": versionMenu,
                  disabled: dshVersions.length === 0,
                  title: dshVersions.length === 0 ? t("versionsUnavailable") : t("versionsHint"),
                  onClick: () => setVersionMenu((open) => !open),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-vlabel", children: t("installVerification") }),
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-vmono", children: activeVersion?.version === void 0 || activeVersion.version === null ? "dsh —" : `dsh ${activeVersion.version}` }),
                    activeVersion !== null && verificationOutcome(activeVersion) === "passed" && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-lvl", "data-lvl": levelNumberOf(activeVersion.level) ?? 0, children: levelOf(activeVersion.level) }),
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconChevronDown, { className: "dsh-market-next__detail-chev", size: 16, strokeWidth: 1.6 })
                  ]
                }
              ),
              versionMenu && dshVersions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-vmenu", children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__detail-vhead", "aria-hidden": "true", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: t("dshVersion") }),
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: t("result") }),
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: t("pluginVersion") }),
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: t("testedAt") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { className: "dsh-market-next__detail-vlist", role: "listbox", "aria-label": t("versionsHint"), children: dshVersions.map((record, index) => {
                  const outcome2 = verificationOutcome(record);
                  const tested = pluginVersionOf(record);
                  const testedLabel = tested !== null && /^v?\d+\.\d+\.\d+/.test(tested) ? `v${tested.replace(/^v/, "")}` : "—";
                  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
                    "li",
                    {
                      role: "option",
                      "aria-selected": record.version === (activeVersion?.version ?? ""),
                      className: `dsh-market-next__detail-vrow is-${outcome2}${record.current === true ? " is-current" : ""}`,
                      tabIndex: 0,
                      onClick: () => {
                        if (record.version === void 0 || record.version === null) return;
                        setDshVersion(record.version);
                        setVersionMenu(false);
                      },
                      onKeyDown: (event) => {
                        if (event.key !== "Enter" && event.key !== " ") return;
                        if (record.version === void 0 || record.version === null) return;
                        event.preventDefault();
                        setDshVersion(record.version);
                        setVersionMenu(false);
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dsh-market-next__detail-vrow-dsh", children: [
                          "dsh ",
                          record.version ?? "—",
                          record.version !== void 0 && record.version !== null && runtimeVersion !== null && record.version === runtimeVersion && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-vcurrent", children: t("yourVersion") }),
                          record.current === true && record.version !== runtimeVersion && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-vcurrent", children: t("latestTested") })
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
                          "span",
                          {
                            className: `dsh-market-next__detail-vrow-result is-${outcome2}${outcome2 === "passed" && levelNumberOf(record.level) === 4 ? " is-install" : ""}`,
                            children: [
                              levelOf(record.level),
                              " ",
                              verificationResultText(levelNumberOf(record.level), outcome2)
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-vrow-plugin", children: testedLabel }),
                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__detail-vrow-date", children: formatTestedAt(record.checkedAt) })
                      ]
                    },
                    record.version ?? `verified-${index}`
                  );
                }) })
              ] })
            ] }),
            update !== null ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__detail-btn dsh-market-next__detail-btn--primary",
                onClick: onUpdate,
                disabled: working,
                title: t("updateAvailableHint", { version: update }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconRefresh, { size: 14, strokeWidth: 1.8 }),
                  working ? t("working") : t("update")
                ]
              }
            ) : canInstall ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__detail-btn dsh-market-next__detail-btn--primary",
                onClick: onInstall,
                disabled: working,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconPlus, { size: 14, strokeWidth: 1.8 }),
                  working ? t("installing") : t("install")
                ]
              }
            ) : entry.installSpec === null && !installed ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__muted", children: t("notInstallable") }) : null
          ] })
        ] })
      ] });
    }
    function versionOf(command) {
      const spec = versionInSpec(command);
      return spec !== null && spec.kind === "pinned" ? spec.value : null;
    }
    function formatTestedAt(value) {
      return formatShortDate(value);
    }
    function levelCell(entry, standing) {
      if (/ecosystem/i.test(entry.levelLabel)) {
        return { level: entry.level, label: levelLabel(entry.level, entry.levelLabel), tone: "plain" };
      }
      if (standing.basis === "index") {
        return { level: entry.level, label: levelLabel(entry.level, entry.levelLabel), tone: "plain" };
      }
      if (standing.passed === false) return { level: standing.level, label: t("levelFailed"), tone: "bad" };
      if (standing.scope.state === "historical") {
        return { level: standing.level, label: t("scopeHistorical"), tone: "ok" };
      }
      return { level: standing.level, label: levelLabel(standing.level, entry.levelLabel), tone: "ok" };
    }
    function verificationResultText(level, outcome) {
      if (outcome === "failed") return t("verifyFailed");
      if (outcome === "unknown") return t("verifyUnknown");
      if (level === 5) return t("levelVerified");
      if (level === 4) return t("levelInstallTested");
      return t("verifyPassed");
    }
    function levelCellHint(entry, standing, runtimeVersion) {
      if (/ecosystem/i.test(entry.levelLabel) || standing.basis === "index") return void 0;
      if (standing.passed === false && standing.basis === "latest") {
        return t("levelStaleHint", {
          index: entry.levelLabel === "" ? `L${entry.level}` : entry.levelLabel,
          level: `L${standing.level}`,
          result: t("levelFailed"),
          version: standing.record?.version ?? "—",
          date: formatShortDate(standing.record?.checkedAt)
        });
      }
      return scopeDetail(standing.scope, runtimeVersion);
    }
    function overallVerdict(entry, standing, runtimeVersion) {
      if (entry.healthStatus === "deleted") return { tone: "danger", title: t("verdictRepoGone") };
      if (entry.riskLevel === "critical" || entry.riskLevel === "high") {
        return { tone: "danger", title: t("verdictAvoid") };
      }
      if (entry.riskLevel === "medium") return { tone: "warn", title: t("verdictCautionInstall") };
      if (entry.riskLevel === "unknown") return { tone: "pending", title: t("verdictRiskUnknown") };
      const ecosystemSuffix = /^L\d\s*·\s*(.+)$/.exec(entry.levelLabel)?.[1]?.trim().toLowerCase() ?? "";
      if (ecosystemSuffix === "ecosystem plugin") {
        return { tone: "warn", title: t("verdictEcosystemPlugin"), detail: t("ecosystemProgressNote") };
      }
      if (ecosystemSuffix === "ecosystem app") {
        return { tone: "warn", title: t("verdictEcosystemApp") };
      }
      const local = typeof runtimeVersion === "string" && runtimeVersion !== "" ? runtimeVersion : "—";
      if (standing !== null && standing !== void 0 && standing.passed === false) {
        if (standing.basis === "runtime") {
          return { tone: "warn", title: t("verdictScopeFailed"), detail: t("verdictScopeFailedNote", { version: local }) };
        }
        return {
          tone: "warn",
          title: t("verdictLatestFailed"),
          detail: t("verdictLatestFailedNote", {
            version: standing.record?.version ?? "—",
            level: `L${standing.level}`,
            date: formatShortDate(standing.record?.checkedAt),
            index: entry.levelLabel === "" ? `L${entry.level}` : entry.levelLabel
          })
        };
      }
      if (standing?.scope.state === "historical") {
        const version = typeof standing.scope.latestPassed?.version === "string" ? standing.scope.latestPassed.version : "—";
        const date = formatShortDate(standing.scope.latestPassed?.checkedAt);
        return {
          tone: "info",
          title: t("verdictScopeStale"),
          detail: t("verdictScopeStaleNote", { version, date, local })
        };
      }
      const level = standing !== null && standing !== void 0 && standing.passed === true ? standing.level : entry.level;
      if (level >= 5) return { tone: "ok", title: t("verdictSafe") };
      if (level === 4) {
        return { tone: "info", title: t("verdictRunUnverified"), detail: t("verdictPreinstallNote") };
      }
      return { tone: "warn", title: t("verdictVerificationFailed"), detail: t("verdictPreinstallNote") };
    }

    // src/plugin/featured.ts
    var import_react19 = require("react");
    var FEATURED_SIZE = 12;
    var FEATURED_BASE_SEED = 0;
    function useFeatured() {
      const [entries, setEntries] = (0, import_react19.useState)([]);
      const [loading, setLoading] = (0, import_react19.useState)(true);
      const [seed, setSeed] = (0, import_react19.useState)(FEATURED_BASE_SEED);
      const lang = useLang();
      (0, import_react19.useEffect)(() => {
        let cancelled = false;
        const controller = new AbortController();
        setLoading(true);
        apiGet(
          "/featured",
          { seed: String(seed), limit: String(FEATURED_SIZE) },
          { signal: controller.signal }
        ).then((data) => {
          if (cancelled) return;
          setEntries(Array.isArray(data) ? data : []);
          setLoading(false);
        }).catch((error) => {
          if (cancelled || isAbort(error)) return;
          setEntries([]);
          setLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [seed, lang]);
      const refresh = (0, import_react19.useCallback)(() => setSeed((previous) => randomSeed(previous)), []);
      return { entries, loading, refresh };
    }
    function randomSeed(previous) {
      let next = Math.floor(Math.random() * 1e6);
      if (next <= 0 || next === previous) next = previous + 1;
      return next;
    }

    // src/plugin/install-progress.tsx
    var import_react20 = require("react");
    var import_jsx_runtime15 = require("react/jsx-runtime");
    function InstallProgressSheet({ state: state3, onClose, onCancel, onRetry, onBackground }) {
      const [detailsOpen, setDetailsOpen] = (0, import_react20.useState)(true);
      const [copied, setCopied] = (0, import_react20.useState)(false);
      const bodyRef = (0, import_react20.useRef)(null);
      (0, import_react20.useEffect)(() => {
        if (state3.phase !== "running") return;
        const node = bodyRef.current;
        if (node !== null) node.scrollTop = node.scrollHeight;
      }, [state3.log, state3.phase]);
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(state3.log);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          setCopied(false);
        }
      };
      const running = state3.phase === "running";
      const dismiss = running && onBackground !== void 0 ? onBackground : onClose;
      const dismissRef = (0, import_react20.useRef)(dismiss);
      dismissRef.current = dismiss;
      (0, import_react20.useEffect)(() => {
        const onKeyDown = (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          dismissRef.current();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
      }, []);
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "div",
        {
          className: "dsh-market-next__modal-overlay",
          role: "presentation",
          onClick: (event) => {
            if (event.target === event.currentTarget) dismiss();
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
            "div",
            {
              className: "dsh-market-next__install-progress",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": t("installProgressTitle"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-market-next__detail-close",
                    onClick: dismiss,
                    "aria-label": t("close"),
                    title: t("close"),
                    children: "×"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("header", { className: "dsh-market-next__install-progress-head", children: [
                  running ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsh-market-next__spinner", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                    "span",
                    {
                      className: `dsh-market-next__install-progress-mark is-${state3.phase}`,
                      "aria-hidden": "true",
                      children: state3.phase === "done" ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconCheck, { size: 14, strokeWidth: 2.8 }) : state3.phase === "failed" ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconClose, { size: 13, strokeWidth: 2.6 }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsh-market-next__install-progress-mark-dash" })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { children: state3.phase === "running" ? t("installProgressTitle") : state3.phase === "done" ? t("installProgressDone") : state3.phase === "cancelled" ? t("installProgressCancelled") : t("installProgressFailed") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "dsh-market-next__install-progress-card", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h3", { children: state3.title }),
                  state3.batch !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                    "div",
                    {
                      className: "dsh-market-next__install-progress-batch",
                      role: "progressbar",
                      "aria-valuemin": 1,
                      "aria-valuemax": state3.batch.total,
                      "aria-valuenow": state3.batch.index,
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsh-market-next__install-progress-batch-head", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsh-market-next__install-progress-batch-name", children: state3.batch.current }),
                          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsh-market-next__install-progress-batch-count", children: t("shareInstallProgress", { i: state3.batch.index, n: state3.batch.total }) })
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dsh-market-next__install-progress-batch-track", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { style: { width: Math.round(state3.batch.index / state3.batch.total * 100) + "%" } }) })
                      ]
                    }
                  ),
                  state3.marketName !== null && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsh-market-next__install-progress-alias", children: state3.marketName }),
                  state3.description !== "" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { children: state3.description }),
                  state3.resolving === true && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsh-market-next__install-progress-via", children: t("resolvingSource") }),
                  state3.viaProxy === true && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsh-market-next__install-progress-via", children: t("installedViaProxy") }),
                  state3.ecosystem === true && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsh-market-next__install-progress-via", children: t("ecosystemProgressNote") }),
                  state3.viaNpm === true && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsh-market-next__install-progress-via", children: t("installedViaNpm") }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "dsh-market-next__install-progress-meta", children: [
                    state3.version !== null && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: t("installVersion", { version: state3.version }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsh-market-next__install-progress-spec", children: state3.spec })
                  ] })
                ] }),
                state3.error !== null && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsh-market-next__install-progress-error", children: state3.error }),
                state3.probe !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: `dsh-market-next__install-progress-probe is-${state3.probe.state}`, children: state3.probe.message }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsh-market-next__install-progress-bar", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-market-next__install-progress-toggle",
                      "aria-expanded": detailsOpen,
                      onClick: () => setDetailsOpen((open) => !open),
                      children: [
                        detailsOpen ? t("installDetailsHide") : t("installDetailsShow"),
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: `dsh-market-next__install-progress-caret${detailsOpen ? " is-open" : ""}`, "aria-hidden": "true", children: "⌃" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dsh-market-next__install-progress-actions", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-market-next__button dsh-market-next__button--quiet",
                        onClick: () => void copy(),
                        disabled: state3.log === "",
                        children: copied ? t("copied") : t("copyLog")
                      }
                    ),
                    running ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                      onBackground !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dsh-market-next__button",
                          onClick: onBackground,
                          title: t("installBackgroundHint"),
                          children: t("installBackground")
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dsh-market-next__button",
                          onClick: onCancel,
                          disabled: state3.cancelling,
                          children: state3.cancelling ? t("installCancelling") : t("cancelInstall")
                        }
                      )
                    ] }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                      state3.phase === "failed" && onRetry !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onRetry, children: t("retry") }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "dsh-market-next__button dsh-market-next__button--primary", onClick: onClose, children: t("close") })
                    ] })
                  ] })
                ] }),
                detailsOpen && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("pre", { ref: bodyRef, className: "dsh-market-next__install-progress-log", children: state3.log === "" ? t("installDetailsNoOutput") : state3.log })
              ]
            }
          )
        }
      );
    }
    function appendChunk(log, chunk) {
      const body = `${log}${chunk.text}`;
      if (chunk.exitCode === void 0 || chunk.exitCode === null) return body;
      return `${body}
    [exit ${chunk.exitCode}]
    `;
    }

    // src/plugin/install-runs.ts
    var runs = /* @__PURE__ */ new Map();
    var snapshot2 = [];
    var listeners5 = /* @__PURE__ */ new Set();
    function emit() {
      snapshot2 = [...runs.values()];
      for (const listener of listeners5) listener();
    }
    function subscribeInstallRuns(listener) {
      listeners5.add(listener);
      return () => listeners5.delete(listener);
    }
    function installRunsSnapshot() {
      return snapshot2;
    }
    function startInstallRun(progress) {
      runs.set(progress.requestId, progress);
      emit();
    }
    function patchInstallRun(requestId, patch) {
      const current3 = runs.get(requestId);
      if (current3 === void 0) return;
      runs.set(requestId, { ...current3, ...patch });
      emit();
    }
    function getInstallRun(requestId) {
      return runs.get(requestId);
    }
    function forgetInstallRun(requestId) {
      if (runs.get(requestId)?.phase === "running") return;
      if (!runs.delete(requestId)) return;
      emit();
    }

    // src/plugin/install-queue.tsx
    var import_react21 = require("react");
    var import_jsx_runtime16 = require("react/jsx-runtime");
    function InstallQueue({ runs: runs2, onOpenRun, onCancelRun, showSubject = false }) {
      const [open, setOpen] = (0, import_react21.useState)(false);
      const wrapRef = (0, import_react21.useRef)(null);
      (0, import_react21.useEffect)(() => {
        if (!open) return void 0;
        const onPointerDown = (event) => {
          if (wrapRef.current !== null && !wrapRef.current.contains(event.target)) setOpen(false);
        };
        const onKeyDown = (event) => {
          if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
          document.removeEventListener("mousedown", onPointerDown);
          document.removeEventListener("keydown", onKeyDown);
        };
      }, [open]);
      if (runs2.length === 0) return null;
      const running = runs2.filter((run) => run.phase === "running").length;
      const failed = runs2.filter((run) => run.phase === "failed").length;
      const tone = running > 0 ? "is-running" : failed > 0 ? "is-failed" : "is-idle";
      const subject = showSubject ? runs2.find((run) => run.phase === "running") ?? runs2[0] : void 0;
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsh-market-next__queue", ref: wrapRef, children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
          "button",
          {
            type: "button",
            className: `dsh-market-next__button dsh-market-next__queue-button ${tone}`,
            onClick: () => setOpen((value) => !value),
            "aria-expanded": open,
            "aria-label": t("installQueueHint"),
            title: t("installQueueHint"),
            children: [
              running > 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(InstallIcon, {}) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: `dsh-market-next__run-dot${failed > 0 ? " is-failed" : ""}`, "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsh-market-next__queue-label", children: running > 0 ? t("installQueueRunning") : failed > 0 ? t("installQueueFailed") : t("installQueueDone") }),
              subject !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsh-market-next__queue-subject", title: subject.title, children: subject.title }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsh-market-next__queue-count", children: runs2.length })
            ]
          }
        ),
        open && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsh-market-next__queue-pop", role: "dialog", "aria-label": t("installQueueHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsh-market-next__queue-head", children: t("installQueueHead") }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("ul", { className: "dsh-market-next__queue-list", children: runs2.map((run) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("li", { className: "dsh-market-next__queue-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__queue-main",
                onClick: () => {
                  setOpen(false);
                  onOpenRun(run.requestId);
                },
                title: run.spec,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsh-market-next__queue-title", children: run.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: `dsh-market-next__queue-state is-${run.phase}`, children: [
                    run.phase === "running" && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(InstallIcon, { size: 10 }),
                    run.phase === "running" ? t("runRunning") : run.phase === "failed" ? t("runFailed") : run.phase === "cancelled" ? t("runCancelled") : t("runDone")
                  ] })
                ]
              }
            ),
            run.phase === "running" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__queue-action",
                onClick: () => onCancelRun(run.requestId),
                children: t("cancel")
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__queue-action",
                onClick: () => {
                  setOpen(false);
                  onOpenRun(run.requestId);
                },
                children: t("queueView")
              }
            )
          ] }, run.requestId)) })
        ] })
      ] });
    }
    function InstallIcon({ size = 14 }) {
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(IconDownload, { className: "dsh-market-next__install-icon", size, strokeWidth: 1.6 });
    }

    // src/plugin/installed.tsx
    var import_react22 = require("react");
    var import_jsx_runtime17 = require("react/jsx-runtime");
    function tileText(name) {
      const scoped = /^@([^/]+)\/(.+)$/.exec(name);
      const base = scoped === null ? name : scoped[2] ?? name;
      const letter = (base.replace(/^dsh[-_]?/i, "") || base).slice(0, 1).toUpperCase();
      return scoped === null ? letter : `${scoped[1].slice(0, 1).toUpperCase()}${letter}`;
    }
    function ownerOfBundle(bundle) {
      const candidates = [bundle.source, bundle.installTarget?.spec];
      for (const candidate of candidates) {
        if (typeof candidate !== "string" || candidate === "") continue;
        const fromShorthand = /^github:([^/\s]+)\//i.exec(candidate);
        if (fromShorthand !== null) return fromShorthand[1];
        const fromUrl = /(?:github\.com[/:])([^/\s]+)\//i.exec(candidate);
        if (fromUrl !== null) return fromUrl[1];
      }
      const scoped = /^@([^/]+)\//.exec(bundle.name);
      return scoped === null ? null : scoped[1];
    }
    function InstalledAvatar({ bundle }) {
      const owner = ownerOfBundle(bundle);
      const [loaded, setLoaded] = (0, import_react22.useState)(false);
      const [failed, setFailed] = (0, import_react22.useState)(false);
      const tile = /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-tile", "aria-hidden": "true", children: tileText(bundle.name) });
      if (owner === null || failed) return tile;
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "dsh-market-next__bundle-tile dsh-market-next__bundle-tile--avatar", "aria-hidden": "true", children: [
        tileText(bundle.name),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "img",
          {
            className: `dsh-market-next__bundle-avatar${loaded ? " is-loaded" : ""}`,
            src: `https://github.com/${encodeURIComponent(owner)}.png?size=80`,
            alt: "",
            loading: "lazy",
            decoding: "async",
            referrerPolicy: "no-referrer",
            onLoad: () => setLoaded(true),
            onError: () => setFailed(true)
          }
        )
      ] });
    }
    function sourceKey(bundle) {
      if (isLinked(bundle)) return "sourceLocal";
      if (bundle.availability === "installation") return "sourceBuiltIn";
      const source = bundle.source ?? "";
      if (/^github:|^gitlab:|^bitbucket:|^https?:\/\//i.test(source)) return "sourceGit";
      if (source.startsWith("file:")) return "sourceLocal";
      return "sourceRegistry";
    }
    function InstalledView({
      bundles,
      plain,
      onOpenPlain,
      loading,
      error,
      onToggle,
      onRemove,
      onInspect,
      onReload,
      needle,
      onBrowse,
      working
    }) {
      const [open, setOpen] = (0, import_react22.useState)(null);
      const [tab, setTab] = (0, import_react22.useState)("enabled");
      const filtered = (0, import_react22.useMemo)(() => {
        const text = needle.trim().toLowerCase();
        if (text === "") return bundles;
        return bundles.filter((bundle) => {
          const haystack = `${bundle.name} ${bundle.description ?? ""} ${bundle.source ?? ""}`.toLowerCase();
          return haystack.includes(text);
        });
      }, [bundles, needle]);
      const enabledBundles = filtered.filter((bundle) => bundle.enabled);
      const disabledBundles = filtered.filter((bundle) => !bundle.enabled);
      const activeBundles = tab === "enabled" ? enabledBundles : disabledBundles;
      const community = activeBundles.filter((bundle) => !isOfficialBundle(bundle));
      const official = activeBundles.filter(isOfficialBundle);
      const enabledCount = bundles.filter((bundle) => bundle.enabled).length + plain.length;
      const disabledCount = bundles.filter((bundle) => !bundle.enabled).length;
      const overrides = bundles.reduce((total, bundle) => total + bundle.overrides.length, 0);
      const plainFiltered = (0, import_react22.useMemo)(() => {
        const text = needle.trim().toLowerCase();
        if (text === "") return plain;
        return plain.filter(({ entry }) => {
          const summary = entry.summary?.text ?? "";
          const haystack = `${entry.displayName} ${entry.name} ${entry.alias} ${entry.description} ${summary}`.toLowerCase();
          return haystack.includes(text);
        });
      }, [needle, plain]);
      if (loading && bundles.length === 0 && plain.length === 0) {
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__muted", children: t("readingBundles") });
      }
      if (error !== null && bundles.length === 0 && plain.length === 0) {
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__placeholder", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__placeholder-title", children: t("installedUnavailable") }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__muted", children: t("bundlesReadFailed", { msg: error }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onReload, disabled: loading, children: loading ? t("loading") : t("retry") })
        ] });
      }
      if (bundles.length === 0 && plain.length === 0) {
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__empty-title", children: t("installedEmptyTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__muted", children: t("installedEmptyHint") }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "dsh-market-next__button dsh-market-next__button--primary", onClick: onBrowse, children: t("browseMarket") })
        ] });
      }
      const renderRow = (bundle) => {
        const state3 = installStateOf(bundle);
        const busy = working === bundle.name;
        const linked = isLinked(bundle);
        const protectedRow = bundle.readOnlyReason !== void 0;
        const expanded = open === bundle.name;
        const target = linked ? linkedTarget(bundle) : null;
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          "article",
          {
            className: `dsh-market-next__bundle${bundle.enabled ? "" : " dsh-market-next__bundle--off"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(InstalledAvatar, { bundle }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-identity", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-title", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-name", children: bundle.name }),
                    bundle.version !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "dsh-market-next__version", children: [
                      "v",
                      bundle.version
                    ] }),
                    isOfficialBundle(bundle) && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__badge dsh-market-next__badge--state-provided", children: t("officialBadge") }),
                    protectedRow && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__badge dsh-market-next__badge--state-provided", children: t("unmanaged") })
                  ] }),
                  bundle.description !== void 0 && bundle.description !== "" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__bundle-desc", children: bundle.description }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "dsh-market-next__bundle-facts", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: `dsh-market-next__bundle-status${bundle.enabled ? " is-on" : ""}`, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__dot-state", "aria-hidden": "true" }),
                      bundle.enabled ? t("running") : t("disabled")
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__dot", children: "·" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: t("componentsCount", { n: bundle.rows.length }) }),
                    bundle.overrides.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__dot", children: "·" }),
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: t("overridesCount", { n: bundle.overrides.length }) })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__dot", children: "·" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-source", children: t(sourceKey(bundle)) }),
                    target !== null && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-path", children: target })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-actions", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    ToggleSwitch,
                    {
                      checked: bundle.enabled,
                      label: bundle.enabled ? t("disableAction", { name: bundle.name }) : t("enableAction", { name: bundle.name }),
                      title: protectedRow ? t("managedElsewhere") : void 0,
                      disabled: busy || protectedRow,
                      onChange: (next) => onToggle(bundle, next)
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-market-next__bundle-more",
                      "aria-expanded": expanded,
                      "aria-label": expanded ? t("collapse") : t("expand"),
                      title: expanded ? t("collapse") : t("expand"),
                      disabled: bundle.rows.length === 0 && bundle.overrides.length === 0,
                      onClick: () => setOpen(expanded ? null : bundle.name),
                      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IconChevronDown, { size: 14, strokeWidth: 1.6 })
                    }
                  )
                ] })
              ] }),
              expanded && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-parts", children: [
                bundle.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-part", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-part-key", children: t("rowsLabel") }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-chips", children: bundle.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-chip", title: row.moduleName, children: row.rowId }, row.rowId)) })
                ] }),
                bundle.overrides.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-part", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-part-key", children: t("overridesLabel") }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-chips", children: bundle.overrides.map((rowId2) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-chip", children: rowId2 }, rowId2)) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-parts-foot", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "dsh-market-next__button dsh-market-next__button--quiet", disabled: busy, onClick: () => onInspect(bundle), children: t("details") }),
                  state3.status !== "provided" && bundle.removable && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-market-next__button dsh-market-next__button--quiet dsh-market-next__button--danger-text",
                      disabled: busy,
                      onClick: () => onRemove(bundle),
                      children: t("uninstall")
                    }
                  )
                ] })
              ] })
            ]
          },
          bundle.name
        );
      };
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__installed", children: [
        error !== null && (bundles.length > 0 || plain.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__notice dsh-market-next__notice--danger", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: t("bundlesReadFailed", { msg: error }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onReload, disabled: loading, children: loading ? t("loading") : t("retry") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__toolbar-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: t("installedSummary", { n: bundles.length + plain.length, o: overrides }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dsh-market-next__meta-actions", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "dsh-market-next__icon-button", disabled: loading, onClick: onReload, title: t("refreshList"), children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IconRefresh, { className: loading ? "dsh-market-next__spin" : void 0, size: 15, strokeWidth: 1.5 }) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__installed-tabs", role: "tablist", "aria-label": t("installed"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": tab === "enabled",
              className: `dsh-market-next__installed-tab${tab === "enabled" ? " is-active" : ""}`,
              onClick: () => setTab("enabled"),
              children: [
                t("installed"),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__installed-tab-count", children: enabledCount })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": tab === "disabled",
              className: `dsh-market-next__installed-tab${tab === "disabled" ? " is-active" : ""}`,
              onClick: () => setTab("disabled"),
              children: [
                t("disabled"),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__installed-tab-count", children: disabledCount })
              ]
            }
          )
        ] }),
        tab === "enabled" && enabledBundles.length === 0 && plainFiltered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__muted", children: needle.trim() === "" ? t("noBundles") : t("noMatch") }),
        tab === "disabled" && disabledBundles.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__muted", children: needle.trim() === "" ? t("installedTabEmptyDisabled") : t("noMatch") }),
        [
          [t("communityBundles"), community],
          [t("officialBundles"), official]
        ].map(
          ([label, list]) => list.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "dsh-market-next__installed-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h3", { children: [
              label,
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__group-count", children: list.length })
            ] }),
            list.map(renderRow)
          ] }, label)
        ),
        tab === "enabled" && plainFiltered.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "dsh-market-next__installed-group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h3", { children: [
            t("plainDependencies"),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__group-count", children: plainFiltered.length })
          ] }),
          plainFiltered.map(({ entry, version }) => {
            const blurb = blurbOf(entry);
            return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("article", { className: "dsh-market-next__bundle dsh-market-next__bundle--plain", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-tile", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IconPackage, { size: 16, strokeWidth: 1.7 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-identity", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dsh-market-next__bundle-title", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-name", children: entry.displayName || entry.alias || entry.name }),
                  version !== null && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "dsh-market-next__version", children: [
                    "v",
                    version
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsm-badge dsm-badge--eco", children: t("plainDependencyBadge") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "dsh-market-next__bundle-desc", children: [
                  blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(AiSummaryTag, {}),
                  blurb.text
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dsh-market-next__bundle-facts", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next__bundle-source", children: t("plainDependencyNote") }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dsh-market-next__bundle-actions", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__button dsh-market-next__button--quiet",
                  onClick: () => onOpenPlain(entry),
                  children: t("details")
                }
              ) })
            ] }) }, entry.id);
          })
        ] })
      ] });
    }

    // src/plugin/package-name.ts
    function packageNameOfEntry(entry) {
      if (typeof entry.packageName === "string" && entry.packageName !== "") {
        return entry.packageName.toLowerCase();
      }
      const spec = entry.installSpec ?? "";
      if (spec !== "" && !/^[a-z][a-z0-9+.-]*:/i.test(spec)) {
        const at = spec.lastIndexOf("@");
        return (at > 0 ? spec.slice(0, at) : spec).toLowerCase();
      }
      return entry.alias.startsWith("@") ? entry.alias.toLowerCase() : "";
    }

    // src/plugin/rank-data.ts
    var import_react23 = require("react");
    function boardRequest(board, offset, limit) {
      if (board === "npm-total") return { route: "/npm-board", params: { offset: String(offset), limit: String(limit) } };
      return { route: "/rank", params: { board, offset: String(offset), limit: String(limit) } };
    }
    function boardsAfter(previous, page) {
      const next = page.boards;
      return Array.isArray(next) && next.length > 0 ? next : previous;
    }
    var BOARD_ORDER = ["stars", "star-gain", "npm-total", "npm-week", "new-arrivals", "active"];
    function orderBoards(boards) {
      const rankOf = (id) => {
        const index = BOARD_ORDER.indexOf(id);
        return index === -1 ? BOARD_ORDER.length : index;
      };
      return [...boards].sort((a, b) => rankOf(a.id) - rankOf(b.id));
    }
    var RANK_PAGE_SIZE = 50;
    function orderRankEntries(entries) {
      const rankOf = (entry) => {
        const value = entry.boardRank ?? entry.rank;
        return Number.isFinite(value) && value > 0 ? value : Number.MAX_SAFE_INTEGER;
      };
      return [...entries].sort((a, b) => rankOf(a) - rankOf(b) || a.name.localeCompare(b.name));
    }
    function useRank(board, enabled = true) {
      const [entries, setEntries] = (0, import_react23.useState)([]);
      const [boards, setBoards] = (0, import_react23.useState)([]);
      const [labels, setLabels] = (0, import_react23.useState)({});
      const [total, setTotal] = (0, import_react23.useState)(0);
      const [nextOffset, setNextOffset] = (0, import_react23.useState)(null);
      const [loading, setLoading] = (0, import_react23.useState)(true);
      const [error, setError] = (0, import_react23.useState)(null);
      const [nonce, setNonce] = (0, import_react23.useState)(0);
      const [inFlight, setInFlight] = (0, import_react23.useState)(false);
      const lock = (0, import_react23.useRef)(false);
      const generation = (0, import_react23.useRef)(0);
      (0, import_react23.useEffect)(() => {
        if (!enabled) return void 0;
        let cancelled = false;
        const controller = new AbortController();
        generation.current += 1;
        lock.current = false;
        setLoading(true);
        setNextOffset(null);
        const first = boardRequest(board, 0, RANK_PAGE_SIZE);
        apiGet(first.route, first.params, { signal: controller.signal }).then((data) => {
          if (cancelled) return;
          setEntries(data.entries);
          setBoards((current3) => boardsAfter(current3, data));
          setLabels(data.labels ?? {});
          setTotal(data.total);
          setNextOffset(data.nextOffset);
          setError(null);
          setLoading(false);
        }).catch((failure) => {
          if (cancelled || isAbort(failure)) return;
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [board, nonce, enabled]);
      const loadMore = (0, import_react23.useCallback)(() => {
        if (nextOffset === null || lock.current) return;
        lock.current = true;
        setInFlight(true);
        const startedFor = generation.current;
        const more = boardRequest(board, nextOffset, RANK_PAGE_SIZE);
        apiGet(more.route, more.params).then((data) => {
          if (startedFor !== generation.current) return;
          setEntries((current3) => {
            const seen = new Set(current3.map((entry) => entry.id));
            return [...current3, ...data.entries.filter((entry) => !seen.has(entry.id))];
          });
          setNextOffset(data.nextOffset);
          setError(null);
        }).catch((failure) => {
          if (startedFor !== generation.current) return;
          setError(failure instanceof Error ? failure.message : String(failure));
        }).finally(() => {
          if (startedFor !== generation.current) return;
          lock.current = false;
          setInFlight(false);
        });
      }, [board, nextOffset]);
      const retry = (0, import_react23.useCallback)(() => setNonce((value) => value + 1), []);
      return {
        entries,
        boards,
        labels,
        total,
        // A page load and a first-page load both mean "still fetching", so the sentinel
        // spinner covers whichever is running.
        loading: loading || inFlight,
        error,
        hasMore: nextOffset !== null,
        loadMore,
        retry
      };
    }

    // src/plugin/rank-view.tsx
    var import_react24 = require("react");
    var import_jsx_runtime18 = require("react/jsx-runtime");
    var LOADING_LINE_DELAY_MS = 400;
    function useDelayedFlag(active, delay) {
      const [on, setOn] = (0, import_react24.useState)(false);
      (0, import_react24.useEffect)(() => {
        if (!active) {
          setOn(false);
          return void 0;
        }
        const timer = setTimeout(() => setOn(true), delay);
        return () => clearTimeout(timer);
      }, [active, delay]);
      return on;
    }
    function labelTitle(labels, id) {
      const raw = labels[id]?.title;
      if (typeof raw === "string") return raw;
      if (raw === void 0) return "";
      const lang = getLang();
      return raw[lang] ?? raw.zh ?? raw.en ?? "";
    }
    function cumulativeBucket(entry, labels) {
      if (entry.category !== "npm-total") return null;
      const id = entry.labels.find((label) => label.startsWith("npm-total-"));
      if (id === void 0) return null;
      const title = labelTitle(labels, id);
      return title === "" ? null : title;
    }
    function RankView({
      entries,
      labels,
      loading,
      error,
      hasMore,
      onOpen,
      onInstall,
      onRetry,
      onLoadMore
    }) {
      const sentinel = useInfiniteScroll({ hasMore, loading, onReach: onLoadMore });
      const ordered = orderRankEntries(entries);
      const showLoading = useDelayedFlag(loading, LOADING_LINE_DELAY_MS);
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "dshso-market__rank", children: [
        error !== null && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "dshso-market__notice dshso-market__notice--danger", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: t("indexReadFailed", { msg: error }) }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { type: "button", className: "dshso-market__button", onClick: onRetry, children: t("retry") })
        ] }),
        showLoading && entries.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "dshso-market__muted", children: t("loading") }),
        !loading && entries.length === 0 && error === null && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "dshso-market__muted", children: t("noMatch") }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("ol", { className: "dshso-market__rank-list", children: ordered.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          RankRow,
          {
            entry,
            labels,
            onOpen: () => onOpen(entry),
            onInstall: () => onInstall(entry)
          },
          `${entry.category}:${entry.id}`
        )) }),
        hasMore && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { ref: sentinel, className: "dshso-market__sentinel", "aria-hidden": "true", children: loading && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dshso-market__spinner" }) })
      ] });
    }
    function ownerOfRank(entry) {
      for (const candidate of [entry.repository, entry.source]) {
        if (typeof candidate !== "string" || candidate === "") continue;
        const shorthand = /^github:([^/\s]+)\//i.exec(candidate);
        if (shorthand !== null) return shorthand[1];
        const url = /(?:github\.com[/:])([^/\s]+)\//i.exec(candidate);
        if (url !== null) return url[1];
      }
      return entry.author === "" ? null : entry.author;
    }
    function RankRow({
      entry,
      labels,
      onOpen,
      onInstall
    }) {
      const title = entry.title !== "" ? entry.title : entry.name;
      const shown = entry.boardRank ?? entry.rank;
      const exactTotal = entry.category === "npm-total" && typeof entry.downloadsTotal === "number" ? entry.downloadsTotal : null;
      const cumulative = exactTotal === null ? cumulativeBucket(entry, labels) : null;
      const blurb = blurbOf(entry);
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("li", { className: "dshso-market__rank-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("button", { type: "button", className: "dshso-market__rank-main", onClick: onOpen, children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: `dshso-market__rank-index${shown <= 3 ? " dshso-market__rank-index--top" : ""}`, children: shown > 0 ? shown : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(PluginAvatar, { id: entry.id, name: title, alias: entry.name, owner: ownerOfRank(entry), size: 34 }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dshso-market__rank-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dshso-market__rank-title-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dshso-market__card-title", children: title }),
              entry.author !== "" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dshso-market__muted", children: entry.author }),
              typeof entry.level === "number" && entry.level > 0 && (/ecosystem/i.test(entry.levelLabel ?? "") ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dsm-badge dsm-badge--eco", title: t("ecosystemPluginHint"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(IconPackage, { size: 10, strokeWidth: 1.8 }),
                `L${entry.level} · ${levelLabel(entry.level, entry.levelLabel ?? "")}`
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: `dsm-badge${entry.level >= 4 ? " dsm-badge--ok" : ""}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(IconCheck, { size: 11, strokeWidth: 2.4 }),
                `L${entry.level} ${levelLabel(entry.level, entry.levelLabel ?? "")}`
              ] })),
              typeof entry.riskLevel === "string" && entry.riskLevel !== "" && entry.riskLevel !== "unknown" && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
                "span",
                {
                  className: "dsm-badge" + (entry.riskLevel === "medium" ? " dsm-badge--warn" : entry.riskLevel === "high" || entry.riskLevel === "critical" ? " dsm-badge--danger" : ""),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dsm-dot" }),
                    riskLabel(entry.riskLevel)
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dshso-market__card-desc", children: [
              blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(AiSummaryTag, {}),
              blurb.text === "" ? t("noDescription") : blurb.text
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dshso-market__rank-stats", children: [
            entry.stars > 0 && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dshso-market__stat", title: t("starsLabel", { n: entry.stars }), children: [
              "★ ",
              compact(entry.stars)
            ] }),
            exactTotal !== null ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dshso-market__stat", title: t("totalDownloadsLabel", { n: exactTotal }), children: [
              "↓ ",
              compact(exactTotal)
            ] }) : cumulative !== null ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dshso-market__stat", title: t("cumulativeLabel"), children: cumulative }) : entry.downloads !== null && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dshso-market__stat", title: t("downloadsLabel", { n: entry.downloads }), children: [
              "↓ ",
              compact(entry.downloads)
            ] })
          ] })
        ] }),
        entry.installSpec != null && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          "button",
          {
            type: "button",
            className: "dshso-market__rank-install",
            title: t("install"),
            onClick: onInstall,
            children: t("install")
          }
        )
      ] });
    }

    // src/plugin/toolbar.tsx
    var import_react25 = require("react");
    var import_jsx_runtime19 = require("react/jsx-runtime");
    function FilterPanel({
      query,
      onChange,
      onReset,
      onRefresh,
      refreshing = false
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "dsh-market-next__filters", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FacetGroup, { label: t("verification"), children: LEVELS.map((level) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          FacetToggle,
          {
            active: query.levels.includes(level),
            label: `L${level}`,
            onToggle: () => onChange({ levels: toggle(query.levels, level), offset: 0 })
          },
          level
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FacetGroup, { label: t("risk"), children: RISKS.map((risk) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          FacetToggle,
          {
            active: query.risks.includes(risk),
            label: riskLabel(risk),
            onToggle: () => onChange({ risks: toggle(query.risks, risk), offset: 0 })
          },
          risk
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(FacetGroup, { label: t("kind"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FacetToggle, { active: query.kinds.length === 0, label: t("all"), onToggle: () => onChange({ kinds: [], offset: 0 }) }),
          KINDS.map((kind) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            FacetToggle,
            {
              active: query.kinds.includes(kind),
              label: kindLabel(kind),
              onToggle: () => onChange({ kinds: toggle(query.kinds, kind), offset: 0 })
            },
            kind
          ))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "dsh-market-next__filters-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("label", { className: "dsh-market-next__check", children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
              "input",
              {
                type: "checkbox",
                checked: query.installable,
                onChange: (event) => onChange({ installable: event.target.checked, offset: 0 })
              }
            ),
            t("installableOnly")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onReset, children: t("resetFilters") }),
          onRefresh !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-market-next__button",
              disabled: refreshing,
              onClick: onRefresh,
              children: refreshing ? t("refreshing") : t("refreshIndex")
            }
          )
        ] })
      ] });
    }
    function FacetGroup({ label, children }) {
      return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "dsh-market-next__facet-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "dsh-market-next__facet-label", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "dsh-market-next__facet-values", children })
      ] });
    }
    function FacetToggle({ active, label, onToggle }) {
      return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        "button",
        {
          type: "button",
          className: `dsh-market-next__chip${active ? " dsh-market-next__chip--active" : ""}`,
          "aria-pressed": active,
          onClick: onToggle,
          children: label
        }
      );
    }
    function toggle(list, value) {
      return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
    }

    // src/plugin/updates.ts
    var import_react26 = require("react");
    var CACHE_TTL_MS = 10 * 60 * 1e3;
    var CONCURRENCY = 3;
    var cache = /* @__PURE__ */ new Map();
    function newestUsable(versions) {
      const usable = (version) => version.bundle !== false && version.incompatible === void 0;
      const stable = versions.filter((version) => usable(version) && version.prerelease !== true);
      const pool = stable.length > 0 ? stable : versions.filter(usable);
      return pool[0]?.version ?? null;
    }
    async function mapLimit(items, limit, mapper) {
      const results = new Array(items.length);
      let cursor = 0;
      const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
        for (; ; ) {
          const index = cursor;
          cursor += 1;
          if (index >= items.length) return;
          results[index] = await mapper(items[index]);
        }
      });
      await Promise.all(workers);
      return results;
    }
    function useUpdates({
      controller,
      bundles,
      enabled
    }) {
      const [items, setItems] = (0, import_react26.useState)([]);
      const [checking, setChecking] = (0, import_react26.useState)(false);
      const [checked, setChecked] = (0, import_react26.useState)(false);
      const [error, setError] = (0, import_react26.useState)(null);
      const [nonce, setNonce] = (0, import_react26.useState)(0);
      const running = (0, import_react26.useRef)(false);
      const candidates = (0, import_react26.useMemo)(
        () => bundles.filter(
          (bundle) => bundle.installed && (bundle.update === "registry" || bundle.update === void 0 && bundle.updatable === true) && typeof bundle.version === "string" && bundle.version !== ""
        ),
        [bundles]
      );
      const signature = candidates.map((bundle) => `${bundle.name}@${String(bundle.version)}`).join("|");
      (0, import_react26.useEffect)(() => {
        if (!enabled || running.current) return;
        if (candidates.length === 0) {
          setItems([]);
          setChecked(true);
          return;
        }
        let cancelled = false;
        running.current = true;
        setChecking(true);
        setError(null);
        void (async () => {
          try {
            const results = await mapLimit(candidates, CONCURRENCY, async (bundle) => {
              const installed = bundle.version;
              const key = `${bundle.name}@${installed}`;
              const remembered = cache.get(key);
              if (remembered !== void 0 && Date.now() - remembered.at < CACHE_TTL_MS) {
                return {
                  name: bundle.name,
                  installed,
                  latest: remembered.latest,
                  registry: remembered.registry,
                  failure: null
                };
              }
              try {
                const list = await controller.listVersions(bundle.name);
                if (list.status !== "listed") {
                  cache.set(key, { latest: null, registry: null, at: Date.now() });
                  return { name: bundle.name, installed, latest: null, registry: null, failure: null };
                }
                const latest = newestUsable(list.versions);
                cache.set(key, { latest, registry: list.registry, at: Date.now() });
                return { name: bundle.name, installed, latest, registry: list.registry, failure: null };
              } catch (failure) {
                return {
                  name: bundle.name,
                  installed,
                  latest: null,
                  registry: null,
                  failure: failure instanceof Error ? failure.message : String(failure)
                };
              }
            });
            if (cancelled) return;
            const failures = results.filter((row) => row.failure !== null);
            if (failures.length > 0 && failures.length === results.length) {
              setError(failures[0]?.failure ?? "the update check failed");
            }
            const available = results.filter((row) => row.latest !== null);
            setItems(available);
            setChecked(true);
          } catch (failure) {
            if (!cancelled) setError(failure instanceof Error ? failure.message : String(failure));
          } finally {
            running.current = false;
            if (!cancelled) setChecking(false);
          }
        })();
        return () => {
          cancelled = true;
        };
      }, [enabled, signature, nonce, candidates, controller]);
      const check2 = (0, import_react26.useCallback)(() => {
        cache.clear();
        setNonce((value) => value + 1);
      }, []);
      const dismiss = (0, import_react26.useCallback)((name) => {
        setItems((current3) => current3.filter((item) => item.name !== name));
      }, []);
      return { items, checking, checked, error, check: check2, dismiss };
    }

    // src/plugin/settings.ts
    var KEY = "dsh-market-next:install-settings";
    var DEFAULT_SETTINGS = {
      registry: NPMMIRROR_REGISTRY,
      preferNpm: true,
      proxy: "auto"
    };
    function loadSettings() {
      try {
        const raw = window.localStorage.getItem(KEY);
        if (raw === null) return { ...DEFAULT_SETTINGS };
        const parsed = JSON.parse(raw);
        return {
          registry: typeof parsed?.registry === "string" ? parsed.registry : DEFAULT_SETTINGS.registry,
          preferNpm: typeof parsed?.preferNpm === "boolean" ? parsed.preferNpm : DEFAULT_SETTINGS.preferNpm,
          // Existing profiles may carry a manually chosen proxy. The new model is one
          // auto-probe switch, so any legacy non-empty value means "try the accelerators".
          proxy: typeof parsed?.proxy === "string" && parsed.proxy.trim() !== "" ? "auto" : DEFAULT_SETTINGS.proxy
        };
      } catch {
        return { ...DEFAULT_SETTINGS };
      }
    }
    function saveSettings(settings) {
      try {
        window.localStorage.setItem(KEY, JSON.stringify(settings));
      } catch {
      }
    }
    function registryOption(registry) {
      const trimmed = registry.trim();
      return /^https?:\/\//i.test(trimmed) ? trimmed : void 0;
    }

    // src/plugin/settings-sheet.tsx
    var import_react27 = require("react");
    var import_jsx_runtime20 = require("react/jsx-runtime");
    var NPM_PRESETS = [
      { label: "npmmirror", url: NPMMIRROR_REGISTRY },
      { label: "腾讯云", url: "https://mirrors.cloud.tencent.com/npm/" },
      { label: "npmjs", url: "https://registry.npmjs.org" }
    ];
    var GITHUB_PRESETS = [
      { label: "ghproxy", url: "https://ghproxy.net/" },
      { label: "gh-proxy", url: "https://gh-proxy.com/" },
      { label: "ghfast", url: "https://ghfast.top/" }
    ];
    function SettingsSheet({
      settings,
      hostRegistry,
      onSave,
      onClose
    }) {
      const [tab, setTab] = (0, import_react27.useState)("network");
      const [draft, setDraft] = (0, import_react27.useState)(settings);
      const [testing, setTesting] = (0, import_react27.useState)(false);
      const [test, setTest] = (0, import_react27.useState)({ tone: "idle", text: t("testIdle") });
      const npmOn = draft.registry.trim() !== "";
      const githubOn = draft.proxy.trim() !== "";
      const update = (patch) => {
        setDraft((current3) => ({ ...current3, ...patch }));
        setTest({ tone: "idle", text: t("testIdle") });
      };
      const toggleNpm = () => {
        update({ registry: npmOn ? "" : NPMMIRROR_REGISTRY });
      };
      const toggleGithub = () => {
        update({ proxy: githubOn ? "" : "auto" });
      };
      const runTest = async () => {
        const npmTargets = npmOn ? [draft.registry.trim()] : [];
        const githubTargets = githubOn ? GITHUB_PRESETS.map((preset) => preset.url) : [];
        if (npmTargets.length === 0 && githubTargets.length === 0) {
          setTest({ tone: "idle", text: t("testNoTarget") });
          return;
        }
        setTesting(true);
        setTest({ tone: "idle", text: t("testing") });
        try {
          const npmResults = await Promise.all(
            npmTargets.map((url) => apiGet("/probe", { url }))
          );
          const githubResults = await Promise.all(
            githubTargets.map((url) => apiGet("/probe", { url }))
          );
          const npmOk = npmResults.every((result) => result.reachable);
          const githubOk = githubResults.length === 0 || githubResults.some((result) => result.reachable);
          const times = [...npmResults, ...githubResults].map((result) => result.ms);
          const slowest = times.length === 0 ? 0 : Math.max(...times);
          setTest(
            npmOk && githubOk ? { tone: "ok", text: t("testOk", { ms: slowest }) } : { tone: "bad", text: t("testFail") }
          );
        } catch {
          setTest({ tone: "bad", text: t("testFail") });
        } finally {
          setTesting(false);
        }
      };
      const save = () => {
        onSave({
          registry: registryOption(draft.registry) ?? "",
          preferNpm: draft.preferNpm,
          proxy: draft.proxy.trim()
        });
      };
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "dsh-market-next__detail-overlay", role: "presentation", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
        "div",
        {
          className: "dsm-settings",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "dsm-settings-title",
          onClick: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h2", { id: "dsm-settings-title", children: t("settingsTitle") }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "dsm-set-sub", children: t("settingsSubtitle") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "dsm-set-close", onClick: onClose, "aria-label": t("close"), title: t("close"), children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconClose, { size: 16, strokeWidth: 1.6 }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "dsm-set-tabs", role: "tablist", "aria-label": t("settingsTabs"), children: [
              ["network", t("settingsTabNetwork")],
              ["about", t("settingsTabAbout")]
            ].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": tab === id,
                className: `dsm-set-tab${tab === id ? " is-active" : ""}`,
                onClick: () => setTab(id),
                children: label
              },
              id
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-body", children: [
              tab === "network" && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("section", { className: "dsm-set-sec", children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-sec-h", children: [
                  t("installAcceleration"),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "dsm-set-kicker", children: "NETWORK" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "dsm-set-sec-d", children: t("settingsIntro") }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-note", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconShield, { size: 14, strokeWidth: 1.6 }),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: t("settingsNote") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-group", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-row", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-row-main", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-row-h", children: [
                        t("npmInstallMethod"),
                        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "dsm-set-tag", children: ".TGZ" })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "dsm-set-row-d", children: t("npmInstallDesc") })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-switch" + (npmOn ? " is-on" : ""),
                        role: "switch",
                        "aria-checked": npmOn,
                        "aria-label": t("npmInstallMethod"),
                        onClick: toggleNpm,
                        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", {})
                      }
                    )
                  ] }),
                  npmOn && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-config", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "dsm-set-field-k", children: t("mirrorSource") }),
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-input", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                          "input",
                          {
                            type: "url",
                            value: draft.registry,
                            spellCheck: false,
                            "aria-label": t("mirrorSource"),
                            placeholder: NPMMIRROR_REGISTRY,
                            onChange: (event) => update({ registry: event.target.value })
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "dsm-set-input-suffix", children: "registry" })
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "dsm-set-presets", children: NPM_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-set-preset" + (draft.registry.trim() === preset.url ? " is-active" : ""),
                        onClick: () => update({ registry: preset.url }),
                        children: preset.label
                      },
                      preset.url
                    )) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("label", { className: "dsm-set-strategy", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                      "input",
                      {
                        type: "checkbox",
                        checked: draft.preferNpm,
                        onChange: (event) => update({ preferNpm: event.target.checked })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { children: [
                      t("preferNpm"),
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: t("preferNpmHint") })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-group", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-row", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-row-main", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-row-h", children: [
                        t("githubInstallMethod"),
                        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "dsm-set-tag", children: ".GIT" })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "dsm-set-row-d", children: t("githubInstallDesc") })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-switch" + (githubOn ? " is-on" : ""),
                        role: "switch",
                        "aria-checked": githubOn,
                        "aria-label": t("githubInstallMethod"),
                        onClick: toggleGithub,
                        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", {})
                      }
                    )
                  ] }),
                  githubOn && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "dsm-set-config", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "dsm-set-row-d", children: t("githubAccelAutoHint") }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-test", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "dsm-set-test-btn", disabled: testing, onClick: () => void runTest(), children: [
                    testing ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconRefresh, { size: 12, strokeWidth: 1.8, className: "dsm-spin" }) : null,
                    testing ? t("testing") : t("testConnection")
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { className: "dsm-set-test-result is-" + test.tone, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "dsm-set-dot" }),
                    test.text
                  ] }),
                  hostRegistry !== null && !npmOn && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { className: "dsm-set-host", children: [
                    t("registryHost"),
                    "：",
                    hostRegistry
                  ] })
                ] })
              ] }),
              tab === "about" && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("section", { className: "dsm-set-sec dsm-about", children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-about-brand", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "dsm-about-mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconBrandMark, { size: 24 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("strong", { children: "DSH.SO" }),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: t("brandSub") })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "dsm-about-desc", children: t("aboutDescription") }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "dsm-about-ships", children: t("aboutShipsAs") }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("dl", { className: "dsm-about-meta", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("dt", { children: t("aboutVersion") }),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("dd", { children: [
                      "v",
                      MARKET_VERSION
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("dt", { children: t("aboutPackage") }),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("code", { children: MARKET_PACKAGE }) })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-about-links", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { href: withDshUtm(MARKET_WEBSITE), target: "_blank", rel: "noopener noreferrer", children: [
                    t("aboutWebsite"),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconExternal, { size: 11, strokeWidth: 1.7 })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { href: MARKET_REPOSITORY, target: "_blank", rel: "noopener noreferrer", children: [
                    t("aboutRepository"),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconExternal, { size: 11, strokeWidth: 1.7 })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-about-feedback", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "dsm-about-feedback-h", children: t("aboutFeedbackTitle") }),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "dsm-about-feedback-d", children: t("aboutFeedbackDesc") }),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-about-links dsm-about-links--feedback", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
                      "a",
                      {
                        href: `mailto:${MARKET_FEEDBACK_EMAIL}?subject=${encodeURIComponent(
                          t("aboutFeedbackMailSubject")
                        )}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconMail, { size: 11, strokeWidth: 1.7 }),
                          t("aboutFeedbackEmail")
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { href: MARKET_ISSUES_URL, target: "_blank", rel: "noopener noreferrer", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconIssue, { size: 11, strokeWidth: 1.7 }),
                      t("aboutFeedbackIssue")
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "dsm-set-note", children: [
                  t("aboutDataNote"),
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { href: DATA_LICENSE_URL, target: "_blank", rel: "noopener noreferrer license", children: [
                    DATA_LICENSE_NAME,
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IconExternal, { size: 10, strokeWidth: 1.7 })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "dsm-set-foot", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "dsm-set-foot-hint", children: tab === "network" ? t("saveHint") : "" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "dsm-set-btn", onClick: onClose, children: tab === "network" ? t("cancel") : t("close") }),
              tab === "network" && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "dsm-set-btn dsm-set-btn--primary", onClick: save, children: t("save") })
            ] })
          ]
        }
      ) });
    }

    // src/plugin/spec-title.ts
    function titleFromSpec(spec) {
      if (spec === null || spec === "") return null;
      const text = spec.trim();
      const hosted = /^(?:github|gitlab|bitbucket):([^#\s]+)/i.exec(text);
      if (hosted !== null && hosted[1] !== "") return hosted[1];
      const url = /^[a-z][a-z0-9+.-]*:\/\/([^#\s]+)/i.exec(text);
      if (url !== null) {
        const path = url[1].replace(/\.git$/, "").replace(/^www\./, "");
        return path === "" ? null : path;
      }
      const at = text.lastIndexOf("@");
      const name = at > 0 ? text.slice(0, at) : text;
      return name === "" ? null : name;
    }

    // src/plugin/panel.tsx
    var import_jsx_runtime21 = require("react/jsx-runtime");
    var BUNDLE_CACHE_TTL_MS2 = 3e4;
    var AUTO_CHECK_INTERVAL_MS = 60 * 60 * 1e3;
    function nextRequestId() {
      const uuid = globalThis.crypto?.randomUUID?.();
      if (typeof uuid === "string") return uuid;
      return `mkt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    }
    function npmPackageNameOf(spec) {
      if (/^(github:|https?:|git\+|git@|link:|file:|\.)/i.test(spec)) return null;
      if (spec.startsWith("@")) {
        const slash = spec.indexOf("/");
        if (slash < 2) return null;
        const at2 = spec.indexOf("@", slash);
        return at2 === -1 ? spec : spec.slice(0, at2);
      }
      const at = spec.lastIndexOf("@");
      return at > 0 ? spec.slice(0, at) : spec;
    }
    async function probeInstalled(controller, name) {
      let probe;
      try {
        probe = await apiGet("/probe-install", { name });
      } catch {
        return { state: "warn", message: t("probeUnavailable") };
      }
      if (!probe.installed) return { state: "fail", message: t("probePackageMissing") };
      if (!probe.manifest) return { state: "fail", message: t("probeManifestMissing") };
      if (!probe.direct) return { state: "warn", message: t("probeIndirect") };
      if (probe.missingPatches.length > 0) {
        return { state: "fail", message: t("probePatchMissing", { patches: probe.missingPatches.join(", ") }) };
      }
      if (probe.bundleDeclared) {
        let bundles;
        try {
          bundles = await controller.listBundles();
        } catch {
          return { state: "warn", message: t("probeUnavailable") };
        }
        const bundle = bundles.find((item) => item.name === name);
        if (bundle === void 0) return { state: "fail", message: t("probeBundleMissing") };
        if (bundle.error !== void 0) {
          return {
            state: "fail",
            message: t("probeBundleError", {
              msg: bundle.error.diagnostic ?? bundle.error.code ?? "unknown"
            })
          };
        }
        if (!bundle.enabled) return { state: "warn", message: t("probeDisabled") };
      }
      if (probe.issues.includes("main-missing")) return { state: "warn", message: t("probeMainMissing") };
      if (probe.issues.includes("bin-missing")) {
        return { state: "warn", message: t("probeBinMissing", { bins: probe.missingBins.join(", ") }) };
      }
      return { state: "ok", message: t("probePassed") };
    }
    var bundleCache2 = {
      value: null,
      at: 0,
      /**
       * @returns the cached list, or null when there is none or it is stale.
       */
      get() {
        if (this.value === null) return null;
        if (Date.now() - this.at > BUNDLE_CACHE_TTL_MS2) return null;
        return this.value;
      },
      /**
       * @param list - the freshly read list.
       * @returns nothing.
       */
      set(list) {
        this.value = list;
        this.at = Date.now();
      }
    };
    var RAIL_KEY = "dsh-market-next:rail:v1";
    function readRailOpen() {
      try {
        return window.localStorage.getItem(RAIL_KEY) !== "closed";
      } catch {
        return true;
      }
    }
    var EMPTY_PANEL_INFO = (() => null);
    function MarketPanel({ controller, usePanelInfo, embedded = false }) {
      const [query, setQuery] = (0, import_react28.useState)(() => readHash().state);
      const [listToken, setListToken] = (0, import_react28.useState)(0);
      const [bundles, setBundles] = (0, import_react28.useState)([]);
      const [bundlesLoading, setBundlesLoading] = (0, import_react28.useState)(true);
      const [bundlesError, setBundlesError] = (0, import_react28.useState)(null);
      const [plainDeps, setPlainDeps] = (0, import_react28.useState)([]);
      const [plainEntries, setPlainEntries] = (0, import_react28.useState)([]);
      const [confirm, setConfirm] = (0, import_react28.useState)(null);
      const [working, setWorking] = (0, import_react28.useState)(null);
      const [toast, setToast] = (0, import_react28.useState)(null);
      const [detailEntry, setDetailEntry] = (0, import_react28.useState)(null);
      const [settings, setSettings] = (0, import_react28.useState)(
        () => typeof window === "undefined" ? DEFAULT_SETTINGS : loadSettings()
      );
      const [settingsOpen, setSettingsOpen] = (0, import_react28.useState)(false);
      const [language, setLanguage] = (0, import_react28.useState)(() => getLang());
      const themeMode = (0, import_react28.useSyncExternalStore)(subscribeThemeMode, getThemeMode, getThemeMode);
      const cycleTheme = (0, import_react28.useCallback)(() => setThemeMode(nextThemeMode(themeMode)), [themeMode]);
      const [installAccel, setInstallAccel] = (0, import_react28.useState)(null);
      const [installedNeedle, setInstalledNeedle] = (0, import_react28.useState)("");
      const [viewNeedle, setViewNeedle] = (0, import_react28.useState)("");
      const [searchDraft, setSearchDraft] = (0, import_react28.useState)(query.q);
      const [filtersOpen, setFiltersOpen] = (0, import_react28.useState)(false);
      const [railOpen, setRailOpen] = (0, import_react28.useState)(() => typeof window === "undefined" ? true : readRailOpen());
      const [hostRegistry, setHostRegistry] = (0, import_react28.useState)(null);
      const runList = (0, import_react28.useSyncExternalStore)(subscribeInstallRuns, installRunsSnapshot, installRunsSnapshot);
      const [openRun, setOpenRun] = (0, import_react28.useState)(null);
      const loadBundlesRef = (0, import_react28.useRef)(null);
      const lastAutoRefreshRef = (0, import_react28.useRef)(0);
      const subjectRef = (0, import_react28.useRef)(null);
      const { status, statusError, reloadStatus } = useStatus();
      const runtimeVersion = status?.dshVersion ?? bootReleaseVersion();
      const { state: listing, showMore, retry } = useListing(query, listToken);
      const { refreshing, refresh } = useRefresh();
      const favorites = useFavorites();
      const saved = useEntries(favorites.ids);
      const account = useAccount({ controller, favorites });
      (0, import_react28.useEffect)(() => {
        const code = shareCodeFromLocation();
        if (code !== null) void openShareCode(code);
      }, []);
      const [allowUpdateCheck, setAllowUpdateCheck] = (0, import_react28.useState)(false);
      const updates = useUpdates({
        controller,
        bundles,
        enabled: query.view === "updates" || allowUpdateCheck
      });
      const selfUpdate = updates.items.find((item) => isSelfBundle(item.name)) ?? null;
      const sentinel = useInfiniteScroll({
        hasMore: listing.page !== null && listing.page.nextOffset !== null,
        loading: listing.loading,
        onReach: showMore
      });
      (0, import_react28.useEffect)(() => {
        writeHash(query);
      }, [query]);
      (0, import_react28.useEffect)(() => {
        try {
          window.localStorage.setItem(RAIL_KEY, railOpen ? "open" : "closed");
        } catch {
        }
      }, [railOpen]);
      (0, import_react28.useEffect)(() => subscribeHash((next) => setQuery(next)), []);
      (0, import_react28.useEffect)(() => {
        setSearchDraft(query.q);
      }, [query.q]);
      (0, import_react28.useEffect)(() => {
        if (query.view !== "market" || searchDraft === query.q) return void 0;
        const timer = window.setTimeout(() => {
          setQuery((current3) => ({ ...current3, view: "market", rank: false, q: searchDraft, offset: 0 }));
        }, 250);
        return () => window.clearTimeout(timer);
      }, [searchDraft, query.q, query.view]);
      (0, import_react28.useEffect)(() => {
        const off = controller.onInstallLog((chunk) => {
          const current3 = installRunsSnapshot();
          const target = typeof chunk.requestId === "string" && current3.some((run2) => run2.requestId === chunk.requestId) ? chunk.requestId : current3.find((run2) => run2.phase === "running")?.requestId;
          if (target === void 0) return;
          const run = getInstallRun(target);
          if (run === void 0) return;
          patchInstallRun(target, { log: appendChunk(run.log, chunk) });
        });
        return off;
      }, [controller]);
      const loadPlainDependencies = (0, import_react28.useCallback)(async () => {
        try {
          const data = await apiGet("/dependencies");
          setPlainDeps(Array.isArray(data?.dependencies) ? data.dependencies : []);
          setPlainEntries(Array.isArray(data?.entries) ? data.entries : []);
        } catch {
          setPlainDeps([]);
          setPlainEntries([]);
        }
      }, []);
      (0, import_react28.useEffect)(() => {
        let timer;
        const off = controller.onBundlesChanged(() => {
          if (timer !== void 0) window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            timer = void 0;
            void loadBundlesRef.current?.({ force: true });
            void loadPlainDependencies();
          }, 700);
        });
        return () => {
          off();
          if (timer !== void 0) window.clearTimeout(timer);
        };
      }, [controller, loadPlainDependencies]);
      const loadBundles2 = (0, import_react28.useCallback)(async (options = {}) => {
        const cached = bundleCache2.get();
        if (options.force !== true && cached !== null) {
          setBundles(cached);
          setBundlesError(null);
          setBundlesLoading(false);
          return;
        }
        if (!controller.available) {
          setBundlesError(t("installedUnavailable"));
          setBundlesLoading(false);
          return;
        }
        setBundlesLoading(true);
        try {
          const list = await controller.listBundles();
          bundleCache2.set(list);
          setBundles(list);
          setBundlesError(null);
        } catch (error) {
          setBundlesError(error instanceof Error ? error.message : String(error));
        } finally {
          setBundlesLoading(false);
        }
      }, [controller]);
      (0, import_react28.useEffect)(() => {
        loadBundlesRef.current = loadBundles2;
      }, [loadBundles2]);
      (0, import_react28.useEffect)(() => {
        if (bundleCache2.get() !== null) {
          void loadBundles2();
          return void 0;
        }
        const timer = window.setTimeout(() => void loadBundles2(), 400);
        return () => window.clearTimeout(timer);
      }, [loadBundles2]);
      (0, import_react28.useEffect)(() => {
        if (query.view === "installed") {
          void loadBundles2({ force: true });
          void loadPlainDependencies();
        }
      }, [query.view, loadBundles2, loadPlainDependencies]);
      (0, import_react28.useEffect)(() => {
        void loadPlainDependencies();
      }, [loadPlainDependencies]);
      (0, import_react28.useEffect)(() => {
        if ((status?.count ?? 0) > 0) void loadPlainDependencies();
      }, [status?.count, loadPlainDependencies]);
      (0, import_react28.useEffect)(() => {
        if (allowUpdateCheck || bundlesLoading || bundles.length === 0) return void 0;
        const timer = window.setTimeout(() => setAllowUpdateCheck(true), 2500);
        return () => window.clearTimeout(timer);
      }, [allowUpdateCheck, bundlesLoading, bundles.length]);
      const mountedAt = (0, import_react28.useRef)(typeof performance === "undefined" ? 0 : performance.now());
      const reported = (0, import_react28.useRef)({ page: false, bundles: false, paint: false });
      (0, import_react28.useEffect)(() => {
        if (listing.page === null || reported.current.page) return;
        reported.current.page = true;
        apiPerf("firstPage", performance.now() - mountedAt.current, `${listing.loaded.length} rows`);
      }, [listing.page, listing.loaded.length]);
      (0, import_react28.useEffect)(() => {
        if (bundlesLoading || reported.current.bundles) return;
        reported.current.bundles = true;
        apiPerf("bundles", performance.now() - mountedAt.current, `${bundles.length} bundles`);
      }, [bundlesLoading, bundles.length]);
      (0, import_react28.useEffect)(() => {
        if (reported.current.paint) return;
        reported.current.paint = true;
        requestAnimationFrame(() => apiPerf("paint", performance.now() - mountedAt.current));
      }, []);
      const change = (0, import_react28.useCallback)((patch) => {
        setQuery((current3) => ({ ...current3, ...patch }));
      }, []);
      const openEntry = (0, import_react28.useCallback)((entry) => {
        setDetailEntry(entry);
        setQuery((current3) => ({ ...current3, peekId: entry.id }));
      }, []);
      const closeEntry = (0, import_react28.useCallback)(() => {
        setDetailEntry(null);
        setQuery((current3) => ({ ...current3, peekId: "" }));
      }, []);
      const openEntryById = (0, import_react28.useCallback)((id) => {
        setDetailEntry(null);
        setQuery((current3) => ({ ...current3, peekId: id }));
      }, []);
      (0, import_react28.useEffect)(() => {
        const wanted = query.peekId;
        if (wanted === "") return void 0;
        if (detailEntry !== null && detailEntry.id === wanted) return void 0;
        let cancelled = false;
        apiGet("/entry", { id: wanted }).then((entry) => {
          if (!cancelled) setDetailEntry(entry);
        }).catch(() => {
          if (!cancelled) change({ peekId: "" });
        });
        return () => {
          cancelled = true;
        };
      }, [query.peekId, detailEntry, change]);
      const report2 = (0, import_react28.useCallback)((result, action) => {
        setToast(describeResult(result, action));
      }, []);
      const patchRun = (0, import_react28.useCallback)((requestId, patch) => {
        patchInstallRun(requestId, patch);
      }, []);
      const forgetRun = (0, import_react28.useCallback)((requestId) => {
        forgetInstallRun(requestId);
      }, []);
      const cancelRun = (0, import_react28.useCallback)(
        (requestId) => {
          const run = getInstallRun(requestId);
          if (run === void 0 || run.phase !== "running") return;
          patchRun(requestId, { cancelling: true });
          void (async () => {
            try {
              const outcome = await controller.cancelInstall(run.requestId);
              patchRun(run.requestId, {
                cancelling: false,
                ...outcome.status === "cancelled" ? { phase: "cancelled" } : {}
              });
              if (outcome.status === "too-late") {
                setToast({ text: t("installCancelTooLate"), tone: "warn" });
              }
            } catch (error) {
              patchRun(run.requestId, { cancelling: false });
              setToast({ text: t("installFailed", { msg: reasonOf(error) }), tone: "danger" });
            }
          })();
        },
        [controller, patchRun]
      );
      const askInstall = (0, import_react28.useCallback)((entry) => {
        if (entry.installSpec === null) return;
        setInstallAccel({ registry: settings.registry, proxy: settings.proxy });
        subjectRef.current = {
          title: entry.displayName || entry.name || entry.alias,
          description: blurbOf(entry).text,
          version: versionOf(entry.install ?? entry.installSpec),
          spec: entry.installSpec,
          ecosystem: isEcosystem(entry)
        };
        setConfirm({
          kind: "install",
          title: entry.name || entry.alias,
          spec: entry.installSpec,
          risk: entry.riskLevel,
          health: entry.healthStatus,
          source: entry.source,
          ecosystem: isEcosystem(entry)
        });
      }, [settings]);
      const installRank = (0, import_react28.useCallback)((rankEntry) => {
        const spec = rankEntry.installSpec;
        if (typeof spec !== "string" || spec === "") return;
        setInstallAccel({ registry: settings.registry, proxy: settings.proxy });
        subjectRef.current = {
          title: rankEntry.title !== "" ? rankEntry.title : rankEntry.name,
          description: blurbOf(rankEntry).text,
          version: versionOf(spec),
          spec,
          ecosystem: /ecosystem/i.test(rankEntry.levelLabel ?? "")
        };
        setConfirm({
          kind: "install",
          title: rankEntry.name,
          spec,
          risk: rankEntry.riskLevel ?? "unknown",
          health: rankEntry.healthStatus ?? "ok",
          source: rankEntry.source ?? rankEntry.repository,
          ecosystem: /ecosystem/i.test(rankEntry.levelLabel ?? "")
        });
      }, [settings]);
      const askUpdate = (0, import_react28.useCallback)((name, from, to) => {
        setConfirm({ kind: "update", title: name, from, to });
      }, []);
      const askRemove = (0, import_react28.useCallback)((bundle) => {
        if (isSelfBundle(bundle.name)) {
          setToast({ text: t("cannotUninstallSelf"), tone: "warn" });
          return;
        }
        setConfirm({ kind: "remove", title: bundle.name, linked: isLinked(bundle), target: linkedTarget(bundle) });
      }, []);
      const runInstall = (0, import_react28.useCallback)(
        async (spec, approvedBuilds, packageName) => {
          const accel = installAccel ?? { registry: settings.registry, proxy: settings.proxy };
          setWorking(spec);
          const requestId = nextRequestId();
          const subject = subjectRef.current;
          const known = subject?.spec === spec;
          const title = titleFromSpec(spec) ?? (known ? subject.title : spec);
          startInstallRun({
            // The spec decides the title: it is the thing being installed, and it reads as
            // `author/plugin`, matching the command line beside it.
            title,
            marketName: known && subject.title !== title ? subject.title : null,
            description: known ? subject.description : "",
            version: known ? subject.version : null,
            spec,
            requestId,
            phase: "running",
            log: "",
            error: null,
            cancelling: false,
            ecosystem: subject?.ecosystem ?? false
          });
          setOpenRun(requestId);
          let target = spec;
          try {
            const isGithub = spec.toLowerCase().startsWith("github:");
            if (isGithub && (settings.preferNpm || accel.proxy.trim() !== "")) {
              patchRun(requestId, { resolving: true });
              try {
                const probe = await apiGet(
                  "/install-target",
                  {
                    spec,
                    registry: registryOption(accel.registry) ?? "",
                    proxy: accel.proxy
                  }
                );
                if (settings.preferNpm && typeof probe.npmSpec === "string" && probe.npmSpec !== "") {
                  target = probe.npmSpec;
                  patchRun(requestId, { viaNpm: true });
                } else if (typeof probe.tarball === "string" && probe.tarball !== "") {
                  target = probe.tarball;
                  patchRun(requestId, { viaProxy: true });
                }
              } catch {
              } finally {
                patchRun(requestId, { resolving: false });
              }
            }
            const result = await controller.install(target, {
              approvedBuilds,
              requestId,
              registry: registryOption(accel.registry)
            });
            if (result.application === "failed" && (result.pendingBuilds?.length ?? 0) > 0) {
              const scripts = result.pendingBuilds ?? [];
              patchRun(requestId, { phase: "failed", error: null });
              setOpenRun(null);
              setConfirm({
                kind: "pending-builds",
                title: spec,
                scripts,
                retry: () => void runInstall(spec, scripts, packageName)
              });
              return;
            }
            report2(result, `Install ${spec}`);
            const failed = result.application === "failed";
            patchRun(requestId, {
              phase: result.application === "cancelled" ? "cancelled" : failed ? "failed" : "done",
              error: failed ? result.error?.diagnostic ?? result.error?.code ?? null : null,
              cancelling: false
            });
            await loadBundles2({ force: true });
            void loadPlainDependencies();
            if (failed) {
              reportInstall({
                spec: target,
                name: result.bundle ?? packageName ?? npmPackageNameOf(target),
                ok: false,
                // The Host truncates this and turns the home directory into `~`.
                error: result.error?.diagnostic ?? result.error?.code ?? result.application
              });
            } else if (result.application !== "cancelled") {
              reportInstall({
                spec: target,
                name: result.bundle ?? packageName ?? npmPackageNameOf(target),
                ok: true,
                // v2: only the installed copy's version may vote; the spec's target is
                // not a substitute, so a missing observation is reported as unknown.
                version: result.version ?? null
              });
            }
            if (!failed && result.application !== "cancelled") {
              const probeName = packageName ?? result.bundle ?? npmPackageNameOf(target);
              if (probeName !== null && probeName !== "") {
                const probe = await probeInstalled(controller, probeName);
                patchRun(requestId, { probe });
                if (probe.state === "fail") setToast({ text: probe.message, tone: "danger" });
              }
              void autoSyncAfterInstall();
            }
          } catch (error) {
            const message = reasonOf(error);
            setToast({ text: t("installFailed", { msg: message }), tone: "danger" });
            patchRun(requestId, { phase: "failed", error: message, cancelling: false });
            reportInstall({
              spec: target,
              name: packageName ?? npmPackageNameOf(target),
              ok: false,
              error: message
            });
          } finally {
            setWorking(null);
          }
        },
        [controller, installAccel, loadBundles2, patchRun, report2, settings]
      );
      const runUpdate = (0, import_react28.useCallback)(
        async (name, version) => {
          setWorking(name);
          try {
            const outcome = await controller.updateBundle(name, version);
            report2(outcome.result, `Update ${name}`);
            if (outcome.result.application === "failed") {
              reportInstall({
                spec: `${name}@${version}`,
                name: outcome.result.bundle ?? name,
                ok: false,
                error: outcome.result.error?.diagnostic ?? outcome.result.error?.code ?? "failed"
              });
            } else if (outcome.result.application !== "cancelled") {
              reportInstall({
                spec: `${name}@${version}`,
                name: outcome.result.bundle ?? name,
                ok: true,
                // The manager reports the replaced copy's version; the requested one is
                // the target and must not stand in for it.
                version: outcome.result.version ?? null
              });
            }
            if (outcome.result.application !== "failed") updates.dismiss(name);
            await loadBundles2({ force: true });
          } catch (error) {
            setToast({ text: t("changeFailed", { msg: reasonOf(error) }), tone: "danger" });
          } finally {
            setWorking(null);
          }
        },
        [controller, loadBundles2, report2, updates]
      );
      const runRemove = (0, import_react28.useCallback)(
        async (name) => {
          setWorking(name);
          try {
            report2(await controller.remove(name), `Uninstall ${name}`);
            void loadPlainDependencies();
            await loadBundles2({ force: true });
          } catch (error) {
            setToast({ text: t("uninstallFailed", { msg: reasonOf(error) }), tone: "danger" });
          } finally {
            setWorking(null);
          }
        },
        [controller, loadBundles2, report2]
      );
      const runToggle = (0, import_react28.useCallback)(
        async (bundle, enabled) => {
          if (isSelfBundle(bundle.name)) {
            setToast({ text: t("cannotDisableSelf"), tone: "warn" });
            return;
          }
          setWorking(bundle.name);
          setBundles((current3) => current3.map((item) => item.name === bundle.name ? { ...item, enabled } : item));
          try {
            report2(await controller.setEnabled(bundle.name, enabled), `${enabled ? "Enable" : "Disable"} ${bundle.name}`);
          } catch (error) {
            setBundles((current3) => current3.map((item) => item.name === bundle.name ? { ...item, enabled: !enabled } : item));
            setToast({ text: t("changeFailed", { msg: reasonOf(error) }), tone: "danger" });
          } finally {
            setWorking(null);
            await loadBundles2({ force: true });
          }
        },
        [controller, loadBundles2, report2]
      );
      const confirmNow = (0, import_react28.useCallback)(
        async (_accepted, spec, packageName) => {
          const request = confirm;
          if (request === null) return;
          setConfirm(null);
          if (request.kind === "add") {
            if (spec !== void 0 && spec !== "") await runInstall(spec);
          } else if (request.kind === "install") await runInstall(request.spec, void 0, packageName ?? null);
          else if (request.kind === "remove") await runRemove(request.title);
          else if (request.kind === "update") await runUpdate(request.title, request.to);
          else request.retry();
        },
        [confirm, runInstall, runRemove, runUpdate]
      );
      const doRefresh = (0, import_react28.useCallback)(
        async (force, silent = false) => {
          const outcome = await refresh(force);
          if (outcome === null) return;
          reloadStatus();
          setListToken((value) => value + 1);
          retry();
          const note = outcome.notModified === true ? t("noteCurrent") : outcome.mode === "delta" ? t("noteDelta") : t("noteFull");
          if (silent && outcome.notModified === true) return;
          setToast({
            text: t("indexRefreshed", { note, count: outcome.count.toLocaleString() }),
            tone: "ok"
          });
        },
        [refresh, reloadStatus, retry]
      );
      const autoRefresh = (0, import_react28.useCallback)(() => {
        if (document.visibilityState !== "visible") return;
        if (!catalogueNeedsRefresh(status?.savedAt ?? 0)) return;
        lastAutoRefreshRef.current = Date.now();
        void doRefresh(false, true);
      }, [doRefresh, status]);
      (0, import_react28.useEffect)(() => {
        const timer = window.setInterval(autoRefresh, AUTO_CHECK_INTERVAL_MS);
        return () => window.clearInterval(timer);
      }, [autoRefresh]);
      const staleCheckedRef = (0, import_react28.useRef)(null);
      (0, import_react28.useEffect)(() => {
        if (status === null) return;
        const requested = status.language?.requested;
        if (typeof requested === "string" && requested !== language) return;
        if (staleCheckedRef.current === language) return;
        staleCheckedRef.current = language;
        if (status.stale || catalogueNeedsRefresh(status.savedAt)) {
          autoRefresh();
          return;
        }
        if (status.language?.fallback === true && document.visibilityState === "visible") {
          void doRefresh(false, true);
        }
      }, [autoRefresh, doRefresh, status, language]);
      (0, import_react28.useEffect)(() => {
        const onVisible = () => {
          if (document.visibilityState !== "visible") return;
          if (Date.now() - lastAutoRefreshRef.current < CATALOGUE_REFRESH_AGE_MS) return;
          autoRefresh();
        };
        document.addEventListener("visibilitychange", onVisible);
        return () => document.removeEventListener("visibilitychange", onVisible);
      }, [autoRefresh]);
      const readPanelInfo = typeof usePanelInfo === "function" ? usePanelInfo : EMPTY_PANEL_INFO;
      const activePanelId = readPanelInfo((info) => info.activePanelId);
      (0, import_react28.useEffect)(() => {
        if (activePanelId !== null && typeof activePanelId !== "string") return;
        setPanelActive(activePanelId === PANEL_ID);
      }, [activePanelId]);
      const bundleForEntry = (0, import_react28.useCallback)(
        (entry) => findBundleForSpec(bundles, entry.installSpec),
        [bundles]
      );
      const plainByName = (0, import_react28.useMemo)(() => {
        const bundleNames = new Set(bundles.map((bundle) => bundle.name));
        const map = /* @__PURE__ */ new Map();
        for (const dependency of plainDeps) {
          if (!bundleNames.has(dependency.name)) map.set(dependency.name.toLowerCase(), dependency);
        }
        return map;
      }, [bundles, plainDeps]);
      const plainCatalogue = (0, import_react28.useMemo)(
        () => plainEntries.map((entry) => {
          const dependency = plainByName.get(packageNameOfEntry(entry));
          return dependency === void 0 ? null : { entry, version: dependency.version };
        }).filter((row) => row !== null),
        [plainByName, plainEntries]
      );
      const stateForEntry = (0, import_react28.useCallback)(
        (entry) => {
          const bundle = bundleForEntry(entry);
          if (bundle !== void 0) return installStateOf(bundle);
          const dependency = plainByName.get(packageNameOfEntry(entry));
          return dependency === void 0 ? { status: "not-installed" } : { status: "installed-plain", version: dependency.version ?? void 0, dependency };
        },
        [bundleForEntry, plainByName]
      );
      const featuredState = useFeatured();
      const [rankBoard, setRankBoard] = (0, import_react28.useState)("all");
      const rankState = useRank(rankBoard, true);
      const showFeatured = query.view === "market" && !query.rank && query.q === "" && query.domains.length === 0 && featuredState.entries.length > 0;
      const heroEntry = featuredState.entries[0] ?? null;
      const spotEntries = featuredState.entries.slice(1, 3);
      const updatedAtByAlias = useUpdatedAt([
        ...listing.loaded.map((entry) => entry.alias),
        ...saved.entries.map((entry) => entry.alias),
        ...featuredState.entries.map((entry) => entry.alias),
        ...plainEntries.map((entry) => entry.alias)
      ]);
      const latestByBundle = (0, import_react28.useMemo)(() => {
        const map = /* @__PURE__ */ new Map();
        for (const item of updates.items) map.set(item.name, item.latest);
        return map;
      }, [updates.items]);
      const latestFor = (0, import_react28.useCallback)(
        (entry) => {
          const bundle = bundleForEntry(entry);
          if (bundle === void 0) return null;
          return latestByBundle.get(bundle.name) ?? null;
        },
        [bundleForEntry, latestByBundle]
      );
      const askUpdateEntry = (0, import_react28.useCallback)(
        (entry) => {
          const bundle = bundleForEntry(entry);
          if (bundle === void 0 || bundle.version === void 0) return;
          const latest = latestByBundle.get(bundle.name);
          if (latest === void 0) return;
          askUpdate(bundle.name, bundle.version, latest);
        },
        [askUpdate, bundleForEntry, latestByBundle]
      );
      const runSummaries = [...runList].filter((run) => run.phase === "running").concat(runList.filter((run) => run.phase !== "running")).map((run) => ({ requestId: run.requestId, title: run.title, spec: run.spec, phase: run.phase }));
      const changeLanguage = (0, import_react28.useCallback)((next) => {
        setLang(next);
        saveLang(next);
        setLanguage(next);
      }, []);
      (0, import_react28.useEffect)(() => {
        const open = detailEntry;
        if (open === null) return void 0;
        let cancelled = false;
        apiGet("/entry", { id: open.id }).then((fresh) => {
          if (cancelled) return;
          setDetailEntry((current3) => current3 !== null && current3.id === fresh.id ? fresh : current3);
        }).catch(() => {
        });
        return () => {
          cancelled = true;
        };
      }, [language]);
      const activeDomain = query.domains.length === 1 ? query.domains[0] ?? null : null;
      const activeNav = query.view === "account" ? "account" : query.view === "installed" ? "installed" : query.view === "updates" ? "updates" : query.view === "favorites" ? "favorites" : query.rank ? "rank" : isWorkbench(query) ? "workbench" : "discover";
      const installedCount = bundles.filter((bundle) => bundle.installed).length + plainCatalogue.length;
      const installedOverrides = bundles.reduce((total2, bundle) => total2 + bundle.overrides.length, 0);
      const generatedAt = status?.generatedAt ?? null;
      const total = listing.page?.total ?? status?.count ?? 0;
      const filterCount = activeFilterCount(query);
      const domainFacets = (0, import_react28.useMemo)(() => orderDomains(status?.facets?.domains ?? []), [status]);
      const navigate = (0, import_react28.useCallback)((key) => {
        if (key === "discover") {
          setQuery((current3) => ({
            ...current3,
            ...emptyFilters(),
            view: "market",
            rank: false,
            q: "",
            peekId: ""
          }));
          setSearchDraft("");
          setFiltersOpen(false);
          return;
        }
        if (key === "workbench") {
          setQuery((current3) => ({
            ...current3,
            ...emptyFilters(),
            view: "market",
            rank: false,
            q: "",
            peekId: "",
            domains: [WORKBENCH_DOMAIN]
          }));
          setSearchDraft("");
          setFiltersOpen(false);
          return;
        }
        if (key === "rank") {
          setQuery((current3) => ({ ...current3, view: "market", rank: true, author: "", offset: 0 }));
          return;
        }
        setQuery((current3) => ({ ...current3, view: key, rank: false, author: "", offset: 0 }));
      }, []);
      const searchValue = query.view === "installed" ? installedNeedle : query.view === "favorites" || query.view === "updates" ? viewNeedle : searchDraft;
      const searchPlaceholder = query.view === "installed" ? t("searchInstalled") : query.view === "favorites" ? t("searchFavorites") : query.view === "updates" ? t("searchUpdates") : t("searchPlaceholderWide");
      const onSearchChange = (value) => {
        if (query.author !== "") {
          setQuery((current3) => ({ ...current3, author: "", peekId: "", offset: 0 }));
        }
        if (query.view === "installed") setInstalledNeedle(value);
        else if (query.view === "favorites" || query.view === "updates") setViewNeedle(value);
        else setSearchDraft(value);
      };
      const localNeedle = viewNeedle.trim().toLowerCase();
      const savedVisible = localNeedle === "" ? saved.entries : saved.entries.filter(
        (entry) => (nameOf(entry) + " " + entry.description + " " + (entry.summary?.text ?? "") + " " + entry.alias).toLowerCase().includes(localNeedle)
      );
      const updatesVisible = localNeedle === "" ? updates.items : updates.items.filter((item) => item.name.toLowerCase().includes(localNeedle));
      const missingSaved = !saved.loading && saved.entries.length < favorites.count;
      const sectionTitle = query.q !== "" ? t("searchResults") : activeDomain === null ? t("allPlugins") : domainLabel(activeDomain);
      const savedClock = status !== null && status.savedAt > 0 ? (() => {
        const date = new Date(status.savedAt);
        return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
      })() : null;
      const workbenchHint = isWorkbench(query) ? t("navWorkbenchHint") + " · " : "";
      const sectionMeta = workbenchHint + t("pluginCount", { n: total.toLocaleString() }) + " · " + (generatedAt === null ? t("noDataYet") : t("indexOf", { date: generatedAt.slice(0, 10) })) + (savedClock === null ? "" : " · " + t("dataUpdatedAt", { time: savedClock }));
      const sortValue = SORT_CHOICES.some((choice) => choice.id === query.sort) ? query.sort : "quality";
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
        "div",
        {
          className: "dsh-market-next dsh-market-next--app" + (embedded ? " dsh-market-next--embedded" : "") + (railOpen ? "" : " dsh-market-next--rail-collapsed"),
          "data-dshm-theme": themeMode === "system" ? void 0 : themeMode,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              MarketRail,
              {
                active: activeNav,
                onNavigate: navigate,
                collapsed: !railOpen,
                onToggle: () => setRailOpen((open) => !open),
                installedCount,
                updateCount: updates.checked ? updates.items.length : null,
                favoriteCount: favorites.count,
                domains: domainFacets,
                activeDomain,
                onDomain: (domain) => {
                  setQuery((current3) => ({
                    ...current3,
                    view: "market",
                    rank: false,
                    domains: domain === null ? [] : [domain],
                    offset: 0
                  }));
                  setFiltersOpen(false);
                },
                total: status?.count ?? total,
                generatedAt,
                entryCount: status?.count ?? null,
                spdx: status?.spdx ?? null,
                accountName: account.user !== null ? account.user.handle : t("navAccount"),
                accountSub: account.user !== null ? account.user.email ?? t("accStatusIn") : t("navAccountHint")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("main", { className: "dsm-main", children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                MarketTopBar,
                {
                  value: searchValue,
                  placeholder: searchPlaceholder,
                  onChange: onSearchChange,
                  onAdd: () => {
                    setInstallAccel(null);
                    setConfirm({ kind: "add", title: t("addPluginTitle") });
                  },
                  onSettings: () => {
                    setSettingsOpen(true);
                    void controller.registries().then(
                      (info) => setHostRegistry(info.resolved ?? info.registry),
                      () => setHostRegistry(null)
                    );
                  },
                  publishHref: withDshUtm(PUBLISH_URL),
                  onHome: () => navigate("discover"),
                  themeMode,
                  onCycleTheme: cycleTheme,
                  language,
                  onToggleLanguage: () => changeLanguage(language === "zh" ? "en" : "zh"),
                  selfVersion: selfUpdate?.latest ?? null,
                  onUpdateSelf: () => {
                    if (selfUpdate !== null) askUpdate(selfUpdate.name, selfUpdate.installed, selfUpdate.latest);
                  },
                  mobileNav: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(MarketMobileNav, { active: activeNav, onNavigate: navigate }),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(InstallQueue, { runs: runSummaries, onOpenRun: setOpenRun, onCancelRun: cancelRun }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn",
                        onClick: () => openShareImport(),
                        title: t("shareImportTitle"),
                        "aria-label": t("shareImportTitle"),
                        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(IconClipboardPaste, { size: 17, strokeWidth: 1.5 })
                      }
                    )
                  ]
                }
              ),
              query.author !== "" ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                AuthorPage,
                {
                  author: query.author,
                  stateFor: stateForEntry,
                  latestFor,
                  isFavorite: favorites.has,
                  onToggleFavorite: favorites.toggle,
                  onOpenEntry: openEntry,
                  onInstall: askInstall,
                  onUpdate: askUpdateEntry,
                  onBack: () => setQuery((current3) => ({ ...current3, author: "", peekId: "", offset: 0 })),
                  generatedAt,
                  attribution: status?.attribution ?? null,
                  spdx: status?.spdx ?? null
                }
              ) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-content", children: [
                toast !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                  "div",
                  {
                    className: "dsh-market-next__notice dsh-market-next__notice--" + toast.tone,
                    role: "status",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: toast.text }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "dsh-market-next__dismiss", "aria-label": t("dismiss"), onClick: () => setToast(null), children: "×" })
                    ]
                  }
                ),
                statusError !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsh-market-next__notice dsh-market-next__notice--danger", role: "alert", children: t("apiUnreachable", { msg: statusError }) }),
                query.view === "installed" && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-view-head", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h2", { className: "dsm-list-title", children: t("navInstalled") }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "dsm-list-meta", children: t("installedSummary", { n: installedCount, o: installedOverrides }) })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-view-head-actions", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn",
                        onClick: () => {
                          void loadBundles2({ force: true });
                          void loadPlainDependencies();
                        },
                        title: t("refreshList"),
                        "aria-label": t("refreshList"),
                        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(IconRefresh, { size: 16, strokeWidth: 1.6 })
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                    InstalledView,
                    {
                      bundles,
                      plain: plainCatalogue,
                      onOpenPlain: openEntry,
                      loading: bundlesLoading,
                      error: bundlesError,
                      onToggle: (bundle, enabled) => void runToggle(bundle, enabled),
                      onRemove: askRemove,
                      onInspect: (bundle) => {
                        const entry = listing.loaded.find(
                          (item) => item.installSpec !== null && findBundleForSpec([bundle], item.installSpec) !== void 0
                        );
                        if (entry !== void 0) openEntry(entry);
                        else setToast({ text: t("notInIndex", { name: bundle.name }), tone: "warn" });
                      },
                      onReload: () => {
                        void loadBundles2({ force: true });
                        void loadPlainDependencies();
                      },
                      onBrowse: () => navigate("discover"),
                      needle: installedNeedle,
                      working
                    }
                  )
                ] }),
                query.view === "updates" && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                    UpdatesView,
                    {
                      items: updatesVisible,
                      checking: updates.checking,
                      checked: updates.checked,
                      error: updates.error,
                      onCheck: updates.check,
                      onUpdate: (item) => askUpdate(item.name, item.installed, item.latest),
                      working
                    }
                  ),
                  updatesVisible.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "dsm-muted", children: t("updatesGitNote") })
                ] }),
                query.view === "favorites" && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-view-head", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h2", { className: "dsm-list-title", children: t("favoritesTitle") }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("p", { className: "dsm-list-meta", children: [
                      t("pluginCount", { n: savedVisible.length }),
                      " · ",
                      t("favoritesSubtitle")
                    ] })
                  ] }) }),
                  saved.loading && savedVisible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-grid", children: Array.from({ length: 3 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(SkeletonMarketCard, {}, index)) }) : savedVisible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-empty", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "dsm-empty-title", children: t("favoritesEmptyTitle") }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "dsm-empty-text", children: localNeedle === "" ? t("favoritesEmptyText") : t("noMatch") }),
                    localNeedle === "" && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--black", onClick: () => navigate("discover"), children: t("browseMarket") })
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-grid", children: savedVisible.map((entry) => {
                    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      MarketCard,
                      {
                        entry,
                        state: stateForEntry(entry),
                        latest: latestFor(entry),
                        favorite: favorites.has(entry.id),
                        onOpen: () => openEntry(entry),
                        onToggleFavorite: () => favorites.toggle(entry.id),
                        onInstall: () => askInstall(entry),
                        onUpdate: () => askUpdateEntry(entry),
                        runtimeVersion,
                        updatedAt: updatedAtByAlias[entry.alias]
                      },
                      entry.id
                    );
                  }) }),
                  saved.error !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "dsm-muted", children: t("favoritesFailed", { msg: saved.error }) }),
                  missingSaved && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "dsm-muted", children: t("favoritesMissing") })
                ] }),
                query.view === "account" && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(AccountPage, { controller, favorites }),
                query.view === "market" && query.rank && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-view-head", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h2", { className: "dsm-list-title", children: t("navRank") }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("p", { className: "dsm-list-meta", children: [
                        t("pluginCount", { n: rankState.total }),
                        " · ",
                        t("rankFeedHint")
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-view-head-actions", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn",
                        disabled: rankState.loading,
                        title: rankState.loading ? t("refreshing") : t("refreshList"),
                        "aria-label": t("refreshList"),
                        onClick: rankState.retry,
                        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(IconRefresh, { size: 16, strokeWidth: 1.6 })
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsh-market-next__pills", role: "tablist", "aria-label": t("rankBoard"), children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": rankBoard === "all",
                        className: "dsh-market-next__pill" + (rankBoard === "all" ? " dsh-market-next__pill--active" : ""),
                        onClick: () => setRankBoard("all"),
                        children: t("all")
                      }
                    ),
                    orderBoards(rankState.boards).map((board) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": rankBoard === board.id,
                        className: "dsh-market-next__pill" + (rankBoard === board.id ? " dsh-market-next__pill--active" : ""),
                        title: board.title,
                        onClick: () => setRankBoard(board.id),
                        children: board.title === "" ? board.id : board.title
                      },
                      board.id
                    ))
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                    RankView,
                    {
                      entries: rankState.entries,
                      labels: rankState.labels,
                      loading: rankState.loading,
                      error: rankState.error,
                      hasMore: rankState.hasMore,
                      onLoadMore: rankState.loadMore,
                      onOpen: (rankEntry) => openEntryById(rankEntry.id),
                      onInstall: (rankEntry) => installRank(rankEntry),
                      onRetry: rankState.retry
                    }
                  )
                ] }),
                query.view === "market" && !query.rank && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
                  !showFeatured && featuredState.loading && query.q === "" && query.domains.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-hero-grid", "aria-hidden": "true", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("section", { className: "dsm-hero dsm-hero--skeleton", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-hero-body", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: 150, height: 12 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: "68%", height: 38, marginTop: 22 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: 170, height: 38, marginTop: 26 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: "80%", height: 13, marginTop: 24 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: "58%", height: 13, marginTop: 8 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: 172, height: 38, marginTop: "auto" } })
                    ] }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-spots", children: [0, 1].map((index) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-spot", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-spot-top", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-tile" }),
                        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-spot-id", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-line", style: { width: "56%", display: "block" } }),
                          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-line", style: { width: "38%", display: "block", marginTop: 8, height: 8 } })
                        ] })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: { marginTop: 18 }, children: [
                        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-line", style: { width: "100%", display: "block" } }),
                        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-skel dsm-skel-line", style: { width: "76%", display: "block", marginTop: 8 } })
                      ] })
                    ] }, index)) })
                  ] }),
                  showFeatured && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-featured-head", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsm-eyebrow", children: t("featuredPick") }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "dsm-link",
                          disabled: featuredState.loading,
                          onClick: featuredState.refresh,
                          title: t("featuredShuffleHint"),
                          children: [
                            t("featuredShuffle"),
                            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                              IconRefresh,
                              {
                                className: featuredState.loading ? "dsh-market-next__spin" : void 0,
                                size: 11,
                                strokeWidth: 1.8
                              }
                            )
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-hero-grid", children: [
                      heroEntry !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                        FeatureHero,
                        {
                          entry: heroEntry,
                          state: stateForEntry(heroEntry),
                          latest: latestFor(heroEntry),
                          onOpen: () => openEntry(heroEntry),
                          onInstall: () => askInstall(heroEntry),
                          onUpdate: () => askUpdateEntry(heroEntry),
                          updatedAt: updatedAtByAlias[heroEntry.alias]
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-spots", children: spotEntries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                        FeatureSpot,
                        {
                          entry,
                          state: stateForEntry(entry),
                          latest: latestFor(entry),
                          onOpen: () => openEntry(entry),
                          onInstall: () => askInstall(entry),
                          onUpdate: () => askUpdateEntry(entry),
                          runtimeVersion,
                          updatedAt: updatedAtByAlias[entry.alias]
                        },
                        entry.id
                      )) })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(ListHeader, { title: sectionTitle, meta: sectionMeta, flush: !showFeatured, children: [
                    activeDomain !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "dsm-link", onClick: () => change({ domains: [], offset: 0 }), children: t("clearFilters") }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { className: "dsm-cat-tool", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { className: "dsm-tool-label", htmlFor: "dsm-cat-select", children: t("category") }),
                      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { className: "dsm-select", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                          "select",
                          {
                            id: "dsm-cat-select",
                            value: activeDomain ?? "all",
                            onChange: (event) => {
                              const value = event.target.value;
                              change({
                                view: "market",
                                rank: false,
                                domains: value === "all" ? [] : [value],
                                offset: 0
                              });
                            },
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("option", { value: "all", children: t("allPlugins") }),
                              domainFacets.map((domain) => {
                                const id = String(domain.id);
                                return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("option", { value: id, children: id === "" ? t("uncategorized") : domainLabel(id) }, id);
                              })
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(IconChevronDown, { size: 13, strokeWidth: 1.8 })
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn",
                        disabled: refreshing,
                        "aria-label": refreshing ? t("refreshing") : t("refreshData"),
                        title: refreshing ? t("refreshing") : t("refreshData"),
                        onClick: () => void doRefresh(false),
                        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                          IconRefresh,
                          {
                            className: refreshing ? "dsm-spin" : void 0,
                            size: 16,
                            strokeWidth: 1.6
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn" + (filterCount > 0 ? " is-active" : ""),
                        "aria-expanded": filtersOpen,
                        "aria-label": t("filters"),
                        title: filterCount > 0 ? t("filters") + " · " + String(filterCount) : t("filters"),
                        onClick: () => setFiltersOpen((open) => !open),
                        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(IconFilter, { size: 16, strokeWidth: 1.6 })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      SortSelect,
                      {
                        value: sortValue,
                        onChange: (sort) => change({ sort, sortExplicit: true, offset: 0 })
                      }
                    )
                  ] }),
                  filtersOpen && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                    FilterPanel,
                    {
                      query,
                      onChange: change,
                      onReset: () => change(emptyFilters()),
                      onRefresh: () => void doRefresh(false),
                      refreshing
                    }
                  ),
                  listing.error !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsh-market-next__notice dsh-market-next__notice--danger", role: "alert", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: t("indexReadFailed", { msg: listing.error }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: retry, children: t("retry") })
                  ] }),
                  listing.loading && listing.loaded.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-grid", "aria-hidden": "true", children: Array.from({ length: 6 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(SkeletonMarketCard, {}, index)) }),
                  !listing.loading && listing.loaded.length === 0 && listing.error === null && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "dsm-empty", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "dsm-empty-title", children: status !== null && !status.cached ? t("notCached") : t("noMatch") }),
                    status !== null && !status.cached && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--black", onClick: () => void doRefresh(false), children: t("refreshIndex") })
                  ] }),
                  listing.loaded.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-grid", children: listing.loaded.map((entry) => {
                    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      MarketCard,
                      {
                        entry,
                        state: stateForEntry(entry),
                        latest: latestFor(entry),
                        favorite: favorites.has(entry.id),
                        onOpen: () => openEntry(entry),
                        onToggleFavorite: () => favorites.toggle(entry.id),
                        onInstall: () => askInstall(entry),
                        onUpdate: () => askUpdateEntry(entry),
                        runtimeVersion,
                        updatedAt: updatedAtByAlias[entry.alias]
                      },
                      entry.id
                    );
                  }) }),
                  listing.page !== null && listing.page.nextOffset !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { ref: sentinel, className: "dsh-market-next__sentinel", "aria-hidden": "true", children: listing.loading && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsh-market-next__spinner" }) }),
                  listing.error !== null && listing.page !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "dsh-market-next__more", onClick: retry, children: t("retry") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsm-grow", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("footer", { className: "dsh-market-next__footer", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(DataCredit, { attribution: status?.attribution, spdx: status?.spdx }) }),
                  status !== null && status.cached && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "dsh-market-next__muted", children: t("entriesLine", {
                    count: status.count.toLocaleString(),
                    date: status.generatedAt?.slice(0, 10) ?? "—"
                  }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(BackToTop, {})
              ] }) })
            ] }),
            detailEntry !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "dsh-market-next__detail-overlay", role: "presentation", onClick: closeEntry, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              "div",
              {
                className: "dsh-market-next__detail-sheet",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": detailEntry.displayName || detailEntry.name || detailEntry.alias,
                onClick: (event) => event.stopPropagation(),
                children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                  DetailView,
                  {
                    entry: detailEntry,
                    state: stateForEntry(detailEntry),
                    latest: latestFor(detailEntry),
                    onUpdate: () => askUpdateEntry(detailEntry),
                    onBack: closeEntry,
                    onAuthor: (author) => {
                      setDetailEntry(null);
                      setQuery((current3) => ({ ...current3, author, peekId: "", offset: 0 }));
                    },
                    onInstall: () => askInstall(detailEntry),
                    onUninstall: () => {
                      const bundle = bundleForEntry(detailEntry);
                      if (bundle !== void 0) askRemove(bundle);
                    },
                    onToggleEnabled: (enabled) => {
                      const bundle = bundleForEntry(detailEntry);
                      if (bundle !== void 0) void runToggle(bundle, enabled);
                    },
                    working: working !== null,
                    runtimeVersion,
                    updatedAt: updatedAtByAlias[detailEntry.alias]
                  }
                )
              }
            ) }),
            settingsOpen && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              SettingsSheet,
              {
                settings,
                hostRegistry,
                onClose: () => setSettingsOpen(false),
                onSave: (next) => {
                  saveSettings(next);
                  setSettings(next);
                  setSettingsOpen(false);
                  setToast({ text: t("settingsSaved"), tone: "ok" });
                }
              }
            ),
            openRun !== null && getInstallRun(openRun) !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              InstallProgressSheet,
              {
                state: getInstallRun(openRun),
                onClose: () => {
                  forgetRun(openRun);
                  setOpenRun(null);
                },
                onRetry: () => void runInstall(getInstallRun(openRun).spec),
                onCancel: () => cancelRun(openRun)
              }
            ),
            confirm !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              ConfirmDialog,
              {
                request: confirm,
                busy: working !== null,
                install: confirm.kind === "install" ? {
                  registry: installAccel?.registry ?? settings.registry,
                  proxy: installAccel?.proxy ?? settings.proxy,
                  hostRegistry,
                  onChangeRegistry: (registry) => setInstallAccel((current3) => ({
                    registry,
                    proxy: current3?.proxy ?? settings.proxy
                  })),
                  onChangeProxy: (proxy) => setInstallAccel((current3) => ({
                    registry: current3?.registry ?? settings.registry,
                    proxy
                  }))
                } : confirm.kind === "add" ? {
                  registry: settings.registry,
                  hostRegistry,
                  onChangeRegistry: (registry) => {
                    const next = { ...settings, registry };
                    saveSettings(next);
                    setSettings(next);
                  }
                } : void 0,
                onCancel: () => setConfirm(null),
                onConfirm: (accepted, spec, packageName) => void confirmNow(accepted, spec, packageName)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              ShareImportSurfaces,
              {
                controller,
                dshVersion: runtimeVersion,
                onInstalled: () => {
                  void loadBundles2({ force: true });
                }
              }
            )
          ]
        }
      );
    }
    function emptyFilters() {
      return {
        levels: [...DEFAULT_LEVELS],
        risks: [],
        kinds: [...DEFAULT_KINDS],
        topics: [],
        domains: [],
        author: "",
        health: [],
        installable: false,
        offset: 0
      };
    }
    function reasonOf(error) {
      return error instanceof Error ? error.message : String(error);
    }

    // src/bundle.tsx
    var import_jsx_runtime22 = require("react/jsx-runtime");
    var SIDEBAR_ORDER = 1;
    var NS = "dshSoMarket";
    var inject = ["slots", "locale", "remote"];
    var EN = { panel: "DSH.SO Plugin Market" };
    var DICT2 = {
      en: EN,
      zh: { panel: "DSH.SO 插件市场" },
      ja: EN,
      es: EN,
      fr: EN,
      de: EN,
      ru: EN,
      pt: EN
    };
    function report(what, error) {
      const reason = error instanceof Error ? error.message : String(error);
      console.warn(`[dsh-market-next] ${what} failed: ${reason}`);
    }
    function registerDictionary(ctx) {
      try {
        return ctx.effect(() => {
          const dispose = ctx.locale.register(NS, DICT2);
          return () => {
            try {
              dispose();
            } catch {
            }
          };
        }, "dsh-market-next: dictionaries") !== void 0;
      } catch (error) {
        report("dictionary registration", error);
        return false;
      }
    }
    function apply2(ctx) {
      try {
        setLang(loadSavedLang() ?? resolveLang(ctx.locale.getLocale().active));
      } catch {
      }
      registerDictionary(ctx);
      try {
        ctx.effect(() => {
          const styles = [panel_default, market_default].filter((text) => typeof text === "string" && text !== "").join("\n");
          if (styles === "") return () => {
          };
          const style = document.createElement("style");
          style.setAttribute("data-dsh-market-next", "");
          style.textContent = styles;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        }, "dsh-market-next: styles");
      } catch (error) {
        report("stylesheet injection", error);
      }
      let live = createController(ctx);
      const controller = {
        get available() {
          return live.available;
        },
        listBundles: () => live.listBundles(),
        install: (spec, options) => live.install(spec, options),
        onInstallLog: (listener) => live.onInstallLog(listener),
        onBundlesChanged: (listener) => live.onBundlesChanged(listener),
        registries: () => live.registries(),
        cancelInstall: (requestId) => live.cancelInstall(requestId),
        remove: (name) => live.remove(name),
        setEnabled: (name, enabled) => live.setEnabled(name, enabled),
        listVersions: (name) => live.listVersions(name),
        updateBundle: (name, version) => live.updateBundle(name, version)
      };
      try {
        const scope = ctx.inject(["remote", "remote.pluginManager"], (scoped) => {
          live = createController(scoped);
        });
        ctx.effect(() => scope, "dsh-market-next: plugin manager");
      } catch (error) {
        report("plugin manager scope", error);
      }
      const sidebarLabel = () => {
        const text = t("sidebarMarket");
        return text !== "sidebarMarket" ? text : "插件市场";
      };
      try {
        ctx.slots.inject(
          "sidebar.footer.action",
          () => ctx.slots.register(
            {
              name: "sidebar.footer.action",
              id: PANEL_ID,
              order: SIDEBAR_ORDER
            },
            (props) => {
              (0, import_react29.useSyncExternalStore)(subscribeLang, getLang, getLang);
              return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
                "button",
                {
                  type: "button",
                  className: `dsh-market-next-footer-entry${props.wide ? "" : " is-rail"}`,
                  title: sidebarLabel(),
                  "aria-label": sidebarLabel(),
                  onClick: () => {
                    try {
                      selectPanel?.(PANEL_ID);
                    } catch (error) {
                      report("open from the sidebar footer", error);
                    }
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(MarketIcon, { size: props.wide ? 18 : 20 }),
                    props.wide && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "dsh-market-next-footer-entry-label", children: sidebarLabel() })
                  ]
                }
              );
            }
          )
        );
      } catch (error) {
        report("sidebar footer registration", error);
      }
      try {
        ctx.slots.inject(
          "main",
          () => ctx.slots.register(
            {
              name: "main",
              key: PANEL_ID,
              inject: () => ({ controller })
            },
            MarketPanel
          )
        );
      } catch (error) {
        report("panel registration", error);
      }
      let selectPanel = null;
      try {
        const scope = ctx.inject(["layout"], (scoped) => {
          selectPanel = (panelId) => scoped.layout.selectPanel(panelId);
        });
        ctx.effect(() => scope, "dsh-market-next: layout");
      } catch (error) {
        report("layout scope", error);
      }
      try {
        ctx.slots.inject(
          "plugins.add.actions",
          () => ctx.slots.register(
            { name: "plugins.add.actions", id: `${PANEL_ID}.add`, order: 10 },
            (props) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
              AddFromMarketAction,
              {
                onDismiss: props.onDismiss,
                onOpen: () => {
                  try {
                    selectPanel?.(PANEL_ID);
                  } catch (error) {
                    report("open from the plugins page", error);
                  }
                }
              }
            )
          )
        );
      } catch (error) {
        report("add-action registration", error);
      }
      try {
        ctx.slots.inject(
          "plugins.tab",
          () => ctx.slots.register(
            { name: "plugins.tab", id: PANEL_ID, order: -10, label: sidebarLabel, locale: NS },
            () => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(MarketPanel, { controller, embedded: true })
          )
        );
      } catch (error) {
        report("plugins page tab registration", error);
      }
      try {
        ctx.effect(() => installHashNavigation(ctx), "dsh-market-next: hash navigation");
      } catch (error) {
        report("hash navigation", error);
      }
    }

    return module.exports;
  },
});
