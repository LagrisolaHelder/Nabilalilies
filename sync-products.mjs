import crypto from 'node:crypto';

try {
  process.loadEnvFile('.env');
} catch {
  // .env optional if variables are already in process.env
}

const ALIEXPRESS_APP_KEY = process.env.ALIEXPRESS_APP_KEY?.trim();
const ALIEXPRESS_APP_SECRET = process.env.ALIEXPRESS_APP_SECRET?.trim();
const ALIEXPRESS_ACCESS_TOKEN = process.env.ALIEXPRESS_ACCESS_TOKEN?.trim();
const SUPABASE_URL = process.env.SUPABASE_URL?.trim();
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY?.trim();

if (
  !ALIEXPRESS_APP_KEY ||
  !ALIEXPRESS_APP_SECRET ||
  !ALIEXPRESS_ACCESS_TOKEN ||
  !SUPABASE_URL ||
  !SUPABASE_SECRET_KEY
) {
  console.error(
    'Missing required env vars. Check ALIEXPRESS_APP_KEY, ALIEXPRESS_APP_SECRET, ALIEXPRESS_ACCESS_TOKEN, SUPABASE_URL, and SUPABASE_SECRET_KEY.'
  );
  process.exit(1);
}

const PRODUCT_IDS = [
  1005011986278940,
  1005013458224874,
  1005010683546392,
  1005013473695331,
  1005013619394243,
  1005012390387589,
  1005009803865409,
  1005012664976607,
  1005013608738564,
  1005013003321511,
  1005013159631552,
  1005008702538947,
  1005011732219209,
  1005011950054423,
  1005011786417666,
  1005009202862013,
  1005012001612754,
  1005013747319284,
  1005013525480718,
  1005010757449741,
  1005012679807849,
  1005013661423445,
  1005011977072575,
  1005006306180830,
  1005006131386623,
  1005012864691028,
  1005012591764399,
  1005006948495540,
  1005012799160711,
  1005003973577649,
  1005013695802365,
  1005013211796554,
  1005013749615259,
];

const MARKUP_MULTIPLIER = 2.5;
const SHIP_TO_COUNTRY = 'GB';
const TARGET_CURRENCY = 'GBP';

function signRequest(params) {
  const sorted = Object.keys(params)
    .filter(
      (k) =>
        k !== 'sign' &&
        params[k] !== undefined &&
        params[k] !== null &&
        String(params[k]) !== ''
    )
    .sort()
    .map((k) => `${k}${String(params[k])}`)
    .join('');

  return crypto
    .createHmac('sha256', ALIEXPRESS_APP_SECRET)
    .update(sorted)
    .digest('hex')
    .toUpperCase();
}

async function fetchAliExpressProduct(productId, index) {
  const params = {
    method: 'aliexpress.ds.product.get',
    app_key: ALIEXPRESS_APP_KEY,
    access_token: ALIEXPRESS_ACCESS_TOKEN,
    sign_method: 'sha256',
    timestamp: Date.now().toString(),
    product_id: String(productId),
    ship_to_country: SHIP_TO_COUNTRY,
    target_currency: TARGET_CURRENCY,
    target_language: 'en',
  };

  params.sign = signRequest(params);

  const url =
    'https://api-sg.aliexpress.com/sync?' + new URLSearchParams(params).toString();
  const res = await fetch(url, { method: 'POST' });
  const json = await res.json();

  if (index === 0) {
    console.log('Sample raw AliExpress response (item 0):', JSON.stringify(json, null, 2));
  }

  return json;
}

function parsePriceToPence(value) {
  if (value === undefined || value === null) return null;
  const num = Number.parseFloat(String(value).replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(num) || num <= 0) return null;
  return Math.round(num * 100);
}

function toSlug(title, productId) {
  const base = String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${base || 'lily-item'}-${String(productId).slice(-6)}`;
}

function collectSkus(node, found = []) {
  if (!node || typeof node !== 'object') return found;
  if (Array.isArray(node)) {
    for (const item of node) collectSkus(item, found);
    return found;
  }
  const hasSkuFields =
    'sku_available_stock' in node ||
    'offer_sale_price' in node ||
    'sku_price' in node;
  if (hasSkuFields) {
    found.push(node);
  }
  for (const val of Object.values(node)) {
    collectSkus(val, found);
  }
  return found;
}

function extractProductRow(raw, productId, index = 0) {
  const result =
    raw?.aliexpress_ds_product_get_response?.result ||
    raw?.aliexpress_ds_product_get_response?.resp_result?.result ||
    raw?.result ||
    null;

  if (!result) {
    throw new Error(`Unexpected response for product ${productId}: ${JSON.stringify(raw)}`);
  }

  const baseInfo = result.ae_item_base_info_dto || {};
  const mediaInfo = result.ae_multimedia_info_dto || {};
  const skus = collectSkus(result);

  const title =
    baseInfo.subject ||
    result.subject ||
    result.title ||
    `Lily Item ${productId}`;

  const skuCosts = skus
    .map(
      (s) =>
        parsePriceToPence(s.offer_sale_price) ??
        parsePriceToPence(s.offer_bulk_sale_price) ??
        parsePriceToPence(s.sku_price)
    )
    .filter((p) => p !== null);

  const topLevelCost =
    parsePriceToPence(result.target_sale_price) ??
    parsePriceToPence(result.target_original_price) ??
    parsePriceToPence(result.sku_price);

  const costPence =
    skuCosts.length > 0 ? Math.min(...skuCosts) : topLevelCost ?? 0;

  const pricePence = Math.round(costPence * MARKUP_MULTIPLIER);

  const skuStockSum = skus.reduce(
    (sum, s) => sum + (Number.parseInt(s.sku_available_stock ?? 0, 10) || 0),
    0
  );
  const stock =
    skus.length > 0
      ? skuStockSum
      : Number.parseInt(result.stock ?? result.quantity ?? 0, 10) || 0;

  if (index === 0 && costPence === 0) {
    console.log('Result keys for item 0:', Object.keys(result));
  }

  const firstSkuImage = skus
    .map(
      (s) =>
        s.ae_sku_property_dtos?.ae_sku_property_d_t_o?.find((p) => p.sku_image)
          ?.sku_image
    )
    .find(Boolean);

  const imageUrl =
    firstSkuImage ||
    mediaInfo.image_urls?.split(';')[0] ||
    result.image_url ||
    result.main_image_url ||
    null;

  return {
    aliexpress_product_id: String(productId),
    slug: toSlug(title, productId),
    title,
    cost_pence: costPence,
    price_pence: pricePence,
    stock,
    image_url: imageUrl,
    last_synced_at: new Date().toISOString(),
  };
}

async function upsertSupabaseProduct(row) {
  const endpoint = `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/products?on_conflict=aliexpress_product_id`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_SECRET_KEY,
      Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=representation',
    },
    body: JSON.stringify(row),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase upsert failed (${res.status}): ${errText}`);
  }

  return res.json();
}

for (let i = 0; i < PRODUCT_IDS.length; i += 1) {
  const id = PRODUCT_IDS[i];
  try {
    const raw = await fetchAliExpressProduct(id, i);
    const row = extractProductRow(raw, id, i);
    await upsertSupabaseProduct(row);
    console.log(
      `Synced ${id}: "${row.title}" (cost ${row.cost_pence}p -> price ${row.price_pence}p, stock ${row.stock})`
    );
  } catch (err) {
    console.error(`Failed ${id}:`, err.message);
  }
}
