/** Where the party fell, which picks the pool the Game Master's defeat line comes from. */
export type DefeatSetting = 'map' | 'dungeon' | 'boss';

/** Fade to black, the GM line on screen, then the line fading out before the title. */
export type DefeatEpiloguePhase = 'fading' | 'speaking' | 'leaving';
