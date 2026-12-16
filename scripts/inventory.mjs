import { createHash } from 'node:crypto';
import { readFile, writeFile, rename } from 'node:fs/promises';

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const origin = 'https://huggingface.co';
const qwen = 'Qwen_Qwen3-30B-A3B-Instruct-2507';
const gemma = 'gemma-3-27b-it';
const qwenFp16 = ['second-state/Qwen3-30B-A3B-Instruct-2507-GGUF', '4c0288493521636a522e36c9b2c43815fb119ec9'];
const targets = {
  moe: {
    Q6_K: [[`${qwen}-Q6_K.gguf`, 'fb16c141ecbafc40d36b329ce92e34a3171d01c1ecf283e30a9a61ee45be94cd', 25104721920]],
    Q8_0: [[`${qwen}-Q8_0.gguf`, 'c2b7658bc62282083a8296a535400520b612a1044322be77ad7a53fa4d4fb92c', 32483932160]],
    FP16: [
      ['Qwen3-30B-A3B-Instruct-2507-f16-00001-of-00003.gguf', 'd4df355243d3b1991e0cbe97eb6f8a3e9467b4f349d88c4bc70699a74909f4b9', 29706750304, ...qwenFp16],
      ['Qwen3-30B-A3B-Instruct-2507-f16-00002-of-00003.gguf', '418963816ce650f10969ef07dfe41382aa8501e33ad30f08b013f14ccf6ee378', 29557689440, ...qwenFp16],
      ['Qwen3-30B-A3B-Instruct-2507-f16-00003-of-00003.gguf', '8672196692cdfff553ae3f903171d18d5246eb1be24ae0d832327e4f74bac60a', 1831363168, ...qwenFp16],
    ],
  },
  dense: {
    Q6_K: [['google_gemma-3-27b-it-Q6_K.gguf', 'bb33daa83fab45a9323358fddc059df9fae3b5934461a7294ad20741ec5c3682', 22166690432,
      'bartowski/google_gemma-3-27b-it-GGUF', '4a05c54413bd0d87d77a97af403266f69cec0ee6']],
    Q8_0: [[`${gemma}-Q8_0.gguf`, '794d14393b9a15de7f08da16dc35c503edb3eb48dd58fa5beb37b7cf2a188379', 28707604864]],
    FP16: [
      [`${gemma}-f16-00001-of-00002.gguf`, '6258f551a72788192d902be2c4cc23ab1c252ccb64a57eb5991a2bad1e499664', 39987970624],
      [`${gemma}-f16-00002-of-00002.gguf`, 'd510a9a0deb28845a8de2424ca4383ccf8b3a14f71d92c158b315d77ac62a1ac', 14039304192],
    ],
  },
};

// These are the GGML type IDs and encoded block sizes supported by this inventory.
const blockSizes = new Map([
  [0, ['FP32', 1, 4]], [1, ['FP16', 1, 2]], [8, ['Q8_0', 32, 34]], [12, ['Q4_K', 256, 144]],
  [13, ['Q5_K', 256, 176]], [14, ['Q6_K', 256, 210]], [30, ['BF16', 1, 2]],
]);
const scalarWidths = [1, 1, 2, 2, 4, 4, 4, 1, 0, 0, 8, 8, 8];

class IncompleteHeader extends Error {}

function readDirectory(buffer, layers) {
  let position = 0;
  function take(length) {
    if (length > buffer.length - position) throw new IncompleteHeader();
    position += length;
    return position - length;
  }
  function u32() { return buffer.readUInt32LE(take(4)); }
  function u64() {
    const number = Number(buffer.readBigUInt64LE(take(8)));
    if (!Number.isSafeInteger(number)) throw new Error('GGUF integer exceeds exact JS range');
    return number;
  }
  function string(decode = false) {
    const length = u64();
    const start = take(length);
    return decode ? buffer.toString('utf8', start, position) : undefined;
  }
  if (buffer.toString('ascii', take(4), position) !== 'GGUF' || u32() !== 3) {
    throw new Error('Expected little-endian GGUF v3');
  }
  const tensors = u64();
  const entries = u64();
  if (!tensors || tensors > 100_000 || entries > 100_000) throw new Error('Invalid GGUF table sizes');
  for (let index = 0; index < entries; index++) {
    string();
    let type = u32();
    let count = 1;
    if (type === 9) { type = u32(); count = u64(); }
    if (type === 8) {
      for (let item = 0; item < count; item++) string();
    } else if (scalarWidths[type]) {
      take(count * scalarWidths[type]);
    } else {
      throw new Error(`Unsupported GGUF metadata type ${type}`);
    }
  }

  const layerBytes = Array(layers).fill(0);
  const tensorTypes = new Map();
  let sharedBytes = 0;
  let totalParams = 0;
  for (let tensor = 0; tensor < tensors; tensor++) {
    const name = string(true);
    const rank = u32();
    if (rank < 1 || rank > 4) throw new Error(`Invalid tensor rank for ${name}`);
    const shape = Array.from({ length: rank }, u64);
    const type = u32();
    const block = blockSizes.get(type);
    const offset = u64();
    if (!block) throw new Error(`Unsupported GGML tensor type ${type} for ${name}`);
    const [format, values, bytes] = block;
    const params = shape.reduce((product, dimension) => product * dimension, 1);
    if (!Number.isSafeInteger(params) || params < 1 || shape[0] % values) {
      throw new Error(`Invalid GGUF block shape for ${name}`);
    }
    const tensorBytes = params / values * bytes;
    if (tensorTypes.has(name)) throw new Error(`Duplicate GGUF tensor ${name}`);
    tensorTypes.set(name, { format, params });
    const layer = /^blk\.(\d+)\./.exec(name);
    if (layer) {
      const index = Number(layer[1]);
      if (index >= layers) throw new Error(`Layer index exceeds pinned config at ${name}`);
      layerBytes[index] += tensorBytes;
    } else {
      sharedBytes += tensorBytes;
    }
    totalParams += params;
    if (!Number.isSafeInteger(offset + tensorBytes)) throw new Error(`Invalid GGUF tensor offset for ${name}`);
  }
  return { sharedBytes, layerBytes, totalParams, tensorTypes, headerSha256: sha256(buffer.subarray(0, position)) };
}

async function inventory(source, layers) {
  const url = `${origin}/${source.repo}/resolve/${source.revision}/${source.file}`;
  const signal = AbortSignal.timeout(25000);
  let header = Buffer.alloc(0);
  for (let end = 65535; end < 16 * 2 ** 20; end = (end + 1) * 2 - 1) {
    const start = header.length;
    const response = await fetch(url, { headers: { Range: `bytes=${start}-${end}` }, signal });
    const wanted = `bytes ${start}-${end}/${source.fileBytes}`;
    if (response.status !== 206 || response.headers.get('content-range') !== wanted ||
      Number(response.headers.get('content-length')) !== end - start + 1) {
      await response.body?.cancel();
      throw new Error(`Expected HTTP 206 with range ${wanted}, received ${response.status} ${response.headers.get('content-range') ?? '(no Content-Range)'}`);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length !== end - start + 1) throw new Error('Truncated GGUF range');
    header = Buffer.concat([header, bytes]);
    try {
      const result = readDirectory(header, layers);
      if (result.sharedBytes + result.layerBytes.reduce((sum, count) => sum + count, 0) > source.fileBytes) {
        throw new Error('GGUF tensor payload exceeds pinned file size');
      }
      return result;
    } catch (error) {
      if (!(error instanceof IncompleteHeader)) throw error;
    }
  }
  throw new Error('GGUF directory exceeds the 16 MiB header range limit');
}

async function profile(name, sources, model) {
  const [source, ...rest] = sources;
  const layers = model.config.num_hidden_layers;
  try {
    const shards = await Promise.all(sources.map(async pin => {
      try { return await inventory(pin, layers); }
      catch (error) { throw new Error(`${pin.file}: ${error.cause?.message ?? error.message}`); }
    }));
    const [first, ...additional] = shards;
    const layerBytes = Array(layers).fill(0);
    const tensorNames = new Set();
    const tensorTypes = {};
    let sharedBytes = 0;
    let totalParams = 0;
    for (const shard of shards) {
      sharedBytes += shard.sharedBytes;
      totalParams += shard.totalParams;
      shard.layerBytes.forEach((bytes, index) => { layerBytes[index] += bytes; });
      for (const [tensor, { format, params }] of shard.tensorTypes) {
        if (tensorNames.has(tensor)) throw new Error(`Duplicate tensor across GGUF shards: ${tensor}`);
        tensorNames.add(tensor);
        const counts = tensorTypes[format] ??= { tensors: 0, parameters: 0 };
        counts.tensors++;
        counts.parameters += params;
      }
    }
    if (layerBytes.some(bytes => bytes === 0) || totalParams !== model.totalParams || !tensorTypes[name]) {
      throw new Error('GGUF tensor inventory disagrees with the pinned model or requested quant');
    }
    const result = {
      status: 'pinned', source, headerSha256: first.headerSha256, sharedBytes, layerBytes, tensorTypes,
    };
    if (rest.length) {
      result.additionalShards = rest.map((pin, index) => ({ ...pin, headerSha256: additional[index].headerSha256 }));
    }
    return result;
  } catch (error) {
    return { status: 'unavailable', source, reason: error.message };
  }
}

const target = new URL('../fixtures/models.json', import.meta.url);
const models = JSON.parse(await readFile(target, 'utf8'));
const output = await Promise.all(models.map(async model => {
  const q4 = model.quants.Q4_K_M;
  if (q4.status !== 'pinned') throw new Error(`Missing baseline Q4_K_M pin for ${model.id}`);
  const updated = await Promise.all(Object.entries(targets[model.id]).map(async ([name, files]) => {
    const sources = files.map(([file, sha256, fileBytes, repo = q4.source.repo, revision = q4.source.revision]) =>
      ({ repo, revision, file, sha256, fileBytes }));
    const quant = await profile(name, sources, model);
    console.log(`${model.id} ${name} ${quant.status}${quant.reason ? `: ${quant.reason}` : ''}`);
    return [name, quant];
  }));
  return { ...model, quants: { ...model.quants, ...Object.fromEntries(updated) } };
}));
const temporary = new URL(`../fixtures/models.json.${process.pid}.tmp`, import.meta.url);
await writeFile(temporary, JSON.stringify(output, null, 2) + '\n', { flag: 'wx' });
await rename(temporary, target);
