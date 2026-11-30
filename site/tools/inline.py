#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把 demo 打包成单文件：内联本地 CSS（递归展开 @import）与 sprite.svg 里用到的图标 symbol。
用于不加载外部文件的预览环境（Cowork 预览面板、邮件附件、单独发送）。
用法：python3 site/tools/inline.py demos/33-model-debugger/index.html [输出路径]
默认输出到同目录 standalone.html。字体 @import 会跳过（回落系统字体）。
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SPRITE = os.path.join(ROOT, 'design-system', 'icons', 'sprite.svg')

def read_css(path, seen):
    path = os.path.normpath(path)
    if path in seen or not os.path.exists(path):
        return ''
    seen.add(path)
    css = open(path, encoding='utf-8').read()
    def imp(m):
        ref = m.group(1).split('?')[0]
        if 'font' in ref:
            return ''
        return read_css(os.path.join(os.path.dirname(path), ref), seen)
    return re.sub(r'@import\s+(?:url\()?["\']([^"\']+)["\']\)?\s*;', imp, css)

def main():
    src = os.path.abspath(sys.argv[1])
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(src), 'standalone.html')
    html = open(src, encoding='utf-8').read()
    base = os.path.dirname(src)
    seen = set()

    def link(m):
        href = m.group(1).split('?')[0]
        if href.startswith('http'):
            return m.group(0)
        return '<style>/* inlined: %s */\n%s\n</style>' % (href, read_css(os.path.join(base, href), seen))
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>', link, html)

    # 本地脚本：内联相对路径的 <script src="...">（跳过 http(s) 与已有 inline）
    def script_src(m):
        src = m.group(1).split('?')[0]
        if src.startswith('http') or src.startswith('//'):
            return m.group(0)
        path = os.path.normpath(os.path.join(base, src))
        if not os.path.exists(path):
            return m.group(0)
        body = open(path, encoding='utf-8').read()
        return '<script>/* inlined: %s */\n%s\n</script>' % (src, body)
    html = re.sub(r'<script\s+src="([^"]+)"\s*>\s*</script>', script_src, html)

    # 图标：把 sprite 引用改成页内 #id，并只内联用到的 symbol
    sprite_rel = os.path.relpath(SPRITE, base).replace(os.sep, '/')
    ids = set(re.findall(re.escape(sprite_rel) + r'#([^"\'<\s]+)', html))
    # JS 里拼接的 '...sprite.svg#'+id 也要覆盖：内联全部带前缀 hm-/nu- 且在页面文本中出现过的 id
    sprite = open(SPRITE, encoding='utf-8').read()
    symbols = {m.group(1): m.group(0) for m in re.finditer(r'<symbol id="([^"]+)"[\s\S]*?</symbol>', sprite)}
    sprite_defs = '\n'.join(m.group(1) for m in re.finditer(r'<defs>([\s\S]*?)</defs>', sprite))
    ids |= {i for i in symbols if ("'" + i + "'") in html}
    html = html.replace(sprite_rel + '#', '#')
    defs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>\n%s\n%s\n</defs></svg>' % (sprite_defs, '\n'.join(symbols[i] for i in sorted(ids) if i in symbols))
    html = html.replace('<body>', '<body>\n' + defs, 1)

    open(out, 'w', encoding='utf-8').write(html)
    missing = sorted(i for i in ids if i not in symbols)
    print('→', os.path.relpath(out, ROOT), '%d KB' % (os.path.getsize(out) // 1024), '· icons', len(ids), '· missing', missing)

if __name__ == '__main__':
    main()
