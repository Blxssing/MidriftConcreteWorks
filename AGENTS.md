<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules
- Owner decision (2 Jan 2027): this website has no database, no staff sign-in and no Reatech sync. Do not add or connect one.
- The quote form saves nothing. It checks the details and opens a WhatsApp draft that the customer sends.
- All quote entry points open the single shared `QuoteDialog` flow.
- Offline tests use `vitest.config.ts`; no test may submit to a live service.
