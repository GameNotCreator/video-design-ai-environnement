import bpy,math,random,sys,os
import numpy as np, nibabel as nib
from mathutils import Vector,noise
import os;S=os.environ['WORK'].rstrip('/')+'/'
def reset(w,h,samples=96,transparent=False):
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
    sc.render.engine='CYCLES';c=sc.cycles;c.device='CPU';c.samples=samples;c.use_denoising=True;c.max_bounces=6
    sc.render.resolution_x=w;sc.render.resolution_y=h;sc.render.film_transparent=transparent
    sc.view_settings.view_transform='AgX'
    try: sc.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
    return sc
def mat(name,col,rough=.5,metal=0,sss=0,ssc=(1,.3,.2),coat=0,em=None,es=0,trans=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=(*col,1);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal
    I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=ssc;I['Subsurface Scale'].default_value=.12
    I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.08;I['Transmission Weight'].default_value=trans
    if em: I['Emission Color'].default_value=(*em,1);I['Emission Strength'].default_value=es
    return m
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(x/12.92 if x<.04045 else((x+.055)/1.055)**2.4 for x in c)
def mesh(name,v,f,m,smooth=True):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(x) for x in v],[],[tuple(map(int,x)) for x in f]);me.update()
    o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);o.data.materials.append(m)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    return o
def brain(col=(.82,.36,.33),size=1.0):
    P=S+'nl/nilearn/datasets/data/fsaverage5/';root=bpy.data.objects.new('brain',None);bpy.context.collection.objects.link(root)
    m=mat('brain',col,.32,sss=.35,coat=.45)
    # darken the sulci from the curvature
    nt=m.node_tree;a=nt.nodes.new('ShaderNodeVertexColor');a.layer_name='c';nt.links.new(a.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
    for h in('left','right'):
        g=nib.load(P+f'pial.{h}.gii.gz') if os.path.exists(P+f'pial.{h}.gii.gz') else nib.load(P+f'pial_{h}.gii.gz')
        v,f=g.darrays[0].data,g.darrays[1].data;cv=nib.load(P+f'curv_{h}.gii.gz').darrays[0].data
        v=(v-np.array([0,-18,15]))/70*size
        o=mesh('b'+h,v,f,m);at=o.data.color_attributes.new('c','FLOAT_COLOR','POINT')
        k=np.clip((cv+.25)/.5,0,1)[:,None];light=np.array(col)*1.12;dark=np.array(col)*np.array([.34,.13,.15]);c=light*(1-k)+dark*k
        at.data.foreach_set('color',np.concatenate([c,np.ones((len(c),1))],1).astype(np.float32).ravel())
        s=o.modifiers.new('s','SUBSURF');s.levels=1;s.render_levels=2
        sm=o.modifiers.new('m','SMOOTH');sm.factor=.35;sm.iterations=2
        o.parent=root
    return root
def area(loc,to,power,size,col=(1,1,1)):
    l=bpy.data.lights.new('a','AREA');l.energy=power;l.size=size;l.color=col;o=bpy.data.objects.new('a',l);bpy.context.collection.objects.link(o)
    o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def world(col,s):
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(*col,1);b.inputs[1].default_value=s
def cam(loc,to,lens=50,dof=None,f=2.8):
    c=bpy.data.cameras.new('c');c.lens=lens;c.sensor_fit='VERTICAL';o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o
    if dof is not None:c.dof.use_dof=True;c.dof.focus_distance=dof;c.dof.aperture_fstop=f
    return o
def rbox(name,w,h,d,r,m,bev=.02,seg=16):
    """rounded slab in XZ plane, thickness d in Y"""
    pts=[]
    for cx,cz,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(seg+1):
            a=math.radians(a0+90*i/seg);pts.append((cx+r*math.cos(a),cz+r*math.sin(a)))
    n=len(pts);v=[(x,-d/2,z) for x,z in pts]+[(x,d/2,z) for x,z in pts]
    f=[list(range(n)),list(range(2*n-1,n-1,-1))]+[[i,i+n,(i+1)%n+n,(i+1)%n] for i in range(n)]
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);me.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=5;b.limit_method='ANGLE'
    for p in me.polygons:p.use_smooth=len(p.vertices)==4
    return o
def plane(sz,loc,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_plane_add(size=sz,location=loc,rotation=rot);o=bpy.context.object;o.data.materials.append(m);return o
def render(p):
    bpy.context.scene.render.filepath=p;bpy.context.scene.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True);print('rendered',p)
def popcorn(loc,s,seed,mw,mh):
    R=random.Random(seed);mb=bpy.data.metaballs.new('p');mb.resolution=.12;mb.render_resolution=.09;mb.threshold=.25
    o=bpy.data.objects.new(f'pc{seed}',mb);bpy.context.collection.objects.link(o)
    n=R.randint(6,9)
    for i in range(n):
        e=mb.elements.new();a=R.uniform(0,6.28);b=R.uniform(-.7,1.2);r=R.uniform(.38,.62)
        e.co=(math.cos(a)*math.cos(b)*r,math.sin(a)*math.cos(b)*r,math.sin(b)*r);e.radius=R.uniform(.55,.85)
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));bpy.data.objects.remove(o)
    q=bpy.data.objects.new(f'pop{seed}',me);bpy.context.collection.objects.link(q);me.materials.clear();me.materials.append(mw)
    for p in me.polygons:p.use_smooth=True
    for v in me.vertices:
        d=noise.noise(v.co*3.1+Vector((seed,0,0)))*.2+noise.noise(v.co*7+Vector((0,seed,0)))*.09;v.co+=v.normal*d
    sb=q.modifiers.new('s','SUBSURF');sb.levels=1;sb.render_levels=1
    q.location=loc;q.scale=(s,)*3;q.rotation_euler=[R.uniform(0,6.28) for _ in range(3)]
    # hull: amber shard
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.3,location=(0,0,0),segments=20,ring_count=12);h=bpy.context.object;h.scale=(1,.8,.5);h.location=(0,0,-.35);h.parent=q;h.data.materials.append(mh)
    for p in h.data.polygons:p.use_smooth=True
    return q
from bpy_extras.object_utils import world_to_camera_view as w2c
import json
def P():
    p=len(sys.argv)>1 and sys.argv[1]=='p'
    return p
def prev(sc):
    if P(): sc.render.resolution_percentage=45;sc.cycles.samples=20
def quad(o,w,h,y,name):
    """screen corners (tl,tr,br,bl) in normalised image coords"""
    sc=bpy.context.scene;bpy.context.view_layer.update();r=[]
    for x,z in((-w/2,h/2),(w/2,h/2),(w/2,-h/2),(-w/2,-h/2)):
        c=w2c(sc,sc.camera,o.matrix_world@Vector((x,y,z)));r.append([c.x,1-c.y])
    json.dump(r,open(S+f'bl/{name}.json','w'));print(name,r)
def phone(m_scr=(.02,.02,.025),es=0,col=(.62,.17,.12)):
    fr=mat('frame',(.55,.53,.5),.28,metal=1);gl=mat('glass',(.004,.004,.005),.06,coat=1);sc=mat('scr',m_scr,.1,em=(1,1,1) if not es else m_scr,es=es,coat=.6)
    body=rbox('ph',.74,1.52,.08,.12,fr,.018,24);g=rbox('gl',.722,1.502,.012,.112,gl,.004,24);g.location.y=-.037;g.parent=body
    s=rbox('sc',.686,1.466,.004,.094,sc,0,24);s.location.y=-.0425;s.parent=body
    return body
def heart(sz,th,m):
    pts=[]
    for i in range(80):
        t=2*math.pi*i/80;pts.append((16*math.sin(t)**3/17*sz,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t)+2)/17*sz))
    n=len(pts);v=[(x,-th/2,z) for x,z in pts]+[(x,th/2,z) for x,z in pts]
    f=[list(range(n)),list(range(2*n-1,n-1,-1))]+[[i,i+n,(i+1)%n+n,(i+1)%n] for i in range(n)]
    me=bpy.data.meshes.new('h');me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new('h',me);bpy.context.collection.objects.link(o);me.materials.append(m)
    b=o.modifiers.new('b','BEVEL');b.width=.02;b.segments=3;return o
def text(t,sz,m,font=None):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.size=sz;c.extrude=.015;c.bevel_depth=.004;c.align_x='CENTER';c.align_y='CENTER'
    if font:c.font=bpy.data.fonts.load(font)
    o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);c.materials.append(m);o.rotation_euler=(math.pi/2,0,0);return o
def wood(name='wood',a='#7A4A2A',b='#3E2212',rough=.38):
    m=mat(name,srgb(a),rough,coat=.15);nt=m.node_tree;N=nt.nodes.new;L=nt.links.new
    tc=N('ShaderNodeTexCoord');mp=N('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.35,5,5);n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;n.inputs['Detail'].default_value=9;n.inputs['Distortion'].default_value=.7
    r=N('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(*srgb(b),1);r.color_ramp.elements[1].color=(*srgb(a),1);r.color_ramp.elements[0].position=.32;r.color_ramp.elements[1].position=.68
    L(tc.outputs['Object'],mp.inputs[0]);L(mp.outputs[0],n.inputs[0]);L(n.outputs[0],r.inputs[0]);L(r.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
    bp=N('ShaderNodeBump');bp.inputs['Strength'].default_value=.12;L(n.outputs[0],bp.inputs['Height']);L(bp.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Normal']);return m
