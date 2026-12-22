import sys;sys.path.insert(0,sys.argv[0].rsplit('/',1)[0]);from lib import *

sc=reset(880,980,48);prev(sc)

world((.9,.86,.8),.35)
bg=mat('bg',srgb('#9E1512'),.9);plane(40,(0,5,0),bg,(math.pi/2,0,0));plane(40,(0,0,-1.25),bg)
b=brain(size=.78);b.rotation_euler=(math.radians(8),0,math.radians(62));b.location=(.12,0,-.12)
mw=mat('pw',(.95,.84,.52),.65,sss=.2,ssc=(1,.8,.4));mh=mat('ph',(.62,.26,.03),.25,coat=.5)
R=random.Random(4)
# erupting from the crown
for i in range(26):
    a=R.uniform(0,6.28);r=R.uniform(0,.62);popcorn((.12+math.cos(a)*r*.95,math.sin(a)*r*.7-.05,.5+(.62-r)*.5+R.uniform(-.05,.1)),R.uniform(.12,.17),i,mw,mh)
for i in range(22):
    a=R.uniform(-1.25,1.25);r=R.uniform(.7,1.5);popcorn((.12+math.sin(a)*r,R.uniform(-.9,.5),.75+math.cos(a)*r*.75),R.uniform(.08,.15),100+i,mw,mh)
area((-3,-4,4),(0,0,.2),420,2.5,(1,.95,.88));area((4,-2,1.5),(0,0,0),130,3,(1,.8,.7));area((1.5,3.5,4),(0,0,.4),380,2,(1,.9,.8))
cam((0,-6.6,1.0),(0,0,.42),62,dof=6.4,f=.5)
render(S+'bl/popbrain.png')
