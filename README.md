# NabilaLilie's

A lean, boutique lily-themed e-commerce dropshipping storefront built with **Astro**, **Tailwind CSS**, **Supabase**, and **Stripe**, fulfilled via the **AliExpress Drop Shipping API**.

---

## Overview

- **Brand:** NabilaLilie's (handles/domains: `nabilalilies`)
- **Niche:** Non-electronic, lightweight, unbranded lily-themed accessories and decor (keychains, claw clips, crochet/faux stems, minimalist art prints)
- **Fulfillment Model:** 1 curated bundle on the storefront maps to 4 separate AliExpress items in Supabase, automatically placed after Stripe checkout confirmation.
- **Starting Budget:** £500 lean launch budget

---

## Tech Stack

- **Frontend:** Astro + Tailwind CSS
- **Icons:** Lucide Icons
- **Database & Auth:** Supabase (PostgreSQL)
- **Payments:** Stripe Checkout + Webhooks
- **Fulfillment:** AliExpress Drop Shipping API (`AppKey: 566838`)

---

## Wireframe & Design Specifications

The interactive wireframe mockup (`nabilalilies_wireframe.html`) includes both Desktop and Mobile layouts with toggleable pixel dimension overlays.

### Viewport Dimensions
- **Desktop:** `1440px` wide (centered max-width container)
- **Mobile:** `390px` wide (single-column responsive stack)

### Key Sections
1. **Header / Navbar** — Script logo (`Nabilalilie's`), minimalist navigation links, Lucide icons (`ShoppingBag`, `Search`, `Menu`)
2. **Hero Section** — Featured lily photography, brand tagline, primary CTA to the 4-piece bundle
3. **Hero Bundle Showcase** — *The NabilaLilie's Lily Keepsake Bundle (4 Pieces)* priced at £19.99–£24.99
4. **Individual Products Grid** — Lily hair clip, lily-of-the-valley keychain, crochet/faux lily stem, minimalist lily print/bookmark
5. **Shipping & FAQ Notice** — Transparent note that bundle items from different suppliers may arrive in separate parcels
6. **Footer** — Brand links, policies, and support contact

---

## Supabase Schema (1-to-4 Bundle Mapping)

```sql
create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price_gbp numeric not null,
  is_bundle boolean default false
);

create table bundle_items (
  id uuid primary key default gen_random_uuid(),
  bundle_id uuid references products(id) on delete cascade,
  aliexpress_product_id text not null,
  aliexpress_sku_attr text,
  quantity integer default 1
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique not null,
  customer_email text not null,
  shipping_address jsonb not null,
  status text default 'paid'
);

create table order_fulfillments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  aliexpress_product_id text not null,
  aliexpress_order_id text,
  tracking_number text,
  status text default 'pending'
);
