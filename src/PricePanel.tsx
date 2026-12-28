// Passing a typed view model instance to a child component.
import { Text } from 'react-native';
import {
  useRiveNumber,
  type TypedRiveFile,
  type TypedViewModelOf,
} from '@rive-app/react-native';
import rewardsRiv from '../assets/rive/rewards.riv';

export type RewardsFile = TypedRiveFile<typeof rewardsRiv>;

export function PricePanel({
  instance,
}: {
  instance: TypedViewModelOf<typeof rewardsRiv, 'Rewards'>;
}) {
  const { value } = useRiveNumber('Price_Value', instance);
  return <Text>Price: {value ?? '...'}</Text>;
}
