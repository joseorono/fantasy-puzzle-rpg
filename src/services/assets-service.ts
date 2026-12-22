import { BOOK_IMAGES } from '~/constants/magic-book';
import { DUNGEON_BG_IMAGES } from '~/constants/dungeon-backgrounds';
import { SKILL_ICON_SHEET_IMAGES } from '~/constants/skill-icons';
import { ALL_MAPS } from '~/constants/maps';
import { TITLE_MAP_PREVIEW_IMAGES } from '~/constants/title-screen';
import { MAP_LOADING_COGS } from '~/constants/loading-screen';

// No sé si sea lo más optimo, pero se me ocurre que se podrían pre-cargar los assets de la siguiente manera:
// const preloadin = await preloadEveryImage(['img1.jpg', 'img2.jpg'])

export const assetList: string[] = [
  // Portraits
  '/assets/portraits/Innkeeper_02.png',
  '/assets/portraits/Witch_03.png',
  '/assets/portraits/innkeeper-2.png',
  '/assets/portraits/party-healer-face.png',
  '/assets/portraits/party-mage-face.png',
  '/assets/portraits/party-rogue-face.png',
  '/assets/portraits/party-warrior-face.png',

  // Backgrounds
  '/assets/bg/battle/simple_battle_background-2.jpg',
  '/assets/bg/battle/simple_battle_background.jpg',
  '/assets/bg/bg-blacksmith-1-2.jpg',
  '/assets/bg/bg-blacksmith-1.jpg',
  '/assets/bg/bg-town-1.jpg',
  '/assets/bg/bg-town-2.jpg',
  '/assets/bg/bgnoise-10-60-scroll.png',
  '/assets/bg/bgnoise-bg-10-40-gray.webp',
  '/assets/bg/desk-inn-1.jpg',
  '/assets/bg/desk-inn-2.jpg',
  '/assets/bg/desk-inn.jpg',
  '/assets/bg/item-shop-bg1.jpg',
  '/assets/bg/item-shop-bg2.jpg',
  '/assets/bg/reception-desk.jpg',
  '/assets/bg/grid-pattern.svg',
  ...DUNGEON_BG_IMAGES,

  // Looping Backgrounds
  '/assets/bg/looping/bg-board-2.png',
  '/assets/bg/looping/bg-board.png',
  '/assets/bg/looping/pc-castle-floor-tile.png',
  '/assets/bg/looping/pc-desert-floor-tile1.png',
  '/assets/bg/looping/pc-desert-floor-tile2.png',
  '/assets/bg/looping/pc-garden_1.png',
  '/assets/bg/looping/pc-garden-tile-loop.png',
  '/assets/bg/looping/tc-bg-wood-1.png',
  '/assets/bg/looping/tc-bg-wood-2.png',
  '/assets/bg/looping/tc-bg-wood-3.png',
  '/assets/bg/looping/tc-bg-wood-4.png',

  // Start Menu
  '/assets/bg/start-menu/main-menu-bg-2.jpg',
  '/assets/bg/start-menu/main-menu-bg.png',
  ...TITLE_MAP_PREVIEW_IMAGES,

  // UI Backgrounds
  '/assets/bg/tc-bg-item-darker.png',
  '/assets/bg/tc-bg-item-lighter.png',

  // Bookmarks
  '/assets/bookmarks/ui-bookmark-horizontal-l-red.png',
  '/assets/bookmarks/ui-bookmark-horizontal-m-red.png',

  // Magic book (game over screen)
  ...BOOK_IMAGES,

  // Checkboxes
  '/assets/checkboxes/indigolay-checkbox-bg.png',
  '/assets/checkboxes/indigolay-checkbox-mark.png',

  // Decorations
  '/assets/decorations/indigolay/divider-ornament.png',
  '/assets/decorations/jirby-compass.png',

  // Indicators
  '/assets/indicators/indigolay/level-tag-red.png',

  // Cursors
  '/assets/cursors/corners/indigolay/indigolay-cursor-bottomleft.png',
  '/assets/cursors/corners/indigolay/indigolay-cursor-bottomright.png',
  '/assets/cursors/corners/indigolay/indigolay-cursor-topleft.png',
  '/assets/cursors/corners/indigolay/indigolay-cursor-topright.png',
  '/assets/cursors/corners/toffeec-beige/toffeec-beige-cursor-bottomleft.png',
  '/assets/cursors/corners/toffeec-beige/toffeec-beige-cursor-bottomright.png',
  '/assets/cursors/corners/toffeec-beige/toffeec-beige-cursor-topleft.png',
  '/assets/cursors/corners/toffeec-beige/toffeec-beige-cursor-topright.png',
  '/assets/cursors/mouse/dwarven-gauntlet-cursor.png',

  // Enemies
  '/assets/enemy-sprites/badger_sheet.png',
  '/assets/enemy-sprites/brown-wolf_sheet.png',
  '/assets/enemy-sprites/dino-rex_sheet.png',
  '/assets/enemy-sprites/dino-tri_map.png',
  '/assets/enemy-sprites/dino-tri_map_strip.png',
  '/assets/enemy-sprites/dino-tri_sheet.png',
  '/assets/enemy-sprites/enchanted-golem_sheet.png',
  '/assets/enemy-sprites/frogger_map.png',
  '/assets/enemy-sprites/frogger_map_strip.png',
  '/assets/enemy-sprites/frogger_sheet.png',
  '/assets/enemy-sprites/gollux_idle.png',
  '/assets/enemy-sprites/minotaur_sheet.png',
  '/assets/enemy-sprites/monopixelart-skeleton_map.png',
  '/assets/enemy-sprites/monopixelart-skeleton_map_strip.png',
  '/assets/enemy-sprites/monopixelart-skeleton_sheet.png',
  '/assets/enemy-sprites/mummy_map.png',
  '/assets/enemy-sprites/mummy_map_strip.png',
  '/assets/enemy-sprites/mummy_sheet.png',
  '/assets/enemy-sprites/pharaoh_sheet.png',
  '/assets/enemy-sprites/rider_map.png',
  '/assets/enemy-sprites/rider_map_strip.png',
  '/assets/enemy-sprites/rider_sheet.png',
  '/assets/enemy-sprites/small-golem_sheet.png',
  '/assets/enemy-sprites/stone_golem_idle.png',
  '/assets/enemy-sprites/stone_golem_map.png',
  '/assets/enemy-sprites/tecopena-bat_map.png',
  '/assets/enemy-sprites/tecopena-bat_map_strip.png',
  '/assets/enemy-sprites/tecopena-bat_sheet.png',
  '/assets/enemy-sprites/tecopena-slime_map.png',
  '/assets/enemy-sprites/tecopena-slime_map_strip.png',
  '/assets/enemy-sprites/tecopena-slime_sheet.png',

  // Fonts
  '/assets/fonts/RedWood-5x-narik.png',
  '/assets/fonts/RedWood-narik.png',
  '/assets/fonts/Wood-5x-narik.png',
  '/assets/fonts/Wood-narik.png',

  // Frames
  '/assets/frame/frame1-bottom-loop.png',
  '/assets/frame/frame1-left.png',
  '/assets/frame/frame1-lower-left-corner.png',
  '/assets/frame/frame1-lower-right-corner.png',
  '/assets/frame/frame1-right.png',
  '/assets/frame/frame1-top-loop.png',
  '/assets/frame/frame1-upper-left-corner.png',
  '/assets/frame/frame1-upper-right-corner.png',
  '/assets/frame/franuka-05a/frame-bottom-left-corner.png',
  '/assets/frame/franuka-05a/frame-bottom-right-corner.png',
  '/assets/frame/franuka-05a/frame-loop-bottom.png',
  '/assets/frame/franuka-05a/frame-loop-left.png',
  '/assets/frame/franuka-05a/frame-loop-right.png',
  '/assets/frame/franuka-05a/frame-loop-top.png',
  '/assets/frame/franuka-05a/frame-top-left-corner.png',
  '/assets/frame/franuka-05a/frame-top-right-corner.png',
  '/assets/frame/indigolay/portrait-frame.png',

  // HUD
  '/assets/hud/bar-red.png',
  '/assets/hud/btn-sys.png',
  '/assets/hud/chip-currency.png',

  // HUD — indigolay progress bars (IndigolayBar)
  '/assets/hud/indigolay/bar-track.png',
  '/assets/hud/indigolay/bar-fill-orange.png',
  '/assets/hud/indigolay/bar-fill-green.png',
  '/assets/hud/indigolay/bar-fill-sky-blue.png',
  '/assets/hud/indigolay/bar-fill-blue.png',
  '/assets/hud/indigolay/bar-fill-blue-green.png',
  '/assets/hud/indigolay/bar-fill-pink.png',
  '/assets/hud/indigolay/bar-fill-purple.png',
  '/assets/hud/indigolay/bar-fill-red.png',
  '/assets/hud/indigolay/bar-fill-yellow.png',

  // Icons
  '/assets/icons/indigolay/Icon_bookmark-fill.png',
  '/assets/icons/indigolay/Icon_setting.png',
  '/assets/icons/indigolay/Icon_share_.png',
  '/assets/icons/indigolay/Icon_clock-fill.png',
  '/assets/icons/indigolay/Icon_history.png',
  '/assets/icons/indigolay/Icon_plus.png',
  '/assets/icons/indigolay/icon-autosave.png',
  '/assets/icons/indigolay/Icon_trash.png',
  '/assets/icons/indigolay/icon-columns.png',
  '/assets/icons/indigolay/icon-hp.png',
  '/assets/icons/indigolay/icon-star.png',
  '/assets/icons/indigolay/icon-mute.png',
  '/assets/icons/indigolay/icon-sys-attack.png',
  '/assets/icons/indigolay/icon-sys-defense.png',
  '/assets/icons/indigolay/icon-unmute.png',
  '/assets/icons/rpg-icons-sprite-frostyrabbid-24x24.png',
  '/assets/icons/skull-frostyrabbid.png',
  '/assets/icons/jirby-symbols-16x16.png',
  '/assets/sprite/chest/admurin-chests.png',

  // Skill icon sheets — only the preloaded sizes; the rest stream in on use.
  ...SKILL_ICON_SHEET_IMAGES,

  // Skills tab chrome (slot frames, deco frame, parchment panel, equip mark)
  '/assets/skills/ui/indigolay-slot-normal.png',
  '/assets/skills/ui/indigolay-slot-hover.png',
  '/assets/skills/ui/indigolay-slot-selected.png',
  '/assets/skills/ui/indigolay-skill-slot-deco.png',
  '/assets/skills/ui/indigolay-skill-panel-text-area.png',
  '/assets/skills/ui/indigolay-icon-equip.png',

  // Equip tab gear sockets
  '/assets/menu/equip/indigolay-gear-slot-normal.png',
  '/assets/menu/equip/indigolay-gear-slot-selected.png',
  '/assets/menu/equip/indigolay-gear-slot-small.png',
  '/assets/menu/equip/indigolay-gear-slot-small-selected.png',
  '/assets/menu/equip/indigolay-ornate-panel.png',
  '/assets/menu/equip/indigolay-filigree-divider.png',

  // Save/load slot scrolls (SaveSlotCard chrome)
  '/assets/menu/save-load/indigolay-scroll-normal.png',
  '/assets/menu/save-load/indigolay-scroll-dim.png',
  '/assets/menu/save-load/indigolay-slot-plaque.png',

  // Menu assets
  '/assets/menu/back-button-hover.png',
  '/assets/menu/back-button.png',
  '/assets/menu/plank-option-beta.png',
  '/assets/menu/plank-option.png',
  '/assets/menu/settings-icon-hover.png',
  '/assets/menu/settings-icon.png',
  '/assets/menu/start/settings-icon-hover.png',
  '/assets/menu/start/settings-icon.png',
  '/assets/menu/start/start.menu.png',
  '/assets/menu/stick.png',

  // Orbs
  '/assets/orbs/orb_blue.png',
  '/assets/orbs/orb_green.png',
  '/assets/orbs/orb_purple.png',
  '/assets/orbs/orb_red.png',
  '/assets/orbs/orb_yellow.png',

  // Sprites
  '/assets/sprite/party-memao-mage.png',
  '/assets/sprite/party-mage-stella-side-view.png',
  '/assets/sprite/party-warrior-stella-side-view.png',
  '/assets/sprite/party-rogue-stella-side-view.png',
  '/assets/sprite/party-healer-stella-side-view.png',

  // Map loading screen gears
  ...MAP_LOADING_COGS.map((cog) => cog.src),

  // Tabs
  '/assets/tabs/UI_tab_Off.png',
  '/assets/tabs/UI_tab_On.png',

  // Tilesets — every registered map's sheet, so a new map never needs a line here.
  ...new Set(ALL_MAPS.map((map) => map.tilesetImage)),

  // Title Signs
  '/assets/title-signs/ribbon-red-large.png',
  '/assets/title-signs/ribbon-red.png',
  '/assets/title-signs/ribbon-tan.png',

  // Transitions
  '/assets/transitions/circle.svg',

  // UI System
  '/assets/ui-system/golden_ui_big_pieces.png',
];

class AssetsService {
  private static instance: AssetsService;
  public isPreloading: boolean = false;
  public assetsLoaded: boolean = false;

  constructor() {
    if (!AssetsService.instance) {
      console.log('created new instance of AssetsService');
      this.isPreloading = false;
      this.assetsLoaded = false;
      AssetsService.instance = this;
    }
    return AssetsService.instance;
  }

  shouldPreload(): boolean {
    return !this.assetsLoaded && !this.isPreloading;
  }

  preloadImage = (src: string) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        if ('decode' in img) {
          img.decode().then(resolve).catch(resolve);
        } else {
          resolve(true);
        }
      };
      img.onerror = reject;
      img.src = src;
    });

  preloadEveryImage = async (srcs: string[]) => {
    if (!this.shouldPreload()) {
      console.log('assets service is already loaded');
      return;
    }
    this.isPreloading = true;
    await Promise.all(srcs.map(this.preloadImage))
      .then(() => {
        console.log('all assets loaded successfully');
        this.assetsLoaded = true;
      })
      .catch((error) => console.error('error loading image service ==> ', error))
      .finally(() => (this.isPreloading = false));
  };
}

export const assetsService = new AssetsService();
