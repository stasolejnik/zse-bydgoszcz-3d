"""Wykaz sal z warstwą i źródłami oraz spis źródeł: docs/SALE.md i docs/ZRODLA.md.  Użycie: python -m zse.dokumentacja ŚCIEŻKA_DO_PAKIETU"""
import json, re, sys
from .rdzen import sciezka

CZESCI = {'A': 'Budynek A (główny)', 'B': 'Budynek B (warsztaty)', 'C': 'Budynek C (TELE i łącznik)', 'D': 'Budynek D (orkiestra i dawna sala gimnastyczna)', 'E': 'Budynek E (internat)', 'F': 'Budynek F (łącznik i stołówka internatu)', 'G': 'Budynek G (hala sportowa)'}
WARSTWY = {'pomiar': 'zmierzone', 'zdjecia': 'ze zdjęć', 'umowne': '**umowne**'}

def ogloszenia():
    """ogłoszenia ze strony szkoły użyte jako źródło: {id: {data, tytul, url, co}}"""
    return {str(q['id']): q for q in json.load(open(sciezka('dane', 'zrodla', 'ogloszenia.json'), encoding='utf-8'))['ogloszenia']}

def zrodlo(z, pano, ogl={}):
    m = re.match(r'pano:(\d+)', z)
    if m and int(m[1]) in pano: return f"[panorama {m[1]}]({pano[int(m[1])]['url']})"
    m = re.match(r'www:(\d+)', z)
    if m and m[1] in ogl: return f"[ogłoszenie {'z '+ogl[m[1]]['data'] if ogl[m[1]]['data'] else 'bez daty'}]({ogl[m[1]]['url']})"
    m = re.match(r'film:(\d+)-(\d+)s', z)
    if m: return f'film {m[1]}–{m[2]} s'
    return z

def dokumentacja(pakiet):
    sale = json.load(open(sciezka('model', 'sale.json'), encoding='utf-8')); idx = json.load(open(pakiet+'/03_panoramy/indeks.json', encoding='utf-8')); pano = {q['nr']: q for q in idx['sceny']}; ogl = ogloszenia()
    o = ['# Wykaz sal', '', 'Plik tworzy `python -m zse.dokumentacja`. „Ze zdjęć” znaczy: wygląd odtworzony ze wskazanych źródeł. „Umowne” znaczy: położenie ścian, drzwi i mebli jest założeniem, bo tego miejsca nie widać na żadnym zdjęciu. Uwaga: duża część z sześciu sal – świetlica (5), 110, 213, 306, 309 i 311 – jest w modelu w złym miejscu (patrz [przybliżenia](PRZYBLIZENIA.md)).', '']
    for c, n in CZESCI.items():
        s = [q for q in sale if q['grupa'][0] == c]
        if not s: continue
        o += [f'## {n}', '', '| sala | kondygnacja | podstawa | źródła |', '|---|---|---|---|']+[f"| {q['nazwa']} | {q['grupa']} | {WARSTWY[q['warstwa']]} | {', '.join(zrodlo(z, pano, ogl) for z in q['zrodla']) or 'brak'} |" for q in s]+['']
    open(sciezka('docs', 'SALE.md'), 'w', encoding='utf-8').write('\n'.join(o))
    o = [l.rstrip() for l in open(sciezka('docs', 'ZRODLA.md'), encoding='utf-8').read().split('<!-- ogłoszenia -->')[0].rstrip().split('\n')]
    o += ['', '<!-- ogłoszenia -->', '', '| data | ogłoszenie | co z niego odczytano |', '|---|---|---|']+[f"| {q['data'] or 'bez daty'} | [{q['tytul']}]({q['url']}) | {q['co']} |" for q in sorted(ogl.values(), key=lambda q: q['data'] or '', reverse=True)]
    o += ['', '## Panoramy', '', 'Wirtualny spacer ZSE, 2021. Logo u dołu panoram to nakładka spaceru, nie element budynku. Osób widocznych na zdjęciach nie przeniesiono.', '', '| nr | miejsce |', '|---|---|']+[f"| {q['nr']:02d} | [{q['nazwa']}]({q['url']}) |" for q in idx['sceny']]
    open(sciezka('docs', 'ZRODLA.md'), 'w', encoding='utf-8').write('\n'.join(o)+'\n'); print(len(sale), 'sal,', len(pano), 'panoram')

if __name__ == '__main__': dokumentacja(sys.argv[1])
