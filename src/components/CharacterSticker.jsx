import React from 'react';
import {
  HeartCat,
  SadPiglet,
  BlanketCat,
  FlowerCat,
  CakeCat,
  MomoCat,
} from './SorryCharactersPart1';
import {
  LeavingCat,
  PleadingCat,
  FightBunny,
  SadBunny,
  PrayCat,
  ShyMonkey,
  AmazingDoodle,
} from './SorryCharactersPart2';

export default function CharacterSticker({ id }) {
  switch (id) {
    case 'heart-cat':
      return <HeartCat />;
    case 'piglet':
      return <SadPiglet />;
    case 'blanket-cat':
      return <BlanketCat />;
    case 'flower-cat':
      return <FlowerCat />;
    case 'cake-cat':
      return <CakeCat />;
    case 'momo-cat':
      return <MomoCat />;
    case 'leaving-cat':
      return <LeavingCat />;
    case 'pleading-cat':
      return <PleadingCat />;
    case 'fight-bunny':
      return <FightBunny />;
    case 'sad-bunny':
      return <SadBunny />;
    case 'pray-cat':
      return <PrayCat />;
    case 'shy-monkey':
      return <ShyMonkey />;
    case 'amazing-doodle':
      return <AmazingDoodle />;
    default:
      return <HeartCat />;
  }
}
