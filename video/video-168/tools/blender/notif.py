import sys;sys.path.insert(0,sys.argv[0].rsplit('/',1)[0]);from lib import *
sc=reset(880,980,48);prev(sc);world((.75,.85,.9),.45)
bg=mat('bg',srgb('#8FA9AD'),.9);plane(40,(0,4,0),bg,(math.pi/2,0,0))
b=brain(size=.72);b.rotation_euler=(math.radians(6),0,math.radians(-58));b.location=(-.12,0,.55)
red=mat('red',srgb('#E23B32'),.3,coat=.5);wh=mat('wh',(.95,.95,.95),.35);blk=mat('blk',(.02,.02,.02),.35)
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../fonts/');import glob;fn=[f for f in glob.glob(F+'*') if 'igtree' in f and f.endswith(('ttf','otf'))];fn=fn[0] if fn else None
def badge(x,y,z,rx,rz,kind,s=1):
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e)
    q=rbox('b',.5,.42,.12,.13,red,.03);q.parent=e
    t=mesh('tail',[(-.12,-.05,-.18),(.08,-.05,-.18),(-.13,-.05,-.31),(-.12,.05,-.18),(.08,.05,-.18),(-.13,.05,-.31)],[(0,2,1),(3,4,5),(0,3,5),(0,5,2),(1,2,5),(1,5,4)],red,False);t.parent=e
    if kind=='h': h=heart(.15,.05,wh);h.location=(0,-.07,-.015)
    else: h=text(kind,.3,wh,fn);h.location=(0,-.065,0)
    h.parent=e;e.location=(x,y,z);e.rotation_euler=(0,math.radians(rx),math.radians(rz));e.scale=(s,)*3
badge(-1.0,-.5,1.35,-10,18,'1',1);badge(-1.12,-.5,.15,8,16,'h',.95);badge(.85,-.4,1.5,10,-18,'h',1.05);badge(1.0,-.6,.62,-6,-18,'9+',.95);badge(-.2,-.2,1.75,-4,0,'@',.7)
# cable from the brain down to a phone
c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=.035;c.bevel_resolution=6;s=c.splines.new('BEZIER');s.bezier_points.add(2)
for p,co in zip(s.bezier_points,((-.15,-.1,.1),(-.55,-.35,-.45),(-.45,-.5,-1.0))):p.co=co;p.handle_left_type=p.handle_right_type='AUTO'
o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);c.materials.append(wh)
p=phone((.75,.88,1),2.2);p.location=(-.45,-.5,-1.35);p.rotation_euler=(math.radians(-8),math.radians(-9),math.radians(12));p.scale=(.95,)*3
area((-3,-4,4),(0,0,.5),380,2.5,(1,.95,.88));area((4,-2,1.5),(0,0,.5),120,3,(.8,.9,1));area((2,3,4),(0,0,.6),300,2)
cam((0,-6.6,.8),(0,0,.42),52,dof=6.3,f=.6);render(S+'bl/notif.png')
