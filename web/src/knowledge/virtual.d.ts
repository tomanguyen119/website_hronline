declare module 'virtual:knowledge-index' {
  const list: { type: 'template' | 'law' | 'tool'; key: string; vi: string; en: string }[];
  export default list;
}
declare module 'virtual:knowledge-search' {
  const s: Record<'vi' | 'en', { type: 'template' | 'law' | 'tool'; key: string; title: string; summary: string; group?: string; popular?: boolean; number?: string }[]>;
  export default s;
}
