import sys;sys.path.insert(0,sys.argv[0].rsplit('/',1)[0]);from lib import *
sc=reset(1000,1000,48);prev(sc);world((1,.96,.9),.32)
bg=mat('bg',srgb('#EFE7DA'),.9);plane(40,(0,5,0),bg,(math.pi/2,0,0));plane(40,(0,0,-.72),bg)
b=brain((.80,.30,.27),.95);b.rotation_euler=(math.radians(6),0,math.radians(60));b.location=(0,0,0)
red=mat('fez',srgb('#A80F0F'),.8);blk=mat('t',(.01,.01,.012),.6)
bpy.ops.mesh.primitive_cone_add(vertices=96,radius1=.42,radius2=.31,depth=.52,location=(.02,-.05,1.02),rotation=(math.radians(4),math.radians(9),0));f=bpy.context.object;f.data.materials.append(red)
bv=f.modifiers.new('b','BEVEL');bv.width=.03;bv.segments=5;bv.limit_method='ANGLE'
for p in f.data.polygons:p.use_smooth=len(p.vertices)==4
def tube(pts,r):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4;s=c.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for p,co in zip(s.bezier_points,pts):p.co=co;p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);c.materials.append(blk)
tube([(.06,-.07,1.29),(.27,-.2,1.31),(.45,-.3,1.16),(.49,-.32,.98)],.016)
R=random.Random(2)
for i in range(46):
    x,y=.49+R.gauss(0,.022),-.32+R.gauss(0,.022);tube([(.49,-.32,1.0),(x,y,.9),(.49+(x-.49)*1.7,-.32+(y+.32)*1.7,.68+R.uniform(-.03,.03))],.007)
area((-3,-4,4),(0,0,.2),250,2.2,(1,.96,.9));area((4,-2,2),(0,0,0),140,3,(1,.88,.8));area((1.5,3.5,4),(0,0,.4),260,2)
cam((0,-6.6,1.1),(0,0,.34),68,dof=6.3,f=.8);render(S+'bl/fez.png')
