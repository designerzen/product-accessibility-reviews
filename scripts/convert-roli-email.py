"""Recreate the supplied email PDF using its existing extracted image assets.

Run from the repository root with Python and PyMuPDF installed.
"""

from pathlib import Path
import html
import re

import pymupdf


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'Unboxing ROLI Piano Experience _ Feedback.pdf'
ASSETS = ROOT / 'public/assets/roli/roli piano'
TITLE = 'Unboxing ROLI Piano Experience : Feedback'

# Checked against the rendered source PDF, in page and vertical reading order.
IMAGES = [
    ('quickstart.png', 'Purple ROLI quick-start card with small, low-contrast text and a QR code.'),
    ('tinytext.png', 'Open ROLI quick-start booklet with a QR code on the left and small printed instructions on the right.'),
    ('required-email.png', 'ROLI account setup asking: First up, what’s your email address? An email address field and Continue button are shown.'),
    ('required-dob.png', 'ROLI account setup asking: What is your date of birth? Day, month and year fields are shown above a Continue button.'),
    ('broken-links.png', 'Terms table of contents with links for Other Applicable Policies And Terms, Information About Us, Your ROLI Account Registration, ROLI Software License, ROLI Services License, and Platform License Restrictions.'),
    ('wild-user-agreement.png', 'Agreement excerpt: No personal data is shared by ROLI with third party services or collected as part of Piano AI features. Any prompts containing personal data may be ignored. ROLI may review your interactions with Piano AI.'),
    ('wild-remote-bricking.png', 'Section 9, Changes to These Terms: ROLI may update the terms, will notify users of material changes unless otherwise required by law, and continued use constitutes agreement. Users who do not agree must discontinue using Piano AI before the changes take effect.'),
    ('wild-regarding-content.png', 'Section D, Warning Regarding Content: Piano AI generates content based on prompts; it may produce offensive or objectionable content that does not represent ROLI’s views. Users agree that ROLI is not responsible for use of or action upon the generated content.'),
    ('wild-user-conditions.png', 'Agreement excerpt: You should not rely on outputs for any purpose, including informing professional advice or decisions related to medicine, finance, law, or pharmaceuticals. You alone are responsible for verification of outputs. Piano AI is not a substitute for professional instruction.'),
]


def normalise(text):
    # Reflow typeset lines, retaining actual hyphens in words such as no-latch.
    text = re.sub(r'(?<=\w)-\n(?=\w)', '-', text)
    return ' '.join(text.split())


def extract():
    items = []
    image_index = 0
    pdf = pymupdf.open(SOURCE)
    for page_index, page in enumerate(pdf):
        blocks = sorted(page.get_text('dict')['blocks'], key=lambda block: block['bbox'][1])
        first_paragraph = True
        for block in blocks:
            x0, y0, _, y1 = block['bbox']
            # Exclude browser print furniture and the Gmail interface/header.
            if y0 < 27 or y1 > 815 or (page_index == 0 and y0 < 160):
                continue
            if block['type'] == 1:
                name, alt = IMAGES[image_index]
                image_index += 1
                if not (ASSETS / name).is_file():
                    raise FileNotFoundError(ASSETS / name)
                items.append(('image', (name, alt, block['width'], block['height'])))
                continue
            text = normalise('\n'.join(''.join(span['text'] for span in line['spans']) for line in block['lines']))
            if not text:
                continue
            # Two source paragraphs continue across printed page boundaries.
            if page_index in (4, 5) and first_paragraph:
                assert items[-1][0] == 'text'
                items[-1] = ('text', items[-1][1] + ' ' + text)
            else:
                items.append(('text', text))
            first_paragraph = False
    assert image_index == len(IMAGES), f'Expected nine images, found {image_index}'
    # The publication ends at the email delimiter; omit the private follow-up.
    delimiter = items.index(('text', '---'))
    # Omit the greeting and personal arrival/presentation anecdote.
    assert items[0] == ('text', 'Hello!')
    assert items[1][0] == 'text' and items[1][1].startswith('Excited to announce that my ROLI keyboard arrived')
    return items[2:delimiter]


def body_html(items, asset_base):
    output = []
    headings = {
        'The Box :': 'the-box',
        'The Box media :': 'the-box-media',
        'The Piano (initial thoughts) :': 'the-piano-initial-thoughts',
    }
    for kind, value in items:
        if kind == 'image':
            name, alt, width, height = value
            url = asset_base + '/' + name
            display_width = 354 if name == 'quickstart.png' else 472
            output.append(
                f'<figure class="email-image" style="max-width: {display_width}px">'
                f'<a href="{url}" aria-label="View full-size image: {html.escape(alt, quote=True)}">'
                f'<img src="{url}" alt="{html.escape(alt, quote=True)}" width="{width}" height="{height}" loading="lazy" />'
                '</a></figure>'
            )
        elif value in headings:
            output.append(f'<h2 id="{headings[value]}">{html.escape(value)}</h2>')
        elif value == '---':
            output.append('<hr />')
        else:
            text = html.escape(value)
            text = text.replace('go to roli.com', 'go to <a href="http://roli.com/">roli.com</a>')
            output.append(f'<p>{text}</p>')
    return '\n\n'.join(output)


def main():
    items = extract()
    # Relative to /reviews/roli-piano/, preserving a hosting base such as GitHub Pages.
    site_body = body_html(items, '../../assets/roli/roli%20piano')
    frontmatter = '''---
title: "Unboxing ROLI Piano Experience : Feedback"
product: "ROLI Piano"
description: "Original email feedback on the ROLI Piano unboxing, setup, printed guides, registration, terms, and physical accessibility."
reviewedAt: 2025-11-27
category: "Unboxing and setup"
draft: false
---
'''
    review = ROOT / 'src/content/reviews/roli-piano.md'
    review.write_text(frontmatter + '\n' + site_body + '\n', encoding='utf-8')

    standalone_body = body_html(items, '../public/assets/roli/roli%20piano')
    standalone = f'''<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{TITLE}</title>
  <style>
    @font-face {{ font-family: 'Allo'; src: url('../public/fonts/allo/AlloVariable.woff2') format('woff2'); font-style: normal; font-weight: 100 900; font-display: swap; }}
    * {{ box-sizing: border-box; }}
    body {{ margin: 0; padding: 2rem 1rem; background: #fff; color: #202124; font: 1rem/1.6 'Allo', system-ui, sans-serif; font-optical-sizing: auto; }}
    main {{ max-width: 46rem; margin: auto; }}
    header {{ border-bottom: 1px solid #dadce0; padding-bottom: 1.5rem; margin-bottom: 1.5rem; }}
    h1 {{ font-size: 1.5rem; line-height: 1.35; margin: 0 0 1.25rem; }}
    h2 {{ font-size: 1.125rem; margin: 2rem 0 1rem; }}
    p {{ margin: 0 0 1.25rem; overflow-wrap: anywhere; }}
    a {{ color: #174ea6; text-underline-offset: .15em; }}
    a:focus-visible {{ outline: 3px solid #174ea6; outline-offset: 4px; }}
    figure {{ margin: 1.5rem 0; width: 100%; }}
    img {{ display: block; max-width: 100%; width: 100%; height: auto; }}
    hr {{ border: 0; border-top: 1px solid #dadce0; margin: 2rem 0; }}
    @media print {{ body {{ padding: 0; font-size: 11pt; }} a {{ color: inherit; }} figure {{ break-inside: avoid; }} h2 {{ break-after: avoid; }} }}
  </style>
</head>
<body>
<main>
  <header>
    <h1>{TITLE}</h1>
  </header>
  <article aria-label="Email message">
{standalone_body}
  </article>
</main>
</body>
</html>
'''
    target = ROOT / 'docs/roli-piano-email.html'
    target.parent.mkdir(exist_ok=True)
    target.write_text(standalone, encoding='utf-8')
    print(f'Created {target.relative_to(ROOT)} and {review.relative_to(ROOT)}')
    print(f'Preserved {sum(kind == "text" for kind, _ in items)} text blocks and {len(IMAGES)} positioned images.')


if __name__ == '__main__':
    main()
