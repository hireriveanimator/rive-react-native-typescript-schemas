// Reuse a Rive enum's values in your own app types.
import { type EnumValues } from '@rive-app/react-native';
import rewardsRiv from '../assets/rive/rewards.riv';

export type ItemKind = EnumValues<typeof rewardsRiv, 'Item_Selection'>; // 'Coin' | 'Gem'

// Example: your API layer can now only hand Rive a value the file knows about.
export function toItemKind(apiValue: string): ItemKind {
  return apiValue === 'gem' ? 'Gem' : 'Coin';
}
