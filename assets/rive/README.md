# Put your .riv files here

Drop your exported `.riv` files in this folder (for example `rewards.riv`), then run:

```bash
npm run rive:types
```

This writes a `rewards.riv.d.ts` next to each `.riv`. Commit both files.

The example code in `src/` uses the names from the `rewards` example in Rive's docs
(artboard `Main`, state machine `State Machine 1`, view model `Rewards`).
Replace them with the names in your own file. TypeScript will tell you which ones are wrong.
