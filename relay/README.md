# Transfer relay (free, about 10 minutes to set up)

This is the small service behind **Settings, Move to another device**. It holds one encrypted copy of someone's
data for up to 10 minutes so a second device can pick it up with a code. It has no accounts, no database of
people, and it cannot read what it holds (the code that unlocks the data never leaves the devices).

You need a free Cloudflare account. Nothing here costs money on the free plan.

## Set it up in the Cloudflare dashboard (no coding)

Menu names change now and then; look for the closest match.

1. Sign up (free) at https://dash.cloudflare.com/sign-up and verify your email.
2. **Storage & databases → KV → Create** a namespace. Name it `TRANSFERS`.
3. **Compute (Workers & Pages) → Create → Start with Hello World → Deploy.** Call it `unprocrastinator-relay`.
4. On the worker page click **Edit code**. Delete everything in the editor, paste the whole of `relay/worker.js`
   from this repository, then click **Deploy**.
5. On the worker page open **Bindings → Add binding → KV namespace**. Set the variable name to exactly
   `TRANSFERS`, pick the namespace from step 2, and save/deploy.
6. Open `https://unprocrastinator-relay.YOUR-NAME.workers.dev/v1/health` in a browser. It must say `ok`.
   (Your real address is shown at the top of the worker page.)
7. Tell Claude that address. It goes into `.env.production` as `VITE_RELAY_URL=...` and the next build turns
   the feature on.

## Or from a terminal

```
cd relay
npx wrangler login
npx wrangler kv namespace create TRANSFERS     # prints an id: paste it into wrangler.toml
npx wrangler deploy
```

## Things to know

- **Free plan limits.** Cloudflare's free KV allows about 1,000 writes a day. A transfer uses two (store, then
  delete), so roughly 500 transfers a day. If the app gets popular, the paid plan (about $5 a month) lifts this.
- **Abuse.** The relay accepts a stored copy from anyone, capped at 8 MB and deleted after 10 minutes. Someone
  could fill the free daily quota on purpose. If that ever happens, add a Cloudflare rate-limiting rule for
  `/v1/drop` (dashboard, Security, WAF).
- **Privacy.** The relay only ever sees an unreadable id and unreadable data, plus normal connection details
  (such as the IP address and time) that any web service sees.
- **Which version of the worker is live?** `/v1/health` only says `ok`. If you change `worker.js`, deploy it again.
