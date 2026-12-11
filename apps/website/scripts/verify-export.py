"""Validate the deployable HTML contract, including no-JavaScript navigation."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import json

root = Path(__file__).resolve().parents[1] / 'out'
class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(); self.links=[]; self.ids=set(); self.images=[]; self.h1=0; self.forms=0; self.schemas=[]; self.schema=False; self.text=[]; self.hidden_text=False; self.elements=[]
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        data=dict(attrs)
        self.elements.append((tag,data))
        if tag in ('script','style'): self.hidden_text=True
        if data.get('id'): self.ids.add(data['id'])
        if tag=='a': self.links.append(data.get('href',''))
        if tag=='img': self.images.append(data)
        if tag=='h1': self.h1+=1
        if tag=='form': self.forms+=1
        if tag=='script' and data.get('type')=='application/ld+json': self.schema=True
    def handle_endtag(self,tag):
        if tag=='script':self.schema=False
        if tag in ('script','style'): self.hidden_text=False
    def handle_data(self,data):
        if self.schema:self.schemas.append(json.loads(data))
        if not self.hidden_text:self.text.append(data)

home_html=(root/'index.html').read_text()
home=Page(home_html)
assert any(tag=='button' and data.get('class')=='motion-toggle' and data.get('type')=='button' for tag,data in home.elements), 'Accessible motion toggle missing'
assert sum(data.get('class')=='wordmark-sheen' and data.get('aria-hidden')=='true' for tag,data in home.elements)==2, 'Both wordmarks need decorative sheen'
assert sum('data-work-scene' in data for tag,data in home.elements)==6, 'All six work artwork containers are preserved'
assert any(data.get('class')=='ambient-light' and data.get('aria-hidden')=='true' for tag,data in home.elements), 'Ambient layer must be decorative'
media=Page((root/'ai-media/index.html').read_text())
expected={'https://secretsbyb.com','https://softrshop.com','https://utroligsalven.no/','https://www.norskuniform.no','https://www.indigoslo.no/','https://my1ofnorway.no/','https://www.medikomp.no/'}
assert expected.issubset(home.links), 'Missing store destinations in rendered HTML'
for page in (home,media):
    visible_text=' '.join(page.text)
    assert not any(char in visible_text for char in '↗↑↓←→'), 'Remove decorative arrow glyphs'
    assert 'https://northernautoglasslondon.ca/' in page.links, 'SEO/GEO project missing'
    logos=[image for image in page.images if image.get('src','').startswith('/logos/')]
    assert len(logos)==8 and len({image['src'] for image in logos})==8, 'Eight distinct AI platform marks required'
    assert 'Shopify certified' not in visible_text, 'Unverified credential must not be published'
    assert page.h1==1, 'Exactly one main heading per page'
    assert not page.forms, 'Do not ship a nonfunctional enquiry form'
    assert 'https://cal.com/fathom-0k6zpk/30min' in page.links, 'Preserve working booking destination'
    assert 'mailto:fathom040@gmail.com' in page.links, 'Studio email missing'
    assert not any('calendly.com' in link for link in page.links), 'Booking must use Cal.com'
    for link in page.links:
        assert link and link!='#', 'Empty navigation target'
        parsed=urlparse(link)
        if parsed.scheme=='mailto':assert link=='mailto:fathom040@gmail.com', f'Unexpected email: {link}'
        elif parsed.scheme:assert parsed.scheme=='https', 'Unexpected external protocol'
        else:
            target=home if parsed.path in ('','/') else media if parsed.path=='/ai-media/' else None
            assert target is not None, f'Unknown internal route: {link}'
            if parsed.fragment:assert parsed.fragment in target.ids, f'Broken anchor: {link}'
    for image in page.images:
        assert 'alt' in image and image.get('width') and image.get('height'), 'Image missing alternative text or dimensions'
        assert image['alt'], 'Editorial images need descriptive alternative text'
        assert (root/image['src'].lstrip('/')).is_file(), f'Missing image: {image["src"]}'
assert 'Fathom is a very creative AI studio in Bangalore.' in ' '.join(' '.join(home.text).split()), 'Conversational hero missing'
assert 'We help brands grow revenue by designing better Shopify stores, making them easier to buy from, and helping shoppers find them through AI search.' in ' '.join(' '.join(home.text).split()), 'Requested hero description missing'
assert not any(text in ' '.join(home.text) for text in ['Fra gjesteboken', 'Er kjempe fornøyd', 'Roald', 'Søk i gjesteboken']), 'Removed guestbook excerpt returned'
expected_logos={'chatgpt-color', 'claude-color', 'gemini-color', 'perplexity-color', 'copilot-color', 'metaai-color', 'grok', 'deepseek-color'}
for page in (home,media):
    assert {Path(i['src']).stem for i in page.images if i['src'].startswith('/logos/')} == expected_logos, 'Use original-colour platform variants'
hero=next(i for i in home.images if 'hero-store-terminal-v2-' in i['src'])
assert hero.get('fetchpriority')=='high' and hero.get('loading')=='eager', 'Prioritize the homepage hero artwork'
assert all(i.get('loading')=='lazy' for i in home.images if i is not hero), 'Lazy-load remaining imagery'
assert home.schemas[0]['address']['addressLocality']=='Bangalore'
artworks=json.loads((root.parent/'lib/artwork-dimensions.json').read_text())
assert len(artworks)==14, 'Deliver the 13 sculptural artworks plus the UGC marketing study'
for name in artworks:
    assert any(f'studio-{name}-' in i['src'] for i in home.images), f'Artwork not integrated: {name}'
assert not any('monet-' in i['src'] for page in (home,media) for i in page.images), 'Do not restore rejected imagery'
assert any('studio-geo-discovery-' in i['src'] for i in media.images), 'Apply the art direction to the secondary page'
for name in ['secrets-by-b','softr','hero-store-terminal-v2'] + [f'studio-{name}' for name in artworks]:
    for size in (480,960,1600):assert (root/f'images/{name}-{size}.webp').is_file()

def luminance(hex_value):
    values=[int(hex_value[i:i+2],16)/255 for i in (0,2,4)]
    values=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in values]
    return sum(v*w for v,w in zip(values,(.2126,.7152,.0722)))
for foreground,background in [('60635d','f7f5f0'),('60634c','f7f5f0'),('60635d','eceee5'),('f7f5f0','354535'),('1b1c19','f7f5f0')]:
    a,b=sorted([luminance(foreground),luminance(background)])
    ratio=(b+.05)/(a+.05)
    assert ratio>=4.5, f'Contrast fails: {ratio}'
    print(f'Contrast #{foreground}/#{background}: {ratio:.2f}:1')
home_text=' '.join(' '.join(home.text).split())
for anchor in ('marketing','ugc','meta-ads','google-ads','geo','seo','generative-search','paid-media'):
    assert anchor in home.ids, f'Missing section anchor: {anchor}'
for phrase in ('UGC content','Meta Ads','Google Ads','SEO & GEO','Technical audit'):
    assert phrase in home_text, f'Missing marketing/search copy: {phrase}'
assert '/#marketing' in home.links and '/#geo' in home.links, 'Navigation must reach Marketing and SEO & GEO'
for claim in ('guaranteed ROAS','guaranteed rankings','Meta Partner','Google Partner','Premier Partner'):
    assert claim.lower() not in home_text.lower(), f'Unverified claim published: {claim}'
print('PASS: approved homepage hero, 14 integrated artworks, 7 stores, Cal.com booking and studio email on both pages, internal anchors, semantics, image loading/assets, organization metadata, AI logos, SEO/GEO reference, marketing and SEO offers, arrow-free content, and text contrast.')
