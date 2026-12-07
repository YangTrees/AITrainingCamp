"""Draw portable, original classroom animations. No browser or model API is used.

Run from platform. Old reference files and student uploads are never replaced.
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math, subprocess

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'dist/assets/demo-media'
OUT.mkdir(exist_ok=True)
W,H,FPS=960,540,15
FONT='C:/Windows/Fonts/msyh.ttc'
BOLD='C:/Windows/Fonts/msyhbd.ttc'
def font(n,b=False): return ImageFont.truetype(BOLD if b else FONT,n)
def text(d,xy,s,size=20,fill='#35543f',b=False,anchor=None): d.text(xy,s,font=font(size,b),fill=fill,anchor=anchor)
def rr(d,box,fill,r=12,outline=None,width=2): d.rounded_rectangle(box,radius=r,fill=fill,outline=outline,width=width)
def oval(d,box,fill,outline=None,width=2): d.ellipse(box,fill=fill,outline=outline,width=width)
def line(d,pts,fill,width=3): d.line(pts,fill=fill,width=width,joint='curve')
def star(d,x,y,r,fill='#f5cb70'):
 pts=[(x+math.cos(-math.pi/2+i*math.pi/5)*r*(1 if i%2==0 else .45),y+math.sin(-math.pi/2+i*math.pi/5)*r*(1 if i%2==0 else .45)) for i in range(10)]
 d.polygon(pts,fill=fill)
def cloud(d,x,y,s=1):
 for a,b,r in [(-24,0,20),(0,-10,29),(27,0,22)]: oval(d,(x+(a-r)*s,y+(b-r)*s,x+(a+r)*s,y+(b+r)*s),'#fff9e9')
def tree(d,x,y,s=1):
 oval(d,(x-62*s,y+65*s,x+62*s,y+90*s),'#9bb479')
 rr(d,(x-11*s,y-10*s,x+11*s,y+78*s),'#98704b',7)
 for a,b,r,c in [(-36,-18,46,'#5f915c'),(30,-15,53,'#64995d'),(0,-58,54,'#78a765'),(-17,-70,27,'#91b677')]: oval(d,(x+(a-r)*s,y+(b-r)*s,x+(a+r)*s,y+(b+r)*s),c)
def flower(d,x,y):
 for i in range(5):
  a=i*math.pi*2/5;oval(d,(x+math.cos(a)*5-4,y+math.sin(a)*5-4,x+math.cos(a)*5+4,y+math.sin(a)*5+4),'#fff1c8')
 oval(d,(x-3,y-3,x+3,y+3),'#e1b45a')
def bottle(d,x,y,angle=0,s=1):
 im=Image.new('RGBA',(52,84));z=ImageDraw.Draw(im)
 rr(z,(11,15,41,75),'#b5e1df',8,'#6da6a6',2);rr(z,(17,6,35,22),'#6cabc5',4);rr(z,(15,37,37,53),'#e6f5e9',3)
 line(z,[(16,23),(16,34)],'#f8fff5',3)
 im=im.resize((int(52*s),int(84*s)),Image.Resampling.LANCZOS).rotate(angle,resample=Image.Resampling.BICUBIC,expand=True)
 d._image.paste(im,(int(x-im.width/2),int(y-im.height/2)),im)
def boy(d,x,y,t,action='idle',s=1):
 # Coordinates are local to the feet; arms really reach the bottle in the action shot.
 im=Image.new('RGBA',(250,330));z=ImageDraw.Draw(im);cx,feet=125,303
 oval(z,(70,287,185,315),'#45633b30')
 rr(z,(89,227,118,296),'#476a8c',10,'#344b68');rr(z,(135,227,164,296),'#547d9c',10,'#344b68')
 rr(z,(80,283,120,307),'#a67b51',10,'#6d533e');rr(z,(133,283,177,307),'#a67b51',10,'#6d533e');line(z,[(85,300),(117,300)],'#f5e6c5',4);line(z,[(138,300),(172,300)],'#f5e6c5',4)
 rr(z,(78,144,176,242),'#e5a052',25,'#aa743e',3);rr(z,(87,173,168,246),'#5c83a0',12,'#3b5b78',3)
 for a in [94,151]: rr(z,(a,146,a+10,200),'#648ead',4);oval(z,(a+1,182,a+8,189),'#eed090')
 rr(z,(108,203,147,228),'#749ab2',5,'#476d8a')
 if action=='wave':
  hand=(212+math.sin(t*5)*10,111+math.cos(t*5)*7);line(z,[(170,159),(197,140),(hand[0],hand[1]+9)],'#bb7c3e',25);line(z,[(170,155),(197,136),(hand[0],hand[1]+9)],'#eba85c',19)
 elif action=='reach':
  hand=(219,222);line(z,[(170,163),(197,192),hand],'#b97d42',26);line(z,[(170,159),(197,188),hand],'#eda960',20)
 else:
  hand=(181,216);line(z,[(169,160),(180,190),hand],'#be8145',25);line(z,[(169,156),(180,190),hand],'#edaa61',19)
 line(z,[(80,160),(66,197),(65,219)],'#be8145',24);line(z,[(80,158),(66,197),(65,219)],'#edaa61',18);oval(z,(54,211,76,234),'#f4c99a','#be915f')
 oval(z,(hand[0]-12,hand[1]-12,hand[0]+12,hand[1]+12),'#f4c99a','#be915f')
 oval(z,(66,45,186,161),'#f4c99a','#ad8059',3)
 oval(z,(56,89,78,116),'#f1be8d');oval(z,(174,89,195,116),'#f1be8d')
 # Dark short hair, orange shirt and blue overalls stay fixed in every shot.
 z.polygon([(65,94),(60,71),(75,36),(96,30),(105,17),(125,29),(148,15),(156,35),(182,46),(187,84),(175,105),(165,67),(140,83),(133,55),(106,81),(108,56),(79,87)],fill='#4a3d32')
 line(z,[(78,52),(102,41),(118,43)],'#6e5940',4);line(z,[(141,38),(160,45),(171,57)],'#725a40',4)
 if int(t*2)%9==8: line(z,[(89,108),(103,108)],'#3c4135',3);line(z,[(144,108),(158,108)],'#3c4135',3)
 else:
  for a in [96,151]: oval(z,(a-5,100,a+5,114),'#354439');oval(z,(a-2,101,a+1,105),'#fff8e3')
 oval(z,(79,119,99,127),'#edae8b');oval(z,(149,119,169,127),'#edae8b');z.arc((113,119,139,138),0,180,fill='#9e6547',width=3)
 im=im.resize((round(250*s),round(330*s)),Image.Resampling.LANCZOS);d._image.paste(im,(round(x-cx*s),round(y-feet*s)),im)
def robot(d,x,y,t,s=1):
 bob=math.sin(t*3)*5;x,y=x,y+bob
 oval(d,(x-32*s,y+62*s,x+32*s,y+74*s),'#68857333')
 rr(d,(x-28*s,y+15*s,x+28*s,y+61*s),'#eaf0e3',16,'#9daf9e',2)
 for dx in [-38,38]: oval(d,(x+(dx-10)*s,y+21*s,x+(dx+10)*s,y+41*s),'#e9f1e4','#9fb5a8')
 for dx in [-17,17]: oval(d,(x+(dx-12)*s,y+53*s,x+(dx+12)*s,y+66*s),'#d8e5de','#91aaa1')
 for dx,dy,r in [(-28,-2,22),(0,-14,31),(29,0,22)]: oval(d,(x+(dx-r)*s,y+(dy-r)*s,x+(dx+r)*s,y+(dy+r)*s),'#f7f5e8','#c9d3c5')
 rr(d,(x-37*s,y-22*s,x+37*s,y+22*s),'#31545a',19)
 for dx in [-17,17]: oval(d,(x+(dx-5)*s,y-10*s,x+(dx+5)*s,y+4*s),'#7de0de')
 d.arc((x-9*s,y-1*s,x+9*s,y+13*s),0,180,fill='#83e4dc',width=max(1,int(2*s)))
 line(d,[(x+13*s,y-43*s),(x+21*s,y-62*s)],'#a8a0c2',3);oval(d,(x+13*s,y-72*s,x+29*s,y-56*s),'#ba9bc9','#866b9e')
 star(d,x,y+39*s,10*s,'#e9c56f')
def bird(d,x,y,t,s=1):
 oval(d,(x-20*s,y-13*s,x+20*s,y+14*s),'#669fbe','#467b9b')
 wing=math.sin(t*8)*11;d.polygon([(x-5*s,y),(x-26*s,y-22*s+wing),(x-20*s,y+7*s)],fill='#81b7d0')
 d.polygon([(x+18*s,y-4*s),(x+31*s,y+1*s),(x+18*s,y+5*s)],fill='#dba65d');oval(d,(x+9*s,y-9*s,x+13*s,y-4*s),'#354439')
def base():
 im=Image.new('RGB',(W,H),'#e7ecd2');d=ImageDraw.Draw(im)
 d.rectangle((0,0,W,285),fill='#d4e7df');oval(d,(745,35,821,111),'#efce82');cloud(d,180,86,1);cloud(d,552,63,.7)
 d.polygon([(0,220),(130,168),(260,214),(417,164),(610,219),(805,169),(960,215),(960,390),(0,390)],fill='#a9c594')
 d.polygon([(0,275),(300,241),(595,270),(960,246),(960,540),(0,540)],fill='#c6d5a1')
 # Fixed bridge and tree anchor the location across the four scenes.
 rr(d,(242,215,550,276),'#b3b7a1',8,'#839789');d.pieslice((313,235,477,345),180,360,fill='#7fa9a1')
 line(d,[(235,218),(550,218)],'#f3e2b9',9)
 for xx in range(250,551,50):line(d,[(xx,186),(xx,217)],'#a38d62',7)
 line(d,[(245,190),(548,190)],'#cfb78b',7)
 d.polygon([(0,330),(240,301),(480,287),(650,310),(960,385),(960,490),(650,417),(435,386),(230,406),(0,447)],fill='#76b9bc')
 line(d,[(0,332),(240,304),(475,291),(650,313),(960,388)],'#b6d9c9',6)
 tree(d,825,207,1.1);tree(d,92,244,.72)
 for x,y in [(600,470),(700,485),(880,500),(160,455),(57,460)]:flower(d,x,y)
 for x,y in [(25,386),(605,310),(900,402)]:oval(d,(x,y,x+38,y+21),'#9caa9b');oval(d,(x+7,y-5,x+35,y+9),'#b7c4ae')
 return im
BG=base()
RIVER_TEXT=['河边怎么有一只空瓶子？','点点、小飞鸟，我们一起想办法。','捡起来，放进可回收物箱。','小河干净了，大家一起守护它。']
SPRING_TEXT=['春眠不觉晓','处处闻啼鸟','夜来风雨声','花落知多少']
def frame(kind,t,shot=0):
 im=BG.copy();d=ImageDraw.Draw(im)
 if kind=='river':
  for i in range(13):
   x=(i*83+t*18)%990-25;y=342+(i%3)*19+i//7*28;line(d,[(x,y),(x+30,y)],'#c4e5d6',3)
  rr(d,(638,388,705,471),'#83a77d',8,'#557d5d');rr(d,(632,380,710,396),'#adc494',6,'#648563');text(d,(672,416),'♻',28,'#f5f6df',True,'mm')
  bx,by=542,430
  if shot<2: bottle(d,bx,by,-65,.62)
  if shot==0:
   boy(d,425,447,t,s=.72);robot(d,295,304,t,.62);bird(d,690,195,t,.65)
   text(d,(530,306),'？',43,'#be8d41',True)
  elif shot==1:
   boy(d,425,447,t,'wave',.72);robot(d,565+math.sin(t*.8)*12,302,t,.7);bird(d,642+math.sin(t)*20,251,t,.75)
  elif shot==2:
   p=max(0,min(1,t/8));boy(d,455,447,t,'reach',.72);robot(d,354,315,t,.65);bird(d,743,260,t,.65)
   if p<.35: x=542;y=430-(p/.35)*65
   elif p<.78: q=(p-.35)/.43;x=542+(672-542)*q;y=365-math.sin(q*math.pi)*38
   else: x=672;y=365+(p-.78)/.22*36
   bottle(d,x,y,(-65*(1-p/.35) if p<.35 else 0),.62)
   # A short arm extension keeps the object visibly connected to the action.
   if p<.35:line(d,[(522,390),(538,y+3)],'#edaa61',12)
  else:
   boy(d,425,447,t,'wave',.72);robot(d,552,319,t,.7);bird(d,730,241,t,.75);bottle(d,672,402,0,.52)
   for i in range(5):star(d,580+i*35,220+math.sin(t*2+i)*8,5,'#f2d28a')
  caption=RIVER_TEXT[shot];label=f'镜头 {shot+1} · '+['发现','求助','捡起并分类','干净的小河'][shot]
 elif kind=='wave':
  boy(d,400,460,t,'wave',1);robot(d,660,302,t,.9);bird(d,230,202,t,.8);caption='你好！我是团团，一起开始今天的创作吧。';label='一个动作 · 挥手打招呼'
 elif kind=='city':
  im=Image.new('RGB',(W,H),'#f5eddb');d=ImageDraw.Draw(im);rr(d,(132,57,828,462),'#c9dac1',72,'#8caa88',5);rr(d,(147,72,813,447),'#e4edde',62,'#f9f3de',5)
  oval(d,(682,105,739,162),'#e9ca7c');cloud(d,334,139,.7)
  for i,(x,h) in enumerate([(232,130),(328,190),(434,148),(551,213),(660,159)]):
   rr(d,(x,350-h,x+67,350),['#b7ccd0','#d6c4a6','#b9d2ba'][i%3],6,'#90a99c');rr(d,(x-5,344-h,x+72,357-h),'#789a7d',6)
   for yy in range(369-h,330,27):
    for xx in [x+14,x+40]:rr(d,(xx,yy,xx+12,yy+16),'#f4f0d2',3)
  line(d,[(188,371),(770,371)],'#acbdac',8);x=205+(t/6)*430;rr(d,(x,334,x+113,374),'#74a990',13,'#467c65');rr(d,(x+12,342,x+84,358),'#e5f4e7',5)
  for a in [x+24,x+89]:oval(d,(a-9,368,a+9,386),'#4c6c60');oval(d,(a-4,373,a+4,381),'#cddfcd')
  caption='公交在图案里前进，冰箱贴的外形和地标保持不变。';label='未来家乡 · 图案动画'
 else:
  im=Image.new('RGB',(W,H),'#edf0dc');d=ImageDraw.Draw(im)
  if shot==2:
   d.rectangle((0,0,W,H),fill='#6d8399');oval(d,(738,62,803,127),'#efdda5');rr(d,(120,90,837,450),'#8e9f9e',15,'#d4d6bd',6);rr(d,(140,110,817,430),'#566f82',7)
   for i in range(55):x=(i*71)%970;y=(i*49+t*124)%450;line(d,[(x,y),(x-9,y+20)],'#b8d0d4',2)
   text(d,(480,50),'回忆 · 昨夜',23,'#f8efd8',True,'mm')
  else:
   d.rectangle((0,0,W,310),fill='#d3e7dd');oval(d,(753,50,824,121),'#efd083');cloud(d,245,100,.9);d.rectangle((0,310,W,H),fill='#c2d5a2');tree(d,768,254,1.3)
  if shot==0:
   rr(d,(243,361,578,408),'#a5835a',12);rr(d,(241,335,575,381),'#e5c397',12);rr(d,(258,286,558,356),'#b2c7be',18);oval(d,(288,276,379,338),'#f4c99a');d.arc((306,290,325,302),0,180,fill='#504f40',width=3);d.arc((338,290,357,302),0,180,fill='#504f40',width=3);text(d,(409,218+math.sin(t)*5),'Z z',31,'#8aab9b',True)
  elif shot==1:
   boy(d,390,459,t,s=.8);bird(d,530+math.sin(t*1.8)*85,188,t,.8);bird(d,665+math.sin(t*1.8+.8)*65,248,t,.65)
  elif shot==2:
   rr(d,(300,354,623,417),'#a78969',14);rr(d,(317,315,603,387),'#acb7b5',15);oval(d,(333,301,406,353),'#edc79d')
  else:
   boy(d,383,459,t,s=.8)
   for i in range(16):x=526+(i*31)%270+math.sin(t+i)*12;y=152+((i*43+t*31)%270);oval(d,(x,y,x+10,y+6),'#e9b7a4')
   for x in range(530,750,30):flower(d,x,448+(x%35))
  caption=SPRING_TEXT[shot];label='《春晓》 · '+['春日醒来','听见鸟鸣','回忆风雨','清晨落花'][shot]
 rr(d,(18,16,18+max(165,len(label)*16),54),'#fff8e5',13,'#d9c68f');text(d,(34,24),label,18,b=True)
 rr(d,(24,478,936,526),'#fff9e9',15,'#d9c99f');text(d,(480,502),caption,23,b=True,anchor='mm')
 return im

def encode(name,kind,seconds,shot=0,full=False):
 target=OUT/(name+'.webm');args=['C:/ffmpeg/bin/ffmpeg.exe','-y','-loglevel','error','-f','rawvideo','-vcodec','rawvideo','-pix_fmt','rgb24','-s','960x540','-r',str(FPS),'-i','pipe:0','-an','-c:v','libvpx-vp9','-deadline','realtime','-cpu-used','6','-crf','34','-b:v','0','-pix_fmt','yuv420p',str(target)]
 p=subprocess.Popen(args,stdin=subprocess.PIPE,creationflags=subprocess.CREATE_NO_WINDOW)
 for i in range(seconds*FPS):
  t=i/FPS;j=shot;local=t
  if full and kind=='river':
   j=0 if t<4 else 1 if t<8 else 2 if t<16 else 3;local=t-[0,4,8,16][j]
  elif full and kind=='spring':j=min(3,int(t/4));local=t%4
  p.stdin.write(frame(kind,local,j).tobytes())
 p.stdin.close()
 if p.wait()!=0:raise RuntimeError('Video encode failed: '+name)
 frame(kind,.9,shot).save(OUT/(name+'.jpg'),quality=91)
 print(name,seconds,flush=True)

if __name__=='__main__':
 encode('hello','wave',6);encode('city','city',6);encode('spring-birds','spring',6,1);encode('spring-film','spring',16,full=True)
 for i in range(4):encode('spring-'+str(i+1),'spring',4,i)
 for i,length in enumerate([4,4,8,4]):encode('river-'+str(i+1),'river',length,i)
 encode('river-film','river',20,full=True)
