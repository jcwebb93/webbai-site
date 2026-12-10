"""
WCAG 2.2 contrast checker for the Webb AI palette.

Run it after changing any colour in assets/css/styles.css:

    python tools/contrast-check.py

Exits non-zero if any pair drops below its required ratio.
"""

import sys


def luminance(hex_colour):
    h = hex_colour.lstrip('#')
    channels = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    linear = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def ratio(a, b):
    la, lb = luminance(a), luminance(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


# Keep in sync with the :root block in assets/css/styles.css
PALETTE = {
    'white':        '#FFFFFF',
    'surface':      '#F5F6F8',
    'hero':         '#F3F1FB',
    'border':       '#DFE2E8',
    'border-input': '#7C8494',
    'heading':      '#14161A',
    'text':         '#3D434D',
    'muted':        '#5E6572',
    'accent':       '#6D28D9',
    'accent-hover': '#5B21B6',
    'accent-soft':  '#EDE9FE',
}

# (foreground, background, minimum ratio, description)
# 4.5 = WCAG AA for normal text (SC 1.4.3)
# 3.0 = WCAG AA for UI components and focus indicators (SC 1.4.11, SC 2.4.11)
CHECKS = [
    ('heading',      'white',        4.5, 'Headings on page background'),
    ('heading',      'surface',      4.5, 'Headings on cards'),
    ('heading',      'hero',         4.5, 'Headings on hero band'),
    ('text',         'white',        4.5, 'Body text on page background'),
    ('text',         'surface',      4.5, 'Body text on cards'),
    ('text',         'hero',         4.5, 'Body text on hero band'),
    ('muted',        'white',        4.5, 'Small print on page background'),
    ('muted',        'surface',      4.5, 'Small print on cards'),
    ('accent',       'white',        4.5, 'Links on page background'),
    ('accent',       'surface',      4.5, 'Links on cards'),
    ('accent',       'hero',         4.5, 'Links on hero band'),
    ('accent-hover', 'white',        4.5, 'Link hover state'),
    ('white',        'accent',       4.5, 'Label on primary button'),
    ('white',        'accent-hover', 4.5, 'Label on hovered primary button'),
    ('accent-hover', 'accent-soft',  4.5, 'Badge and step-label text on violet chip'),
    ('accent',       'accent-soft',  4.5, 'Accent text on violet chip'),
    ('border-input', 'white',        3.0, 'Form input border (SC 1.4.11)'),
    ('border-input', 'surface',      3.0, 'Form input border on cards'),
    ('accent',       'white',        3.0, 'Focus ring on page background (SC 2.4.11)'),
    ('accent',       'surface',      3.0, 'Focus ring on cards'),
    ('accent',       'hero',         3.0, 'Focus ring on hero band'),
]


def main():
    print(f"{'':46} {'ratio':>7}  {'min':>4}  result")
    print('-' * 76)

    failures = 0
    for fg, bg, minimum, label in CHECKS:
        value = ratio(PALETTE[fg], PALETTE[bg])
        passed = value >= minimum
        if not passed:
            failures += 1
        aaa = ' AAA' if value >= 7 and minimum == 4.5 else ''
        print(f"{label:46} {value:7.2f}  {minimum:4.1f}  {'PASS' if passed else 'FAIL'}{aaa}")

    print('-' * 76)
    if failures:
        print(f'{failures} of {len(CHECKS)} checks FAILED')
        return 1
    print(f'All {len(CHECKS)} checks pass')
    return 0


if __name__ == '__main__':
    sys.exit(main())
