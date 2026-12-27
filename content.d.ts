export interface AkiraBlogCollectionOptions {
  /** Directory containing Markdown/MDX blog posts (default: './src/content/blog') */
  base?: string;
  /** Glob pattern for matching post files (default: '**\/*.{md,mdx}') */
  pattern?: string;
}

export declare function createAkiraBlogCollection(
  options?: AkiraBlogCollectionOptions
): any;

export declare const akiraBlogCollection: ReturnType<
  typeof createAkiraBlogCollection
>;

export declare const collections: {
  blog: typeof akiraBlogCollection;
};
