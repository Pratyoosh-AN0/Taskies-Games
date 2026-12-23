# Draws the level and a route: python3 tools/plot.py out.png  (reads /tmp/plot.json from plot.ts)
import json,sys
from PIL import Image,ImageDraw
d=json.load(open('/tmp/plot.json'));S=26;X0,X1,Y0,Y1=-12,26,-1,46
im=Image.new('RGB',((X1-X0)*S,(Y1-Y0)*S),'#18202a');g=ImageDraw.Draw(im)
P=lambda x,y:((x-X0)*S,(Y1-y)*S)
for y in range(0,46,5): g.line([P(X0,y),P(X1,y)],fill='#2b3644'); g.text(P(X0,y),str(y),fill='#8aa')
for x in range(-10,26,5): g.line([P(x,Y0),P(x,Y1)],fill='#2b3644'); g.text(P(x,0),str(x),fill='#8aa')
for i,s in enumerate(d['s']):
  if s['c']: x,y,r=s['w'];g.ellipse([*P(x-r,y+r),*P(x+r,y-r)],fill=s['t'])
  else: g.polygon([P(s['w'][k],s['w'][k+1]) for k in range(0,len(s['w']),2)],fill=s['t'],outline='#000')
for x,y in d['cells']: a,b=P(x,y);g.rectangle([a-2,b-2,a+2,b+2],fill='#ff66cc')
if d['path']: g.line([P(x,y) for x,y in d['path']],fill='#7CFC00',width=2)
im.save(sys.argv[1])
