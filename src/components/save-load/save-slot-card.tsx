import { cva, type VariantProps } from 'class-variance-authority';
import { CHARACTER_COLORS, CHARACTER_ICONS } from '~/constants/party';
import { RESOURCE_DISPLAY_ORDER, RESOURCE_ICON_NAMES, RESOURCE_LABELS } from '~/constants/resources';
import { isConfirmKey } from '~/constants/keyboard';
import { SAVE_SLOT_LABELS, type SaveSlotId } from '~/constants/storage-keys';
import { SAVE_SLOT_TOOLTIP_DELAY_MS } from '~/constants/ui';
import { deriveSaveSummary, formatPlaytime, type SaveSummary } from '~/lib/save-game';
import { cn } from '~/lib/utils';
import type { SaveGame } from '~/types/save-game';
import { ToffecBeigeCornersWrapper } from '~/components/cursor/toffec-beige-corners-wrapper';
import { ResourceStatItem } from '~/components/ui-custom/resource-stat-item';
import { Tooltip, TooltipContent, TooltipTrigger } from '~/components/ui-custom/tooltip';

const timestampFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'short', timeStyle: 'short' });

/** What sits in the plaque's gold-rimmed circle: a bookmark for the player's
    slots, the game's own mark for the autosave. */
const PLAQUE_CIRCLE_ICONS = {
  manual: '/assets/icons/indigolay/Icon_bookmark-fill.png',
  autosave: '/assets/icons/indigolay/icon-autosave.png',
} as const;

const saveSlotCardVariants = cva('save-slot-card', {
  variants: {
    variant: {
      /** Its own parchment scroll, for dark menus. */
      scroll: '',
      /** Ink straight on a book page: no scroll, resources or delete button. */
      book: 'save-slot-card--book',
    },
  },
  defaultVariants: {
    variant: 'scroll',
  },
});

export type SaveSlotCardVariant = NonNullable<VariantProps<typeof saveSlotCardVariants>['variant']>;

interface SaveSlotCardProps {
  variant?: SaveSlotCardVariant;
  className?: string;
  slotId: SaveSlotId;
  /** The slot's contents, or null when empty. */
  save: SaveGame | null;
  /** Save mode overwrites; load mode restores. Changes the empty-slot wording only. */
  mode: 'save' | 'load';
  selected: boolean;
  onActivate: () => void;
  /** Omitted for slots that can't be cleared (autosave, empty slots). */
  onDelete?: () => void;
  disabled?: boolean;
}

/** The brown label pinned to a slot: its icon and name. */
function SaveSlotPlaque({ slotId }: { slotId: SaveSlotId }) {
  return (
    <span className="save-slot-card__plaque pixel-font">
      <img
        src={PLAQUE_CIRCLE_ICONS[slotId === 'autosave' ? 'autosave' : 'manual']}
        alt=""
        className="save-slot-card__plaque-icon"
      />
      {SAVE_SLOT_LABELS[slotId]}
    </span>
  );
}

function SaveSlotParty({ party }: { party: SaveSummary['party'] }) {
  return (
    <div className="save-slot-card__party">
      {party.map((member) => {
        const Icon = CHARACTER_ICONS[member.class];
        return (
          <span key={member.id} className="save-slot-card__member" title={member.name}>
            <Icon className={cn('save-slot-card__member-icon', CHARACTER_COLORS[member.class].icon)} />
            <span className="save-slot-card__member-level pixel-font">Lv{member.level}</span>
          </span>
        );
      })}
    </div>
  );
}

/** When the slot was written, and how long that run had been played. */
function SaveSlotTimes({ summary }: { summary: SaveSummary }) {
  return (
    <div className="save-slot-card__details">
      <span className="save-slot-card__timestamp pixel-font">
        <img src="/assets/icons/indigolay/Icon_clock-fill.png" alt="" className="save-slot-card__detail-icon" />
        {timestampFormatter.format(summary.savedAt)}
      </span>
      <span className="save-slot-card__playtime pixel-font">
        <img src="/assets/icons/indigolay/Icon_history.png" alt="" className="save-slot-card__detail-icon" />
        {formatPlaytime(summary.playtimeMs)}
      </span>
    </div>
  );
}

/**
 * One row in the save/load list: a party-and-progress summary of what's in the slot,
 * or an empty placeholder. Selection uses the app-standard corner brackets so keyboard
 * and pointer highlighting look identical to every other menu.
 */
export function SaveSlotCard({
  variant = 'scroll',
  className,
  slotId,
  save,
  mode,
  selected,
  onActivate,
  onDelete,
  disabled,
}: SaveSlotCardProps) {
  const summary = save ? deriveSaveSummary(save) : null;
  const isBook = variant === 'book';

  return (
    <ToffecBeigeCornersWrapper className={cn('save-slot-card-wrapper', className)} forceDisplay={selected}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        className={cn(
          saveSlotCardVariants({ variant }),
          !summary && 'save-slot-card--empty',
          slotId === 'autosave' && 'save-slot-card--autosave',
          selected && 'save-slot-card--selected',
          disabled && 'save-slot-card--disabled',
        )}
        onClick={disabled ? undefined : onActivate}
        onKeyDown={(event) => {
          if (disabled || (event.key !== 'Enter' && event.key !== ' ')) return;
          event.preventDefault();
          onActivate();
        }}
      >
        <SaveSlotPlaque slotId={slotId} />

        <div className="save-slot-card__content">
          <div className="save-slot-card__main">
            {summary ? (
              <>
                <SaveSlotParty party={summary.party} />

                <div className="save-slot-card__meta pixel-font">
                  {!isBook && (
                    <div className="save-slot-card__resources">
                      {RESOURCE_DISPLAY_ORDER.map((resource) => (
                        <ResourceStatItem
                          key={resource}
                          variant="compact"
                          resource={resource}
                          label={RESOURCE_LABELS[resource]}
                          value={summary.resources[resource]}
                          iconName={RESOURCE_ICON_NAMES[resource]}
                          className={cn(summary.resources[resource] === 0 && 'save-slot-card__stat--empty')}
                        />
                      ))}
                    </div>
                  )}
                  <span className="save-slot-card__location">{summary.mapName}</span>
                </div>
              </>
            ) : (
              <div className="save-slot-card__empty-text pixel-font">
                {mode === 'save' ? (
                  <>
                    <img src="/assets/icons/indigolay/Icon_plus.png" alt="" className="save-slot-card__empty-icon" />
                    Empty — Save here
                  </>
                ) : (
                  '— Empty —'
                )}
              </div>
            )}
          </div>

          {summary && (
            <div className="save-slot-card__side">
              <SaveSlotTimes summary={summary} />
              {onDelete && !isBook && (
                <Tooltip delayDuration={SAVE_SLOT_TOOLTIP_DELAY_MS}>
                  <TooltipTrigger>
                    <button
                      type="button"
                      className="save-slot-card__delete"
                      aria-label={`Delete ${SAVE_SLOT_LABELS[slotId]}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        onDelete();
                      }}
                      // Enter and Space press this button; the card around it would load the slot instead.
                      onKeyDown={(event) => {
                        if (!isConfirmKey(event.key)) return;
                        event.stopPropagation();
                        if (event.repeat) event.preventDefault();
                      }}
                    >
                      <img
                        src="/assets/icons/indigolay/Icon_trash.png"
                        alt=""
                        className="save-slot-card__delete-icon"
                      />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="left" sideOffset={6}>
                    Delete this save
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
          )}
        </div>
      </div>
    </ToffecBeigeCornersWrapper>
  );
}
