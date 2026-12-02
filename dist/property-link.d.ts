/** Append a link without losing existing scalar or list values. */
export declare function appendPropertyLink(value: unknown, link: string, resolvesToTarget: (value: string) => boolean): string[];
/** Link path from a complete wiki or Markdown link, including links with aliases. */
export declare function propertyLinkPath(value: string): string | null;
//# sourceMappingURL=property-link.d.ts.map