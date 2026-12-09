import type { BadgeSize, BadgeStyle, FetchWallOptions, Layout, Wall } from "../dist/index.js";

/** Props of BadgeWall. */
export interface BadgeWallProps {
  /** The wall from fetchWall. null or undefined renders nothing. */
  wall: Wall | null | undefined;
  /** `marquee` (the default), `focus` or `row`. */
  layout?: Layout | undefined;
  /** `color` (the default) or `grayscale`. */
  style?: BadgeStyle | undefined;
  /** `sm`, `md` (the default) or `lg`. */
  size?: BadgeSize | undefined;
  /** Extra classes for the wall's root element. */
  class?: string | undefined;
  /** CSP nonce for the one `<style>` element. */
  nonce?: string | undefined;
}

/** Props of SubmitGenieBadges: the options of fetchWall and of BadgeWall. */
export interface SubmitGenieBadgesProps extends FetchWallOptions {
  /** `marquee` (the default), `focus` or `row`. */
  layout?: Layout | undefined;
  /** `color` (the default) or `grayscale`. */
  style?: BadgeStyle | undefined;
  /** `sm`, `md` (the default) or `lg`. */
  size?: BadgeSize | undefined;
  /** Extra classes for the wall's root element. */
  class?: string | undefined;
  /** CSP nonce for the one `<style>` element. */
  nonce?: string | undefined;
}

/**
 * Renders a wall: the badges in one scrolling strip (or a still row), with
 * one `<style>` element and no script. Renders nothing for a null, empty or
 * malformed wall.
 */
export declare function BadgeWall(props: BadgeWallProps): any;

/**
 * Fetches your project's wall on the server and renders it. Renders nothing
 * when there is no wall to show. Pages that Astro prerenders change only
 * when you rebuild.
 */
export declare function SubmitGenieBadges(props: SubmitGenieBadgesProps): any;
