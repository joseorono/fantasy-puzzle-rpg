/** Where the party fell, which picks the pool the Game Master's defeat line comes from. */
export type DefeatSetting = 'map' | 'dungeon' | 'boss';

/** Which spread the book is open at. */
export type DefeatEpiloguePage = 'menu' | 'saves';

/** What the player can pick on the menu page. */
export type DefeatEpilogueChoice = 'continue' | 'load' | 'main-menu';

/**
 * Battle fades to black, the book opens, then waits (`idle`) for a choice. The choice reacts
 * (`pressing`) before the book moves. A page turn comes back to `idle`; `closing` and `leaving` (the
 * fade back to black) end the screen.
 */
export type DefeatEpiloguePhase = 'fading' | 'opening' | 'idle' | 'pressing' | 'turning' | 'closing' | 'leaving';
