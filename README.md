# Rive React Native TypeScript Schemas (rive-gen-types)

Type-safe `.riv` files in React Native. `rive-gen-types` writes a `.riv.d.ts` schema next to each Rive file, so artboard, state machine, view model, property and enum names are checked at compile time. This repo shows the setup, typed Data Binding hooks, URL-loaded files and a CI check for stale schemas.

This repo goes with my article: [Rive React Native TypeScript Schemas: Type-Safe .riv Files with rive-gen-types](https://hireriveanimator.com/rive-react-native-typescript-schemas/)

## Files

- `package.json`: `@rive-app/react-native` 0.5.x, `react-native-nitro-modules`, `@rive-app/canvas` (dev only, used by the generator) and npm scripts
- `metro.config.js`: adds `riv` to Metro's `assetExts` (Expo)
- `src/RewardsScreen.tsx`: typed `useRiveFile`, `useViewModelInstance`, `useRiveNumber`, `useRiveEnum` and `RiveView`
- `src/PricePanel.tsx`: passing a typed instance with `TypedViewModelOf` and `TypedRiveFile`
- `src/riveTypes.ts`: reusing a Rive enum in app types with `EnumValues`
- `src/RemoteRewards.tsx`: typing a `.riv` loaded from a URL with a generated schema type
- `scripts/check-rive-schemas.sh`: fails if a `.riv.d.ts` is out of date
- `examples/rive-schemas.yml`: example GitHub Actions workflow (copy it into your app)
- `examples/rewards.riv.d.ts.example`: what a generated schema looks like
- `assets/rive/`: put your `.riv` files here

## Quick start

```bash
npm install @rive-app/react-native@latest react-native-nitro-modules
npm install --save-dev @rive-app/canvas

# put rewards.riv in assets/rive, then:
npm run rive:types      # = rive-gen-types --all assets/rive
npm run rive:check      # fails if schemas are stale
```

Then load the file with `import rewardsRiv from './assets/rive/rewards.riv'`. The example code uses the names from the `rewards` example in the Rive docs; replace them with the names from your own file and let TypeScript point at the ones that don't match.

## Key gotchas

- Needs the new runtime: `@rive-app/react-native` 0.5.0 or later.
- Only `import` is typed. `require(...)` returns `any`.
- Nested paths are typed two levels deep; list items are untyped.
- A nested view model is only typed if it has a default instance in the file.
- In 0.5 the displayed artboard needs a state machine, and state machine inputs/events throw: use Data Binding.
- "This .riv.d.ts is out of date" means it was generated for another runtime version: run `npx rive-gen-types` again.

Official docs: [TypeScript Schemas in the Rive React Native runtime](https://rive.app/docs/runtimes/react-native/typescript-schemas)

## Need a Rive animator?

I'm Maxim, a Rive expert and motion designer with 10+ years of experience and 100+ projects: interactive mascots, animated logos and icons, UI animations and clean developer handoff. [hireriveanimator.com](https://hireriveanimator.com/)

## License

MIT
