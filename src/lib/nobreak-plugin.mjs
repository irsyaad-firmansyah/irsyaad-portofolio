// Plugin Markdown (Sätteri): membungkus "on-premise" dan "oauth2-proxy" di isi
// studi kasus dan proyek dengan <span class="nb"> supaya tidak terpotong di
// tanda hubung, sama seperti komponen NoBreak.astro untuk teks di luar Markdown.
const pattern = /(on-premise|oauth2-proxy)/i;

export const noBreak = {
  name: 'no-break',
  text(node, ctx) {
    if (!pattern.test(node.value)) return;
    const parts = node.value.split(pattern).filter((part) => part !== '');
    ctx.replaceNode(
      node,
      parts.map((part) =>
        pattern.test(part)
          ? { type: 'element', tagName: 'span', properties: { className: ['nb'] }, children: [{ type: 'text', value: part }] }
          : { type: 'text', value: part },
      ),
    );
  },
};
