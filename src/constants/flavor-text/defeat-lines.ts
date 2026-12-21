import type { DefeatSetting } from '~/types/defeat-epilogue';

/** Game Master send-offs shown on black after a defeat, one picked at random per loss from the setting's pool. */
export const DEFEAT_GM_LINES_BY_SETTING: Record<DefeatSetting, ReadonlyArray<string>> = {
  /** Out on a map: the GM talks about the game table itself. */
  map: [
    'The dice fall silent. Your party will rise again.',
    'The GM closes the rulebook. "Same time next session?"',
    'A few bad rolls. Every legend has them.',
    'The candle gutters out on the game table. Not the end — just a short rest.',
    'Silence settles over the table. Mark your maps; we go again.',
  ],
  /** Mid dungeon run: the run is lost, and the dungeon has the last word. */
  dungeon: [
    'The torches sputter out one by one. The dungeon keeps what it takes.',
    'Cold stone against your cheek, and heavy footsteps fading into the dark.',
    "The dust settles over the flagstones. Catch your breath—we aren't closing the book yet.",
    'Darkness swallows the corridor. In the deep, nothing stays buried forever.',
    'Your vision narrows to black. Something drags you back toward the entrance.',
  ],
  /** A dungeon boss floor or an elite FOE: wins over the other two, wherever the fight was. */
  boss: [
    'The GM sets down a very large miniature. "I did warn you about that one."',
    'That stat block was not a typo. Grow stronger, then come back for it.',
    'It stands over your fallen party, unhurried. It will be waiting.',
    'The GM rolls the last attack in the open. Nobody asks to see the dice.',
    'Some fights are meant to be lost once. Remember how it moves.',
    'A natural twenty — just not one of yours.',
  ],
};
