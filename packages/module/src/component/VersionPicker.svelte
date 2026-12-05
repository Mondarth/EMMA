<script lang="ts">
  import type { Snippet } from 'svelte';

  import type { VersionOption } from '@module/adapters/versions';
  import { format, localize } from '@module/lib/i18n';

  import VersionBadge from './VersionBadge.svelte';

  interface Props {
    /** The title of the package whose version is chosen. */
    title: string;
    /** The version chosen, with its badge. */
    chosen: VersionOption;
    /**
     * Every version of the package, newest first, the chosen one among them; read each time the list opens, as judging
     * them takes time. The list leaves out the chosen version, which the button already shows.
     */
    versions: () => readonly VersionOption[];
    /** Called with the version the user chooses. */
    onChoose: (version: string) => void;
    /** Whether Tab stops on the button; the split view's lists handle the keyboard themselves. */
    focusable?: boolean;
    /** What the button shows, making it an ordinary button; the chosen version's badge, by default. */
    children?: Snippet;
  }

  const { title, chosen, versions, onChoose, focusable = true, children }: Props = $props();

  const uid = $props.id();

  let button: HTMLButtonElement | undefined = $state();
  let popup: HTMLDivElement | undefined = $state();
  let listbox: HTMLUListElement | undefined = $state();

  let expanded = $state(false);
  let options: readonly VersionOption[] = $state.raw([]);
  let active = $state(0);

  const label = $derived(format('MONDARTH-EMMA.Versions.Choose', { module: title, version: chosen.version }));

  /**
   * The DOM ID of an option.
   * @param index - The option's position
   * @returns A document-unique ID
   */
  function optionId(index: number): string {
    return `${uid}-option-${String(index)}`;
  }

  /**
   * Open the list below the button, on its newest version.
   * @param anchor - The button
   */
  function show(anchor: HTMLElement): void {
    options = versions().filter(({ version }) => version !== chosen.version);
    active = 0;
    place(anchor);
    popup?.showPopover();
    listbox?.focus();
  }

  /**
   * Place the list under the button. It is in the top layer, so the module list's scrolling cannot clip it, and placed by
   * hand, as CSS anchor positioning is not in every browser Foundry supports.
   * @param anchor - The button
   */
  function place(anchor: HTMLElement): void {
    const { left, bottom } = anchor.getBoundingClientRect();
    popup?.style.setProperty('left', `${String(left)}px`);
    popup?.style.setProperty('top', `${String(bottom + 2)}px`);
  }

  /**
   * Keep the open list with its button as anything around it scrolls, closing it once the button scrolls out of view.
   * The list's own scrolling is left alone.
   * @param event - The scroll
   * @param anchor - The button
   */
  function follow(event: Event, anchor: HTMLElement): void {
    const scrolled = event.target;
    if (scrolled instanceof Node && popup?.contains(scrolled) === true) return;
    if (scrolled instanceof Element && scrolled.contains(anchor)) {
      const view = scrolled.getBoundingClientRect();
      const { top, bottom } = anchor.getBoundingClientRect();
      if (bottom <= view.top || top >= view.bottom) {
        hide(false);
        return;
      }
    }
    place(anchor);
  }

  // Only while the list is open; scrolls do not bubble, so they are caught on the way down.
  $effect(() => {
    const anchor = button;
    if (!expanded || anchor === undefined) return;
    const onScroll = (event: Event) => {
      follow(event, anchor);
    };
    const onResize = () => {
      place(anchor);
    };
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onResize);
    };
  });

  /**
   * Close the list.
   * @param refocus - Whether to put the keyboard back on the button
   */
  function hide(refocus: boolean): void {
    popup?.hidePopover();
    if (refocus && focusable) button?.focus();
  }

  /**
   * Choose a version and close the list.
   * @param index - The option's position
   */
  function choose(index: number): void {
    const option = options[index];
    // A version with no manifest of its own stays in the list, its badge's tooltip saying why it cannot be chosen.
    if (option?.missingManifest === true) return;
    hide(true);
    if (option !== undefined) onChoose(option.version);
  }

  /**
   * Move through the list, or choose or close it, from the keyboard.
   * @param event - The key press
   */
  function onKeydown(event: KeyboardEvent): void {
    // Kept from the module lists, whose own keys would otherwise act on the row behind the list.
    event.stopPropagation();
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };
    const move = moves[event.key];
    if (move !== undefined) {
      event.preventDefault();
      active = move;
      document.getElementById(optionId(move))?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(active);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      hide(true);
    } else if (event.key === 'Tab') {
      hide(false);
    }
  }
</script>

<button
  bind:this={button}
  type="button"
  class={['emma-version-picker', { bare: children === undefined }]}
  aria-label={label}
  aria-haspopup="listbox"
  aria-expanded={expanded}
  aria-controls={`${uid}-list`}
  tabindex={focusable ? undefined : -1}
  onclick={event => {
    // Opening the list must not also select or toggle the module it belongs to.
    event.stopPropagation();
    if (expanded) hide(true);
    else show(event.currentTarget);
  }}>
  {#if children === undefined}
    <VersionBadge version={chosen.version} badge={chosen.badge} unlisted={chosen.unlisted === true} />
  {:else}
    {@render children()}
  {/if}
  <i class="fa-solid fa-caret-down" aria-hidden="true"></i>
</button>

<!-- Clicks and keys in the list stay in it, as the list's own handlers stop keys: in the DOM it sits inside the module's row. -->
<div
  bind:this={popup}
  class="emma-version-popup"
  popover="auto"
  role="presentation"
  onclick={event => {
    event.stopPropagation();
  }}
  ontoggle={(event: ToggleEvent) => {
    expanded = event.newState === 'open';
  }}>
  <ul
    bind:this={listbox}
    id={`${uid}-list`}
    role="listbox"
    tabindex="-1"
    aria-label={format('MONDARTH-EMMA.Versions.List', { module: title })}
    aria-activedescendant={expanded ? optionId(active) : undefined}
    onkeydown={onKeydown}>
    {#each options as option, index (option.version)}
      <li
        id={optionId(index)}
        role="option"
        aria-selected={index === active}
        aria-disabled={option.missingManifest === true}
        class={{ active: index === active, locked: option.missingManifest === true }}
        onclick={() => {
          choose(index);
        }}
        onkeydown={onKeydown}
        onpointermove={() => {
          active = index;
        }}>
        <VersionBadge version={option.version} badge={option.badge} unlisted={option.unlisted === true} />
        {#if option.missingManifest === true}
          <i
            class="fa-solid fa-lock emma-version-lock"
            data-tooltip={localize('MONDARTH-EMMA.Versions.NoManifest')}
            aria-label={localize('MONDARTH-EMMA.Versions.NoManifest')}></i>
        {/if}
      </li>
    {/each}
  </ul>
</div>

<style>
  .emma-version-picker {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 0.25rem;
    width: auto;
    cursor: pointer;
  }

  /* Only the badge shows, as in the module lists. */
  .emma-version-picker.bare {
    height: auto;
    min-height: 0;
    padding: 0;
    border: none;
    background: none;
    color: inherit;
  }

  .emma-version-picker.bare:focus-visible {
    outline: 1px solid var(--color-border-highlight);
    outline-offset: 1px;
  }

  .emma-version-popup {
    position: fixed;
    inset: auto;
    max-height: 16rem;
    margin: 0;
    padding: 0.25rem;
    overflow-y: auto;
    border: 1px solid var(--color-border);
    border-radius: 4px;
    background: var(--color-cool-5, var(--background));
    box-shadow: 0 0 8px var(--color-shadow-dark, rgb(0 0 0 / 50%));
  }

  .emma-version-popup ul {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
    outline: none;
  }

  .emma-version-popup li {
    display: flex;
    padding: 2px 0.25rem;
    border-radius: 2px;
    cursor: pointer;
  }

  .emma-version-popup li.active {
    background: var(--color-hover-bg, rgb(255 255 255 / 10%));
  }

  .emma-version-popup li.locked {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .emma-version-lock {
    align-self: center;
    margin-left: 0.25rem;
  }
</style>
