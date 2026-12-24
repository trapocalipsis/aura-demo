from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
import imageio_ffmpeg as ff, subprocess, math
from pathlib import Path
d=Path(__file__).parent
a=Path('assets')
W,H=1080,1920
fps=30
def font(name,size):
 return ImageFont.truetype(str(a/'fonts'/(name+'.ttf')),size)
title=font('sans',63)
title.set_variation_by_name('Bold')
tag=font('sans',31)
tag.set_variation_by_name('Bold')
serif=font('serif-italic',212)
def ease(x):
 x=min(1,max(0,x))
 return x*x*(3-2*x)
def photo(name):
 return ImageOps.fit(Image.open(a/(name+'.jpg')).convert('RGB'),(W,H))
def bg(name,color):
 im=photo(name).filter(ImageFilter.GaussianBlur(25))
 return Image.blend(im,Image.new('RGB',(W,H),color),.77)
backs=[bg('coffee-cup','#103f3a'),bg('lounge-vip','#271736'),bg('mobile-store','#0c2651')]
for im in backs:
 im.paste(Image.new('RGB',(W,H),'#070d18'),mask=Image.linear_gradient('L').rotate(180).resize((W,H)).point(lambda i:i*.4))
def text(im,y,label,f,fill='white'):
 ImageDraw.Draw(im).text((540,y),label,font=f,anchor='mm',fill=fill)
def read(k):return Image.open(d/(k+'.png')).convert('RGB')
screens={k:read(k) for k in 'coffee menu food lounge gallery mobile prices shop hours map'.split()}
screens['map'].paste(read('map1').crop((20,298,371,618)).resize((702,640)),(40,596))
mask=Image.new('L',(780,1560))
ImageDraw.Draw(mask).rounded_rectangle((0,0,779,1559),54,fill=255)
shadow=Image.new('L',(940,1710))
ImageDraw.Draw(shadow).rounded_rectangle((66,75,874,1664),70,fill=155)
shadow=shadow.filter(ImageFilter.GaussianBlur(25))
names=['AURA  /  COFFEE','AURA  /  LOUNGE','AURA  /  MOBILE']
scenes=[
(0,0,'coffee','Три места. Один сайт.',0,(151,176)),
(4.2,0,'menu','Кофе на любой вкус',790,(354,89)),
(7.8,0,'food','Что взять на завтрак?',790,None),
(11.4,1,'lounge','Где провести вечер?',0,(54,356)),
(15,1,'gallery','Загляните в зал',1060,None),
(18.6,2,'mobile','Ремонт и комиссионка',0,(26,389)),
(22.2,2,'prices','Сколько стоит ремонт?',830,(87,48)),
(25.2,2,'shop','Выкуп и продажа',830,None),
(27.6,0,'hours','Когда открыто?',675,None),
(30.0,0,'map','Как добраться?',0,None),
(33.0,0,'end','',0,None)]
def draw(i,t):
 start,theme,k,label,y,tap=scenes[i]
 end=scenes[i+1][0] if i<10 else 36
 elapsed=t-start
 out=backs[theme].copy()
 if k=='end':
  for j,name in enumerate(['coffee-cup','lounge-hall','mobile-store']):
   img=ImageOps.fit(Image.open(a/(name+'.jpg')), (420,535))
   img=ImageOps.expand(img,10,'#fcf8ef').convert('RGBA').rotate([9,-3,-9][j],resample=2,expand=True)
   out.paste(img,(-62+j*344,410+int((1-ease((elapsed-j*.09)/.55))*175)+j%2*65),img)
  text(out,200,'М А Л О Я Р О С Л А В Е Ц',tag)
  text(out,1240,'aura',serif)
  text(out,1445,'Coffee   /   Lounge   /   Mobile',font('sans',49))
  text(out,1620,'trapocalipsis.github.io/aura-demo',font('sans',43),'#dbefe8')
  return out
 text(out,95,names[theme] if i else 'A U R A   /   М А Л О Я Р О С Л А В Е Ц',tag,['#c4e7dd','#dfbaec','#b5d5ff'][theme])
 text(out,186+int(16*(1-ease(elapsed/.4))),label,title)
 if k in ['menu','gallery','prices']:
  y*=ease((elapsed+.1)/.83)
 if k=='menu':y+=113*ease((elapsed-1.08)/.65)*(1-ease((elapsed-2.23)/.74))
 if k=='gallery':y+=65*ease((elapsed-1)/1.8)
 y=round(y*2)
 view=screens[k].crop((0,y,780,y+1560))
 if tap and 0<end-t<.56:
  u=(.56-end+t)/.56
  r=round(14+48*u)
  x0,y0=[round(c*3.9) for c in tap]
  ImageDraw.Draw(view,'RGBA').ellipse((x0-r,y0-r,x0+r,y0+r),fill=(72,147,225,int(110*(1-u))),outline=(68,151,240,round(250*(1-u))),width=6)
 x=150
 top=286
 if i==0:top+=int(142*(1-ease(elapsed/.65)))
 if k in ['lounge','mobile','hours','map']:x+=round((1-ease(elapsed/.5))*180)
 out.paste((0,0,0),(x-80,top-66,x+860,top+1644),shadow)
 frame=ImageDraw.Draw(out)
 frame.rounded_rectangle((x-14,top-14,x+793,top+1573),68,fill='#111319',outline='#9b9b9b',width=3)
 out.paste(view,(x,top),mask)
 return out
audio=next(d.glob('*.wav'))
proc=subprocess.Popen([ff.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i',str(audio),'-c:v','libx264','-preset','veryfast','-threads','5','-crf','18','-pix_fmt','yuv420p','-af','afade=t=out:st=34.9:d=1.1','-c:a','aac','-b:a','192k','-movflags','+faststart','-t','36','AURA-promo.mp4'],stdin=subprocess.PIPE)
sheet=Image.new('RGB',(900,960))
for n in range(1080):
 t=n/fps
 i=max(j for j,s in enumerate(scenes) if t>=s[0])
 im=draw(i,t)
 start=scenes[i][0]
 if i and t-start<.22:
  im=Image.blend(draw(i-1,start-.001),im,ease((t-start)/.22))
 if n%90==45:sheet.paste(im.resize((180,320)),((n//90)%5*180,(n//90)//5*320))
 proc.stdin.write(im.tobytes())
 if n%270==0:print(n,flush=True)
proc.stdin.close()
assert proc.wait()==0
sheet.save(d/'frames.jpg')
