// Typing a .riv loaded from a URL. A .riv.d.ts only types local imports,
// so generate a schema type first:
//   npx rive-gen-types https://example.com/rewards.riv --out src/rive/rewards-schema.ts
import { RiveFileFactory, RiveView, useRiveFile } from '@rive-app/react-native';
import type { RewardsSchema } from './rive/rewards-schema';

const url = 'https://example.com/rewards.riv';

export function RemoteRewards() {
  const { riveFile } = useRiveFile<RewardsSchema>({ uri: url });
  if (!riveFile) return null;
  return (
    <RiveView
      file={riveFile}
      artboardName="Main"
      stateMachineName="State Machine 1"
      autoPlay={true}
    />
  );
}

// Or, outside a component:
export async function loadRemoteRewards() {
  return RiveFileFactory.fromURL<RewardsSchema>(url, undefined);
}
