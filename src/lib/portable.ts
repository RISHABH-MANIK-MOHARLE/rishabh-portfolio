/** Minimal local PortableText block types (avoids an extra dependency). */
export interface PortableTextSpan {
  _type: string;
  _key: string;
  text?: string;
  marks?: string[];
}

export interface PortableTextBlock {
  _type: string;
  _key: string;
  style?: string;
  markDefs?: unknown[];
  children?: PortableTextSpan[];
  level?: number;
  listItem?: string;
}
