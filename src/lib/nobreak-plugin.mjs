// Plugin Markdown (Sätteri): membungkus "on-premise" dan "oauth2-proxy" di isi
// studi kasus dan proyek dengan <span class="nb"> supaya tidak terpotong di
// tanda hubung. NoBreak.astro memakai pola yang sama untuk teks di luar Markdown,
// jadi kata baru cukup ditambahkan di sini.
export const noBreakPattern = /(on-premise|oauth2-proxy)/i;

export const noBreak = {
  name: 'no-break',
  text(node, ctx) {
    if (!noBreakPattern.test(node.value)) return;
    const parts = node.value.split(noBreakPattern).filter((part) => part !== '');
    ctx.replaceNode(
      node,
      parts.map((part) =>
        noBreakPattern.test(part)
          ? { type: 'element', tagName: 'span', properties: { className: ['nb'] }, children: [{ type: 'text', value: part }] }
          : { type: 'text', value: part },
      ),
    );
  },
};
