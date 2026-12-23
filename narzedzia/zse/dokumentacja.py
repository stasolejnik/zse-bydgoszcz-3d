"""Wykaz sal z warstwą i źródłami oraz spis źródeł: docs/SALE.md i docs/ZRODLA.md.  Użycie: python -m zse.dokumentacja ŚCIEŻKA_DO_PAKIETU"""
import json, re, sys
from .rdzen import sciezka

CZESCI = {'A': 'Budynek A (główny)', 'B': 'Budynek B (warsztaty)', 'C': 'Budynek C (TELE i łącznik)', 'D': 'Budynek D (orkiestra i dawna sala gimnastyczna)', 'E': 'Budynek E (internat)', 'F': 'Budynek F (łącznik i stołówka internatu)', 'G': 'Budynek G (hala sportowa)'}
WARSTWY = {'pomiar': 'zmierzone', 'zdjecia': 'ze zdjęć', 'umowne': '**umowne**'}

def zrodlo(z, pano):
    m = re.match(r'pano:(\d+)', z)
    if m and int(m[1]) in pano: return f"[panorama {m[1]}]({pano[int(m[1])]['url']})"
    m = re.match(r'film:(\d+)-(\d+)s', z)
    if m: return f'film {m[1]}–{m[2]} s'
    return z

def dokumentacja(pakiet):
    sale = json.load(open(sciezka('model', 'sale.json'), encoding='utf-8')); idx = json.load(open(pakiet+'/03_panoramy/indeks.json', encoding='utf-8')); pano = {q['nr']: q for q in idx['sceny']}
    o = ['# Wykaz sal', '', 'Plik tworzy `python -m zse.dokumentacja`. „Ze zdjęć” znaczy: wygląd odtworzony ze wskazanych źródeł. „Umowne” znaczy: położenie ścian, drzwi i mebli jest założeniem, bo tego miejsca nie widać na żadnym zdjęciu.', '']
    for c, n in CZESCI.items():
        s = [q for q in sale if q['grupa'][0] == c]
        if not s: continue
        o += [f'## {n}', '', '| sala | kondygnacja | podstawa | źródła |', '|---|---|---|---|']+[f"| {q['nazwa']} | {q['grupa']} | {WARSTWY[q['warstwa']]} | {', '.join(zrodlo(z, pano) for z in q['zrodla']) or 'brak'} |" for q in s]+['']
    open(sciezka('docs', 'SALE.md'), 'w', encoding='utf-8').write('\n'.join(o))
    o = [l.rstrip() for l in open(sciezka('docs', 'ZRODLA.md'), encoding='utf-8').read().split('<!-- panoramy -->')[0].rstrip().split('\n')]
    o += ['', '<!-- panoramy -->', '', '| nr | miejsce |', '|---|---|']+[f"| {q['nr']:02d} | [{q['nazwa']}]({q['url']}) |" for q in idx['sceny']]
    open(sciezka('docs', 'ZRODLA.md'), 'w', encoding='utf-8').write('\n'.join(o)+'\n'); print(len(sale), 'sal,', len(pano), 'panoram')

if __name__ == '__main__': dokumentacja(sys.argv[1])
