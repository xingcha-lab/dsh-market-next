/**
 * Zero-dependency QR Code encoder: byte mode, error correction level M, versions 1-3.
 *
 * Why hand-rolled (2026-12-13): the share page script is built inside dsh.so, and
 * pulling a qrcode package in there would put it in the server dependency tree that the
 * cross-repo contract forbids. This module is a leaf (only the platform TextEncoder) and
 * the two copies (dsh-market and dsh.so) must stay byte-identical: the contract gate
 * compares them byte for byte.
 *
 * Scope is deliberately narrow: versions 1-3 hold up to 42 UTF-8 bytes at EC M, which
 * covers https://dsh.so/s/<8-char code> (25 bytes). A longer payload is a caller bug and
 * throws a RangeError instead of producing an unscannable code. Version 3 is the last
 * version without a version-information block, so the implementation has no dead code.
 */

export const QR_QUIET_ZONE = 4

export interface QrMatrix {
  size: number
  modules: boolean[][]
}

/** Format bits for error correction level M (L=01, M=00, Q=11, H=10). */
const EC_LEVEL_M = 0
const MIN_VERSION = 1
const MAX_VERSION = 3
/** Data codewords per version at EC M (ISO/IEC 18004 table 7). */
const DATA_CODEWORDS = [0, 16, 28, 44]
/** EC codewords per block at EC M; versions 1-3 are a single block, so no interleaving. */
const ECC_CODEWORDS = [0, 10, 16, 26]
/** Alignment pattern centre coordinates per version (version 1 has none). */
const ALIGNMENT_CENTERS = [[], [], [6, 18], [6, 22]]

/**
 * Encode one string as a QR matrix.
 *
 * The returned matrix is the symbol only: no quiet zone. Callers that paint it add
 * QR_QUIET_ZONE modules of light on every side (the renderer does), which is what
 * scanners need and what the card geometry counts.
 *
 * @param text - payload; encoded as UTF-8 bytes in a single byte-mode segment.
 * @returns square module matrix, true = dark.
 * @throws RangeError when the UTF-8 payload does not fit version 3 at EC M.
 */
export function encodeQr(text: string): QrMatrix {
  const bytes = new TextEncoder().encode(text)
  const version = versionFor(bytes.length)
  const codewords = buildCodewords(bytes, version)
  const size = version * 4 + 17
  const modules = blankMatrix(size)
  const reserved = blankMatrix(size)
  drawFunctionPatterns(modules, reserved, version)
  drawCodewords(modules, reserved, codewords)
  chooseMask(modules, reserved)
  return { size, modules }
}

/**
 * Pick the smallest version that fits, with two bytes of overhead accounted for
 * (4 mode bits + 8 character-count bits = 12 bits).
 */
function versionFor(byteLength: number): number {
  for (let version = MIN_VERSION; version <= MAX_VERSION; version += 1) {
    if (byteLength <= DATA_CODEWORDS[version] - 2) return version
  }
  throw new RangeError(
    'QR payload too long: ' + byteLength + ' bytes, max ' + (DATA_CODEWORDS[MAX_VERSION] - 2),
  )
}

/** Build the data codewords (mode, count, bytes, terminator, pad) plus their EC block. */
function buildCodewords(bytes: Uint8Array, version: number): number[] {
  const capacityBits = DATA_CODEWORDS[version] * 8
  const bits: number[] = []
  appendBits(bits, 0b0100, 4)
  appendBits(bits, bytes.length, 8)
  for (let index = 0; index < bytes.length; index += 1) appendBits(bits, bytes[index], 8)
  appendBits(bits, 0, Math.min(4, capacityBits - bits.length))
  while (bits.length % 8 !== 0) bits.push(0)

  const data: number[] = []
  for (let offset = 0; offset < bits.length; offset += 8) {
    let value = 0
    for (let bit = 0; bit < 8; bit += 1) value = (value << 1) | bits[offset + bit]
    data.push(value)
  }
  for (let pad = 0xec; data.length < DATA_CODEWORDS[version]; pad ^= 0xec ^ 0x11) data.push(pad)

  return data.concat(reedSolomon(data, ECC_CODEWORDS[version]))
}

function appendBits(bits: number[], value: number, length: number): void {
  for (let shift = length - 1; shift >= 0; shift -= 1) bits.push((value >>> shift) & 1)
}

function reedSolomon(data: number[], degree: number): number[] {
  const divisor = rsDivisor(degree)
  const remainder: number[] = []
  for (let index = 0; index < degree; index += 1) remainder.push(0)

  for (let index = 0; index < data.length; index += 1) {
    const factor = data[index] ^ (remainder.shift() ?? 0)
    remainder.push(0)
    for (let slot = 0; slot < degree; slot += 1) {
      remainder[slot] ^= gfMultiply(divisor[slot], factor)
    }
  }
  return remainder
}

function rsDivisor(degree: number): number[] {
  const result: number[] = []
  for (let index = 0; index < degree; index += 1) result.push(0)
  result[degree - 1] = 1

  let root = 1
  for (let step = 0; step < degree; step += 1) {
    for (let slot = 0; slot < degree; slot += 1) {
      result[slot] = gfMultiply(result[slot], root)
      if (slot + 1 < degree) result[slot] ^= result[slot + 1]
    }
    root = gfMultiply(root, 0x02)
  }
  return result
}

function gfMultiply(x: number, y: number): number {
  let product = 0
  for (let bit = 7; bit >= 0; bit -= 1) {
    product = (product << 1) ^ ((product >>> 7) * 0x11d)
    product ^= ((y >>> bit) & 1) * x
  }
  return product & 0xff
}

function blankMatrix(size: number): boolean[][] {
  const matrix: boolean[][] = []
  for (let row = 0; row < size; row += 1) {
    const line: boolean[] = []
    for (let column = 0; column < size; column += 1) line.push(false)
    matrix.push(line)
  }
  return matrix
}

function drawFunctionPatterns(modules: boolean[][], reserved: boolean[][], version: number): void {
  const size = modules.length

  for (let index = 0; index < size; index += 1) {
    setFunction(modules, reserved, 6, index, index % 2 === 0)
    setFunction(modules, reserved, index, 6, index % 2 === 0)
  }

  const finders: Array<[number, number]> = [
    [3, 3],
    [size - 4, 3],
    [3, size - 4],
  ]
  for (const finder of finders) drawFinder(modules, reserved, finder[0], finder[1])

  const centers = ALIGNMENT_CENTERS[version]
  for (let row = 0; row < centers.length; row += 1) {
    for (let column = 0; column < centers.length; column += 1) {
      const last = centers.length - 1
      const overlapsFinder =
        (row === 0 && column === 0) || (row === 0 && column === last) || (row === last && column === 0)
      if (!overlapsFinder) drawAlignment(modules, reserved, centers[column], centers[row])
    }
  }

  setFunction(modules, reserved, 8, size - 8, true)
  drawFormatBits(modules, reserved, 0)
}

function drawFinder(modules: boolean[][], reserved: boolean[][], centerX: number, centerY: number): void {
  const size = modules.length
  for (let offsetY = -4; offsetY <= 4; offsetY += 1) {
    for (let offsetX = -4; offsetX <= 4; offsetX += 1) {
      const x = centerX + offsetX
      const y = centerY + offsetY
      if (x < 0 || x >= size || y < 0 || y >= size) continue
      const distance = Math.max(Math.abs(offsetX), Math.abs(offsetY))
      setFunction(modules, reserved, x, y, distance !== 2 && distance !== 4)
    }
  }
}

function drawAlignment(modules: boolean[][], reserved: boolean[][], centerX: number, centerY: number): void {
  for (let offsetY = -2; offsetY <= 2; offsetY += 1) {
    for (let offsetX = -2; offsetX <= 2; offsetX += 1) {
      const distance = Math.max(Math.abs(offsetX), Math.abs(offsetY))
      setFunction(modules, reserved, centerX + offsetX, centerY + offsetY, distance !== 1)
    }
  }
}

function drawFormatBits(modules: boolean[][], reserved: boolean[][], mask: number): void {
  const size = modules.length
  const data = (EC_LEVEL_M << 3) | mask
  let remainder = data
  for (let step = 0; step < 10; step += 1) remainder = (remainder << 1) ^ ((remainder >>> 9) * 0x537)
  const bits = ((data << 10) | remainder) ^ 0x5412
  const bit = (index: number): boolean => ((bits >>> index) & 1) !== 0

  for (let index = 0; index <= 5; index += 1) setFunction(modules, reserved, 8, index, bit(index))
  setFunction(modules, reserved, 8, 7, bit(6))
  setFunction(modules, reserved, 8, 8, bit(7))
  setFunction(modules, reserved, 7, 8, bit(8))
  for (let index = 9; index < 15; index += 1) setFunction(modules, reserved, 14 - index, 8, bit(index))

  for (let index = 0; index < 8; index += 1) setFunction(modules, reserved, size - 1 - index, 8, bit(index))
  for (let index = 8; index < 15; index += 1) setFunction(modules, reserved, 8, size - 15 + index, bit(index))
}

function setFunction(modules: boolean[][], reserved: boolean[][], x: number, y: number, dark: boolean): void {
  modules[y][x] = dark
  reserved[y][x] = true
}

function drawCodewords(modules: boolean[][], reserved: boolean[][], codewords: number[]): void {
  const size = modules.length
  let index = 0

  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let vertical = 0; vertical < size; vertical += 1) {
      for (let offset = 0; offset < 2; offset += 1) {
        const x = right - offset
        const upward = ((right + 1) & 2) === 0
        const y = upward ? size - 1 - vertical : vertical
        if (!reserved[y][x] && index < codewords.length * 8) {
          modules[y][x] = ((codewords[index >>> 3] >>> (7 - (index & 7))) & 1) !== 0
          index += 1
        }
      }
    }
  }
}

function chooseMask(modules: boolean[][], reserved: boolean[][]): void {
  let bestMask = 0
  let bestPenalty = Number.POSITIVE_INFINITY

  for (let mask = 0; mask < 8; mask += 1) {
    applyMask(modules, reserved, mask)
    drawFormatBits(modules, reserved, mask)
    const penalty = penaltyScore(modules)
    if (penalty < bestPenalty) {
      bestMask = mask
      bestPenalty = penalty
    }
    applyMask(modules, reserved, mask)
  }

  applyMask(modules, reserved, bestMask)
  drawFormatBits(modules, reserved, bestMask)
}

function applyMask(modules: boolean[][], reserved: boolean[][], mask: number): void {
  const size = modules.length
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (!reserved[y][x] && maskHit(mask, x, y)) modules[y][x] = !modules[y][x]
    }
  }
}

function maskHit(mask: number, x: number, y: number): boolean {
  switch (mask) {
    case 0:
      return (x + y) % 2 === 0
    case 1:
      return y % 2 === 0
    case 2:
      return x % 3 === 0
    case 3:
      return (x + y) % 3 === 0
    case 4:
      return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0
    case 5:
      return ((x * y) % 2) + ((x * y) % 3) === 0
    case 6:
      return (((x * y) % 2) + ((x * y) % 3)) % 2 === 0
    default:
      return (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
  }
}

function penaltyScore(modules: boolean[][]): number {
  const size = modules.length
  let score = 0

  for (let row = 0; row < size; row += 1) score += linePenalty(modules[row])
  for (let column = 0; column < size; column += 1) {
    const line: boolean[] = []
    for (let row = 0; row < size; row += 1) line.push(modules[row][column])
    score += linePenalty(line)
  }

  for (let y = 0; y < size - 1; y += 1) {
    for (let x = 0; x < size - 1; x += 1) {
      const color = modules[y][x]
      if (color === modules[y][x + 1] && color === modules[y + 1][x] && color === modules[y + 1][x + 1]) {
        score += 3
      }
    }
  }

  let dark = 0
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) if (modules[y][x]) dark += 1
  }
  const total = size * size
  score += Math.floor(Math.abs(dark * 20 - total * 10) / total) * 10

  return score
}

function linePenalty(line: boolean[]): number {
  let score = 0
  let runLength = 1
  for (let index = 1; index <= line.length; index += 1) {
    if (index < line.length && line[index] === line[index - 1]) {
      runLength += 1
    } else {
      if (runLength >= 5) score += 3 + (runLength - 5)
      runLength = 1
    }
  }

  for (let index = 0; index + 7 <= line.length; index += 1) {
    const pattern =
      line[index] &&
      !line[index + 1] &&
      line[index + 2] &&
      line[index + 3] &&
      line[index + 4] &&
      !line[index + 5] &&
      line[index + 6]
    if (!pattern) continue
    const before = index >= 4 && !line[index - 1] && !line[index - 2] && !line[index - 3] && !line[index - 4]
    const after =
      index + 11 <= line.length &&
      !line[index + 7] &&
      !line[index + 8] &&
      !line[index + 9] &&
      !line[index + 10]
    if (before || after) score += 40
  }

  return score
}
