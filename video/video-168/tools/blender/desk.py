# desk.py [p] <night|day|laptop>
import sys;sys.path.insert(0,sys.argv[0].rsplit('/',1)[0]);from lib import *
k=sys.argv[-1];W,H=(880,980) if k=='night' else (1000,1550)
sc=reset(W,H,48);prev(sc)
w=wood() if k=='night' else wood('w','#8E6544','#5F4029');plane(30,(0,0,0),w)
if k=='night':
    world((.03,.05,.12),.35)
    p=phone((.5,.72,1),3.0);p.location=(.12,0,.05);p.rotation_euler=(math.radians(-90),0,math.radians(24))
    p.rotation_euler=(math.radians(-90),0,math.radians(0));bpy.context.view_layer.update();e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);p.parent=e;e.rotation_euler=(0,0,math.radians(26));e.location=(.1,.1,0)
    # crumpled sheet edge + mug
    mg=mat('mug',(.05,.06,.09),.3,coat=.5);bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.32,depth=.62,location=(-.75,.95,.31));m=bpy.context.object;m.data.materials.append(mg)
    b=m.modifiers.new('b','BEVEL');b.width=.03;b.segments=4;[setattr(q,'use_smooth',len(q.vertices)==4) for q in m.data.polygons]
    area((-3,2,2.2),(0,0,0),40,1.5,(.35,.5,1));area((3,3,1),(0,0,0),14,1,(1,.45,.2))
    cam((-.1,-2.8,2.8),(.22,-.12,.0),52,dof=3.7,f=1.2);quad(p,.686,1.466,-.045,'q_night')
else:
    E=k=='eve';world((.10,.16,.38) if E else (1,.93,.84),.16 if E else .5);wl=mat('wall',srgb('#CDBCA6'),.95);plane(30,(0,3.6,0),wl,(math.pi/2,0,0))
    if E:
        area((-4,1.5,3.2),(0,1,.4),60,1.2,(.35,.5,1));area((3.2,2.2,1.9),(1.2,3.4,1),55,.5,(1,.55,.22));area((-.3,-1.6,1.4),(0,0,.0),7,1,(.75,.85,1))
        for x,y,z,r in((-1.5,3.3,2.0,.07),(-1.1,3.4,2.25,.05),(-1.75,3.35,1.6,.05),(-.75,3.4,1.95,.04),(1.0,3.4,2.4,.05),(-2.0,3.4,2.3,.06)):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z));bpy.context.object.data.materials.append(mat('bk',(1,.6,.25),em=(1,.5,.18),es=14))
    else: area((-4,-.5,4.2),(0,.5,.4),420,1.4,(1,.86,.68));area((4,-3,3),(0,0,.5),120,3,(.85,.92,1))
    # plant + books in the back, out of focus
    lf=mat('leaf',(.05,.17,.05),.45);pot=mat('pot',srgb('#D9CDBB'),.7);R=random.Random(3)
    bpy.ops.mesh.primitive_cone_add(vertices=64,radius1=.26,radius2=.36,depth=.55,location=(1.35,2.6,.27));bpy.context.object.data.materials.append(pot)
    for i in range(60):
        a=R.uniform(0,6.28);r=R.uniform(.1,.75);z=.7+R.uniform(0,1.3);bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.17,location=(1.35+math.cos(a)*r,2.6+math.sin(a)*r*.6,z),rotation=(R.uniform(-1,1),R.uniform(-1,1),a));o=bpy.context.object;o.scale=(1.3,.6,.07);o.data.materials.append(lf);[setattr(q,'use_smooth',True) for q in o.data.polygons]
    for i,(c,th) in enumerate((('#A8321F',.13),('#E9DFCD',.1),('#2F4A44',.15))):
        z=.0+sum((.13,.1,.15)[:i])+th/2;b=rbox('bk',1.0-i*.08,.7,th,.02,mat('bk%d'%i,srgb(c),.7));b.rotation_euler=(math.pi/2,0,.2*i-.2);b.location=(-1.25,2.3,z)
    if k=='eve':
        p=phone();p.rotation_euler=(math.radians(-10),0,math.radians(15));p.location=(0,0,.93);p.scale=(1.08,)*3
        st=rbox('st',.62,.24,.42,.05,wood('w2','#C99B66','#A87440'));st.location=(0,.03,-.005);st.rotation_euler=(0,0,math.radians(15))
        cam((-.35,-4.3,.95),(0,0,.86),52,dof=4.25,f=.9);quad(p,.686,1.466,-.045,'q_eve')
    elif k=='day':
        # wooden stand holding the phone
        p=phone();p.rotation_euler=(math.radians(-9),0,math.radians(-7));p.location=(0,0,.93);p.scale=(1.08,)*3
        st=rbox('st',.62,.24,.42,.05,wood('w2','#C99B66','#A87440'));st.location=(0,.03,-.005);st.rotation_euler=(0,0,math.radians(-7))
        cam((0,-4.6,1.25),(0,0,.86),50,dof=4.55,f=1.1);quad(p,.686,1.466,-.045,'q_day')
    else:
        al=mat('al',(.72,.71,.69),.3,metal=1);dk=mat('dk',(.015,.015,.017),.5);sm=mat('sm',(.01,.01,.012),.08,coat=1)
        b=rbox('base',2.5,1.72,.075,.1,al,.02);b.rotation_euler=(math.pi/2,0,0);b.location=(0,.35,.05)
        for r in range(5):
            for c in range(13):
                q=rbox('k',.145,.125,.02,.02,dk,.004,4);q.rotation_euler=(math.pi/2,0,0);q.location=(-1.02+c*.17,.95-r*.155,.093)
        sp=rbox('sp',.8,.125,.02,.02,dk,.004,4);sp.rotation_euler=(math.pi/2,0,0);sp.location=(0,.175,.093)
        tp=rbox('tp',.85,.42,.004,.03,mat('tp',(.6,.59,.57),.35,metal=1),0,6);tp.rotation_euler=(math.pi/2,0,0);tp.location=(0,-.15,.09)
        l=rbox('lid',2.5,1.62,.05,.09,al,.015);t=math.radians(-14);l.rotation_euler=(t,0,0);l.location=(0,1.22+.81*math.sin(-t),.1+.81*math.cos(t))
        g=rbox('g',2.44,1.56,.006,.07,sm,0);g.parent=l;g.location=(0,-.026,0)
        p=phone();p.rotation_euler=(math.radians(-12),0,math.radians(-14));p.location=(.62,-.95,.62);p.scale=(.78,)*3
        st=rbox('st',.44,.18,.34,.04,wood('w2','#C99B66','#A87440'));st.location=(.62,-.93,-.05);st.rotation_euler=(0,0,math.radians(-14))
        cam((-.12,-6.6,2.0),(.02,.35,.92),42,dof=6.9,f=1.6);quad(l,2.36,1.475,-.03,'q_lap');quad(p,.686,1.466,-.045,'q_lphone');quad(p,.75,1.53,-.04,'q_lbody')
render(S+f'bl/{k}.png')
