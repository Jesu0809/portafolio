import json
from playwright.sync_api import sync_playwright
g=json.load(open('/o/guion.json'))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':720,'height':1280},device_scale_factor=1.5)
    for i in range(len(g)):
        pg.goto(f'file:///o/pantalla-lista.html?k={i}');pg.screenshot(path=f'/o/f{i}.png')
    pg.goto(f'file:///o/pantalla-lista.html?k={len(g)}&rep=1');pg.screenshot(path='/o/frep.png')
    b.close()
