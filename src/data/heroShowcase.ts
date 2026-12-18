export interface HeroShowcaseConfig {
  /**
   * Optional 16:9 hero footage path (e.g. '/media/hero-reel.mp4' or '.webm').
   * When set, plays behind the live motion layers on the Home Hero Playhead Stage.
   * Leave null to show the built-in studio motion canvas.
   */
  heroVideoSrc: string | null;
  /** Optional poster image shown while heroVideoSrc loads. */
  heroVideoPoster: string | null;
}

export const HERO_SHOWCASE_CONFIG: HeroShowcaseConfig = {
  heroVideoSrc: null,
  heroVideoPoster: null,
};

/** Six curated presets highlighted on Home before visitors browse the full preset library. */
export const CURATED_HOME_PRESET_IDS: readonly string[] = [
  'mp-01', // Hormozi Pop Highlight
  'mp-25', // Vox Paper Cutout 12fps
  'mp-53', // Map Pin & Route Draw
  'mp-57', // Newspaper Marker Highlight
  'mp-15', // 3D Rotating Phrase Flip
  'mp-48', // Staggered Bar Race
];
